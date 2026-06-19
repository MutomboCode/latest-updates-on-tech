# Prompt Handler Pattern — AIOS Standard

> Handler type: `prompt` (vs `command` which runs shell scripts)
> A prompt handler uses heuristic/LLM reasoning to make decisions that regex cannot.

## When to Use

| Scenario | Handler Type |
|----------|-------------|
| Binary rule (git push blocked for @dev) | `command` (regex) |
| Nuanced decision ("is this commit safe?") | `prompt` (heuristic/LLM) |
| Pattern detection with context | `prompt` |
| Simple log/audit | `command` |

## Structure

```javascript
#!/usr/bin/env node
// Prompt Handler: {name}
// Event: {PreToolUse|PostToolUse|UserPromptSubmit|...}
// Mode: heuristic (MVP) | llm (upgrade path)

const TIMEOUT_MS = 3000; // Hard limit — fallback to ALLOW on timeout
const KILL_SWITCH = process.env.AIOS_HOOKS_KILL === 'true';

// 1. Kill switch check
if (KILL_SWITCH) process.exit(0);

// 2. Read stdin (event data)
let input = '';
process.stdin.on('data', chunk => input += chunk);
process.stdin.on('end', () => {
  const data = JSON.parse(input);
  
  // 3. Heuristic scoring (MVP — replace with LLM call in upgrade)
  const score = evaluateRisk(data);
  
  // 4. Decision
  if (score > THRESHOLD) {
    // Block or warn based on mode
    output({ decision: 'block', reason: `Risk score ${score} > threshold`, score });
  } else {
    output({ decision: 'allow', score });
  }
});

// 5. Timeout fallback — NEVER block on timeout
setTimeout(() => {
  output({ decision: 'allow', reason: 'timeout-fallback' });
  process.exit(0);
}, TIMEOUT_MS);
```

## Heuristic Scoring (MVP)

Instead of calling an LLM, use weighted keyword/pattern scoring:

```javascript
function evaluateRisk(data) {
  let score = 0;
  const input = JSON.stringify(data).toLowerCase();
  
  // Risk factors (configurable)
  const RISK_PATTERNS = [
    { pattern: /rm\s+-rf/, weight: 5, reason: 'destructive-delete' },
    { pattern: /drop\s+table/i, weight: 5, reason: 'drop-table' },
    { pattern: /--force/, weight: 3, reason: 'force-flag' },
    { pattern: /password|secret|token/i, weight: 2, reason: 'sensitive-data' },
    { pattern: /prod|production/i, weight: 2, reason: 'production-reference' },
  ];
  
  for (const { pattern, weight, reason } of RISK_PATTERNS) {
    if (pattern.test(input)) {
      score += weight;
      // Log matched reason for audit
    }
  }
  
  return score;
}
```

## Input/Output Contract

**Input (stdin JSON):**
```json
{
  "tool_name": "Bash",
  "tool_input": { "command": "..." },
  "context": { "agent": "@dev", "story": "EVL4-4" }
}
```

**Output (stdout JSON for block):**
```json
{
  "decision": "block",
  "reason": "Risk score 7 > threshold 5",
  "score": 7,
  "matched_patterns": ["destructive-delete", "production-reference"]
}
```

**Output (exit code for allow):**
- Exit 0 = allow (no stdout needed)
- Exit 1 + JSON stdout = block

## Timeout & Fallback

| Condition | Action |
|-----------|--------|
| Script completes < 3s | Normal decision |
| Script hits 3s timeout | ALLOW (fallback) |
| Script crashes | ALLOW (exit 0 in catch) |
| Kill switch active | ALLOW (immediate exit 0) |

**Rule:** A prompt handler NEVER blocks due to its own failure. Only blocks on positive risk detection.

## Upgrade Path: Heuristic → LLM

```javascript
// Future: replace evaluateRisk with LLM call
async function evaluateRiskLLM(data) {
  // ENV control
  const PROVIDER = process.env.AIOS_PROMPT_HANDLER_PROVIDER || 'heuristic';
  
  if (PROVIDER === 'heuristic') {
    return evaluateRiskHeuristic(data); // Current MVP
  }
  
  // LLM upgrade (requires API key + cost control)
  const response = await fetch(process.env.AIOS_LLM_ENDPOINT, {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${process.env.AIOS_LLM_KEY}` },
    body: JSON.stringify({
      model: 'claude-haiku-4-5',  // Cheapest for gate decisions
      max_tokens: 50,
      messages: [{ role: 'user', content: `Evaluate risk: ${JSON.stringify(data)}` }]
    }),
    signal: AbortSignal.timeout(2500) // Leave 500ms buffer
  });
  
  // Cost control: max $0.01 per call (haiku ~$0.001)
  return parseResponse(await response.json());
}
```

### Upgrade Checklist

- [ ] Set `AIOS_PROMPT_HANDLER_PROVIDER=llm`
- [ ] Set `AIOS_LLM_ENDPOINT` and `AIOS_LLM_KEY`
- [ ] Cost budget: define max $/day for prompt handlers
- [ ] Monitor: track cost in auto-eval report
- [ ] Fallback: if LLM fails, use heuristic (never block on LLM error)

## Integration with settings.json

```json
{
  "PreToolUse": [
    {
      "matcher": "Bash|PowerShell",
      "hooks": [{ "type": "command", "command": "node scripts/prompt-handler-example.js" }]
    }
  ]
}
```

Note: Even prompt handlers use `type: "command"` in settings.json — the "prompt" distinction is architectural (how the script decides), not a Claude Code hook type.

## PRP Entry

```yaml
- id: PRP-011
  name: prompt-handler-pattern
  category: hooks
  path: docs/maturity-intelligence/claude-code/evolve/prompt-handler-pattern.md
  description: "Prompt handler: heuristic scoring for nuanced decisions, timeout fallback, LLM upgrade path"
  tags: [prompt-handler, heuristic, scoring, llm, risk, gate, decision]
  created_at: "2026-04-20"
```

---
*Pattern created for FB-AIOS-004 (GAP-1 closure)*
