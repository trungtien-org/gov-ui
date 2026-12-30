/**
 * @registry name="focus-timer" type="block" title="Exam & SLA Focus Timer" description="Interactive session timer for online university exams, thesis defenses, and one-stop counter SLA intervals." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Button } from "../components/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";

export interface FocusTimerProps {
  initialMinutes?: number;
  label?: string;
  className?: string;
}

export function FocusTimer({
  initialMinutes = 45,
  label = "Đồng hồ Phiên thi / Xử lý Hồ sơ",
  className,
}: FocusTimerProps) {
  const [seconds, setSeconds] = React.useState(initialMinutes * 60);
  const [running, setRunning] = React.useState(false);

  React.useEffect(() => {
    if (!running || seconds <= 0) return;
    const id = window.setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(id);
  }, [running, seconds]);

  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");

  return (
    <Card className={cn("w-full max-w-sm", className)}>
      <CardHeader shaded>
        <CardTitle>{label}</CardTitle>
      </CardHeader>
      <CardContent className="text-center space-y-3">
        <div className="text-4xl font-mono font-semibold text-[var(--gov-primary-soft-fg)] gov-tabular">
          {mins}:{secs}
        </div>
        <div className="flex justify-center gap-2">
          <Button variant="primary" size="sm" onClick={() => setRunning((r) => !r)}>
            {running ? "Tạm dừng" : "Bắt đầu"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setRunning(false);
              setSeconds(initialMinutes * 60);
            }}
          >
            Đặt lại
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
