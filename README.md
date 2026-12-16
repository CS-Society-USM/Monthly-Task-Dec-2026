# 🚀 Personal Developer Portfolio (Monthly-Task-Dec-2026)

A personal developer portfolio built for the December 2026 monthly task. The site represents the developer for resumes and internship applications.

## 🎯 Objective & Requirements

Build and deploy a personal developer portfolio featuring:
1. **Hero / Introduction:** Introduction, study/work focus, and call-to-action.
2. **About & Tech Stack:** Bio alongside programming languages, frameworks, and tools.
3. **Projects Showcase:** Feature at least 2 projects with descriptions, tech tags, GitHub repo links, and live demos.
4. **Contact / Socials:** Links to GitHub, LinkedIn, and email.

## 🛠️ Tech Stack & Deployment

- **Framework:** Flexible (Astro, React / Next.js / Vue, or pure HTML/CSS/JS).
- **Styling:** CSS, Tailwind CSS, Bootstrap, or any preferred UI library.
- **Hosting:** Cloudflare Pages/Workers, Vercel, Netlify, or GitHub Pages.

## 🏛️ Architecture & Governance

Repository structure follows `agent-guard` architecture guidelines:

```text
+-----------------------------------------------------------+
|                  Monthly-Task-Dec-2026                    |
|  src/ (Source)                 spec/ (Mirrored Specs)     |
|  .agents/ (Governance & Rules) agent-guard.toml           |
+-----------------------------------------------------------+
```

### Applications

| App | Root | Source | Spec | README |
| --- | --- | --- | --- | --- |
| `Monthly-Task-Dec-2026` | `.` | `src/` | `spec/` | `README.md` |

## ⚙️ Commands

```sh
agent-guard count src --json
agent-guard check
agent-guard check --json
agent-guard baseline
agent-guard update --dry-run
```

## ✅ Verification

- Code is hosted in a public GitHub repository.
- Verify all links, assets, and responsive layouts.
- `agent-guard check` must pass cleanly.
