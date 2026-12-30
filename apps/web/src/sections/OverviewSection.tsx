import {
  AppointmentBooking, Button, CodeBlock, GOV_ICON_NAMES, GOV_THEMES, GOV_THEME_META,
  GovProvider, GovEmblemIcon, UniversityIcon, ArchiveBoxIcon, AccessibilityIcon, OfficialSealIcon, useGov,
} from "@trungtien-org/gov-ui";
import { ALL_SHOWCASE_ITEMS } from "../data/showcase-catalog";
import { COPY, type Locale, type SectionId } from "../i18n";
import { buildHref } from "../router";

const examples = {
  "gov-portal": { Icon: GovEmblemIcon, vi: "Tra cứu hồ sơ", en: "Track a case", value: "HS-042 · 10:30" },
  university: { Icon: UniversityIcon, vi: "Tín chỉ tích lũy", en: "Credits earned", value: "109 / 130" },
  "admin-ops": { Icon: ArchiveBoxIcon, vi: "Văn bản chờ duyệt", en: "Pending review", value: "VB-041 · VB-042" },
  "civic-aaa": { Icon: AccessibilityIcon, vi: "Đọc rõ, dễ thao tác", en: "High contrast", value: "A−   A   A+" },
  "decree-doc": { Icon: OfficialSealIcon, vi: "Quyết định mẫu", en: "Sample decision", value: "428/QĐ-MẪU" },
};
const count = (kind: string) => ALL_SHOWCASE_ITEMS.filter(item => item.kind === kind).length;
const foundations = ALL_SHOWCASE_ITEMS.filter(item => item.groupEn === "Foundation").length;

export function OverviewSection({ locale, onNavigate }: { locale: Locale; onNavigate: (id: SectionId) => void }) {
  const { theme, setTheme, mode } = useGov();
  const vi = locale === "vi";
  const t = COPY[locale];
  return (
    <div className="space-y-10 sm:space-y-14">
      <section className="docs-hero grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-14 items-center">
        <div className="space-y-4">
          <h1 className="text-[1.75rem] sm:text-[2.5rem] font-semibold tracking-tight leading-[1.2] text-balance">{t.heroTitle}</h1>
          <p className="leading-relaxed text-[var(--gov-muted)] max-w-[48ch]">{t.heroDesc}</p>
          <div className="flex flex-wrap gap-2">
            <Button className="gov-contrast-action min-h-[44px] px-2 sm:px-4" size="lg" onClick={() => onNavigate("components")}>{t.ctaExploreComponents}</Button>
            <Button className="min-h-[44px] px-2 sm:px-4" size="lg" variant="outline" onClick={() => onNavigate("blocks")}>{t.ctaBlocks}</Button>
          </div>
        </div>
        <div className="gov-card min-w-0 p-4 sm:p-6">
          <AppointmentBooking locale={locale} />
          <div className="mt-4 pt-3 border-t border-[var(--gov-border)] text-sm">
            <a className="inline-flex items-center min-h-[44px] underline underline-offset-4" href={buildHref("/docs/appointment-booking")}>
              {vi ? "Xem mã ví dụ đặt lịch" : "View booking example code"} →
            </a>
          </div>
        </div>
      </section>
      <section id="five-themes-cards" className="space-y-4">
        <h2 className="text-xl font-semibold">{t.fiveThemesHeading}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {GOV_THEMES.map(id => {
            const { Icon, value, ...label } = examples[id];
            const active = id === theme;
            return (
              <GovProvider key={id} theme={id} mode={mode} target="self" className="min-w-0 p-2 rounded-[var(--gov-radius)] bg-[var(--gov-bg)]">
                <button type="button" aria-pressed={active} onClick={() => setTheme(id)} className="gov-card flex flex-col text-left p-3 w-full h-full gap-3 cursor-pointer hover:underline underline-offset-4">
                  <Icon size={22} className="text-[var(--gov-primary)]" />
                  <strong className="text-sm">{vi ? GOV_THEME_META[id].labelVi : GOV_THEME_META[id].labelEn}</strong>
                  <span className="text-sm text-[var(--gov-muted)]">{label[locale]}</span>
                  <span className="font-mono text-sm mb-auto">{value}</span>
                  <span className={`text-sm font-medium text-center w-full py-2 rounded-[var(--gov-radius-control)] ${active ? "bg-[var(--gov-primary)] text-[var(--gov-primary-fg)]" : "bg-[var(--gov-surface-alt)]"}`}>
                    {active ? `✓ ${t.applyTheme}` : t.selectTheme}
                  </span>
                </button>
              </GovProvider>
            );
          })}
        </div>
      </section>
      <section className="grid md:grid-cols-2 gap-6 border-t border-[var(--gov-border)] pt-6">
        <div className="space-y-3">
          <h2 className="text-xl font-semibold">{vi ? "Dành cho lập trình viên" : "For developers"}</h2>
          <p className="text-sm leading-relaxed">{vi
            ? `${ALL_SHOWCASE_ITEMS.length} mục registry gồm ${foundations} mục nền tảng (CSS, provider và bộ ${GOV_ICON_NAMES.length} biểu tượng), ${count("ui") - foundations} thành phần UI, ${count("block")} khối nghiệp vụ, ${count("studio")} xưởng và ${count("template")} mẫu ứng dụng.`
            : `${ALL_SHOWCASE_ITEMS.length} registry items: ${foundations} foundations (CSS, provider and a set of ${GOV_ICON_NAMES.length} icons), ${count("ui") - foundations} UI controls, ${count("block")} blocks, ${count("studio")} studios and ${count("template")} app templates.`}</p>
          <div className="flex flex-wrap gap-4 text-sm underline underline-offset-4">
            <a href={buildHref("/docs/student-transcript-table")}>{vi ? "Bảng điểm" : "Transcript"}</a>
            <a href={buildHref("/docs/official-document-viewer")}>{vi ? "Đọc văn bản" : "Document viewer"}</a>
            <a href={buildHref("/skills")}>AI & MCP</a>
          </div>
        </div>
        <CodeBlock title="shadcn" language="bash" wrap copyLabel={t.copyCli} copiedLabel={t.copied}
          code="npx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/gov-provider.json" />
      </section>
    </div>
  );
}
