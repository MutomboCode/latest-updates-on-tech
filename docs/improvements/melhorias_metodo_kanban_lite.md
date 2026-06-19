# Melhorias do Método Kanban-Lite — T11 Evals + Feedback Loop Contínuo

**Data:** 2026-04-16
**Origem:** Gap Analysis AIOS N3.8 → N5 + Adaptação Kanban-Lite
**Participantes:**
- 🧠 **Claude Code Scout** — Régua de maturidade (12 temas × 5 níveis)
- 🔄 **Kai** (Agile Coach) — Metodologia Kanban-Lite e cerimônias
- 📊 **@analyst** — Research e análise de impacto
- ⚙️ **@aios-master** — Governance e framework
- 🔒 **@pedro-valerio** — Filtro REUSE>ADAPT>CREATE e anti-colcha-de-retalhos

---

## PARTE 1 — 🧠 Claude Code Scout: Régua de Maturidade Completa

### Claude Code Maturity Ladder v3 — 12 Temas × 5 Níveis

A régua mede maturidade em **como você usa AI coding agents** — não se usa, mas COMO usa. Cada tema tem 5 níveis progressivos. Nenhum time pula nível sem evidência observável. Os 12 temas cobrem o ciclo PDCA completo (Plan→Do→Check→Act).

#### Os 12 Temas

| # | Tema | O que mede | Pergunta-chave | PDCA |
|---|------|-----------|----------------|------|
| T1 | **Context Engineering** | Qualidade do contexto que o AI recebe | "Seu CLAUDE.md é copy-paste ou engineered?" | Plan |
| T2 | **Memory Systems** | Persistência entre sessões | "O AI lembra o que aprendeu ontem?" | Plan |
| T3 | **Agent Orchestration** | Coordenação de múltiplos agentes | "Quem decide qual agente faz o quê?" | Plan/Do |
| T4 | **Hooks & Automation** | Automações que rodam sem humano | "O que acontece automaticamente quando você submete prompt?" | Do |
| T5 | **Quality Gates** | Portões de qualidade automatizados | "O código passa por quantos filtros antes de virar Done?" | Do |
| T6 | **MCP & Tools** | Uso inteligente de ferramentas externas | "Você sabe quando usar nativo vs MCP?" | Do |
| T7 | **Workflows & Methodology** | Processos + seleção metodológica por projeto | "Seu sistema adapta a metodologia ao tipo de projeto?" | Plan/Do |
| T8 | **Session Continuity** | Continuidade entre sessões de trabalho | "Quanto tempo leva pra 'aquecer' uma sessão nova?" | Do |
| T9 | **Knowledge Management** | Gestão de conhecimento do projeto | "Decisões são rastreáveis até a origem?" | Plan |
| T10 | **Harness Engineering** | Estrutura que guia e limita o AI | "O AI tem guardrails ou roda solto?" | Do |
| T11 | **Evaluation Systems** | Métricas, pass rates, evals agregados | "Você mede qualidade ou só sente?" | Check |
| T12 | **Closed-Loop Governance** | Absorção tipada: aprendizado vira artefato | "O sistema aprende dos próprios erros automaticamente?" | Act |

---

#### Os 5 Níveis (universais — aplicam a qualquer tema)

```
N1 — AD-HOC
  "Uso quando lembro, sem padrão"
  - Prompts soltos, sem estrutura
  - Cada sessão começa do zero
  - Resultados inconsistentes
  - Nenhuma automação

N2 — EXPERIMENTAL
  "Comecei a organizar, mas depende de mim"
  - CLAUDE.md básico existe
  - Primeiros slash commands manuais
  - Hooks experimentais (1-2)
  - Alguma documentação de processo

N3 — OPERACIONAL
  "Funciona em produção, time usa diariamente"
  - Workflows em produção (SDC, QA Gate)
  - Story-driven development ativo
  - Hooks rodando em 2+ eventos
  - Gates ativos (QA Gate, DoR, DoD)
  - Memory system básico funcionando

N4 — ESCALÁVEL
  "Funciona com múltiplos projetos e agentes paralelos"
  - Multi-agent orchestration
  - Self-healing (CodeRabbit auto-fix)
  - Sub-agents paralelos
  - Memória persistente tipada
  - 10+ hooks em 3+ eventos
  - Cross-squad patterns

N5 — ADAPTATIVO
  "O sistema aprende e se auto-corrige"
  - Harness completo (Planner→Generator→Evaluator)
  - Auto-eval com assertions versionadas
  - Context engineering sistemático por projeto
  - Routines/scheduled autonomous execution
  - Session mining retroativo
  - Feedback loop fechado: eval→retro→absorção→próximo ciclo
  - Meta-framework: o framework melhora o framework
```

---

#### Detalhamento por Tema — L1 a L5

##### T1 — Context Engineering

| Nível | Evidência |
|-------|----------|
| N1 | Sem CLAUDE.md. Prompts descrevem contexto a cada vez |
| N2 | CLAUDE.md existe com instruções básicas |
| N3 | CLAUDE.md + rules/ + commands/ estruturados |
| N4 | Context budget auditado, rules por domínio, commands por squad |
| N5 | **PRP templates, examples/ versionados por projeto, context profiling automático** |

##### T2 — Memory Systems

| Nível | Evidência |
|-------|----------|
| N1 | Sem memória. Cada sessão começa do zero |
| N2 | MEMORY.md manual com notas |
| N3 | Memory tipada (user, feedback, project, reference) |
| N4 | Hot cache + memory-compressor + 30+ memories tipadas |
| N5 | **Hot cache + feedback loops acumulativos + cross-project sync + decay/TTL** |

##### T3 — Agent Orchestration

| Nível | Evidência |
|-------|----------|
| N1 | Sem agentes. Tudo no prompt principal |
| N2 | 1-3 agentes definidos, acionamento manual |
| N3 | 5+ agentes com authority matrix, delegação documentada |
| N4 | 10+ agentes, parallel exec, cross-squad collaboration |
| N5 | **Master-clone architecture, delegação dinâmica (Synapse router), parallel scripting** |

##### T4 — Hooks & Automation

| Nível | Evidência |
|-------|----------|
| N1 | Zero hooks |
| N2 | 1-2 hooks experimentais (SessionStart ou UserPromptSubmit) |
| N3 | Hooks rodando em 2+ eventos, advisory only |
| N4 | 5+ hooks em 3+ eventos, PostToolUse com telemetria |
| N5 | **Hooks determinísticos block-at-submit + PostToolUse coverage completa + health-check de hooks** |

##### T5 — Quality Gates

| Nível | Evidência |
|-------|----------|
| N1 | Sem QA. Dev faz tudo |
| N2 | Lint/typecheck manual |
| N3 | QA Gate com 7 checks, DoR/DoD checklists |
| N4 | QA Gate + QA Loop + CodeRabbit self-healing + Sprint/Wave Gate |
| N5 | **QA Gate + Loop + self-healing + E2E bloqueante + gate analytics (pass rate trend)** |

##### T6 — MCP & Tools

| Nível | Evidência |
|-------|----------|
| N1 | Só tools nativos, sem MCP |
| N2 | 1-2 MCPs instalados sem critério |
| N3 | MCP usage documentado, tool selection consciente |
| N4 | Skill-tree dinâmico documentado, plugins nativos priorizados |
| N5 | **MCP como high-level data gateways, skill-tree enforced em runtime, usage metrics** |

##### T7 — Workflow Patterns

| Nível | Evidência |
|-------|----------|
| N1 | Sem workflow. Ad-hoc |
| N2 | 1-2 workflows informais |
| N3 | SDC + QA Gate em produção |
| N4 | SDC + Framing + Spec Pipeline + Brownfield + Sprint/Kanban Exec |
| N5 | **Todos N4 + Routines/scheduled autonomous execution + event-triggered workflows** |

##### T8 — Session Continuity

| Nível | Evidência |
|-------|----------|
| N1 | Cada sessão começa do zero |
| N2 | "Prompt de retomada" manual no MEMORY.md |
| N3 | State files (checkpoint.yaml, SESSION-STATE.md) |
| N4 | Hot cache + precompact-digest + session-start audit |
| N5 | **Hot cache + session mining retroativo + token economy tracking + error pattern detection** |

##### T9 — Knowledge Management

| Nível | Evidência |
|-------|----------|
| N1 | Sem docs estruturados |
| N2 | PRD e stories existem mas soltos |
| N3 | Story-driven dev com traceability FR→Story |
| N4 | Traceability + memories + brownfield achados |
| N5 | **Knowledge graph auto-gerado + rastreabilidade achado→update + "did-it-work" tracking** |

##### T10 — Harness Engineering

| Nível | Evidência |
|-------|----------|
| N1 | AI roda sem guardrail |
| N2 | CLAUDE.md com instruções básicas |
| N3 | Agent authority + rules + veto conditions |
| N4 | Synapse engine + Spec Pipeline + QA Gate (Planner+Generator) |
| N5 | **Harness completo com Evaluator incremental verificável (Planner→Generator→Evaluator fechado)** |

##### T11 — Evaluation Systems (NOVO)

| Nível | Evidência |
|-------|----------|
| N1 | Sem avaliação. "Funcionou = tá bom" |
| N2 | QA Gate como avaliação manual |
| N3 | QA Gate + QA Loop com verdicts documentados |
| N4 | Evals versionados (eval.yaml), binary assertions por task |
| N5 | **Evals versionados + autoresearch overnight + pass rate como KPI + skill-creator evals + feedback loop retro** |

---

#### AIOS Score Atual (evidência observada)

```
T1  Context Engineering    ████████░░  4/5
T2  Memory Systems         ████████░░  4/5
T3  Agent Orchestration    ████████░░  4/5
T4  Hooks & Automation     ████████░░  4/5  ← 10 hooks, 4 eventos
T5  Quality Gates          ████████░░  4/5
T6  MCP & Tools            ████████░░  4/5
T7  Workflow Patterns      ████████░░  4/5  ← 18 workflows
T8  Session Continuity     ████████░░  4/5  ← hot-cache + precompact
T9  Knowledge Management   ████████░░  4/5
T10 Harness Engineering    ████████░░  4/5  ← Synapse engine
T11 Evaluation Systems     ████░░░░░░  2/5  ← MAIOR GAP

Média: 3.8 / 5.0
```

---

## PARTE 2 — 🔄 Kai: Metodologia Kanban-Lite Explicada

### O que é Kanban-Lite no AIOS

Kanban-Lite é **alternativa ao Scrum** quando projeto tem:
- Escopo claro pós-framing (não precisa de sprint planning iterativo)
- Fluxo contínuo por waves de dependência natural
- Time de 1 pessoa (Rodrigo + AI agents)
- Prazo fixo com entregas incrementais

### Sprint vs Kanban-Lite — Diferenças Estruturais

| Dimensão | Sprint (Scrum) | Kanban-Lite |
|----------|---------------|-------------|
| **Unidade de tempo** | Sprint (1-2 semanas) | Wave (escopo, não tempo) |
| **Planejamento** | Sprint Planning (início de cada sprint) | Wave Partitioning (uma vez, no início) |
| **Gate de entrada** | Sprint Planning Gate (PO aprova backlog) | Framing Gate (PO aprova projeto inteiro) |
| **Cerimônias recorrentes** | Daily, Review, Retro, Refinement | Event-driven (sem cadência fixa) |
| **Métricas** | Velocity, Burndown | Cycle time, Throughput, Flow efficiency |
| **Review** | Sprint Review HTML por sprint | Wave/Project Review HTML (final ou por wave) |
| **Context management** | Sprint boundary = context natural | Hard Stop entre waves (context > 60%) |
| **Status machine** | Draft→Ready→InProgress→InReview→Done | Idêntica (mesma máquina) |
| **QA** | QA Gate + Loop + Sprint Gate | QA Gate + Loop + E2E Final |
| **Brownfield** | A cada 5 sprints (ritual) | Penúltima story (obrigatória) |
| **Quem decide escopo** | PO a cada sprint | PO no Framing (uma vez) |

### Cerimônias no Kanban-Lite

```
KANBAN-LITE NÃO TEM:
  ✗ Sprint Planning (escopo definido no Framing)
  ✗ Daily Standup (time de 1 pessoa)
  ✗ Sprint Review recorrente (review é por wave ou final)
  ✗ Retrospectiva formal ← resolvido com WAVE PULSE

KANBAN-LITE TEM:
  ✓ DoR Gate por story (@agile-coach valida)
  ✓ QA Gate por story (@qa valida)
  ✓ Hard Stop entre waves (context management)
  ✓ Wave Pulse no Hard Stop (micro-retro automática ~30s) ← NOVO
  ✓ Brownfield Assessment (penúltima story)
  ✓ E2E Final (última story)
  ✓ Review HTML final (PO aprova)
```

### Gap original: Sem Retro = Sem Aprendizado

No Sprint, retro é sagrada — cadência força reflexão. No Kanban-Lite original não existia momento pra parar e aprender. **Wave Pulse resolve isso** sem criar cerimônia: 3 perguntas automáticas + 1 ação absorvida imediatamente no Hard Stop que já existe.

---

## PARTE 3 — Sugestões dos Agentes: Kanban-Lite com mesmo patamar do Sprint

### 📊 @analyst — Análise de Impacto

**Diagnóstico:** Kanban-Lite tem os mesmos gates operacionais que Sprint (DoR, QA Gate, E2E), mas falta o **loop de aprendizado.** A velocidade do fluxo contínuo esconde problemas que no Sprint seriam pegos na retro.

**Dados que sustentam:**
- AIOS tem 10 hooks coletando telemetria (token tracker, IDS Guardian, PostToolUse)
- QA Gate gera verdicts documentados por story
- Checkpoint.yaml rastreia progresso por wave
- Brownfield Assessment roda (mas só no final)

**Gap quantificável:** No Sprint, retro acontece a cada 1-2 semanas. No Kanban-Lite de 5 waves, pode levar semanas sem nenhuma reflexão estruturada.

**Recomendação:** Criar **Wave Pulse** — micro-retro automática (~30s) no Hard Stop entre waves. 3 perguntas com dados automáticos, 1 ação imediata.

---

### ⚙️ @aios-master — Governance e Framework

**Posição:** O AIOS já tem todas as peças pra Kanban-Lite atingir N5. O gap não é de infraestrutura — é de **wiring entre waves e learning loop.**

**O que existe e pode ser reutilizado:**

| Peça existente | Onde | Como reusar no Kanban-Lite |
|----------------|------|---------------------------|
| Checkpoint.yaml | `docs/kanban-checkpoint.yaml` | ADAPT → adicionar seção `wave_pulse` |
| Hot cache | `hot-cache.js` | Já funciona — persistência entre waves |
| Token tracker | `clickup-token-tracker.js` | Dados por wave (filtrar por checkpoint) |
| QA verdicts | Story files (Story Log) | Agregar pass/fail por wave |
| IDS Guardian | `ids-guardian.js` | Já roda — blocked/allowed por wave |
| Brownfield | Penúltima story | Mantém como está — não duplicar |

**Decisão de framework:** Wave Pulse é ADAPT sobre checkpoint existente + Hard Stop existente. NÃO é cerimônia nova — são 3 campos YAML no passo que já existe.

---

### 🔒 @pedro-valerio — Filtro Anti-Colcha-de-Retalhos

**Avaliação:**

Risco 1: "Vamos criar cerimônia nova pro Kanban-Lite"
→ **VETO.** Kanban-Lite sem cerimônia recorrente é feature, não bug. Adicionar retro fixa desfigura o modelo. Solução: **event-driven**, não calendar-driven.

Risco 2: "Vamos copiar o template de retro do Sprint pro Kanban"
→ **PARCIAL.** Template de retro é REUSE, mas precisa adaptar: Sprint retro tem velocity/burndown, Kanban-Lite tem cycle time/throughput. Campos diferentes.

Risco 3: "Vamos rodar evals separados dos gates que já existem"
→ **VETO.** Evals DEVEM ser agregação dos gates existentes (QA verdict + hook telemetry + build smoke), não sistema paralelo.

**Veredicto:**

| Item | Filtro | Decisão |
|------|--------|---------|
| Wave Pulse no Hard Stop | **ADAPT** checkpoint.yaml (3 campos YAML) | ✅ GO |
| Dados automáticos no Pulse | **REUSE** QA verdicts + token tracker já existem | ✅ GO |
| 1 ação tipada por wave | **ADAPT** inline no checkpoint, sem template novo | ✅ GO |
| Absorção check no DoR | **ADAPT** 1 checkbox warning no DoR existente | ✅ GO |
| Mini-brownfield entre waves | **VETO** — brownfield já existe como penúltima story. Não duplicar | ❌ REJEITADO |
| Routines/cron no Kanban-Lite | **CREATE** — não existe, mas é infra pra ambos (Sprint e Kanban) | ✅ GO (infra compartilhada) |

**Regra PV aplicada:** "Nada volta num fluxo. Hard Stop entre waves JÁ EXISTE. Absorver retro DENTRO do Hard Stop — não criar passo novo."

---

### 🔄 Kai — Wave Pulse (micro-retro automática, sem cerimônia)

**Premissa do Rodrigo:** Não temos tempo pra retro formal entre waves. Precisa ser simples, automático, e cumprir os objetivos sem criar cerimônia.

**Solução: Wave Pulse** — NÃO é retro. É pulso de 3 perguntas com respostas automáticas dos dados + 1 ação absorvida na hora. Embutido no Hard Stop que já existe.

#### Como funciona (dentro do Passo 3 existente)

```
Wave N stories Done
    ↓
Passo 3 — Hard Stop entre Waves (JÁ EXISTE)
    ↓
3.1 Checkpoint.yaml atualizado ← já existe
    ↓
3.2 WAVE PULSE (NOVO — automático, ~30 segundos)
    │
    │  Q1: O QUE QUEBROU?
    │  → QA verdicts FAIL desta wave (automático dos Story Logs)
    │
    │  Q2: O QUE CUSTOU CARO?
    │  → Story com maior token cost ou cycle time (automático do tracker)
    │
    │  Q3: 1 AÇÃO IMEDIATA
    │  → Tipo (MEMORY|HOOK|RULE|SKILL|DOD|DOR) + owner + absorvida AGORA
    │
    ↓
3.3 Registra wave_pulse no checkpoint.yaml
    ↓
3.4 Publish status ← já existe
    ↓
3.5 Context assessment → HARD STOP ou SOFT CONTINUE ← já existe
```

#### Exemplo real no checkpoint.yaml

```yaml
wave_2:
  name: "Cadastros"
  status: done
  stories: [2.1, 2.2, 2.3]
  wave_pulse:
    broke: "2.3 — QA FAIL (build smoke), fix em 2ª iteração"
    expensive: "2.1 — 18k tokens (média wave: 8k) — AC ambíguo causou retrabalho"
    action:
      type: DOD
      what: "Adicionar 'build por app' no DoD check #8"
      absorbed: true   # já aplicou antes de iniciar wave 3
```

#### Wave Pulse vs Retro Sprint

| Retro Sprint (formal) | Wave Pulse (Kanban-Lite) |
|----------------------|--------------------------|
| 1,5h cerimônia | ~30s automático |
| 5 steps, KIA completo, revisão anterior | 3 perguntas, 1 ação |
| Action items esperam Planning N+1 | Ação absorvida NA HORA |
| Humano lembra o que deu errado | Dados dizem o que deu errado |
| Revisão retro anterior obrigatória | Pulse anterior visível no checkpoint.yaml |
| Template formal (retro-action-items-tmpl.md) | 3 campos YAML no checkpoint |

#### Objetivos da retro cumpridos pelo Wave Pulse

| Objetivo | Cumprido? | Como |
|----------|:---------:|------|
| Identificar o que falhou | ✅ | Q1 — QA verdicts FAIL automáticos |
| Identificar desperdício | ✅ | Q2 — Token cost + cycle time automáticos |
| Gerar action item com owner | ✅ | Q3 — 1 ação tipada obrigatória |
| Absorver aprendizado | ✅ | `absorbed: true` antes da wave seguinte |
| Não repetir erros | ✅ | DoR Gate da wave N+1 checa pulse anterior |
| Artefato documentado | ✅ | `wave_pulse` no checkpoint.yaml |
| Não consumir tempo | ✅ | Automático, sem cerimônia |

#### DoR Gate — check de absorção (Passo 1b)

Adicionar 1 checkbox ao DoR existente:
```
- [ ] Wave Pulse anterior: ação absorvida (se primeira wave → skip)
```
Warning, não veto — se não absorveu, sinaliza mas não bloqueia.

---

## PARTE 4 — Mapeamento: Sprint Melhorias → Kanban-Lite Equivalente

| Melhoria Sprint (melhoria-metodo-sprint.md) | Equivalente Kanban-Lite | Como |
|---------------------------------------------|------------------------|------|
| T11 → Retro → Absorção | T11 → Wave Pulse → Absorção imediata | Mesmo loop, gatilho é Hard Stop (não calendário) |
| Eval Dashboard na Retro | Dados automáticos no Wave Pulse | Mesmos dados, sem dashboard separado — 3 perguntas |
| Action Items tipados | Action Items tipados | Idêntico |
| Planning verifica absorção | DoR Gate verifica absorção | ADAPT — DoR já existe, adicionar 1 checkbox (warning) |
| Pass rate por sprint | Pass rate por wave | Agregar por wave em vez de sprint |
| Routines (daily-brief, cleanup) | Routines (idêntico) | Infra compartilhada — não depende de Sprint ou Kanban |
| IDS Guardian block | IDS Guardian block | Idêntico — hook roda independente de metodologia |
| Token economy dashboard | Token economy dashboard | Idêntico — agregar por wave |
| Session mining | Session mining | Idêntico — .jsonl é o mesmo |
| Skill-tree no Synapse | Skill-tree no Synapse | Idêntico — runtime hook |
| Knowledge graph | Knowledge graph | Idêntico |
| PRP em stories | PRP em stories | Idêntico — story template é o mesmo |

**Conclusão:** 11 de 12 melhorias são **IDÊNTICAS** entre Sprint e Kanban-Lite. A ÚNICA diferença é o **gatilho**:
- Sprint: retro no calendário (cadência fixa)
- Kanban-Lite: retro no Hard Stop (event-driven)

---

## PARTE 5 — Implementação Kanban-Lite

### Wave 1 — Wave Pulse no Hard Stop (ADAPT)

**Artefatos a modificar:**

1. **`kanban-exec.md`** — Adicionar step 3.2 (Wave Pulse) no Passo 3 existente
2. **`checkpoint.yaml` schema** — Adicionar seção `wave_pulse` por wave (3 campos: broke, expensive, action)
3. **DoR Gate (Passo 1b)** — Adicionar 1 checkbox de absorção (warning, não veto)

**NÃO precisa modificar:**
- ~~`retro-action-items-tmpl.md`~~ — Wave Pulse não usa template de retro
- ~~`agile-coach-retro.md`~~ — Task de retro é para Sprint, Wave Pulse é inline no kanban-exec

**Esforço:** ~0.5 sprint (3 edits em arquivos existentes)

### Wave 2 — Evals Versionados (CREATE)

Mesmo que Sprint Wave 2 — eval schema por task. Independente de metodologia.

### Wave 3 — Routines + Autoresearch (CREATE)

Mesmo que Sprint Wave 3 — infraestrutura compartilhada.

---

## PARTE 6 — Veto Conditions Novos (Kanban-Lite)

| Trigger | Gate | Ação |
|---------|------|------|
| Wave termina sem Wave Pulse | Passo 3 | VETO — Hard Stop não completa sem pulse |
| Wave Pulse sem ação quando houve QA FAIL | Passo 3 | VETO — se quebrou, tem que ter ação |
| Wave Pulse sem ação quando tudo PASS | Passo 3 | OK — pulse vazio é válido se nada quebrou |
| Ação não absorvida na wave seguinte | DoR Gate | WARNING (não veto) — sinaliza mas não bloqueia |

---

## PARTE 7 — Comparativo Final

```
                    SPRINT                          KANBAN-LITE
                    ──────                          ───────────

Cadência:          Fixa (1-2 semanas)              Event-driven (waves)
Gate entrada:      Sprint Planning                  Framing Gate
Unidade:           Sprint                           Wave
Learning:          Retro formal (1,5h)                Wave Pulse (~30s automático)
Absorção:          Planning N+1 (delay)             Imediata (antes da wave N+1)
Métricas:          Velocity + Burndown              Cycle time + Throughput
Review:            HTML por sprint                  HTML por wave ou final
Brownfield:        A cada 5 sprints                 Penúltima story
E2E:               Sprint Gate (bloqueante)         E2E Final (bloqueante)
T11 Evals:         Alimentam retro do sprint        Alimentam Wave Pulse
Learning loop:     Sprint → Retro → Planning        Wave → Wave Pulse → DoR Gate

IDÊNTICOS (independente de metodologia):
  ✓ Story status machine (Draft→Ready→InProgress→InReview→Done)
  ✓ DoR/DoD checklists
  ✓ QA Gate + QA Loop
  ✓ Hooks (todos 10)
  ✓ Memory system
  ✓ IDS Guardian
  ✓ CodeRabbit self-healing
  ✓ Agent authority matrix
  ✓ Token tracking
  ✓ Eval framework (quando implementado)
```

---

## Validações Finais

- 🧠 **Claude Code Scout:** Todas 12 melhorias do gap N3.8→N5 aplicam em Kanban-Lite. T11 é o mesmo gap — independe de metodologia.
- 🔄 **Kai:** Wave Pulse no Hard Stop — 3 perguntas, ~30s, sem cerimônia. Absorção imediata é VANTAGEM sobre Sprint (que espera Planning N+1).
- 📊 **@analyst:** Dados já são coletados (hooks, QA verdicts, token tracker). Gap é agregação + visualização, não coleta.
- ⚙️ **@aios-master:** 7 de 12 peças são REUSE, 4 são ADAPT, 1 é CREATE (eval framework). Framework suporta.
- 🔒 **@pedro-valerio:** Wave Pulse dentro do Hard Stop = absorção limpa, não cerimônia nova. Mini-brownfield entre waves = VETO (duplicação). GO para o resto.

---

## Próximos Passos

1. [ ] Adicionar step 3.2 (Wave Pulse) no Passo 3 do `kanban-exec.md`
2. [ ] Definir schema `wave_pulse` no checkpoint.yaml (3 campos: broke, expensive, action)
3. [ ] Adicionar `wave_retro` section no schema do `checkpoint.yaml`
4. [ ] Adicionar check de absorção no DoR Gate (Passo 1b)
5. [ ] Implementar agregação de eval data por wave (script)
6. [ ] Wave 2-3 do T11 (evals + autoresearch) — compartilhado com Sprint
