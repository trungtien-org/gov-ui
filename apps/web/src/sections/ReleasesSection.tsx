import { Badge } from "@trungtien-org/gov-ui";
import type { Locale } from "../i18n";

interface ReleaseNote {
  version: string;
  date: string;
  tag: string;
  titleVi: string;
  titleEn: string;
  highlightsVi: string[];
  highlightsEn: string[];
}

const RELEASES: ReleaseNote[] = [
  {
    version: "v2.3.1",
    date: "2026-12-30",
    tag: "Latest",
    titleVi: "Kiểm định Thẩm mỹ Peer UI Master (UI-01→UI-24) & 3 Vi thành phần Công vụ mới",
    titleEn: "Peer UI Master Craft Audit (UI-01→UI-24) & 3 New Civic Micro-Components",
    highlightsVi: [
      "Sửa trọn bộ 6 lỗi P0 (tương phản Dark Mode gov-portal & civic-aaa chuẩn AA/AAA, focus con #FFDD00, chuyển 248 vị trí text-[Npx] sang rem + nút cỡ chữ A-/A/A+ trên di động, tách màu StatusDot processing khỏi đỏ rejected, Sparkline giãn 100% khung bằng ResizeObserver + bàn phím, NumberStepper self-start & InlineEdit shared-edge + khôi phục focus, CodeBlock wrap/đồng cao).",
      "Hoàn thiện 11 hạng mục P1 & 7 hạng mục P2: gắn token mật độ --gov-ctrl-h-* và --gov-row-h vào Button/Input/Select/TableRow, AvatarGroup tooltip absolute chống đẩy layout, SegmentedControl chuyển mượt width+transform, song ngữ EN 100%, OfficialBanner 2 dòng mobile + gov-fold, Skip-to-Content + aria-pressed, DecreeComposerStudio 1 nút In, ProgressMeter vạch ngưỡng 2 tông, SplitPane hit-area 26px + flush, ServiceRating AAA, enter/exit choreography + dvh, bản sắc university & civic-aaa header đặc.",
      "Bổ sung 3 vi thành phần công vụ/đại học mới: DescriptionList (bảng trích yếu <dl>), FileAttachment (tệp đính kèm & chứng thực Demo-CA) và FilterChipBar (lắp trực tiếp vào CatalogExplorer & IconsSection) — nâng tổng số lên 123/123 mục Registry live.",
    ],
    highlightsEn: [
      "Resolved all 6 P0 issues (gov-portal & civic-aaa Dark Mode AA/AAA contrast, #FFDD00 child focus ink, converted 248 text-[Npx] usages to rem + mobile A-/A/A+ cycle control, distinct StatusDot processing blue, full-width ResizeObserver Sparkline with keyboard navigation, NumberStepper self-start & InlineEdit shared-edge + focus restoration, and CodeBlock wrapping/equal height).",
      "Completed all 11 P1 & 7 P2 craft refinements: wired --gov-ctrl-h-* / --gov-row-h density tokens, absolute AvatarGroup tooltips, transform+width SegmentedControl, 100% EN parity, 2-line mobile OfficialBanner + fold choreography, Skip-to-Content + aria-pressed, single DecreeComposerStudio print action, two-tone ProgressMeter thresholds, 26px SplitPane hit area + flush variant, AAA ServiceRating, Dialog/Select/Drawer/Accordion choreography + dvh, university accent identity, and opaque civic-aaa header.",
      "Added 3 new civic/university micro-components: DescriptionList, FileAttachment, and FilterChipBar (wired directly into CatalogExplorer & IconsSection) — reaching 123/123 live registry items.",
    ],
  },
  {
    version: "v2.3.0",
    date: "2026-12-30",
    tag: "Craft",
    titleVi: "Tinh chỉnh Thẩm mỹ Kỹ thuật knu-* & 12 Vi thành phần Hành chính / Đại học",
    titleEn: "knu-* Aesthetic Craft Refinement & 12 Public-Sector / University Micro-Components",
    highlightsVi: [
      "Bổ sung 12 vi thành phần công vụ & đại học (100% tự viết, 0 phụ thuộc bên ngoài): SegmentedControl (indicator trượt bằng transform), NumberStepper, StatusDot, Callout, CopyField, InlineEdit, AvatarGroup, ServiceRating (WCAG AAA), Sparkline (0 dep SVG), ProgressMeter (3 ngưỡng), EmptyState (role='status') và SplitPane (kéo giãn + thu gọn mượt di động) — nâng tổng số lên 120/120 mục Registry live.",
      "Tinh chỉnh sâu UI & Showcase theo kỹ thuật surface-theming, alignment, tactile-controls, view-choreography và responsive: tối đa 2 lớp bề mặt có viền, concentric-radius, overflow-x: clip, min-w-0, input di động >= 16px và touch target >= 44px.",
      "Tích hợp trực tiếp SegmentedControl & StatusDot vào HeroLivePreview trên Trang chủ và EmptyState vào bộ lọc CatalogExplorer.",
      "Đạt 0 vi phạm trên 7/7 static checkers (--strict gồm cả check-responsive.mjs), 0 thực thể thật (check-no-real-entities.mjs), và kiểm chứng cài thật npx shadcn@latest add + CLI/MCP độc lập từ /tmp.",
    ],
    highlightsEn: [
      "Added 12 essential institutional micro-components (100% original code): SegmentedControl (transform-sliding indicator), NumberStepper, StatusDot, Callout, CopyField, InlineEdit, AvatarGroup, ServiceRating (WCAG AAA), Sparkline (0-dep SVG), ProgressMeter (3 threshold zones), EmptyState (role='status'), and SplitPane (pointer/keyboard resizable with mobile collapse) — expanding the registry to 120/120 live items.",
      "Refined showcase and primitive craft across surface-theming, alignment, tactile-controls, view-choreography, and responsive ergonomics: max 2 bordered surface layers, concentric radii, overflow-x: clip, min-w-0, mobile >= 16px inputs, and >= 44px coarse touch targets.",
      "Wired SegmentedControl & StatusDot into the homepage HeroLivePreview and EmptyState into CatalogExplorer filtering.",
      "Verified 0 issues across all 7 strict static checkers, 0 real entities, real npx shadcn@latest add smoke test, and standalone CLI/MCP execution from /tmp.",
    ],
  },
  {
    version: "v2.2.0",
    date: "2026-12-29",
    tag: "Benchmarks",
    titleVi: "Đối chiếu trực tiếp GOV.UK / USWDS / Nigeria / GGDS, Nâng cấp Pattern Công vụ & README Hoàn chỉnh",
    titleEn: "Direct Public-Sector Competitor Study, Civic Form Pattern Polish & Comprehensive README",
    highlightsVi: [
      "Hoàn thành nghiên cứu đối chiếu trực tiếp 4 hệ thống thiết kế chính phủ (GOV.UK, USWDS, Nigerian Design System, Ghana GGDS) trong docs/competitor-study.md.",
      "Bổ sung 2 khối chuyên ngành mới: PhaseBanner (thanh trạng thái Alpha/Beta/Thí điểm chuẩn GOV.UK) và StepByStep (hướng dẫn quy trình đánh số 1..N có aria-current='step' & mở rộng giấy tờ) — nâng tổng số lên 108/108 mục Registry live.",
      "Tinh chỉnh ErrorSummary (unique useId, tự focus trường con đầu tiên, khung viền đỏ chuẩn GOV.UK trong civic-aaa), CheckAnswers (bổ sung ngữ cảnh sr-only cho từng nút Thay đổi) và tích hợp trực tiếp vào PublicServiceWizard bước 4.",
      "Nâng cấp trang /skills theo lộ trình 01/02/03 kèm mẫu Prompt copy 1 chạm (học từ Nigeria Design System) và gắn nhãn WCAG 2.2 AA/AAA trên 108 trang tài liệu /docs/:slug.",
      "Viết lại toàn diện README.md và packages/*/README.md kèm ảnh chụp thực tế v2.2.0, danh mục đầy đủ 108 mục và bảng hệ sinh thái 7 thư viện trungtien-org.",
    ],
    highlightsEn: [
      "Completed direct visual and architectural benchmark study across GOV.UK, USWDS, Nigerian Design System, and Ghana GGDS in docs/competitor-study.md.",
      "Added 2 new public-sector blocks: PhaseBanner (GOV.UK Alpha/Beta/Pilot service strip) and StepByStep (numbered vertical procedure guide with aria-current='step' and SLA hints), bringing the registry to 108/108 live items.",
      "Refined ErrorSummary (unique React.useId, smart descendant focus, authentic GOV.UK civic-aaa crimson frame), CheckAnswers (screen-reader sr-only context per Change action), and wired live CheckAnswers step-jumping into PublicServiceWizard.",
      "Upgraded /skills with a numbered 01/02/03 AI integration path + 1-click prompt recipes (inspired by Nigeria Design System) and added WCAG 2.2 AA/AAA badges to all 108 /docs/:slug pages.",
      "Rewrote README.md and packages/*/README.md with real v2.2.0 showcase screenshots, complete 108-item catalog, and the 7-library trungtien-org ecosystem table.",
    ],
  },
  {
    version: "v2.1.0",
    date: "2026-12-29",
    tag: "Hygiene",
    titleVi: "100% Dữ liệu Ví dụ Thuần túy, Phân phối @trungtien-org & SPA Router",
    titleEn: "100% Example-Only Data Hygiene, @trungtien-org Distribution & SPA Router",
    highlightsVi: [
      "Xóa sạch toàn bộ tên miền, cơ quan, trường học, nhà cung cấp chữ ký số và tổng đài thật — chỉ dùng dữ liệu ví dụ chuẩn RFC 2606 (*.example.vn, Trường ĐH Minh họa MHU, Demo-CA, 1800 0000) kèm ghi chú miễn trừ ở Footer & Banner.",
      "Thêm guard tự động scripts/check-no-real-entities.mjs chạy trong npm test ngăn tái xuất hiện cơ quan/tên miền thật.",
      "Đồng bộ scope @trungtien-org/gov-ui và @trungtien-org/gov-ui-cli (v2.1.0) kèm LICENSE, đưa lệnh cài chạy thật npx shadcn@latest add lên đầu trang.",
      "Cập nhật build-registry.mjs xuất full-URL registryDependencies, viết lại relative imports sang @/lib/gov/* và @/components/ui/gov/*, đóng gói registry + skills vào packages/cli/dist/assets/ để CLI/MCP chạy độc lập từ mọi thư mục.",
      "Bổ sung SPA Router đầy đủ (/components, /blocks, /docs/:slug cho 106 mục, /studios, /templates, /icons, /skills, /releases, /404 + public/404.html, favicon.svg, robots.txt, sitemap.xml).",
    ],
    highlightsEn: [
      "Sanitized 100% of demo data across source, docs, skills, and registry to RFC 2606 example domains (*.example.vn), fictional institutions (MHU), Demo-CA, and sample hotlines (1800 0000), with clear open-source disclaimers.",
      "Added automated scripts/check-no-real-entities.mjs guard in npm test.",
      "Standardized package scopes to @trungtien-org/gov-ui and @trungtien-org/gov-ui-cli (v2.1.0) with LICENSE files and promoted working npx shadcn@latest add commands.",
      "Upgraded build-registry.mjs with full-URL registryDependencies, @/lib/gov/* & @/components/ui/gov/* import rewriting, and self-contained CLI/MCP asset bundling in packages/cli/dist/assets/.",
      "Added real SPA routing (/docs/:slug for all 106 items, /releases, /404 + public/404.html, favicon.svg, robots.txt, sitemap.xml).",
    ],
  },
  {
    version: "v2.0.0",
    date: "2026-12-29",
    tag: "Craft",
    titleVi: "Đại tu Thẩm mỹ & Kỹ nghệ theo 7 Knowns UI Skills (0 issues)",
    titleEn: "Knowns UI Craft Overhaul (7/7 Strict Checkers Passing)",
    highlightsVi: [
      "Tái cấu trúc 5 biến thể thể chế trên 4 tầng bề mặt OKLCH tĩnh lặng, thêm boot script chống FOUC và cờ data-theme-switching.",
      "Chuẩn hóa độ đậm chữ font-medium (500) / font-semibold (600) và chiều cao control đồng bộ 28/32/36px.",
      "Đạt 0 lỗi trên toàn bộ 7 static checkers của Knowns UI (--strict) và tối ưu Topbar 1 tầng 52px.",
    ],
    highlightsEn: [
      "Rebuilt all 5 institutional themes on 4-tier quiet OKLCH surfaces with zero-FOUC boot script.",
      "Standardized font-medium / font-semibold hierarchy and 28/32/36px aligned controls.",
      "Achieved 0 issues across all 7 Knowns UI strict static checkers.",
    ],
  },
  {
    version: "v1.0.0",
    date: "2026-12-29",
    tag: "Initial",
    titleVi: "Phát hành nền tảng Gov UI — 106 Registry Items & 68 Biểu tượng",
    titleEn: "Initial Foundation — 106 Registry Items & 68 Icons",
    highlightsVi: [
      "Ra mắt 5 biến thể thể chế (gov-portal, university, admin-ops, civic-aaa, decree-doc) × Sáng/Tối × Cỡ chữ công dân A-/A/A+.",
      "106 thành phần tương tác 100% live (kiểm chứng bởi verify-showcase-coverage.mjs), thể thức Nghị định 30/2020/NĐ-CP in A4, 8 AI Skills và stdio MCP Server.",
    ],
    highlightsEn: [
      "Launched 5 institutional themes × Light/Dark × Citizen Font Scale (A-/A/A+).",
      "106 live interactive registry items, Decree 30 A4 print layout, 8 AI Skills, and stdio MCP server.",
    ],
  },
];

export function ReleasesSection({ locale }: { locale: Locale }) {
  const vi = locale === "vi";
  return (
    <section className="space-y-8">
      <div className="gov-page-rule pb-5 flex flex-wrap items-baseline justify-between gap-3">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-[var(--gov-text)]">
            {vi ? "Nhật ký Phát hành & Tiêu chuẩn Tham chiếu" : "Releases & Design Benchmarks"}
          </h1>
          <p className="text-sm leading-relaxed text-[var(--gov-muted)] max-w-[68ch]">
            {vi
              ? "Lịch sử phiên bản @trungtien-org/gov-ui cùng các tiêu chuẩn công lập quốc tế (GOV.UK, USWDS, Nigeria Design System) và bài học kiểm định truy cập."
              : "Version history for @trungtien-org/gov-ui alongside international public-sector benchmarks (GOV.UK, USWDS, Nigeria Design System) and accessibility lessons."}
          </p>
        </div>
        <Badge variant="primary" size="sm" className="font-mono">
          v2.3.1
        </Badge>
      </div>

      <div className="border-y border-[var(--gov-border)] divide-y divide-[var(--gov-border)] bg-[var(--gov-surface)]">
        {RELEASES.map((rel) => (
          <article key={rel.version} className="p-5 sm:p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-sm font-semibold text-[var(--gov-text)]">
                  {rel.version}
                </span>
                <Badge variant={rel.tag === "Latest" ? "primary" : "default"} size="sm">
                  {rel.tag}
                </Badge>
              </div>
              <span className="font-mono text-xs text-[var(--gov-muted)] gov-tabular">
                {rel.date}
              </span>
            </div>
            <h2 className="text-base font-semibold tracking-tight text-[var(--gov-text)]">
              {vi ? rel.titleVi : rel.titleEn}
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-[var(--gov-muted)] leading-relaxed">
              {(vi ? rel.highlightsVi : rel.highlightsEn).map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="border-t border-[var(--gov-border)] pt-6 space-y-3">
        <h2 className="text-base font-semibold text-[var(--gov-text)]">
          {vi
            ? "Tham chiếu Đối thủ & Tiêu chí Kiểm định Công lập"
            : "Public-Sector Benchmarks & Audit Criteria"}
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[var(--gov-muted)] leading-relaxed">
          <li>
            <strong className="font-semibold text-[var(--gov-text)]">GOV.UK & USWDS:</strong>{" "}
            {vi
              ? "Mẫu ErrorSummary đầu biểu mẫu, CheckAnswers trước khi nộp, vòng focus #FFDD00 và cấu trúc Banner/Identifier rõ ràng."
              : "Top-of-form ErrorSummary, CheckAnswers summary, #FFDD00 keyboard focus, and structured Banner/Identifier."}
          </li>
          <li>
            <strong className="font-semibold text-[var(--gov-text)]">Nigeria Design System (AI Skills):</strong>{" "}
            {vi
              ? "Mở rộng mô hình AI-first với 8 Skills chạy được kèm script kiểm toán WCAG/NĐ30/Tiếng Việt và stdio MCP Server."
              : "Extends the AI-first model with 8 executable skills and a built-in stdio MCP server."}
          </li>
          <li>
            <strong className="font-semibold text-[var(--gov-text)]">
              {vi ? "Bài học tránh lỗi từ các phản biện Design System (Ghana / GGDS):" : "Lessons from public-sector design system critiques (Ghana / GGDS):"}
            </strong>{" "}
            {vi
              ? "Kiểm định nghiêm tương phản WCAG AA/AAA, đồng nhất lưới 4px & chiều cao control, trang tài liệu tương tác /docs/:slug cho 100% thành phần và dữ liệu minh họa minh bạch."
              : "Strict WCAG AA/AAA contrast checks, consistent 4px grid & control heights, dedicated /docs/:slug live pages for 100% of items, and transparent example-only data."}
          </li>
        </ul>
      </div>
    </section>
  );
}
