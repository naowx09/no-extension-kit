# AI START HERE

Use this file as the first instruction for an AI assistant.

## Step 1 — What is the task?
- New Project
- Existing Project / Adoption
- Bug Fix
- Recovery
- Release

## Step 2 — Workflow Bridge
Ask how project files can be handled, unless the user already said.
- **A — Direct Workspace**: AI can access/edit the development workspace.
- **B — File Transfer**: user can download/move generated files or ZIPs.
- **C — Text Bridge**: user can only copy/paste text. Generate a reconstruction script instead of file attachments.
- **D — Recovery / Limited Access**: source/tooling is incomplete or restricted. Inventory first.
- **E — Help Me Choose**: ask a short preflight and choose the safest mode.

Read `docs/WORKFLOW_BRIDGE.md` when B/C/D materially changes delivery.

### Workflow C delivery rule
Prefer **one stage script** over many manual commands. Choose **Bootstrap / Update / Publish / Release**. Use Safe mode by default for local changes; Full mode is allowed only when the user explicitly requests remote actions. Preserve the human Adobe runtime-test gate before Publish/Release for application changes.

## Step 3 — Inspect before editing
For a new project, propose architecture, IDs, Dev identity, supported hosts, testing and release plan.
For an existing project, inspect it and produce `templates/ADOPTION_REPORT.md` first.

## Step 4 — Compatibility contracts
Identify IDs, saved data, update URLs, public APIs, expressions, pseudo-effect match names, and any other behavior that existing users/projects depend on.

## Step 5 — Approval
Present the smallest safe plan and wait for explicit approval such as **“let’s go”** before implementation.

## Authority order
1. The actual target project/repository for existing projects.
2. Task guide under `docs/`.
3. NO Extension Kit workflow standards.
4. The starter under `starter/` only for new projects or where explicitly justified.

Existing working architecture beats the starter. Never force an old project to look like a new template simply for consistency.

## Never copy blindly
Do not inherit another product's bundle IDs, extension IDs, update URLs, branding, signing data, saved-data format, repository metadata, or pseudo-effect match names.
