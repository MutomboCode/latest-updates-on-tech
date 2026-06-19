---
globs: [".claude/**", "scripts/**"]
---

# Worktree Isolation — Usage Rules

## When to Use Worktree

Use `isolation: "worktree"` in Agent tool when:

- Story involves file changes that could conflict with parallel work
- Long-running implementation (>30min) while main agent continues
- Independent module that doesn't share files with current work
- Experimental changes that might need full rollback

## When NOT to Use Worktree

- Read-only research/exploration tasks
- Quick edits to a single file
- Tasks that need to see changes from other parallel agents
- Shared config files (package.json, settings.json, pnpm-lock.yaml)

## Decision Tree

```
Does agent WRITE files?
├─ NO → No worktree needed (use default)
├─ YES → Could files CONFLICT with parallel work?
│   ├─ NO → No worktree needed
│   ├─ YES → Is task >10 min estimated?
│       ├─ NO → No worktree (merge risk low)
│       └─ YES → USE WORKTREE
```

## Patterns: Clone vs Specialist vs Master

### Clone Pattern
Same agent type, same task type, different scope.

**When:** Multiple stories/tasks of same nature can run in parallel.
**Worktree:** YES — each clone writes to potentially overlapping paths.

**Example:** 2 @dev agents implementing Wave B stories B1 and B2 in parallel. Each gets its own worktree branch, merged sequentially after completion.

### Specialist Pattern
Different agent type for different expertise, running concurrently.

**When:** Implementation and review/validation happen in parallel.
**Worktree:** YES for writer agents, OPTIONAL for read-heavy agents.

**Example:** @dev implements story in worktree + @qa reviews previous story in separate worktree. No file conflicts because different stories, but isolation prevents partial reads.

### Master Pattern
Orchestrator that spawns clones/specialists and collects results.

**When:** Complex work decomposed into parallel sub-tasks.
**Worktree:** Master stays on main branch. Spawned agents get worktrees as needed per decision tree above.

**Example:** @aios-master spawns 3 @dev clones for Wave B stories. Master monitors progress, collects results, handles merge conflicts.

## AIOS Examples

| Scenario | Worktree? | Why |
|----------|-----------|-----|
| 2 @dev agents on stories B1 and B2 (Clone) | YES | Both write src/ files, conflict risk high |
| @dev implements + @qa reviews in parallel (Specialist) | YES | Isolation prevents partial state reads |
| @pm researching + @analyst exploring (read-only) | NO | Neither writes files |
| @dev quick hotfix single file | NO | <10 min, single file, low risk |
| @architect experimental spike | YES | Might need full rollback |
| @qa running tests on existing code | NO | Read-only execution |

## Merge Strategy

After worktree agent completes:

1. Master reviews changes in worktree branch
2. Merge to parent branch (fast-forward preferred)
3. If conflict: master resolves or delegates to @dev
4. Worktree cleaned up automatically on exit

## Reference

- Agent authority and delegation: `agent-authority.md`
- Story lifecycle and phases: `story-lifecycle.md`
- Workflow execution patterns: `workflow-execution.md`
