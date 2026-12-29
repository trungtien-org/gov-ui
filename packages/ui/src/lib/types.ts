export type GovTheme =
  | "gov-portal"
  | "university"
  | "admin-ops"
  | "civic-aaa"
  | "decree-doc";

export type GovMode = "light" | "dark";

export type GovScale = "sm" | "md" | "lg";

export type GovTarget = "root" | "self";

export const GOV_THEMES: readonly GovTheme[] = [
  "gov-portal",
  "university",
  "admin-ops",
  "civic-aaa",
  "decree-doc",
] as const;

export const GOV_MODES: readonly GovMode[] = ["light", "dark"] as const;

export const GOV_SCALES: readonly GovScale[] = ["sm", "md", "lg"] as const;

export interface GovThemeMeta {
  id: GovTheme;
  code: string;
  labelVi: string;
  labelEn: string;
  taglineVi: string;
  taglineEn: string;
  surfaceNoteVi: string;
  surfaceNoteEn: string;
  primaryHex: string;
  accentHex: string;
  bgHex: string;
  wcagTarget: "AA+" | "AAA";
}

export const GOV_THEME_META: Record<GovTheme, GovThemeMeta> = {
  "gov-portal": {
    id: "gov-portal",
    code: "01",
    labelVi: "Cổng Dịch vụ công",
    labelEn: "Government Portal",
    taglineVi: "Bộ ngành, UBND & Một cửa điện tử",
    taglineEn: "Ministries, Provinces & E-Public Services",
    surfaceNoteVi: "Giấy trắng ấm OKLCH, viền hairline trung tính, 1 accent đỏ son #B42318, bo 8px / 6px",
    surfaceNoteEn: "Pure warm paper OKLCH, quiet neutral hairlines, single crimson #B42318 accent, 8/6px radius",
    primaryHex: "#B42318",
    accentHex: "#B8860B",
    bgHex: "#FCFCFB",
    wcagTarget: "AA+",
  },
  university: {
    id: "university",
    code: "02",
    labelVi: "Cổng Đại học",
    labelEn: "University Academic",
    taglineVi: "Trường Đại học, Viện nghiên cứu & Đào tạo",
    taglineEn: "Universities, Research Institutes & Academic Portals",
    surfaceNoteVi: "Nền lam lạnh tinh khiết OKLCH, bo thoáng 12px / 8px, accent xanh học thuật #1D4ED8",
    surfaceNoteEn: "Cool alabaster OKLCH canvas, airy 12/8px radii, academic cobalt #1D4ED8 accent",
    primaryHex: "#1D4ED8",
    accentHex: "#D97706",
    bgHex: "#F7F9FC",
    wcagTarget: "AA+",
  },
  "admin-ops": {
    id: "admin-ops",
    code: "03",
    labelVi: "Quản trị Nội bộ",
    labelEn: "Admin Operations",
    taglineVi: "Văn thư, QLVB & Điều hành 8 giờ/ngày",
    taglineEn: "Document Ops, Registry & High-Density Workflows",
    surfaceNoteVi: "Mật độ cao (bảng 32px, nút 28px), nền slate trầm tĩnh, bo 6px / 4px, 0 bóng đổ",
    surfaceNoteEn: "High-density workbench (32px rows, 28px controls), cool slate, 6/4px corners, zero shadow",
    primaryHex: "#1E3A5F",
    accentHex: "#0284C7",
    bgHex: "#F4F6F9",
    wcagTarget: "AA+",
  },
  "civic-aaa": {
    id: "civic-aaa",
    code: "04",
    labelVi: "Tiếp cận AAA",
    labelEn: "Civic WCAG AAA",
    taglineVi: "Chuẩn GOV.UK tương phản cực đại 19.6:1",
    taglineEn: "GOV.UK maximum-contrast accessibility standard",
    surfaceNoteVi: "Đơn sắc #FFFFFF / #0B0C0C, góc sắc 0–2px, viền đen 2px, focus #FFDD00 & nút xanh #00703C",
    surfaceNoteEn: "Monochrome #FFFFFF / #0B0C0C, sharp 0-2px corners, 2px ink border, #FFDD00 focus & #00703C CTA",
    primaryHex: "#00703C",
    accentHex: "#FFDD00",
    bgHex: "#FFFFFF",
    wcagTarget: "AAA",
  },
  "decree-doc": {
    id: "decree-doc",
    code: "05",
    labelVi: "Văn bản NĐ30",
    labelEn: "Decree A4 Document",
    taglineVi: "Thể thức Nghị định 30/2020/NĐ-CP & In A4",
    taglineEn: "Official Decree 30/2020/ND-CP & Print-Ready A4 Forms",
    surfaceNoteVi: "Nền đá vôi ấm OKLCH, tiêu đề Source Serif 4, bo 4px, kẻ đôi pháp quy & dấu đỏ CA tiết chế",
    surfaceNoteEn: "Warm limestone OKLCH canvas, Source Serif 4 headings, 4px corners, archival rules & CA seal",
    primaryHex: "#1E293B",
    accentHex: "#B42318",
    bgHex: "#F4F1EA",
    wcagTarget: "AAA",
  },
};
