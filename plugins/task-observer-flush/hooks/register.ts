import type { Register } from 'claude-code'

// task-observer's deliverable flush fires on a handover, and a chat-only
// session with no todos never looks like one. This guard hangs the flush on
// an event the harness sees — the end of a turn — instead of a judgement.
//
// A "log write" is a main-loop tool call that writes to the log: a Write/Edit
// whose path is in observation-log/ or is checkpoints.log, or a shell command
// that runs a writing helper or redirects into checkpoints.log. Shell commands
// are read per invocation (#492): a script counts only where a segment of the
// command executes it, and only without the flag that makes it read-only
// (`skill-load.sh --query-only`, `session-start-scan.sh --check`). Reading,
// grepping or quoting a script's name is not a write. A false "nothing
// logged" note costs one line; a false "logged" would silence the guard.
const LOG_PATH = /observation-log\/[^"'\s]*\.md|checkpoints\.log/
const CHECKPOINTS = /(^|[\\/])checkpoints\.log$/
const SHELLS = new Set(['bash', 'sh', 'zsh', 'dash'])
const PREFIXES = new Set(['env', 'time', 'exec', 'nohup', 'command'])
// helper basename -> the flag that makes that run read-only (null: always writes)
const HELPERS = new Map<string, string | null>([
  ['new-observation.sh', null],
  ['skill-load.sh', '--query-only'],
  ['session-start-scan.sh', '--check'],
])
const REDIRECT = '\u0000>'

// Splits a shell command into segments of words, quote-aware. Unquoted
// ; & | ( ) and newlines end a segment; unquoted > and >> become a REDIRECT
// word. Approximate on purpose: it errs towards "not a write".
export function segments(cmd: string): string[][] {
  const out: string[][] = []
  let seg: string[] = []
  let word = ''
  let has = false
  let quote = ''
  const endWord = () => { if (has) seg.push(word); word = ''; has = false }
  const endSeg = () => { endWord(); if (seg.length) out.push(seg); seg = [] }
  for (let i = 0; i < cmd.length; i++) {
    const c = cmd.charAt(i)
    if (quote) {
      if (c === quote) quote = ''
      else if (c === '\\' && quote === '"' && (cmd.charAt(i + 1) === '"' || cmd.charAt(i + 1) === '\\')) word += cmd.charAt(++i)
      else word += c
      continue
    }
    if (c === '"' || c === "'") { quote = c; has = true; continue }
    if (c === '\\' && i + 1 < cmd.length && /["' ;&|<>()]/.test(cmd.charAt(i + 1))) { word += cmd.charAt(++i); has = true; continue }
    if (c === ' ' || c === '\t' || c === '\r') { endWord(); continue }
    if (c === '\n' || c === ';' || c === '&' || c === '|' || c === '(' || c === ')') { endSeg(); continue }
    if (c === '>') { endWord(); if (cmd.charAt(i + 1) === '>') i++; seg.push(REDIRECT); continue }
    word += c
    has = true
  }
  endSeg()
  return out
}

const base = (w: string) => (w.split(/[\\/]/).pop() ?? w).toLowerCase()

function segmentWrites(seg: string[]): boolean {
  const at = (a: string[], k: number) => a[k] ?? ''
  for (let i = 0; i < seg.length - 1; i++) {
    if (at(seg, i) === REDIRECT && CHECKPOINTS.test(at(seg, i + 1))) return true
  }
  const words = seg.filter((w, i) => w !== REDIRECT && seg[i - 1] !== REDIRECT)
  let i = 0
  while (i < words.length && (/^[A-Za-z_][A-Za-z0-9_]*=/.test(at(words, i)) || PREFIXES.has(base(at(words, i))))) i++
  if (i >= words.length) return false
  let script = at(words, i)
  if (SHELLS.has(base(script).replace(/\.exe$/, ''))) {
    i++
    while (i < words.length && at(words, i).startsWith('-')) {
      if (at(words, i) === '-c') return i + 1 < words.length && commandWrites(at(words, i + 1))
      i++
    }
    if (i >= words.length) return false
    script = at(words, i)
  }
  const name = base(script)
  const readOnly = HELPERS.get(name)
  if (readOnly === undefined) return false
  return readOnly === null || !words.slice(i + 1).includes(readOnly)
}

// A heredoc's body is data handed to a program, not commands of this shell:
// drop it, so a script name or `>>` inside it is not read as a write.
export function stripHeredocs(cmd: string): string {
  const lines = cmd.split('\n')
  const kept: string[] = []
  const pending: { tag: string; tabs: boolean }[] = []
  for (const line of lines) {
    const open = pending[0]
    if (open) {
      if ((open.tabs ? line.replace(/^\t+/, '') : line).replace(/\r$/, '') === open.tag) pending.shift()
      continue
    }
    kept.push(line)
    for (const m of line.matchAll(/<<(-?)\s*(['"]?)([A-Za-z_][A-Za-z0-9_]*)\2/g)) {
      pending.push({ tag: m[3] ?? '', tabs: m[1] === '-' })
    }
  }
  return kept.join('\n')
}

export function commandWrites(cmd: string): boolean {
  return segments(stripHeredocs(cmd)).some(segmentWrites)
}

export function isLogWrite(tool: string, args: Record<string, unknown>): boolean {
  const path = typeof args.file_path === 'string' ? args.file_path : ''
  if ((tool === 'Write' || tool === 'Edit') && LOG_PATH.test(path)) return true
  return typeof args.command === 'string' && commandWrites(args.command)
}

const NOTE =
  'task-observer: this turn used tools and wrote nothing to the observation log or checkpoints.log.'
const REMINDER =
  'task-observer flush guard: the previous turn used tools and wrote nothing to ' +
  'skill-observations/observation-log/ or checkpoints.log. Before this turn ends, ' +
  'write any pending observation, or append a one-line `no observations` entry to ' +
  'skill-observations/checkpoints.log.'

export const register: Register = on => {
  let toolCalls = 0
  let logged = false

  on('turn.start', ($, e, next) => {
    toolCalls = 0
    logged = false
    return next(e)
  })

  on('tool.call', async ($, e, next) => {
    const ran = await next(e)
    if (e.agentId === undefined && ran.deny === undefined) {
      toolCalls += 1
      const { tool, tool_use_id, agentId, requestMeta, ...args } = e as typeof e & {
        requestMeta?: unknown
      }
      if (isLogWrite(tool, args as Record<string, unknown>)) logged = true
    }
    return ran
  }).catch(($, e, next) => next.called ? next(e) : next(e))

  // #491: a thread re-sends its recorded system prompt, so a prompt.compose
  // section added after turn 1 never reaches the model. The reminder goes in
  // as a new `user` row instead: it waits for the next request and survives a
  // restart or --resume, so no flag has to outlive the module.
  on('turn.complete', async ($, e, next) => {
    const done = await next(e)
    if (e.agentId !== undefined || e.reason !== 'answer') return done
    if (toolCalls > 0 && !logged) {
      try {
        await $.session.append({ message: { type: 'user', content: [{ type: 'text', text: REMINDER }] } })
      } catch {
        // refused (a run no plugin may shape): the note below still shows
      }
      return { ...done, text: `${done.text}\n\n_${NOTE}_` }
    }
    return done
  })
}
