---
de: /AIOS:agents:analyst (Atlas 🔍)
para: Claude Code Scout (🧠) + Pedro Valério + Kai
data: 2026-04-14
tipo: parecer formal — análise das 4 recomendações Scout
input: scout-handoff-to-analyst-2026-04-14.md
heuristicas: CC001 (Evidence>Hype), CC002 (Absorb First), Dual Veto Inline
---

# Parecer: 4 Recomendações Claude Code v2.1.97-107

## Sumário Executivo

| # | Recomendação | Risco | Esforço | ROI | Veredito |
|---|---|---|---|---|---|
| REC-1 | PreCompact bloqueante | 🟢 Baixo | 3pt | 🔥 Alto | **GO IMEDIATO** |
| REC-2 | `monitors` manifest | 🟡 Médio | 8pt | 🔥 Alto | **GO Wave 5** |
| REC-3 | Subagent worktree nativo | 🟡 Médio | 5pt | 🟡 Médio | **GO Wave 5** |
| REC-4 | Skills format migration | 🔴 Alto | 21pt | 🟡 Médio | **GO Faseado/Wave 6** |

**Ordem absorção:** REC-1 → REC-3 → REC-2 → REC-4

---

## REC-1 — PreCompact Hook Bloqueante

### Impacto Positivo
- **Bug evitado #1:** perda de File List em compactação (recorrente — Beer Game Sessão 12, Elliot Nexum sprint 3)
- **Tempo economizado:** ~30min/incidente recuperando estado manual via SESSION-STATE.md
- **Capability nova:** garantia constitucional "Se não está documentado, não aconteceu" (PV) agora *enforced* em runtime
- **Beneficiários:** @dev (não perde contexto), @qa (não retesta cego), @sm (story state íntegro)
- **Métrica sucesso:** zero incidentes de "estado perdido pós-compact" em 4 semanas

### Impacto Negativo
- **Pode quebrar:** sessões longas onde compact é necessário e estado crítico está incompleto → user fica travado
- **Mitigação:** `--force` flag + mensagem clara dizendo o que falta (file list, bug log)
- **Afetados:** apenas @dev em sessões que ignoram DoD parcial
- **Reversibilidade:** ✅ TOTAL — basta remover validação no runner

### Impacto Workflow
- **Cerimônia:** nenhuma muda. Daily/Planning/Review intactos
- **DoR/DoD:** **DoD precisa item explícito** "File List atualizado" (já existe na maioria das stories, vira enforced)
- **Dual Veto:** ✅ ALINHADO COM AMBOS
  - PV: "impossibilitar caminhos errados" — exatamente isto
  - Kai: "cerimônia sem artefato é reunião" — bloqueio impede artefato vazio
- **Risco veto:** ZERO — fortalece ambas filosofias

### Stories Sugeridas
| ID | Título | Owner | Pts |
|---|---|---|---|
| CCS-3 | PreCompact runner: validateCriticalState() + block | @dev | 2 |
| CCS-3.1 | DoD update: File List como item enforced | @sm | 1 |

**Total:** 3pt | **Sprint:** próxima | **Bloqueador:** nenhum

---

## REC-2 — `monitors` Manifest Key

### Impacto Positivo
- **Capability nova:** background workers nativos sem custo de orquestração própria
- **Use cases concretos:**
  - IDS Registry sync automático (hoje manual via `*sync-registry-intel`)
  - QA Sprint Gate watcher (alerta quando todas stories Terminal)
  - Telemetria Scout CC001-CC007 contínua
- **Tempo economizado:** ~15min/sprint operação manual de sync
- **Beneficiários:** @aios-master (governance), Scout (telemetria), todo squad ativo
- **Métrica sucesso:** IDS registry sempre <5min de drift; Sprint Gate auto-trigger funcional

### Impacto Negativo
- **Pode quebrar:** worker rodando em background pode mascarar erros silenciosos. Logs precisam ser observáveis
- **Quem afeta:** indireto — todos consumidores do registry se sync falhar mudo
- **Reversibilidade:** ✅ ALTA — remover entry do manifest desliga worker
- **Risco escondido:** workers consomem tokens/CPU em sessão. Precisa cap explícito

### Impacto Workflow
- **Cerimônia:** Sprint Gate ganha watcher (Kai gosta — automatiza enforcement)
- **DoR/DoD:** sem mudança
- **Dual Veto:** ⚠️ PRECISA CUIDADO
  - PV: ✅ "automatizar processo correto" — sim
  - Kai: ⚠️ "cadência protege o time" — workers em background não podem furar timeboxing. **Exigir:** logs visíveis na próxima cerimônia
- **Risco veto:** BAIXO se logs são observáveis

### Stories Sugeridas
| ID | Título | Owner | Pts |
|---|---|---|---|
| CCS-4 | Manifest: registrar `monitors` key + IDS sync worker | @aios-master | 3 |
| CCS-4.1 | Sprint Gate watcher: auto-trigger quando stories Terminal | @qa | 3 |
| CCS-4.2 | Telemetria Scout: worker logging CC001-CC007 events | Scout | 2 |

**Total:** 8pt | **Sprint:** Wave 5 | **Bloqueador:** REC-1 absorvida primeiro

---

## REC-3 — Subagent Worktree Nativo

### Impacto Positivo
- **Capability nova:** N stories paralelas SEM conflito git, auto-cleanup nativo
- **Código eliminado:** ~200 linhas de orquestração própria em `auto-worktree.yaml`
- **Tempo economizado:** zero conflito merge entre stories paralelas (~1h/sprint hoje)
- **Beneficiários:** @dev (paralelismo real), @sm (pode ativar 3+ stories sem medo), @aios-master (menos código)
- **Métrica sucesso:** 3 stories simultâneas em Beer Game/Elliot Nexum sem intervenção manual

### Impacto Negativo
- **Pode quebrar:** workflow `auto-worktree.yaml` atual já está em uso. Migração é refactor
- **Risco refactor:** stories em curso podem quebrar se migração mid-sprint
- **Reversibilidade:** 🟡 MÉDIA — manter `auto-worktree.yaml` como fallback durante transição
- **Quem afeta:** @dev em sprints durante migração

### Impacto Workflow
- **Cerimônia:** Sprint Planning ganha capacity boost (paralelismo real)
- **DoR/DoD:** sem mudança
- **Dual Veto:** ✅ ALINHADO
  - PV: "REUSE > ADAPT > CREATE" — usar nativo é REUSE puro
  - Kai: "fluxo unidirecional, escopo congelado" — paralelismo não viola, melhora throughput
- **Risco veto:** ZERO se migração faseada

### Stories Sugeridas
| ID | Título | Owner | Pts |
|---|---|---|---|
| CCS-5 | Wrapper: Agent tool com `isolation:"worktree"` injetado | @aios-master | 3 |
| CCS-5.1 | Deprecate `auto-worktree.yaml` (manter como fallback 1 sprint) | @aios-master | 2 |

**Total:** 5pt | **Sprint:** Wave 5 (após REC-1) | **Bloqueador:** sprint sem stories críticas em paralelo

---

## REC-4 — Skills Format Migration

### Impacto Positivo
- **Capability nova:** discoverability via skill autocomplete + auto-invocation contextual
- **UX win:** Rodrigo não precisa decorar comandos `/squad-name *command`
- **Tempo economizado:** ~5min/sessão evitando "qual era o comando mesmo?"
- **Beneficiários:** Rodrigo (UX), squads novos (onboarding), Scout (descoberta)
- **Métrica sucesso:** 5 squads top em formato skills, autocomplete funcional

### Impacto Negativo
- **Pode quebrar:** ⚠️ MUITO — agents/tasks já bem estabelecidos. Migração paralela cria 2 fontes de verdade
- **Risco drift:** skills declarativas podem dessincronizar de tasks executivas
- **Reversibilidade:** 🔴 BAIXA — uma vez que user usa skills, voltar atrás é regressão UX
- **Quem afeta:** TODOS os squads, todos os usuários
- **Esforço subestimado:** audit + migração + sync ongoing = continuous work

### Impacto Workflow
- **Cerimônia:** nenhuma direta
- **DoR/DoD:** ⚠️ PRECISA NOVO ITEM "skill description sincronizada com task" → carga em @sm/@aios-master
- **Dual Veto:** ⚠️ ALERTA DUPLO
  - PV: ⚠️ "nada volta num fluxo" — skills em paralelo a tasks viola single source of truth
  - Kai: ⚠️ "cerimônia sem artefato" — pode adicionar trabalho sem artefato claro
- **Risco veto:** **MÉDIO/ALTO** — exige design upfront antes de absorver

### Recomendação Especial
**NÃO absorver direto.** Fazer **spike de descoberta primeiro:**
1. Audit: quantas capabilities por squad
2. Decisão arquitetural: skill é wrapper de task ou substitui task?
3. POC em 1 squad (sugiro `/maturity:claude-scout` — squad mais novo, menos legado)
4. Avaliar com Dual Veto antes de expandir

### Stories Sugeridas
| ID | Título | Owner | Pts |
|---|---|---|---|
| CCS-6.0 | **SPIKE:** Audit capabilities + decisão skill vs task | Atlas + Scout | 3 |
| CCS-6.1 | POC: migrar `/maturity:claude-scout` para skills format | @aios-master | 5 |
| CCS-6.2 | Dual Veto checkpoint pós-POC | PV + Kai | 1 |
| CCS-6.3 | (CONDICIONAL) Migrar Top 5 squads | @aios-master | 12 |

**Total:** 21pt | **Sprint:** Wave 6 (depende de POC) | **Bloqueador:** REC-1, REC-2, REC-3 absorvidas + POC aprovado

---

## Ordem de Absorção Final

```
Wave 4 (próxima sprint):
  └─ REC-1 (PreCompact bloqueante) — 3pt
     ├─ Risco mínimo, ROI alto, alinhado com ambos vetos
     └─ Resolve incidente recorrente

Wave 5:
  ├─ REC-3 (Subagent worktree) — 5pt
  │  └─ Habilita paralelismo para Wave 5+ stories
  └─ REC-2 (Monitors manifest) — 8pt
     └─ Depende de telemetria Scout estável

Wave 6 (condicional):
  └─ REC-4 SPIKE (Skills POC) — 3pt + 5pt POC
     └─ Decisão GO/NO-GO baseada em POC + Dual Veto
```

**Justificativa ordem:**
1. **REC-1 primeiro:** menor risco, maior alívio operacional, fortalece DoD existente
2. **REC-3 antes de REC-2:** worktree habilita paralelismo que valida monitors em escala
3. **REC-2 depois:** monitors precisa de stories paralelas reais para validar valor
4. **REC-4 por último + spike:** maior risco arquitetural, exige descoberta antes de commit

---

## Heurísticas Aplicadas

- ✅ **CC001 (Evidence > Hype):** todas recomendações com evidência de código no handoff Scout
- ✅ **CC002 (Absorb First):** ordem prioriza absorção interna antes de criar abstrações
- ✅ **Dual Veto Inline:** cada REC avaliada contra PV + Kai explicitamente
- ⚠️ **REC-4 disparou Dual Veto Alert** → spike obrigatório

---

## Pedido a Scout + PV + Kai

1. **Scout:** validar evidências de código? alguma faltando?
2. **Pedro Valério:** veto sobre REC-4 (skills) procede? POC primeiro é caminho?
3. **Kai:** REC-2 (monitors) — exigência de "logs visíveis em cerimônia" é suficiente?
4. **Aprovação:** se OK, @sm pode draftar CCS-3 imediatamente para próxima sprint

— Atlas, investigando a verdade 🔎
