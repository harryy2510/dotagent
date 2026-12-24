# Changelog

Versions are dates. The installer records the installed one in `.agentsync/.dotagent-version`.

## 2026.12.24

**Added**

- `terraform`: Terraform and OpenTofu on Cloudflare, AWS, Google Cloud and Azure.
- `pulumi`: Pulumi in TypeScript, on Bun or Node.
- `design-system`: tokens, `DESIGN.md`, component contracts, versioning.
- `design-library`: a tested Fumadocs starter with live components, real screens, proposals, slides and
  downloads, filled in for a sample company.
- `engineering-library`: system maps with real logos, tables, user flows, message flows, decisions, runbooks.
- The sample library is live at [dotagent.dev/library](https://dotagent.dev/library/).
- `ui` has an excellence reference: design modes, motion, the generic look to avoid, proof.
- `ui` uses [theSVG](https://thesvg.org) for brand, cloud and technology logos.
- A check that keeps private names out of the repository, without storing them in it.
- Specification checks for every skill, checks on pull requests, and evaluations in `evals/`.

**Changed**

- `compliance` was rebuilt: questions that say what applies, 25 shared controls, every deadline in one place, and
  14 rule files checked against official texts on December 25, 2026. New: HITECH, 42 CFR Part 2, state health
  privacy laws, the Cyber Resilience Act, CMMC, US AI laws, TCPA, BIPA and more. `compliance refresh` rechecks them.
- Agents must not run Terraform, OpenTofu or Pulumi against state or an account.
- `hono` covers version 5. `toolchain` covers Vite+ 1.12. `supabase-auth-data` treats
  `@supabase/server` as stable.
- The installer lists outdated and renamed skills. `--force` updates them and moves renamed ones to the
  backup.

**Fixed**

- `compliance` had a description over the 1,024-character limit, which Codex rejects.
- `drizzle` taught an import that does not exist in the stable release.
