/**
 * @registry name="citizen-feedback-card" type="block" title="Citizen Feedback Card" description="Public petition submission and 5-level citizen satisfaction evaluation form with receipt confirmation." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Button } from "../components/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";
import { FormField } from "../components/form-field";
import { Textarea } from "../components/textarea";

const LEVELS = [
  { score: 1, label: "Rất không hài lòng" },
  { score: 2, label: "Không hài lòng" },
  { score: 3, label: "Bình thường" },
  { score: 4, label: "Hài lòng" },
  { score: 5, label: "Rất hài lòng" },
];

export interface CitizenFeedbackCardProps {
  className?: string;
}

export function CitizenFeedbackCard({ className }: CitizenFeedbackCardProps) {
  const [rating, setRating] = React.useState<number>(5);
  const [message, setMessage] = React.useState("");
  const [sent, setSent] = React.useState(false);

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <CardTitle>Phản ánh Kiến nghị & Đánh giá Hài lòng</CardTitle>
      </CardHeader>
      <CardContent>
        {sent ? (
          <div className="rounded-[var(--gov-radius-sm)] border border-[var(--gov-success)] bg-[var(--gov-success-soft)] p-4 text-sm text-[var(--gov-success-fg)] space-y-2">
            <div className="font-semibold">
              Cảm ơn công dân đã gửi đánh giá ({rating}/5 — {LEVELS[rating - 1].label})!
            </div>
            <p className="text-xs">
              Mã tiếp nhận phản ánh: <strong className="font-mono">PAKN-2026-1194</strong>. Cơ quan
              chủ quản sẽ phản hồi công khai trong vòng 03 ngày làm việc.
            </p>
            <Button variant="outline" size="sm" onClick={() => setSent(false)}>
              Gửi góp ý khác
            </Button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="space-y-4"
          >
            <div>
              <div className="text-sm font-semibold text-[var(--gov-text)] mb-2">
                Mức độ hài lòng về chất lượng giải quyết thủ tục
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {LEVELS.map((lvl) => (
                  <button
                    key={lvl.score}
                    type="button"
                    aria-pressed={rating === lvl.score}
                    onClick={() => setRating(lvl.score)}
                    className={cn(
                      "px-2 py-2 rounded-[var(--gov-radius-sm)] border text-center cursor-pointer transition-colors",
                      rating === lvl.score
                        ? "bg-[var(--gov-primary)] text-[var(--gov-primary-fg)] border-[var(--gov-primary)] font-semibold"
                        : "bg-[var(--gov-surface)] text-[var(--gov-text)] border-[var(--gov-border)] hover:bg-[var(--gov-surface-alt)]",
                    )}
                  >
                    <div className="text-base font-mono gov-tabular">{lvl.score}</div>
                    <div className="text-[0.625rem] leading-tight mt-0.5 hidden sm:block">
                      {lvl.label}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <FormField
              htmlFor="citizen-feedback-text"
              label="Nội dung phản ánh, kiến nghị (tùy chọn)"
              hint="Thông tin được chuyển thẳng đến Tổ kiểm soát Thủ tục hành chính."
            >
              <Textarea
                id="citizen-feedback-text"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Nhập ý kiến đóng góp hoặc phản ánh về quy trình tiếp nhận..."
              />
            </FormField>

            <Button type="submit" variant="primary">
              Gửi đánh giá công khai
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
