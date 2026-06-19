#!/usr/bin/env node
// pretooluse-authority-guard.js — Enforce agent-authority.md rules via PreToolUse
// Story: HKS-1 — PreToolUse Authority Guard
// Handler: command (reads stdin JSON)
// Exit: 0 = allow (LOG-ONLY), non-zero = block (BLOCK mode only)

const fs = require('fs');
const path = require('path');

if (process.env.AIOS_HOOKS_KILL === 'true') {
  process.exit(0);
}

const TIMEOUT_MS = 5000;
const timer = setTimeout(() => { process.exit(0); }, TIMEOUT_MS);

const projectRoot = path.resolve(__dirname, '..');
const auditLog = path.join(projectRoot, '.claude', 'hooks-audit.jsonl');
const mode = process.env.AIOS_HOOKS_MODE || 'block';

const DEVOPS_EXCLUSIVE = [
  /\bgit\s+push\b/,
  /\bgit\s+push\s+/,
  /\bgh\s+pr\s+create\b/,
  /\bgh\s+pr\s+merge\b/,
  /\bgit\s+push\s+--force\b/,
];

const DEVOPS_AGENT_ALIASES = new Set([
  'devops', '@devops', 'github-devops', '@github-devops', 'aiox-devops', '@aiox-devops',
]);

function getActiveAgent(command) {
  const envCandidates = [
    process.env.AIOX_ACTIVE_AGENT,
    process.env.AIOX_AGENT,
    process.env.ACTIVE_AGENT,
    process.env.CLAUDE_AGENT_NAME,
    process.env.CLAUDE_CODE_AGENT,
    process.env.AIOX_CURRENT_AGENT,
  ];
  const fromEnv = envCandidates.find(Boolean);
  if (fromEnv) return String(fromEnv).toLowerCase();
  const match = String(command || '').match(
    /(?:^|\s)(?:export\s+)?(?:AIOX_ACTIVE_AGENT|AIOX_AGENT|ACTIVE_AGENT|CLAUDE_AGENT_NAME)=["']?(@?[a-z0-9-]+)["']?/i,
  );
  return match ? match[1].toLowerCase() : '';
}

function isDevOpsAgent(agent) {
  return DEVOPS_AGENT_ALIASES.has(String(agent || '').toLowerCase());
}

function logViolation(entry) {
  try {
    const dir = path.dirname(auditLog);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.appendFileSync(auditLog, JSON.stringify(entry) + '\n', 'utf8');
  } catch (_) {}
}

function readStdin() {
  return new Promise((resolve) => {
    let data = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (chunk) => { data += chunk; });
    process.stdin.on('end', () => {
      try { resolve(JSON.parse(data)); }
      catch (_) { resolve(null); }
    });
    setTimeout(() => resolve(null), 3000);
  });
}

async function main() {
  const input = await readStdin();

  if (!input || !input.tool_name) {
    clearTimeout(timer);
    process.exit(0);
  }

  if (input.tool_name !== 'Bash' && input.tool_name !== 'PowerShell') {
    clearTimeout(timer);
    process.exit(0);
  }

  const command = (input.tool_input && input.tool_input.command) || '';

  for (const pattern of DEVOPS_EXCLUSIVE) {
    if (pattern.test(command)) {
      if (isDevOpsAgent(getActiveAgent(command))) {
        clearTimeout(timer);
        process.exit(0);
      }

      const entry = {
        event: 'authority_violation',
        tool_name: input.tool_name,
        command_excerpt: command.substring(0, 200),
        matched_rule: 'DEVOPS_EXCLUSIVE',
        matched_pattern: pattern.toString(),
        mode: mode,
        action: mode === 'block' ? 'BLOCKED' : 'LOGGED',
        timestamp: new Date().toISOString(),
        session_id: process.env.CLAUDE_SESSION_ID || 'unknown'
      };

      logViolation(entry);

      if (mode === 'block') {
        const response = {
          decision: 'block',
          reason: `agent-authority violation: "${command.substring(0, 80)}" is exclusive to @devops`
        };
        process.stdout.write(JSON.stringify(response));
        clearTimeout(timer);
        process.exit(1);
      }

      break;
    }
  }

  clearTimeout(timer);
  process.exit(0);
}

main().catch(() => {
  clearTimeout(timer);
  process.exit(0);
});
