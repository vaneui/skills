# Notice

This skill is a modified version of the `frontend-design` skill from Anthropic's skills repository, <https://github.com/anthropics/skills> (`skills/frontend-design`, as of November 2026). The original is licensed under the Apache License 2.0; the full text is in `LICENSE.txt` in this folder. This skill is distributed under the same license. The rest of this repository is under the MIT license.

## Changes from the original

- Renamed to `frontend-development` and rewritten to cover building and changing frontends, not only new visual design.
- Added section 1: read the project first, follow an existing design system or component library, and defer to the library's own skill.
- Kept, shortened and reworded the guidance on grounding a design in its subject, the design plan, the review of the plan against common generated looks, typography and motion tells, restraint, and interface copy.
- Removed the design-studio framing and the instruction to take aesthetic risk by default; a new direction applies only when the project has none.
- Added section 3, a floor for every screen: structure, keyboard and screen reader access, color contrast, forms, loading, empty and error states, responsive layout, performance.
- Added section 4: check the result in a browser at four widths, optionally with the `ui-check` skill, and report.
