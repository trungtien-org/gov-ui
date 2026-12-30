import * as React from "react";
import {
  GOV_THEMES, GOV_THEME_META, GovEmblemIcon, GovProvider, Portal404, useGov,
  type GovScale, type GovTheme,
} from "@trungtien-org/gov-ui";
import { COPY, type Locale, type SectionId } from "./i18n";
import { buildHref, parseRoute, sectionToPath } from "./router";
import { ALL_SHOWCASE_ITEMS } from "./data/showcase-catalog";
import { BlocksSection } from "./sections/BlocksSection";
import { ComponentsSection } from "./sections/ComponentsSection";
import { DocDetailSection } from "./sections/DocDetailSection";
import { IconsSection } from "./sections/IconsSection";
import { OverviewSection } from "./sections/OverviewSection";
import { ReleasesSection } from "./sections/ReleasesSection";
import { SkillsMcpSection } from "./sections/SkillsMcpSection";
import { StudiosSection } from "./sections/StudiosSection";
import { TemplatesSection } from "./sections/TemplatesSection";

function preference(key: string) {
  const query = new URLSearchParams(location.search).get(key);
  if (query) return query;
  try { return localStorage.getItem(`gov-ui:${key}`); } catch { return null; }
}

function currentRoute() {
  const route = parseRoute(location.pathname, location.search);
  if (route.kind === "doc" && !ALL_SHOWCASE_ITEMS.some(item => item.slug === route.slug)) {
    return { kind: "not-found" as const, pathname: location.pathname };
  }
  return route;
}

const sections = {
  components: ComponentsSection, blocks: BlocksSection, studios: StudiosSection,
  templates: TemplatesSection, icons: IconsSection, skills: SkillsMcpSection, releases: ReleasesSection,
};

function DocsShell() {
  const [route, setRoute] = React.useState(currentRoute);
  const [locale, setLocale] = React.useState<Locale>(() => preference("lang") === "en" ? "en" : "vi");
  const { theme, setTheme, mode, toggleMode, scale, setScale } = useGov();
  const vi = locale === "vi";
  const nav = COPY[locale].nav;
  const active = route.kind === "section" ? route.section : null;
  const Page = active && active !== "overview" ? sections[active] : null;
  const navigate = (path: string) => {
    history.pushState(null, "", buildHref(path));
    setRoute(currentRoute());
    document.getElementById("main-content")?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  React.useEffect(() => {
    const restore = () => {
      setRoute(currentRoute());
      const returnId = history.state?.returnId;
      if (returnId) requestAnimationFrame(() => document.getElementById(returnId)?.focus());
    };
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);

  React.useEffect(() => {
    document.documentElement.lang = locale;
    const url = new URL(location.href);
    for (const [key, value] of Object.entries({ lang: locale, theme, mode, scale })) {
      try { localStorage.setItem(`gov-ui:${key}`, value); } catch { /* private browsing */ }
      if (url.searchParams.has(key)) url.searchParams.set(key, value);
    }
    history.replaceState(history.state, "", url);
  }, [locale, theme, mode, scale, route]);

  React.useEffect(() => {
    const item = route.kind === "doc" ? ALL_SHOWCASE_ITEMS.find(i => i.slug === route.slug) : null;
    const label = item ? (vi ? item.titleVi : item.titleEn) : active ? nav[active] : "404";
    const path = item ? `/docs/${item.slug}` : active ? sectionToPath(active) : "/404";
    const canonical = `https://trungtien-org.github.io/gov-ui${path}`;
    document.title = `${label} · Gov UI`;
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonical);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", canonical);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", document.title);
    document.querySelector('meta[name="description"]')?.setAttribute("content", item
      ? vi ? item.descriptionVi : item.descriptionEn
      : `${label} — ${COPY[locale].heroDesc}`);
  }, [route, active, nav, locale, vi]);

  const link = (id: SectionId, children: React.ReactNode) => (
    <a key={id} href={buildHref(sectionToPath(id))} aria-current={active === id ? "page" : undefined}
      onClick={event => {
        if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
        event.preventDefault();
        navigate(sectionToPath(id));
      }}>{children}</a>
  );
  const ids = Object.keys(nav) as SectionId[];
  return (
    <div className="min-h-screen bg-[var(--gov-bg)] text-[var(--gov-text)]">
      <a href="#main-content" className="sr-only focus:not-sr-only">{vi ? "Tới nội dung chính" : "Skip to content"}</a>
      <header className="gov-no-print border-b border-[var(--gov-border)] bg-[var(--gov-surface)]">
        <div className="docs-bar mx-auto max-w-7xl px-4 sm:px-6">
          {link("overview", <span className="flex items-center gap-2 font-semibold"><GovEmblemIcon size={22} />gov-ui</span>)}
          <nav aria-label={vi ? "Điều hướng chính" : "Main navigation"}>
            {ids.slice(1).map(id => link(id, nav[id]))}
          </nav>
          <select className="docs-menu" aria-label={vi ? "Đi tới" : "Navigate"} value={active ?? ""}
            onChange={event => navigate(sectionToPath(event.target.value as SectionId))}>
            {!active && <option disabled value="">{vi ? "Tài liệu" : "Docs"}</option>}
            {ids.map(id => <option key={id} value={id}>{nav[id]}</option>)}
          </select>
          <div className="docs-actions">
            <button onClick={toggleMode}>{mode === "light" ? vi ? "Tối" : "Dark" : vi ? "Sáng" : "Light"}</button>
            <button onClick={() => setLocale(vi ? "en" : "vi")} aria-label={vi ? "Switch to English" : "Chuyển sang tiếng Việt"}>{vi ? "EN" : "VI"}</button>
          </div>
          <div className="docs-tools">
            <select id="gov-theme-select" aria-label={vi ? "Giao diện" : "Theme"} value={theme}
              onChange={e => setTheme(e.target.value as GovTheme)}>
              {GOV_THEMES.map(id => <option key={id} value={id}>{vi ? GOV_THEME_META[id].labelVi : GOV_THEME_META[id].labelEn}</option>)}
            </select>
            <select aria-label={vi ? "Cỡ chữ" : "Text size"} value={scale} onChange={event => setScale(event.target.value as GovScale)}>
              <option value="sm">{vi ? "Cỡ chữ: Nhỏ" : "Text size: Small"}</option>
              <option value="md">{vi ? "Cỡ chữ: Mặc định" : "Text size: Default"}</option>
              <option value="lg">{vi ? "Cỡ chữ: Lớn" : "Text size: Large"}</option>
            </select>
          </div>
        </div>
      </header>
      <main id="main-content" tabIndex={-1} className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-10 focus:outline-none">
        {active === "overview" && <OverviewSection locale={locale} onNavigate={id => navigate(sectionToPath(id))} />}
        {Page && <Page locale={locale} onNavigatePath={navigate} />}
        {route.kind === "doc" && <DocDetailSection key={route.slug} slug={route.slug} locale={locale} onNavigatePath={navigate} />}
        {route.kind === "not-found" && <Portal404 onGoHome={() => navigate("/")} />}
      </main>
    </div>
  );
}

export default function App() {
  const theme = preference("theme") as GovTheme;
  const scale = preference("scale") as GovScale;
  return (
    <GovProvider defaultTheme={GOV_THEMES.includes(theme) ? theme : "gov-portal"}
      defaultMode={preference("mode") === "dark" ? "dark" : "light"}
      defaultScale={scale === "lg" || scale === "sm" ? scale : "md"}>
      <DocsShell />
    </GovProvider>
  );
}
