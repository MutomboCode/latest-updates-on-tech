---
globs: [".claude/settings.json", "scripts/**"]
---

# Routines & Scheduled Tasks — Usage Rules

## Overview

Claude Code supports scheduled agents (triggers) via `/schedule` command. These run remotely on a cron schedule without user presence.

## Capabilities

| Feature | Status | Details |
|---------|--------|---------|
| Cron scheduling | GA | Standard cron syntax (e.g., `0 8 * * 1-5`) |
| Remote execution | GA | Runs on Anthropic infra, not local |
| Git access | GA | Can read/write repo, create PRs |
| MCP tools | Limited | Only tools available in remote context |
| Push notifications | GA | Notifies on completion |

## Use Cases for AIOS

| Routine | Schedule | Agent | Description |
|---------|----------|-------|-------------|
| PR Triage | `0 6 * * 1-5` (6am weekdays) | @devops | Review open PRs, label, assign, comment |
| Stale Branch Cleanup | `0 9 * * 1` (Mon 9am) | @devops | Delete merged branches >7 days old |
| Dependency Audit | `0 10 1 * *` (1st of month) | @qa | Check outdated deps, security advisories |
| Dashboard Health | `0 */6 * * *` (every 6h) | @qa | Verify deployed dashboards are accessible |

## Deployed Routines (FB-AIOS-014 Wave 1)

### 1. PR Triage (DEPLOYED)

```yaml
name: overnight-pr-triage
id: e47eb7d4
schedule: "3 6 * * 1-5"
description: Review open PRs, label by type, comment checklist, flag stale >48h
agent: @devops
actions:
  - List open PRs via `gh pr list --state open`
  - Check CI status per PR (gh pr checks)
  - Label by type: feat/fix/docs/chore (based on title/branch)
  - Add initial review comment with checklist if none exists
  - Flag stale PRs (>48h no activity) with "stale" label
  - Push notification with summary
rules:
  - Never auto-merge
  - Never close PRs
  - Labeling + commenting + flagging only
```

### 2. Stale Branch Cleanup (DEPLOYED)

```yaml
name: stale-branch-cleanup
id: b1a49699
schedule: "7 9 * * 1"
description: Delete merged branches >7 days old, report summary
agent: @devops
actions:
  - List merged branches: `git branch --merged master`
  - Filter branches >7 days since last commit
  - Exclude protected: master, main, develop, sprint-*
  - Delete local + remote for eligible branches
  - Push notification with report
rules:
  - NEVER delete master/main/develop
  - NEVER delete sprint-* prefixed branches
  - Only already-merged branches (--merged)
  - Full log before deletion
```

### Configuration

```bash
# Recreate if session expired (CronCreate is session-scoped)
# PR Triage
/schedule create --cron "3 6 * * 1-5" --prompt "PR Triage: list open PRs, label, comment, flag stale"
# Stale Branch
/schedule create --cron "7 9 * * 1" --prompt "Stale Branch: delete merged branches >7d, exclude master/sprint-*"
```

## Integration with AIOS Workflows

Routines complement (not replace) manual workflows:
- **SDC:** Routine can auto-detect stories stuck InProgress >48h → notify @sm
- **QA Loop:** Routine can run nightly regression suite
- **Sprint Close:** Routine can verify all artifacts exist pre-ceremony

## Decision Tree

```
Task is recurring + needs no human input?
├─ YES → Schedule as routine
│   ├─ Frequency < 1/day → Cron schedule
│   └─ Frequency >= 1/day → Consider hook instead
├─ MAYBE → Start as hook, promote to routine if stable
└─ NO → Keep as manual workflow/command
```

## Limitations

- No interactive input (no elicitation)
- Limited to tools available in remote context
- No local file system access (git repo only)
- Cost: each execution = full agent session
- Max execution time: subject to platform limits

## Reference

- CLI: `/schedule` command (CronCreate/CronList/CronDelete)
- Hooks: `.claude/settings.json` hooks section (local, synchronous)
- Skills: `.claude/skills/` (invocable, user-triggered)
