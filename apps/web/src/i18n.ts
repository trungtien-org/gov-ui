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
    brandSub: "Thư viện giao diện công vụ & đại học",
    demoBanner:
      "Bản minh họa thư viện React gov-ui · Chỉ dùng dữ liệu mẫu (*.example.vn), không phải cổng cơ quan thật.",
    demoBannerShort: "Bản minh họa thư viện gov-ui · Không phải cổng thật",
    heroEyebrow: "Cổng dịch vụ công & học vụ mẫu",
    heroTitle: "Tra cứu thủ tục và đặt lịch mẫu",
    heroDesc:
      "Tìm theo tên thủ tục để xem giấy tờ, trạng thái xử lý mẫu và đặt giờ hẹn tại quầy — không thu thập dữ liệu cá nhân.",
    ctaExploreComponents: "Thành phần UI",
    ctaBlocks: "Khối nghiệp vụ",
    fiveThemesHeading: "Năm phong cách thể chế trên cùng một hệ thành phần",
    fiveThemesSub:
      "Chuyển ngay giữa cổng dịch vụ công, đại học, văn thư nội bộ, tiếp cận AAA và văn bản Nghị định 30 — giữ nguyên cỡ chữ và chế độ sáng/tối.",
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
    footerDisclaimer:
      "gov-ui là thư viện giao diện React mã nguồn mở. Mọi cơ quan, mã hồ sơ, bảng điểm và lịch hẹn trên trang đều là dữ liệu minh họa (*.example.vn), không đại diện cho cơ quan nhà nước hay trường đại học thật.",
  },
  en: {
    brandSub: "Public service & university UI library",
    demoBanner:
      "Interactive gov-ui React library demo · Sample data only (*.example.vn), not a real government or university portal.",
    demoBannerShort: "gov-ui library demo · Sample data only",
    heroEyebrow: "Sample civic & university portal",
    heroTitle: "Find a procedure and book a sample visit",
    heroDesc:
      "Search a procedure to inspect required documents, sample dossier status, and counter booking — zero personal data collected.",
    ctaExploreComponents: "UI components",
    ctaBlocks: "Service blocks",
    fiveThemesHeading: "Five institutional themes, one component API",
    fiveThemesSub:
      "Switch live across public portal, university, internal operations, WCAG AAA, and Decree 30 document styles while keeping text size and light/dark mode.",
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
    footerDisclaimer:
      "gov-ui is an open-source React UI library. Every office, dossier code, transcript, and appointment shown here uses fictional sample data (*.example.vn) and does not represent any real agency or university.",
  },
} as const;
