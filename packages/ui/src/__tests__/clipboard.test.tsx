import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CodeBlock } from "../components/code-block";
import { CopyField } from "../components/copy-field";
import { DescriptionList } from "../components/description-list";
import { SecretField } from "../components/secret-field";
import { ExportPanel } from "../blocks/export-panel";
import { PromptLibrary } from "../blocks/prompt-library";
import { DecreeComposerStudio } from "../blocks/studio-decree-composer";

function setClipboard(impl: { writeText: (text: string) => Promise<void> } | undefined) {
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: impl,
  });
}

afterEach(() => {
  vi.useRealTimers();
  setClipboard(undefined);
});

describe("Clipboard honesty across resolve, reject, unavailable, and timer overlap", () => {
  it("DecreeComposerStudio copies real JSON on resolve, reports error + manual JSON on reject/unavailable", async () => {
    const written: string[] = [];
    setClipboard({
      writeText: async (text) => {
        written.push(text);
      },
    });
    render(<DecreeComposerStudio />);
    fireEvent.click(screen.getByRole("button", { name: /Sao chép JSON NĐ30/i }));
    expect(await screen.findByText(/Đã sao chép JSON/i)).toBeInTheDocument();
    expect(written).toHaveLength(1);
    expect(JSON.parse(written[0]).docNumber).toBeTruthy();

    setClipboard({
      writeText: async () => {
        throw new Error("Permission denied");
      },
    });
    fireEvent.click(screen.getByRole("button", { name: /Đã sao chép JSON/i }));
    expect(await screen.findByText(/Không thể sao chép tự động/i)).toBeInTheDocument();
    expect(screen.queryByText(/Đã sao chép JSON/i)).not.toBeInTheDocument();

    setClipboard(undefined);
    fireEvent.click(screen.getByRole("button", { name: /Thử sao chép lại/i }));
    expect(await screen.findByText(/Không thể sao chép tự động/i)).toBeInTheDocument();
  });

  it("PromptLibrary copies exact snippet on resolve and shows honest error on reject/unavailable", async () => {
    const written: string[] = [];
    setClipboard({
      writeText: async (text) => {
        written.push(text);
      },
    });
    render(<PromptLibrary />);
    const buttons = screen.getAllByRole("button", { name: /Sao chép mẫu này/i });
    fireEvent.click(buttons[0]);
    expect(await screen.findByText(/Đã sao chép mẫu/i)).toBeInTheDocument();
    expect(written[0]).toContain("Kính gửi [Tên cơ quan]");

    setClipboard({
      writeText: async () => {
        throw new Error("Denied");
      },
    });
    fireEvent.click(buttons[1]);
    expect(await screen.findByText(/Không thể sao chép tự động/i)).toBeInTheDocument();
    expect(screen.queryByText(/Đã sao chép mẫu/i)).not.toBeInTheDocument();

    setClipboard(undefined);
    fireEvent.click(screen.getByRole("button", { name: /Thử sao chép lại/i }));
    expect(await screen.findByText(/Không thể sao chép tự động/i)).toBeInTheDocument();
  });

  it("CopyField does not fire onCopied on reject/unavailable and older success timer never hides newer error", async () => {
    vi.useFakeTimers();
    const onCopied = vi.fn();
    setClipboard({ writeText: async () => {} });

    render(<CopyField label="Mã mẫu" value="HS-2026-000123" onCopied={onCopied} />);
    const btn = screen.getByRole("button", { name: /Sao chép Mã mẫu/i });

    await act(async () => {
      fireEvent.click(btn);
    });
    expect(onCopied).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Đã chép")).toBeInTheDocument();

    // Advance partway, then trigger a rejection; old 1800ms timer must NOT clear the new error
    vi.advanceTimersByTime(1000);
    setClipboard({
      writeText: async () => {
        throw new Error("Blocked");
      },
    });
    await act(async () => {
      fireEvent.click(btn);
    });
    expect(onCopied).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Lỗi chép")).toBeInTheDocument();

    vi.advanceTimersByTime(2500);
    expect(screen.getByText("Lỗi chép")).toBeInTheDocument();
    expect(screen.getByText(/Không thể sao chép tự động/i)).toBeInTheDocument();
  });

  it("SecretField, CodeBlock, DescriptionList, and ExportPanel report error honestly when clipboard is unavailable", async () => {
    setClipboard(undefined);
    render(
      <>
        <SecretField label="Mã bảo mật mẫu" value="000000000001" />
        <CodeBlock title="JSX" code="<Button>Mẫu</Button>" />
        <DescriptionList items={[{ label: "Mã", value: "HS-042", copyValue: "HS-042" }]} />
        <ExportPanel />
      </>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Chép" }));
    expect(await screen.findByText(/nhấn Hiện để chọn và sao chép tay/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Sao chép" }));
    expect(await screen.findByText("Lỗi chép")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Sao chép Mã" }));
    expect(await screen.findAllByText("Không thể sao chép vào bộ nhớ tạm")).toHaveLength(2);

    fireEvent.click(screen.getByRole("button", { name: "Sao chép JSX" }));
    expect(await screen.findByText(/Trình duyệt chặn ghi bộ nhớ tạm/i)).toBeInTheDocument();
  });
});
