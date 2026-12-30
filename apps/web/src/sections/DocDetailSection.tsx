import * as React from "react";
import { Badge, Button, CodeBlock, Portal404 } from "@trungtien-org/gov-ui";
import { ALL_SHOWCASE_ITEMS } from "../data/showcase-catalog";
import type { Locale, SectionId } from "../i18n";
import { buildHref, sectionToPath } from "../router";

export interface DocDetailSectionProps {
  slug: string;
  locale: Locale;
  onNavigatePath: (path: string) => void;
}

const REGISTRY_BASE = "https://trungtien-org.github.io/gov-ui/r";

function kindToSection(kind: "ui" | "block" | "studio" | "template"): SectionId {
  if (kind === "ui") return "components";
  if (kind === "block") return "blocks";
  if (kind === "studio") return "studios";
  return "templates";
}

export function DocDetailSection({ slug, locale, onNavigatePath }: DocDetailSectionProps) {
  const [copiedShadcn, setCopiedShadcn] = React.useState(false);
  const idx = ALL_SHOWCASE_ITEMS.findIndex((item) => item.slug === slug);

  if (idx === -1) {
    return (
      <Portal404
        hotline={locale === "vi" ? "1800 0000 (Số mẫu)" : "1800 0000 (Sample)"}
        onGoHome={() => onNavigatePath("/")}
      />
    );
  }

  const entry = ALL_SHOWCASE_ITEMS[idx];
  const prev = idx > 0 ? ALL_SHOWCASE_ITEMS[idx - 1] : null;
  const next = idx < ALL_SHOWCASE_ITEMS.length - 1 ? ALL_SHOWCASE_ITEMS[idx + 1] : null;
  const parentSection = kindToSection(entry.kind);
  const parentPath = sectionToPath(parentSection);
  const shadcnCmd = `npx shadcn@latest add ${REGISTRY_BASE}/${entry.slug}.json`;
  const cliCmd = `gov-ui add ${entry.slug}`;

  const copyShadcn = async () => {
    try {
      await navigator.clipboard.writeText(shadcnCmd);
    } catch {
      // ignore in headless browsers
    }
    setCopiedShadcn(true);
    window.setTimeout(() => setCopiedShadcn(false), 1600);
  };

  const handleLink = (e: React.MouseEvent, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigatePath(path);
  };

  return (
    <article className="space-y-6">
      {/* Breadcrumb */}
      <nav
        aria-label={locale === "vi" ? "Đường dẫn tài liệu" : "Documentation breadcrumb"}
        className="flex flex-wrap items-center gap-2 text-xs text-[var(--gov-muted)]"
      >
        <a
          href={buildHref("/")}
          onClick={(e) => handleLink(e, "/")}
          className="hover:text-[var(--gov-text)] hover:underline underline-offset-4"
        >
          {locale === "vi" ? "Tổng quan" : "Overview"}
        </a>
        <span aria-hidden="true">/</span>
        <a
          href={buildHref(parentPath)}
          onClick={(e) => handleLink(e, parentPath)}
          className="hover:text-[var(--gov-text)] hover:underline underline-offset-4"
        >
          {locale === "vi" ? entry.groupVi : entry.groupEn}
        </a>
        <span aria-hidden="true">/</span>
        <span className="font-mono text-[var(--gov-text)]">{entry.slug}</span>
      </nav>

      {/* Open Header */}
      <header className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="primary" size="sm" className="font-mono">
            {entry.slug}
          </Badge>
          <Badge variant="default" size="sm">
            {locale === "vi" ? entry.groupVi : entry.groupEn}
          </Badge>
          <Badge variant="success" size="sm">
            WCAG 2.2 AA/AAA
          </Badge>
          <a
            href={`${REGISTRY_BASE}/${entry.slug}.json`}
            target="_blank"
            rel="noreferrer"
            className="text-[0.6875rem] font-mono text-[var(--gov-link)] hover:underline underline-offset-4"
          >
            r/{entry.slug}.json ↗
          </a>
        </div>
        <h1 className="text-[1.375rem] sm:text-[1.625rem] font-semibold tracking-tight text-[var(--gov-text)]">
          {locale === "vi" ? entry.titleVi : entry.titleEn}
        </h1>
        <p className="text-sm text-[var(--gov-muted)] max-w-[68ch] leading-relaxed">
          {locale === "vi" ? entry.descriptionVi : entry.descriptionEn}
        </p>
      </header>

      {/* Live Interactive Stage */}
      <section className="gov-card overflow-hidden">
        <div className="px-4 h-10 border-b border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/50 flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-[var(--gov-text)]">
            {locale === "vi" ? "Bản xem trước tương tác thật" : "Live Interactive Preview"}
          </span>
          <Button variant="ghost" size="sm" onClick={copyShadcn}>
            {copiedShadcn
              ? locale === "vi"
                ? "✓ Đã chép lệnh shadcn"
                : "✓ Copied shadcn command"
              : locale === "vi"
                ? "Sao chép lệnh cài"
                : "Copy install"}
          </Button>
        </div>
        <div className="p-5 sm:p-6 bg-[var(--gov-surface)]">{entry.render()}</div>
      </section>

      {/* Install & Usage (equal-height columns + wrapped CLI) */}
      <section className="grid lg:grid-cols-2 gap-5 items-stretch">
        <div className="flex flex-col space-y-2 min-w-0">
          <h2 className="text-sm font-semibold text-[var(--gov-text)]">
            {locale === "vi" ? "Cài đặt qua shadcn Registry (Chạy ngay)" : "Install via shadcn Registry"}
          </h2>
          <CodeBlock
            title="shadcn CLI"
            language="bash"
            wrap
            copyLabel={locale === "vi" ? "Sao chép" : "Copy"}
            copiedLabel={locale === "vi" ? "✓ Đã chép" : "✓ Copied"}
            className="flex-1"
            code={`${shadcnCmd}\n# ${locale === "vi" ? "hoặc qua CLI đóng gói" : "or via bundled CLI"} (@trungtien-org/gov-ui-cli):\n${cliCmd}`}
          />
        </div>
        <div className="flex flex-col space-y-2 min-w-0">
          <h2 className="text-sm font-semibold text-[var(--gov-text)]">
            {locale === "vi" ? "Mã sử dụng JSX" : "JSX Usage"}
          </h2>
          <CodeBlock
            title="JSX"
            language="tsx"
            wrap
            copyLabel={locale === "vi" ? "Sao chép" : "Copy"}
            copiedLabel={locale === "vi" ? "✓ Đã chép" : "✓ Copied"}
            className="flex-1"
            code={entry.code}
          />
        </div>
      </section>

      {/* Prev / Next Navigation */}
      <nav
        aria-label={locale === "vi" ? "Điều hướng thành phần lân cận" : "Adjacent components"}
        className="pt-4 border-t border-[var(--gov-border)] flex flex-wrap items-center justify-between gap-3"
      >
        {prev ? (
          <a
            href={buildHref(`/docs/${prev.slug}`)}
            onClick={(e) => handleLink(e, `/docs/${prev.slug}`)}
            className="gov-card px-3.5 py-2 text-xs hover:border-[var(--gov-border-strong)] transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]"
          >
            <div className="text-[0.6875rem] text-[var(--gov-muted)]">
              ← {locale === "vi" ? "Trước" : "Previous"}
            </div>
            <div className="font-medium text-[var(--gov-text)]">
              {locale === "vi" ? prev.titleVi : prev.titleEn}
            </div>
          </a>
        ) : (
          <span />
        )}

        {next ? (
          <a
            href={buildHref(`/docs/${next.slug}`)}
            onClick={(e) => handleLink(e, `/docs/${next.slug}`)}
            className="gov-card px-3.5 py-2 text-xs text-right hover:border-[var(--gov-border-strong)] transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]"
          >
            <div className="text-[0.6875rem] text-[var(--gov-muted)]">
              {locale === "vi" ? "Tiếp theo" : "Next"} →
            </div>
            <div className="font-medium text-[var(--gov-text)]">
              {locale === "vi" ? next.titleVi : next.titleEn}
            </div>
          </a>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
