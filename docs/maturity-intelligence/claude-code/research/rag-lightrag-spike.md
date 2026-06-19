# RAG vs LightRAG — Research Spike for AIOS Knowledge Management

**Date:** 2026-04-20
**Author:** @dev (via evolve-exec YOLO)
**Story:** EVL-F3
**Type:** Research spike (no implementation)

## Context

AIOS manages knowledge across: agent definitions, rules, templates, tasks, workflows, stories, memories. Current retrieval is file-based (Glob/Grep/Read). Question: would RAG/LightRAG improve context loading?

## Comparison

| Dimension | Traditional RAG | LightRAG | AIOS Current |
|-----------|----------------|----------|-------------|
| **Architecture** | Embed → Vector DB → Retrieve → Generate | Graph-based knowledge extraction → Dual retrieval | File-based (Glob/Grep/Read) |
| **Indexing** | Chunk documents → embeddings | Extract entities/relations → knowledge graph | No index (search on demand) |
| **Retrieval** | Semantic similarity (cosine) | Low-level (entity) + High-level (topic) dual mode | Exact match (Grep) + pattern (Glob) |
| **Setup cost** | Medium (vector DB, embeddings API) | Medium (graph construction, LLM calls) | Zero (native tools) |
| **Update cost** | Re-embed changed chunks | Incremental graph update | Zero (files are source of truth) |
| **Accuracy** | Good for semantic search | Better for multi-hop reasoning | Perfect for exact lookup, weak for semantic |

## AIOS Fit Assessment

### Pros (reasons to adopt)
- Agent definitions have rich relationships (agent → commands → tasks → templates) that a knowledge graph captures well
- Cross-referencing: "which workflows reference this rule?" currently requires manual Grep
- Session mining (EVL-D2) generates patterns that benefit from semantic retrieval
- Memory system could use semantic similarity instead of manual relevance tagging

### Cons (reasons to defer)
- Current file-based approach is fast, reliable, zero-cost
- AIOS knowledge base is <500 files — not large enough for RAG to shine
- Adding vector DB or graph DB increases infra complexity
- Claude Code's native tools (Glob, Grep, Read) are very effective for structured repos
- Risk of hallucination if RAG retrieves similar-but-wrong context

### LightRAG Advantage for AIOS
LightRAG's dual-mode retrieval (entity-level + topic-level) maps well to AIOS:
- Entity-level: "What does @dev's agent-authority.md say about git push?" → exact entity lookup
- Topic-level: "How does AIOS handle context degradation?" → cross-file theme retrieval

## Recommendation

**DEFER** — Revisit when:
1. AIOS knowledge base exceeds 1000 files (currently ~300-500)
2. Session mining generates 50+ pattern cards needing semantic search
3. Claude Code adds native RAG/embedding support (reducing setup cost to near-zero)
4. Cross-project knowledge sharing needed (multiple projects referencing shared knowledge)

**If adopted later:**
- Start with LightRAG (graph-based better fits AIOS's entity-rich structure)
- Index: agent definitions + rules + workflow files (not stories — too ephemeral)
- Keep file-based as fallback (never replace, only augment)
- Integration point: SessionStart hook builds/updates graph incrementally
