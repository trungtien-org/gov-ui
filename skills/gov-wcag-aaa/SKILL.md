---
name: gov-wcag-aaa
description: Use when auditing WCAG 2.2 AA/AAA contrast, keyboard focus states (#FFDD00), ErrorSummary forms, or citizen font scaling in Gov UI.
---

# WCAG 2.2 AA/AAA & GOV.UK Accessibility Standard

1. Always place `<ErrorSummary errors={errors} autoFocus />` above public forms so validation failures immediately move focus to the summary box and link to each invalid field.
2. Expose citizen font scaling (`sm` = A-, `md` = A, `lg` = A+) via `<OfficialBanner />` or `<GovThemeBar />`.
3. Never strip `:focus-visible` outlines. In `civic-aaa`, preserve `#FFDD00` yellow fill + `3px solid #0B0C0C` underline.
4. Run `node skills/gov-wcag-aaa/scripts/check-contrast.mjs` to verify all theme token pairs meet WCAG AA (≥ 4.5:1) and AAA (≥ 7.0:1).
