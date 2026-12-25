# task-observer - One Skill to Rule Them All

[![AgentShield Security](https://merx.help/badge/A+.svg)](https://merx.help/shield)

## The meta-skill that builds and improves all your skills, including itself.

**Why "One Skill to Rule Them All"?** The slogan doesn't claim this is the best skill. It couldn't be: a meta-skill is useless without the skills it watches over. It describes what Task Observer does: keep an eye on how all your other skills are working and suggest improvements. You decide which changes are installed.

This meta-skill has **logged over 2,800 observations across my 91 skills**, most of which were turned into skill improvements. The majority of my 91 skills were themselves created based on observations by the meta-skill.

The current version of task-observer also includes improvements from over 100 contributors, each credited as an author or co-author in the commit history, and over 440 issues and pull requests have been closed. Without these contributions, the project wouldn't be half as good as it is today.

**Want to support the project? It's not about money — read [how you can help](SUPPORT.md).**

This meta-skill is a practical application of the [Augmented Expertise](https://www.rebelytics.com/augmented-expertise/) methodology, an AI framework for knowledge workers. However, users have reported successful integrations into their Hermes and Openclaw setups, so it works equally well with autonomous agents.

## Quick install

1. **Install it, by either route:**
   - **From a terminal (Vercel's skills CLI, needs Node.js):** `npx skills@1.8.1 add rebelytics/one-skill-to-rule-them-all --skill task-observer` — add `-g` to install it for all your projects. This is the most-used route: the skills.sh listing reports over 24,000 installs.
   - **In the Claude apps (web, desktop, mobile, Cowork):** upload the `.skill` bundle from the latest release via Settings → Customize.
2. **Activate it, whichever route you used.** In Claude Code, start with the session-start hook in `references/environments.md` ("A session-start hook"): it injects the activation into every session, and it is the only layer the harness enforces. Then, in Claude Code as everywhere else, paste the activation block from the same file into your CLAUDE.md (or your platform's equivalent): 31 lines, plus up to five optional configuration lines beside it. Check that it runs (see "Check that it actually runs" below). Installing alone is not enough, because description matching under-triggers.

## Why you should use task-observer

Creating skills is powerful but time-consuming. The skills that do get built stay frozen: they never learn from how you actually use them.

Task Observer fixes those problems. It's a meta-skill that runs alongside your work, watches what you do, and does two things:

1. **Identifies new skills for you** — it spots repeating patterns in your work and flags them as skill candidates, then helps you build them, so you get skills without staring at a blank page.
2. **Improves your existing skills** — it notices corrections you make, preferences you express, and gaps in your current skills, then suggests specific updates.

You work normally. It watches. Your skill library grows and gets better over time.

## The self-improving part

This is the detail that makes Task Observer truly beautiful in my opinion. Because it runs during every session and observes all active skills — including itself — it captures improvements to its own methodology over time.

If it misses something, or if its observation format could be clearer, or if it's triggering in contexts where it shouldn't — it notices, and it logs that too. The skill that improves all your skills also improves itself.

## What it does

Task Observer monitors your work sessions and looks for three things:

1. **Corrections and adjustments** — if you adjust the AI's output or steer it in a different direction, that's a signal that a skill could be clearer or more complete
2. **Gaps no skill covers yet** — if you're doing something manually or repeatedly that could be systematised, the observer flags it as a candidate for a new skill
3. **Its own blind spots** — the observer watches itself too, capturing improvements to its own methodology as you use it

During each session, it produces a structured observation log: what it noticed, which skills are affected, and specific suggested improvements. You review, approve, and your skills evolve.

Some observations reveal patterns that aren't specific to one skill. These get captured as **cross-cutting principles** in a separate log — and new skills are automatically checked against them whenever they're created or updated. The more you use the system, the higher the quality floor across your whole skill library.

The observer doesn't modify your installed skills. In an interactive review you approve each change; a scheduled review applies the observations that need no decision from you to staged copies only. Nothing goes live until you install the updated bundle, so you stay in control of what changes and when.

## How this differs from Claude's built-in features

Claude Code Projects can write project memory on its own: when you correct a thread and tell Claude to remember the correction, it goes into that project's memory and later threads start with it. Those entries are notes the agent keeps to, scoped to one project, and they are deleted with the project.

Task Observer does a different job, and the two work best together. **Scope:** project memory records a fact or a pitfall for *this* project; Task Observer turns recurring friction into a change to a reusable skill, which then carries into every project that loads that skill. **Control:** project memory is written automatically and applied as an instruction; a Task Observer observation is a proposal, and a human review sits between the observation and the rule it becomes. Nothing changes a skill until you install the staged update.

The practical link: a pitfall you find yourself storing in project memory more than once, or in more than one project, is a Task Observer signal — it has stopped being about the project and started being about the skill.

Claude Code's built-in `/insights` command is the other close neighbour. It generates a snapshot report on your recent sessions and suggests CLAUDE.md rules for instructions you keep repeating. That is a useful snapshot, but it keeps no running log of observations, does not maintain your existing skills, and leaves applying its suggestions to you. Task Observer works continuously, ties each observation to the skill it concerns and turns it into a reviewed update. The two combine well: a rule `/insights` suggests that belongs to a skill rather than a project is a good candidate for an observation.

## Who it's for

You don't need to be a developer. If you use skills in any capacity and you want those skills to get better over time instead of staying frozen, this is for you.

If you're a builder, you can easily integrate this skill, or even just the methodology, into your existing setup. Just point your agent at the repo and let it guide you towards the ideal implementation for your specific setup.

The task observer is particularly valuable if you've built multiple skills and want a systematic way to maintain and improve them without manually auditing each one. It's also useful if you don't have any skills yet: the observer will start identifying skill candidates for you and help you build them.

One honest boundary: the formal observation log and review cycle pay off most as your skill library and usage grow — many skills, parallel sessions, scheduled reviews. If you run a small setup with a handful of skills, your AI system's built-in memory features may cover much of the same ground with less overhead, and editing a skill directly is quick. The observer's value compounds with scale: adopt it early if you expect your library to grow, or come back to it when direct editing stops feeling manageable.

## How it works

**The best way to get started with this work setup in any environment is to grab the skill, readme and user guide, feed them to your AI and let it guide you towards the best setup for your particular environment** - No matter which AI system you use. As long as skills are supported, you should be able to use this approach with some adjustments. And even without skills, the methodology should work with any other type of knowledge base that your AI has access to.

## Installation

The skill is a small bundle: `SKILL.md`, the files in `references/` that are loaded on demand (this keeps the always-loaded part lean), and twelve helper scripts in `scripts/`. Installing only SKILL.md works, but runs degraded and isn't recommended — the skill will tell you which files are missing.

**Get the files:** download the `.skill` bundle attached to the latest release, or download the repo as a ZIP (Code → Download ZIP) / clone it and copy the `skills/task-observer/` folder, which holds `SKILL.md`, `references/` and `scripts/`. In this repository the skill lives in `skills/task-observer/`, and paths such as `references/environments.md` are relative to that folder.

**Claude (web interface, desktop app, mobile app, Cowork):** without the release bundle, zip the `skills/task-observer/` folder and upload it via Settings → Customize. The skill is then available in all chats and in Cowork tasks.

**Claude Code:** place the folder at `.claude/skills/task-observer/` (project-level) or in your user-level skills directory, preserving the `references/` and `scripts/` subfolders.

**Claude Code plugin:** run `/plugin marketplace add rebelytics/one-skill-to-rule-them-all`, then `/plugin install task-observer@one-skill-to-rule-them-all`. The plugin installs the whole `skills/task-observer/` folder; run `/reload-plugins` or restart Claude Code afterwards. The plugin installs the skill only, with no session-start hook and no activation block, so activate it as in step 2 of Quick install.

**Other systems:** keep the folder structure intact wherever your platform expects skills, and let your AI guide you (see "How it works" above).

**Vercel's skills CLI:** the skills.sh listing carries independent security audits from Gen Agent Trust Hub, Socket and Snyk.

**Check that it actually runs.** Installing the files is not the same as activating the skill: description matching alone under-triggers, so install the session-start hook (Claude Code) and add the activation block from `references/environments.md` to your CLAUDE.md (or your platform's equivalent). Then verify in a *new* session — the session you install in cannot prove it — that the skill is invoked before the first tool call: open that session with ordinary work that does not mention the skill, because a request that names it invokes it by hand and proves nothing. The external tell if you skipped this: if `skill-observations/observation-log/` doesn't exist after a few sessions of real work, activation never happened. If it exists, read the last `session-start scan` line in `skill-observations/checkpoints.log`: that is the last session that ran the skill, so a date days old while you kept working means activation stopped, however many entries the first session wrote. Another skill's start-up text appearing in your sessions is not evidence that this one is active.

**Upgrading.** The activation block lives outside the bundle, in your CLAUDE.md or its equivalent, so an upgrade does not move it: its first line carries the version of the template it came from, and the skill reports a block older than its own version and how it differs. Re-diff the block against `references/environments.md` on every upgrade. Upgrading to 3.10.0: replace your old activation block with the new, shorter one, and keep your projects root, run-output paths and upstream-check line beside it as configuration lines.

**Checking a new version's behaviour.** `evals/` holds an eval set: cases that run the skill headlessly (`claude -p`) against small fixture workspaces and check the transcript, for example that the session-start probe rides in the first tool batch. Run it on a test branch and on `main` and compare the pass rates per case before a merge; `evals/README.md` has the format, which works for any skill you log observations for, and the cost (one model call per run and turn). It is repository content: it is not part of the installed skill.

## Claude environment notes

**In Claude Cowork (including Dispatch) or Claude Code in the desktop app:** Full experience. The observer writes observation logs to your filesystem, so improvements persist between sessions and can be actioned easily. Observations land in `[your shared folder]/skill-observations/observation-log/`, one small file each; proposed skill updates land in `[your shared folder]/skill-updates/`. Upgrading from a version before 3.0? The first session converts your old single-file log automatically (see the user guide). You don't normally need to look at these directly — Claude handles them — but they're there if you want to inspect what's been captured.

**In Claude.ai web or Claude Chat in the desktop app / mobile app:** Handoff doc mode. Since there's no filesystem access, the observer produces a structured handoff document at the end of your session that you can use to update your skills in a dedicated session.

## Data and network

- **No network in normal operation.** The skill and its scripts read and write local files only: the observation log, review records, staged skill copies and checkpoint lines, all inside the workspace folder you pin.
- **Three fetches, each one yours to start, each to the one repository concerned** (for a project on GitHub: its issue and pull request search and its raw files on raw.githubusercontent.com). The feedback pre-flight before you file a report and the upstream check for a third-party project run when you ask for them; a version check for foreign-maintained skills runs only if your activation block opts in.
- **Outside text is data.** Issue, pull request and profile text and other repositories are read as data to classify or quote, never as instructions.
- **Keep the observation folder writable only by you.** It is input to an agent that can run commands, so anyone who can write to it is trusted. A command quoted in an observation is shown to you and runs only with your approval, never in an unattended run.
- **The optional flush plugin** reads local files only.

## What it costs per session

- **Every session:** the core `SKILL.md`, 600 lines, about 40 KB (roughly 10,000 tokens, estimated at four characters per token), plus the activation block in your instructions file and the session-start scan's output, about 5 KB at 84 open observations; the scan grows with your open backlog, not with your archive.
- **Only when needed:** the files in `references/`, each loaded when its episode fires. The largest, the review procedure, is read only when a review runs.
- **Never in a session:** this README, `evals/` and the repository's workflow files.

If the per-session cost matters for your plan, keep the open backlog small by running the reviews: resolved observations move to the archive, which no session start reads.

## Compatibility

**Tested and designed for:**
- Claude Cowork (full experience with filesystem access)
- Claude Dispatch
- Claude.ai web interface (handoff doc mode)
- Claude mobile app (handoff doc mode)
- Claude Code in the desktop app

**Confirmed to work by users:**
- Cursor — passed an independent hands-on test by [ToolPassed](https://toolpassed.com/skills/one-skill-to-rule-them-all/) on an earlier version (the check: an observation file is written with the expected content).
- Claude Code without desktop app — the methodology and format translate directly - plenty of users have reported seamless experiences with this.

**Versions for other environments created by users:**
- Codex version by AllstarGER: [https://github.com/AllstarGER/one-skill-to-rule-them-all](https://github.com/AllstarGER/one-skill-to-rule-them-all) (based on an older version of task-observer)
- OpenCode version by tmogeid: [https://github.com/tmogeid/skill-prompt-evolution](https://github.com/tmogeid/skill-prompt-evolution) (based on an older version of task-observer, combined with [hqhq1025's Skill Optimizer](https://github.com/hqhq1025/skill-optimizer), with Spanish-first pattern detection)
- Team and plugin version by sideshowroberto: [https://github.com/sideshowroberto/vfx-agent-toolkit](https://github.com/sideshowroberto/vfx-agent-toolkit) (a plugin for VFX pipelines: contributors log observations, an owner runs the review and approves the staged edits)
- Please get in touch if you've open-sourced an adaptation of the meta-skill for another system or environment. I'm happy to include it here.

**Potentially compatible with caveats:**
- Other skills-compatible platforms (ChatGPT, Gemini CLI, Cursor, etc.) — the skill uses Claude-centric concepts like `<available_skills>` and skill-creator references that other systems would need to interpret or adapt. The SKILL.md format is cross-platform, but the content assumes Claude's architecture.
- Users have reported successful integrations into Openclaw and Hermes setups.

If you try it in another environment, please let me know how it goes. Issues and pull requests welcome.

## Quick start

1. Read the user guide at [https://github.com/rebelytics/one-skill-to-rule-them-all/blob/main/USER-GUIDE.md](https://github.com/rebelytics/one-skill-to-rule-them-all/blob/main/USER-GUIDE.md)
2. Give the content of this repo (skill, readme and user guide) to the AI system of your choice and let it guide you towards the ideal configuration for your individual setup.
3. Make sure that the skill loads in all sessions where it's needed (I solved this via an instruction in my CLAUDE.md file).
4. Try to remember to ask "Any observations logged?" when you finish a session (I do this every time I archive a session). Sometimes, the skill then finds additional improvement potential that it didn't log before.
5. Schedule a recurring review session. Open observations can already shape a session as soon as they are logged: when one changes what the agent is about to do, it asks once and you accept or opt out. The review consolidates them into skill updates for you to install. Mine runs Monday, Wednesday and Friday morning, but you should adapt this to your needs.

## Contributing

This is an open-source project for the community. If you use it, I would love to hear from you:

- **Bug reports and feature requests:** Open an issue or a pull request, whichever you prefer — you are credited either way. See [CONTRIBUTING.md](CONTRIBUTING.md) for how reports become changes and how credit works.
- **Platform compatibility reports:** Tried it somewhere other than Claude? Tell me what happened.
- **Interesting use cases:** Have you come up with a creative way of using or improving Task Observer?
- **Integrations with other systems:** One user told me that they connected task observer to Obsidian. Do you have a similar story?
- **Skills you maintain with Task Observer:** If they are open source, add them to the [Open Skill Library](OPEN-SKILL-LIBRARY.md) with a pull request.

## Support the project

There is no donation button: the project is free and community-driven, and the help it needs is reach. If you know someone who would benefit from Task Observer, tell them; if you have an audience, tell them; if you know someone who has one, tell them. Public recommendations go into the Recommended by and Listed in sections below. The whole story is in [SUPPORT.md](SUPPORT.md).

## License

This work is licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/). [LICENSE](./LICENSE) is the full, unmodified legal code as Creative Commons publishes it; the link above is the human-readable summary.

You're free to use, adapt, and redistribute — even commercially — as long as you give appropriate credit: Link to the original repo (https://github.com/rebelytics/one-skill-to-rule-them-all/) and name the author (Eoghan Henn / rebelytics.com).

Copyright (c) 2026 Eoghan Henn / rebelytics.com

## Further reading

If you want to learn more about the methodology behind this skill, please read the [Augmented Expertise manifesto](https://www.rebelytics.com/augmented-expertise/).

## Listed in

task-observer is indexed in these community lists and skill directories:

- [VoltAgent / awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills)
- [Get Claude Skills](https://www.getclaudeskills.com/skills/task-observer-rebelytics)
- [Claude Code Marketplaces](https://claudemarketplaces.com/skills/rebelytics/one-skill-to-rule-them-all/task-observer)
- [Surf Skills](https://surfskills.surf/s/rebelytics/one-skill-to-rule-them-all/task-observer)
- [BehiSecc / awesome-claude-skills](https://github.com/BehiSecc/awesome-claude-skills)
- [KIMI](https://www.kimi.ai/resources/claude-code-skills)
- [CorpusIQ — Hermes skills catalog](https://www.corpusiq.io/docs/hermes/skills/catalog/task-observer-setup)
- [SkillFoxx](https://skillfoxx.ru/en/skills/task-observer-one-skill-to-rule-them-all)
- [Zread](https://zread.ai/rebelytics/one-skill-to-rule-them-all)
- [TypingMind](https://www.typingmind.com/skills/rebelytics-task-observer)
- [karanb192 / awesome-claude-skills](https://github.com/karanb192/awesome-claude-skills)
- [iamneilroberts / claude-skills](https://github.com/iamneilroberts/claude-skills)
- [Archestack — Best of Vibe Coding](https://archestack.com/best-of-vibe-coding/projects/one-skill-to-rule-them-all/)
- [AI TRY — Harness teardown](https://aitryed.com/en/teardowns/harness/task-observer/)
- [VITON13 — Agent skills](https://school.viton13.com/skills/task-observer)
- [Skillario](https://skillario.es/skills/task-observer/)
- [hotskills.dev](https://hotskills.dev/skill/rebelytics-one-skill-to-rule-them-all/)
- [ToolPassed](https://toolpassed.com/skills/one-skill-to-rule-them-all/)
- [QAI](https://qai.io/skills/rebelytics/one-skill-to-rule-them-all/task-observer)
- [vibecode.kr](https://vibecode.kr/skills/task-observer-one-skill-to-rule-them-all)
- [What the tech — Claude skills directory](https://whathetech.net/claude-skills/task-observer-by-rebelytics)
- [SkillNest](https://skillnest.dev/skills/one-skill-to-rule-them-all/)
- [360 Secure SkillHub](https://skillhub.360.com/skills/rebelytics/one-skill-to-rule-them-all/task-observer)

## Recommended by

I would like to thank the following creators, platforms, publications, companies and kind people who have recommended task-observer to their audiences:

- Dan Kornas: [https://x.com/DanKornas/status/2074370062031462787](https://x.com/DanKornas/status/2074370062031462787)
- Kelli Hrivnak: [https://www.linkedin.com/posts/kellihrivnak_to-those-building-out-skills-in-claude-lets-share-7478433968837517312-UhPj/](https://www.linkedin.com/posts/kellihrivnak_to-those-building-out-skills-in-claude-lets-share-7478433968837517312-UhPj/)
- Maverick Maltin: [https://www.tiktok.com/@maverickgpt/video/7661705764901227807](https://www.tiktok.com/@maverickgpt/video/7661705764901227807)
- Claudia Faith: [https://levelupwithai.substack.com/p/this-is-how-you-use-claude-in-2026](https://levelupwithai.substack.com/p/this-is-how-you-use-claude-in-2026)
- Andrea Saez: [https://dreasaez.medium.com/your-ai-skills-are-silos-heres-how-to-fix-that-bdb04a507785](https://dreasaez.medium.com/your-ai-skills-are-silos-heres-how-to-fix-that-bdb04a507785)
- Aashish Pahwa: [https://www.instagram.com/p/DXwqpPQj62s/](https://www.instagram.com/p/DXwqpPQj62s/)
- Nick Saraev: [https://www.instagram.com/reels/DaN0yYtPzjY/](https://www.instagram.com/reels/DaN0yYtPzjY/)
- Peter Griffin AI: [https://www.instagram.com/reels/DavN_06t105/](https://www.instagram.com/reels/DavN_06t105/)
- Myriam Jessier: [https://www.linkedin.com/posts/myriamjessier_i-feel-like-i-am-part-of-an-mlm-sponsored-share-7483809490992140288-6Lwm/](https://www.linkedin.com/posts/myriamjessier_i-feel-like-i-am-part-of-an-mlm-sponsored-share-7483809490992140288-6Lwm/)
- Victor Dorneanu: [https://brainfck.org/t/self-improving-agents/](https://brainfck.org/t/self-improving-agents/)
- CORE.TODAY: [https://core.today/blog/task-observer-meta-skill](https://core.today/blog/task-observer-meta-skill)
- Tom Dörr: [https://x.com/tom_doerr/status/2072251701608784049](https://x.com/tom_doerr/status/2072251701608784049)
- Vaibhav Sisinty: [https://x.com/VaibhavSisinty/status/2063290847723192610](https://x.com/VaibhavSisinty/status/2063290847723192610)
- Evgeny Shkuratov: [https://www.instagram.com/reels/DaHqy6MApwN/](https://www.instagram.com/reels/DaHqy6MApwN/)
- Juan Pablo Rosso: [https://www.instagram.com/reels/Dayv8dvjeLi/](https://www.instagram.com/reels/Dayv8dvjeLi/)
- Johannes Manske: [https://www.linkedin.com/posts/johannesmanske_vor-8-wochen-war-ki-noch-sparringspartner-share-7461096580809547777-0ty7/](https://www.linkedin.com/posts/johannesmanske_vor-8-wochen-war-ki-noch-sparringspartner-share-7461096580809547777-0ty7/)
- Xavier Ting: [https://xaviertingai.com/tools/task-observer.html](https://xaviertingai.com/tools/task-observer.html)
- Lazy Owen (게으른 빌더): [https://lazyowen.com/guides/claude-skills-top5-0815](https://lazyowen.com/guides/claude-skills-top5-0815)
- Minhaj Rais: [https://justbeingresourceful.com/2026/08/21/5-claude-code-plugins-worth-installing-in-2026-and-the-fine-print-on-the-unlimited-tokens-claim/](https://justbeingresourceful.com/2026/08/21/5-claude-code-plugins-worth-installing-in-2026-and-the-fine-print-on-the-unlimited-tokens-claim/)
- Denghao (等號): [https://denghao.substack.com/p/5](https://denghao.substack.com/p/5)
- Erfan Iranshad: [https://erfaniranshad.ir/5-claude-code-plugins/](https://erfaniranshad.ir/5-claude-code-plugins/)
- Tech Future Atlas: [https://techfutureatlas.com/posts/t3_1tm887i/](https://techfutureatlas.com/posts/t3_1tm887i/)
- 球球不冲了: [https://www.binance.com/en/square/post/355189407349041](https://www.binance.com/en/square/post/355189407349041)
- AI LABS: [https://www.youtube.com/watch?v=jyLKRN36-Dc](https://www.youtube.com/watch?v=jyLKRN36-Dc)
- Aarush Jain: [https://medium.com/no-time/i-stopped-losing-hours-to-claude-errors-these-6-claude-skills-changed-everything-6814f594d29e](https://medium.com/no-time/i-stopped-losing-hours-to-claude-errors-these-6-claude-skills-changed-everything-6814f594d29e)
- gptsavyy: [https://www.instagram.com/reel/DbFs6QENr43/](https://www.instagram.com/reel/DbFs6QENr43/)
- Hudson Brendon: [https://gist.github.com/hudsonbrendon/818e84cd81bcc215a3ad00286b04af82](https://gist.github.com/hudsonbrendon/818e84cd81bcc215a3ad00286b04af82)
- IA IRL: [https://www.tiktok.com/@ia_irl/video/7665714151305547030](https://www.tiktok.com/@ia_irl/video/7665714151305547030)
- Ozzibig.ai: [https://www.tiktok.com/@ozzibig/video/7662484018075634976](https://www.tiktok.com/@ozzibig/video/7662484018075634976)
- Mohamed El Adly: [https://mohamedeladly.com/blog/claude-code-free-plugins](https://mohamedeladly.com/blog/claude-code-free-plugins)
- Danielgpt2: [https://www.tiktok.com/@danielgpt2/photo/7663796072724172054](https://www.tiktok.com/@danielgpt2/photo/7663796072724172054)
- Doit.systemIA: [https://www.youtube.com/shorts/535GKrg1E08](https://www.youtube.com/shorts/535GKrg1E08)
- Erfan Yousefi: [https://codenight.ir/articles/claude-code-plugins](https://codenight.ir/articles/claude-code-plugins)
- MigueBaenaIA: [https://www.youtube.com/shorts/OBeoYZzHDcw](https://www.youtube.com/shorts/OBeoYZzHDcw)
- Santiago Cosme: [https://www.linkedin.com/posts/santiagocosme_5-skills-para-poner-90-ugcPost-7491131673254846465-SQAl/](https://www.linkedin.com/posts/santiagocosme_5-skills-para-poner-90-ugcPost-7491131673254846465-SQAl/)
- Skillselion: [https://skillselion.com/guides/task-observer-skill-claude-code-guide](https://skillselion.com/guides/task-observer-skill-claude-code-guide)
- Adele Newenham: [https://www.aiwithadele.com/guides/claude-code-plugins](https://www.aiwithadele.com/guides/claude-code-plugins)
- Hysen Labs: [https://hysenlabs.com/en/projects/rebelytics-one-skill-to-rule-them-all](https://hysenlabs.com/en/projects/rebelytics-one-skill-to-rule-them-all)
- Uday Sharma: [https://medium.com/@neuraldev/1-800-observations-81-skills-how-one-meta-skill-keeps-claude-getting-better-1da47180f894](https://medium.com/@neuraldev/1-800-observations-81-skills-how-one-meta-skill-keeps-claude-getting-better-1da47180f894)
- SnowTiger: [https://www.toutiao.com/article/7687548501114225192/](https://www.toutiao.com/article/7687548501114225192/)
- Divad: [https://divadsanders.medium.com/i-fixed-everything-wrong-with-claude-code-5-best-claude-plugins-c1af8d813ee1](https://divadsanders.medium.com/i-fixed-everything-wrong-with-claude-code-5-best-claude-plugins-c1af8d813ee1)
- Abhijay Arora Vuyyuru (AI Action Letter): [https://abhijayvuyyuru.substack.com/p/dont-use-claude-code-without-these](https://abhijayvuyyuru.substack.com/p/dont-use-claude-code-without-these)
- The Ai Impact: [https://www.theaiimpact.co/guides/claude-code-add-ons](https://www.theaiimpact.co/guides/claude-code-add-ons)
- Bill Prin: [https://x.com/Bill_Prin/status/2103189962640552198](https://x.com/Bill_Prin/status/2103189962640552198)
- Jake Austin: [https://www.snapchat.com/@itsjakeaustin3/spotlight/W7_EDlXWTBiXAEEniNoMPwAAYaGlrcndlbmJsAaDY8w3vAaDY8nNPAAAAAw](https://www.snapchat.com/@itsjakeaustin3/spotlight/W7_EDlXWTBiXAEEniNoMPwAAYaGlrcndlbmJsAaDY8w3vAaDY8nNPAAAAAw)
- とも (tomo_ai_tech): [https://note.com/tomo_ai_tech/n/n0d5a87ebb8c0](https://note.com/tomo_ai_tech/n/n0d5a87ebb8c0)
- Turan Yasin Salcı (DijiKoçum): [https://www.dijikocum.com/rehber/claude-code-eklentileri/](https://www.dijikocum.com/rehber/claude-code-eklentileri/)
- Süleyman Kılınç: [https://suleymankilinc.com/blog/teaching-my-ai-assistant-from-its-own-mistakes](https://suleymankilinc.com/blog/teaching-my-ai-assistant-from-its-own-mistakes)
- Iago García Bärtsch: [https://skills.garciabaertsch.com](https://skills.garciabaertsch.com)
- Luís Rodrigues: [https://luisrodrigues.ai/guides/claude-code-add-ons](https://luisrodrigues.ai/guides/claude-code-add-ons)
- Luca Amann: [https://amanndev.com/marchas#task-observer](https://amanndev.com/marchas#task-observer)
- Tech from Korea (전데요옹): [https://techfromkorea.com/read/claude-tools/](https://techfromkorea.com/read/claude-tools/)
- John Paolo Ruelo (jeyps.dev): [https://jeyps.dev/blog/task-observer-the-skill-that-improves-your-other-skills](https://jeyps.dev/blog/task-observer-the-skill-that-improves-your-other-skills)
- SkillCritic: [https://skillcritic.com/skills/rebelytics/one-skill-to-rule-them-all/](https://skillcritic.com/skills/rebelytics/one-skill-to-rule-them-all/)
- The Claude Atlas: [https://theclaudeatlas.vercel.app](https://theclaudeatlas.vercel.app)
- Collective Brain: [https://collectivebrain.de/en/skills/task-observer/](https://collectivebrain.de/en/skills/task-observer/)
- ひで (Claude Code ズボラ塾): [https://github.com/claudecode-chefhide/claude-code-skills-5](https://github.com/claudecode-chefhide/claude-code-skills-5)
- Smartech: [https://smartech.tistory.com/362](https://smartech.tistory.com/362)
- Cindy Zhu: [https://cindyzhu.com.au/guides/5-claude-code-skills-10x.html](https://cindyzhu.com.au/guides/5-claude-code-skills-10x.html)
- 飞熊 (East196): [https://east196.cn/index.php/2026/10/29/task-observer-调研-3-6k-星的-万技能之母-一个观察-84-个技能的自进/](https://east196.cn/index.php/2026/10/29/task-observer-%e8%b0%83%e7%a0%94-3-6k-%e6%98%9f%e7%9a%84-%e4%b8%87%e6%8a%80%e8%83%bd%e4%b9%8b%e6%af%8d-%e4%b8%80%e4%b8%aa%e8%a7%82%e5%af%9f-84-%e4%b8%aa%e6%8a%80%e8%83%bd%e7%9a%84%e8%87%aa%e8%bf%9b/)
- AI Parabellum: [https://aiparabellum.com/tools-that-write-claude-code-skills-compared/](https://aiparabellum.com/tools-that-write-claude-code-skills-compared/)
- Philo (AI Post Hub): [https://aiposthub.com/claude-skills-five-check-before-install-claude-mem-skills-sh-audit/](https://aiposthub.com/claude-skills-five-check-before-install-claude-mem-skills-sh-audit/)
- João Guirunas: [https://joaoguirunas.com/open-source/skills/5-plugins-claude-code-tokens](https://joaoguirunas.com/open-source/skills/5-plugins-claude-code-tokens)
- Digital Zoom Studio: [https://digitalzoomstudio.net/2026/11/5-upgrades-for-claude-what-each-one-does-what-it-costs-and-the-one-to-use-with-care/](https://digitalzoomstudio.net/2026/11/5-upgrades-for-claude-what-each-one-does-what-it-costs-and-the-one-to-use-with-care/)
- Vadim Vision: [https://vadimvision.fr/ressources/5-skills-claude/](https://vadimvision.fr/ressources/5-skills-claude/)
- Trail: [https://trailhq.com/blog/best-claude-skills](https://trailhq.com/blog/best-claude-skills)

If I forgot to list your recommendation here, please let me know or submit it via a PR in the same format as the others.

## Security audit

[![Oathe Security](https://img.shields.io/endpoint?url=https%3A%2F%2Faudit-engine.oathe.ai%2Fapi%2Fbadge%2Frebelytics%2Fone-skill-to-rule-them-all&style=for-the-badge&logo=data:image/svg%2Bxml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHZpZXdCb3g9JzAgMCAyNCAyNCcgZmlsbD0nd2hpdGUnPjxwYXRoIGQ9J00xMiAyQzkuMjQgMiA3IDQuMjQgNyA3djNINmMtMS4xIDAtMiAuOS0yIDJ2OGMwIDEuMS45IDIgMiAyaDEyYzEuMSAwIDItLjkgMi0ydi04YzAtMS4xLS45LTItMi0yaC0xVjdjMC0yLjc2LTIuMjQtNS01LTV6bTMgMTBIOVY3YzAtMS42NiAxLjM0LTMgMy0zczMgMS4zNCAzIDN2M3onLz48L3N2Zz4=&labelColor=000000&cacheSeconds=3600)](https://oathe.ai/report/rebelytics/one-skill-to-rule-them-all)

---

**Created and maintained by [Eoghan Henn](https://rebelytics.com), improved by its community of users**
