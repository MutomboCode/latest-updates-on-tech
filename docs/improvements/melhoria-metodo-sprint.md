# Melhoria do Método de Sprint — T11 Evals + Retro Feedback Loop

**Data:** 2026-04-16
**Origem:** Gap Analysis AIOS N3.8 → N5 (Claude Code Maturity Ladder)
**Autor:** Rodrigo Conceição + Kai (Agile Coach) + Claude Code Scout

---

## Tese Central

> T11 (Evaluation Systems) alimenta a Retro com dados reais.
> Retro dispara aprendizados tipados que são absorvidos pelo AIOS antes do Planning N+1.
> Resultado: PDCA real — o sistema aprende, não só o humano.

---

## Problema Atual

- Retro depende de memória humana ("acho que tivemos retrabalho")
- Mesmos items aparecem em retros consecutivas sem resolução
- Action items são vagos ("melhorar qualidade") sem rastreabilidade
- Não existe mecanismo que transforme aprendizado da retro em artefato AIOS

---

## Solução: Loop T11 → Retro → Absorção

```
Sprint N: Stories executam normalmente
    ↓
T11 Evals: coletam pass/fail por story, gate, hook (automático)
    ↓
Sprint Review: demo + PO verdict (sem mudança)
    ↓
Retro: recebe EVAL DASHBOARD como input OBRIGATÓRIO
    ├─ Keep: o que evals confirmam que funciona
    ├─ Improve: o que evals mostram que falha (com dados)
    └─ Action Items TIPADOS:
         ├─ MEMORY  → salvar feedback pra próximas sessões
         ├─ HOOK    → criar/ajustar hook pra bloquear recorrência
         ├─ RULE    → atualizar regra em .claude/rules/
         ├─ SKILL   → criar/atualizar skill em .claude/commands/
         └─ DOD/DOR → revisar definição
    ↓
Planning N+1: verifica absorção (action items viraram artefatos?)
    ↓
Sprint N+1: nasce com aprendizado incorporado
```

---

## Implementação em 3 Waves

### Wave 1 — Eval Dashboard na Retro (ADAPT)

**O que fazer:**
1. Agregar dados que JÁ EXISTEM (QA Gate verdicts, hook telemetry, token tracker)
2. Adicionar seção "Eval Dashboard" no template de retro (`retro-action-items-tmpl.md`)
3. Adicionar campo "tipo" nos action items (MEMORY | HOOK | RULE | SKILL | DOD/DOR)
4. Adicionar step no Planning: "Action items da retro N foram absorvidos?"

**Métricas do dashboard:**
- Pass rate QA Gate por sprint (% stories PASS na primeira tentativa)
- Hooks fired/blocked (IDS Guardian, predeploy-smoke)
- Retrabalho: stories que voltaram do QA (FAIL → fix → re-review)
- Token economy: custo médio por story (dados do clickup-token-tracker.js)

**Filtro REUSE>ADAPT>CREATE:** ADAPT — retro template já existe, eval data já é coletada

**Esforço:** ~1 sprint (adaptar template + agregar dados + step no planning)

### Wave 2 — Evals Versionados + Assertions (CREATE)

**O que fazer:**
1. Definir eval schema (eval.yaml por task/workflow)
2. Criar 5 evals iniciais nas tasks mais críticas:
   - QA Gate: % stories PASS first try
   - Sprint Gate: E2E pass rate
   - IDS Guardian: % criações bloqueadas vs permitidas
   - Build smoke: % builds que passam sem fix
   - Story validation: % stories GO na primeira validação @po
3. Evals rodam automaticamente ao final de cada sprint
4. Resultados alimentam Eval Dashboard da Wave 1

**Filtro:** CREATE — não existe eval framework hoje

**Esforço:** ~1 sprint

### Wave 3 — Autoresearch + Pass Rate como KPI (CREATE)

**O que fazer:**
1. Routines: evals rodam overnight via /routines (Claude Code scheduled)
2. Pass rate vira KPI oficial de sprint (ao lado de velocity)
3. Trend analysis: pass rate subindo/descendo ao longo das sprints
4. Skill-creator evals: quando cria skill nova, eval compara performance antes/depois

**Filtro:** CREATE — infraestrutura de cron + eval runner

**Esforço:** ~2 sprints

---

## Mudanças em Cerimônias

| Cerimônia | Antes | Depois |
|-----------|-------|--------|
| **Retro** | Input = feeling do time | Input = Eval Dashboard + feeling |
| **Retro** | Action items vagos | Action items tipados (MEMORY/HOOK/RULE/SKILL/DOD) |
| **Retro** | Mesmos items repetem | Items rastreáveis — se não absorveu, Planning veta |
| **Planning** | Não verifica retro anterior | Step obrigatório: "absorção verificada?" |
| **Review** | Só demo | Demo + eval metrics visíveis |
| **Daily** | Sem dados de evals | Routines (Wave 3) já rodaram, hot cache quente |

---

## Veto Conditions (Novos)

| Trigger | Gate | Ação |
|---------|------|------|
| Retro sem Eval Dashboard | Retro | VETO — coletar dados antes de iniciar |
| Action item sem tipo | Retro | VETO — classificar (MEMORY/HOOK/RULE/SKILL/DOD) |
| Planning sem verificação de absorção | Planning | VETO — verificar action items da retro N |
| Action item não absorvido sem justificativa | Planning | VETO — absorver ou justificar adiamento |

---

## Comparativo: Retro Hoje vs Retro com T11

| Retro Hoje | Retro com T11 |
|-----------|---------------|
| "Acho que tivemos muito retrabalho" | "Eval: 4/7 stories falharam no build smoke" |
| "Precisamos melhorar testes" | "Pass rate QA Gate caiu 85% → 60% — root cause: AC não testável" |
| "Hooks estão ajudando" | "IDS Guardian bloqueou 3 criações, 2 foram REUSE — 2 tasks evitadas" |
| Action: "melhorar qualidade" | Action HOOK: "assertion build no DoD, owner @qa, prazo Sprint N+1" |

---

## Demais Melhorias do Gap Analysis (Prioridade 1 e 2)

### Prioridade 1 — Quick Wins (ADAPT, 1-2 dias cada)

| # | Tema | Gap | Ação | Filtro |
|---|------|-----|------|--------|
| T4 | Hooks | IDS Guardian sugere mas não bloqueia | Adicionar `block: true` (exitCode: 1) | ADAPT ids-guardian.js |
| T4 | Hooks | PostToolUse não cobre Bash perigoso | Deny-list em post-tool-use.js (`git push --force`, `rm -rf`) | ADAPT |
| T5 | QG | CodeRabbit config não versionada | Criar `.coderabbit.yaml` no repo | CREATE (arquivo simples) |
| T6 | MCP | Skill-tree documentado mas não executável | Synapse engine valida tool selection em runtime | ADAPT synapse-engine.js |
| T8 | Continuity | Token tracker existe mas sem dashboard | Agregar telemetry em dashboard visual | ADAPT clickup-token-tracker.js |
| T10 | Harness | QA + brownfield + spec têm assertions soltas | Conectar: critique → QA assertions → eval metric | ADAPT (wiring) |

### Prioridade 2 — Sprints Dedicadas

| # | Tema | Gap | Ação | Filtro | Esforço |
|---|------|-----|------|--------|---------|
| T7 | Workflow | Zero routines/cron | Definir routines: daily-brief, memory-cleanup, brownfield-scan | CREATE | 1 sprint |
| T3 | Orchestration | Delegação manual | Synapse engine como agent router (lê prompt → roteia agente) | ADAPT | 1 sprint |
| T1 | Context | Sem PRP em stories | Story template ganha seção `expected_output` como PRP | ADAPT | 0.5 sprint |
| T9 | Knowledge | Sem knowledge graph | Auto-gerar grafo de dependências (Glob + parse YAML) | CREATE | 1 sprint |
| T2 | Memory | Sem decay/TTL | Memory-compressor.js verifica mtime, marca stale após 90 dias | ADAPT | 0.5 sprint |
| T2 | Memory | Sem cross-project | Index centralizado com ponteiros (não cópia de conteúdo) | CREATE | 0.5 sprint |

---

## Validações

- **@pedro-valerio:** T11→Retro = ADAPT sobre cerimônia existente. Não é colcha de retalhos. GO.
- **@agile-coach (Kai):** Não cria cerimônia nova. Impossibilita retro vazia. Fecha loop com Planning. GO.
- **@analyst:** Session mining (.jsonl) + token tracker = dados que já existem. ROI alto com esforço baixo.
- **@aios-master:** Peças existem (QA Gate, brownfield binary_test, spec critique). Falta wiring.
- **🧠 Claude Code Scout:** 7/12 gaps são ADAPT (peças existem). T11 é único epic CREATE pesado.

---

## Próximos Passos

1. [ ] Aprovar Wave 1 como story na próxima sprint
2. [ ] Adaptar `retro-action-items-tmpl.md` com seção Eval Dashboard
3. [ ] Adaptar `agile-coach-sprint-planning.md` com step de verificação de absorção
4. [ ] Implementar agregação de dados existentes (QA verdicts + hook telemetry + tokens)
5. [ ] Quick wins T4/T5/T6 em paralelo com Wave 1
