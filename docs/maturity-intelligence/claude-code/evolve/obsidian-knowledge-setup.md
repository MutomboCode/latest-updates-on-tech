# Obsidian Knowledge Vault — Setup e Uso

## Vault

O repositorio inteiro (`c:\Users\csrod\code\`) e o vault Obsidian.
Abrir no Obsidian: File → Open Vault → selecionar `c:\Users\csrod\code\`

### Estrutura

| MOC | Conteudo |
|-----|----------|
| `knowledge/MOC.md` | Index principal — links para todas areas |
| `knowledge/MOC-rules.md` | Index de `.claude/rules/*.md` |
| `knowledge/MOC-patterns.md` | Index de `.claude/prp/` (PRP patterns) |
| `knowledge/MOC-maturity.md` | Index de `docs/maturity-intelligence/` |

### Principios

- **Zero duplicacao** — MOCs linkam arquivos existentes, nao copiam
- **Vault root = repo root** — mesma pasta, mesmo git
- **Config minimal** — `.obsidian/app.json` apenas

## Busca Semantica (rag-lite.js melhorado)

```bash
node scripts/rag-lite.js "sua query aqui" --top 5
```

### Melhorias v2

- **TF-IDF scoring** — termos raros pesam mais que comuns
- **Fuzzy matching** — tolera 1 char de diferenca (termos >= 5 chars)
- **6 diretorios** — .claude/rules, docs/maturity, .claude/prp, agents, knowledge, skills
- **PRP tag search** — busca por tags alem de conteudo

### Exemplos

```bash
# Buscar sobre hooks
node scripts/rag-lite.js "hook coverage events"

# Buscar patterns PRP
node scripts/rag-lite.js "PRP validate pattern"

# Buscar scheduling
node scripts/rag-lite.js "routine scheduling auto-eval"
```

## Upgrade Path: MCP Semantic Search

Quando necessario, instalar MCP server para semantic search real:

| Opcao | Descricao | Complexidade |
|-------|-----------|--------------|
| Smart Connections MCP | Embeddings via plugin Obsidian | Media |
| MCP-Markdown-RAG | Python + embeddings locais | Alta |
| QMD | BM25 + vector hybrid | Media |

Instalacao via @devops: `*add-mcp {server}`

## Integracao com AIOS

- agents usam `node scripts/rag-lite.js` para buscar knowledge
- PRP auto-validate no SessionStart detecta drift
- Graph view no Obsidian para visualizar relacoes
- MOCs como entry points para navegacao
