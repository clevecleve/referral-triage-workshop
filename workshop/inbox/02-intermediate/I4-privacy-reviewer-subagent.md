# I4 · A privacy-reviewer subagent

**From:** Marcus Bell, Engineering Lead, Digital Health  
**To:** Referral Triage dev team  
**Cc:** David Lim, Privacy Officer  
**Date:** Tue 8 Dec 2026, 4:05 pm  
**Subject:** An automated privacy review on every change

---

Hi team,

David in the privacy office has asked how we make sure future changes don't break the data rules: a new AI call that sends the whole referral, clinical notes logged to the console, the API key read in browser code. The sovereignty test covers the triage assist, but not new features. Right now the only safeguard is one person reading every diff.

Could you set up a **privacy reviewer as an OpenCode subagent** that checks uncommitted changes against the data rules in `AGENTS.md`? It must not be able to change code, only report. Give each problem with the file and the rule it breaks.

OpenCode agents are Markdown files in `.opencode/agents/` with a frontmatter block: a `description`, `mode: subagent`, and a `permissions` list (e.g. `action: edit`, `resource: "*"`, `effect: deny`). Run it on ResetData so the review stays onshore too.

Please prove it works: plant the three slips above one at a time on a scratch branch and check it catches each, and that a harmless CSS change passes.

Cheers,
Marcus
