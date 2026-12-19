import { test, expect, mock } from 'claude-code/testing'
import { isLogWrite } from './register'

// Regression tests for upstream #491 (the reminder never reached the next
// turn) and #492 (read-only calls counted as log writes).

const W = '/home/user/work space'
const S = '/home/user/.claude/skills/task-observer/scripts'
const REMINDER_KEY = 'the previous turn used tools and wrote nothing'
const COMPOSE = { model: 'claude-fable-5-1', promptModel: 'claude-fable-5-1', surfaces: [], tools: [], outputStyle: null, traits: [] } as never

// #492 — read-only uses of the scripts are not writes.
test('#492: read-only script runs do not count as writes', () => {
  expect(isLogWrite('Bash', { command: `bash "${S}/skill-load.sh" "${W}" task-observer --query-only` })).toBe(false)
  expect(isLogWrite('Bash', { command: `bash "${S}/session-start-scan.sh" --check "${W}"` })).toBe(false)
  expect(isLogWrite('Bash', { command: `bash "${S}/session-start-scan.sh" --check --brief "${W}"` })).toBe(false)
  expect(isLogWrite('PowerShell', { command: `bash "${S}/skill-load.sh" "${W}" x --query-only` })).toBe(false)
})

test('#492: reading or searching the scripts does not count as a write', () => {
  expect(isLogWrite('Bash', { command: `cat "${S}/skill-load.sh"` })).toBe(false)
  expect(isLogWrite('Bash', { command: `sed -n '1,40p' "${S}/new-observation.sh"` })).toBe(false)
  expect(isLogWrite('Bash', { command: `grep -n session-start-scan.sh transcript.jsonl | head` })).toBe(false)
  expect(isLogWrite('Read', { file_path: `${S}/skill-load.sh` })).toBe(false)
  expect(isLogWrite('Grep', { pattern: 'skill-load\\.sh', path: S })).toBe(false)
  expect(isLogWrite('Bash', { command: `echo "run bash skill-load.sh later"` })).toBe(false)
  expect(isLogWrite('Bash', { command: `echo "never >> checkpoints.log here"` })).toBe(false)
  expect(isLogWrite('Bash', { command: `python - <<'EOF'\nbash "${S}/skill-load.sh" "${W}" x\nEOF\nls` })).toBe(false)
  expect(isLogWrite('Bash', { command: `cat > note.txt <<EOF\necho x >> checkpoints.log\nEOF` })).toBe(false)
})

test('#492: a write after a heredoc still counts', () => {
  expect(isLogWrite('Bash', { command: `cat > b.md <<'EOF'\nbody\nEOF\nbash "${S}/new-observation.sh" --body b.md slug "${W}"` })).toBe(true)
})

test('#492: writing runs still count, flags read per invocation', () => {
  expect(isLogWrite('Bash', { command: `bash "${S}/skill-load.sh" "${W}" task-observer` })).toBe(true)
  expect(isLogWrite('Bash', { command: `bash "${S}/session-start-scan.sh" "${W}"` })).toBe(true)
  expect(isLogWrite('Bash', { command: `"C:/Program Files/Git/bin/bash.exe" "${S}/new-observation.sh" --body b.md slug "${W}"` })).toBe(true)
  expect(isLogWrite('Bash', { command: `cd /tmp && S=x bash "$S/new-observation.sh" slug "${W}"` })).toBe(true)
  expect(isLogWrite('Bash', { command: `bash "${S}/session-start-scan.sh" --check "${W}"; bash "${S}/skill-load.sh" "${W}" x` })).toBe(true)
  expect(isLogWrite('Bash', { command: `bash "${S}/session-start-scan.sh" "${W}" | cat` })).toBe(true)
  expect(isLogWrite('PowerShell', { command: `bash "${S}/skill-load.sh" "${W}" task-observer` })).toBe(true)
  expect(isLogWrite('Bash', { command: `echo "$line" >> "${W}/skill-observations/checkpoints.log"` })).toBe(true)
  expect(isLogWrite('Bash', { command: `echo x>>"${W}/skill-observations/checkpoints.log"` })).toBe(true)
})

// #491 — the reminder is a new row the model reads, not a system-prompt section.
test('#491: a turn that wrote nothing appends a user row carrying the reminder', async ($, on) => {
  const session = mock.session(on)
  on('turn.start', ($, e) => ({ turnId: e.turnId }))
  on('tool.call', () => ({ result: { stdout: 'ok', stderr: '', interrupted: false } }) as never)
  on('turn.complete', ($, e) => ({ text: e.answer }))
  on('prompt.compose', () => ({ sections: [] }))
  await $.turn.start({ text: 'do it', turnId: 'r1' })
  await $.tool.call({ tool: 'Bash', command: `bash "${S}/skill-load.sh" "${W}" x --query-only` } as never)
  const done = await $.turn.complete({ answer: 'Done.', durationMs: 1, isAborted: false, reason: 'answer', turnId: 'r1' } as never)
  expect(done.text).toContain('wrote nothing to the observation log')
  const rows = session.appended()
  expect(rows.length).toBe(1)
  expect(rows[0]?.message.type).toBe('user')
  expect(JSON.stringify(rows[0]?.message.content)).toContain(REMINDER_KEY)
  const composed = await $.prompt.compose(COMPOSE)
  expect(composed.sections.some(s => s.id === 'task-observer-flush:reminder')).toBe(false)
})

test('#491: a turn that logged appends nothing', async ($, on) => {
  const session = mock.session(on)
  on('turn.start', ($, e) => ({ turnId: e.turnId }))
  on('tool.call', () => ({ result: { stdout: 'ok', stderr: '', interrupted: false } }) as never)
  on('turn.complete', ($, e) => ({ text: e.answer }))
  await $.turn.start({ text: 'do it', turnId: 'r2' })
  await $.tool.call({ tool: 'Bash', command: `bash "${S}/new-observation.sh" --body b.md slug "${W}"` } as never)
  const done = await $.turn.complete({ answer: 'Done.', durationMs: 1, isAborted: false, reason: 'answer', turnId: 'r2' } as never)
  expect(done.text).toBe('Done.')
  expect(session.appended().length).toBe(0)
})

test('#491: an aborted or tool-free turn appends nothing', async ($, on) => {
  const session = mock.session(on)
  on('turn.start', ($, e) => ({ turnId: e.turnId }))
  on('tool.call', () => ({ result: { stdout: 'ok', stderr: '', interrupted: false } }) as never)
  on('turn.complete', ($, e) => ({ text: e.answer }))
  await $.turn.start({ text: 'hi', turnId: 'r3' })
  await $.turn.complete({ answer: 'Hello.', durationMs: 1, isAborted: false, reason: 'answer', turnId: 'r3' } as never)
  await $.turn.start({ text: 'go', turnId: 'r4' })
  await $.tool.call({ tool: 'Bash', command: 'ls' } as never)
  await $.turn.complete({ answer: '', durationMs: 1, isAborted: true, reason: 'aborted', turnId: 'r4' } as never)
  expect(session.appended().length).toBe(0)
})
