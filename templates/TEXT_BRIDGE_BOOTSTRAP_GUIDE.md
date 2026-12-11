# Text Bridge Automation Guide for AI Assistants

Use this guide when Workflow C - Text Bridge is selected.

## Prefer a stage script over command-by-command instructions

Choose one stage:
- **Bootstrap** - reconstruct and establish a project.
- **Update** - apply a known change set to an existing clean repository.
- **Publish** - preserve validated work in Git/GitHub after runtime testing.
- **Release** - perform a validated version release after release preflight.

## Before generating any script

Capture:
- target OS and shell;
- repository/destination path;
- expected Git repository, branch and baseline commit when applicable;
- available tools and approved command wrappers (`npm.cmd` on restricted Windows PowerShell is valid);
- whether remote mutation is allowed;
- runtime testing that must remain a human gate;
- secrets that must be supplied through an approved secret store, never chat text.

## Required guardrails

1. Fail on an unexpected baseline rather than guessing.
2. Require a clean working tree before applying unrelated changes.
3. Never overwrite an unknown working project silently.
4. Never embed GitHub tokens, signing certificates or passwords.
5. Validate every expected file/change after writing.
6. Run available static/build checks and stop on failure.
7. Never label static validation as Adobe runtime validation.
8. Print a compact final report: baseline, changed files, validation, commit, push/release status, and next human action.

## Automation boundary for Adobe extensions

A normal application change should use two stages:

`UPDATE/BUILD DEV -> human Adobe runtime test -> PUBLISH`

A user release adds a third stage when needed:

`PUBLISH -> release-candidate test -> RELEASE`

This keeps the workflow low-friction without removing the QA step that only the real host application can prove.