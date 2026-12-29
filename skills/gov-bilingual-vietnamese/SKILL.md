---
name: gov-bilingual-vietnamese
description: Use when writing Vietnamese-first bilingual VI/EN interfaces and verifying proper Vietnamese diacritics and typography in Gov UI.
---

# Vietnamese-First Bilingual Typography

1. Default language for institutional portals is Vietnamese (`lang="vi"`) with an explicit VI/EN toggle.
2. Load `Be Vietnam Pro` (UI Sans), `Source Serif 4` (Decree 30 Serif), and `IBM Plex Mono` (codes) so stacked Vietnamese diacritics (`ắ, ặ, ệ, ộ, ứ, ự`) never clip.
3. Run `node skills/gov-bilingual-vietnamese/scripts/check-vietnamese.mjs` to check UTF-8 NFC normalization and Vietnamese copy coverage.
