# Pattern Recognition Protocol (PRP) — Complete Workflow

> Documenta fluxo completo de captura, revisao e promocao de patterns no AIOS.

## Visao Geral

```
Pattern Extractor      Human Review       Promote Script       PRP Validate
(auto-discovery)   →   (approve/reject) → (migrate to PRP)  →  (integrity check)
      ↓                      ↓                   ↓                    ↓
.claude/pattern-      .claude/pattern-     .claude/prp/         prp-drift.log
candidates/*.yaml     candidates/*.yaml    index.yaml +         (zero drift)
                      (delete rejected)    patterns/*.md
```

## Fase 1: Extracao Automatica

**Script:** `scripts/pattern-extractor.js` (se existir) ou processo manual.

Padroes sao identificados a partir de:
- Stories completadas com sucesso
- Hooks e scripts reutilizaveis
- Workflows repetidos entre epics
- Templates que provaram valor

**Output:** Arquivo `.claude/pattern-candidates/{id}.yaml` com formato:

```yaml
# Pattern Candidate
name: nome-do-pattern
description: Descricao concisa do que o pattern resolve
category: hooks | workflows | rules | stories | agents | general
source_story: EVL6-X ou story de origem
suggested_tags: [tag1, tag2, tag3]
evidence: Evidencia de que funciona (stories, metrics, etc)
```

## Fase 2: Revisao Humana

O humano revisa candidatos em `.claude/pattern-candidates/`:

1. **Listar candidatos:** `ls .claude/pattern-candidates/`
2. **Revisar cada um:** Ler YAML, avaliar relevancia e qualidade
3. **Decisao:**
   - **Aprovado** — manter arquivo, prosseguir para promocao
   - **Rejeitado** — deletar arquivo manualmente
   - **Editar** — ajustar campos antes de promover

Criterios de aprovacao:
- Pattern foi usado com sucesso em >= 2 contextos
- Descricao clara e acionavel
- Tags relevantes para busca via rag-lite
- Nao duplica pattern existente no PRP

## Fase 3: Promocao para PRP

**Script:** `node scripts/promote-pattern.js {candidate-id}`

O script executa:

1. Le `.claude/pattern-candidates/{candidate-id}.yaml`
2. Converte para formato PRP entry
3. Cria `patterns/{candidate-id}.md` com evidencia e descricao
4. Appenda entry em `.claude/prp/index.yaml`
5. Deleta arquivo candidato
6. Loga em `.claude/prp-drift.log`
7. Roda `prp-session-validate.js` para verificar integridade

**Formato PRP entry (em index.yaml):**

```yaml
- id: {candidate-id}
  name: {name}
  category: {category}
  path: patterns/{candidate-id}.md
  description: "{description}"
  tags: [{tags}]
  source: {source_story}
  created_at: "YYYY-MM-DD"
```

## Fase 4: Validacao

**Script:** `node scripts/prp-session-validate.js`

Verifica:
- Todas as entries no index.yaml tem path valido (arquivo existe)
- Loga drift (paths ausentes) em `.claude/prp-drift.log`
- Atualiza `.claude/auto-eval-report.md` se tudo OK

Roda automaticamente no SessionStart via hook.

## Fase 5: Busca via rag-lite

**Script:** `node scripts/rag-lite.js "query"`

Busca patterns em ambos:
- `.claude/prp/index.yaml` (patterns oficiais)
- `.claude/pattern-candidates/` (candidatos pendentes)
- `patterns/*.md` (documentacao detalhada)

## Diagrama de Lifecycle

```
[Descoberta]
     ↓
[Candidato YAML]  ←── extractor ou manual
     ↓
[Revisao Humana]  ←── aprovado? rejeitado? editar?
     ↓ (aprovado)
[promote-pattern.js]
     ↓
[PRP index.yaml + patterns/*.md]
     ↓
[prp-session-validate.js]  ←── hook SessionStart
     ↓
[rag-lite.js busca]  ←── disponivel para consulta
```

## Comandos Rapidos

```bash
# Listar candidatos pendentes
ls .claude/pattern-candidates/

# Promover candidato aprovado
node scripts/promote-pattern.js PRP-012

# Validar PRP manualmente
node scripts/prp-session-validate.js

# Buscar patterns
node scripts/rag-lite.js "hook template"
```

## Localizacao dos Arquivos

| Arquivo | Proposito |
|---------|-----------|
| `.claude/pattern-candidates/*.yaml` | Candidatos pendentes de revisao |
| `.claude/prp/index.yaml` | Indice oficial de patterns |
| `patterns/*.md` | Documentacao detalhada por pattern |
| `.claude/prp-drift.log` | Log de drift e promocoes |
| `scripts/promote-pattern.js` | Script de promocao |
| `scripts/prp-session-validate.js` | Validacao de integridade |
| `scripts/rag-lite.js` | Busca semantica em patterns |
