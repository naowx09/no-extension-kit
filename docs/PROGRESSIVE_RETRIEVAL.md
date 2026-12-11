# Progressive Retrieval

The root README defines the operating behavior. This document adds detail but is not a prerequisite for Copilot planning.

## Do not request Kit internals as a workaround

If Copilot can read the root README but cannot retrieve deeper NO Extension Kit files, continue from the README. Do not ask the user to manually provide `AI_START_HERE.md`, Kit docs, `kit.json`, templates, or Starter files merely to satisfy the AI web reader.

A Kit artifact should be retrieved only when the current implementation step actually needs that artifact. Prefer retrieving it directly on the development/admin machine through Git/GitHub.

## Target-project source

When the target project cannot be deeply inspected:
1. use available repository/readme/handover evidence;
2. determine whether planning can proceed without source;
3. if implementation needs deeper evidence, offer a Project Inventory;
4. after inventory, request only exact target-project files required for the current task;
5. explain why each file is needed and give an alternative when possible;
6. never invent inaccessible source.

## Workflow C two-way bridge

If Workflow C is available, prefer:
- one atomic Project Inventory script on the development PC;
- one compact text report back to Copilot;
- then, if necessary, one atomic selected-file reporting script for the few files the task actually requires.

Do not ask the user to manually create a file tree or collect many files when the development machine can generate the report deterministically.
