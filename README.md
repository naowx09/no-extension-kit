# NO Extension Kit
**Adobe Extension Development System**  
**Build • Maintain • Recover • Release**

NO Extension Kit is a Git-first, AI-friendly system for Adobe extension work. It supports both brand-new projects and existing extensions built with different architectures.

## Start here
1. Read `AI_START_HERE.md`.
2. Choose the task: new, existing/adopt, bug fix, recovery, or release.
3. Choose the Workflow Bridge mode: A Direct, B File Transfer, C Text Bridge, D Recovery/Limited, or E Help Me Choose.

## Everyday loop
`Pull → Edit → Build Dev → Test → Commit → Push`

## Release loop
`Choose version → Prepare → Test → Commit/Push → Tag → CI Build/Sign → Test real package → Roll out`

Git is the source of truth. GitHub Pages is the friendly front door. Release ZIPs are snapshots.

## Text Bridge one-script automation

Workflow C supports **Bootstrap**, **Update**, **Publish**, and **Release** stage scripts so text-only users can normally transfer one script and run one command instead of following many small shell steps. Runtime testing in the real Adobe host remains a deliberate human gate for application changes.
