# NO Extension Kit

**Adobe Extension Development System**  
**Build • Maintain • Recover • Release**

NO Extension Kit is a Git-first, AI-friendly system for Adobe extension work. It supports brand-new projects and existing extensions built with different architectures.

## Minimum AI Contract

If an AI assistant can retrieve only this README, this section is sufficient to begin safely. Deeper files improve the workflow but are not required for initial planning.

1. **Identify the task:** New Project, Existing Project / Adoption, Bug Fix, Recovery, Publish, or Release.
2. **Establish the Workflow Bridge:**
   - **A — Direct Workspace:** AI can access/edit the development workspace.
   - **B — File Transfer:** files or ZIPs can move to the development machine.
   - **C — Text Bridge:** only text can move; prefer one atomic Bootstrap / Update / Publish / Release script.
   - **D — Recovery / Limited Access:** source or tools are incomplete; inventory first.
   - **E — Help Me Choose:** ask a short preflight and choose the safest mode.
3. **Plan before implementation:** review architecture, project-specific IDs, data/compatibility contracts, test plan, delivery mode, and rollback.
4. **Wait for explicit approval:** do not implement until the user says “let’s go” or equivalent.
5. **Preserve compatibility:** never blindly replace existing bundle IDs, extension IDs, update URLs, saved-data formats, public APIs, expressions, signing setup, or pseudo-effect identities.
6. **Use the project as authority:** for an existing extension, its working source beats the generic starter. Do not force it into the starter’s folder structure.
7. **Keep the runtime gate:** static/build checks do not prove Adobe runtime behavior. Build/install Dev, then require the user’s real-host test before Publish or Release.
8. **Report real outcomes only:** stop after failure; never claim validation, commit, push, deployment, or release unless it actually succeeded.

## Progressive Retrieval

Do not demand an entire project by default and never invent missing source.

1. Use evidence already available from the repository, attachments, handover, or user description.
2. If source access is incomplete, request or generate a **Project Inventory** first.
3. Ask only for files needed for the current task and explain why each file is needed.
4. Missing files are acceptable; distinguish “not present” from “not retrieved.”
5. Under Workflow C, use a two-way Text Bridge:
   - **AI → development PC:** Bootstrap / Update / Publish / Release scripts.
   - **Development PC → AI:** inventory, status, diff, test, build, and error reports.
6. If deeper NO Extension Kit documents cannot be retrieved, continue safely from this Minimum AI Contract and request a deeper document only when the current task truly requires it.

### Existing extension: typical first evidence

Request only what the intended change requires. Common starting files are:

- `README.md` and `CHANGELOG.md` — current purpose, version, history.
- `CSXS/manifest.xml` — extension identity and supported Adobe hosts.
- `index.html` plus main panel JavaScript/CSS — panel UI and browser-side behavior.
- main `.jsx` / ExtendScript host file — Adobe-side operations.
- `package.json`, build tools, `.github/workflows/`, release/update metadata — only when build, maintenance, signing, publishing, or release work is relevant.

If repository contents cannot be inspected through chat, offer a Project Inventory script rather than asking the user to paste the full project.

## Existing Project Adoption

Before changing an independently built extension, produce a NO Extension Kit Adoption Report:

- **KEEP** — proven architecture or behavior that should remain.
- **ADD** — missing infrastructure that can be introduced safely.
- **INVESTIGATE** — uncertain areas requiring evidence.
- **DO NOT CHANGE YET** — compatibility-sensitive identities, data, contracts, or workflows.

Then propose staged, revertible changes and wait for approval.

## Everyday development loop

`Pull → Edit → Build Dev → Test in Adobe host → Commit → Push`

Pushing development source is not the same as releasing to users.

## Release loop

`Choose version → Prepare → Test release candidate → Commit/Push → Tag → CI Build/Sign → Install/test real package → Roll out`

A green CI run is not the final gate; the actual distributed package must be installed and smoke-tested.

## Documentation and starter

- `AI_START_HERE.md` — fuller AI routing and fallback rules.
- `docs/` — detailed new/existing/recovery/testing/release guidance.
- `templates/` — Adoption Report, Project Inventory, File Request, and release templates.
- `starter/` — sanitized CEP seed for new projects. It is not a compulsory architecture for existing projects.
- `site/` — human-friendly GitHub Pages front end.

Git is the source of truth. GitHub Pages is the human-friendly front door. Release ZIPs are versioned snapshots.
