# Chase AI Levels — AIOS Agent Mapping

Mapping AIOS agents to Chase's 6 AI autonomy levels.

## Levels

| Level | Name | Description | Decision Authority |
|-------|------|-------------|-------------------|
| L1 | Tool | Executes single command | None — human drives |
| L2 | Assistant | Completes defined task | Within task scope |
| L3 | Agent | Plans and executes multi-step | Within story scope |
| L4 | Orchestrator | Coordinates multiple agents | Within sprint/wave scope |
| L5 | Autonomous | Self-directed with guardrails | Within project scope |
| L6 | Self-Evolving | Improves own capabilities | Within framework scope |

## AIOS Agent Mapping

| Agent | Current Level | Target Level | Gap |
|-------|--------------|-------------|-----|
| @dev (Dex) | L3 Agent | L3 Agent | None — executes stories autonomously |
| @qa (Quinn) | L3 Agent | L3 Agent | None — runs QA gate independently |
| @pm (Morgan) | L3-L4 | L4 Orchestrator | Partial — needs better wave coordination |
| @sm (River) | L2-L3 | L3 Agent | Story creation still needs PO validation |
| @po (Pax) | L2 Assistant | L3 Agent | Validation is reactive, not proactive |
| @architect (Aria) | L3 Agent | L3 Agent | None — designs autonomously |
| @agile-coach (Kai) | L3 Agent | L4 Orchestrator | Ceremony facilitation needs less human input |
| @devops (Gage) | L2-L3 | L3 Agent | Push/deploy still needs explicit approval |
| @analyst (Atlas) | L2-L3 | L3 Agent | Research mostly autonomous but synthesis needs human |
| @aios-master | L4 Orchestrator | L5 Autonomous | Framework governance partially autonomous |
| Bob (PM orchestrator) | L4 Orchestrator | L5 Autonomous | Session management improving (12.5) |

## Gap Actions

| Gap | Action | Linked To |
|-----|--------|-----------|
| @pm wave coordination | Skills system + checkpoint auto-resume | EVL-E4 |
| @po proactive validation | Closed-loop governance auto-verify | EVL-E3 |
| @agile-coach ceremony auto | Typed action items + auto-retro generation | Wave A (done) |
| @devops approval | Future: CI/CD pipeline auto-push with guards | Roadmap Phase 2 |
| @aios-master autonomy | Synapse engine + session mining | EVL-E1, EVL-D2 |

## Maturity Ladder Alignment

| Chase Level | Maturity Score | AIOS Current |
|-------------|---------------|-------------|
| L1 Tool | 1.0-2.0 | — |
| L2 Assistant | 2.0-3.0 | @po, @devops |
| L3 Agent | 3.0-4.0 | Most agents |
| L4 Orchestrator | 4.0-4.5 | @pm, @aios-master |
| L5 Autonomous | 4.5-5.0 | Target for @aios-master |
| L6 Self-Evolving | 5.0+ | Future (RAG + closed-loop) |
