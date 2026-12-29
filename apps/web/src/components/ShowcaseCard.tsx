import * as React from "react";
import { Button, CodeBlock, Dialog } from "@trungtien-org/gov-ui";
import { COPY, type Locale } from "../i18n";
import type { ShowcaseEntry } from "../data/types";
import { buildHref } from "../router";

export interface ShowcaseCardProps {
  entry: ShowcaseEntry;
  locale: Locale;
  onNavigatePath?: (path: string) => void;
}

const REGISTRY_BASE = "https://trungtien-org.github.io/gov-ui/r";

export function ShowcaseCard({ entry, locale, onNavigatePath }: ShowcaseCardProps) {
  const [copiedCli, setCopiedCli] = React.useState(false);
  const t = COPY[locale];
  const installCommand = `npx shadcn@latest add ${REGISTRY_BASE}/${entry.slug}.json`;
  const docPath = `/docs/${entry.slug}`;

  const copyCli = async () => {
    try {
      await navigator.clipboard.writeText(installCommand);
    } catch {
      // ignore in headless browsers without clipboard permissions
    }
    setCopiedCli(true);
    window.setTimeout(() => setCopiedCli(false), 1600);
  };

  const handleDocLink = (e: React.MouseEvent) => {
    if (!onNavigatePath || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigatePath(docPath);
  };

  return (
    <article
      className={`gov-card flex flex-col justify-between overflow-hidden ${
        entry.wide ? "lg:col-span-2" : ""
      }`}
    >
      <div>
        {/* Quiet, uncluttered Knowns-style card header */}
        <div className="px-5 pt-4 pb-3 border-b border-[var(--gov-border)] flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-0.5">
            <div className="flex flex-wrap items-baseline gap-2">
              <h3 className="text-[14px] font-semibold tracking-tight text-[var(--gov-text)]">
                <a
                  href={buildHref(docPath)}
                  onClick={handleDocLink}
                  className="hover:underline underline-offset-4"
                >
                  {locale === "vi" ? entry.titleVi : entry.titleEn}
                </a>
              </h3>
              <span className="font-mono text-[11px] text-[var(--gov-muted)]">
                {entry.slug}
              </span>
            </div>
            <p className="text-[12px] text-[var(--gov-muted)] leading-relaxed">
              {locale === "vi" ? entry.descriptionVi : entry.descriptionEn}
            </p>
          </div>
          <span className="text-[11px] font-medium text-[var(--gov-muted)] shrink-0 pt-0.5">
            {locale === "vi" ? entry.groupVi : entry.groupEn}
          </span>
        </div>

        {/* Clean preview stage */}
        <div className="p-5 bg-[var(--gov-surface)]">{entry.render()}</div>
      </div>

      {/* Single-row hairline footer */}
      <div className="px-4 py-2 border-t border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/45 flex items-center justify-between gap-2">
        <code className="text-[11px] font-mono text-[var(--gov-muted)] truncate min-w-0">
          {installCommand}
        </code>
        <div className="flex items-center gap-1 shrink-0">
          <Button variant="ghost" size="sm" onClick={copyCli}>
            {copiedCli ? `✓ ${t.copied}` : t.copyCli}
          </Button>
          <a
            href={buildHref(docPath)}
            onClick={handleDocLink}
            className="inline-flex items-center justify-center h-7 px-2.5 text-[12px] font-medium rounded-[var(--gov-radius-control)] text-[var(--gov-muted)] hover:text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)] transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]"
          >
            {t.viewDocs}
          </a>
          <Dialog
            trigger={
              <Button variant="outline" size="sm">
                {t.inspectCode}
              </Button>
            }
            title={locale === "vi" ? entry.titleVi : entry.titleEn}
            description={`Registry slug: ${entry.slug}`}
          >
            <div className="space-y-4">
              <CodeBlock title="shadcn Registry" language="bash" code={installCommand} />
              <CodeBlock title="JSX" language="tsx" code={entry.code} />
            </div>
          </Dialog>
          <Dialog
            trigger={
              <Button variant="ghost" size="sm">
                {t.expandPreview}
              </Button>
            }
            title={locale === "vi" ? entry.titleVi : entry.titleEn}
            description={locale === "vi" ? entry.descriptionVi : entry.descriptionEn}
            className="max-w-[920px]"
          >
            <div className="space-y-4">
              <div className="p-4 rounded-[var(--gov-radius-control)] border border-[var(--gov-border)] bg-[var(--gov-bg)]">
                {entry.render()}
              </div>
              <CodeBlock title="JSX" language="tsx" code={entry.code} />
            </div>
          </Dialog>
        </div>
      </div>
    </article>
  );
}
