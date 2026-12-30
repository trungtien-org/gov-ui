/**
 * @registry name="appointment-booking" type="block" title="Appointment Booking" description="Accessible slot selection and local appointment review for a public service counter. No personal information or network requests." dependencies=""
 */
import * as React from "react";
import { Button } from "../components/button";

export interface AppointmentBookingState {
  date: string;
  time: string;
  confirmed: boolean;
}

export interface AppointmentBookingProps {
  locale?: "vi" | "en";
  title?: string;
  counterLabel?: string;
  dateLabel?: string;
  slots?: readonly { time: string; full?: boolean }[];
  onStateChange?: (state: AppointmentBookingState | null) => void;
}

const sampleSlots = [{ time: "08:30" }, { time: "09:00", full: true }, { time: "10:30" }, { time: "14:00" }];

/** Local demonstration only. Times must be unique within a day. */
export function AppointmentBooking({
  locale = "vi",
  title,
  counterLabel,
  dateLabel = "12/05/2027",
  slots = sampleSlots,
  onStateChange,
}: AppointmentBookingProps) {
  const vi = locale === "vi";
  const heading = title ?? (vi ? "Hẹn nhận bản sao văn bằng" : "Collect a diploma copy");
  const counter = counterLabel ?? (vi ? "Quầy mẫu 02" : "Sample counter 02");
  const group = React.useId();
  const [choice, setChoice] = React.useState<AppointmentBookingState>();
  const [cancelled, setCancelled] = React.useState(false);
  const selected =
    choice?.date === dateLabel && slots.some((slot) => slot.time === choice.time && !slot.full)
      ? choice
      : undefined;
  const available = slots.some((slot) => !slot.full);
  const firstAvailableTime = slots.find((slot) => !slot.full)?.time;
  const chosenSlot = React.useRef<HTMLInputElement>(null);
  const firstSlot = React.useRef<HTMLInputElement>(null);
  const focusTarget = React.useRef<"chosen" | "first" | null>(null);

  React.useLayoutEffect(() => {
    if (focusTarget.current === "chosen") chosenSlot.current?.focus();
    if (focusTarget.current === "first") firstSlot.current?.focus();
    focusTarget.current = null;
  }, [choice]);

  function selectSlot(time: string) {
    const next: AppointmentBookingState = { date: dateLabel, time, confirmed: false };
    setCancelled(false);
    setChoice(next);
    onStateChange?.(next);
  }

  function toggleConfirmation() {
    if (!selected) return;
    focusTarget.current = selected.confirmed ? "chosen" : null;
    const next: AppointmentBookingState = { ...selected, confirmed: !selected.confirmed };
    setCancelled(false);
    setChoice(next);
    onStateChange?.(next);
  }

  function cancelBooking() {
    focusTarget.current = "first";
    setChoice(undefined);
    setCancelled(true);
    onStateChange?.(null);
  }

  return (
    <div className="space-y-4 text-sm">
      <div>
        <h2 className="text-lg font-semibold">{heading}</h2>
        <p className="mt-1 text-[var(--gov-muted)]">{counter} · {dateLabel}</p>
      </div>
      <fieldset className="min-w-0" disabled={selected?.confirmed}>
        <legend className="mb-2 font-medium">{vi ? "Chọn giờ đến" : "Choose a time"}</legend>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {slots.map(({ time, full }) => (
            <label
              key={time}
              className="flex flex-wrap justify-center items-center gap-1 min-h-[44px] px-1 py-2 rounded-[var(--gov-radius-control)] border border-[var(--gov-border-strong)] has-checked:border-[var(--gov-primary)] has-checked:bg-[var(--gov-primary-soft)] has-checked:text-[var(--gov-primary-soft-fg)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--gov-text)] has-disabled:cursor-default cursor-pointer"
            >
              <input
                ref={(el) => {
                  if (selected?.time === time) chosenSlot.current = el;
                  if (firstAvailableTime === time) firstSlot.current = el;
                }}
                type="radio"
                name={group}
                value={time}
                disabled={full}
                checked={selected?.time === time}
                onChange={() => selectSlot(time)}
              />
              <span className="gov-tabular">{time}</span>
              {selected?.time === time && <span aria-hidden="true" className="font-bold">✓</span>}
              {full && <span className="text-xs font-semibold">({vi ? "Đầy" : "Full"})</span>}
            </label>
          ))}
        </div>
      </fieldset>
      <p role="status" aria-atomic="true" className="text-[var(--gov-muted)]">
        {!available
          ? vi
            ? "Đã hết chỗ trong ngày."
            : "No appointments available."
          : selected?.confirmed
            ? `${vi ? "Đã xác nhận. Lịch mẫu" : "Confirmed. Sample appointment"}: ${selected.time} · ${dateLabel}`
            : cancelled
              ? vi
                ? "Đã hủy lịch mẫu. Chọn khung giờ khác nếu cần."
                : "Sample appointment cancelled. Choose another time if needed."
              : vi
                ? "Chỉ minh họa, không gửi yêu cầu đặt lịch."
                : "Demo only. No booking will be sent."}
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          className="gov-appointment-action min-h-[44px] max-w-full h-auto whitespace-normal py-1"
          disabled={!selected}
          onClick={toggleConfirmation}
        >
          {selected?.confirmed ? (vi ? "Đổi giờ" : "Change time") : vi ? "Xác nhận giờ hẹn" : "Confirm time"}
        </Button>
        {selected?.confirmed && (
          <Button
            variant="outline"
            className="min-h-[44px] max-w-full h-auto whitespace-normal py-1"
            onClick={cancelBooking}
          >
            {vi ? "Hủy lịch mẫu" : "Cancel booking"}
          </Button>
        )}
      </div>
    </div>
  );
}
