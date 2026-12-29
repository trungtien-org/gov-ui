import type { SectionId } from "./i18n";

export type AppRoute =
  | { kind: "section"; section: SectionId }
  | { kind: "doc"; slug: string }
  | { kind: "not-found"; pathname: string };

const BASE_PREFIX = (import.meta.env.BASE_URL || "/").replace(/\/+$/, "");

export function getBasePrefix(): string {
  return BASE_PREFIX;
}

export function stripBasePath(pathname: string): string {
  let path = pathname || "/";
  if (BASE_PREFIX && path.startsWith(BASE_PREFIX)) {
    path = path.slice(BASE_PREFIX.length) || "/";
  }
  if (!path.startsWith("/")) path = `/${path}`;
  if (path.length > 1 && path.endsWith("/")) {
    path = path.slice(0, -1);
  }
  return path;
}

export function buildHref(routePath: string): string {
  const normalized = routePath.startsWith("/") ? routePath : `/${routePath}`;
  if (!BASE_PREFIX) return normalized;
  return normalized === "/" ? `${BASE_PREFIX}/` : `${BASE_PREFIX}${normalized}`;
}

export function sectionToPath(section: SectionId): string {
  switch (section) {
    case "overview":
      return "/";
    case "components":
      return "/components";
    case "blocks":
      return "/blocks";
    case "studios":
      return "/studios";
    case "templates":
      return "/templates";
    case "icons":
      return "/icons";
    case "skills":
      return "/skills";
    case "releases":
      return "/releases";
  }
}

export function parseRoute(pathname: string, search = ""): AppRoute {
  const clean = stripBasePath(pathname);

  if (clean === "/") {
    const sp = new URLSearchParams(search);
    const legacyTab = sp.get("tab");
    if (legacyTab === "components") return { kind: "section", section: "components" };
    if (legacyTab === "blocks") return { kind: "section", section: "blocks" };
    if (legacyTab === "studios") return { kind: "section", section: "studios" };
    if (legacyTab === "templates") return { kind: "section", section: "templates" };
    if (legacyTab === "icons") return { kind: "section", section: "icons" };
    if (legacyTab === "ai" || legacyTab === "skills") return { kind: "section", section: "skills" };
    if (legacyTab === "releases") return { kind: "section", section: "releases" };
    return { kind: "section", section: "overview" };
  }

  if (clean === "/components") return { kind: "section", section: "components" };
  if (clean === "/blocks") return { kind: "section", section: "blocks" };
  if (clean === "/studios") return { kind: "section", section: "studios" };
  if (clean === "/templates") return { kind: "section", section: "templates" };
  if (clean === "/icons") return { kind: "section", section: "icons" };
  if (clean === "/skills" || clean === "/ai") return { kind: "section", section: "skills" };
  if (clean === "/releases") return { kind: "section", section: "releases" };
  if (clean === "/404") return { kind: "not-found", pathname: clean };

  if (clean.startsWith("/docs/")) {
    const slug = decodeURIComponent(clean.slice("/docs/".length)).trim();
    if (slug && !slug.includes("/")) {
      return { kind: "doc", slug };
    }
  }

  return { kind: "not-found", pathname: clean };
}
