import * as React from "react";
import { AppointmentBooking, Button, CodeBlock } from "@trungtien-org/gov-ui";
import { ALL_SHOWCASE_ITEMS } from "../data/showcase-catalog";
import { COPY, type Locale } from "../i18n";
import { buildHref } from "../router";

export interface DocDetailSectionProps {
  slug: string;
  locale: Locale;
  onNavigatePath: (path: string) => void;
}

const parents = { ui: "components", block: "blocks", studio: "studios", template: "templates" } as const;

export function DocDetailSection({ slug, locale, onNavigatePath }: DocDetailSectionProps) {
  const [state, setState] = React.useState("ready");
  const [submitted, setSubmitted] = React.useState(false);
  const index = ALL_SHOWCASE_ITEMS.findIndex(item => item.slug === slug);
  const entry = ALL_SHOWCASE_ITEMS[index];
  const prev = ALL_SHOWCASE_ITEMS[index - 1];
  const next = ALL_SHOWCASE_ITEMS[index + 1];
  const parent = parents[entry.kind];
  const vi = locale === "vi";
  const t = COPY[locale];
  const registry = `https://trungtien-org.github.io/gov-ui/r/${slug}.json`;
  const link = (path: string, text: string) => (
    <a className="underline underline-offset-4" href={buildHref(path)} onClick={event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      onNavigatePath(path);
    }}>{text}</a>
  );
  const button = slug === "button";
  const booking = slug === "appointment-booking";
  const label = vi ? "Nộp hồ sơ" : "Submit application";
  const states = [
    ["ready", vi ? "Mặc định" : "Default"],
    ...(button ? [["loading", vi ? "Đang gửi" : "Loading"], ["disabled", vi ? "Vô hiệu hóa" : "Disabled"]]
      : [["empty", vi ? "Hết chỗ" : "No availability"]]),
  ];
  const code = button ? `<Button${state === "ready" ? "" : ` ${state}`}>${label}</Button>`
    : booking ? `<AppointmentBooking locale="${locale}"${state === "empty" ? " slots={[]}" : ""} />` : entry.code;
  const copy = { copyLabel: t.copyCli, copiedLabel: t.copied, wrap: true };
  return (
    <article className="space-y-6" data-doc={slug}>
      <nav aria-label={vi ? "Đường dẫn" : "Breadcrumb"} className="text-sm flex gap-2 flex-wrap text-[var(--gov-muted)]">
        {link("/", t.nav.overview)} / {link(`/${parent}`, t.nav[parent])} / {slug}
      </nav>
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">{vi ? entry.titleVi : entry.titleEn}</h1>
        <p className="max-w-[68ch] text-[var(--gov-muted)] leading-relaxed">{vi ? entry.descriptionVi : entry.descriptionEn}</p>
      </header>
      <section className="gov-card p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap gap-3 items-center justify-between">
          <h2 className="font-semibold">{vi ? "Thử với dữ liệu mẫu" : "Sample preview"}</h2>
          {(button || booking) && <label className="text-sm">{vi ? "Trạng thái" : "State"}
            <select className="ml-2 p-2 rounded border border-[var(--gov-border)] bg-[var(--gov-surface)]"
              value={state} onChange={event => { setState(event.target.value); setSubmitted(false); }}>
              {states.map(([value, name]) => <option key={value} value={value}>{name}</option>)}
            </select>
          </label>}
        </div>
        <div className="overflow-auto p-1.5">
          {button ? <div className="flex flex-wrap items-center gap-3">
            <Button disabled={state === "disabled"} loading={state === "loading"} onClick={() => setSubmitted(true)}>{label}</Button>
            <span role="status">{submitted && (vi ? "Đã nhận hồ sơ mẫu." : "Sample application received.")}</span>
          </div> : booking ? <AppointmentBooking key={state} locale={locale} slots={state === "empty" ? [] : undefined} /> : entry.render(locale)}
        </div>
      </section>
      <section className="grid lg:grid-cols-2 gap-5">
        <div className="min-w-0 space-y-3">
          <h2 className="font-semibold">{vi ? "Cách dùng" : "Usage"}</h2>
          <CodeBlock {...copy} title="JSX" language="tsx" code={code} />
        </div>
        <div className="min-w-0 space-y-3">
          <h2 className="font-semibold">{vi ? "Cài đặt" : "Installation"}</h2>
          <CodeBlock {...copy} title="shadcn" language="bash" code={`npx shadcn@latest add ${registry}`} />
          <a className="inline-block text-sm underline underline-offset-4" href={registry}>Registry JSON ↗</a>
        </div>
      </section>
      <nav aria-label={vi ? "Mục liền kề" : "Adjacent items"} className="border-t border-[var(--gov-border)] pt-4 flex flex-wrap justify-between gap-4 text-sm">
        {prev && link(`/docs/${prev.slug}`, `← ${vi ? prev.titleVi : prev.titleEn}`)}
        {next && link(`/docs/${next.slug}`, `${vi ? next.titleVi : next.titleEn} →`)}
      </nav>
    </article>
  );
}
