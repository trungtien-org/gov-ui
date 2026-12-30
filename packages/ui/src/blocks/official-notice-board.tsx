/**
 * @registry name="official-notice-board" type="block" title="Official Notice Board" description="Public agency and university bulletin board with HỎA TỐC, KHẨN, and MỚI priority badges, document numbers, and category filters." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";
import { ToggleGroup } from "../components/toggle-group";

export interface NoticeItem {
  id: string;
  docNumber: string;
  title: string;
  category: "dao-tao" | "hanh-chinh" | "tuyen-sinh";
  date: string;
  urgency?: "hoa-toc" | "khan" | "moi";
}

const DEFAULT_NOTICES: NoticeItem[] = [
  {
    id: "n1",
    docNumber: "108/TB-MHU",
    title: "Thông báo mở cổng đăng ký học phần Học kỳ II năm học 2026–2027 (Trường ĐH Minh họa)",
    category: "dao-tao",
    date: "29/12/2026",
    urgency: "hoa-toc",
  },
  {
    id: "n2",
    docNumber: "452/CV-SHCM",
    title: "Triển khai tiếp nhận 100% hồ sơ thủ tục hành chính mức độ 4 qua Định danh điện tử (SSO Mẫu)",
    category: "hanh-chinh",
    date: "28/12/2026",
    urgency: "khan",
  },
  {
    id: "n3",
    docNumber: "89/TB-TS",
    title: "Công bố Đề án tuyển sinh đại học chính quy và học bổng tài năng năm 2027 (Mẫu)",
    category: "tuyen-sinh",
    date: "27/12/2026",
    urgency: "moi",
  },
  {
    id: "n4",
    docNumber: "412/QĐ-CQMH",
    title: "Lịch nghỉ lễ Tết Dương lịch và phương án trực bộ phận Một cửa năm 2027 (Mẫu)",
    category: "hanh-chinh",
    date: "26/12/2026",
  },
];

export interface OfficialNoticeBoardProps {
  notices?: NoticeItem[];
  className?: string;
}

export function OfficialNoticeBoard({
  notices = DEFAULT_NOTICES,
  className,
}: OfficialNoticeBoardProps) {
  const [cat, setCat] = React.useState("all");

  const filtered = notices.filter((n) => (cat === "all" ? true : n.category === cat));

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle>Bảng Thông báo & Văn bản Mới</CardTitle>
          <ToggleGroup
            value={cat}
            onValueChange={setCat}
            ariaLabel="Lọc chuyên mục thông báo"
            options={[
              { value: "all", label: "Tất cả" },
              { value: "hanh-chinh", label: "Hành chính" },
              { value: "dao-tao", label: "Đào tạo" },
              { value: "tuyen-sinh", label: "Tuyển sinh" },
            ]}
          />
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <ul className="divide-y divide-[var(--gov-border)]">
          {filtered.map((item) => (
            <li
              key={item.id}
              className="px-5 py-3.5 hover:bg-[var(--gov-surface-alt)]/50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  {item.urgency === "hoa-toc" && (
                    <Badge variant="danger" size="sm">
                      HỎA TỐC
                    </Badge>
                  )}
                  {item.urgency === "khan" && (
                    <Badge variant="warning" size="sm">
                      KHẨN
                    </Badge>
                  )}
                  {item.urgency === "moi" && (
                    <Badge variant="info" size="sm">
                      MỚI
                    </Badge>
                  )}
                  <span className="font-mono text-xs font-semibold text-[var(--gov-primary-soft-fg)]">
                    {item.docNumber}
                  </span>
                </div>
                <div className="text-sm font-semibold text-[var(--gov-text)] leading-snug">
                  {item.title}
                </div>
              </div>
              <div className="text-xs font-mono text-[var(--gov-muted)] shrink-0 gov-tabular">
                {item.date}
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
