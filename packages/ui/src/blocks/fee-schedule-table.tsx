/**
 * @registry name="fee-schedule-table" type="block" title="Fee & Tuition Schedule Table" description="Transparent administrative fee and university credit tuition table with interactive credit calculator." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";
import { Slider } from "../components/slider";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/table";

export interface FeeItem {
  code: string;
  name: string;
  unit: string;
  amountVnd: number;
  legalBasis: string;
}

const DEFAULT_FEES: FeeItem[] = [
  {
    code: "TC-CHUAN",
    name: "Học phí tín chỉ Chương trình Chuẩn (Khối CNTT & Kỹ thuật)",
    unit: "1 tín chỉ",
    amountVnd: 540000,
    legalBasis: "NĐ 97/2023/NĐ-CP",
  },
  {
    code: "TC-CLC",
    name: "Học phí tín chỉ Chương trình Chất lượng cao (TT23)",
    unit: "1 tín chỉ",
    amountVnd: 1150000,
    legalBasis: "QĐ 312/QĐ-MHU (Mẫu)",
  },
  {
    code: "LP-BANSAO",
    name: "Lệ phí cấp bản sao văn bằng, chứng chỉ từ sổ gốc",
    unit: "1 bản",
    amountVnd: 20000,
    legalBasis: "TT 226/2016/TT-BTC",
  },
  {
    code: "LP-DVC4",
    name: "Lệ phí xác nhận thông tin cư trú trực tuyến CT07",
    unit: "1 hồ sơ",
    amountVnd: 0,
    legalBasis: "Miễn lệ phí DVC4",
  },
];

const fmtVnd = (n: number) =>
  n === 0 ? "Miễn phí" : `${new Intl.NumberFormat("vi-VN").format(n)} ₫`;

export interface FeeScheduleTableProps {
  items?: FeeItem[];
  className?: string;
}

export function FeeScheduleTable({ items = DEFAULT_FEES, className }: FeeScheduleTableProps) {
  const [credits, setCredits] = React.useState(18);
  const estimated = credits * items[0].amountVnd;

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <CardTitle>Biểu Mức thu Học phí & Lệ phí Công khai</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Mã</TableHead>
              <TableHead>Khoản thu / Thủ tục</TableHead>
              <TableHead>Đơn vị</TableHead>
              <TableHead className="text-right">Mức thu</TableHead>
              <TableHead>Căn cứ pháp lý</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.code}>
                <TableCell className="font-mono text-xs font-semibold text-[var(--gov-primary-soft-fg)]">
                  {item.code}
                </TableCell>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell className="text-xs text-[var(--gov-muted)]">{item.unit}</TableCell>
                <TableCell className="text-right font-mono font-semibold">
                  {fmtVnd(item.amountVnd)}
                </TableCell>
                <TableCell className="text-xs text-[var(--gov-muted)]">{item.legalBasis}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className="rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/50 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex-1">
            <Slider
              label="Ước tính học phí học kỳ (Chương trình Chuẩn)"
              min={12}
              max={26}
              value={credits}
              unit=" tín chỉ"
              onValueChange={setCredits}
            />
          </div>
          <div className="sm:text-right shrink-0">
            <div className="text-xs text-[var(--gov-muted)]">Dự kiến phải đóng</div>
            <div className="text-lg font-mono font-semibold text-[var(--gov-primary-soft-fg)] gov-tabular">
              {fmtVnd(estimated)}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
