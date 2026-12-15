# Working agreement
- Read docs/SPEC.md and everything in src/content before changing code. The spec wins over assumptions.
- Never invent facts, metrics, dates, links or client details. When something is missing, write "<TBF by MC>" and add it to the open items in the PR description.
- One phase per branch. Keep pull requests small and describe which FR and NFR ids they cover.
- Before saying a task is done, run lint, typecheck, unit tests and build, and report the results.
- Prefer platform features (<dialog>, CSS custom properties) over new dependencies. Ask before adding a dependency.
- Accessibility is part of done: keyboard works, axe is clean, focus is visible.
- Never publish personal identifiers or client names.

# Content to fill later
These ship as `<SOON>` ("To be updated soon") until Michelle supplies them:
- `projects.json` › DEF CON (`defcon`) › `result`
- `projects.json` › Chicago transit capstone (`chicago-transit`) › `approach`
