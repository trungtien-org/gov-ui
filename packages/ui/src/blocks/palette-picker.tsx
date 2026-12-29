/**
 * @registry name="palette-picker" type="block" title="Institutional Theme & Contrast Picker" description="Visual token swatch inspector comparing the 5 institutional themes and their verified WCAG contrast pairs." dependencies=""
 */
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";
import { GOV_THEMES, GOV_THEME_META } from "../lib/types";
import { useGov } from "../provider/GovProvider";

export interface PalettePickerProps {
  className?: string;
}

export function PalettePicker({ className }: PalettePickerProps) {
  const { theme, setTheme } = useGov();

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <CardTitle>Bảng Màu & Biến thể Thể chế (WCAG AA/AAA)</CardTitle>
      </CardHeader>
      <CardContent className="grid sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
        {GOV_THEMES.map((id) => {
          const m = GOV_THEME_META[id];
          const active = theme === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => setTheme(id)}
              className={cn(
                "text-left p-3 rounded-[var(--gov-radius-sm)] border cursor-pointer space-y-2 transition-colors",
                active
                  ? "border-[var(--gov-primary)] ring-2 ring-[var(--gov-primary)]/25 bg-[var(--gov-surface)]"
                  : "border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/40 hover:bg-[var(--gov-surface)]",
              )}
            >
              <div className="flex items-center gap-1.5">
                <span className="h-5 w-5 rounded-[2px] border border-black/15" style={{ background: m.primaryHex }} />
                <span className="h-5 w-5 rounded-[2px] border border-black/15" style={{ background: m.accentHex }} />
                <span className="h-5 w-5 rounded-[2px] border border-black/15" style={{ background: m.bgHex }} />
              </div>
              <div className="text-xs font-semibold text-[var(--gov-text)]">
                {m.code} {m.labelVi}
              </div>
              <Badge size="sm" variant={m.wcagTarget === "AAA" ? "success" : "info"}>
                WCAG {m.wcagTarget}
              </Badge>
            </button>
          );
        })}
      </CardContent>
    </Card>
  );
}
