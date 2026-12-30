/**
 * @registry name="data-table" type="block" title="Data Table" description="Enterprise-grade institutional data table with search filter, column sorting, multi-row selection, pagination, and CSV export." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";
import { Input } from "../components/input";
import { Pagination } from "../components/pagination";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/table";

export interface DossierRow {
  code: string;
  title: string;
  unit: string;
  deadline: string;
  priority: "Hỏa tốc" | "Khẩn" | "Thường";
  status: "Đã ký số" | "Đang thụ lý" | "Chờ duyệt";
}

const DEFAULT_ROWS: DossierRow[] = [
  { code: "VB-2026-041", title: "Kế hoạch tuyển sinh đại học chính quy năm 2027", unit: "Phòng Đào tạo", deadline: "30/12/2026", priority: "Hỏa tốc", status: "Chờ duyệt" },
  { code: "VB-2026-042", title: "Quyết định ban hành Quy chế công tác sinh viên", unit: "Phòng CTSV", deadline: "31/12/2026", priority: "Khẩn", status: "Đã ký số" },
  { code: "VB-2026-043", title: "Báo cáo tổng kết cải cách hành chính Quý IV", unit: "Văn phòng Sở Mẫu", deadline: "02/01/2027", priority: "Thường", status: "Đang thụ lý" },
  { code: "VB-2026-044", title: "Tờ trình phê duyệt định mức học phí tín chỉ", unit: "Phòng KHTC", deadline: "03/01/2027", priority: "Khẩn", status: "Chờ duyệt" },
  { code: "VB-2026-045", title: "Công văn hướng dẫn liên thông chữ ký số CA", unit: "Trung tâm CNTT", deadline: "05/01/2027", priority: "Thường", status: "Đã ký số" },
];

export interface DataTableProps {
  title?: string;
  rows?: DossierRow[];
  className?: string;
}

export function DataTable({
  title = "Sổ Đăng ký Văn bản & Hồ sơ Điện tử",
  rows = DEFAULT_ROWS,
  className,
}: DataTableProps) {
  const [query, setQuery] = React.useState("");
  const [sortAsc, setSortAsc] = React.useState(true);
  const [selected, setSelected] = React.useState<string[]>([]);
  const [page, setPage] = React.useState(1);
  const [exportMessage, setExportMessage] = React.useState<string | null>(null);

  const pageSize = 4;
  const filtered = rows
    .filter(
      (r) =>
        r.code.toLowerCase().includes(query.toLowerCase()) ||
        r.title.toLowerCase().includes(query.toLowerCase()) ||
        r.unit.toLowerCase().includes(query.toLowerCase()),
    )
    .sort((a, b) => (sortAsc ? a.code.localeCompare(b.code) : b.code.localeCompare(a.code)));

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  const toggleRow = (code: string) => {
    setSelected((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code],
    );
  };

  const handleExportCsv = () => {
    const targetRows = selected.length > 0 ? filtered.filter((r) => selected.includes(r.code)) : filtered;
    const esc = (v: string) => `"${v.replaceAll('"', '""')}"`;
    const csvLines = [
      ["Ma", "Trich yeu", "Don vi", "Han", "Do khan", "Trang thai"].map(esc).join(","),
      ...targetRows.map((r) => [r.code, r.title, r.unit, r.deadline, r.priority, r.status].map(esc).join(",")),
    ];
    try {
      const blob = new Blob(["\uFEFF" + csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "so-van-ban-mau.csv";
      a.click();
      URL.revokeObjectURL(url);
      setExportMessage(`Đã tải tệp so-van-ban-mau.csv (${targetRows.length} bản ghi mẫu).`);
    } catch {
      setExportMessage("Không thể tạo tệp CSV trong môi trường trình duyệt hiện tại.");
    }
  };

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div>
            <CardTitle>{title}</CardTitle>
            <div className="text-xs text-[var(--gov-muted)] mt-0.5">
              {filtered.length} bản ghi · Đã chọn {selected.length}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Input
              aria-label="Lọc bảng dữ liệu"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Lọc mã, trích yếu, đơn vị..."
              className="w-52 h-9"
            />
            <Button variant="outline" size="sm" onClick={() => setSortAsc((s) => !s)}>
              Sắp xếp mã {sortAsc ? "↑" : "↓"}
            </Button>
            <Button variant="secondary" size="sm" onClick={handleExportCsv}>
              Xuất CSV
            </Button>
          </div>
        </div>
        {exportMessage && (
          <p role="status" className="text-xs text-[var(--gov-muted)] mt-2">
            {exportMessage}
          </p>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-10">Chọn</TableHead>
              <TableHead>Số / Ký hiệu</TableHead>
              <TableHead>Trích yếu nội dung</TableHead>
              <TableHead>Đơn vị</TableHead>
              <TableHead>Độ khẩn</TableHead>
              <TableHead>Trạng thái</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paged.map((row) => (
              <TableRow key={row.code}>
                <TableCell>
                  <input
                    type="checkbox"
                    aria-label={`Chọn ${row.code}`}
                    checked={selected.includes(row.code)}
                    onChange={() => toggleRow(row.code)}
                    className="h-4 w-4 accent-[var(--gov-primary)] cursor-pointer"
                  />
                </TableCell>
                <TableCell className="font-mono font-semibold text-[var(--gov-primary-soft-fg)]">
                  {row.code}
                </TableCell>
                <TableCell className="font-medium max-w-xs">{row.title}</TableCell>
                <TableCell className="text-xs text-[var(--gov-muted)]">{row.unit}</TableCell>
                <TableCell>
                  <Badge
                    size="sm"
                    variant={
                      row.priority === "Hỏa tốc"
                        ? "danger"
                        : row.priority === "Khẩn"
                          ? "warning"
                          : "default"
                    }
                  >
                    {row.priority}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge
                    size="sm"
                    variant={
                      row.status === "Đã ký số"
                        ? "success"
                        : row.status === "Đang thụ lý"
                          ? "info"
                          : "primary"
                    }
                  >
                    {row.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="flex justify-end">
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </div>
      </CardContent>
    </Card>
  );
}
