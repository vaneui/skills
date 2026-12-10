# Web UI by VaneUI

Skills for building web interfaces in any framework or component library.

- **Skill `frontend-development`**: builds and changes frontends. It follows the project's design system, or picks a specific direction for new UI, then builds to a floor of semantic HTML, keyboard access, contrast, loading, empty and error states, performance and clear copy. Based on Anthropic's `frontend-design` skill, under the Apache License 2.0 (see its `LICENSE.txt` and `NOTICE.md`).
- **Skill `responsive-layout`**: lays out screens that hold up at phone, tablet and desktop widths, with eight screen patterns sketched at desktop and phone width.
- **Skill `ui-check`**: opens a page in a real browser at 360, 768, 1024 and 1280px, saves screenshots and reports layout and accessibility problems. Needs Playwright in the project (`npm install --save-dev playwright`).

Install:

```
/plugin marketplace add vaneui/skills
/plugin install vaneui-web@vaneui
```

Other agents can install the skills with `npx skills add vaneui/skills --skill frontend-development responsive-layout ui-check`.
