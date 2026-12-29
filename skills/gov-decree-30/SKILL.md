---
name: gov-decree-30
description: Use when rendering Vietnamese official administrative documents compliant with Decree 30/2020/ND-CP and CA digital signature stamps.
---

# Nghị định 30/2020/NĐ-CP & Chữ ký số CA

1. Use `<OfficialDocumentViewer />` with `data-gov-theme="decree-doc"` for official decisions, notices, and dispatches.
2. Required Decree 30 elements:
   - Right header: `CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM` + `Độc lập - Tự do - Hạnh phúc` + solid rule + italic place & date.
   - Left header: Parent agency + Bold issuing agency + `Số: <num>/<TYPE>-<AGENCY>`.
   - Body: Document type + bold subject + justified paragraphs (`Source Serif 4` / `Times New Roman`).
   - Footer: Left `Nơi nhận:` list + Right signer authority + `<DigitalSignatureBadge />` (CA provider, signer, timestamp).
3. Run `node skills/gov-decree-30/scripts/check-decree30.mjs` to verify Decree 30 elements in `official-document-viewer.tsx`.
