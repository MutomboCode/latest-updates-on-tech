# Evolve Cycle 1 — Feature Brief: AIOS Maturity Improvements

## Metadados

| Campo | Valor |
|-------|-------|
| **ID** | FB-AIOS-001 |
| **Projeto** | Synkra AIOS (meta-framework) |
| **Modo** | EVOLVE (AIOS já entregue, estamos evoluindo processos) |
| **Ciclo** | Evolve 1 — Maturity Ladder v3 Absorption |
| **Data Início** | 2026-04-19 |
| **Criado por** | @pm (Morgan) |
| **Aprovado por** | @po (Rodrigo) |
| **Status** | approved |
| **Data Aprovação** | 2026-04-20 |

---

## Contexto Herdado

| Artefato | Path |
|----------|------|
| Assessment v2 | `docs/maturity-intelligence/claude-code/assessments/aios-assessment-ladder-v2-15042026.md` |
| Gap Analysis | `docs/maturity-intelligence/claude-code/assessments/aios-gap-analysis-ladder-v2-15042026.md` |
| Roadmap | `docs/maturity-intelligence/claude-code/assessments/aios-roadmap-ladder-v2-15042026.md` |
| CCS-1 Story | `docs/stories/claude-code-scout/CCS-1.context-session-guardrails.story.md` |
| CCS-2 Story | `docs/stories/claude-code-scout/CCS-2.harness-mcp-awareness.story.md` |
| Analyst Parecer | `docs/maturity-intelligence/claude-code/assessments/analyst-parecer-scout-2026-04-14.md` |
| Workflow Audit (Kai) | Sessão 2026-04-19 — audit completo 8 workflows × 26 melhorias |

---

## Problema

**Statement:** AIOS possui 26 melhorias mapeadas (assessment v2 + CCS-1/CCS-2 + playlist vídeos) mas cobertura atual nos 8 workflows principais é 28%. Melhorias existem isoladas — não fluem no processo. Projetos novos não se beneficiam automaticamente.

**Impact:** Todo projeto (elliot-nexum, quantize, futuros) executa workflows sem as melhorias. Bugs pegos tarde, contexto degrada, DoR/DoD Story-Specific não enforçado, zero telemetria.

**Evidence:**
- Audit Kai: 5 items com 0% cobertura, 1 arquivo inexistente (kanban-close)
- Stories CCS-1/CCS-2 em Draft há 5 dias, nunca executadas
- Stories reais (elliot 1.1, 1.2) passaram Done com Story-Specific DoD vazio — V7 deveria ter vetado

---

## Valor

**Business:** Todo projeto futuro sai com processo completo. Redução estimada 30% re-work por bugs pegos inline (PostToolUse hooks) + DoR/DoD enforçado.

**User:** Rodrigo e squads executam workflows com confiança — melhorias são automáticas, não dependem de lembrar.

**Priority:** P1-Alta

---

## Escopo

### IN
- Absorver 26 melhorias nos 8 workflows (framing, sprint-exec, sprint-close, kanban-exec, kanban-close, evolve-briefing, evolve-exec, evolve-close)
- Criar kanban-close.md (inexistente)
- Fix DoR/DoD: V7 enforcement, exemplos por tipo, instrução explícita QA
- Implementar hooks e scripts dos CCS-1/CCS-2
- Referenciar Synapse Engine, Chase AI Levels, Closed-loop governance nos workflows
- Research spike: RAG/LightRAG (apenas pesquisa, sem implementação)

### OUT
- Implementação de RAG/LightRAG (futuro, Wave F é só research)
- Routines API completa (Wave F configura 1 caso uso, não toda a API)
- Migração completa para `.claude/skills/` (Wave E migra 3 workflows piloto)
- Mudanças em código de aplicação (projetos elliot, quantize, etc.)
- Alterações em banco de dados

**Estimated stories:** 26 items (agrupados em cards por wave)
**Estimated waves:** 6 + 1 (Wave A+ é sub-wave)

---

## Waves

### Wave A — Nivelamento (absorção pura) | ~4h

**Goal:** Nivelar melhorias que JÁ EXISTEM mas não estão em todos workflows. Cobertura 28% → 58%.

| # | Card | Tipo | Arquivos afetados | Esforço |
|---|------|------|-------------------|---------|
| A1 | Criar `kanban-close.md` | CREATE | `.claude/commands/kanban-close.md` | 1h |
| A2 | Absorver proactive `/clear` (>60% context) em 7 workflows | ADAPT | framing, sprint-exec, sprint-close, evolve-brief, evolve-exec, evolve-close + kanban-close | 1h |
| A3 | Absorver typed action items em 7 workflows | ADAPT | framing, sprint-exec, sprint-close, kanban-exec, evolve-brief, evolve-exec + kanban-close | 1h |
| A4 | Completar Story Log ref em evolve-briefing, evolve-exec, evolve-close | ADAPT | 3 arquivos | 30min |
| A5 | Completar DoR/DoD ref em framing-gate-v3.yaml (Gates 3, 6) | ADAPT | `.aios-core/development/workflows/framing-gate-v3.yaml` | 30min |
| A6 | Completar Build smoke em evolve-briefing, evolve-close, framing | ADAPT | 3 arquivos | 30min |
| A7 | Completar Deploy ref em evolve-briefing | ADAPT | 1 arquivo | 15min |
| A8 | Completar Brownfield ref em sprint-exec, kanban-exec | ADAPT | 2 arquivos | 15min |

**Exit criteria:** Zero items G1 com cobertura <50%. kanban-close existe e funcional.

**DoR Wave A:** ✅ ATENDIDO (2026-04-19)
- [x] Arquivos-alvo identificados e existem
- [x] Pattern source definido pra cada absorção (ex: copiar de kanban-exec pra sprint-exec)
- [x] Backup: git status limpo antes de iniciar

**DoD Wave A:** ✅ DONE (2026-04-19)
- [x] Base: Grep confirma keyword presente em cada arquivo-alvo
- [x] Story-Specific: kanban-close.md contém steps 0-4 com gates equivalentes a sprint-close
- [x] Story-Specific: Proactive /clear tem bloco padronizado idêntico em todos 8 workflows
- [x] Story-Specific: Typed action items tem lista MEMORY|HOOK|RULE|SKILL|DOD|DOR|TASK|WORKFLOW em todos 8

---

### Wave A+ — DoR/DoD Fixes | ~2h

**Goal:** Corrigir enforcement real de DoR/DoD. V7 automatizado. Exemplos por tipo. QA instrução explícita.

| # | Card | Tipo | Arquivos afetados | Esforço |
|---|------|------|-------------------|---------|
| A+1 | V7 enforcement: grep automático por `### Story-Specific` com ≥1 `- [ ]` não-placeholder | ADAPT | `agile-coach-sprint-planning.md` Step 7, `kanban-exec.md` Step 1 | 45min |
| A+2 | Exemplos DoD Story-Specific por tipo (UI, API, Data, Integration, Refactor) | ADAPT | `.aios-core/development/templates/story-template.md` | 30min |
| A+3 | Instrução explícita @qa: abrir .story.md e marcar CADA item DoD [x] | ADAPT | `.aios-core/development/tasks/qa-gate.md`, `sprint-exec.md`, `kanban-exec.md` | 30min |
| A+4 | DoR/DoD herdado validado em evolve-briefing e evolve-exec | ADAPT | 2 arquivos evolve | 15min |

**Exit criteria:** Story-Specific DoD vazio = VETO real (não só documentado). QA preenche [x] explicitamente.

**DoR Wave A+:** ✅ ATENDIDO (2026-04-19)
- [x] Wave A completa (DoR/DoD refs já nos workflows)
- [x] Template story-template.md lido e compreendido
- [x] qa-gate.md lido e compreendido

**DoD Wave A+:** ✅ DONE (2026-04-19)
- [x] Base: V7 check automatizado presente em 2 arquivos (sprint-planning, kanban-exec)
- [x] Story-Specific: Exemplos por tipo (5 tipos × 3 exemplos cada) no story-template.md
- [x] Story-Specific: qa-gate.md tem instrução "abrir .story.md → marcar DoD [x]" em Stage 1

---

### Wave B — CCS-1: Context & PreCompact | ~6h

**Goal:** Implementar stories CCS-1.1, CCS-1.2, CCS-1.3. Gestão de contexto real.

| # | Card | Tipo | Arquivos afetados | Esforço |
|---|------|------|-------------------|---------|
| B1 | CLAUDE.md Token Audit — SessionStart hook que alerta se seção >2k tokens | CREATE | `.claude/settings.json` (hook), script `scripts/claude-md-audit.sh` | 2h |
| B2 | PreCompact Runner — hook PreCompact que dump SESSION-STATE.md antes de compactação | CREATE | `.claude/settings.json` (hook), script `scripts/precompact-runner.sh` | 2h |
| B3 | Document & Clear como DoD step — toda story Done = SESSION-STATE atualizado + /clear se >60% | ADAPT | story-template.md, dev-develop-story.md, sprint-exec, kanban-exec, evolve-exec | 1h |
| B4 | Absorver refs B1-B3 nos 8 workflows | ADAPT | 8 workflow files | 1h |

**Dependência:** Nenhuma (independente de Wave A, mas recomendado após).

**Exit criteria:** Hooks SessionStart e PreCompact ativos em settings.json. Testados em 1 sessão real.

**DoR Wave B:**
- [ ] CCS-1 story lida (ACs compreendidos)
- [ ] settings.json hooks syntax validada (formato correto)
- [ ] SESSION-STATE.md path definido por projeto

**DoD Wave B:**
- [ ] Base: Hooks ativos em settings.json e executando sem erro
- [ ] Story-Specific: `scripts/claude-md-audit.sh` roda e reporta seções >2k tokens
- [ ] Story-Specific: `scripts/precompact-runner.sh` gera SESSION-STATE.md com timestamp
- [ ] Story-Specific: Doc & Clear presente como checkbox DoD em story-template.md

---

### Wave C — CCS-2: Worktree, MCP, Telemetria | ~8h

**Goal:** Implementar stories CCS-2.1, CCS-2.2, CCS-2.3. Isolamento e observabilidade.

| # | Card | Tipo | Arquivos afetados | Esforço |
|---|------|------|-------------------|---------|
| C1 | Worktree Opt-In — documentar quando usar `isolation: "worktree"` nos subagents | CREATE | `.claude/rules/worktree-usage.md`, adaptar agent-authority.md | 2h |
| C2 | MCP Skill-Tree Dinâmico — árvore de decisão atualizada com skills system | ADAPT | `.claude/rules/mcp-usage.md` (já existe, expandir) | 2h |
| C3 | Telemetria Tool Usage — PostToolUse hook que loga tool-usage.jsonl | CREATE | `.claude/settings.json` (hook), script `scripts/post-tool-use.js` | 3h |
| C4 | Absorver refs C1-C3 nos workflows exec (sprint, kanban, evolve) | ADAPT | 3 workflow files | 1h |

**Dependência:** Wave B (PreCompact hook ativo = base pra telemetria).

**Exit criteria:** Worktree documentado. MCP skill-tree atualizado. tool-usage.jsonl sendo gerado.

**DoR Wave C:**
- [ ] Wave B completa (hooks infra funcionando)
- [ ] CCS-2 story lida
- [ ] PostToolUse hook syntax validada

**DoD Wave C:**
- [ ] Base: 3 novos artefatos criados e referenciados
- [ ] Story-Specific: `scripts/post-tool-use.js` gera .jsonl com tool_name, duration, file_path, timestamp
- [ ] Story-Specific: mcp-usage.md tem árvore 5 níveis (nativo→plugin→MCP→skill→delegate)
- [ ] Story-Specific: worktree-usage.md tem heurística clone vs specialist documentada

---

### Wave D — Gap Analysis: Hooks, Mining, Master-clone | ~6h

**Goal:** Fechar gaps T4, T8, T3 do assessment. Quick wins do roadmap Fase 1.

| # | Card | Tipo | Arquivos afetados | Esforço |
|---|------|------|-------------------|---------|
| D1 | PostToolUse hooks — lint on Edit, typecheck on Write .ts, test on commit | CREATE | `.claude/settings.json` (3 hooks), scripts/ | 2h |
| D2 | Session Mining — executar *mine em 3 sessões reais, gerar pattern cards | EXECUTE | Sessões .jsonl existentes → pattern cards em docs/ | 2h |
| D3 | Master-clone pattern — documentar em agent-authority.md com heurística | ADAPT | `.claude/rules/agent-authority.md` | 1h |
| D4 | Absorver refs D1-D3 nos workflows | ADAPT | sprint-exec, kanban-exec, evolve-exec (hooks), sprint-close, evolve-close (mining) | 1h |

**Dependência:** Wave C (telemetria hook infra serve de base para PostToolUse).

**Exit criteria:** ≥5 hooks PostToolUse ativos. 3 sessões mineradas. Master-clone documentado.

**DoR Wave D:**
- [ ] Wave C completa (hook infra madura)
- [ ] 3 sessões .jsonl identificadas pra mining
- [ ] Lint/typecheck commands validados no ambiente

**DoD Wave D:**
- [ ] Base: Hooks ativos e testados sem falso positivo
- [ ] Story-Specific: Hooks PostToolUse ≥5 em settings.json
- [ ] Story-Specific: 3 pattern cards extraídos e salvos como memories
- [ ] Story-Specific: agent-authority.md tem seção "Master-Clone Pattern" com decision tree

---

### Wave E — Vídeos: Synapse, Chase, Closed-loop, Skills | ~8h

**Goal:** Absorver aprendizados novos da playlist. Elevar para nível orchestrator.

| # | Card | Tipo | Arquivos afetados | Esforço |
|---|------|------|-------------------|---------|
| E1 | Synapse Engine — documentar 8-layer context pipeline (L0-L7) como referência | CREATE | `.claude/rules/synapse-context-engine.md` | 2h |
| E2 | Chase AI Levels — mapear agentes AIOS nos 6 níveis, identificar gaps | CREATE | `docs/maturity-intelligence/claude-code/chase-ai-levels-mapping.md` | 1h |
| E3 | Closed-loop governance — retro→action→implement→verify ciclo completo | ADAPT | sprint-close, kanban-close, evolve-close (verificar actions N-1 implementadas) | 2h |
| E4 | Skills system — migrar sprint-exec, kanban-exec, evolve-exec para `.claude/skills/` | CREATE | `.claude/skills/sprint-exec/SKILL.md`, `.claude/skills/kanban-exec/SKILL.md`, `.claude/skills/evolve-exec/SKILL.md` | 2h |
| E5 | Absorver refs E1-E4 nos workflows (Synapse no SessionStart, Chase no Planning, Skills refs) | ADAPT | 8 workflow files | 1h |

**Dependência:** Wave D (hooks + mining fornecem dados para Synapse calibração).

**Exit criteria:** 4 novos artefatos criados. 3 workflows migrados pra skills. Closed-loop verificado em 3 close workflows.

**DoR Wave E:**
- [ ] Wave D completa
- [ ] Synapse Engine pesquisa concluída (pattern cards da playlist)
- [ ] Skills system syntax validada (SKILL.md frontmatter format)

**DoD Wave E:**
- [ ] Base: 4 artefatos criados e referenciados nos workflows
- [ ] Story-Specific: Synapse engine doc tem L0-L7 com exemplos AIOS-specific
- [ ] Story-Specific: 3 SKILL.md com frontmatter válido (name, description, when_to_use, allowed-tools)
- [ ] Story-Specific: Close workflows verificam "actions retro N-1 implementadas?" como VETO

---

### Wave F — Estrutural: Brownfield E2E, Routines, RAG Research | ~6h

**Goal:** Fechar gaps estruturais. Preparar terreno para Fase 2 do roadmap.

| # | Card | Tipo | Arquivos afetados | Esforço |
|---|------|------|-------------------|---------|
| F1 | Brownfield E2E — documentar ciclo completo (templates preenchidos, não só referência) | ADAPT | `.aios-core/development/tasks/brownfield-*.md`, workflow-execution.md | 2h |
| F2 | Routines API — research spike + 1 caso uso (overnight PR triage) configurado | CREATE | `.claude/rules/routines-usage.md`, workflow-execution.md (Workflow 8) | 2h |
| F3 | RAG/LightRAG — research spike documentado (não implementação) | CREATE | `docs/maturity-intelligence/claude-code/research/rag-lightrag-spike.md` | 1h |
| F4 | Atualizar workflow-execution.md com kanban lifecycle completo | ADAPT | `.claude/rules/workflow-execution.md` | 1h |

**Dependência:** Wave E (skills system permite referenciar routines como skill).

**Exit criteria:** Brownfield templates preenchidos. 1 routine configurada. RAG research documentado. workflow-execution.md completo.

**DoR Wave F:**
- [ ] Wave E completa
- [ ] Brownfield templates existem e foram lidos
- [ ] Routines API documentação acessível

**DoD Wave F:**
- [ ] Base: 3 artefatos criados/atualizados
- [ ] Story-Specific: Brownfield templates com 1 exemplo preenchido (AIOS como caso)
- [ ] Story-Specific: routines-usage.md com 1 routine configurada e testável
- [ ] Story-Specific: workflow-execution.md tem seção "Kanban Lifecycle" com kanban-close referenciado

---

## Riscos

| Risco | Probabilidade | Impacto | Mitigação |
|-------|--------------|---------|-----------|
| Hooks mal configurados geram ruído (falso positivo) | Média | Alto | Validar cada hook em sessão piloto antes de global |
| Context degradation em waves longas (E, F) | Média | Médio | /clear proativo entre waves + PreCompact ativo (Wave B) |
| Skills system syntax muda entre versões Claude Code | Baixa | Alto | Verificar docs atuais via Context7 antes de criar SKILL.md |
| Routines API com limitações não documentadas | Média | Médio | Research spike primeiro (F2), produção só se viável |
| Over-engineering: criar artefatos que ninguém usa | Média | Médio | Cada artefato tem 1 workflow que o referencia — sem artefato órfão |

---

## Dependências

### Internas (entre waves)
```
Wave A (nivelamento) ── independente ──→ pode iniciar imediatamente
Wave A+ (DoR/DoD)    ── depende de ──→ Wave A
Wave B (CCS-1)       ── independente ──→ pode iniciar paralelo com A
Wave C (CCS-2)       ── depende de ──→ Wave B (hook infra)
Wave D (Gap)         ── depende de ──→ Wave C (telemetria base)
Wave E (Vídeos)      ── depende de ──→ Wave D (dados mining)
Wave F (Estrutural)  ── depende de ──→ Wave E (skills system)
```

### Externas
- Nenhuma dependência externa (tudo no repo AIOS)

---

## Gate — Checklist PO

| # | Campo | Status |
|---|-------|--------|
| 1 | Problema claro e evidenciado | ✅ |
| 2 | Valor de negócio articulado | ✅ |
| 3 | Escopo IN/OUT definido | ✅ |
| 4 | Wave partitioning feito (6 waves) | ✅ |
| 5 | Riscos documentados | ✅ |
| 6 | Dependências mapeadas | ✅ |

**Score:** 6/6
**Verdict:** GO
**Aprovado por:** Rodrigo Conceição (@po) — 2026-04-20
**Notes:** Wave A + A+ já entregues (12 arquivos). Waves B-F aprovadas para execução sequencial via /evolve-exec.

---

## Resumo Quantitativo

| Métrica | Valor |
|---------|-------|
| Waves | 6 (+1 sub-wave A+) |
| Cards totais | 30 |
| Arquivos novos estimados | ~12 (scripts, rules, skills, docs) |
| Arquivos modificados estimados | ~20 (workflows, templates, settings) |
| Esforço total estimado | ~36h (~5 dias) |
| Cobertura antes | 28% (26 items × 8 workflows) |
| Cobertura target | ≥90% |
| Maturidade antes | 4.0/5.0 |
| Maturidade target | 4.7-4.9/5.0 |

---

*Gerado por Morgan (@pm) — Synkra AIOS Evolve Mode*
*Data: 2026-04-19 | Ref: FB-AIOS-001*
