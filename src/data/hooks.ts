export const HOOK_CATEGORIES = [
  "Safety & Security",
  "Code Quality",
  "Context & Memory",
  "Workflow",
  "Notifications",
  "Toolkits & Collections",
] as const;

export type HookCategory = (typeof HOOK_CATEGORIES)[number];

export interface Hook {
  /** Unique, lowercase with dashes. Used internally and not displayed. */
  id: string;
  name: string;
  category: HookCategory;
  /** One sentence, up to about 120 characters. */
  description: string;
  repoUrl: `https://github.com/${string}/${string}`;
}

/** Displayed on the main page in this order. */
export const hooks: Hook[] = [
  {
    id: "cc-safety-net",
    name: "CC Safety Net",
    category: "Safety & Security",
    description:
      "Blocks destructive Git and file system commands before they run.",
    repoUrl: "https://github.com/kenryu42/cc-safety-net",
  },
  {
    id: "lasso-claude-hooks",
    name: "Lasso Claude Hooks",
    category: "Safety & Security",
    description:
      "Scans tool output for prompt-injection patterns and warns Claude.",
    repoUrl: "https://github.com/lasso-security/claude-hooks",
  },
  {
    id: "claude-code-guardrails",
    name: "Claude Code Guardrails",
    category: "Safety & Security",
    description:
      "Prevents code loss with branch protection, automatic checkpoints and safe commit squashing.",
    repoUrl: "https://github.com/wangbooth/Claude-Code-Guardrails",
  },
  {
    id: "claude-code-permissions-hook",
    name: "Claude Code Permissions Hook",
    category: "Safety & Security",
    description:
      "Adds more granular permission controls to Claude Code's tool calls.",
    repoUrl: "https://github.com/panuhorsmalahti/claude-code-permissions-hook",
  },
  {
    id: "tdd-guard",
    name: "TDD Guard",
    category: "Code Quality",
    description:
      "Enforces test-driven development by blocking changes that violate it.",
    repoUrl: "https://github.com/nizos/tdd-guard",
  },
  {
    id: "claude-reflect",
    name: "Claude Reflect",
    category: "Context & Memory",
    description:
      "Captures your corrections and preferences and syncs them to CLAUDE.md and AGENTS.md.",
    repoUrl: "https://github.com/BayramAnnakov/claude-reflect",
  },
  {
    id: "claude-organizer",
    name: "Claude Organizer",
    category: "Workflow",
    description:
      "Sorts temporary scripts from permanent docs automatically.",
    repoUrl: "https://github.com/ramakay/claude-organizer",
  },
  {
    id: "claude-model-router-hook",
    name: "Claude Model Router Hook",
    category: "Workflow",
    description:
      "Switches the model tier automatically based on task complexity.",
    repoUrl: "https://github.com/tzachbon/claude-model-router-hook",
  },
  {
    id: "claude-code-toast",
    name: "Claude Code Toast",
    category: "Notifications",
    description:
      "Shows a macOS toast message when Claude Code is waiting for you.",
    repoUrl: "https://github.com/eyalzh/claude-code-toast",
  },
  {
    id: "claude-code-voice-hooks",
    name: "Claude Code Voice Hooks",
    category: "Notifications",
    description:
      "Adds voice feedback to each Claude Code hook event.",
    repoUrl: "https://github.com/shanraisshan/claude-code-hooks",
  },
  {
    id: "cchooks",
    name: "cchooks",
    category: "Toolkits & Collections",
    description:
      "A Python SDK for building Claude Code hooks.",
    repoUrl: "https://github.com/GowayLee/cchooks",
  },
  {
    id: "claude-code-hooks",
    name: "Claude Code Hooks",
    category: "Toolkits & Collections",
    description:
      "A collection of hooks for safety, cost, observability and productivity.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
  },
];
