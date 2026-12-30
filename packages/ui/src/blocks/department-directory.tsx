/**
 * @registry name="department-directory" type="block" title="Department & Faculty Directory" description="Searchable directory of University Faculties, Research Institutes, Administrative Departments, and One-Stop Offices with room, hotline, and hours." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";
import { Input } from "../components/input";

export interface DepartmentEntry {
  id: string;
  name: string;
  group: string;
  location: string;
  hotline: string;
  email: string;
  hours: string;
}

const DEFAULT_DEPARTMENTS: DepartmentEntry[] = [
  {
    id: "d1",
    name: "Bộ phận Một cửa Điện tử Mẫu & Tiếp công dân",
    group: "Hành chính công",
    location: "Tầng 1, Nhà Điều hành Mẫu",
    hotline: "1800 0000 (nhánh mẫu 1)",
    email: "motcua@coquan-mau.example.vn",
    hours: "07:30 – 11:30 · 13:30 – 17:00 (T2–T6)",
  },
  {
    id: "d2",
    name: "Phòng Đào tạo — Trường ĐH Minh họa (MHU)",
    group: "Đào tạo",
    location: "Phòng 104, Nhà E3 (Mẫu)",
    hotline: "(024) 0000 0001 (Số mẫu)",
    email: "daotao@truong-mau.example.vn",
    hours: "08:00 – 11:30 · 13:30 – 16:30 (T2–T6)",
  },
  {
    id: "d3",
    name: "Khoa Công nghệ Thông tin — ĐH Minh họa",
    group: "Khoa / Viện",
    location: "Tầng 3, Tòa nhà G2 (Mẫu)",
    hotline: "(024) 0000 0002 (Số mẫu)",
    email: "cntt@truong-mau.example.vn",
    hours: "08:00 – 17:00 (T2–T6)",
  },
  {
    id: "d4",
    name: "Phòng Văn thư — Lưu trữ & Chứng thực số Mẫu",
    group: "Văn thư QLVB",
    location: "Phòng 201, Nhà A1 (Mẫu)",
    hotline: "(024) 0000 0003 (Số mẫu)",
    email: "vanthu@coquan-mau.example.vn",
    hours: "07:30 – 17:00 (T2–T6)",
  },
];

export interface DepartmentDirectoryProps {
  departments?: DepartmentEntry[];
  className?: string;
}

export function DepartmentDirectory({
  departments = DEFAULT_DEPARTMENTS,
  className,
}: DepartmentDirectoryProps) {
  const [q, setQ] = React.useState("");

  const filtered = departments.filter((d) => {
    const query = q.trim().toLowerCase();
    if (!query) return true;
    return (
      d.name.toLowerCase().includes(query) ||
      d.group.toLowerCase().includes(query) ||
      d.location.toLowerCase().includes(query)
    );
  });

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <CardTitle>Danh bạ Khoa / Phòng ban & Bộ phận Một cửa</CardTitle>
          <Input
            aria-label="Tìm kiếm đơn vị"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Tìm phòng ban, địa điểm..."
            className="sm:max-w-xs h-9"
          />
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid sm:grid-cols-2 gap-3">
          {filtered.map((dept) => (
            <div
              key={dept.id}
              className="rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/40 p-3.5 space-y-1.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="text-sm font-semibold text-[var(--gov-text)] leading-snug">
                  {dept.name}
                </div>
                <Badge size="sm" variant="outline">
                  {dept.group}
                </Badge>
              </div>
              <div className="text-xs text-[var(--gov-muted)]">{dept.location}</div>
              <div className="text-xs font-mono text-[var(--gov-primary-soft-fg)] gov-tabular">
                {dept.hotline} · {dept.email}
              </div>
              <div className="text-[0.6875rem] text-[var(--gov-muted)]">Giờ tiếp: {dept.hours}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
