# HookHub MVP Spec

## Purpose

HookHub is a public page where developers discover open source Claude Code hooks. Each hook lives in a GitHub repository. HookHub shows what it does and links to it.

## Background

[Claude Code hooks](https://code.claude.com/docs/en/hooks) are user-defined actions, most often shell commands, that run automatically at specific points in Claude Code's lifecycle. For example, a hook can block a dangerous command before it runs, or send a notification when Claude needs input.

Many hooks are shared on GitHub, but they are spread across separate repositories and lists. HookHub puts a selection of them on one page.

## User story

As a Claude Code user, I want to scan a grid of hooks and read what each one does, so that I can open the repository of any hook that looks useful.

## Scope

**In scope:** one page that displays all hooks in a grid.

**Out of scope for the MVP:**

- Search, filtering and sorting
- Hook detail pages
- User accounts, submissions, ratings and comments
- Live GitHub data, such as star counts
- Installing hooks from HookHub

## Hook data

Every field is required.

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | Unique, lowercase with dashes. Used internally and not displayed. |
| `name` | string | Display name of the hook |
| `category` | string | One of the categories below |
| `description` | string | One sentence on what the hook does, up to about 120 characters |
| `repoUrl` | string | Full `https://github.com/<owner>/<repo>` URL |

A repository that contains several hooks is listed as one entry.

### Categories

| Category | Covers |
| --- | --- |
| Safety & Security | Blocking risky actions, permissions, prompt-injection defense |
| Code Quality | Testing, linting and formatting |
| Context & Memory | Keeping or restoring what Claude knows |
| Workflow | Automating routine steps around a session |
| Notifications | Desktop, sound and voice alerts |
| Toolkits & Collections | Hook SDKs and multi-hook repositories |

## Main page (`/`)

### Header

- The name "HookHub" as the page's only `h1`
- One line explaining what the site is

### Hook grid

- Shows every hook in the order it appears in the data file
- 1 column on mobile, 2 on tablet and 3 on desktop
- Cards in the same row have equal height

### Hook card

- Name, as an `h2`
- Category badge
- Description
- "View on GitHub" link that opens the repository in a new tab, with an accessible name that includes the hook's name

### Metadata

Replace the starter page title and description with HookHub's own.

## Technical approach

- **Stack:** the existing Next.js App Router, TypeScript and Tailwind CSS setup, following `.claude/rules/frontend.md`.
- **Rendering:** server components only. The page is static and needs no `"use client"`.
- **Data:** a typed array in the repository. There is no database, API or request to GitHub. Adding a hook means adding an entry to the file.
- **UI:** Shadcn UI `Card` and `Badge`. Shadcn is not installed yet.
- **Dark mode:** keep following the system preference, as the starter does.

### File structure

```text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
  components/
    ui/              Shadcn components
    hook-card.tsx
    hook-grid.tsx
  data/
    hooks.ts         Hook interface, categories and hook list
```

The code currently lives in `/app`, so implementation starts by moving it to `/src/app` and pointing the `@/*` import alias at `./src/*`. `CLAUDE.md` and `README.md` mention the old paths and need the same update.

## Starter hooks

These 12 repositories were public, not archived and MIT-licensed according to GitHub when checked on 2026-12-23. Descriptions are based on each project's GitHub description or its entry in a curated list.

| Name | Category | Description | Repository |
| --- | --- | --- | --- |
| CC Safety Net | Safety & Security | Blocks destructive Git and file system commands before they run. | https://github.com/kenryu42/cc-safety-net |
| Lasso Claude Hooks | Safety & Security | Scans tool output for prompt-injection patterns and warns Claude. | https://github.com/lasso-security/claude-hooks |
| Claude Code Guardrails | Safety & Security | Prevents code loss with branch protection, automatic checkpoints and safe commit squashing. | https://github.com/wangbooth/Claude-Code-Guardrails |
| Claude Code Permissions Hook | Safety & Security | Adds more granular permission controls to Claude Code's tool calls. | https://github.com/panuhorsmalahti/claude-code-permissions-hook |
| TDD Guard | Code Quality | Enforces test-driven development by blocking changes that violate it. | https://github.com/nizos/tdd-guard |
| Claude Reflect | Context & Memory | Captures your corrections and preferences and syncs them to CLAUDE.md and AGENTS.md. | https://github.com/BayramAnnakov/claude-reflect |
| Claude Organizer | Workflow | Sorts temporary scripts from permanent docs automatically. | https://github.com/ramakay/claude-organizer |
| Claude Model Router Hook | Workflow | Switches the model tier automatically based on task complexity. | https://github.com/tzachbon/claude-model-router-hook |
| Claude Code Toast | Notifications | Shows a macOS toast message when Claude Code is waiting for you. | https://github.com/eyalzh/claude-code-toast |
| Claude Code Voice Hooks | Notifications | Adds voice feedback to each Claude Code hook event. | https://github.com/shanraisshan/claude-code-hooks |
| cchooks | Toolkits & Collections | A Python SDK for building Claude Code hooks. | https://github.com/GowayLee/cchooks |
| Claude Code Hooks | Toolkits & Collections | A collection of hooks for safety, cost, observability and productivity. | https://github.com/karanb192/claude-code-hooks |

## Acceptance criteria

- [ ] The main page shows all 12 starter hooks in a grid.
- [ ] Every card shows a name, category, description and repository link.
- [ ] Every link opens the correct GitHub repository in a new tab.
- [ ] The grid shows 1, 2 and 3 columns at mobile, tablet and desktop widths, with no horizontal scrolling.
- [ ] Links can be reached by keyboard and have a visible focus style.
- [ ] Text is readable in light and dark mode.
- [ ] Adding a hook requires a change to `src/data/hooks.ts` only.
- [ ] No starter page content remains.
- [ ] `npm run lint` and `npm run build` pass.

## After the MVP

The first addition should be a category filter, since the data already supports it. Search and community submissions could follow.
