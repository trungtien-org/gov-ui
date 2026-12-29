import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  Button,
  CheckAnswers,
  computeContrastRatio,
  convertScoreToGpa,
  DossierStatusTracker,
  ErrorSummary,
  GOV_ICON_NAMES,
  GOV_THEMES,
  GovProvider,
  OfficialBanner,
  OfficialDocumentViewer,
  PhaseBanner,
  PublicServiceWizard,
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
});
