# Roadmap de Evolucao de Maturidade — Claude Code / AIOS

---

## Cabecalho

| Campo | Valor |
|-------|-------|
| **Empresa** | Apllos / Rodrigo Conceicao |
| **Data** | 2026-04-15 |
| **Dominio / Ladder** | Claude Code / Ladder v2 — 11 temas |
| **Assessor** | Claude Code Scout |
| **Assessment Ref** | aios-assessment-ladder-v2-15042026 |
| **Gap Analysis Ref** | aios-gap-analysis-ladder-v2-15042026 |
| **Horizonte** | 18 meses |

---

## Visao Geral

**Maturidade Atual:** 4.0 / 5.0
**Maturidade Target (18 meses):** 4.7 / 5.0
**Evolucao Esperada:** +0.7 niveis (media)

### Evolucao por Fase

| Fase | Periodo | Foco | Temas | Maturidade Esperada |
|------|---------|------|-------|---------------------|
| 1 — Quick Wins | 0-3 meses | Hooks, Mining, Master-clone | 3 (T4, T8, T3) | 4.2 |
| 2 — Fundacao | 3-6 meses | Brownfield cycle + Routines | 3 (T11, T7, T10) | 4.5 |
| 3 — Otimizacao | 6-12 meses | Context, Knowledge dashboard | 3 (T1, T9, T6) | 4.7 |
| 4 — Excelencia | 12-18 meses | Cross-project memory, diferenciacao | 2 (T2 futuro, T5 metrics) | 4.8 |

---

## Fase 1: Quick Wins (0-3 meses)

**Objetivo:** Capturar valor imediato — bugs pegos em tempo real, patterns extraidos de sessoes passadas, clareza de orquestracao.

| # | Tema | De | Para | Acao Principal | KPI Target | Owner | Investimento |
|---|------|----|------|----------------|------------|-------|--------------|
| 1 | T4 Hooks | N3 | N4 | Adicionar 3 PostToolUse hooks (lint, typecheck, test) | >=5 hooks ativos | @devops | 1 dia |
| 2 | T8 Continuity | N3 | N4 | Executar *mine em 3 sessoes + pattern cards | 3 sessoes mineradas | Claude Code Scout | 1 dia |
| 3 | T3 Orchestration | N4 | N5 | Documentar master-clone pattern em agent-authority.md | 1 doc publicada | @aios-master | 2h |

**Enablers Necessarios:**
- [x] settings.json acessivel
- [x] .claude/projects/*.jsonl disponivel
- [x] agent-authority.md existente

**Riscos:**
- Hooks mal configurados -> ruido em sessoes. Mitigacao: validar em squad piloto (elliot-nexum) antes de global.

**Criterios de Sucesso (Gate para Fase 2):**
- [ ] Bugs pegos por hook vs QA > 30%
- [ ] 3 pattern cards extraidos e virados memories
- [ ] Master-clone pattern referenciado em >=1 workflow

**Checkpoint:** Semana 2 (hooks ativos) + Semana 12 (gate Fase 2)

---

## Fase 2: Fundacao (3-6 meses)

**Objetivo:** Executar primeiro ciclo Brownfield end-to-end + absorver Routines. Desbloquear T10/T11.

| # | Tema | De | Para | Acao Principal | KPI Target | Owner | Investimento |
|---|------|----|------|----------------|------------|-------|--------------|
| 1 | T11 Evaluation | N3 | N4 | Sprint 10 elliot-nexum como Brownfield: Atividades 1-4 + verdict sprint 14 | 1 hypothesis verdict | @aios-master + @analyst + @agile-coach | 1 sprint + followup |
| 2 | T7 Workflow | N4 | N5 | Research Routines + absorver como Workflow 8 + 1 caso uso | 3 routines ativas | @aios-master | 2 sem |
| 3 | T10 Harness | N4 | N5 | Ciclo Planner->Gen->Eval fechado (depende T11) | 1 ciclo fechado | @qa + @architect | 1 sprint |

**Pre-requisitos (da Fase 1):**
- [ ] Hooks estaveis (T4 L4)
- [ ] Pattern mining em producao (T8 L4)
- [ ] Master-clone documentado (T3 L5)

**Enablers Necessarios:**
- [ ] Sprint 10 elliot-nexum identificada como brownfield (bloqueio /sprint-exec automatico)
- [ ] Claude Max com Routines habilitado
- [ ] Baseline metrics template preenchida pre-sprint 10

**Riscos:**
- Elliot-nexum em sprint 7 ativa — brownfield ritual em sprint 10 depende de nao derrapar.
  Mitigacao: sprint 8-9 com velocity sustentavel + sprint 10 ja marcada no roadmap projeto.
- Routines API pode ter limitacoes nao documentadas.
  Mitigacao: research spike primeiro, depois producao.

**Criterios de Sucesso (Gate para Fase 3):**
- [ ] Brownfield sprint 10 com 4 atividades completas
- [ ] Hypothesis file com verdict keep/revert em sprint 14
- [ ] Routines integradas em workflow-execution.md + caso de uso ativo

**Checkpoint:** Mensal + Gate na semana 24

---

## Fase 3: Otimizacao (6-12 meses)

**Objetivo:** Examples/ + PRP estruturados, pass rate dashboard, MCP audit.

| # | Tema | De | Para | Acao Principal | KPI Target | Owner | Investimento |
|---|------|----|------|----------------|------------|-------|--------------|
| 1 | T1 Context | N4 | N5 | Criar examples/ + PRP templates por squad prioritario | 5 squads com examples/ | @aios-master + squad chiefs | 4-8 sem |
| 2 | T9 Knowledge | N4 | N5 | Pass rate dashboard cross-skills (depende T11 rodando) | 5 skills com pass rate | @analyst | 2 sem |
| 3 | T6 MCP | N4 | N5 | Auditar MCPs ativos gateway vs mirror | 100% classificados | @devops | 1 sem |

**Pre-requisitos (da Fase 2):**
- [ ] T11 com >=1 ciclo completo
- [ ] T10 harness fechado
- [ ] Routines em producao

**Enablers:**
- [ ] Pipeline de mining contnuo para extrair pass rate
- [ ] Squads prioritarios definidos (top 5 por uso)

**Riscos:**
- Examples/ podem estagnar se nao mantidos. Mitigacao: auditoria trimestral via Brownfield ritual.

**Criterios de Sucesso (Gate para Fase 4):**
- [ ] 5+ squads com examples/ ativos
- [ ] Dashboard pass rate publicado
- [ ] 100% MCPs classificados

**Checkpoint:** Mensal + Gate na semana 48

---

## Fase 4: Excelencia (12-18 meses)

**Objetivo:** Diferenciacao — capacidades adaptativas cross-project, metrics-driven gate pruning.

| # | Tema | De | Para | Acao Principal | KPI Target | Owner | Investimento |
|---|------|----|------|----------------|------------|-------|--------------|
| 1 | T2 Memory | N5 | N5+ | Cross-project memory sync (opt-in) | 3 projetos sincronizados | @aios-master | 2 sem |
| 2 | T5 Quality Gates | N5 | N5+ | Metrics de gates + pruning de gates mortos | 100% gates com metric | @agile-coach | 1 sprint |

**Pre-requisitos (da Fase 3):**
- [ ] Dashboard pass rate ativo
- [ ] Pattern mining rodando mensal
- [ ] Brownfield ritual com 2-3 ciclos validados

**Enablers:**
- [ ] Infra de cross-project memory (path schema shared)
- [ ] Metrics collector por gate

**Riscos:** Over-engineering. Mitigacao: so evolui com evidencia de gap.

**Criterios de Sucesso (Encerramento):**
- [ ] Maturidade media >=4.7
- [ ] Todos os 11 temas >=N4
- [ ] 2-3 ciclos brownfield com verdicts arquivados

**Checkpoint:** Mensal + Gate final semana 72

---

## Resumo de Investimento

| Fase | Periodo | Investimento Est. | ROI Esperado |
|------|---------|-------------------|-------------|
| 1 — Quick Wins | 0-3 meses | ~3 dias eng | Bugs pegos -30% no QA |
| 2 — Fundacao | 3-6 meses | 1 sprint dedicada + 2 sem | Primeiro ciclo learning institucional |
| 3 — Otimizacao | 6-12 meses | ~6 semanas distribuidas | Examples + dashboard reduzem re-work 20% |
| 4 — Excelencia | 12-18 meses | ~3 semanas | Diferenciacao competitiva (maturidade media 4.7+) |
| **TOTAL** | **18 meses** | **~3 sprints equivalentes** | **4.0 → 4.7 maturidade media** |

---

## Dependencias Criticas

```
Fase 1: T4 Hooks        ──independente──> Fase 2
Fase 1: T8 Mining       ──alimenta────> Fase 3 T9 Dashboard
Fase 2: T11 Brownfield  ──desbloqueia──> Fase 2 T10 Harness
Fase 2: T11 Brownfield  ──desbloqueia──> Fase 3 T9 Dashboard
Fase 2: T7 Routines     ──independente──> Fase 3
Fase 3: T1 Examples     ──alimenta────> Fase 4 evolucao continua
```

---

## KPIs de Acompanhamento

| KPI | Baseline | Target F1 | Target F2 | Target F3 | Target F4 | Frequencia |
|-----|----------|-----------|-----------|-----------|-----------|------------|
| Maturidade Media | 4.0 | 4.2 | 4.5 | 4.7 | 4.8 | Trimestral |
| Temas >= N4 | 8/11 | 9/11 | 11/11 | 11/11 | 11/11 | Trimestral |
| Temas >= N5 | 2/11 | 3/11 | 5/11 | 8/11 | 9/11 | Trimestral |
| Ciclos brownfield completos | 0 | 0 | 1 | 2 | 3 | Por sprint 5 |
| Hooks PostToolUse ativos | 1 | 5 | 5 | 7 | 7 | Mensal |
| Routines ativas | 0 | 0 | 3 | 5 | 7 | Mensal |

---

## Governanca

**Sponsor:** Rodrigo Conceicao (Apllos)
**Comite de Acompanhamento:** @aios-master + @agile-coach + @pedro-valerio
**Frequencia de Review:** Mensal (operacional) + Trimestral (executivo via /maturity:claude-scout *assess)
**Escalation Path:** Owner tema -> @aios-master -> Rodrigo

---

## Proximos Passos Imediatos

1. [ ] Aprovar roadmap (Rodrigo)
2. [ ] Marcar sprint 10 elliot-nexum como Brownfield obrigatoria
3. [ ] Alocar 1 dia @devops para Fase 1 (T4 Hooks)
4. [ ] Agendar *mine para executar em 3 sessoes (Fase 1 T8)
5. [ ] Research spike Routines (Fase 2 T7)
6. [ ] Checkpoint inicial: semana 4

---

*Gerado por Synkra AIOS — Maturity Assessment Squad*
*Data: 2026-04-15 | Assessment Ref: aios-assessment-ladder-v2-15042026*
