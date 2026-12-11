# Project skills

Use the skills in `.agents/skills/` at the repo root — that is the single
source of truth. There is intentionally no copy of the skills under
`.claude/skills/`; do not copy them there.

Before starting a task, scan `.agents/skills/*/SKILL.md` (name and
description). If a skill matches the task, read its full `SKILL.md` before
acting and follow it, including any supporting files it references relative
to its own directory. If none matches, proceed without a skill.
