import * as React from "react";
import {
  GOV_THEMES,
  GovEmblemIcon,
  GovProvider,
  OfficialBanner,
  useGov,
  type GovMode,
  type GovTheme,
} from "gov-ui";
import { COPY, type Locale, type SectionId } from "./i18n";
import { BlocksSection } from "./sections/BlocksSection";
import { ComponentsSection } from "./sections/ComponentsSection";
import { IconsSection } from "./sections/IconsSection";
import { OverviewSection } from "./sections/OverviewSection";
import { SkillsMcpSection } from "./sections/SkillsMcpSection";
import { StudiosSection } from "./sections/StudiosSection";
import { TemplatesSection } from "./sections/TemplatesSection";

const VALID_TABS: readonly SectionId[] = [
  "overview",
  "components",
  "blocks",
  "studios",
  "templates",
  "icons",
  "ai",
];

function readInitialParams(): {
  tab: SectionId;
  theme: GovTheme;
  mode: GovMode;
  lang: Locale;
} {
  if (typeof window === "undefined") {
    return { tab: "overview", theme: "gov-portal", mode: "light", lang: "vi" };
  }
  const sp = new URLSearchParams(window.location.search);
  const rawTab = sp.get("tab") as SectionId | null;
  const rawTheme = sp.get("theme") as GovTheme | null;
  const rawMode = sp.get("mode") as GovMode | null;
  const rawLang = sp.get("lang") as Locale | null;

  return {
    tab: rawTab && VALID_TABS.includes(rawTab) ? rawTab : "overview",
    theme: rawTheme && GOV_THEMES.includes(rawTheme) ? rawTheme : "gov-portal",
    mode: rawMode === "dark" ? "dark" : "light",
    lang: rawLang === "en" ? "en" : "vi",
  };
}

function DocsShell({
  initialTab,
  initialLang,
}: {
  initialTab: SectionId;
  initialLang: Locale;
}) {
  const [tab, setTab] = React.useState<SectionId>(initialTab);
  const [locale, setLocale] = React.useState<Locale>(initialLang);
  const { mode, toggleMode } = useGov();
  const t = COPY[locale];

  React.useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const navItems: Array<{ id: SectionId; label: string }> = [
    { id: "overview", label: t.nav.overview },
    { id: "components", label: t.nav.components },
    { id: "blocks", label: t.nav.blocks },
    { id: "studios", label: t.nav.studios },
    { id: "templates", label: t.nav.templates },
    { id: "icons", label: t.nav.icons },
    { id: "ai", label: t.nav.ai },
  ];

  return (
    <div id="top" className="min-h-screen bg-[var(--gov-bg)] text-[var(--gov-text)] flex flex-col">
      <div className="gov-no-print">
        <OfficialBanner
          locale={locale}
          onLocaleChange={setLocale}
          agencyLabel={
            locale === "vi"
              ? "gov-ui · Thư viện Giao diện Chuẩn mực cho Đại học, Dịch vụ công & Cơ quan Nhà nước"
              : "gov-ui · Authoritative UI System for Universities, Public Services & Government Portals"
          }
        />

        <header className="sticky top-0 z-30 border-b-2 border-[var(--gov-primary)] bg-[var(--gov-surface)]/95 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setTab("overview")}
              className="flex items-center gap-2.5 text-left cursor-pointer"
            >
              <span className="h-9 w-9 rounded-[var(--gov-radius-sm)] bg-[var(--gov-primary)] text-[var(--gov-primary-fg)] inline-flex items-center justify-center shrink-0">
                <GovEmblemIcon size={20} />
              </span>
              <div>
                <div className="text-base font-extrabold tracking-tight leading-none">gov-ui</div>
                <div className="text-[11px] text-[var(--gov-muted)] mt-0.5 hidden sm:block">
                  {t.brandSub}
                </div>
              </div>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleMode}
                className="px-2.5 py-1.5 text-xs font-semibold rounded-[var(--gov-radius-sm)] border border-[var(--gov-border-strong)] bg-[var(--gov-surface)] text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)] cursor-pointer"
              >
                {mode === "light"
                  ? locale === "vi"
                    ? "Tối"
                    : "Dark"
                  : locale === "vi"
                    ? "Sáng"
                    : "Light"}
              </button>
              <a
                href="https://github.com/trungtien-org/gov-ui"
                target="_blank"
                rel="noreferrer"
                className="px-2.5 py-1.5 text-xs font-semibold rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)] text-[var(--gov-text)] hover:border-[var(--gov-primary)]"
              >
                GitHub
              </a>
            </div>
          </div>

          <nav
            aria-label={locale === "vi" ? "Điều hướng chính" : "Main navigation"}
            className="border-t border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/50"
          >
            <div className="mx-auto max-w-7xl px-4 py-1.5 flex items-center gap-1 overflow-x-auto">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-current={tab === item.id ? "page" : undefined}
                  onClick={() => {
                    setTab(item.id);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={`px-3 py-1.5 text-xs font-bold whitespace-nowrap rounded-[var(--gov-radius-sm)] cursor-pointer transition-colors ${
                    tab === item.id
                      ? "bg-[var(--gov-primary)] text-[var(--gov-primary-fg)]"
                      : "text-[var(--gov-text)] hover:bg-[var(--gov-surface)]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </nav>
        </header>
      </div>

      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:py-8 flex-1">
        {tab === "overview" && <OverviewSection locale={locale} onNavigate={setTab} />}
        {tab === "components" && <ComponentsSection locale={locale} />}
        {tab === "blocks" && <BlocksSection locale={locale} />}
        {tab === "studios" && <StudiosSection locale={locale} />}
        {tab === "templates" && <TemplatesSection locale={locale} />}
        {tab === "icons" && <IconsSection locale={locale} />}
        {tab === "ai" && <SkillsMcpSection locale={locale} />}
      </main>
    </div>
  );
}

export function App() {
  const initial = React.useMemo(() => readInitialParams(), []);
  return (
    <GovProvider defaultTheme={initial.theme} defaultMode={initial.mode} defaultScale="md">
      <DocsShell initialTab={initial.tab} initialLang={initial.lang} />
    </GovProvider>
  );
}

export default App;
