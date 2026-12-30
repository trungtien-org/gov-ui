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
    heroTitle: "Giao diện cho dịch\u00a0vụ công và đại\u00a0học",
    heroDesc: "Thư viện React cho biểu mẫu, hồ sơ và học vụ. Thử đặt lịch với dữ liệu mẫu hoặc xem cách tích hợp vào ứng dụng.",
    ctaExploreComponents: "Thành phần UI",
    ctaBlocks: "Khối nghiệp vụ",
    fiveThemesHeading: "Chọn giao diện cho toàn trang",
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
  },
  en: {
    brandSub: "Authoritative UI System for Universities & Public Institutions",
    heroTitle: "Public service and university interfaces",
    heroDesc: "A React library for forms, casework and academic records. Try a sample booking or explore the implementation.",
    ctaExploreComponents: "UI components",
    ctaBlocks: "Service blocks",
    fiveThemesHeading: "Choose a site theme",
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
  },
} as const;
