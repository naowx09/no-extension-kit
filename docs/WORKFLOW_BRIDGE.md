# Workflow Bridge

Choose: **A Direct Workspace**, **B File Transfer**, **C Text Bridge**, **D Recovery/Limited**, or **E Help Me Choose**.

## Environment preflight
Ask only for tools relevant to delivery: OS/shell, Git, Node/npm, GitHub access/CLI, Adobe host, permissions, internet and organization restrictions.

Do not weaken security policy merely for convenience. If PowerShell blocks `npm.ps1` but `npm.cmd` works, use `npm.cmd`.

## C — Text Bridge
Deliver a reconstruction script for the target machine rather than downloadable files. Prefer PowerShell on Windows, Bash on macOS/Linux, or Python as a fallback.

Bootstrap requirements:
- state destination;
- create directories deliberately;
- guard against unintended overwrite;
- no credentials, certificates, tokens or private keys;
- write deterministic text;
- validate required files/content;
- run available syntax/static checks;
- stop on errors;
- distinguish static from runtime validation;
- provide checksums when useful;
- keep manual commands one-line when the user requests it.

Delivery: `AI → bootstrap text → copy/paste → target PC → reconstruct → validate → Git/build/test`.

This module is shared NO Kit infrastructure and can be reused by future NO HTML Kit / NO Script Kit projects.
