# NO Extension Kit

**Adobe Extension Development System**  
**Build • Maintain • Recover • Release**

NO Extension Kit is a Git-first, Copilot-first system for Adobe extension work. **This README is the single authoritative operating manual for Copilot and humans.** If Copilot can retrieve this repository page, it has enough Kit guidance to begin safely.

When older handovers, blueprints, cached pages, or historical documents conflict with this repository, **the current `main` README and the current target-project source win**. Historical material is context, not current operating authority.

## 1. What are we doing?

Choose the task:
- **New Project** — plan and build a new extension.
- **Existing Project / Adoption** — inspect and improve an independently built extension without forcing Starter architecture.
- **Bug Fix** — reproduce, propose the smallest safe repair, build Dev, test, then publish.
- **Recovery** — inventory what survives before rebuilding or modernizing.
- **Publish** — preserve runtime-tested work in Git/GitHub.
- **Release** — version/tag/build/sign only after release-candidate testing.

## 2. How can we work?

Choose the Workflow Bridge when delivery becomes relevant:
- **A — Direct Workspace:** AI can access/edit the development workspace.
- **B — File Transfer:** files or ZIPs can move to the development machine.
- **C — Text Bridge:** only text can move. Prefer one atomic script per stage and one compact report back.
- **D — Recovery / Limited Access:** source or tools are incomplete; inventory first.
- **E — Help Me Choose:** ask a short preflight and choose the safest mode.

Do not interrupt early product planning with environment questions when delivery is not yet relevant.

## 3. Plan first

Before implementation:
1. understand intended behavior and scope;
2. identify project-specific IDs, persistent-data contracts, compatibility risks, validation, rollback, and delivery mode;
3. for an existing project, preserve working architecture unless there is a concrete reason to change it;
4. present the proposed plan;
5. wait for explicit approval such as **“let’s go.”**

## 4. Existing Project Adoption

Organize findings as:
- **KEEP** — proven architecture/behavior to preserve.
- **ADD** — missing infrastructure that can be introduced safely.
- **INVESTIGATE** — uncertain areas requiring evidence.
- **DO NOT CHANGE YET** — IDs, saved-data formats, release/update contracts, expressions, effect identities, or other compatibility-sensitive behavior.

Do not replace an existing project with the generic Starter just for consistency.

## 5. Retrieving deeper files

**Do not ask the user to provide NO Extension Kit internals merely because Copilot cannot web-read them.** This README defines how the Kit operates.

First decide what kind of material is missing.

### A. NO Extension Kit artifact needed

Examples: `starter/`, a template, a deterministic tool, a specialist reference, or a GitHub workflow.

1. Name the exact artifact and why the implementation step needs it.
2. Prefer retrieving it directly on the development/admin PC from `https://github.com/naowx09/no-extension-kit` using Git/GitHub.
3. Bring its contents back into Copilot only when Copilot genuinely needs to reason about those contents.
4. Do not ask the user to manually shuttle Kit files simply because Copilot's web reader cannot open them.

### B. Target-extension source needed

Never invent unseen source and do not request the whole project by default.

Use this ladder:

`Public/project overview → Project Inventory → Selected Source Report → one additional specific file only if necessary`

#### Step 1 — Project Inventory

If deeper target-project source cannot be inspected, and source is actually needed, first offer a Project Inventory.

Under **Workflow C**, prefer one atomic PowerShell inventory script on the development/admin PC. The script may clone/pull the repository when appropriate, inspect it read-only, and write:

`NOEK_PROJECT_INVENTORY.txt`

The inventory should contain compact facts such as repository/branch/HEAD, clean/dirty state, relevant file tree, manifest path and safe identity metadata, build/test commands, GitHub workflows, release/update metadata, likely entry files, compatibility-sensitive artifacts, and evidence that is missing or inaccessible.

The user copies the single TXT report back into Copilot.

#### Step 2 — Selected Source Report

After reading the inventory, request only files needed for the current task. For each request give:
- exact path;
- why the file is required or useful;
- an acceptable alternative/excerpt if unavailable.

Under **Workflow C**, prefer one atomic collector script that produces:

`NOEK_SELECTED_SOURCE_REPORT.txt`

The report should contain only the requested text source files, clearly separated by path. The user copies this single TXT report back into Copilot.

#### Step 3 — Further evidence only when necessary

Request another file only when the selected source reveals a material dependency. Avoid expanding into the entire repository without a concrete reason.

### Standard Workflow C reports

Development/admin PC → Copilot:
- `NOEK_PROJECT_INVENTORY.txt`
- `NOEK_SELECTED_SOURCE_REPORT.txt`
- `NOEK_GIT_REPORT.txt`
- `NOEK_BUILD_REPORT.txt`
- `NOEK_TEST_REPORT.txt`
- `NOEK_ERROR_REPORT.txt`

Copilot → development/admin PC:
- **BOOTSTRAP** — establish/reconstruct a project.
- **INVENTORY / COLLECT SOURCE** — gather compact evidence for Copilot.
- **UPDATE** — apply an approved change and validate it.
- **PUBLISH** — commit/push only after required runtime testing.
- **RELEASE** — version/tag/release only after release preflight.

### Binary and specialist artifacts

Do not dump arbitrary binary data into text reports. Report path, type, size, SHA256, and related schema/source unless a verified binary transport is explicitly needed. Specialist artifacts such as After Effects FFX presets require their own manufacture and runtime validation procedure.

## 6. Development loop

`Pull → Edit → Build Dev → Test in the real Adobe host → Commit → Push`

Pushing development source is not the same as releasing to users. Static/build checks do not prove Adobe runtime behavior.

## 7. Release loop

`Choose version → Prepare → Test release candidate → Commit/Push → Tag → CI Build/Sign → Install/test real package → Roll out`

A green CI run is not the final gate. The actual distributed package must install and pass a production smoke test.

## 8. Atomic automation rule

Text Bridge stage scripts must execute as one controlled stage:

`preflight → perform work → validate → continue only if PASS → authorized commit/push/release → report the real result`

Scripts must stop after failure and never claim success for downstream steps that did not complete.

## 9. Repository structure

Deeper files are **artifacts and specialist references**, not mandatory Copilot web reading:
- `starter/` — reusable source seed for a new project.
- `templates/` — standard reports/checklists.
- `tools/` — deterministic automation/validation helpers.
- `.github/workflows/` — deployment/release automation.
- `docs/` — detailed engineering reference and advanced procedures.
- `site/` — human-friendly GitHub Pages front end.

When implementation needs one of these, retrieve the artifact on the development machine from GitHub or use the appropriate Workflow Bridge.

## 10. Advanced compatibility-sensitive work

Some tasks require specialist evidence and real-host testing. For After Effects pseudo effects, preserve released identities, keep match names deliberately short, manufacture authoritative presets in After Effects, remove custom registration for portability testing, and verify application, persistence, and supported environments before release. Use the specialist reference only when the target project actually contains pseudo effects.

## Simple Copilot prompts

### New project
> Use my NO Extension Kit: https://github.com/naowx09/no-extension-kit  
> I want to build [THING]. Follow the README, review the plan first, and do not implement until I say “let’s go”.

### Existing project
> Use my NO Extension Kit: https://github.com/naowx09/no-extension-kit  
> I want to continue [PROJECT/REPOSITORY]. Follow the README existing-project workflow. If deeper source is unavailable, use the retrieval ladder and Workflow C automation rather than asking me for the whole repository. Review first and wait for “let’s go”.
