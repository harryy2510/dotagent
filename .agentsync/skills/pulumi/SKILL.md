---
name: pulumi
description: "Use when writing, reviewing, refactoring, testing or debugging Pulumi programs, mainly in TypeScript: Pulumi.yaml and stack config, resources, Output and apply, ComponentResource, stack references, aliases, protect, imports, secrets and Pulumi ESC, unit tests with mocks, policy packs, CI previews, the Automation API, or moving from Terraform or CDK for Terraform. Covers Cloudflare, AWS, Google Cloud and Azure. Agents write code and read previews; the user runs every pulumi command that touches a stack or an account."
---

# Pulumi with TypeScript

A Pulumi program describes infrastructure; it does not perform steps. The engine compares what the program
declares with the stack's state. Most mistakes come from treating it like an ordinary script.

## Hard rules

- **Agents never run `pulumi` against a stack or an account:** no `preview`, `up`, `destroy`, `refresh`,
  `import`, `stack`, `state`, `config`, `cancel` or `env`. Print the command and wait for the output.
- **Never suggest `--yes` or `--skip-preview`.** A person reads the preview first.
- **Read every preview for `replace` and `delete`.** Name each one, why, and what is lost, before anything
  else. A preview that creates everything means the wrong stack or a missing state: stop.
- **No secrets in code or plain config.** Never open or print a stack export or `--show-secrets` output.
- Type checks and unit tests with mocks need no account. Run those.

## First, find out

1. `Pulumi.yaml` (runtime, program folder), the `Pulumi.<stack>.yaml` files, and which stack is production.
2. The exact `@pulumi/*` versions in the lockfile. Read the package's own types for argument names.
3. Where state is stored (Pulumi Cloud or your own bucket) and what encrypts secrets.
4. The repository's existing components. Copy the nearest one.

## Runtime

```yaml
name: storage
runtime: bun
description: Private file storage
```

`runtime: bun` needs Pulumi 3.227 or later. It does not support dynamic providers or function serialization
(functions written inline as cloud callbacks). Use `runtime: nodejs` with Bun as the package manager for
those. Existing projects keep their runtime unless the user asks.

## Outputs

An `Output<T>` is a value that may not exist yet, plus the knowledge of where it came from.

- **Pass outputs straight in.** Every input accepts them, and that is how order is known.
- **Build strings with `pulumi.interpolate`.** A template literal turns an output into a warning message.
- **Never create a resource inside `apply`.** It may not appear in the preview, so nobody reviews it.
- Never copy a value out of `apply` into a variable. Combine several with `pulumi.all`.
- Decide what exists from config, which is known now, not from outputs, which are not.
- Documents that contain outputs: `pulumi.jsonStringify`, not `JSON.stringify`.

## Components

Group resources that live and die together, on the second use or to enforce a rule.

```ts
import * as cloudflare from '@pulumi/cloudflare'
import * as pulumi from '@pulumi/pulumi'

type PrivateBucketArgs = {
	accountId: pulumi.Input<string>
	environment: string
	location?: pulumi.Input<string>
}

export class PrivateBucket extends pulumi.ComponentResource {
	readonly bucketName: pulumi.Output<string>

	constructor(name: string, args: PrivateBucketArgs, options?: pulumi.ComponentResourceOptions) {
		super('example:storage:PrivateBucket', name, {}, options)

		const bucket = new cloudflare.R2Bucket(
			name,
			{
				accountId: args.accountId,
				name: `${args.environment}-${name}`,
				location: args.location ?? 'weur'
			},
			{ parent: this, protect: args.environment === 'production' }
		)

		this.bucketName = bucket.name
		this.registerOutputs({ bucketName: this.bucketName })
	}
}
```

- `parent: this` on every child, and `registerOutputs` at the end.
- The type name (`example:storage:PrivateBucket`) is part of every child's identity. Changing it replaces them.
- Arguments are `Input<T>` so callers can pass outputs, except values that decide what exists.
- Accept `options` and pass them to `super`, so callers can set providers, aliases and protection.

## Names and identity

The first argument is the logical name. Together with the type and parents it **is** the resource.

- Renaming it, or moving it under another parent, means delete and create, unless you add an alias:

  ```ts
  new cloudflare.R2Bucket('exports', args, { parent: this, aliases: [{ name: 'old-exports' }] })
  ```

- For a parent that changed, `aliases: [{ parent: pulumi.rootStackResource }]` names the old one.
- A refactor is right when the preview shows no creates, replaces or deletes. Remove aliases only after every
  stack has been updated.
- Let Pulumi add random suffixes unless the name is a contract. A fixed physical name often cannot be
  replaced without downtime.
- Derive logical names from stable keys, never from an array index.

## Protect what holds data

- `protect: true` makes the engine refuse to delete. `retainOnDelete: true` forgets it but leaves it running.
- Add the provider's own deletion protection too. It also stops someone in the console.
- `ignoreChanges` needs a comment naming what else owns that property.

## Stacks and config

- One project per thing that ships together, one stack per environment.
- Read config once, at the top, with `require` for what must exist. Differences between environments are config
  values, not `if (stack === 'production')` spread through the code.
- Pass few values between projects with stack references. Each one is a contract.
- Use an explicit provider for a second account or region, and pass it down through the component.

## Secrets

- `config.requireSecret` returns a secret output, and everything built from it stays secret. `config.get` and
  `config.require` on the same key do not.
- The user sets them: `pulumi config set --secret name`, which asks for the value so it stays out of shell
  history.
- Mark generated ones with `additionalSecretOutputs` when the provider does not.
- Shared across projects: Pulumi ESC, with short-lived cloud credentials through OIDC.
- Better still, let the service read its secret from a secret manager at run time.

## Test

Mocks replace the engine, so tests run in memory with `vp test`.

```ts
import * as pulumi from '@pulumi/pulumi'
import { beforeAll, describe, expect, it } from 'vite-plus/test'

const created: pulumi.runtime.MockResourceArgs[] = []

beforeAll(async () => {
	await pulumi.runtime.setMocks({
		newResource: (args) => {
			created.push(args)
			return { id: `${args.name}-id`, state: args.inputs }
		},
		call: (args) => args.inputs
	})
})

const valueOf = <T>(output: pulumi.Output<T>) =>
	new Promise<T>((resolve) => {
		output.apply(resolve)
	})

describe('PrivateBucket', () => {
	it('puts the environment in the name', async () => {
		// Import after the mocks are set: resources register as soon as they are constructed.
		const { PrivateBucket } = await import('./private-bucket')
		const bucket = new PrivateBucket('exports', { accountId: 'account', environment: 'staging' })

		expect(await valueOf(bucket.bucketName)).toBe('staging-exports')
		expect(created.map((resource) => resource.name)).toContain('exports')
	})
})
```

- Test the program's decisions: names, conditions, permissions, what must never be public.
- Mocks accept anything. They do not prove the cloud will.
- Rules for every stack belong in a policy pack, not in each project's tests.

## Pipeline

1. On a pull request: `bun run check`, then a preview with read-only credentials.
2. A person reviews every replace and delete.
3. After merge: `pulumi up` behind an approval for production, one run per stack at a time.
4. On a schedule: `pulumi preview --refresh --expect-no-changes`. A failure is drift. Report it.

Sign in through OIDC. Store no cloud keys in CI.

## Terraform and Pulumi together

- Do not manage the same resource in both. Read across the boundary instead.
- Do not migrate working Terraform without a reason the user gave.
- To move: convert the code, **import** the existing resources, and accept it only when the preview is empty. Then
  remove them from the old state without destroying them. Never create a second copy.
- Provider traps are the same in both tools. Read
  [the provider notes](../terraform/references/providers.md) for Cloudflare, AWS, Google Cloud and Azure, and
  prefer each cloud's main provider (`aws`, `gcp`, `azure-native`).

For more depth, `pulumi/agent-skills` has official skills for components, the Automation API, ESC, provider
upgrades, failed updates and migrations. The rules above still apply.

## Report

Versions and stack. What changes, and every replace or delete. What you checked and what you did not. The exact
commands for the user, in order. How to go back, including what cannot be undone.
