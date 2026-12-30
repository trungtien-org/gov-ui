/**
 * @registry name="ai-agent-card" type="block" title="Public Service & Academic AI Agent Card" description="Transparent institutional AI assistant card for procedure guidance and student academic advising with citations and disclaimer." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";
import { AdvisorAiIcon } from "../icons/GovIcon";

export interface AiAgentCardProps {
  name?: string;
  role?: string;
  status?: string;
  citations?: string[];
  className?: string;
}

export function AiAgentCard({
  name = "Trợ lý Thủ tục & Cố vấn Học tập AI",
  role = "Tra cứu quy chế đào tạo tín chỉ & thủ tục hành chính mức độ 4",
  status = "Đang trực 24/7",
  citations = ["Nghị định 30/2020/NĐ-CP", "Quy chế đào tạo mẫu", "Cổng DVC Minh họa"],
  className,
}: AiAgentCardProps) {
  const [answer, setAnswer] = React.useState(
    "Công dân có thể nộp trực tuyến hồ sơ cấp bản sao văn bằng bằng tài khoản Định danh điện tử (SSO Mẫu). Thời hạn giải quyết theo quy định mẫu là 02 ngày làm việc.",
  );

  const presets = [
    {
      q: "Điều kiện xét học bổng Khuyến khích học tập?",
      a: "Sinh viên cần đạt GPA học kỳ từ 3.20/4.00 (loại Giỏi trở lên), điểm rèn luyện từ 80 điểm và đăng ký tối thiểu 15 tín chỉ/học kỳ.",
    },
    {
      q: "Thể thức ký số Nghị định 30 gồm những gì?",
      a: "Văn bản điện tử phải có đủ Quốc hiệu, Tiêu ngữ, Số/Ký hiệu, Nơi nhận và Khung chữ ký số CA hiển thị tên cơ quan, người ký và thời gian ký.",
    },
  ];

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AdvisorAiIcon size={20} className="text-[var(--gov-primary)]" />
            <div>
              <CardTitle>{name}</CardTitle>
              <div className="text-xs text-[var(--gov-muted)]">{role}</div>
            </div>
          </div>
          <Badge variant="success" size="sm">
            {status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/50 p-3.5 text-sm leading-relaxed text-[var(--gov-text)]">
          {answer}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {presets.map((p) => (
            <Button key={p.q} variant="outline" size="sm" onClick={() => setAnswer(p.a)}>
              {p.q}
            </Button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[var(--gov-border)] text-[0.6875rem] text-[var(--gov-muted)]">
          <span className="font-semibold">Nguồn trích dẫn:</span>
          {citations.map((c) => (
            <Badge key={c} size="sm" variant="default">
              {c}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
