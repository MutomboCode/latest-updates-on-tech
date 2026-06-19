# Synapse Context Engine — 8-Layer Context Pipeline

Reference doc mapping context management layers to AIOS equivalents.

## Layers

### L0: Identity (Persistent)
- **Purpose:** Who is the agent? Core persona, rules, constraints
- **AIOS equivalent:** `.aios-core/development/agents/*.md` (agent definitions)
- **Loaded:** Always (via skill activation or @agent syntax)
- **Example:** @dev (Dex) persona, coding standards, authority boundaries

### L1: Project (Semi-persistent)
- **Purpose:** Project-specific context — stack, architecture, conventions
- **AIOS equivalent:** `CLAUDE.md` files (root + .claude/), `.claude/rules/*.md`
- **Loaded:** SessionStart (auto by Claude Code)
- **Example:** Synkra AIOS rules, story lifecycle, workflow execution

### L2: Session (Conversation-scoped)
- **Purpose:** What happened this session — decisions, progress, state
- **AIOS equivalent:** `docs/SESSION-STATE.md`, checkpoint.yaml, todo list
- **Loaded:** On resume or after /clear
- **Example:** "Wave B done, starting Wave C, 8/21 stories complete"

### L3: Task (Story-scoped)
- **Purpose:** Current story/task context — ACs, scope, dependencies
- **AIOS equivalent:** `docs/stories/*.story.md`, epic-plan.yaml
- **Loaded:** When @dev starts story implementation
- **Example:** EVL-C3 story with ACs, DoD, File List

### L4: Tool (Ephemeral)
- **Purpose:** Tool results, file contents, search results
- **AIOS equivalent:** Read/Grep/Glob results, Bash output
- **Loaded:** On tool call, evicted on compaction
- **Example:** Reading settings.json before editing hooks

### L5: Memory (Cross-session)
- **Purpose:** Learned preferences, patterns, feedback
- **AIOS equivalent:** `.claude/projects/*/memory/*.md` (auto-memory system)
- **Loaded:** When relevant (Claude Code manages automatically)
- **Example:** "User prefers direct edits over agents for small changes"

### L6: External (On-demand)
- **Purpose:** External knowledge — docs, APIs, web content
- **AIOS equivalent:** Context7 plugin, WebSearch, WebFetch, MCP servers
- **Loaded:** On explicit request
- **Example:** Fetching Supabase docs via Context7 for migration

### L7: Collaboration (Multi-agent)
- **Purpose:** Inter-agent context — handoffs, shared state, delegation
- **AIOS equivalent:** Agent tool results, worktree outputs, story File List
- **Loaded:** When agent returns result or worktree merges
- **Example:** @qa gate result fed back to @dev for fixes

## Context Hygiene Rules

| Rule | Layer | Enforcement |
|------|-------|------------|
| Token audit on SessionStart | L1 | Hook: `claude-md-audit.sh` |
| PreCompact dump to SESSION-STATE | L2 | Hook: `precompact-runner.sh` |
| /clear at >60% context | L2-L4 | Proactive /clear in all workflows |
| Story scope = only relevant files | L3-L4 | DoR gate checks scope |
| Memory pruning | L5 | Manual review every 4 sprints |
| Tool telemetry logging | L4 | Hook: `post-tool-use.js` |
