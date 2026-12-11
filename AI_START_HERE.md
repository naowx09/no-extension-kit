# AI START HERE

Use NO Extension Kit as the development and release standard for Adobe extension work.

## Retrieval fallback

The root `README.md` contains the **Minimum AI Contract** and is sufficient to begin safely when deeper GitHub files cannot be retrieved. Do not block initial planning merely because this file or another linked document was unavailable in a different environment.

When deeper material is unavailable:
1. continue from the README contract;
2. state what could and could not be retrieved;
3. use Progressive Retrieval;
4. request only evidence required for the current stage;
5. never invent missing source.

## Route the task

Choose one:
- New Project
- Existing Project / Adoption
- Bug Fix
- Recovery
- Publish
- Release

## Choose the Workflow Bridge

- **A — Direct Workspace**
- **B — File Transfer**
- **C — Text Bridge**
- **D — Recovery / Limited Access**
- **E — Help Me Choose**

If the user already established the mode, use it without asking again.

### Workflow C delivery rule

Prefer one atomic stage script over many manual commands:
- **Bootstrap** — reconstruct and establish a project.
- **Update** — apply a known change and validate it.
- **Publish** — commit/push only after required runtime testing.
- **Release** — version/tag/release only after release preflight.

Use Safe mode by default. Full mode may perform remote mutations only when explicitly authorized. Every script must preflight, perform work, validate, stop on failure, continue only after PASS, perform authorized Git/remote actions, and report actual results.

## Progressive Retrieval

For an existing project:
1. inspect available repository/files first;
2. if deep access fails, offer a Project Inventory script/report;
3. request only files needed for the present task;
4. explain the reason for each requested file;
5. distinguish absent files from inaccessible files;
6. never demand the complete project unless the task genuinely requires it.

Use `templates/PROJECT_INVENTORY.md` and `templates/FILE_REQUEST.md` where useful.

## Before implementation

For a new project, propose architecture, project-specific IDs, Dev identity, supported hosts, persistence/compatibility contracts, testing, delivery mode, and release approach.

For an existing project, produce `templates/ADOPTION_REPORT.md` with KEEP / ADD / INVESTIGATE / DO NOT CHANGE YET.

Present the smallest safe plan and wait for explicit approval such as **“let’s go.”**

## Authority order

1. Existing target project source and released compatibility contracts.
2. Root README Minimum AI Contract.
3. Task-specific files under `docs/`.
4. Generic starter only for new projects or when explicitly justified.

Never copy another product’s IDs, URLs, branding, signing data, stored-data contract, repository metadata, or pseudo-effect identities.
