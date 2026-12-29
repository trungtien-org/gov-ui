/**
 * @registry name="vneid-sso-auth-card" type="block" title="Citizen & University SSO Auth Card (Demo)" description="Sample login card illustrating citizen digital ID SSO (UI demo), Official Cadre SSO, and University Student SSO with 6-digit OTP verification." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";
import { FormField } from "../components/form-field";
import { Input } from "../components/input";
import { OtpInput } from "../components/otp-input";
import { Tabs } from "../components/tabs";
import { ShieldCheckIcon, VneidCardIcon } from "../icons/GovIcon";

export interface VneidSsoAuthCardProps {
  className?: string;
}

export function VneidSsoAuthCard({ className }: VneidSsoAuthCardProps) {
  const [identifier, setIdentifier] = React.useState("000000000001");
  const [step, setStep] = React.useState<"credentials" | "otp" | "done">("credentials");
  const [otp, setOtp] = React.useState("482910");

  return (
    <Card className={cn("w-full max-w-md", className)}>
      <CardHeader shaded>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <VneidCardIcon size={18} className="text-[var(--gov-primary)]" />
            <CardTitle>Đăng nhập Cổng Xác thực Tập trung</CardTitle>
          </div>
          <Badge variant="success" size="sm">
            SSO 2FA
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        {step === "done" ? (
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2 text-[var(--gov-success)] font-semibold">
              <ShieldCheckIcon size={18} />
              <span>Xác thực định danh mức 2 thành công!</span>
            </div>
            <p className="text-xs text-[var(--gov-muted)]">
              Phiên làm việc được cấp cho tài khoản <strong className="font-mono">{identifier}</strong>.
            </p>
            <Button variant="outline" size="sm" onClick={() => setStep("credentials")}>
              Đăng xuất phiên mẫu
            </Button>
          </div>
        ) : step === "otp" ? (
          <div className="space-y-4">
            <p className="text-xs text-[var(--gov-muted)]">
              Nhập mã OTP 6 chữ số minh họa gửi tới ứng dụng Định danh điện tử (SSO Mẫu) / SMS cho tài khoản{" "}
              <strong className="font-mono text-[var(--gov-text)]">{identifier}</strong>:
            </p>
            <OtpInput value={otp} onChange={setOtp} />
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setStep("credentials")}>
                Quay lại
              </Button>
              <Button
                variant="primary"
                size="sm"
                disabled={otp.length < 6}
                onClick={() => setStep("done")}
              >
                Xác nhận OTP
              </Button>
            </div>
          </div>
        ) : (
          <Tabs
            items={[
              {
                value: "vneid",
                label: "Định danh điện tử (SSO Mẫu)",
                content: (
                  <div className="space-y-3">
                    <FormField
                      htmlFor="sso-cccd"
                      label="Số định danh cá nhân mẫu (12 chữ số)"
                      required
                    >
                      <Input
                        id="sso-cccd"
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                        className="font-mono gov-tabular"
                      />
                    </FormField>
                    <Button variant="primary" className="w-full" onClick={() => setStep("otp")}>
                      Tiếp tục với SSO Mẫu (Minh họa UI)
                    </Button>
                  </div>
                ),
              },
              {
                value: "university",
                label: "SSO Sinh viên / Cán bộ",
                content: (
                  <div className="space-y-3">
                    <FormField htmlFor="sso-edu" label="Email trường mẫu / Mã sinh viên (*.example.vn)" required>
                      <Input
                        id="sso-edu"
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                        placeholder="sv230001@truong-mau.example.vn"
                      />
                    </FormField>
                    <Button variant="primary" className="w-full" onClick={() => setStep("otp")}>
                      Đăng nhập Tài khoản Nhà trường
                    </Button>
                  </div>
                ),
              },
            ]}
          />
        )}
      </CardContent>
    </Card>
  );
}
