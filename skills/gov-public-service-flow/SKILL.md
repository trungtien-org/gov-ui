---
name: gov-public-service-flow
description: Use when implementing e-Government online dossier submission, citizen SSO authentication, Check Answers, and SLA status tracking.
---

# One-Stop Public Service Flow

1. Always lead with `<OfficialBanner />` (example domain `coquan-mau.example.vn` in demos; replace with your real institutional domain in production + `A-/A/A+`) and close with `<GovIdentifier />`.
2. Use `<PublicServiceWizard />` for 4-step transactional flows (Select Procedure → Declaration with `<ErrorSummary />` → `<FileDropzone />` → `<CheckAnswers />` & receipt code `H29.26-XXXXXX`).
3. Pair `<VneidSsoAuthCard />` with `<DossierStatusTracker />` and `<DossierTimeline />` for end-to-end citizen transparency. Always use fictional/example data in demos and never impersonate real government portals.
