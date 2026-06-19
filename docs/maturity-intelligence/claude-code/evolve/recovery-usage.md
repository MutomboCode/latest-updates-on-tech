# Recovery System — Usage Guide

## What It Does

Recovery system for AI agent stuck-detection during SDC Phase 3 (Implementation). When an agent has no git activity for 5 minutes, the system detects the stuck state, preserves work via `git stash`, retries with a rotated approach strategy (simplify scope, alternative pattern, or decompose task), and escalates to a human after 3 failed attempts with a complete log of all recovery actions.

## CLI Usage

```bash
# Full recovery cycle (detect → rollback → retry → escalate)
node scripts/recovery-system.js EVL6-1

# Custom timeout (10 minutes) and max retries
node scripts/recovery-system.js EVL6-1 --timeout=600000 --max-retries=5

# Individual actions
node scripts/recovery-system.js EVL6-1 --action=detect
node scripts/recovery-system.js EVL6-1 --action=rollback
node scripts/recovery-system.js EVL6-1 --action=retry
node scripts/recovery-system.js EVL6-1 --action=escalate
```

### Exit Codes

| Code | Meaning |
|------|---------|
| 0 | Healthy or retry prepared |
| 1 | Escalated to human or rollback failed |
| 2 | Error (story not found, veto, etc.) |

## Programmatic Usage

```js
const { RecoverySystem } = require('./scripts/recovery-system');

const recovery = new RecoverySystem('EVL6-1', {
  timeout: 300000,  // 5 min
  maxRetries: 3,
});

const detection = recovery.detect();
if (detection.stuck) {
  recovery.rollback();
  const retry = recovery.retry();
  if (retry.shouldEscalate) {
    const esc = recovery.escalate();
    console.log('Escalated:', esc.storyLogEntries);
  }
}
```

## Integration with SDC Phase 3

In `dev-develop-story.md` Phase 3, the recovery system acts as a safety net:

1. **Pre-task:** `detect()` checks if the previous task is stuck
2. **On stuck:** `rollback()` preserves state, reverts working tree
3. **Retry:** `retry()` provides a modified prompt with a different approach strategy
4. **Escalate:** After 3 failures, `escalate()` produces a human-readable log

Approach rotation strategies cycle through:
- `simplify_scope` — Reduce to minimum viable, core ACs only
- `alternative_pattern` — Try completely different architecture/algorithm
- `decompose_task` — Break into 3+ smaller sub-tasks

## Story Log Format

Each recovery attempt produces a log entry in this format:

```
recovery: [attempt 1: simplify_scope, Simplify: reduce scope to minimum viable..., retry_prepared]
recovery: [attempt 2: alternative_pattern, Use alternative pattern. If current approach..., retry_prepared]
recovery: [attempt 3: decompose_task, Decompose: break into 3+ smaller sub-tasks..., retry_prepared]
```

Logs are persisted to `.claude/recovery-log.jsonl` as structured JSONL.

## Veto Conditions

The recovery system **refuses to act** on stories in terminal or review states:

| Status | Recovery Allowed? |
|--------|------------------|
| InProgress | YES |
| Ready | YES |
| Draft | YES |
| InReview | **NO — VETO** |
| Done | **NO — VETO** |

Attempting recovery on a vetoed story exits with code 2 and logs the veto event.
