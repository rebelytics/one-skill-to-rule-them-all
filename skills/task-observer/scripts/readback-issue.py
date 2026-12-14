#!/usr/bin/env python3
"""readback-issue.py — the read-back after posting an issue or a comment
(references/skill-authoring.md, "A draft a person will paste is checked the
way it will be consumed", item 3), as one command with its own controls.

Usage
-----
  python3 scripts/readback-issue.py <draft-file> <owner/repo> <issue-number>
  python3 scripts/readback-issue.py --comment <draft-file> <owner/repo> <comment-id>
  python3 scripts/readback-issue.py [--comment] <draft-file> --json <saved-api-response.json>

  <draft-file>   the file that was posted. For an issue its first line is
                 the title and the rest is the body; one empty line right
                 after the title is the separator and not part of the body.
                 With --comment the whole file is the body.
  <owner/repo> <n>
                 fetched with `gh api repos/<owner/repo>/issues/<n>` (or
                 `.../issues/comments/<id>` with --comment), read as JSON:
                 the fields are taken from the JSON, never through `-q` or
                 `--jq`, which append a newline that a line-by-line compare
                 then reports as an extra blank line.
  --json <file>  compare against a saved API response instead of fetching.

Prints one verdict line per field — `title: IDENTICAL`, `body: IDENTICAL
(N lines, M blank)`, or `<field>: DIFFERS at line K: draft '…' / published
'…'` — and nothing else on success. Nothing is normalised: blank lines,
trailing newlines and line endings all count, because the property under
test is the exact text.

Before any verdict the comparison runs its controls: the draft body against
itself must read IDENTICAL, and against a copy with one blank line removed
(or one character changed, for a body with no blank line) must read DIFFERS.
A comparison that cannot tell those apart certifies nothing, so a failed
control prints `CONTROL FAILED` and no verdict.

Exit status: 0 every field identical; 1 a field differs; 2 refused, no
verdict — a fetch that failed or returned no JSON, a draft or published
field that is empty (two empty inputs compare equal), a control that
failed, or a usage error.

Python 3, standard library only; a file, never an inline loop, so no shell's
word splitting decides which arguments the fetch receives.
"""
import json
import subprocess
import sys

sys.dont_write_bytecode = True


def die(msg):
    print(msg, file=sys.stderr)
    sys.exit(2)


def first_diff(a, b):
    """None when a == b, else (line number, draft line, published line)."""
    if a == b:
        return None
    la, lb = a.split("\n"), b.split("\n")
    for i in range(max(len(la), len(lb))):
        x = la[i] if i < len(la) else "<no line>"
        y = lb[i] if i < len(lb) else "<no line>"
        if x != y:
            return i + 1, x, y
    return len(la), "<line endings or a final newline differ>", ""


def controls(body):
    if first_diff(body, body) is not None:
        return False
    lines = body.split("\n")
    if "" in lines[:-1]:
        k = lines.index("")
        altered = "\n".join(lines[:k] + lines[k + 1:])
    else:
        altered = body[:-1] + ("x" if body[-1:] != "x" else "y")
    return first_diff(body, altered) is not None


def main(argv):
    comment = False
    if argv[:1] == ["--comment"]:
        comment, argv = True, argv[1:]
    if len(argv) == 3 and argv[1] == "--json":
        draft_path, src = argv[0], ("json", argv[2])
    elif len(argv) == 3:
        draft_path, src = argv[0], ("gh", argv[1], argv[2])
    else:
        die("usage: readback-issue.py [--comment] <draft-file> <owner/repo> <number>  |  [--comment] <draft-file> --json <file>")
    try:
        with open(draft_path, encoding="utf-8", newline="") as fh:
            draft = fh.read()
    except OSError as e:
        die(f"REFUSED — draft unreadable: {e}")
    if src[0] == "json":
        try:
            with open(src[1], encoding="utf-8", newline="") as fh:
                raw = fh.read()
        except OSError as e:
            die(f"REFUSED — saved response unreadable: {e}")
    else:
        path = f"repos/{src[1]}/issues/comments/{src[2]}" if comment else f"repos/{src[1]}/issues/{src[2]}"
        try:
            r = subprocess.run(["gh", "api", path], capture_output=True)
        except OSError as e:
            die(f"REFUSED — the fetch did not run ({e}); nothing compared")
        if r.returncode != 0:
            die(f"REFUSED — `gh api {path}` exited {r.returncode}: {r.stderr.decode('utf-8', 'replace').strip()}; nothing compared")
        raw = r.stdout.decode("utf-8", "replace")
    try:
        pub = json.loads(raw)
    except ValueError:
        die("REFUSED — the response is not JSON; nothing compared")
    if not isinstance(pub, dict):
        die("REFUSED — the response is not one issue or comment object; nothing compared")
    if comment:
        fields = [("body", draft, pub.get("body") or "")]
    else:
        title, _, body = draft.partition("\n")
        title = title[:-1] if title.endswith("\r") else title
        if body.startswith("\r\n"):
            body = body[2:]
        elif body.startswith("\n"):
            body = body[1:]
        fields = [("title", title, pub.get("title") or ""), ("body", body, pub.get("body") or "")]
    for name, want, got in fields:
        if not want:
            die(f"REFUSED — the draft's {name} is empty: two empty inputs compare equal; nothing compared")
        if not got:
            die(f"REFUSED — the published {name} is empty or absent: check the number and the fetch; nothing compared")
    if not controls(fields[-1][1]):
        die("CONTROL FAILED — the comparison did not tell the draft from an altered copy; no verdict")
    rc = 0
    for name, want, got in fields:
        d = first_diff(want, got)
        if d is None:
            lines = want.split("\n")
            if lines[-1] == "":
                lines.pop()   # a final newline ends the last line; it opens none
            extra = f" ({len(lines)} lines, {sum(1 for l in lines if l.strip() == '')} blank)" if name == "body" else ""
            print(f"{name}: IDENTICAL{extra}")
        else:
            rc = 1
            print(f"{name}: DIFFERS at line {d[0]}: draft {d[1]!r} / published {d[2]!r}")
    return rc


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
