# Progressive Retrieval and File Requests

Use this workflow when the AI cannot retrieve every repository file or the user cannot transfer the complete project.

## Retrieval order

1. Start from the NO Extension Kit README Minimum AI Contract.
2. Use available project evidence: repository overview, README, attachments, handover, inventory, user description.
3. Decide whether the current stage is planning or implementation.
4. For planning, proceed without files when safe.
5. For implementation, request or generate only the evidence needed for the proposed change.

## Project Inventory first

When an existing repository cannot be deeply inspected, offer a Project Inventory rather than requesting the whole project. The inventory should report:
- repository URL, branch, HEAD, clean/dirty state;
- top-level and relevant file tree;
- manifest location and basic IDs, if safely parseable;
- package/build scripts;
- GitHub workflows;
- release/update metadata;
- likely entry files;
- compatibility-sensitive artifacts;
- missing or inaccessible evidence.

Under Workflow C, generate one atomic inventory script on the development PC and return a compact text report to the AI.

## File Request protocol

After reviewing the inventory, request specific files using:
- exact path;
- required or useful status;
- reason the file is needed;
- acceptable alternative if unavailable.

Example:

- **Required:** `src/CSXS/manifest.xml` — confirms extension and bundle IDs plus supported host versions. Alternative: paste the manifest section containing those fields.
- **Required:** `src/jsx/host.jsx` — needed because the requested change affects Adobe-side operations.
- **Useful:** `package.json` — needed only if build/test commands must be changed.

Do not request CSS when the task is host logic, signing assets when the task is planning, or the entire repository when three files are sufficient.

## Missing source

Never infer file contents. Say whether evidence is:
- not present;
- not yet provided;
- visible by path but not retrievable;
- generated at build time;
- recoverable from an installed extension or package;
- genuinely lost and requiring a rebuild.
