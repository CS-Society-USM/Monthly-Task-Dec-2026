# AGENTS.md

Single entry point for AI agents working in `Monthly-Task-Dec-2026`.

## Just-In-Time Spec Loading (Save Tokens — Do NOT Bulk-Read `spec/`)

Never scan or read the entire `spec/` directory upfront. Load mirrored specs strictly on demand using 1-to-1 path mapping (`<app>/src/<path>.<ext>` -> `<app>/spec/<path>.md`):

1. **Before Modifying a File**: Read ONLY its mirrored `<app>/spec/<path>.md` first to check existing contracts, then open the source file.
2. **Before Calling/Importing Another Module**: Read ONLY that module's `<app>/spec/<path>.md` (`In / Out / Flow`). Do **NOT** read the raw source file of a dependency unless its spec is missing or broken.
3. **Directory Map Routing**: Use the Repository Map below to locate the right module first—never grep or read unrelated directories.

## Repository Map

| Path | Responsibility |
| :--- | :--- |
| `<app>/src/` | Primary application source code (1:1 mirrored in `<app>/spec/`) |
| `.agents/rules.md` | Universal engineering, size-ratchet, and workflow rules |
| `.agents/handoff.md` | Dual-track architectural decisions and rolling session handoff log |
| `.agents/skills/` | Reusable AI workflows, including the `agent-guard` skill |
| `agent-guard.toml` | Thresholds, policy flags, and app routing |
| `.file-sizes.json` | Shrink-only ratchet caps |
| `src/` | Application source for `Monthly-Task-Dec-2026` (1:1 mirrored in `spec/`) |

## Session Loop

1. Read this file and `.agents/rules.md`.
2. Read the latest three entries in `.agents/handoff.md`.
3. Load only the target spec through the Repository Map; never bulk-read `spec/`.
4. Finish by prepending a handoff entry and running `agent-guard check`.

## AI Routing Table

| App | Root | Source | Spec | README |
| --- | --- | --- | --- | --- |
| `Monthly-Task-Dec-2026` | `.` | `src/` | `spec/` | `README.md` |

## Commands

```sh
agent-guard count src --json
agent-guard check
agent-guard check --json
agent-guard update
agent-guard baseline
```

## Forbidden Dependencies

- No new package, framework, database, or service without explicit human approval.
- No duplicate AI configuration directories or files.
- No Markdown files inside source directories.
- No raised ratchet caps.

## Working Rules

- English only in code, comments, docs, and generated templates.
- Keep every source file under 600 lines and every function under 80 lines.
- Keep every Markdown file under 250 lines.
- Update the mirrored spec when behavior changes.
- Stage explicit paths only; never use `git add .`.
- Commit only when asked and never bypass hooks.
