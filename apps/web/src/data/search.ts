import type { ShowcaseEntry } from "./types";

const aliases: Record<string, string[]> = {
  button: ["nút bấm"], input: ["ô nhập"], dialog: ["modal", "hộp thoại"],
  "dossier-status-tracker": ["case tracker"], "academic-schedule-grid": ["timetable"],
  "official-document-viewer": ["document viewer"], "digital-signature-badge": ["signature status"],
  "appointment-booking": ["đặt lịch", "book a slot"], "step-by-step": ["procedure steps"],
};

function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("đ", "d").replace(/[\s-]+/g, "");
}

export function searchCatalog(items: ShowcaseEntry[], query: string, group: string) {
  const q = normalize(query);
  function score(item: ShowcaseEntry) {
    const matches = (text: string) => normalize(text).includes(q);
    const names = [item.slug, item.titleVi, item.titleEn];
    if (q && names.some(name => normalize(name) === q)) return 0;
    if (names.some(matches)) return 1;
    if (aliases[item.slug]?.some(matches)) return 2;
    if ([item.groupVi, item.groupEn].some(matches)) return 3;
    if ([item.descriptionVi, item.descriptionEn].some(matches)) return 4;
    return -1;
  }
  return items.filter(item => group === "ALL" || group === item.groupEn)
    .map(item => ({ item, rank: score(item) }))
    .filter(({ rank }) => rank >= 0)
    .sort((a, b) => a.rank - b.rank || Number(a.item.groupEn === "Foundation") - Number(b.item.groupEn === "Foundation"))
    .map(({ item }) => item);
}
