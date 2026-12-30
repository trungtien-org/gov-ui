import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  AvatarGroup,
  Button,
  Callout,
  CheckAnswers,
  computeContrastRatio,
  convertScoreToGpa,
  CopyField,
  DescriptionList,
  DossierStatusTracker,
  EmptyState,
  ErrorSummary,
  FileAttachment,
  FilterChipBar,
  GOV_ICON_NAMES,
  GOV_THEMES,
  GovProvider,
  InlineEdit,
  NumberStepper,
  OfficialBanner,
  OfficialDocumentViewer,
  PhaseBanner,
  ProgressMeter,
  PublicServiceWizard,
  SegmentedControl,
  ServiceRating,
  Sparkline,
  SplitPane,
  StatusDot,
  StepByStep,
  StudentTranscriptTable,
} from "../index";

describe("gov-ui core system", () => {
  it("exposes all 5 distinct institutional themes and >= 60 civic/academic icons", () => {
    expect(GOV_THEMES).toEqual([
      "gov-portal",
      "university",
      "admin-ops",
      "civic-aaa",
      "decree-doc",
    ]);
    expect(GOV_ICON_NAMES.length).toBeGreaterThanOrEqual(60);
  });

  it("applies scoped theme, mode, and scale attributes via GovProvider target='self'", () => {
    const { container } = render(
      <GovProvider target="self" theme="civic-aaa" mode="light" scale="lg">
        <Button>Nộp hồ sơ</Button>
      </GovProvider>,
    );
    const stage = container.querySelector(".gov-scoped-stage");
    expect(stage).toHaveAttribute("data-gov-theme", "civic-aaa");
    expect(stage).toHaveAttribute("data-gov-mode", "light");
    expect(stage).toHaveAttribute("data-gov-scale", "lg");
  });

  it("renders GOV.UK ErrorSummary with role='alert' and field links", () => {
    render(
      <ErrorSummary
        errors={[
          { id: "cccd", message: "Vui lòng nhập đủ 12 số CCCD" },
          { id: "phone", message: "Số điện thoại chưa hợp lệ" },
        ]}
      />,
    );
    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getByText("Vui lòng nhập đủ 12 số CCCD")).toHaveAttribute("href", "#cccd");
  });

  it("renders Decree 30/2020/ND-CP OfficialDocumentViewer with national motto and CA seal", () => {
    render(<OfficialDocumentViewer />);
    expect(screen.getByText("CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM")).toBeInTheDocument();
    expect(screen.getByText("Độc lập - Tự do - Hạnh phúc")).toBeInTheDocument();
    expect(screen.getByText(/Ký số hợp lệ/i)).toBeInTheDocument();
  });

  it("computes GPA 4.0 conversion accurately and renders interactive transcript", () => {
    expect(convertScoreToGpa(9.2)).toEqual({ letter: "A+", gpa4: 4.0 });
    expect(convertScoreToGpa(8.5)).toEqual({ letter: "A", gpa4: 3.7 });
    expect(convertScoreToGpa(7.2)).toEqual({ letter: "B", gpa4: 3.0 });
    expect(convertScoreToGpa(3.5)).toEqual({ letter: "F", gpa4: 0.0 });
    render(<StudentTranscriptTable />);
    expect(screen.getByText("Lê Hoàng Minh Anh")).toBeInTheDocument();
  });

  it("computes WCAG 2.2 AAA contrast ratios accurately", () => {
    const aaa = computeContrastRatio("#0B0C0C", "#FFFFFF");
    expect(aaa).toBeGreaterThan(19);
    const yellowFocus = computeContrastRatio("#0B0C0C", "#FFDD00");
    expect(yellowFocus).toBeGreaterThan(14);
  });

  it("supports dossier lookup, official banner disclosure, wizard steps, and check answers", () => {
    render(
      <GovProvider>
        <OfficialBanner />
        <DossierStatusTracker />
        <PublicServiceWizard />
        <CheckAnswers />
      </GovProvider>,
    );
    fireEvent.click(screen.getByText(/Cách nhận biết/i));
    expect(screen.getByText(/Kết nối mã hóa an toàn HTTPS/i)).toBeInTheDocument();
    expect(screen.getByText(/Cấp bản sao bằng tốt nghiệp đại học từ sổ gốc/i)).toBeInTheDocument();
  });

  it("renders GOV.UK PhaseBanner, StepByStep with aria-current='step', and CheckAnswers with sr-only context", () => {
    render(
      <GovProvider target="self" theme="civic-aaa">
        <PhaseBanner phase="beta" />
        <StepByStep />
        <CheckAnswers inlineEdit={false} />
      </GovProvider>,
    );
    expect(screen.getByRole("region", { name: /Trạng thái triển khai dịch vụ/i })).toBeInTheDocument();
    expect(screen.getByText("Beta")).toBeInTheDocument();
    const currentStep = document.querySelector('[aria-current="step"]');
    expect(currentStep).not.toBeNull();
    expect(screen.getByRole("button", { name: /Thay đổi Họ và tên người nộp/i })).toBeInTheDocument();
  });

  it("supports all 12 v2.3 institutional micro-components with keyboard & ARIA semantics", async () => {
    render(
      <GovProvider target="self" theme="gov-portal">
        <SegmentedControl
          ariaLabel="Chế độ xem học kỳ"
          defaultValue="hk1"
          options={[
            { value: "hk1", label: "Học kỳ 1" },
            { value: "hk2", label: "Học kỳ 2" },
          ]}
        />
        <NumberStepper label="Số bản sao" defaultValue={2} min={1} max={5} unit="bản" />
        <StatusDot status="processing" pulse />
        <Callout variant="legal" title="Lưu ý Nghị định 30" citation="Điều 8 · Mẫu">
          Văn bản phải có số, ký hiệu đầy đủ.
        </Callout>
        <CopyField label="Mã hồ sơ mẫu" value="HS-2026-000123" />
        <InlineEdit label="Tiêu đề hồ sơ" defaultValue="Hồ sơ cấp bản sao văn bằng" />
        <AvatarGroup
          max={2}
          members={[
            { id: "1", name: "GS.TS. Nguyễn Văn Mẫu", role: "Chủ tịch" },
            { id: "2", name: "PGS.TS. Trần Thị Minh", role: "Ủy viên" },
            { id: "3", name: "TS. Lê Quang An", role: "Thư ký" },
          ]}
        />
        <ServiceRating defaultValue={4} />
        <Sparkline
          title="Hồ sơ theo tuần"
          data={[
            { label: "T1", value: 120 },
            { label: "T2", value: 148 },
            { label: "T3", value: 176 },
          ]}
        />
        <ProgressMeter
          label="Tín chỉ tích lũy"
          value={109}
          max={130}
          lowThreshold={60}
          highThreshold={104}
          unit="TC"
        />
        <EmptyState title="Chưa có hồ sơ nào" description="Hồ sơ nộp trực tuyến sẽ xuất hiện tại đây." />
        <SplitPane
          leftTitle="Văn bản mẫu"
          rightTitle="Tờ trình"
          left={<div>Nội dung văn bản mẫu</div>}
          right={<div>Nội dung tờ trình mẫu</div>}
        />
      </GovProvider>,
    );

    // SegmentedControl keyboard navigation
    const hk1 = screen.getByRole("radio", { name: "Học kỳ 1" });
    expect(hk1).toHaveAttribute("aria-checked", "true");
    fireEvent.keyDown(hk1, { key: "ArrowRight" });
    expect(screen.getByRole("radio", { name: "Học kỳ 2" })).toHaveAttribute("aria-checked", "true");

    // NumberStepper bounds & increment
    const spin = screen.getByRole("spinbutton", { name: "Số bản sao" });
    expect(spin).toHaveAttribute("aria-valuenow", "2");
    fireEvent.click(screen.getByRole("button", { name: /Tăng Số bản sao/i }));
    expect(spin).toHaveAttribute("aria-valuenow", "3");

    // StatusDot & Callout
    expect(screen.getByText("Đang xử lý")).toBeInTheDocument();
    expect(screen.getByRole("note")).toBeInTheDocument();

    // CopyField: reports error honestly when clipboard fails, and confirms only when writeText resolves
    expect(screen.getByText("HS-2026-000123")).toBeInTheDocument();
    const copyBtn = screen.getByRole("button", { name: /Sao chép Mã hồ sơ mẫu/i });
    const written: string[] = [];
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: async (text: string) => {
          written.push(text);
        },
      },
    });
    fireEvent.click(copyBtn);
    expect(await screen.findByText("Đã chép")).toBeInTheDocument();
    expect(written).toEqual(["HS-2026-000123"]);

    // InlineEdit Enter save & Escape cancel
    fireEvent.click(screen.getByRole("button", { name: /Sửa: Hồ sơ cấp bản sao văn bằng/i }));
    const editInput = screen.getByRole("textbox", { name: "Tiêu đề hồ sơ" });
    fireEvent.change(editInput, { target: { value: "Hồ sơ chứng thực điện tử mẫu" } });
    fireEvent.keyDown(editInput, { key: "Enter" });
    expect(screen.getByText("Hồ sơ chứng thực điện tử mẫu")).toBeInTheDocument();

    // AvatarGroup overflow +1
    fireEvent.click(screen.getByRole("button", { name: /Xem thêm 1 thành viên khác/i }));
    expect(screen.getByText("TS. Lê Quang An")).toBeInTheDocument();

    // ServiceRating keyboard ArrowRight
    const rate4 = screen.getByRole("radio", { name: /4 trên 5/i });
    fireEvent.keyDown(rate4, { key: "ArrowRight" });
    expect(screen.getByRole("radio", { name: /5 trên 5/i })).toHaveAttribute("aria-checked", "true");

    // Sparkline, ProgressMeter, EmptyState, SplitPane
    expect(screen.getByRole("img", { name: /Hồ sơ theo tuần/i })).toBeInTheDocument();
    expect(screen.getByRole("meter", { name: "Tín chỉ tích lũy" })).toHaveAttribute("aria-valuenow", "109");
    expect(screen.getByText("Chưa có hồ sơ nào")).toBeInTheDocument();
    const sep = screen.getByRole("separator", { name: /Điều chỉnh tỷ lệ chia hai khung/i });
    expect(sep).toHaveAttribute("aria-valuenow", "50");
    fireEvent.keyDown(sep, { key: "ArrowRight" });
    expect(sep).toHaveAttribute("aria-valuenow", "55");
  });

  it("renders v2.3.1 civic micro-components (DescriptionList, FileAttachment, FilterChipBar) and focus/a11y fixes", () => {
    let selectedChip = "all";
    render(
      <GovProvider defaultTheme="civic-aaa">
        <DescriptionList
          items={[
            { label: "Mã hồ sơ", value: "HS-2026-000123", mono: true, copyValue: "HS-2026-000123" },
            { label: "Đơn vị mẫu", value: "dvc-mau.example.vn" },
          ]}
        />
        <FileAttachment
          name="428-QD-MHU-Mau.pdf"
          sizeBytes={430080}
          signedBy="Demo-CA"
          onDownload={() => {}}
        />
        <FilterChipBar
          ariaLabel="Lọc văn bản"
          options={[
            { value: "all", label: "Tất cả", count: 24 },
            { value: "urgent", label: "Hỏa tốc", count: 3 },
          ]}
          value={selectedChip}
          onValueChange={(next) => {
            selectedChip = String(next);
          }}
        />
        <Callout variant="warning" title="Lưu ý tĩnh">
          Không tự kích hoạt alert khi chưa bật live.
        </Callout>
        <Callout variant="danger" live="assertive" title="Lỗi khẩn">
          Cần bổ sung gấp.
        </Callout>
        <InlineEdit label="Tiêu đề văn bản" defaultValue="Bản nháp" />
        <Sparkline
          title="Tiến độ tuần"
          data={[
            { label: "Tuần 1", value: 10 },
            { label: "Tuần 2", value: 25 },
          ]}
        />
        <AvatarGroup
          max={1}
          members={[
            { id: "1", name: "Nguyễn Văn Mẫu" },
            { id: "2", name: "Trần Thị Minh Họa" },
          ]}
        />
      </GovProvider>,
    );

    // DescriptionList
    expect(screen.getByText("Mã hồ sơ")).toBeInTheDocument();
    expect(screen.getByText("HS-2026-000123")).toBeInTheDocument();

    // FileAttachment
    expect(screen.getByText("428-QD-MHU-Mau.pdf")).toBeInTheDocument();
    expect(screen.getByText("420 KB")).toBeInTheDocument();
    expect(screen.getByText(/Demo-CA/)).toBeInTheDocument();

    // FilterChipBar aria-pressed
    const allChip = screen.getByRole("button", { name: /Tất cả/i });
    expect(allChip).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: /Hỏa tốc/i }));
    expect(selectedChip).toBe("urgent");

    // Callout live opt-in
    expect(screen.getByRole("note")).toBeInTheDocument();
    expect(screen.getByRole("alert")).toBeInTheDocument();

    // InlineEdit restores focus to trigger button on Enter
    const editTrigger = screen.getByRole("button", { name: /Sửa: Bản nháp/i });
    fireEvent.click(editTrigger);
    const input = screen.getByRole("textbox", { name: "Tiêu đề văn bản" });
    fireEvent.change(input, { target: { value: "Bản chính thức" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(screen.getByRole("button", { name: /Sửa: Bản chính thức/i })).toHaveFocus();

    // Sparkline keyboard arrow navigation
    const chart = screen.getByRole("img", { name: /Tiến độ tuần/i });
    fireEvent.keyDown(chart, { key: "ArrowLeft" });
    expect(screen.getByText("10")).toBeInTheDocument();

    // AvatarGroup Escape closes expanded roster
    fireEvent.click(screen.getByRole("button", { name: /Xem thêm 1 thành viên khác/i }));
    expect(screen.getByText("Trần Thị Minh Họa")).toBeInTheDocument();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByText("Trần Thị Minh Họa")).not.toBeInTheDocument();
  });
});
