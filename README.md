# Synkra AIOS

AI-Orchestrated System for Full Stack Development.

Meta-framework que orquestra agentes de IA para lidar com workflows complexos de desenvolvimento — desde framing e PRDs até sprints, QA gates e deploy.

## Quick Start

```bash
# 1. Clone
git clone https://github.com/csrodrigos-create/synkra-aios.git
cd synkra-aios

# 2. Instale dependencias
npm install
cd .aios-core && npm install && cd ..

# 3. Configure environment
cp .env.example .env
# Edite .env com suas keys (fal.ai, etc.)

# 4. Abra no Claude Code
claude
# ou VS Code com extensao Claude Code
```

## Estrutura

```
.aios-core/           # Core do framework
  development/        #   Agents, tasks, workflows, templates
  core/               #   Orchestration, config, scripts
  product/            #   Checklists, templates de produto
  infrastructure/     #   DevOps configs
  hooks/              #   Hook definitions
  schemas/            #   Validation schemas

.claude/
  commands/           # Skills invocaveis (/design:*, /brand:*, etc.)
  rules/              # Regras de operacao do framework
  skills/             # Skill index files
  hooks/              # Hooks de automacao
  settings.json       # Config Claude Code
  CLAUDE.md           # Instrucoes do projeto

squads/               # Squads operacionais
  brand/              #   13 agents — identidade de marca
  content-distillery/ #   10 agents — destilacao de conteudo
  copy/               #   12 agents — copywriting
  data-engineering/   #   Pipeline DE
  data-science/       #   DS agents
  design/             #   17 agents — design + Impeccable + fal.ai
  marketing/          #   Squad marketing completo
  maturity-assessment/#   Ladders + Scout + Magic Quadrant
  quant-math/         #   Quant/math agents
  squad-creator-pro/  #   Trio criador (Alan/Pedro/Thiago)
  conselho-estrategico-eos/ # Conselho EOS

scripts/              # Automacao (agentlint, budget, canary, etc.)
docs/                 # Feature Briefs, maturity assessments
knowledge/            # Maps of Content (MOCs)
site/                 # Magic Quadrant HTML, cheatsheets
```

## Agents Principais

| Agent | Comando | Papel |
|-------|---------|-------|
| @aios-master | `/AIOS:agents:aios-master` | Governanca do framework |
| @pm (Morgan) | `/AIOS:agents:pm` | Product Manager, PRDs, epics |
| @po (Pax) | `/AIOS:agents:po` | Product Owner, validacao |
| @sm (River) | `/AIOS:agents:sm` | Scrum Master, stories |
| @dev (Dex) | `/AIOS:agents:dev` | Implementacao |
| @qa (Quinn) | `/AIOS:agents:qa` | Quality assurance |
| @architect (Aria) | `/AIOS:agents:architect` | Arquitetura |
| @devops (Gage) | `/AIOS:agents:devops` | Git, CI/CD, deploy |

## Workflows

| Workflow | Quando usar |
|----------|-------------|
| `/framing` | Novo projeto — validacao completa (10 fases, 9 gates) |
| `/sprint-exec` | Sprint de desenvolvimento |
| `/sprint-close` | Fechar sprint (review + retro) |
| `/kanban-exec` | Fluxo continuo sem sprint |
| `/evolve-briefing` | Feature Brief para projeto existente |
| `/evolve-exec` | Executar Feature Brief aprovado |
| `/bug-fix` | Correcao rapida |

## Squads

Cada squad em `squads/` e auto-contido com:
- `agents/` — Definicoes de persona e expertise
- `tasks/` — Workflows executaveis
- `workflows/` — Pipelines multi-fase
- `data/` — Dados de referencia
- `templates/` — Templates de output
- `config.yaml` — Configuracao do squad

### Ativar squad

```
/design          # Design squad completo
/brand           # Brand identity
/content-distillery  # Destilacao de conteudo
/copy            # Copywriting
/marketing       # Marketing
/squad           # Squad Creator Pro
/maturity:maturity-chief  # Maturity Assessment
```

## Customizacao

### Adicionar novo squad

```
/squad:squad-chief *create-squad {nome}
```

### Adicionar novo agent a squad existente

```
/squad:squad-chief *add-agent {squad} {agent-name}
```

### Criar Feature Brief (modo EVOLVE)

```
/AIOS:evolve-briefing *create-brief {projeto}
```

## Requisitos

- Node.js 18+
- Claude Code CLI ou extensao VS Code
- GitHub CLI (`gh`) — para routines e PRs
- Python 3.10+ — para Graphify e OmniVoice (opcional)
- ffmpeg — para video pipeline (opcional)

## License

Privado. Acesso por convite.
