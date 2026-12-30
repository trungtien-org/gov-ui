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

const SAMPLE_ENTRIES = [
  "HS-042 · Cấp bản sao văn bằng tốt nghiệp",
  "HS-108 · Xác nhận thông tin cư trú mẫu (CT07)",
  "SV-215 · Cấp lại thẻ sinh viên & xác nhận đang học",
  "LT-089 · Trích lục văn bản lưu trữ Nghị định 30",
];

export function Portal404({
  hotline = "1800 0000 (Số mẫu)",
  onGoHome,
  className,
}: Portal404Props) {
  const [query, setQuery] = React.useState("");
  const [searched, setSearched] = React.useState<string | null>(null);

  const matches = React.useMemo(() => {
    const q = (searched ?? "").trim().toLowerCase();
    if (!q) return [];
    return SAMPLE_ENTRIES.filter((item) => item.toLowerCase().includes(q));
  }, [searched]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(query.trim() || "HS-042");
  };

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
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2 max-w-lg">
          <Input
            aria-label="Tìm thủ tục hoặc văn bản"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm tên thủ tục, số văn bản (VD: văn bằng, HS-042)..."
          />
          <Button type="submit" variant="primary">
            Tìm kiếm
          </Button>
          {onGoHome && (
            <Button type="button" variant="outline" onClick={onGoHome}>
              Về Trang chủ
            </Button>
          )}
        </form>
        {searched !== null && (
          <div role="status" className="text-xs text-[var(--gov-muted)] space-y-1.5 pt-1">
            {matches.length > 0 ? (
              <>
                <div className="font-semibold text-[var(--gov-text)]">
                  Gợi ý mẫu khớp với “{searched}”:
                </div>
                <ul className="list-disc pl-5 space-y-0.5">
                  {matches.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </>
            ) : (
              <div>Không thấy mục mẫu nào khớp “{searched}”. Thử từ khóa “HS-042” hoặc “văn bằng”.</div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
