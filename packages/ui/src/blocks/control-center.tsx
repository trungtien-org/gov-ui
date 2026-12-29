/**
 * @registry name="control-center" type="block" title="Accessibility & System Control Center" description="Quick settings panel controlling font scale (A-/A/A+), Light/Dark mode, high contrast, reduced motion, and A4 print preview." dependencies=""
 */
import { cn } from "../lib/cn";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";
import { Switch } from "../components/switch";
import { ToggleGroup } from "../components/toggle-group";
import { useGov } from "../provider/GovProvider";
import type { GovScale } from "../lib/types";

export interface ControlCenterProps {
  className?: string;
}

export function ControlCenter({ className }: ControlCenterProps) {
  const {
    mode,
    toggleMode,
    scale,
    setScale,
    highContrast,
    setHighContrast,
    reducedMotion,
    setReducedMotion,
  } = useGov();

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <CardTitle>Bảng Điều khiển Trợ năng & Hiển thị Công dân</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-sm font-semibold text-[var(--gov-text)]">Cỡ chữ hiển thị</div>
            <div className="text-xs text-[var(--gov-muted)]">Hỗ trợ người cao tuổi và người thị lực kém</div>
          </div>
          <ToggleGroup
            value={scale}
            onValueChange={(v) => setScale(v as GovScale)}
            ariaLabel="Chọn cỡ chữ"
            options={[
              { value: "sm", label: "A- Nhỏ" },
              { value: "md", label: "A Chuẩn" },
              { value: "lg", label: "A+ Lớn" },
            ]}
          />
        </div>
        <div className="grid sm:grid-cols-3 gap-3 pt-2 border-t border-[var(--gov-border)]">
          <Switch
            checked={mode === "dark"}
            onCheckedChange={toggleMode}
            label="Chế độ Tối"
            description="Giảm chói khi làm việc ban đêm"
          />
          <Switch
            checked={highContrast}
            onCheckedChange={setHighContrast}
            label="Tương phản cao"
            description="Đậm đường viền 2px"
          />
          <Switch
            checked={reducedMotion}
            onCheckedChange={setReducedMotion}
            label="Giảm chuyển động"
            description="Tắt hiệu ứng động"
          />
        </div>
      </CardContent>
    </Card>
  );
}
