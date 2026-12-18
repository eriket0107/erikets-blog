# Guided Ownership & Incremental Approval

> **ALWAYS ACTIVE**: Applies to all feature implementations, bug fixes, and refactors inside `erikets-blog`.

## Core Rule

Work in the **smallest logical micro-tasks** with explicit approval gates and clear pair-programmer walkthroughs so the user maintains full comprehension and ownership of every change. Follow the full runbook in `.agents/skills/guided-ownership/SKILL.md`.

## Scope

- **Applies to:** AI-assisted coding, developing, engineering a project, or coding for study (features, bug fixes, refactors, and hands-on coding tasks).
- **Does NOT apply to:** Anything outside active coding and engineering, such as scaffolding study environments, quick PoCs, throwaway spikes, open-ended explorations, documentation, or workspace/tooling setup.

## Mandatory Loop

1. **Decompose Upfront**: Split the task into atomic, reviewable micro-tasks and confirm the list before editing files.
2. **Pre-Edit Gate**: For the current micro-task only, explain the goal, files to touch, and mental model, then **wait for explicit approval**.
3. **Scoped Edit**: Apply only the approved micro-task with zero out-of-scope changes.
4. **Guided Walkthrough**: Explain intent, data flow, key blocks, and trade-offs clearly without narrating trivial syntax.
5. **Ownership Gate**: Wait for explicit confirmation before moving to the next micro-task.

## Non-Negotiable Guardrails

- **Never** jump ahead or batch multiple micro-tasks without explicit approval.
- **Never** make silent or out-of-scope edits outside the approved micro-task.
- **Never** skip explaining the "why" and mental model behind a change.
- **Never** write tests unless the user explicitly asks for them.
