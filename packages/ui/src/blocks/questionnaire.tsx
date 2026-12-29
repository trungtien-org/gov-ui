/**
 * @registry name="questionnaire" type="block" title="Public Consultation Questionnaire" description="Structured policy consultation and student course evaluation survey with clear radio choices and submission summary." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Button } from "../components/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";
import { RadioGroup } from "../components/radio-group";

export interface QuestionnaireProps {
  className?: string;
}

export function Questionnaire({ className }: QuestionnaireProps) {
  const [channel, setChannel] = React.useState("sso-demo");
  const [submitted, setSubmitted] = React.useState(false);

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <CardTitle>Phiếu Khảo sát Ý kiến Công dân & Sinh viên</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {submitted ? (
          <div className="rounded-[var(--gov-radius-sm)] border border-[var(--gov-success)] bg-[var(--gov-success-soft)] p-4 text-sm text-[var(--gov-success-fg)] space-y-2">
            <div className="font-semibold">Đã ghi nhận phiếu khảo sát công khai!</div>
            <p className="text-xs">Lựa chọn ưu tiên của bạn: <strong>{channel.toUpperCase()}</strong>.</p>
            <Button variant="outline" size="sm" onClick={() => setSubmitted(false)}>
              Thực hiện lại
            </Button>
          </div>
        ) : (
          <>
            <RadioGroup
              legend="Bạn ưu tiên nhận kết quả giải quyết thủ tục hành chính qua kênh nào?"
              value={channel}
              onValueChange={setChannel}
              options={[
                { value: "sso-demo", label: "Bản điện tử ký số CA trên Cổng DVC / SSO Mẫu", hint: "Nhận ngay sau khi lãnh đạo ký số mẫu, miễn phí." },
                { value: "post", label: "Bưu chính công ích trả tại nhà", hint: "Giao tận địa chỉ đăng ký trong 2–3 ngày." },
                { value: "counter", label: "Nhận trực tiếp tại Bộ phận Một cửa", hint: "Mang theo giấy hẹn và CCCD." },
              ]}
            />
            <Button variant="primary" onClick={() => setSubmitted(true)}>
              Gửi phiếu khảo sát
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  );
}
