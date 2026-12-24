<p align="center">
  <a href="https://dotagent.dev"><img src="site/mark.png" width="88" height="88" alt="DotAgent" /></a>
</p>

<h1 align="center">DotAgent</h1>

<p align="center">
  Engineering skills and shared instructions for coding agents.<br />
  TypeScript, React, Cloudflare, Supabase and Tauri, plus infrastructure as code<br />
  and living libraries for design and engineering.
</p>

<p align="center">
  <a href="https://dotagent.dev">Website</a> ·
  <a href="#quick-start">Get started</a> ·
  <a href="#the-skills">Browse the skills</a> ·
  <a href="https://dotagent.dev/library/">Library demo</a> ·
  <a href="#credits">Credits</a>
</p>

<p align="center">
  <code>27 skills</code> · <code>1 memory fragment</code> · <code>AgentSync</code>
</p>

---

DotAgent keeps common rules in a memory fragment and detailed instructions in
separate skills. The fragment tells the agent which skill to read for the task.
[AgentSync](https://github.com/spxrogers/agentsync) is the required dependency that
syncs these files to your selected agents.

## Quick start

```sh
curl -fsSL https://dotagent.dev/install | sh
```

Choose where to install and which agents to configure. The installer sets up
AgentSync if needed, installs the pack, and shows the native file changes before
applying them.

| Your machine                          | One project                                      |
| :------------------------------------ | :----------------------------------------------- |
| Shared standards across your projects | A setup you can share with collaborators         |
| Installs into `~/.agentsync`          | Installs into the current project’s `.agentsync` |
| `sh install.sh --user`                | `sh install.sh --project`                        |

Prefer to inspect the script before running it?

```sh
curl -fsSL https://dotagent.dev/install -o install.sh
less install.sh
sh install.sh
```

For unattended setup, name your agents explicitly:

```sh
curl -fsSL https://dotagent.dev/install | sh -s -- \
  --project --agents claude,codex --yes
```

The installer targets **macOS and Linux**. It supports Homebrew, a verified prebuilt binary, Go, and Linux deb/rpm packages. It does not install the coding agents themselves or sign you into them. Agent coverage differs by host; consult [AgentSync’s capability matrix](https://github.com/spxrogers/agentsync/blob/main/docs/capability-matrix.md).

> This branch is the AgentSync-based edition. The older Claude marketplace plugin has a different layout and install flow. Don’t mix the old marketplace setup with these instructions.

## How it works

```text
                         DOTAGENT
                 One source of working knowledge
                              │
             ┌────────────────┴────────────────┐
             │                                 │
      MEMORY FRAGMENT                     SKILL LIBRARY
      Rules + load table                  Detailed how-to
      Present in context                  Read when relevant
             │                                 │
             └────────────────┬────────────────┘
                              │
                          AGENTSYNC
                  Renders native configuration
                              │
           Claude · Codex · Cursor · Gemini · OpenCode
                   Factory · other supported agents
```

### Memory fragment

The [memory fragment](.agentsync/memory/fragments/dotagent.md) sets the baseline: respect project guidance, protect environment files, avoid unauthorized Git operations, use the agreed toolchain, and verify changes at the right layer.

### Skill routing

The fragment maps tasks to skills. For example, form work loads React Hook Form
and Zod guidance. The agent reads those files when relevant instead of loading
the whole library into every conversation.

These are **agent instructions, not a sandbox or enforcement engine**. Whether an agent discovers and follows a skill depends on the host. DotAgent does not silently add linters, hooks, or application dependencies to your projects.

## The skills

Every skill is readable Markdown. Follow a name to inspect exactly what your agent gets.

### Always on

| Skill                                                 | What it brings                                                                                       |
| :---------------------------------------------------- | :--------------------------------------------------------------------------------------------------- |
| [`lean`](.agentsync/skills/lean/SKILL.md)             | No over-engineering: one source, parse once, libraries first, consistent patterns, delete bloat      |
| [`compliance`](.agentsync/skills/compliance/SKILL.md) | Which laws apply, what to build, what proves it: privacy, health, payments, AI, SOC 2, honest claims |

### Foundation

| Skill                                                                               | What it brings                                                   |
| :---------------------------------------------------------------------------------- | :--------------------------------------------------------------- |
| [`toolchain`](.agentsync/skills/toolchain/SKILL.md)                                 | Bun and Vite+: format, type-aware lint, checks, tests, hooks, CI |
| [`source-driven-development`](.agentsync/skills/source-driven-development/SKILL.md) | Installed-version sources before remembered framework APIs       |
| [`api-and-interface-design`](.agentsync/skills/api-and-interface-design/SKILL.md)   | Contracts, one error shape, pagination, idempotency, versioning  |

### Interface

| Skill                                                                     | What it brings                                                    |
| :------------------------------------------------------------------------ | :---------------------------------------------------------------- |
| [`ui`](.agentsync/skills/ui/SKILL.md)                                     | Tailwind v4, design tokens, responsive layouts, and accessibility |
| [`shadcn`](.agentsync/skills/shadcn/SKILL.md)                             | Finding, adding, and composing shadcn/ui components               |
| [`forms-rhf-zod`](.agentsync/skills/forms-rhf-zod/SKILL.md)               | React Hook Form, Zod, validation, and editing flows               |
| [`react-query-mutative`](.agentsync/skills/react-query-mutative/SKILL.md) | Query keys, mutations, and optimistic updates                     |
| [`zustand-x-ui-state`](.agentsync/skills/zustand-x-ui-state/SKILL.md)     | Client-side state without confusing it with server data           |

### Platform & data

| Skill                                                                               | What it brings                                                   |
| :---------------------------------------------------------------------------------- | :--------------------------------------------------------------- |
| [`hono`](.agentsync/skills/hono/SKILL.md)                                           | APIs on Bun, Node and Workers: validation, errors, authorization |
| [`drizzle`](.agentsync/skills/drizzle/SKILL.md)                                     | Schemas, derived types, scoped queries, immutable migrations     |
| [`postgres`](.agentsync/skills/postgres/SKILL.md)                                   | Indexes, query plans, pooling, RLS, locking, safe migrations     |
| [`better-auth`](.agentsync/skills/better-auth/SKILL.md)                             | Sessions, passkeys, two-factor, organizations, SSO and SCIM      |
| [`supabase-auth-data`](.agentsync/skills/supabase-auth-data/SKILL.md)               | Supabase clients, authentication, RLS, and generated types       |
| [`tanstack-start-cloudflare`](.agentsync/skills/tanstack-start-cloudflare/SKILL.md) | Routes, loaders, server functions, and Workers deployment        |
| [`cloudflare`](.agentsync/skills/cloudflare/SKILL.md)                               | Workers, bindings, `wrangler.jsonc`, and commands the user runs  |
| [`vite`](.agentsync/skills/vite/SKILL.md)                                           | Vite inside Vite+: config, plugins, env exposure, SSR, packing   |

### Infrastructure

| Skill                                               | What it brings                                                                             |
| :-------------------------------------------------- | :----------------------------------------------------------------------------------------- |
| [`terraform`](.agentsync/skills/terraform/SKILL.md) | Terraform and OpenTofu: safe plans, state, secrets, refactors, mocked tests on four clouds |
| [`pulumi`](.agentsync/skills/pulumi/SKILL.md)       | Pulumi in TypeScript: outputs, components, aliases, secrets, unit tests with mocks         |

### Libraries

| Skill                                                                   | What it brings                                                                                          |
| :---------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------ |
| [`design-system`](.agentsync/skills/design-system/SKILL.md)             | Tokens, `DESIGN.md`, component contracts, versioning and governance                                     |
| [`design-library`](.agentsync/skills/design-library/SKILL.md)           | A tested Fumadocs site: live components and screens, proposals, slides, downloads. One file adds a page |
| [`engineering-library`](.agentsync/skills/engineering-library/SKILL.md) | System maps, tables, user flows, message flows, decisions, runbooks and onboarding                      |

Both share one starter: a finished library for Acme, a made-up home-repair company. See
[the two libraries](#a-design-and-engineering-library-to-copy).

### Desktop

| Skill                                               | What it brings                                                               |
| :-------------------------------------------------- | :--------------------------------------------------------------------------- |
| [`tauri-app`](.agentsync/skills/tauri-app/SKILL.md) | Tauri 2: full-screen close, tray popovers over full screen, icons, shortcuts |

### Quality

| Skill                                                         | What it brings                                                |
| :------------------------------------------------------------ | :------------------------------------------------------------ |
| [`testing`](.agentsync/skills/testing/SKILL.md)               | `vp test`, Testing Library, and Playwright at the right layer |
| [`debugging`](.agentsync/skills/debugging/SKILL.md)           | Reproduce, fix the root cause once, and verify the repair     |
| [`security-audit`](.agentsync/skills/security-audit/SKILL.md) | Source-first vulnerability review and full security audits    |

## A design and engineering library to copy

[Open the design library](https://dotagent.dev/library/design/) or
[the engineering library](https://dotagent.dev/library/engineering/). This is the starter that
[`design-library`](.agentsync/skills/design-library/SKILL.md) copies into your repository.

[![The design library: a dispatch board, a phone app, the logo, type, colors and components](site/images/library-design.webp)](https://dotagent.dev/library/design/)

|                                          [Infrastructure](https://dotagent.dev/library/system/what-it-runs-on/)                                          |                                      [User flows](https://dotagent.dev/library/proposals/offline-jobs/a-basement-visit/)                                       |                                      [Slides](https://dotagent.dev/library/proposals/offline-jobs/slides/)                                       |
| :------------------------------------------------------------------------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------------------------------------------------: |
| [![A map of apps, AWS services and outside services, in dark mode](site/images/library-dark.webp)](https://dotagent.dev/library/system/what-it-runs-on/) | [![Five real screens joined by arrows and one question](site/images/library-flow.webp)](https://dotagent.dev/library/proposals/offline-jobs/a-basement-visit/) | [![Slide thumbnails, the slide and speaker notes](site/images/library-slides.webp)](https://dotagent.dev/library/proposals/offline-jobs/slides/) |

- Components and screens are the product’s own code, on phone, tablet and desktop.
- Infrastructure, tables, user flows and message flows are short lists. The pictures are arranged for you,
  with real service logos.
- [One full proposal](https://dotagent.dev/library/proposals/offline-jobs/) shows the shape: problem, screens,
  engineering, what is settled, what is still open, and slides you can present or save as a PDF.
- Every page is also Markdown, listed in [`llms.txt`](https://dotagent.dev/library/llms.txt), and agents in the
  repository can read them over MCP.

## Installer options

```sh
# Guided project setup
sh install.sh --project

# Configure a particular repository
sh install.sh --path /path/to/project --agents claude,codex

# Install from a local checkout without downloading the pack
sh install.sh --source /path/to/dotagent --project

# Review the plan without installing
sh install.sh --project --agents claude,codex --dry-run

# Stage the pack, but don't render native agent configuration yet
sh install.sh --user --agents claude,codex --no-apply

# Update an existing install, keeping a backup of everything replaced
sh install.sh --user --agents claude,codex --force
```

| Option                 | Purpose                                                           |
| :--------------------- | :---------------------------------------------------------------- |
| `--user` / `--project` | Choose machine-wide or current-project scope                      |
| `--path DIR`           | Choose another project directory; creates it if missing           |
| `--agents LIST`        | Add or enable comma-separated agent names without removing others |
| `--method METHOD`      | `auto`, `brew`, `binary`, `go`, `deb`, or `rpm`                   |
| `--ref REF`            | Fetch a specific DotAgent branch, tag, or commit                  |
| `--source DIR`         | Use a local DotAgent checkout                                     |
| `--yes`                | Run without prompts; select agents explicitly for a fresh setup   |
| `--force`              | Update: back up and replace pack files, remove renamed skills     |
| `--no-apply`           | Prepare the source without rendering native destinations          |
| `--apply`              | Preview and apply without a further confirmation                  |
| `--dry-run`            | Show the installation plan without making changes                 |
| `--help`               | Show the complete command reference                               |

### Bring your own AgentSync

An existing `agentsync` executable is reused. You can also install it separately:

```sh
# Homebrew
brew tap spxrogers/tap
brew install agentsync

# Go
go install github.com/spxrogers/agentsync/cmd/agentsync@latest
```

For prebuilt binaries and deb/rpm packages, see the [upstream installation guide](https://github.com/spxrogers/agentsync#install). [Gum](https://github.com/charmbracelet/gum) provides richer interactive prompts when it is already installed; plain terminal prompts work without it.

Automatic dependency setup prefers Homebrew on macOS when available, otherwise
a checksum-verified binary in `~/.local/bin`. It does not install Homebrew or Go.
System-wide deb/rpm installation requires an explicit method choice and consent;
`--yes --method deb` or `--yes --method rpm` supplies that consent.

### What stays yours

- Existing same-named skills and the DotAgent fragment are preserved by default. The installer lists the
  ones that differ from the version you are installing, and skills the pack has since renamed.
- `--force` backs them up before replacement. It is not permission to delete unrelated configuration.
- Replacement backups live in sibling `.agentsync.dotagent-backup.*` directories with their own ignore rule. User-level AgentSync `.state/` is also Git-ignored; existing ignore rules are preserved.
- The installer leaves canonical `mcp/`, `hooks/`, and `memory/AGENTS.md` content alone.
- Agent registration goes through AgentSync’s commands, not hand-written TOML edits.
- Applying is a separate boundary: AgentSync may update native configuration for your configured agents, including existing non-DotAgent components. Read the preview before approving it.

After setup, AgentSync remains the tool for inspecting and applying the configuration:

```sh
agentsync check --scope user
agentsync apply --scope user --dry-run
agentsync apply --scope user
agentsync status --scope user
```

Use `--scope project` from the project directory for project installs. To remove or restore rendered files, follow [AgentSync’s documentation](https://github.com/spxrogers/agentsync); deleting the pack source alone does not undo a previous apply.

## Inside the repository

```text
.agentsync/
├── dotagent-pack.txt             # Pack version and renamed skills
├── memory/fragments/dotagent.md   # Shared rules and skill routing
└── skills/<name>/                # SKILL.md and bundled references
install.sh                        # Guided, portable setup
evals/                            # Does each skill improve the answer?
scripts/check-starters.sh         # Builds and tests the library starter
scripts/check-private-names.sh    # Keeps names you list, outside the repo, out of it
site/                             # HTML + TypeScript, built with Vite+
├── vite.config.ts                # Build, format, lint, test and staged config
└── tests/                        # Installer, site and skill specification checks
.vite-hooks/                      # Git hooks: vp staged, then the full check
.github/workflows/check.yml       # Checks on every pull request
.github/workflows/pages.yml       # Shared Utilities Studio deployment
```

### Work on the site

```sh
cd site
bun install        # also enables the .vite-hooks Git hooks
bun run dev

bun run check      # vp check (format, type-aware lint, type check) + vp test
bun run fix        # format and auto-fix
bun run build
bun run preview
```

Pre-commit runs `vp staged` on staged files; pre-push runs `bun run check`.

The build produces `site/dist`, including the root installer at `/install`,
the README at `/readme.md`, and the public skill files under `/pack/`.
`site/site-content.ts` serves those same files in development, so source links
do not depend on the current branch being published to GitHub. The sample library at
`/library/` comes from the last `bun run build`, so build once before you open it in development. The page uses
native HTML controls and a small TypeScript interaction layer.

The install box always shows the standard `https://dotagent.dev/install` command.
The skill list is written directly in the HTML and is visible without JavaScript.

### Deploy to Pages

The GitHub Actions workflow reuses **[Utilities Studio’s Cloudflare Pages workflow](https://github.com/Utilities-Studio/infra/blob/main/.github/workflows/cloudflare-pages-deploy.yml)**. This is Cloudflare Pages, triggered by GitHub Actions, not GitHub Pages.

Configure the repository before its first deployment:

1. Set the Actions variable `CLOUDFLARE_ACCOUNT_ID`.
2. Set the Actions secret `CLOUDFLARE_API_TOKEN` with access to the intended Pages account.
3. Ensure this repository can call the shared `Utilities-Studio/infra` workflow and its actions.
4. Add `dotagent.dev` as a custom domain for the `dotagent` Pages project and complete its DNS setup. `CNAME` alone does not configure a Cloudflare domain.

Changes to the site, installer, README, or published skill files on `main` trigger
a rebuild. You can also run **Deploy site** manually. The workflow builds from
`site/` and deploys `dist/`. It does not grant deployment credentials to pull requests.

### Add a skill

Create `.agentsync/skills/<name>/SKILL.md` with a `name` and a task-specific `description` in frontmatter. Keep supporting references next to the skill. Update the fragment’s load table, the inventory above, the counts, and the skill list in `site/index.html` together; `bun run check` fails when one is missing, a description is over 1,024 characters or a link is broken. Add a case to [`evals/`](evals/README.md). To rename a skill, add `retired <old-name>` to `dotagent-pack.txt`. Record the change in [CHANGELOG.md](CHANGELOG.md).

## Credits

DotAgent is maintained by [Hariom Sharma](https://github.com/harryy2510). It builds on work worth naming:

- **[AgentSync](https://github.com/spxrogers/agentsync)** by [@spxrogers](https://github.com/spxrogers) and contributors, MIT licensed. The required runtime dependency for canonical configuration, native adapters, previews, and synchronization. DotAgent does not implement or claim ownership of that engine.
- **[Gum](https://github.com/charmbracelet/gum)** by Charm, MIT licensed. The optional terminal UI framework used by the installer.
- **[addyosmani/agent-skills](https://github.com/addyosmani/agent-skills)**, MIT licensed. Inspiration and adapted guidance for source-driven development, interface design, and security skills.
- **[Supabase agent skills](https://github.com/supabase/agent-skills)**. The Postgres best-practices skill retains its bundled attribution and license metadata.
- **[HashiCorp](https://github.com/hashicorp/agent-skills), [Anton Babenko](https://github.com/antonbabenko/terraform-skill) and [Pulumi](https://github.com/pulumi/agent-skills)** publish deeper infrastructure skills. Ours are written separately and point to them.
- **[Impeccable](https://github.com/pbakaus/impeccable)** by Paul Bakaus. The four design modes in the UI excellence reference.
- **[Vercel Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines)**. The review reference used by the UI skill.
- **[OWASP GenAI Security Project](https://genai.owasp.org/llm-top-10/)**. Guidance for LLM and agentic risk checks.
- **[Utilities Studio infrastructure](https://github.com/Utilities-Studio/infra)**. The reusable Pages deployment workflow.

Official documentation remains the source of truth for stack guidance: [React](https://react.dev), [TanStack](https://tanstack.com), [Supabase](https://supabase.com/docs), [PostgreSQL](https://www.postgresql.org/docs/), [Cloudflare](https://developers.cloudflare.com/workers/), [shadcn/ui](https://ui.shadcn.com), [Tailwind CSS](https://tailwindcss.com), [React Hook Form](https://react-hook-form.com), [Zod](https://zod.dev), [Bun](https://bun.sh), [Vite+](https://viteplus.dev), [Vite](https://vite.dev), [Tauri](https://v2.tauri.app), and [Playwright](https://playwright.dev).
