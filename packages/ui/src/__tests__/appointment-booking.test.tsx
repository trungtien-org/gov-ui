import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AppointmentBooking } from "../blocks/appointment-booking";

describe("AppointmentBooking", () => {
  it("requires an available slot and permits changing the sample appointment", () => {
    render(<AppointmentBooking />);
    const confirm = screen.getByRole("button", { name: "Xác nhận giờ hẹn" });
    expect(confirm).toBeDisabled();
    expect(screen.getByRole("radio", { name: /09:00/ })).toBeDisabled();
    fireEvent.click(screen.getByRole("radio", { name: "08:30" }));
    fireEvent.click(confirm);
    expect(screen.getByRole("status")).toHaveTextContent("Đã xác nhận. Lịch mẫu: 08:30");
    const alternative = screen.getByRole("radio", { name: "14:00" });
    expect(alternative).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Đổi giờ" }));
    expect(screen.getByRole("radio", { name: "08:30" })).toHaveFocus();
    fireEvent.click(alternative);
    fireEvent.click(confirm);
    expect(screen.getByRole("status")).toHaveTextContent("14:00");
    fireEvent.click(screen.getByRole("button", { name: "Hủy lịch mẫu" }));
    expect(screen.getByRole("status")).toHaveTextContent("Đã hủy lịch mẫu");
    expect(screen.getByRole("radio", { name: "08:30" })).toHaveFocus();
    expect(screen.getByRole("button", { name: "Xác nhận giờ hẹn" })).toBeDisabled();
  });

  it("does not confirm a stale choice if availability changes", () => {
    const { rerender } = render(<AppointmentBooking locale="en" />);
    fireEvent.click(screen.getByRole("radio", { name: "08:30" }));
    rerender(<AppointmentBooking locale="en" slots={[]} />);
    expect(screen.getByRole("status")).toHaveTextContent("No appointments available");
    expect(screen.getByRole("button", { name: "Confirm time" })).toBeDisabled();
  });
});
