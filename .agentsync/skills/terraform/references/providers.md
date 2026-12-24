# Providers

Read the section for the provider in use. Confirm arguments in the documentation for the locked version.

## Contents

- [State and sign-in](#state-and-sign-in)
- [Cloudflare](#cloudflare)
- [AWS](#aws)
- [Google Cloud](#google-cloud)
- [Azure](#azure)

## State and sign-in

| Provider     | Backend                        | Locking                                                   | CI signs in with                         |
| ------------ | ------------------------------ | --------------------------------------------------------- | ---------------------------------------- |
| Cloudflare   | `s3` pointed at an R2 bucket   | `use_lockfile = true`                                     | An API token scoped to the zone or product |
| AWS          | `s3`                           | `use_lockfile = true`. DynamoDB locking is deprecated     | OIDC to an IAM role                      |
| Google Cloud | `gcs`                          | Built in                                                  | Workload Identity Federation             |
| Azure        | `azurerm`                      | Built in, through blob leases                             | OIDC to a managed identity               |

For every backend: turn on object versioning so a bad state can be rolled back, block public access, encrypt,
and let only the pipeline write. Create the state bucket outside the configuration that uses it.

Backend settings and `-backend-config` values are written in plain text under `.terraform/` and into plans.
Pass credentials through the environment.

## Cloudflare

State in R2 (settings from Cloudflare's own guide):

```hcl
terraform {
  backend "s3" {
    bucket = "terraform-state"
    key    = "production/dns/terraform.tfstate"
    region = "auto"

    endpoints = {
      s3 = "https://ACCOUNT_ID.r2.cloudflarestorage.com"
    }

    use_lockfile                = true
    use_path_style              = true
    skip_credentials_validation = true
    skip_metadata_api_check     = true
    skip_region_validation      = true
    skip_requesting_account_id  = true
    skip_s3_checksum            = true
  }
}
```

- The R2 key pair goes in the standard S3 environment variables. A read-only R2 token cannot take the lock,
  so read-only plans need `-lock=false`.
- **Version 5 renamed many resources** (`cloudflare_record` became `cloudflare_dns_record`) and turned many
  blocks into attributes. Most examples online are for version 4. Check the lock file first.
- Use API tokens with the fewest permissions, never the global key.
- **One owner for each Worker setting.** Terraform suits zones, DNS, rules, buckets and queues. Wrangler suits
  Worker code and its bindings. If both manage the same Worker, each deploy undoes the other.
- Terraform does not bundle Worker code. Build it first.
- Dashboard edits are reverted by the next apply. Import them or stop them.

## AWS

```hcl
resource "aws_s3_bucket" "exports" {
  bucket = "${var.environment}-example-exports"
}

resource "aws_s3_bucket_public_access_block" "exports" {
  bucket = aws_s3_bucket.exports.id

  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_versioning" "exports" {
  bucket = aws_s3_bucket.exports.id

  versioning_configuration {
    status = "Enabled"
  }
}
```

- Bucket settings are separate resources. Inline `versioning` or `acl` blocks on the bucket are an old
  pattern that still validates with only a warning.
- Build policies with `aws_iam_policy_document`. Name actions and resources; add conditions.
- Do not mix inline rules in `aws_security_group` with separate rule resources: they remove each other.
- The OIDC role's trust policy must check the audience **and** the repository and branch or environment.
- For databases set `deletion_protection`, keep a final snapshot, and know that changing some settings
  replaces the instance.
- Set `allowed_account_ids` on the provider so the wrong credentials fail at once.

## Google Cloud

```hcl
resource "google_storage_bucket" "exports" {
  name     = "${var.project_id}-exports"
  location = "EU"

  uniform_bucket_level_access = true
  public_access_prevention    = "enforced"

  versioning {
    enabled = true
  }
}
```

- **IAM resources differ in what they erase.** `*_iam_member` adds one grant. `*_iam_binding` owns every
  member of a role. `*_iam_policy` owns the whole policy and can lock everyone out. Default to `member`.
- Enable each API with `google_project_service`, and set `disable_on_destroy = false`.
- Use Workload Identity Federation, not service account keys. Restrict it to the repository.
- Many resources have their own `deletion_protection`. It must be turned off in one apply before the next
  one can delete.

## Azure

```hcl
provider "azurerm" {
  features {}

  subscription_id = var.subscription_id
}

resource "azurerm_storage_account" "exports" {
  name                     = "exampleexports"
  resource_group_name      = azurerm_resource_group.data.name
  location                 = azurerm_resource_group.data.location
  account_tier             = "Standard"
  account_replication_type = "ZRS"

  allow_nested_items_to_be_public = false
  shared_access_key_enabled       = false
  min_tls_version                 = "TLS1_2"
}
```

- Set `subscription_id` explicitly. It stops a plan against the wrong subscription.
- **Version 5 registers no resource providers by default.** List the ones you use in
  `resource_providers_to_register`, or the first apply in a new subscription fails. It also checks
  locations at apply time instead of plan time unless you turn validation back on.
- Deleting a resource group deletes everything in it. Keep data in its own group with a management lock.
- Prefer managed identities and Entra ID to keys, for the state backend too. With shared keys off, the
  provider needs `storage_use_azuread = true` for data operations.
- Key Vault and some other services keep deleted names reserved. Plan names with that in mind.
- `azapi` covers features `azurerm` does not have yet. Use it for the gap, not by default.
