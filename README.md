# NO Extension Kit

**Adobe Extension Development System**  
**Build • Maintain • Recover • Release**

NO Extension Kit is a Git-first, Copilot-friendly system for Adobe extension work. **This README is the primary operating manual for Copilot and humans.** If a Copilot chat can retrieve this repository page, it has enough Kit guidance to begin safely. It must not ask you to manually provide other NO Extension Kit files merely because its web reader cannot open them.

## 1. What are we doing?

Choose the task:
- **New Project** — plan and build a new extension.
- **Existing Project / Adoption** — inspect and improve an independently built extension without forcing Starter architecture.
- **Bug Fix** — reproduce, propose the smallest safe repair, build Dev, test, then publish.
- **Recovery** — inventory what survives before rebuilding or modernizing.
- **Publish** — preserve runtime-tested work in Git/GitHub.
- **Release** — version/tag/build/sign only after release-candidate testing.

## 2. How can we work?

Use the Workflow Bridge only when delivery becomes relevant:
- **A — Direct Workspace:** AI can access/edit the development workspace.
- **B — File Transfer:** files/ZIPs can move to the development machine.
- **C — Text Bridge:** only text can move. Prefer one atomic Bootstrap / Update / Publish / Release script and one compact report back.
- **D — Recovery / Limited Access:** source or tools are incomplete; inventory first.
- **E — Help Me Choose:** ask a short preflight and choose the safest mode.

Do not interrupt early product planning with environment questions when delivery is not yet relevant.

## 3. Plan first

Before implementation:
1. understand intended behavior and scope;
2. identify project-specific IDs, persistence/data contracts, compatibility risks, test plan, and rollback;
3. for an existing project, preserve working architecture unless there is a concrete reason to change it;
4. present the proposed plan;
5. wait for explicit approval such as **“let’s go.”**

## 4. Existing Project Adoption

Organize the review as:
- **KEEP** — proven architecture/behavior to preserve.
- **ADD** — missing infrastructure that can be introduced safely.
- **INVESTIGATE** — uncertain areas requiring evidence.
- **DO NOT CHANGE YET** — IDs, saved-data formats, release/update contracts, expressions, effect identities, or other compatibility-sensitive behavior.

Do not replace an existing project with the generic Starter just for consistency.

## 5. Source access: keep it simple

This README is enough to operate the Kit. **Do not ask the user to provide `AI_START_HERE.md`, Kit docs, `kit.json`, templates, or other NO Extension Kit internals simply because the AI web reader cannot retrieve them.**

Request a Kit artifact only when the current implementation step actually needs that artifact. The development/admin PC can obtain the real repository files through Git/GitHub even when Copilot cannot web-read them.

For a target extension, never invent missing source. If deeper source is required:
1. use whatever project evidence is already accessible;
2. if that is insufficient, create/request a compact **Project Inventory**;
3. ask only for the specific target-project files required for the current task, with a reason and an alternative where possible.

Typical target-project evidence may include `CSXS/manifest.xml`, the panel entry HTML/JavaScript, the main JSX/ExtendScript host file, `package.json`, build scripts, GitHub workflows, and release/update metadata — but request only what the current change actually needs.

### Workflow C is two-way

**Copilot → development PC:** one atomic Bootstrap / Update / Publish / Release script.  
**Development PC → Copilot:** compact Project Inventory / selected-file / status / diff / test / error report.

If Copilot cannot inspect an existing repository deeply and Workflow C is available, **offer one atomic Project Inventory script before asking the user to manually collect a file tree or many files.**

## 6. Development loop

`Pull → Edit → Build Dev → Test in the real Adobe host → Commit → Push`

Pushing development source is not the same as releasing to users. Static/build checks do not prove Adobe runtime behavior.

## 7. Release loop

`Choose version → Prepare → Test release candidate → Commit/Push → Tag → CI Build/Sign → Install/test real package → Roll out`

A green CI run is not the final gate. The actual distributed package must install and pass a production smoke test.

## 8. Automation rule

Text Bridge stage scripts must be atomic:

`preflight → perform work → validate → continue only if PASS → authorized commit/push/release → report the real result`

Scripts must stop after failure and must never claim success for steps that did not complete.

## 9. Deeper repository files

Deeper files remain useful as **actual artifacts and specialist references**, not mandatory web reading for Copilot:
- `starter/` — reusable source seed for a new project.
- `templates/` — standard report/checklist artifacts.
- `tools/` — deterministic automation/validation helpers.
- `.github/workflows/` — repository deployment/release automation.
- `docs/` — detailed engineering reference and advanced procedures.
- `AI_START_HERE.md` — optional expanded AI reference; this README remains the primary entry point.

When an implementation step needs one of these artifacts, retrieve it on the development machine from GitHub or use the relevant Workflow Bridge method.

## 10. Advanced compatibility-sensitive work

Some tasks require specialist evidence and real host testing. For After Effects pseudo effects, for example, preserve released identities, use deliberately short match names, manufacture authoritative presets in After Effects, remove custom registration for portability testing, and verify application/persistence/supported environments before release. Use the detailed procedure when a project actually contains pseudo effects.

## Simple Copilot prompts

### New project
> Use my NO Extension Kit: https://github.com/naowx09/no-extension-kit  
> I want to build [THING]. Follow the README, review the plan first, and do not implement until I say “let’s go”.

### Existing project
> Use my NO Extension Kit: https://github.com/naowx09/no-extension-kit  
> I want to continue [PROJECT/REPOSITORY]. Follow the README existing-project workflow. If deeper source is unavailable, use Project Inventory / selective retrieval rather than asking me for the whole repository. Review first and wait for “let’s go”.
