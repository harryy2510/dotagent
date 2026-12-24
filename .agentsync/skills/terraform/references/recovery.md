# Recovery

The user runs every command here. Give one step at a time and read its output before the next.

## The plan wants to replace or destroy something

1. Stop. Find the line marked `forces replacement`: it names the attribute.
2. Pick the cause:
   - **The address changed** (rename, module move, list index): add a `moved` block.
   - **Someone changed it by hand:** decide which side is right, then update the code or accept the revert.
   - **A provider upgrade changed a default:** set the old value explicitly.
   - **The change truly needs a replacement:** move the data first. Create the new one, copy, switch, then
     remove the old one in a later change.
3. Plan again until only what you intended is left.

## The plan wants to create everything

Terraform is looking at the wrong or an empty state. Check the directory, workspace, backend key, account
and credentials. **Do not apply, and do not destroy to clean up.** If the state is really gone, restore an
earlier version of the state object, then plan.

## State is locked

Someone may be applying right now. Find the run named in the lock message. Only when it has certainly ended,
unlock with that exact lock ID. Never pass `-lock=false` to get past it.

## An apply failed halfway

Terraform recorded what it finished. Fix the cause and plan again; the new plan is what remains. A resource
marked tainted will be replaced, so check whether it holds data first. If state could not be saved,
Terraform wrote `errored.tfstate`: keep it safe, because it is the only record, and push it back.

## Something was deleted outside Terraform

A plan shows it as a create. If it should exist, restore the data first; an empty replacement looks healthy
and is not.

## Upgrades

1. One thing at a time: the tool, or one provider, one major.
2. Read the upgrade guide. List each change that touches this code.
3. Upgrade in the least important environment. The plan should be empty.
4. State written by a newer version often cannot be read by an older one. Know which state version to restore
   before you start.

## Terraform to OpenTofu, or back

Follow the official guide for the exact versions. Back up state, remove features the other side lacks,
initialise, and accept the move only when the plan is empty. Move all configurations that read each other's
state together.
