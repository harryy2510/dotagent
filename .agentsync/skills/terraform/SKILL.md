---
name: terraform
description: "Use when writing, reviewing, refactoring, testing or debugging Terraform or OpenTofu: HCL files, modules, providers, remote state and locking, imports, moved and removed blocks, secrets, plan output, tests, CI pipelines, policy checks, version upgrades, or moving between Terraform and OpenTofu. Covers Cloudflare, AWS, Google Cloud and Azure. Use it for any .tf, .tofu, .tfvars or .tftest.hcl file, and when the user says infrastructure as code without naming Pulumi. Agents write code and read plans; the user runs every command that touches state or a cloud account."
---

# Terraform and OpenTofu

Infrastructure code can be valid, pass review and still delete a database. The plan is what matters, and
state is what makes the plan true. Write for the person who has to read that plan.

## Hard rules

- **Agents never run `terraform` or `tofu` against state or an account:** no `plan`, `apply`, `destroy`,
  `import`, `refresh`, `state`, `output`, `console`, `force-unlock`, or `init` with a backend. Print the
  command and wait for the output.
- `fmt`, `init -backend=false`, `validate` and `test` with only mocked providers work offline. Run them only
  if this machine's rules allow it; otherwise print them too.
- **Never suggest `-auto-approve`, or `-target` as a routine.** Apply a saved plan that a person has read.
- **Read every plan for `destroy` and `replace`.** Name each one, why it happens and what is lost, before
  anything else. If state looks empty or wrong, stop: a plan to create everything means Terraform cannot
  see what exists. Applying or “cleaning up” from there is how production gets deleted.
- **No secrets in code, `.tfvars`, outputs or state.** Never open or print a state file or a saved plan.

## First, find out

1. **Which tool and version:** `required_version`, `.terraform-version` or `.opentofu-version`, CI, and
   `.terraform.lock.hcl`. If it is unclear whether this is Terraform or OpenTofu, ask.
2. **Provider versions** from the lock file, then the documentation for that version. Provider arguments
   change between majors, and remembered ones are often wrong or invented.
3. **Where state lives,** who applies, and which environment is production.
4. **The repository's own layout and modules.** Copy the nearest one.

## Where the two differ

Check before using anything here. Code that uses one side's features cannot move back without work.

| Need                                        | Terraform                             | OpenTofu                         |
| ------------------------------------------- | ------------------------------------- | -------------------------------- |
| Values never stored in state (`ephemeral`)  | 1.10; write-only arguments in 1.11    | Yes, in current versions         |
| Encrypt state and plans in the tool itself  | No: relies on the backend             | Yes, the `encryption` block      |
| `prevent_destroy` from a variable           | No: a literal                         | 1.12                             |
| Variables in module `source` and `version`  | 1.15                                  | Yes, known at `init`             |
| Variables in provider requirements          | 1.17                                  | Check the installed version      |
| `import` blocks inside modules              | 1.16                                  | Check the installed version      |
| Built-in policy checks                      | 1.17 (Terraform Policy)               | Use OPA, Checkov or Trivy        |
| Licence                                     | Business Source License               | MPL 2.0                          |

CDK for Terraform was archived in December 2025. Do not start anything on it.

## Structure

```text
infra/
  modules/<purpose>/      main.tf, variables.tf, outputs.tf, versions.tf, tests/
  live/<environment>/<area>/   backend.tf, main.tf, versions.tf
```

- **One state per environment and area.** Split by what may break together and by who owns it: network,
  data, application. Production never shares state with anything else.
- Directories separate environments, not workspaces: a workspace is one forgotten command away from the
  wrong account.
- A module earns its place on the second real use, or when it enforces a rule. A module that wraps one
  resource and passes every argument through is noise.
- Modules declare `required_providers` and take providers from the caller. Only root modules configure
  providers and backends.
- Commit `.terraform.lock.hcl`. Ignore `.terraform/`, `*.tfstate*`, saved plans and secret `.tfvars`.

## Write

```hcl
variable "buckets" {
  description = "Private buckets by purpose. The key is the permanent identity of each bucket."
  type = map(object({
    location = optional(string, "weur")
  }))

  validation {
    condition     = alltrue([for name in keys(var.buckets) : can(regex("^[a-z][a-z0-9-]{2,40}$", name))])
    error_message = "Bucket keys use lowercase letters, numbers and hyphens."
  }
}

resource "cloudflare_r2_bucket" "private" {
  for_each = var.buckets

  account_id = var.account_id
  name       = "${var.environment}-${each.key}"
  location   = each.value.location

  lifecycle {
    prevent_destroy = true
  }
}
```

- **`for_each` over a map with stable keys.** `count` only switches one thing on or off. With a list,
  removing the first item renames all the others, and renaming means replacing.
- Every variable has a type and a description. Validate what the provider accepts but you do not. Every
  output has a description.
- Refer to other resources by attribute. `depends_on` is only for a dependency Terraform cannot see.
- `prevent_destroy` on anything holding data, **and** the provider's own deletion protection. The first does
  not help once someone deletes the resource block.
- In Terraform `prevent_destroy` is all or nothing for a block. When some items come and go and others must
  survive, use two blocks: a protected one for permanent data and an unprotected one for the rest. Say which
  one you chose and why.
- `ignore_changes` needs a comment naming what else owns that attribute.
- No provisioners or `local-exec` for real work. They leave nothing in the plan and nothing to undo.
- Spell out safe defaults even when they are optional: encryption, private access, logging, backups,
  deletion protection. Leaving them out raises no error.
- Permissions name exact actions and exact resources. No `*`, and no `0.0.0.0/0` except on a public
  load balancer's web ports.

## Change without replacing

| You want to                                 | Write                                                             |
| ------------------------------------------- | ----------------------------------------------------------------- |
| Rename a resource, or move it into a module | A `moved` block                                                   |
| Adopt something that already exists         | An `import` block, then match the code until the plan is empty    |
| Stop managing something but keep it         | A `removed` block with `destroy = false`                          |
| Move from `count` to `for_each`             | One `moved` block for each instance                               |

```hcl
moved {
  from = cloudflare_r2_bucket.exports
  to   = cloudflare_r2_bucket.private["exports"]
}

removed {
  from = cloudflare_r2_bucket.legacy

  lifecycle {
    destroy = false
  }
}
```

A refactor is right when its plan says **0 to add, 0 to change, 0 to destroy**. Keep refactors and real
changes in separate pull requests. Blocks are reviewable; `state mv` on someone's laptop is not.

## Secrets

`sensitive = true` hides a value on screen. It is still plain text in state.

1. Best: the service reads its secret at run time from a secret manager. Terraform manages access to it and
   never sees the value.
2. Next: an `ephemeral` resource or variable passed to a write-only argument (`*_wo` with
   `*_wo_version`), when the provider has one.
3. Otherwise the secret is in state. Say so, encrypt and restrict that state, and plan its rotation.

## Test

Cheapest first: format, validate, TFLint, a security scan (Trivy or Checkov), then `terraform test`.

```hcl
# tests/buckets.tftest.hcl
mock_provider "cloudflare" {}

variables {
  account_id  = "00000000000000000000000000000000"
  environment = "test"
}

run "names_include_the_environment" {
  command = plan

  variables {
    buckets = { exports = {} }
  }

  assert {
    condition     = cloudflare_r2_bucket.private["exports"].name == "test-exports"
    error_message = "Bucket names must start with the environment."
  }
}

run "rejects_unsafe_names" {
  command = plan

  variables {
    buckets = { "Bad Name" = {} }
  }

  expect_failures = [var.buckets]
}
```

- Test the module's own decisions: names, conditions, validation, permissions. Not that the provider works.
- **A test without `mock_provider` can create real resources and real bills.** Say so before proposing one.
- Mocks invent computed values. They prove your logic, not that the cloud will accept it.

## Pipeline

1. On a pull request: format, validate, lint, scan, mocked tests, then a plan with read-only credentials.
2. Show the plan to a reviewer. Highlight every replace and destroy.
3. After merge: apply **that saved plan**, behind an approval for production, one run at a time.
4. On a schedule: a plan that should be empty. Anything else is drift; report it, do not fix it silently.

- Short-lived credentials through OIDC. No cloud keys stored in CI. The plan role cannot write.
- Saved plans contain secrets: short retention, restricted access, never in a comment.
- Pin actions to a commit SHA and providers to a tested range.

Backends, sign-in and traps per provider: [Cloudflare, AWS, Google Cloud, Azure](references/providers.md).
When a plan surprises you, state is locked or an upgrade fails: [recovery](references/recovery.md).

For more depth, the maintainers publish skills: `hashicorp/agent-skills` (style, tests, policy, stacks,
provider development) and `antonbabenko/terraform-skill`. The rules above still apply.

## Report

Tool and versions. What changes, and every replace or destroy. What you checked and what you did not. The
exact commands for the user, in order. How to go back, including what cannot be undone.
