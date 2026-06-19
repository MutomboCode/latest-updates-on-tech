# Hook Template Pattern — AIOS Standard

> PRE-1 prerequisite for FB-AIOS-002

## Standard Hook Structure

Every AIOS hook script MUST follow this pattern:

```javascript
#!/usr/bin/env node
// {name}.js — {description}
// Story: {story-id}
// Handler: command | prompt
// Exit: 0 = allow, non-zero = block (PreToolUse only)

const fs = require('fs');
const path = require('path');

// ── KILL SWITCH ──
if (process.env.AIOS_HOOKS_KILL === 'true') {
  process.exit(0);
}

// ── TIMEOUT ──
const TIMEOUT_MS = 5000;
const timer = setTimeout(() => {
  // Graceful degradation — never hang
  process.exit(0);
}, TIMEOUT_MS);

// ── INPUT ──
// PreToolUse: reads JSON from stdin {tool_name, tool_input}
// PostToolUse: reads env vars CLAUDE_TOOL_NAME, CLAUDE_FILE_PATH, etc.
// SubagentStart/Stop: reads JSON from stdin
// Stop: reads env vars or no input

// ── LOGIC ──
try {
  // ... hook-specific logic ...
} catch (err) {
  // ── FALLBACK ──
  // Graceful degradation — never block on error
  clearTimeout(timer);
  process.exit(0);
}

// ── OUTPUT ──
// PreToolUse BLOCK: process.exit(1) + stdout JSON {"decision":"block","reason":"..."}
// All others: process.exit(0) always
clearTimeout(timer);
process.exit(0);
```

## Checklist (every hook)

- [ ] Kill switch: `AIOS_HOOKS_KILL=true` bypasses
- [ ] Timeout: max 5s, exit 0 on timeout
- [ ] Fallback: try/catch, exit 0 on error
- [ ] Log: append to `.claude/{name}.jsonl`
- [ ] No secrets: sanitize output (tokens, keys, passwords)
- [ ] Idempotent: safe to run multiple times

## Kill Switch Procedure (PRE-3)

Emergency disable ALL hooks in <30s:

```bash
# Option 1: Environment variable (instant)
export AIOS_HOOKS_KILL=true

# Option 2: Remove hooks from settings.json
# Edit .claude/settings.json → set "hooks": {}

# Option 3: Rename scripts (prevents execution)
# mv scripts/pretooluse-authority-guard.js scripts/pretooluse-authority-guard.js.disabled
```

## Rollback Procedure (PRE-4)

Revert hook deployment:

```bash
# 1. Kill switch (immediate)
export AIOS_HOOKS_KILL=true

# 2. Revert settings.json to pre-hook state
git checkout -- .claude/settings.json

# 3. Remove hook scripts (if needed)
git checkout -- scripts/pretooluse-authority-guard.js
git checkout -- scripts/subagent-telemetry.js
git checkout -- scripts/stop-session-summary.js
git checkout -- scripts/agentlint-hook.js

# 4. Clean audit logs (optional)
rm -f .claude/hooks-audit.jsonl
rm -f .claude/subagent-telemetry.jsonl
rm -f .claude/agentlint-report.jsonl
```

## Mode Control

```bash
# LOG-ONLY (default Wave 1-3): detect but don't block
export AIOS_HOOKS_MODE=log

# BLOCK (Wave 4+): detect AND block violations
export AIOS_HOOKS_MODE=block
```
