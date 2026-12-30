/**
 * @registry name="notification-center" type="block" title="Institutional Notification Center" description="Inbox for signed dispatches, academic deadline alerts, and dossier updates with mark-all-read state." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";

interface NotificationItem {
  id: string;
  title: string;
  time: string;
  unread: boolean;
}

const INITIAL: NotificationItem[] = [
  { id: "1", title: "Hồ sơ H29.26-004821 đã chuyển sang bước Trình ký số Lãnh đạo", time: "10 phút trước", unread: true },
  { id: "2", title: "Thông báo mở cổng đăng ký học phần HKII 2026–2027", time: "1 giờ trước", unread: true },
  { id: "3", title: "Văn bản 428/QĐ-MHU đã được đóng dấu CA hợp lệ (Demo-CA)", time: "Hôm qua", unread: false },
];

export interface NotificationCenterProps {
  className?: string;
}

export function NotificationCenter({ className }: NotificationCenterProps) {
  const [items, setItems] = React.useState(INITIAL);
  const unreadCount = items.filter((i) => i.unread).length;

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CardTitle>Trung tâm Thông báo</CardTitle>
            <Badge variant={unreadCount > 0 ? "primary" : "default"} size="sm">
              {unreadCount} chưa đọc
            </Badge>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setItems((prev) => prev.map((i) => ({ ...i, unread: false })))}
          >
            Đánh dấu đã đọc tất cả
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <ul className="divide-y divide-[var(--gov-border)]">
          {items.map((item) => (
            <li
              key={item.id}
              className={cn(
                "px-4 py-3 flex items-start justify-between gap-3 text-sm",
                item.unread && "bg-[var(--gov-primary-soft)]/50",
              )}
            >
              <div className="space-y-0.5">
                <div className={cn("text-xs leading-snug", item.unread ? "font-semibold" : "font-medium")}>
                  {item.title}
                </div>
                <div className="text-[0.6875rem] text-[var(--gov-muted)]">{item.time}</div>
              </div>
              {item.unread && (
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[var(--gov-primary)] shrink-0" />
              )}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
