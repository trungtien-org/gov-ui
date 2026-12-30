/**
 * @registry name="weather-advisory-card" type="block" title="Civil Defense & Campus Weather Advisory" description="Official weather and natural disaster advisory card for municipal civil defense and university campus announcements." dependencies=""
 */
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";
import { WeatherAlertIcon } from "../icons/GovIcon";

export interface WeatherAdvisoryCardProps {
  region?: string;
  level?: string;
  temperature?: string;
  advisory?: string;
  className?: string;
}

export function WeatherAdvisoryCard({
  region = "Khu vực Minh họa · Miền Bắc (Dữ liệu mẫu)",
  level = "Cấp độ rủi ro 1 · Theo dõi",
  temperature = "19°C",
  advisory = "Đêm và sáng trời rét nhẹ, có mưa nhỏ rải rác. Các cơ sở đào tạo chủ động nhắc sinh viên giữ ấm và đảm bảo an toàn giao thông giờ cao điểm.",
  className,
}: WeatherAdvisoryCardProps) {
  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <WeatherAlertIcon size={18} className="text-[var(--gov-warning)]" />
            <CardTitle>Bản tin Cảnh báo Thời tiết & Phòng chống Thiên tai</CardTitle>
          </div>
          <Badge variant="warning" size="sm">
            {level}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-sm font-semibold text-[var(--gov-text)]">{region}</div>
          <p className="text-xs text-[var(--gov-muted)] leading-relaxed max-w-xl">{advisory}</p>
        </div>
        <div className="text-right shrink-0 rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)] px-4 py-2">
          <div className="text-2xl font-mono font-semibold text-[var(--gov-primary-soft-fg)] gov-tabular">
            {temperature}
          </div>
          <div className="text-[0.6875rem] text-[var(--gov-muted)]">Cập nhật 09:00</div>
        </div>
      </CardContent>
    </Card>
  );
}
