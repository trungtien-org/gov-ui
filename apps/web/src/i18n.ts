export type Locale = "vi" | "en";

export type SectionId =
  | "overview"
  | "components"
  | "blocks"
  | "studios"
  | "templates"
  | "icons"
  | "skills"
  | "releases";

export const COPY = {
  vi: {
    brandSub: "Hệ thống Giao diện cho Đại học & Cơ quan Công lập",
    heroEyebrow: "WCAG 2.2 AA/AAA · Nghị định 30/2020/NĐ-CP · 123/123 thành phần live",
    heroTitle: "Hệ thống giao diện chuẩn mực cho Đại học & Cơ quan Công lập",
    heroDesc:
      "Một bộ API React 19 + Tailwind v4 thống nhất với kiểu chữ tiếng Việt sắc nét (Be Vietnam Pro, Source Serif 4, IBM Plex Mono), 5 biến thể thể chế trên nền OKLCH tĩnh lặng và 123 thành phần tương tác thực chiến.",
    ctaExploreComponents: "Khám phá thành phần",
    ctaOpenStudio: "Mở Xưởng Văn bản NĐ30",
    fiveThemesHeading: "5 biến thể thể chế trên cùng một hệ API",
    fiveThemesSub:
      "Phân biệt bằng nhiệt độ bề mặt OKLCH, độ sắc nét đường viền, thang bo góc, mật độ hiển thị và một màu nhấn duy nhất — bấm vào bất kỳ thẻ nào để áp dụng toàn trang.",
    applyTheme: "Đang dùng",
    selectTheme: "Áp dụng",
    nav: {
      overview: "Tổng quan",
      components: "Thành phần",
      blocks: "Khối",
      studios: "Xưởng",
      templates: "Mẫu",
      icons: "Biểu tượng",
      skills: "AI & MCP",
      releases: "Phát hành",
    },
    searchPlaceholder: "Tìm theo tên, slug hoặc công dụng...",
    allGroups: "Tất cả",
    copyCli: "Sao chép",
    copied: "Đã chép",
    inspectCode: "JSX",
    expandPreview: "Xem lớn",
    viewDocs: "Tài liệu",
    close: "Đóng",
    noResults: "Không tìm thấy thành phần phù hợp.",
    liveCoverage: "123/123 mục Registry tương tác thật",
  },
  en: {
    brandSub: "Authoritative UI System for Universities & Public Institutions",
    heroEyebrow: "WCAG 2.2 AA/AAA · Decree 30/2020/ND-CP · 123/123 live items",
    heroTitle: "Authoritative UI system for universities & government portals",
    heroDesc:
      "One unified React 19 + Tailwind v4 API with crisp Vietnamese & English typography (Be Vietnam Pro, Source Serif 4, IBM Plex Mono), 5 quiet OKLCH institutional themes, and 123 live interactive components.",
    ctaExploreComponents: "Explore components",
    ctaOpenStudio: "Open Decree 30 Studio",
    fiveThemesHeading: "Five institutional themes on one component API",
    fiveThemesSub:
      "Distinguished through OKLCH surface temperature, hairline geometry, corner scale, density, and a single calibrated accent — click any card to switch live.",
    applyTheme: "Active",
    selectTheme: "Apply",
    nav: {
      overview: "Overview",
      components: "Components",
      blocks: "Blocks",
      studios: "Studios",
      templates: "Templates",
      icons: "Icons",
      skills: "AI & MCP",
      releases: "Releases",
    },
    searchPlaceholder: "Search by name, slug, or use case...",
    allGroups: "All",
    copyCli: "Copy",
    copied: "Copied",
    inspectCode: "JSX",
    expandPreview: "Inspect",
    viewDocs: "Docs",
    close: "Close",
    noResults: "No matching registry items found.",
    liveCoverage: "123/123 live interactive registry items",
  },
} as const;
