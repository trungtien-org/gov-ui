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
    surfaceNoteVi: "Dải tiêu đề đỏ thẫm #B91C1C + chỉ vàng đồng #CA8A04, bo 6px",
    surfaceNoteEn: "National crimson #B91C1C top bar + bronze #CA8A04 hairline, 6px radius",
    primaryHex: "#B91C1C",
    accentHex: "#CA8A04",
    bgHex: "#F8F9FA",
    wcagTarget: "AA+",
  },
  university: {
    id: "university",
    code: "02",
    labelVi: "Cổng Đại học",
    labelEn: "University Academic",
    taglineVi: "Trường Đại học, Viện nghiên cứu & Đào tạo",
    taglineEn: "Universities, Research Institutes & Academic Portals",
    surfaceNoteVi: "Dải navy dọc cạnh trái 4px (#0F3D7A) + lam tri thức #2563EB, bo 8px",
    surfaceNoteEn: "4px academic navy left stripe (#0F3D7A) + blue #2563EB, 8px radius",
    primaryHex: "#0F3D7A",
    accentHex: "#D97706",
    bgHex: "#F4F7FC",
    wcagTarget: "AA+",
  },
  "admin-ops": {
    id: "admin-ops",
    code: "03",
    labelVi: "Quản trị Nội bộ",
    labelEn: "Admin Operations",
    taglineVi: "Văn thư, QLVB & Điều hành 8 giờ/ngày",
    taglineEn: "Document Ops, Registry & High-Density Workflows",
    surfaceNoteVi: "Mật độ cao, viền 1px sắc nét, bo 4px, header xám slate, 0 bóng thừa",
    surfaceNoteEn: "Compact density, crisp 1px slate borders, 4px radius, shaded panel headers",
    primaryHex: "#1E3A5F",
    accentHex: "#0284C7",
    bgHex: "#F1F5F9",
    wcagTarget: "AA+",
  },
  "civic-aaa": {
    id: "civic-aaa",
    code: "04",
    labelVi: "Tiếp cận AAA",
    labelEn: "Civic WCAG AAA",
    taglineVi: "Chuẩn GOV.UK tương phản cực đại cho mọi công dân",
    taglineEn: "GOV.UK maximum-contrast accessibility standard",
    surfaceNoteVi: "Viền đen 2px, bo 0px, focus vàng #FFDD00 + nút xanh lá #00703C cạnh 3D",
    surfaceNoteEn: "2px black borders, 0px corners, #FFDD00 focus ring + #00703C ledge button",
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
    taglineVi: "Thể thức Nghị định 30/2020/NĐ-CP & Biểu mẫu in A4",
    taglineEn: "Official Decree 30/2020/ND-CP & Print-Ready A4 Forms",
    surfaceNoteVi: "Tờ giấy trắng A4 trên bàn hành chính #ECEAE4, Serif + kẻ đôi 3px + dấu đỏ CA",
    surfaceNoteEn: "White A4 sheet on #ECEAE4 desk, Source Serif 4 + 3px double rule + red CA seal",
    primaryHex: "#1E293B",
    accentHex: "#B91C1C",
    bgHex: "#ECEAE4",
    wcagTarget: "AAA",
  },
};
