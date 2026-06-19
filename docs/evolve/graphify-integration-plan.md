# Graphify Integration Plan — AIOS Core

> Conditional on evaluation PASS (graphify-evaluation.yaml)
> Story: A15.12 | FB-AIOS-015 Wave 4

## Architecture

```
Current:
  rag-lite.js → TF-IDF content search → results (keyword matches)

Proposed:
  rag-lite.js  → TF-IDF content search → results (unchanged)
  /graphify    → Graph structure query → relationships (NEW)

  Combined query pattern:
    1. rag-lite finds relevant files by content keywords
    2. /graphify maps their relationships and dependencies
    3. Agent gets both: WHAT files + HOW they connect
```

## What Changes

| Component | Before | After |
|-----------|--------|-------|
| Local search | rag-lite.js only | rag-lite.js + /graphify |
| Content search | TF-IDF + fuzzy (7 dirs) | Same (rag-lite.js) |
| Structure search | None | Graph topology (/graphify) |
| Token cost per query | ~123k (reading files) | ~1.7k (graph traversal) |
| Dependency mapping | Manual (Read + Grep) | Automatic (graph edges) |

## Installation (One-Time)

```bash
# Step 1: Install package (Python 3.10+ required)
pip install graphifyy

# Step 2: Register as Claude Code skill
graphify install

# Step 3: Build graph on AIOS codebase (first run)
# In Claude Code session: /graphify
# This indexes the repo and creates persistent graph
```

Windows notes:
- `uv tool install graphifyy` or `pipx install graphifyy` recommended for PATH
- `graphify install --platform windows` if auto-detect fails
- Graph stored locally — no code leaves the machine

## Integration Points

### 1. Skill Registration (Automatic)

`graphify install` registers `/graphify` as a Claude Code skill.
No manual skill file creation needed — Graphify manages its own registration.

### 2. Skill Tree Update (mcp-usage.md)

Update level 1b in the decision tree:

```
├─ 1b. Tem SCRIPT de knowledge? (rag-lite.js, graphify)
│      rag-lite.js → content search ("find files about X")
│      /graphify   → structure search ("how does X connect to Y")
│      SIM → USAR SCRIPT/SKILL
│      NAO ↓
```

### 3. Agent Usage Patterns

Agents can use both tools based on query type:

| Query Type | Tool | Example |
|-----------|------|---------|
| "Find files about X" | rag-lite.js | `node scripts/rag-lite.js "injection defense"` |
| "What depends on X?" | /graphify | `/graphify` → "what depends on post-tool-use.js?" |
| "How does X connect to Y?" | /graphify | `/graphify` → "trace sprint-exec → tasks → agents" |
| "Where is X mentioned?" | rag-lite.js | `node scripts/rag-lite.js "qa-gate" --type rules` |
| "Show architecture of X" | /graphify | `/graphify` → "show architecture of kanban-exec workflow" |

### 4. Synapse Context Engine (L4 Update)

Add to Layer 4 (Tool — Ephemeral):

```
L4 Tools:
  - Read/Grep/Glob → file-level content access
  - Bash → command execution
  - rag-lite.js → keyword content search (7 dirs)
  - /graphify → structural graph navigation (full repo)  ← NEW
```

## Constraints

- **READ-ONLY** — Graphify never modifies files
- **Graph refresh** — Rebuilds on `/graphify` invocation or when files change significantly
- **Persistent** — Graph survives across sessions (no re-indexing each time)
- **Fallback** — If /graphify fails or graph is stale, rag-lite.js handles all queries
- **No replacement** — rag-lite.js remains authoritative for content search
- **Python dependency** — Requires Python 3.10+ (already on system)

## Token Budget Analysis

| Operation | Without Graphify | With Graphify | Savings |
|-----------|-----------------|---------------|---------|
| Understand file dependencies | Read 10 files (~12k tokens) | Graph query (~1.7k) | ~7x |
| Map workflow chain | Read + Grep (~20k tokens) | Graph query (~2k) | ~10x |
| Find all callers of function | Grep repo (~5k tokens) | Graph query (~1k) | ~5x |
| Architecture overview | Read 20+ files (~25k tokens) | Graph communities (~3k) | ~8x |

Conservative estimate for AIOS: **5-10x token savings** on structural queries.
The 71.5x claim is for mixed corpora with large files — AIOS files are smaller (YAML/MD).

## Risk Mitigation

| Risk | Mitigation |
|------|-----------|
| YAML/MD extraction quality | Test 5 YAML-heavy queries before adopting |
| Initial graph build cost (LLM tokens) | One-time cost, graph persists |
| Python in Node.js toolchain | Isolated install, no dependency conflicts |
| Graph goes stale | Re-run /graphify periodically or on major changes |
| Graphify project abandoned | rag-lite.js as permanent fallback, graph is local data |

## Estimated Effort

| Task | Time |
|------|------|
| Install graphifyy + register skill | 10 min |
| First graph build (/graphify on AIOS repo) | 10-15 min |
| Run 5 test queries, compare with rag-lite.js | 30 min |
| Update mcp-usage.md skill tree (if ADOPT) | 15 min |
| Document agent usage patterns (if ADOPT) | 15 min |
| **Total** | **~1.5 hours (1 session)** |

## Decision Criteria

**ADOPT if:**
- 3/5 test queries return useful structural information
- Token savings measurable (>3x vs Read/Grep for structural queries)
- Works on Windows without issues
- Graph build completes in <120 seconds

**REJECT if:**
- YAML/MD extraction produces inaccurate relationships
- Windows compatibility issues require WSL
- Token savings negligible for AIOS-style codebase
- Graph build fails or takes >5 minutes

## Post-Adoption Checklist

- [ ] `pip install graphifyy` on Rodrigo's machine
- [ ] `graphify install` to register Claude Code skill
- [ ] First `/graphify` run on c:\Users\csrod\code
- [ ] Validate 5 test queries (graphify-evaluation.yaml)
- [ ] Update `.claude/rules/mcp-usage.md` skill tree (level 1b)
- [ ] Update synapse-context-engine.md (L4 tools)
- [ ] Add to checkpoint-FB-AIOS-015.yaml (Wave 4 complete)
