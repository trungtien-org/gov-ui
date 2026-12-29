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
    version: "v2.1.0",
    date: "2026-12-29",
    tag: "Latest",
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
  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div className="space-y-1">
          <h1 className="text-[20px] sm:text-[22px] font-semibold tracking-tight text-[var(--gov-text)]">
            {locale === "vi" ? "Nhật ký Phát hành & Tiêu chuẩn Tham chiếu" : "Releases & Design Benchmarks"}
          </h1>
          <p className="text-[13px] text-[var(--gov-muted)] max-w-[68ch]">
            {locale === "vi"
              ? "Lịch sử phiên bản @trungtien-org/gov-ui cùng các tiêu chuẩn công lập quốc tế (GOV.UK, USWDS, Nigeria Design System) và bài học kiểm định truy cập."
              : "Version history for @trungtien-org/gov-ui alongside international public-sector benchmarks (GOV.UK, USWDS, Nigeria Design System) and accessibility lessons."}
          </p>
        </div>
        <Badge variant="primary" size="sm" className="font-mono">
          v2.1.0
        </Badge>
      </div>

      <div className="space-y-4">
        {RELEASES.map((rel) => (
          <article key={rel.version} className="gov-card p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[14px] font-semibold text-[var(--gov-text)]">
                  {rel.version}
                </span>
                <Badge variant={rel.tag === "Latest" ? "primary" : "default"} size="sm">
                  {rel.tag}
                </Badge>
              </div>
              <span className="font-mono text-[12px] text-[var(--gov-muted)] gov-tabular">
                {rel.date}
              </span>
            </div>
            <h2 className="text-[15px] font-semibold tracking-tight text-[var(--gov-text)]">
              {locale === "vi" ? rel.titleVi : rel.titleEn}
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-[13px] text-[var(--gov-muted)] leading-relaxed">
              {(locale === "vi" ? rel.highlightsVi : rel.highlightsEn).map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="gov-card p-5 space-y-2.5">
        <h2 className="text-[14px] font-semibold text-[var(--gov-text)]">
          {locale === "vi"
            ? "Tham chiếu Đối thủ & Tiêu chí Kiểm định Công lập"
            : "Public-Sector Benchmarks & Audit Criteria"}
        </h2>
        <ul className="list-disc pl-5 space-y-1.5 text-[12px] text-[var(--gov-muted)] leading-relaxed">
          <li>
            <strong className="font-semibold text-[var(--gov-text)]">GOV.UK & USWDS:</strong>{" "}
            {locale === "vi"
              ? "Mẫu ErrorSummary đầu biểu mẫu, CheckAnswers trước khi nộp, vòng focus #FFDD00 và cấu trúc Banner/Identifier rõ ràng."
              : "Top-of-form ErrorSummary, CheckAnswers summary, #FFDD00 keyboard focus, and structured Banner/Identifier."}
          </li>
          <li>
            <strong className="font-semibold text-[var(--gov-text)]">Nigeria Design System (AI Skills):</strong>{" "}
            {locale === "vi"
              ? "Mở rộng mô hình AI-first với 8 Skills chạy được kèm script kiểm toán WCAG/NĐ30/Tiếng Việt và stdio MCP Server."
              : "Extends the AI-first model with 8 executable skills and a built-in stdio MCP server."}
          </li>
          <li>
            <strong className="font-semibold text-[var(--gov-text)]">
              {locale === "vi" ? "Bài học tránh lỗi từ các phản biện Design System (Ghana / GGDS):" : "Lessons from public-sector design system critiques (Ghana / GGDS):"}
            </strong>{" "}
            {locale === "vi"
              ? "Kiểm định nghiêm tương phản WCAG AA/AAA, đồng nhất lưới 4px & chiều cao control, trang tài liệu tương tác /docs/:slug cho 100% thành phần và dữ liệu minh họa minh bạch."
              : "Strict WCAG AA/AAA contrast checks, consistent 4px grid & control heights, dedicated /docs/:slug live pages for 100% of items, and transparent example-only data."}
          </li>
        </ul>
      </div>
    </section>
  );
}
