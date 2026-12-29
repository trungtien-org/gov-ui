export type Locale = "vi" | "en";

export type SectionId =
  | "overview"
  | "components"
  | "blocks"
  | "studios"
  | "templates"
  | "icons"
  | "ai";

export const COPY = {
  vi: {
    brandSub: "Hệ thống Giao diện Chuẩn mực cho Đại học, Dịch vụ công & Cơ quan Nhà nước",
    heroBadge: "WCAG 2.2 AA/AAA · Nghị định 30/2020/NĐ-CP · React 19 + Tailwind CSS v4",
    heroTitle: "Thư viện UI Chuẩn mực cho Trường Đại học, Dịch vụ công & Cơ quan Nhà nước",
    heroDesc:
      "Một bộ API duy nhất, font chữ phổ thông tiếng Việt sắc nét (Be Vietnam Pro, Source Serif 4, IBM Plex Mono), chuyển đổi mượt 5 biến thể thể chế khác biệt về cấu trúc, 106 thành phần tương tác thật và 68 biểu tượng hành chính – học thuật.",
    ctaExploreComponents: "Khám phá 59 Thành phần UI",
    ctaExploreBlocks: "Xem 47 Khối chuyên ngành",
    ctaOpenStudio: "Mở Xưởng Văn bản NĐ30",
    fiveThemesHeading: "5 Biến thể Thể chế — Khác biệt Cấu trúc & Bề mặt (Bấm chọn để áp dụng toàn trang)",
    fiveThemesSub:
      "Mỗi thẻ dưới đây hiển thị đúng hình hài kiến trúc thực tế của từng kịch bản triển khai công lập (không chỉ đổi màu nền) — 100% nghiêm túc, dễ đọc, không hiệu ứng màu mè.",
    applyTheme: "Đang áp dụng",
    selectTheme: "Áp dụng biến thể này",
    nav: {
      overview: "Tổng quan",
      components: "Thành phần UI (59)",
      blocks: "Khối chuyên ngành (41)",
      studios: "Xưởng tương tác (3)",
      templates: "Mẫu ứng dụng (3)",
      icons: "Biểu tượng (68)",
      ai: "AI Skills & MCP",
    },
    searchPlaceholder: "Tìm theo tên, mã slug hoặc công dụng...",
    allGroups: "Tất cả nhóm",
    copyCli: "Sao chép CLI",
    copied: "Đã sao chép",
    inspectCode: "Xem mã JSX",
    close: "Đóng",
    noResults: "Không tìm thấy thành phần phù hợp.",
    liveCoverage: "100% Thành phần Tương tác Thật — Kiểm chứng tự động 106/106 mục Registry",
  },
  en: {
    brandSub: "Authoritative UI System for Universities, Public Services & Government Portals",
    heroBadge: "WCAG 2.2 AA/AAA · Decree 30/2020/ND-CP · React 19 + Tailwind CSS v4",
    heroTitle: "Authoritative UI Library for Universities, Public Services & Government Portals",
    heroDesc:
      "One unified React 19 + Tailwind CSS v4 API with crisp Vietnamese & English standard typography (Be Vietnam Pro, Source Serif 4, IBM Plex Mono), 5 structurally distinct institutional themes, 106 live interactive registry items, and 68 civic & academic icons.",
    ctaExploreComponents: "Explore 59 UI Primitives",
    ctaExploreBlocks: "View 47 Public & Ops Blocks",
    ctaOpenStudio: "Open Decree 30 Studio",
    fiveThemesHeading: "5 Institutional Themes — Structurally Distinct Surfaces (Click any card to switch)",
    fiveThemesSub:
      "Each card renders inside a scoped <GovProvider target='self'> demonstrating authentic public-sector structural geometry — 100% serious, legible, and standards-compliant.",
    applyTheme: "Active theme",
    selectTheme: "Apply this theme",
    nav: {
      overview: "Overview",
      components: "UI Primitives (59)",
      blocks: "Public & Ops Blocks (41)",
      studios: "Interactive Studios (3)",
      templates: "App Templates (3)",
      icons: "Icons (68)",
      ai: "AI Skills & MCP",
    },
    searchPlaceholder: "Search by component name, slug, or use case...",
    allGroups: "All groups",
    copyCli: "Copy CLI",
    copied: "Copied",
    inspectCode: "Inspect JSX",
    close: "Close",
    noResults: "No matching registry items found.",
    liveCoverage: "100% Live Interactive Showcase — Automated 106/106 Registry Coverage",
  },
} as const;
