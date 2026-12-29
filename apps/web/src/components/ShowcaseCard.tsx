import * as React from "react";
import { Button, CodeBlock, Dialog } from "gov-ui";
import { COPY, type Locale } from "../i18n";
import type { ShowcaseEntry } from "../data/types";

export interface ShowcaseCardProps {
  entry: ShowcaseEntry;
  locale: Locale;
}

export function ShowcaseCard({ entry, locale }: ShowcaseCardProps) {
  const [copiedCli, setCopiedCli] = React.useState(false);
  const t = COPY[locale];
  const cliCommand = `npx @gov-ui/cli add ${entry.slug}`;

  const copyCli = async () => {
    try {
      await navigator.clipboard.writeText(cliCommand);
    } catch {
      // ignore in headless browsers without clipboard permissions
    }
    setCopiedCli(true);
    window.setTimeout(() => setCopiedCli(false), 1600);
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
                {locale === "vi" ? entry.titleVi : entry.titleEn}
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
          {cliCommand}
        </code>
        <div className="flex items-center gap-1 shrink-0">
          <Button variant="ghost" size="sm" onClick={copyCli}>
            {copiedCli ? `✓ ${t.copied}` : t.copyCli}
          </Button>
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
              <CodeBlock title="CLI" language="bash" code={cliCommand} />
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
