import * as React from "react";
import {
  GOV_THEMES,
  GOV_THEME_META,
  GovEmblemIcon,
  GovProvider,
  OfficialBanner,
  Portal404,
  useGov,
  type GovMode,
  type GovScale,
  type GovTheme,
} from "@trungtien-org/gov-ui";
import { COPY, type Locale, type SectionId } from "./i18n";
import { buildHref, parseRoute, sectionToPath, type AppRoute } from "./router";
import { BlocksSection } from "./sections/BlocksSection";
import { ComponentsSection } from "./sections/ComponentsSection";
import { DocDetailSection } from "./sections/DocDetailSection";
import { IconsSection } from "./sections/IconsSection";
import { OverviewSection } from "./sections/OverviewSection";
import { ReleasesSection } from "./sections/ReleasesSection";
import { SkillsMcpSection } from "./sections/SkillsMcpSection";
import { StudiosSection } from "./sections/StudiosSection";
import { TemplatesSection } from "./sections/TemplatesSection";

function readInitialParams(): {
  route: AppRoute;
  theme: GovTheme;
  mode: GovMode;
  lang: Locale;
} {
  if (typeof window === "undefined") {
    return {
      route: { kind: "section", section: "overview" },
      theme: "gov-portal",
      mode: "light",
      lang: "vi",
    };
  }
  const sp = new URLSearchParams(window.location.search);
  const rawTheme = sp.get("theme") as GovTheme | null;
  const rawMode = sp.get("mode") as GovMode | null;
  const rawLang = sp.get("lang") as Locale | null;

  return {
    route: parseRoute(window.location.pathname, window.location.search),
    theme: rawTheme && GOV_THEMES.includes(rawTheme) ? rawTheme : "gov-portal",
    mode: rawMode === "dark" ? "dark" : "light",
    lang: rawLang === "en" ? "en" : "vi",
  };
}

function DocsShell({
  initialRoute,
  initialLang,
}: {
  initialRoute: AppRoute;
  initialLang: Locale;
}) {
  const [route, setRoute] = React.useState<AppRoute>(initialRoute);
  const [locale, setLocale] = React.useState<Locale>(initialLang);
  const { theme, setTheme, mode, toggleMode, scale, setScale } = useGov();
  const t = COPY[locale];

  const navigatePath = React.useCallback((routePath: string) => {
    const href = buildHref(routePath);
    if (typeof window !== "undefined") {
      window.history.pushState(null, "", href);
      setRoute(parseRoute(window.location.pathname, window.location.search));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const navigateSection = React.useCallback(
    (section: SectionId) => {
      navigatePath(sectionToPath(section));
    },
    [navigatePath],
  );

  React.useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname, window.location.search));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  React.useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  React.useEffect(() => {
    const suffix =
      locale === "vi"
        ? "Gov UI — Hệ thống Giao diện Chuẩn mực cho Đại học & Cơ quan Công lập"
        : "Gov UI — Authoritative UI System for Universities & Public Portals";
    if (route.kind === "doc") {
      document.title = `${route.slug} · ${suffix}`;
    } else if (route.kind === "not-found") {
      document.title = `404 · ${suffix}`;
    } else if (route.section === "overview") {
      document.title = suffix;
    } else {
      document.title = `${t.nav[route.section]} · ${suffix}`;
    }
  }, [route, locale, t.nav]);

  const activeSection: SectionId | null = route.kind === "section" ? route.section : null;

  const navItems: Array<{ id: SectionId; label: string; path: string }> = [
    { id: "overview", label: t.nav.overview, path: "/" },
    { id: "components", label: t.nav.components, path: "/components" },
    { id: "blocks", label: t.nav.blocks, path: "/blocks" },
    { id: "studios", label: t.nav.studios, path: "/studios" },
    { id: "templates", label: t.nav.templates, path: "/templates" },
    { id: "icons", label: t.nav.icons, path: "/icons" },
    { id: "skills", label: t.nav.skills, path: "/skills" },
    { id: "releases", label: t.nav.releases, path: "/releases" },
  ];

  const scales: Array<{ id: GovScale; label: string; aria: string }> = [
    { id: "sm", label: "A-", aria: locale === "vi" ? "Cỡ chữ nhỏ" : "Small text" },
    { id: "md", label: "A", aria: locale === "vi" ? "Cỡ chữ mặc định" : "Default text" },
    { id: "lg", label: "A+", aria: locale === "vi" ? "Cỡ chữ lớn" : "Large text" },
  ];

  const handleAnchor = (e: React.MouseEvent, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigatePath(path);
  };

  return (
    <div id="top" className="min-h-screen min-h-[100dvh] overflow-x-clip bg-[var(--gov-bg)] text-[var(--gov-text)] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-3 focus:py-2 focus:rounded-[var(--gov-radius-control)] focus:bg-[var(--gov-primary)] focus:text-[var(--gov-primary-fg)] focus:text-xs focus:font-semibold"
      >
        {locale === "vi" ? "Chuyển tới nội dung chính" : "Skip to main content"}
      </a>

      <div className="gov-no-print">
        <OfficialBanner
          locale={locale}
          showAccessibilityControls={false}
          agencyLabel={
            locale === "vi"
              ? "gov-ui · Giao diện minh họa mã nguồn mở (dữ liệu & tên miền ví dụ *.example.vn)"
              : "gov-ui · Open-source UI demonstration (example data & *.example.vn domains)"
          }
        />

        <header className="gov-sticky-header sticky top-0 z-30 border-b border-[var(--gov-border)] bg-[var(--gov-surface)]/92 backdrop-blur-md">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 min-h-[52px] flex items-center justify-between gap-3">
            {/* Brand + Single-Row Primary Nav */}
            <div className="flex items-center gap-3 min-w-0">
              <a
                href={buildHref("/")}
                onClick={(e) => handleAnchor(e, "/")}
                className="flex items-center gap-2 text-left shrink-0"
              >
                <span className="h-6 w-6 rounded-[var(--gov-radius-sm)] bg-[var(--gov-primary)] text-[var(--gov-primary-fg)] inline-flex items-center justify-center shrink-0">
                  <GovEmblemIcon size={14} />
                </span>
                <span className="text-sm font-semibold tracking-tight text-[var(--gov-text)]">
                  gov-ui
                </span>
                <span className="hidden xl:inline-flex text-[0.6875rem] font-mono text-[var(--gov-muted)] px-1.5 py-0.5 rounded-[var(--gov-radius-sm)] bg-[var(--gov-surface-alt)]">
                  v2.3.1
                </span>
              </a>

              <nav
                aria-label={locale === "vi" ? "Điều hướng chính" : "Main navigation"}
                className="hidden lg:flex items-center gap-0.5"
              >
                {navItems.map((item) => {
                  const active = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={buildHref(item.path)}
                      aria-current={active ? "page" : undefined}
                      onClick={(e) => handleAnchor(e, item.path)}
                      className={`inline-flex items-center h-7 px-2 text-[0.8125rem] font-medium whitespace-nowrap rounded-[var(--gov-radius-control)] transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)] ${
                        active
                          ? "bg-[var(--gov-surface-alt)] text-[var(--gov-text)]"
                          : "text-[var(--gov-muted)] hover:text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)]/60"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>
            </div>

            {/* Compact Right Utility Controls (all aligned at 28px height) */}
            <div className="flex items-center gap-1.5 shrink-0">
              <label className="sr-only" htmlFor="gov-theme-select">
                {locale === "vi" ? "Biến thể giao diện" : "Institutional theme"}
              </label>
              <select
                id="gov-theme-select"
                value={theme}
                onChange={(e) => setTheme(e.target.value as GovTheme)}
                className="h-7 px-2 text-base sm:text-xs font-medium rounded-[var(--gov-radius-control)] border border-[var(--gov-border)] bg-[var(--gov-surface)] text-[var(--gov-text)] cursor-pointer max-w-[140px] sm:max-w-[164px]"
              >
                {GOV_THEMES.map((id) => {
                  const meta = GOV_THEME_META[id];
                  return (
                    <option key={id} value={id}>
                      {locale === "vi" ? meta.labelVi : meta.labelEn}
                    </option>
                  );
                })}
              </select>

              <div
                role="group"
                aria-label={locale === "vi" ? "Cỡ chữ" : "Font scale"}
                className="hidden sm:inline-flex h-7 items-center rounded-[var(--gov-radius-control)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/70 p-0.5"
              >
                {scales.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={s.aria}
                    aria-pressed={scale === s.id}
                    onClick={() => setScale(s.id)}
                    className={`px-1.5 h-full text-[0.6875rem] font-medium gov-concentric-control cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)] ${
                      scale === s.id
                        ? "bg-[var(--gov-surface)] text-[var(--gov-text)] shadow-xs"
                        : "text-[var(--gov-muted)] hover:text-[var(--gov-text)]"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              {/* Mobile single-tap font scale cycle (visible < sm) */}
              <button
                type="button"
                onClick={() => setScale(scale === "sm" ? "md" : scale === "md" ? "lg" : "sm")}
                aria-label={
                  locale === "vi"
                    ? `Đổi cỡ chữ (hiện tại: ${scale === "sm" ? "A-" : scale === "md" ? "A" : "A+"})`
                    : `Cycle font size (current: ${scale === "sm" ? "A-" : scale === "md" ? "A" : "A+"})`
                }
                className="sm:hidden h-7 px-2 text-xs font-medium rounded-[var(--gov-radius-control)] border border-[var(--gov-border)] bg-[var(--gov-surface)] text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)] cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]"
              >
                {scale === "sm" ? "A-" : scale === "md" ? "A" : "A+"}
              </button>

              <button
                type="button"
                onClick={toggleMode}
                aria-label={
                  mode === "light"
                    ? locale === "vi"
                      ? "Chuyển sang chế độ tối"
                      : "Switch to dark mode"
                    : locale === "vi"
                      ? "Chuyển sang chế độ sáng"
                      : "Switch to light mode"
                }
                className="h-7 px-2 text-xs font-medium rounded-[var(--gov-radius-control)] border border-[var(--gov-border)] bg-[var(--gov-surface)] text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)] cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]"
              >
                {mode === "light"
                  ? locale === "vi"
                    ? "Tối"
                    : "Dark"
                  : locale === "vi"
                    ? "Sáng"
                    : "Light"}
              </button>

              <button
                type="button"
                onClick={() => setLocale(locale === "vi" ? "en" : "vi")}
                aria-label={locale === "vi" ? "Switch to English" : "Chuyển sang Tiếng Việt"}
                className="h-7 px-2 text-[0.6875rem] font-mono font-medium uppercase rounded-[var(--gov-radius-control)] border border-[var(--gov-border)] bg-[var(--gov-surface)] text-[var(--gov-muted)] hover:text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)] cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]"
              >
                {locale}
              </button>
            </div>
          </div>

          {/* Mobile/Tablet horizontal nav strip (hidden on desktop >= lg) */}
          <nav
            aria-label={locale === "vi" ? "Điều hướng di động" : "Mobile navigation"}
            className="lg:hidden border-t border-[var(--gov-border)] bg-[var(--gov-surface)]"
          >
            <div className="gov-nav-fade-right mx-auto max-w-6xl px-4 pr-8 py-1.5 flex items-center gap-1 overflow-x-auto">
              {navItems.map((item) => {
                const active = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={buildHref(item.path)}
                    aria-current={active ? "page" : undefined}
                    onClick={(e) => handleAnchor(e, item.path)}
                    className={`inline-flex items-center h-7 px-2.5 text-xs font-medium whitespace-nowrap rounded-[var(--gov-radius-control)] transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)] ${
                      active
                        ? "bg-[var(--gov-surface-alt)] text-[var(--gov-text)]"
                        : "text-[var(--gov-muted)] hover:text-[var(--gov-text)]"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </nav>
        </header>
      </div>

      <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-6xl min-w-0 px-4 sm:px-6 py-8 sm:py-10 flex-1 scroll-mt-16 focus:outline-none focus-visible:outline-2 focus-visible:outline-[var(--gov-primary)] focus-visible:outline-offset-2">
        {route.kind === "section" && route.section === "overview" && (
          <OverviewSection locale={locale} onNavigate={navigateSection} />
        )}
        {route.kind === "section" && route.section === "components" && (
          <ComponentsSection locale={locale} onNavigatePath={navigatePath} />
        )}
        {route.kind === "section" && route.section === "blocks" && (
          <BlocksSection locale={locale} onNavigatePath={navigatePath} />
        )}
        {route.kind === "section" && route.section === "studios" && (
          <StudiosSection locale={locale} onNavigatePath={navigatePath} />
        )}
        {route.kind === "section" && route.section === "templates" && (
          <TemplatesSection locale={locale} onNavigatePath={navigatePath} />
        )}
        {route.kind === "section" && route.section === "icons" && (
          <IconsSection locale={locale} />
        )}
        {route.kind === "section" && route.section === "skills" && (
          <SkillsMcpSection locale={locale} />
        )}
        {route.kind === "section" && route.section === "releases" && (
          <ReleasesSection locale={locale} />
        )}
        {route.kind === "doc" && (
          <DocDetailSection
            slug={route.slug}
            locale={locale}
            onNavigatePath={navigatePath}
          />
        )}
        {route.kind === "not-found" && (
          <Portal404
            hotline={locale === "vi" ? "1800 0000 (Số mẫu)" : "1800 0000 (Sample)"}
            onGoHome={() => navigatePath("/")}
          />
        )}
      </main>
    </div>
  );
}

export function App() {
  const initial = React.useMemo(() => readInitialParams(), []);
  return (
    <GovProvider defaultTheme={initial.theme} defaultMode={initial.mode} defaultScale="md">
      <DocsShell initialRoute={initial.route} initialLang={initial.lang} />
    </GovProvider>
  );
}

export default App;
