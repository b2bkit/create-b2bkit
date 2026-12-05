<div align="center">

<h1>create-b2bkit</h1>

<p><strong>Start a <a href="https://b2bkit.dev">B2BKit</a> project: the AI SaaS starter kit, set up for your coding agent.</strong></p>

<p>
<a href="https://b2bkit.dev">Website</a> ·
<a href="https://b2bkit.dev/docs/quick-start">Quick start</a> ·
<a href="https://b2bkit.dev/agents">Agent files</a> ·
<a href="https://github.com/b2bkit/b2bkit-community">Roadmap and changelog</a>
</p>

</div>

<img alt="b2bkit create in the terminal" src="https://raw.githubusercontent.com/b2bkit/.github/main/profile/assets/site-home.png">

## Status

B2BKit is in private beta. The CLI already ships inside the private kit repository that buyers are invited to, and moves to npm with 1.0. Until then this package only explains how to get access:

```bash
npx create-b2bkit my-app
```

## What the CLI does (in the kit today)

Buyers run it from their clone of the kit:

```bash
git clone git@github.com:b2bkit/b2bkit.git b2bkit
node b2bkit/cli/bin/b2bkit.mjs create my-app
```

| Command | What it does |
| --- | --- |
| `b2bkit create <dir>` | Asks for a preset or the modules one by one, where Postgres runs and which coding agents you use, then writes the project with one migration, a `.env` with a fresh auth secret, the agent files and a first commit |
| `b2bkit add <modules>` | Switches modules on in an existing project (and the modules they need) |
| `b2bkit remove <modules>` | Switches modules off |
| `b2bkit upgrade` | Moves the project to a newer kit release and keeps your own edits |
| `b2bkit agents sync` | Regenerates the files for Claude Code, Cursor, Codex and Copilot from `.b2bkit/agents` |

**Presets:** `saas` (web, mobile, AI chat, knowledge base, Stripe), `ai-chat`, `rag` and `lite` (auth and organizations, add modules later).
**Modules:** mobile app (Expo), AI chat, knowledge base (RAG), super admin, Stripe billing, integrations (Sentry, Upstash, PostHog), demo data.
**Postgres:** Docker, Neon, Supabase or your own connection string.
**Agents:** Claude Code, Cursor, Codex, GitHub Copilot.

Every question has a flag (`--preset`, `--modules`, `--db`, `--agents`, `--yes`, `--json`, `--dry-run`), so an agent or CI can run it without a terminal. `add`, `remove` and `upgrade` merge the change into your project with git and leave the result staged for review.

## With 1.0

```bash
pnpm create b2bkit my-app
```

The same questions and flags, published on npm, so no clone is needed.

## Get access

| Plan | Price | For |
| --- | --- | --- |
| **Solo** | **$199** | One developer, your own products |
| **Agency** | **$449** | Up to 5 developers, client work |

One-time license with lifetime updates. [Join the waitlist](https://b2bkit.dev) or [reserve a license](https://b2bkit.dev/pricing).

## License

The `create-b2bkit` package is MIT. The kit it creates is covered by the [B2BKit license terms](https://b2bkit.dev/terms).
