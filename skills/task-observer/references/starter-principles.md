# Starter Cross-Cutting Principles (optional seed)

Load triggers: the starter-set reconciliation is due (marker absent, an `offered:` line, or older than this file's set)

Starter set version: 6

This file is NOT the adopter's principles file. It is an optional seed:
a curated set of generic methodology principles, accumulated over a long
run of the task-observer loop and stripped of their provenance
(observation ids, dates, the originating setup's skill and client names).
The live file is `[workspace folder]/skill-observations/cross-cutting-principles.md`,
and its authority comes from the adopter's own evidence trail — so nothing
here takes effect until the adopter consciously imports it.

## Reconciliation

SKILL.md step 1 points here for the whole procedure; it carries only the
trigger and the one-line summary.

Offer it only in a review or a session the user opened for skill work,
never appended to another task's reply (it waits for the next review);
then load that file and follow its **Reconciliation** section: match by
substance, offer once in one line, import only what the adopter picks,
then — once answered — write the shipped version into the marker file,
alone on one line; never pre-populate silently.

**When to read this file:** only when the Session Start Protocol
(SKILL.md, step 1) finds the starter-set reconciliation due — the marker
`skill-observations/starter-principles-reviewed.txt` is absent, or holds
a version lower than the `Starter set version` line above. That is true
on a fresh install, on an existing install's first session after
upgrading to a bundle that ships this file, and again whenever a later
version grows the set. Never read it on an ordinary session start. The
reconciliation compares by substance, not title: an adopter who already
carries a rule under their own wording is covered, and only the uncovered
entries are offered. Bump the version line whenever entries are added or
materially changed, or existing installs never see the change.

**The offer is one line, made once, and says what the set is:** "the
bundle ships N starter principles — general rules for writing and
editing skills, read only when a skill is created or regenerated; M are
not covered by your file — want to see them?" On yes,
show only the uncovered ones and let the adopter pick. **A
recommendation that names an entry as evidence is a citation:** read
the cited bodies in full first, never titles, and say which artefact
motivated each entry you recommend, as the fresh-install pass below
does; an entry you have not read is listed, not recommended. A title
says what an entry is about, not what it shows, and the adopter chooses
on the evidence given here, one step before the import's "Fits:" line
would have checked it — a recommendation drafted from titles has cited
entries about something else, and only the import caught it. **The
marker records an answer, not an offer:** write the shipped version into the
marker file only after an explicit choice — seed all, seed some, or
start empty — and, after an import, only once the read-back below
finds it, so the offer never repeats until the set changes. The
marker is one line holding only that version as a bare integer (`4`),
with no prefix and no note beside it: the step 2 scan reports any
other text instead of comparing it. **A delegated answer
("decide yourself", "load them if we need them") defaults to start
empty:** import nothing, write the marker, record the delegation in
`checkpoints.log` (`<date> <time> starter set v<N> reconciled: 0
imported (delegated: started empty)`), and say in one line that the set stays available on
request. The default is the option that adds nothing unexamined, so a
delegation never becomes a silent seed. A reply
that does not address the offer is not a choice, and neither is a session
that had the offer due and no moment to ask it. **Record the wait, not
only the answer.** Such a session writes the marker as one line,
`offered: v<N> <K>`: N the shipped set's version, K the count of sessions
the offer has waited, 1 the first time, the previous K plus one after it.
The scan's `DUE:` line names K and the line to write. At K = 3, the
re-offer bound, sessions stop counting and the next review asks it as its
own question (`weekly-review.md`, Step 1); a session the user opened for
skill work may still ask it. Only an answer replaces the `offered:` line
with the bare version. The failure shape: a duty that only an answer
discharges, in a session that may not ask, stays due forever and leaves
no trace of having been skipped. Ask it as its own question, never as
the last line of another task's report, where it goes unread and the
next reply approves that report instead. **Never pre-populate silently:** the
live file's authority comes from the adopter's own evidence trail, and
unexamined imported rules contradict the pruning principle the file itself
carries (entry 11).

**On a fresh install, the comparison has no second operand — run an
evidence pass instead of offering all-or-nothing.** The procedure above is
a diff against the adopter's existing principles file. On a fresh install
there is none, M equals N, and "start empty, or seed" is the weakest
possible framing of the most consequential decision this file describes:
seeding all N imports rules with no local evidence, which entry 11 argues
against and the `Origin:` marker exists to flag; starting empty discards a
set that took a long run of the loop to accumulate. The useful answer is a
subset, and the evidence for choosing one is local, cheap to read, and
already on disk:

- commit history — a documented format or convention that is violated
  repeatedly is the argument for the principle that would have caught it;
- the installed skills and their structure — line counts, whether rules
  are enforced by a script or only stated, which skills delegate to
  subagents;
- existing enforcement scripts, hooks and CI;
- handover docs, memory notes, and any `CLAUDE.md`-equivalent, which are
  largely a record of corrections nobody logged.

**Offer first, read on yes — the offer stays one line.** On a fresh
install the line is: "the bundle ships N starter principles — general
rules for writing and editing skills, read only when a skill is created
or regenerated — want me to read this project's history and propose the
ones it supports?" Nothing
is read before the adopter answers, as with SKILL.md step 7's backfill
offer. On yes, do the reading in one batched pass, then offer the
evidence-grounded subset and say which artefact motivated each entry you
propose. An entry with no local evidence is not imported — the
rejections are as much a part of the pass as the imports. Where the pass
finds no evidence at all (an empty repository, no history), fall back to
the plain choice: start empty, or seed.

This is the same evidence pass SKILL.md step 7 ("First run") describes for
backfilling observations, over the same artefacts. A fresh install should
do the reading once and serve both, rather than twice or not at all; a
user-scope workspace spanning many repositories reads the one the session
started in, and says so.

**How to import:** copy the entries the adopter chooses (all, or a subset)
into the live file in the template format from `references/skill-authoring.md`,
setting `**Added:**` to the import date, `**Propagation:** opportunistic`,
`**Status:** active`, and adding `**Origin:** imported from starter set (#N)`
to each, N being the entry's number here. The Origin marker is
load-bearing: it tells every later review that the entry arrived without
local evidence, so the pruning pass can drop it as freely as any
single-observation rule. Imported principles that never
fire in the adopter's own work should be removed, not kept out of respect.

**Remap every entry number inside an imported entry.** Entries here cite
each other by number, and the live file numbers the imports in its own
sequence. Rewrite each "entry N" in an imported entry to that entry's live
number, or to "starter #N, not imported". Then grep the imported entries
for `entry [0-9]` and check every hit before the marker is written. For
example, a cited "entry 11" becomes "entry 4" where starter entry 11 was
imported as live entry 4.

**Read the import back before the marker certifies it.** The marker
records that the adopter answered, and a copy that never landed looks the
same from it. After copying, read the live file's `## Active Principles`
and find `imported from starter set (#N)` for every number picked. Write
the marker only when every one is there; otherwise redo the copy, or say
which numbers are missing. Then append one line to `checkpoints.log`
naming the picked numbers, so a later loss can be redone without asking
again: `<date> <time> starter set v4 reconciled: 3 imported (3, 7, 11)`,
with `0 imported` for a start-empty answer. The step 2 scan prints `DUE:
starter-set import lost` when that line records imports and the Active
Principles hold none.

**A skipped entry is recorded with what would make it apply, in the
marker's write.** A partial import is the expected outcome, and its
commonest reason is "not applicable yet": a condition that changes in the
adopter's work, never in this file's version, so the version-keyed
re-offer cannot fire for it, and a deferral recorded nowhere reads
exactly like a rejection. So the step that writes the marker also writes
`skill-observations/starter-principles-deferred.md`, one line per offered
entry not imported: `#N <title> — deferred until <condition>`, a
condition that can be named and can occur (a first published skill, a
first scheduled task), or `#N <title> — declined`. The review re-checks
each condition against the work since (`weekly-review.md`, Step 1) and
re-offers an entry whose condition has fired, one line each; the marker
still records the answered version.

**Extend `Origin:` with the evidence that justified the entry** — one line
naming the local artefact, after the `imported from starter set (#N)` part:

```text
**Origin:** imported from starter set (#3). Fits: a documented commit-message
format failed seven times in this repo's history with no gate in front of it.
```

One line, written while the reason is still in hand. It is what makes the
later pruning pass decidable: a principle whose cited evidence no longer
holds is a clear removal, whereas an unexplained import is
indistinguishable from an unexamined one at review time — so without the
line the set can only ever grow, which is the outcome entry 11 exists to
prevent.

## Contents

- 1. Open-source skills must include an open-source licence
- 2. Open-source skills must include author attribution and a feedback pathway
- 3. Skills with rules must include a pre-flight verification step
- 4. Open-source skills must not contain client-identifying information
- 5. Open-source skills must use tool-agnostic language, with concrete examples first
- 6. Skills that generate structured output must be grounded in multiple real examples
- 7. Subagents must have complete inputs and verified outputs
- 8. Graceful tool-failure recovery
- 9. Match interaction modality to conversation energy
- 10. Small actionable sets are presented inline AND saved to file
- 11. Skills require pruning, not just growth
- 12. Use canonical identifiers from source data, never reconstruct from derived fields
- 13. Skills that read or write workspace files must maintain a reference index
- 14. Scheduled tasks invoke skills; they do not reimplement them
- 15. Scheduled task prompts are lightweight orchestrators — intelligence lives in skills
- 16. Interrupted operations are partial operations — verify state before retrying
- 17. Never suggest manual typing of technical content as a workaround
- 18. Browser automation is a costly last resort
- 19. Skills recommending API access must note network-sandbox implications
- 20. Skills contain only behaviour-changing content
- 21. Use agent-agnostic language in open-source skills
- 22. Verifying current vendor guidance requires a dated changelog check, not just the docs page
- 23. Never aggregate across structurally different segments, or against an unmeasured baseline
- 24. Fetch the instance before describing it
- 25. One verified reason beats two, where the second is unchecked
- 26. A companion skill must declare its coverage boundary
- 27. Every skill ships as a bundle and is structured for progressive disclosure, regardless of size
- 28. Absence is never established by a summarising instrument
- 29. A skill holds method; dated values live in a workspace file the skill names
- 30. Adapted content pins its source and ships a diff check

---

### 1. Open-source skills must include an open-source licence
**Applies to:** all open-source skills
**Requirement:** Include a recognised open-source licence statement in the
skill preamble and a corresponding `LICENSE` (or `LICENSE.txt`) file in the
skill directory. Any commonly recognised licence is acceptable — CC BY 4.0
for prose-heavy skills, MIT or Apache 2.0 for code-heavy skills, CC BY-SA
or the GPL family for stronger copyleft. The choice belongs to the skill's
author; the requirement is that there *be* a licence.

### 2. Open-source skills must include author attribution and a feedback pathway
**Applies to:** all open-source skills
**Requirement:** Carry author and licence in the frontmatter (`license:`
plus `metadata:` with author and source) and repeat them in a one-line
footer at the end of the skill, which survives tools that strip frontmatter.
Open the body with what the skill does, not credits. Give the canonical
source and a feedback pathway (an issue tracker, a repository, a contact
address) as an offer to draft a report, in a short section just before the
footer. A published skill without a route back to its author cannot
improve from its readers.

### 3. Skills with rules must include a pre-flight verification step
**Applies to:** all skills with explicit rules or requirements
**Requirement:** Include a verification step where the agent re-reads the
skill's rules and checks its output against them before delivery. Rules
that are not enforced are suggestions.

### 4. Open-source skills must not contain client-identifying information
**Applies to:** all open-source skills
**Requirement:** No client names, project URLs, domain names, or proprietary
details anywhere in the skill, its references, or its examples. Enforce at
authoring time, at observation-logging time, and again at publication —
the log and the commit message are artefacts too.

### 5. Open-source skills must use tool-agnostic language, with concrete examples first
**Applies to:** all open-source skills
**Requirement:** Reference capabilities (browser access, file system access,
web search, a scheduler) rather than hard-coding a dependency on one
product. Skills are read by agents, not humans, and an agent pattern-matches
against concrete tool names in its toolset — so name the concrete tool for
the primary environment as an example, then give the generic fallback:
"In [environment], use `[tool]`. Elsewhere, use the available equivalent."
Generic-first phrasing optimises for human readability at the cost of
machine actionability.

### 6. Skills that generate structured output must be grounded in multiple real examples
**Applies to:** all skills that produce structured output (configs, markup,
code templates, data formats)
**Requirement:** Inform the skill with several real-world examples of the
target format, never a single instance — one example creates blind spots
around edge cases, advanced features, and format variations. Where the
resulting specification is too detailed for the skill body, put it in a
reference file and point to it.

### 7. Subagents must have complete inputs and verified outputs
**Applies to:** all skills that delegate content generation to subagents
**Requirement:** Use subagents for speed, but never let them guess at data
values. Safe delegations: validation, formatting checks, cross-reference
checks — anything where every required input can be passed in the brief.
Unsafe unless guarded: anything requiring live data. For data-bearing
tasks, the parent gathers the raw data first and passes it complete; a
subagent lacking a value writes a `[VERIFY: value not confirmed]`
placeholder rather than a plausible invention. After the return, the
parent verifies every concrete value against the source. Two sub-rules:
**(visualisation)** when delegating a chart or table, pass the exact data
in final display order — pre-filtered, pre-sorted — never a broader set the
subagent must rank, and spot-check content accuracy against the source,
not just layout; **(characterisation)** value-checking does not fire on
output stated as a *judgement* — a reported conflict, defect, risk or
readiness verdict has no unit to check — so any subagent claim that will
reach the user as a finding must be spot-checked by the parent at whatever
granularity makes it falsifiable (one grep is usually enough). Require
subagents to return locatable evidence (file, line, matched string) with
every claim; a claim without evidence is a claim to verify, not to relay.
A wrong value fails loudly when something computes with it; a wrong
characterisation is consumed by being agreed with, and agreement leaves no
trace.

### 8. Graceful tool-failure recovery
**Applies to:** all skills that use interactive tools
**Requirement:** When a tool interaction (a question widget, a form input)
is rejected or fails, recover conversationally without exposing internal
error states to the user. Rephrase in plain text and continue; do not
assume the user dismissed the interaction.

### 9. Match interaction modality to conversation energy
**Applies to:** all skills that gather user input
**Requirement:** Use structured tools (question widgets, forms) for
structured intake at the start of tasks. During free-flowing dialogue,
prefer plain-text questions. Do not downgrade a rich conversation to
multiple choice.

### 10. Small actionable sets are presented inline AND saved to file
**Applies to:** all skills that produce deliverable results
**Requirement:** When the result is a small set of actionable items (roughly
25 or fewer links, tasks, or similar), present it inline in the
conversation AND save it to a file — the file is the persistent record,
the inline list serves the immediate workflow. For larger sets the file is
primary and a summary is shown inline. Do not force the user to open a
file for something they will consume right now.

### 11. Skills require pruning, not just growth
**Applies to:** all skills
**Requirement:** During every review, look for content to remove with the
same deliberateness as content to add: rules from a single observation that
never recurred, sections never consulted, elaborate workflows users
consistently shortcut, complexity added "just in case" that never triggers.
A skill that only grows eventually becomes too heavy to be useful.

### 12. Use canonical identifiers from source data, never reconstruct from derived fields
**Applies to:** all skills that join, match, or cross-reference data from
more than one source
**Requirement:** Always use the canonical identifier from the source system.
Never reconstruct an identifier from a derived or transformed field
(generating a URL from a name, inferring an id from a slug). Reconstructed
identifiers introduce silent false positives that pass casual review and
corrupt the analysis. A curated lookup table is more work up front and
produces verifiable, auditable results.

### 13. Skills that read or write workspace files must maintain a reference index
**Applies to:** all skills that depend on, or produce, files in the shared
workspace
**Requirement:** Include a "Reference files" section listing the key files
with a one-line description each, maintained as a living index — added to
when files are created, pruned when they are superseded. Without it, a new
session loading the skill has no way to discover that relevant workspace
files exist, and the skill cannot leverage its own historical outputs.

### 14. Scheduled tasks invoke skills; they do not reimplement them
**Applies to:** all scheduled tasks that perform a workflow documented in a
skill
**Requirement:** A scheduled task's prompt loads the skill and follows its
instructions; it does not inline the workflow. The skill stays the single
source of truth: improvements flow into the scheduled execution
automatically, and the methodology remains shareable and versioned.
Duplicating skill content into a task prompt creates a maintenance fork
that drifts, and traps methodology in a non-shareable location.

### 15. Scheduled task prompts are lightweight orchestrators — intelligence lives in skills
**Applies to:** all scheduled tasks
**Requirement:** Task prompts carry no domain knowledge, source lists,
output formats, or filtering criteria; all of that belongs in a skill the
task invokes. Pattern: task prompt = "Load skill X, then follow its
instructions." This lets the skill improve independently of the task, be
invoked manually in ad-hoc sessions, and be observed by the task-observer
on every run. When creating any scheduled task, first ask whether a skill
exists for its domain — and if not, create the skill first.

### 16. Interrupted operations are partial operations — verify state before retrying
**Applies to:** all skills that perform bulk data operations or multi-step
mutations
**Requirement:** When an operation is interrupted, times out, or fails
partway, assume partial success, not total failure. Before retrying by the
same or another method, verify the current state — bulk inserts (some rows
succeeded), file operations (some files written), multi-step workflows
(some steps completed). The pattern: interrupt → verify state → adjust the
remaining work → proceed. Never assume a clean slate after a failure.

### 17. Never suggest manual typing of technical content as a workaround
**Applies to:** all skills and all conversational interactions
**Requirement:** When a tool-based workflow breaks (formatting, paste
failures, encoding), never suggest that the user manually type or
transcribe code, markup, structured data, or any technical content —
regardless of length. Find another machine-assisted route: a different
file format, a different delivery mechanism, a different tool. "It's only
N lines" is never a justification.

### 18. Browser automation is a costly last resort
**Applies to:** all skills that use or recommend browser automation
**Requirement:** Browser tool payloads compound as a conversation grows.
Any skill that uses them must document the cost, offer non-browser
alternatives where they exist, position the non-browser path as the
default when equally effective, and include a checkpoint for sessions that
exceed a small number of browser calls. Escalate strictly: fetch or search
tools first, the browser only after those have failed on a specific
source, and where the browser is needed but unavailable, wait for the user
rather than skipping, aborting, or inventing an alternative.

### 19. Skills recommending API access must note network-sandbox implications
**Applies to:** all skills that recommend direct access to a third-party
API
**Requirement:** Note that users in sandboxed environments (desktop agents,
corporate proxies) may need to allowlist the API's domain in their network
settings and restart the application before the call succeeds, and name
the domain(s) where known. Otherwise the user discovers the blocker
through failed requests mid-workflow.

### 20. Skills contain only behaviour-changing content
**Applies to:** all skills, open-source and internal
**Requirement:** Keep only content that changes the agent's behaviour at
execution time. Changelogs, version notes, history sections, credits,
self-narrating prose, and maintainer-facing context belong in a supporting
document, in commit history, or in a README — not in the skill. The test:
would removing this line change how the agent behaves? This does NOT cut
examples, anti-patterns, or worked scenarios — those are load-bearing for
rule adherence, because bare rules get violated more reliably than rules
with context. Every non-load-bearing line is token cost paid on every load
with no behavioural payoff.

### 21. Use agent-agnostic language in open-source skills
**Applies to:** all open-source skills
**Requirement:** Refer to the executing AI as "the agent" rather than by a
vendor's model name, except where the reference is genuinely specific to
that vendor: product names (an app, a CLI, a hosted chat), a config-file
naming convention, an architecture or API only that vendor has. Generic
references to the executor ("[model] does X", "tells [model] to") become
"the agent". This extends the tool-agnostic principle to actor references.
Internal skills that only ever run in one setup are exempt.

### 22. Verifying current vendor guidance requires a dated changelog check, not just the docs page
**Applies to:** all skills that verify or assert a third-party platform's
current guidance
**Requirement:** When a workflow confirms what a vendor currently
recommends, supports, or requires, check the vendor's dated changelog or
updates page — not only the documentation page (e.g. a search engine's
dated "updates" page alongside its docs). Fetched docs pages are cache
snapshots and have been observed serving week-stale versions missing new
properties; the changelog is dated and authoritative, and catches both a
stale fetch and changes since the skill was written. Corollary: any
"this property/change does not exist" claim about recently updated
documentation needs a second channel (changelog, raw fetch, or browser)
before delivery — channel staleness is the first hypothesis, not vendor
absence.

### 23. Never aggregate across structurally different segments, or against an unmeasured baseline
**Applies to:** all skills that report a metric summed, averaged, or ranked
over more than one segment (market, brand, client, instrument, template,
channel, time bucket), and all skills that attribute a failing check to a
change
**Requirement:** Before aggregating, check whether the segments are
structurally comparable — same instrument, same population size, same
denominator behaviour. If not, report per segment first, and aggregate
only with the heterogeneity stated. Aggregation is an editorial decision,
not a neutral default. The diagnostic: an aggregate over heterogeneous
segments always flatters one segment and buries another, **and the buried
one is usually the finding** — so when an aggregate produces a "weakness",
check whether a small segment is being drowned by a large one before
reporting it. The same error across time: a check that fails after a
change is attributed to the change only once the baseline is measured.
Run the check on the untouched state first — the base commit, the file
before the edit, the harness's own command on the unmodified tree — and
compare the two runs; a failure already present at the baseline is
inherited, and is reported as such, not fixed as if the change had
introduced it. "Before" and "after" are two segments, and a comparison
in which one of them was assumed green rather than measured is an
aggregate over a segment nobody looked at.

### 24. Fetch the instance before describing it
**Applies to:** all skills that describe, classify, or verify a specific
artefact — a URL, a DOM element, a host, a record, a file — from evidence
about it
**Requirement:** Before asserting what a specific artefact *is*, obtain the
artefact itself rather than reasoning from a signal that correlates with
it. Surface patterns are evidence *about* an artefact and get substituted
for it because they are already in hand while fetching costs a call; the
substitution is invisible in the output, because an inference from a
familiar-looking pattern reads exactly like a verified fact. Typical
errors: a matching DNS record read as proof a host served content when it
served a redirect; a URL sweep read as evidence of what links to those
URLs; character proximity in serialised HTML read as DOM containment; a
URL's shape read as its page type when the dataset carried a page-type
column. The diagnostic: name the evidence a claim rests on and ask whether
it is the artefact or a correlate; if a correlate, ask what fetching the
artefact would cost — usually one call. Two corollaries: where a dataset
already classifies the entity, read its field rather than re-deriving it;
where direct access is blocked, prefer another response-level channel
(an inspection tool, a rendered view) over an infrastructure-level signal.

### 25. One verified reason beats two, where the second is unchecked
**Applies to:** all skills that produce recommendations, advice, arguments,
or justifications
**Requirement:** Every supporting reason attached to a recommendation must
clear the same evidence bar as the recommendation itself. When a single
justification feels thin, state it more precisely rather than reaching for
a second; if a second reason cannot be checked in the moment, flag it as
unchecked or leave it out. The mechanism does not feel like invention: the
search for a second reason is a search for something *plausible that
points the same way*, and supporting reasons get a fraction of the
scrutiny precisely because they are not the load-bearing claim — yet they
are the part the reader has no independent way to check. A wrong
supporting reason transfers its unreliability to the sound claim beside
it. Corollary: before building an argument on figures from a document,
establish who authored them — inherited or third-party numbers deviate in
both directions and change which of them are worth contesting at all.

### 26. A companion skill must declare its coverage boundary
**Applies to:** all skills that document a surface someone else owns — a
tool, an MCP server, an API, a platform, a product — and any skill loaded
as a companion to a base skill
**Requirement:** State near the top which parts of the documented surface
the skill covers and which it does not. A companion is loaded precisely
because the agent does not know the tool, so the file's silence about a
surface is read as the surface not existing rather than as the file being
partial — and the load itself suppresses the exploration that would settle
the difference. Name the uncovered areas explicitly, even as a bare list
with no detail behind it; a named gap is a question the agent knows to
ask, an unnamed one is not. Read in the other direction: an existing
companion that declares no boundary has UNKNOWN coverage, not complete
coverage, so verify against the product before concluding a feature is
absent. Marking individual tools or endpoints as exercised versus
unexercised (see "Documenting an external tool surface" in
`references/skill-authoring.md`) does not substitute for this: no marking
scheme can describe a surface the file never mentions, and a skill can be
accurate on every line it contains while accounting for roughly half of
what the tool does.

### 27. Every skill ships as a bundle and is structured for progressive disclosure, regardless of size
**Applies to:** all skills, open-source and internal
**Requirement:** A skill is a directory, delivered and installed as one
bundle, whether it currently holds one file or twenty — there is no
single-file delivery format. Its structure follows progressive disclosure
from the first draft: SKILL.md carries the mental model, the rules that
change behaviour on every invocation, and a pointer list with explicit
load triggers; everything consulted only during one kind of episode (tool
inventories, recipes, taxonomies, per-variant detail, gotcha catalogues,
contract or clause extracts) lives in `references/`. A line-count
threshold (around 500 lines) marks only the point at which an existing,
not-yet-split skill gets retrofitted; it does not gate the structure of
new or substantially revised work. Rationale: a rule that switches on
artefact size creates two formats for one thing and a boundary every
consumer must re-derive, and one format removes the bare-SKILL.md
truncation class of install failures outright.

### 28. Absence is never established by a summarising instrument
**Applies to:** all skills that make claims about the contents of an
artefact — a sheet, a page, a listing file, a repository, a report, a
tool surface
**Requirement:** No statement of the form "X is not in Y" may rest on an
instrument that summarises, samples, renders or answers a question about
Y — a document connector's table view, a fetch tool's answer, a search
result, a rendered summary. Presence can be established by such an
instrument (it found the thing); absence cannot, because "the thing is
absent" and "the instrument did not look" produce identical output and
read as equally confident prose. Absence needs the raw artefact — the full
sheet, the raw HTML or listing file, the complete export — and a literal
match run over it; the claim names the instrument that produced it or
does not ship, and a claim whose instrument is a summariser is removed,
never softened. Where an instrument returns both a declared size and a
rendering (a table range and its rows, a count and a page), compare the
two before reading anything out of it; a mismatch means a sample, not the
population. Prefer the interface that returns the artefact to the one
that returns a summary of it, because only the latter can silently
shorten.

An empty result means nothing until the instrument has been shown to run.
Check each tool a filter calls (`command -v`), never discard the stderr of
a filter whose failure would read as "no match", run it once on an input
known to match, and make a watch loop print its full initial state on its
first pass, so that zero events can only mean it never ran. A missing tool
and a clean search print the same nothing. Delete a raw capture only after
its parser has printed the raw line count and the first error line.

Presence has its counterpart: a read that returns *something* has not
returned *the thing*. Block pages, captchas and login interstitials arrive
as successful responses with a title and a URL. Assert a shape of the
expected content (the site's own container, an expected phrase, a length
floor) before using a page's text, and in a batch print that verdict per
page, so one block page cannot hide in a run of successes.

### 29. A skill holds method; dated values live in a workspace file the skill names
**Applies to:** all skills, open-source and internal
**Requirement:** A skill holds method, rules and workflow — what is as
true next year as today. Anything with a date or a current value —
goals, figures, rates, schedules, client and source mappings, logs —
lives in a workspace file the skill names (in its reference index,
entry 13). The skill is the single owner of the method; the file is
the single owner of the values. When two skills need the same value,
both point at the file and neither copies it. Rationale: a dated value
inside a skill goes stale silently — the skill is loaded as if it were
current, changing a number takes a skill review, and copies held by two
skills diverge. A value in a workspace file is updated without a review
and lives in one place.

### 30. Adapted content pins its source and ships a diff check
**Applies to:** every skill that adapts text (prompts, rules, procedures)
from an external source that keeps changing; installed-whole skills are
updated by their installer instead
**Requirement:** Record where adapted content came from in a form a script
can check: the source, the exact version taken (a pinned commit, or a URL
with its retrieval date), the paths watched, and a map from each upstream
part to the place in the skill that holds it. "What changed since" is one
command. The pin moves every time the diff is reviewed, whether or not
anything was taken, or the same diff is reviewed again next time. A skill
with nothing to pull says so (`none`), so absence of the record is never
ambiguous.
