# PowerShell Automation Pattern

For Windows Text Bridge sessions, prefer a single `.ps1` script that verifies the expected repository and baseline, applies the entire agreed change, validates it, and optionally commits/pushes in Full mode.

## Repository updater contract

A robust updater should check:
- expected repository path;
- expected Git HEAD or other stable baseline;
- clean working tree;
- expected `origin` remote;
- current prerequisites such as Git, Node and `npm.cmd`;
- success of project validation before committing;
- success of commit/push before reporting completion.

Do not use `Set-ExecutionPolicy` to permanently weaken policy. If script-file execution is blocked by organization policy, use an approved execution route or run the script content through an allowed PowerShell session. Do not bypass institutional controls without authorization.