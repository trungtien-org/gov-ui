/**
 * @registry name="gov-theme-bar" type="block" title="Gov Institutional Theme Bar" description="Refined segmented control bar switching all 5 institutional themes (gov-portal, university, admin-ops, civic-aaa, decree-doc), Light/Dark mode, and citizen font scale." dependencies=""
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
        "rounded-[var(--gov-radius)] border border-[var(--gov-border)] bg-[var(--gov-surface)] p-1.5 flex flex-wrap items-center justify-between gap-2",
        className,
      )}
    >
      <div
        className="flex flex-wrap items-center gap-1"
        role="group"
        aria-label={locale === "vi" ? "Chọn biến thể giao diện" : "Select institutional theme"}
      >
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
                "inline-flex h-7 items-center gap-1.5 px-2.5 text-[12px] font-medium rounded-[var(--gov-radius-control)] cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]",
                active
                  ? "bg-[var(--gov-primary)] text-[var(--gov-primary-fg)]"
                  : "text-[var(--gov-muted)] hover:text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)]",
              )}
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full shrink-0"
                style={{ backgroundColor: active ? "currentColor" : meta.primaryHex }}
              />
              <span>{locale === "vi" ? meta.labelVi : meta.labelEn}</span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-1.5">
        <div
          role="group"
          aria-label={locale === "vi" ? "Cỡ chữ" : "Font scale"}
          className="inline-flex h-7 items-center rounded-[var(--gov-radius-control)] bg-[var(--gov-surface-alt)] p-0.5"
        >
          {scales.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={scale === s.id}
              onClick={() => setScale(s.id)}
              className={cn(
                "px-2 h-6 text-[11px] font-medium rounded-[var(--gov-radius-sm)] cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]",
                scale === s.id
                  ? "bg-[var(--gov-surface)] text-[var(--gov-text)] shadow-xs"
                  : "text-[var(--gov-muted)] hover:text-[var(--gov-text)]",
              )}
            >
              {s.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={toggleMode}
          className="h-7 px-2.5 text-[12px] font-medium rounded-[var(--gov-radius-control)] border border-[var(--gov-border)] bg-[var(--gov-surface)] text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)] cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]"
        >
          {mode === "light"
            ? locale === "vi"
              ? "Tối"
              : "Dark"
            : locale === "vi"
              ? "Sáng"
              : "Light"}
        </button>
      </div>
    </div>
  );
}
