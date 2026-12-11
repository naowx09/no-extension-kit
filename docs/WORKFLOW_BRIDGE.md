# NO Kit Workflow Bridge

Before deciding how to deliver files or code, establish what can move between the AI/chat environment and the machine that will actually build the project.

## Choose the working mode

- **A - Direct Workspace**: the AI can directly access or edit the development workspace.
- **B - File Transfer**: generated files or ZIPs can be downloaded and moved to the development machine.
- **C - Text Bridge**: files cannot be transferred, but text can be copied and pasted. Deliver a reconstruction or update script instead of many file attachments.
- **D - Recovery / Limited Access**: source or tooling is incomplete or restricted. Inventory before implementation.
- **E - Help Me Choose**: ask a short environment preflight and choose the safest mode.

If the user already states a mode, use it. Do not repeatedly ask once the practical workflow is known.

## Environment preflight

Ask only for tools that matter to the selected workflow: operating system/shell, Git, Node/npm when required, GitHub access/CLI, Adobe host/version, permissions, internet access, and organization restrictions.

Do not weaken a security policy merely for convenience. Example: if PowerShell blocks `npm.ps1` but `npm.cmd` is available, use `npm.cmd` rather than changing the execution policy.

# Mode C - Text Bridge

The default goal is **one transfer and one script**, not a conversation full of tiny shell commands.

## Standard Text Bridge outputs

### 1. BOOTSTRAP
Use for a new project, a lost local checkout, or a new development machine.

One bootstrap script should, when safe and explicitly requested:
`preflight -> reconstruct -> validate -> initialize Git -> commit -> create/connect remote -> push -> report`

### 2. UPDATE
Use for an existing repository that needs a known set of source/documentation changes.

One update script should:
`verify expected repo/commit -> require clean tree -> back up or rely on clean Git baseline -> apply all edits -> run static/build checks -> show result`

In **Full** mode it may also commit and push when the user explicitly requested that action.

### 3. PUBLISH
Use after the user has completed required runtime testing.

A publish script may:
`verify expected tested commit/state -> commit if appropriate -> push -> verify remote`

It must not pretend the application was runtime-tested.

### 4. RELEASE
Use only after release-candidate runtime testing passes.

A release script may:
`verify release preflight -> version/release prep -> commit/push -> tag -> trigger CI/release -> report`

Tagging or publishing must be explicit because these are consequential operations.

## Safe vs Full automation

- **Safe mode**: automate local reconstruction/update/validation, then stop before remote mutation.
- **Full mode**: may commit/push/create remote/configure deployment only when the user explicitly asks for end-to-end automation and all preflight checks pass.

For extension application changes, preserve one human QA gate:
`UPDATE/BUILD DEV -> USER TESTS IN ADOBE HOST -> PUBLISH/RELEASE`

Static checks never substitute for the Adobe runtime test.

## Text Bridge script requirements

- prefer one self-contained script per stage;
- state destination and expected baseline clearly;
- refuse an unexpected Git repository, commit, remote, or dirty working tree;
- create/modify only agreed files;
- never embed credentials, certificates, private keys or tokens;
- use text-safe source and deterministic encoding;
- run available syntax/static/build checks;
- stop on failure and print actionable messages;
- use checksums for important reconstructed packages when useful;
- distinguish static validation from runtime validation;
- keep manual commands one-line when requested;
- do not lower execution policy when a safe executable wrapper works.

## Shared NO Kit standard

Workflow Bridge is reusable infrastructure. Future NO HTML Kit, NO Script Kit, or other NO Kits should keep the same A/B/C/D/E selection and Bootstrap/Update/Publish/Release model while changing project-specific checks.