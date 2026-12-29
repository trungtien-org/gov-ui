/**
 * @registry name="gov-metric-grid" type="block" title="Government Transparency Metric Grid" description="Public transparency KPI dashboard showing on-time dossier resolution rate (99.4%), satisfaction score, digital signatures issued, and average turnaround." dependencies=""
 */
import { cn } from "../lib/cn";
import { AnimatedNumber } from "../components/animated-number";
import { Badge } from "../components/badge";
import { Card, CardContent } from "../components/card";

export interface GovMetricItem {
  id: string;
  label: string;
  value: number;
  decimals?: number;
  suffix?: string;
  trend: string;
  tone?: "success" | "info" | "primary" | "warning";
}

const DEFAULT_METRICS: GovMetricItem[] = [
  {
    id: "ontime",
    label: "Hồ sơ giải quyết đúng hạn",
    value: 99.4,
    decimals: 1,
    suffix: "%",
    trend: "+0.8% so với quý trước",
    tone: "success",
  },
  {
    id: "dossiers",
    label: "Hồ sơ trực tuyến toàn trình",
    value: 14820,
    trend: "Mức độ 4 · SSO Mẫu",
    tone: "primary",
  },
  {
    id: "satisfaction",
    label: "Mức độ hài lòng công dân",
    value: 96.8,
    decimals: 1,
    suffix: "%",
    trend: "12.405 lượt đánh giá",
    tone: "info",
  },
  {
    id: "turnaround",
    label: "Thời gian xử lý trung bình",
    value: 1.4,
    decimals: 1,
    suffix: " ngày",
    trend: "Rút ngắn 42% theo NĐ30",
    tone: "warning",
  },
];

export interface GovMetricGridProps {
  metrics?: GovMetricItem[];
  className?: string;
}

export function GovMetricGrid({ metrics = DEFAULT_METRICS, className }: GovMetricGridProps) {
  return (
    <div className={cn("grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5", className)}>
      {metrics.map((m) => (
        <Card key={m.id}>
          <CardContent className="p-4 space-y-2">
            <div className="text-xs font-semibold text-[var(--gov-muted)]">{m.label}</div>
            <div className="text-2xl font-semibold text-[var(--gov-text)]">
              <AnimatedNumber value={m.value} decimals={m.decimals ?? 0} suffix={m.suffix ?? ""} />
            </div>
            <Badge size="sm" variant={m.tone ?? "default"}>
              {m.trend}
            </Badge>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
