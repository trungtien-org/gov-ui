import * as React from "react";
import { Badge, Button, CodeBlock, Dialog } from "gov-ui";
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
        <div className="gov-card-header-surface px-4 py-3 flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-bold text-[var(--gov-text)]">
                {locale === "vi" ? entry.titleVi : entry.titleEn}
              </h3>
              <Badge size="sm" variant="outline" className="font-mono">
                {entry.slug}
              </Badge>
            </div>
            <p className="text-xs text-[var(--gov-muted)] mt-1 leading-relaxed">
              {locale === "vi" ? entry.descriptionVi : entry.descriptionEn}
            </p>
          </div>
          <Badge size="sm" variant="info">
            {locale === "vi" ? entry.groupVi : entry.groupEn}
          </Badge>
        </div>

        <div className="p-4 sm:p-5 bg-[var(--gov-surface)]">{entry.render()}</div>
      </div>

      <div className="px-4 py-2.5 border-t border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/50 flex flex-wrap items-center justify-between gap-2">
        <code className="text-[11px] font-mono text-[var(--gov-muted)] truncate max-w-[260px]">
          {cliCommand}
        </code>
        <div className="flex items-center gap-1.5">
          <Button variant="outline" size="sm" onClick={copyCli}>
            {copiedCli ? `✓ ${t.copied}` : t.copyCli}
          </Button>
          <Dialog
            trigger={
              <Button variant="secondary" size="sm">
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
        </div>
      </div>
    </article>
  );
}
