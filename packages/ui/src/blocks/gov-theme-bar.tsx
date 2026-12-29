/**
 * @registry name="gov-theme-bar" type="block" title="Gov Institutional Theme Bar" description="Interactive control bar switching all 5 institutional themes (gov-portal, university, admin-ops, civic-aaa, decree-doc), Light/Dark mode, and citizen font scale (A-/A/A+)." dependencies=""
 */
import { cn } from "../lib/cn";
import { useGov } from "../provider/GovProvider";
import { GOV_THEMES, GOV_THEME_META, type GovScale } from "../lib/types";

export interface GovThemeBarProps {
  locale?: "vi" | "en";
  className?: string;
}

export function GovThemeBar({ locale = "vi", className }: GovThemeBarProps) {
  const { theme, setTheme, mode, toggleMode, scale, setScale } = useGov();

  const scales: Array<{ id: GovScale; label: string }> = [
    { id: "sm", label: "A-" },
    { id: "md", label: "A" },
    { id: "lg", label: "A+" },
  ];

  return (
    <div
      className={cn(
        "gov-card p-3 flex flex-wrap items-center justify-between gap-3",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Chọn biến thể giao diện">
        {GOV_THEMES.map((t) => {
          const meta = GOV_THEME_META[t];
          const active = theme === t;
          return (
            <button
              key={t}
              type="button"
              aria-pressed={active}
              onClick={() => setTheme(t)}
              className={cn(
                "inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-[var(--gov-radius-sm)] border cursor-pointer transition-colors",
                active
                  ? "bg-[var(--gov-primary)] text-[var(--gov-primary-fg)] border-[var(--gov-primary)]"
                  : "bg-[var(--gov-surface)] text-[var(--gov-text)] border-[var(--gov-border)] hover:bg-[var(--gov-surface-alt)]",
              )}
            >
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full border border-black/20"
                style={{ backgroundColor: meta.primaryHex }}
              />
              <span>
                {meta.code} {locale === "vi" ? meta.labelVi : meta.labelEn}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-2">
        <div
          role="group"
          aria-label="Cỡ chữ"
          className="inline-flex rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] overflow-hidden"
        >
          {scales.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={scale === s.id}
              onClick={() => setScale(s.id)}
              className={cn(
                "px-2.5 py-1 text-xs font-bold cursor-pointer",
                scale === s.id
                  ? "bg-[var(--gov-primary)] text-[var(--gov-primary-fg)]"
                  : "bg-[var(--gov-surface)] text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)]",
              )}
            >
              {s.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={toggleMode}
          className="px-3 py-1 text-xs font-semibold rounded-[var(--gov-radius-sm)] border border-[var(--gov-border-strong)] bg-[var(--gov-surface)] text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)] cursor-pointer"
        >
          {mode === "light"
            ? locale === "vi"
              ? "Chế độ Tối"
              : "Dark Mode"
            : locale === "vi"
              ? "Chế độ Sáng"
              : "Light Mode"}
        </button>
      </div>
    </div>
  );
}
