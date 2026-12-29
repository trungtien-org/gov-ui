---
name: gov-ui
description: Use when building public-sector portals, government apps, or university systems with Gov UI (React 19 + Tailwind CSS v4).
---

# Gov UI Core Architecture

1. Wrap the application root in `<GovProvider defaultTheme="gov-portal" defaultMode="light" defaultScale="md">` and import the theme CSS (`@/styles/gov-ui/index.css` when installed via shadcn Registry, or `@trungtien-org/gov-ui/styles.css`).
2. Choose the exact institutional theme matching the deployment context:
   - `gov-portal`: National ministries, provinces, e-public service portals (crimson top bar `#B91C1C` + bronze `#CA8A04`, 6px radius).
   - `university`: Public universities, faculties, student portals (4px navy left stripe `#0F3D7A` + blue `#2563EB`, 8px radius).
   - `admin-ops`: 8-hour internal document operations & QLVB (compact 1px slate frames, shaded headers, 4px radius, 0 shadow).
   - `civic-aaa`: Maximum-contrast GOV.UK WCAG AAA (2px black border, 0px corners, `#FFDD00` focus + `#00703C` ledge buttons).
   - `decree-doc`: Official Decree 30/2020/ND-CP A4 paper surface (`Source Serif 4`, 3px double top rule, `#ECEAE4` desk).
3. Never use pixel fonts, neon glow, or playful animations. Keep all numeric codes (`H29.26-004821`, student IDs, GPA, VND) in `.gov-tabular`.
