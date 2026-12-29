/**
 * @registry name="portal-404" type="block" title="Official Portal 404 Page" description="GOV.UK-inspired 404 page with plain-language guidance, procedure search box, and public hotline." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Button } from "../components/button";
import { Card, CardContent } from "../components/card";
import { Input } from "../components/input";

export interface Portal404Props {
  hotline?: string;
  onGoHome?: () => void;
  className?: string;
}

export function Portal404({
  hotline = "1800 0000 (Số mẫu)",
  onGoHome,
  className,
}: Portal404Props) {
  const [query, setQuery] = React.useState("");

  return (
    <Card className={cn("w-full", className)}>
      <CardContent className="p-6 sm:p-8 space-y-4">
        <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--gov-danger)]">
          Mã lỗi HTTP 404 · Không tìm thấy trang
        </div>
        <h2 className="text-2xl font-semibold text-[var(--gov-text)]">
          Trang hoặc thủ tục bạn tìm hiện không tồn tại
        </h2>
        <p className="text-sm text-[var(--gov-muted)] max-w-xl leading-relaxed">
          Nếu bạn nhập địa chỉ trực tiếp, vui lòng kiểm tra lại chính tả. Nếu thủ tục hành chính đã
          được hợp nhất hoặc thay đổi mã, hãy tìm kiếm theo tên bên dưới hoặc liên hệ tổng đài{" "}
          <strong className="font-semibold text-[var(--gov-text)] gov-tabular">{hotline}</strong>.
        </p>
        <div className="flex flex-col sm:flex-row gap-2 max-w-lg">
          <Input
            aria-label="Tìm thủ tục hoặc văn bản"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm tên thủ tục, số văn bản, học phần..."
          />
          <Button variant="primary" onClick={onGoHome}>
            Tìm kiếm
          </Button>
          <Button variant="outline" onClick={onGoHome}>
            Về Trang chủ
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
