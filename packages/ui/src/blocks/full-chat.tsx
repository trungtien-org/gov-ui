/**
 * @registry name="full-chat" type="block" title="Citizen & Student Support Chat" description="Interactive online support channel connecting citizens/students with one-stop officers or AI advisors." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";
import { Input } from "../components/input";

interface ChatMessage {
  id: string;
  sender: "user" | "officer";
  author: string;
  text: string;
  time: string;
}

const INITIAL_MSGS: ChatMessage[] = [
  {
    id: "m1",
    sender: "officer",
    author: "Bộ phận Một cửa Điện tử",
    text: "Xin chào công dân/sinh viên. Tôi có thể hỗ trợ tra cứu mã hồ sơ, lịch thi hoặc hướng dẫn nộp thủ tục trực tuyến.",
    time: "09:10",
  },
  {
    id: "m2",
    sender: "user",
    author: "Công dân",
    text: "Cho tôi hỏi thời hạn giải quyết hồ sơ cấp bản sao văn bằng là bao lâu?",
    time: "09:11",
  },
  {
    id: "m3",
    sender: "officer",
    author: "Bộ phận Một cửa Điện tử",
    text: "Thủ tục cấp bản sao văn bằng từ sổ gốc được giải quyết trong 02 ngày làm việc kể từ khi nhận đủ hồ sơ hợp lệ.",
    time: "09:11",
  },
];

export interface FullChatProps {
  className?: string;
}

export function FullChat({ className }: FullChatProps) {
  const [messages, setMessages] = React.useState<ChatMessage[]>(INITIAL_MSGS);
  const [draft, setDraft] = React.useState("");

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = draft.trim();
    if (!clean) return;
    const now = "09:15";
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", author: "Công dân", text: clean, time: now },
      {
        id: `o-${Date.now() + 1}`,
        sender: "officer",
        author: "Bộ phận Một cửa Điện tử",
        text: `Đã tiếp nhận câu hỏi “${clean}”. Bạn có thể dùng mục Tra cứu Hồ sơ hoặc gọi Tổng đài 1800 0000 (Số mẫu) để được hỗ trợ ngay.`,
        time: now,
      },
    ]);
    setDraft("");
  };

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <div className="flex items-center justify-between gap-2">
          <CardTitle>Kênh Hỗ trợ Công dân & Sinh viên Trực tuyến</CardTitle>
          <Badge variant="success" size="sm">
            Trực tuyến
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
          {messages.map((m) => (
            <div
              key={m.id}
              className={cn(
                "rounded-[var(--gov-radius-sm)] p-3 text-sm border max-w-[88%]",
                m.sender === "user"
                  ? "ml-auto bg-[var(--gov-primary-soft)] border-[var(--gov-primary)]/40"
                  : "bg-[var(--gov-surface-alt)]/60 border-[var(--gov-border)]",
              )}
            >
              <div className="flex items-center justify-between gap-3 text-[0.6875rem] font-semibold text-[var(--gov-muted)] mb-1">
                <span>{m.author}</span>
                <span className="font-mono">{m.time}</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--gov-text)]">{m.text}</p>
            </div>
          ))}
        </div>
        <form onSubmit={send} className="flex gap-2 pt-2 border-t border-[var(--gov-border)]">
          <Input
            aria-label="Nhập câu hỏi hỗ trợ"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Nhập câu hỏi về thủ tục, học phí, văn bằng..."
          />
          <Button type="submit" variant="primary" className="shrink-0">
            Gửi
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
