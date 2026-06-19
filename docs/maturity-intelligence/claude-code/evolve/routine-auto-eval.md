# Routine: Auto-Eval Semanal

## O que faz

Executa `scripts/auto-eval.js` toda segunda-feira as 9h (UTC).
O script roda 6 health checks:

1. **Benchmark** — performance dos agents vs baseline
2. **Agentlint** — conformidade de agents com regras AIOS
3. **Hook Coverage** — hooks configurados vs esperados
4. **QA Health** — estado dos QA gates e loop
5. **PRP Health** — integridade do pipeline de prompts
6. **RAG Health** — qualidade do contexto e retrieval

Resultado salvo em `.claude/auto-eval-report.md`. Se qualquer check retorna != HEALTHY, notifica com resumo.

## Setup — Instrucoes para o Usuario

> **IMPORTANTE:** `/schedule` e cloud-based (roda na infra Anthropic). CronCreate via API e session-scoped (morre ao fechar terminal). Para persistencia real, use `/schedule` conforme abaixo.

### Passo 1: Validar pre-requisitos

```bash
node scripts/schedule-auto-eval-setup.js
```

O helper valida que `auto-eval.js` existe, faz dry-run, e mostra comando exato para copiar.

### Passo 2: Criar routine no Claude Code

Abrir Claude Code CLI e executar:

```
/schedule create "auto-eval-weekly" --cron "0 9 * * 1" --prompt "Run node scripts/auto-eval.js in the repo root. After execution, read .claude/auto-eval-report.md. If any check shows status != HEALTHY (WARNING, ERROR, or DEGRADED), create a push notification with summary of which checks failed and their details. If all HEALTHY, notify with 'Auto-eval: all checks HEALTHY'."
```

### Passo 3: Confirmar ativacao

```
/schedule list
```

Deve mostrar `auto-eval-weekly` com cron `0 9 * * 1` e status ativo.

## Prompt Usado

```
Run node scripts/auto-eval.js in the repo root. After execution, read .claude/auto-eval-report.md.
If any check shows status != HEALTHY (WARNING, ERROR, or DEGRADED), create a push notification
with summary of which checks failed and their details.
If all HEALTHY, notify with 'Auto-eval: all checks HEALTHY'.
```

## Cron Schedule

| Campo | Valor |
|-------|-------|
| Nome | `auto-eval-weekly` |
| Cron | `0 9 * * 1` (segunda 9h UTC) |
| Frequencia | 1x por semana |
| Modelo | Default (agent session) |

## Kill Switch

Listar routines ativas:

```
/schedule list
```

Deletar a routine:

```
/schedule delete {id}
```

> Substitua `{id}` pelo ID mostrado em `/schedule list`. Pode ser nome ou UUID dependendo da versao.

Para desativar temporariamente sem deletar, use o kill switch local:

```bash
export AIOS_HOOKS_KILL=true
```

Isso faz o `auto-eval.js` sair imediatamente se executado localmente.

## Custo Estimado

| Item | Valor |
|------|-------|
| Custo por execucao | ~$0.05 |
| Frequencia | 1x/semana (52x/ano) |
| Total semanal | ~$0.05 |
| Total mensal | ~$0.20 |
| Total anual | ~$2.60 |

> Custo real depende do modelo usado na sessao. Estimativa conservadora baseada em 1 agent session curta (~30s).

## Monitoramento

Verificar resultado mais recente:

```bash
cat .claude/auto-eval-report.md
```

O report inclui:
- Data da execucao
- Status geral (HEALTHY ou WARNING)
- Tabela com cada check e detalhe
- Recomendacoes se degradacao detectada

### Historico

Cada execucao sobrescreve o report anterior. Para manter historico, configure git commit automatico ou copie o report antes da proxima execucao.

## Limitacoes

- Executa na infra Anthropic (remoto), nao no host local
- Acesso apenas ao repositorio git (sem filesystem local alem do repo)
- Frequencia minima: 1 execucao por hora
- Sem input interativo (nao pode usar `elicit` ou prompts)
- MCP servers locais nao disponiveis no contexto remoto
- Se o script depende de `.env` local ou secrets fora do repo, vai falhar
- CronCreate (API) e session-scoped — morre ao fechar terminal. `/schedule` e a solucao persistente real.

## Integracao com AIOS

Esta routine complementa o ciclo Evolve:
- Detecta degradacao entre sprints sem intervencao manual
- Alimenta decisoes do Brownfield Sprint (a cada 4 sprints)
- Notificacoes permitem acao corretiva antes do proximo planning

---
*Atualizado 2026-04-20 — EVL6-2 /schedule deployed*
