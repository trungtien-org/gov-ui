---
name: gov-public-service-flow
description: Use when implementing e-Government online dossier submission, VNeID SSO authentication, Check Answers, and SLA status tracking.
---

# One-Stop Public Service Flow

1. Always lead with `<OfficialBanner />` (`.gov.vn` / `.edu.vn` HTTPS verification + `A-/A/A+`) and close with `<GovIdentifier />`.
2. Use `<PublicServiceWizard />` for 4-step transactional flows (Select Procedure → Declaration with `<ErrorSummary />` → `<FileDropzone />` → `<CheckAnswers />` & receipt code `H29.26-XXXXXX`).
3. Pair `<VneidSsoAuthCard />` with `<DossierStatusTracker />` and `<DossierTimeline />` for end-to-end citizen transparency.
