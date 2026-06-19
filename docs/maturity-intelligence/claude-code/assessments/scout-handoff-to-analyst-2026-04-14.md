---
de: Claude Code Scout (🧠)
para: /AIOS:agents:analyst (Atlas)
data: 2026-04-14
tipo: handoff formal — exploração profunda
status: aguardando análise de impacto negativo + workflow
fonte: Top 10 Claude Code + Comunidade (apr/2026)
---

# Handoff: 4 Recomendações Scout — Evidências e Pedido de Análise

Atlas, segue exploração profunda das 4 recomendações priorizadas. Cada uma com evidência de código (ou ausência dela). Preciso da sua avaliação de **impacto negativo** e **impacto em workflow** — mesmo formato que você fez para a absorção Chase AI.

---

## REC-1 — PreCompact Hook Bloqueante (v2.1.105)

**Capacidade nativa:** PreCompact agora aceita `exit code 2` ou `{"decision":"block"}` para bloquear compactação quando estado crítico não foi persistido.

**Estado AIOS:**
- Stub: [.claude/hooks/precompact-session-digest.js](.claude/hooks/precompact-session-digest.js) — delega ao runner unificado
- Runner real: [.aios-core/hooks/unified/runners/precompact-runner.js](.aios-core/hooks/unified/runners/precompact-runner.js)
- **Evidência da gap:** runner retorna apenas `{ ok: true, path }` ou `{ ok: false, error }`. **Nunca** emite `{decision:'block'}` nem `process.exit(2)`. Compactação prossegue mesmo com story InProgress sem `File List` salvo, ou bug aberto não logado.

**Risco concreto:** sessões longas (Beer Game, Elliot Nexum) compactam contexto perdendo estado de stories sem aviso. Já aconteceu na Sessão 12 do Beer Game (recuperado via `SESSION-STATE.md` manual).

**Remediação proposta:** adicionar `validateCriticalState()` no runner — se story InProgress sem File List OU bug HIGH/CRITICAL aberto sem entry no log → retornar `{decision:'block', reason:'...'}`.

---

## REC-2 — `monitors` Manifest Key (v2.1.105)

**Capacidade nativa:** plugins podem declarar workers em background via top-level `monitors` no manifest.

**Estado AIOS:** zero ocorrências de `monitors:` em manifests JSON do projeto. Toda telemetria/sync hoje é síncrona dentro de hooks ou tasks.

**Oportunidade concreta:**
- IDS Registry sync (hoje rodado manualmente via `*sync-registry-intel`)
- QA Sprint Gate watcher (hoje requer `*sprint-gate` explícito)
- Telemetria de heurísticas Scout (CC001-CC007)

**Risco se ignorar:** continuamos pagando custo de operação manual + drift de registry entre stories.

---

## REC-3 — Subagent Worktree Paralelismo (v2.1.101)

**Capacidade nativa:** Agent tool aceita `isolation:"worktree"` — cria worktree temporária, isolada, auto-limpa se sem mudanças.

**Estado AIOS:**
- ✅ Existe [.aios-core/development/workflows/auto-worktree.yaml](.aios-core/development/workflows/auto-worktree.yaml) — workflow próprio para worktree por story
- ✅ [epic-orchestration.yaml](.aios-core/development/workflows/epic-orchestration.yaml) menciona `isolation worktree`
- ❌ **Gap:** infra própria roda **antes** do dispatch do subagent. Não usa o parâmetro nativo `isolation:"worktree"` da Agent tool — perde auto-cleanup e paralelismo gratuito que o Claude Code já oferece.

**Remediação:** migrar `auto-worktree.yaml` para wrapper que injeta `isolation:"worktree"` no Agent call em vez de gerenciar worktree manualmente.

**Ganho:** reduz código de orquestração + habilita N stories paralelas sem conflito git.

---

## REC-4 — Skills Format (cap 1.536 chars)

**Capacidade nativa:** Claude Code suporta formato `skills/` com frontmatter + descrição até 1.536 chars (era 250).

**Estado AIOS:**
- Apenas **2 arquivos** no formato skills em todo o repo: `squads/squad-creator/skills/squad.md` e `squads/squad-creator-pro/skills/squad.md`
- **Gap maior do que esperava:** AIOS não adotou formato `skills/` — toda capability vive em `agents/*.md` ou `tasks/*.md`. Squads como `/dsc`, `/de`, `/maturity` não têm skills declaradas.

**Risco:** perdemos discoverability nativa do Claude Code (skill autocomplete, auto-invocation por contexto). User precisa saber comandos de cor.

**Remediação faseada:**
1. Audit: inventariar capabilities por squad
2. Migrar Top 5 squads ativos (digital-supply-chain, maturity-assessment, content-distillery, design, brand) para formato skills
3. Manter agents/tasks como execução; skills viram entrypoint declarativo

---

## Pedido a Atlas

Para cada uma das 4 recomendações, preciso de:

1. **Impacto positivo** — ganho concreto (tempo economizado, bugs evitados, capability nova). Quem se beneficia? Métrica de sucesso?
2. **Impacto negativo** — o que pode quebrar? Quem é afetado? Reversibilidade?
3. **Impacto em workflow** — qual squad/cerimônia muda? DoR/DoD precisa update? Existe risco de violar Dual Veto (PV + Kai)?
4. **Ordem de absorção sugerida** — qual primeiro, considerando dependências e risco
5. **Stories sugeridas** (id provisório, agent owner, estimate em pontos)

**Formato esperado:** mesmo que você usou para Chase AI absorption — tabela de risco + parecer textual + recomendação final.

**Heurísticas a respeitar:** CC001 (Evidence > Hype), CC002 (Absorb First), Dual Veto Inline.

— Scout 🧠
