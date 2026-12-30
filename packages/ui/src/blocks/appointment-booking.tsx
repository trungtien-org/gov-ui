/**
 * @registry name="appointment-booking" type="block" title="Appointment Booking" description="Accessible slot selection and local appointment review for a public service counter. No personal information or network requests." dependencies=""
 */
import * as React from "react";
import { Button } from "../components/button";

export interface AppointmentBookingProps {
  locale?: "vi" | "en";
  dateLabel?: string;
  slots?: readonly { time: string; full?: boolean }[];
}

const sampleSlots = [{ time: "08:30" }, { time: "09:00", full: true }, { time: "10:30" }, { time: "14:00" }];

/** Local demonstration only. Times must be unique within a day. */
export function AppointmentBooking({ locale = "vi", dateLabel = "12/05/2027", slots = sampleSlots }: AppointmentBookingProps) {
  const vi = locale === "vi";
  const group = React.useId();
  const [choice, setChoice] = React.useState<{ date: string; time: string; confirmed: boolean }>();
  const selected = choice?.date === dateLabel && slots.some(slot => slot.time === choice.time && !slot.full) ? choice : undefined;
  const available = slots.some(slot => !slot.full);
  return (
    <div className="space-y-4 text-sm">
      <div>
        <h2 className="text-lg font-semibold">{vi ? "Hẹn nhận bản sao văn bằng" : "Collect a diploma copy"}</h2>
        <p className="mt-1 text-[var(--gov-muted)]">{vi ? "Quầy mẫu 02" : "Sample counter 02"} · {dateLabel}</p>
      </div>
      <fieldset className="min-w-0" disabled={selected?.confirmed}>
        <legend className="mb-2 font-medium">{vi ? "Chọn giờ đến" : "Choose a time"}</legend>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {slots.map(({ time, full }) => (
            <label key={time} className="flex flex-wrap justify-center items-center gap-1.5 p-2 rounded-[var(--gov-radius-control)] border border-[var(--gov-border-strong)] has-checked:border-[var(--gov-primary)] has-checked:bg-[var(--gov-primary-soft)] has-checked:text-[var(--gov-primary-soft-fg)] has-disabled:cursor-default cursor-pointer">
              <input type="radio" name={group} value={time} disabled={full} checked={selected?.time === time}
                onChange={() => setChoice({ date: dateLabel, time, confirmed: false })} />
              <span className="gov-tabular">{time}</span>
              {full && <span className="text-xs">({vi ? "Đầy" : "Full"})</span>}
            </label>
          ))}
        </div>
      </fieldset>
      <p role="status" className="text-[var(--gov-muted)]">
        {!available ? vi ? "Đã hết chỗ trong ngày." : "No appointments available."
          : selected?.confirmed ? `${vi ? "Lịch mẫu" : "Sample appointment"}: ${selected.time} · ${dateLabel}`
          : vi ? "Chỉ minh họa, không gửi yêu cầu đặt lịch." : "Demo only. No booking will be sent."}
      </p>
      <Button className="gov-appointment-action" disabled={!selected} onClick={() => selected && setChoice({ ...selected, confirmed: !selected.confirmed })}>
        {selected?.confirmed ? vi ? "Đổi giờ" : "Change time" : vi ? "Xác nhận giờ hẹn" : "Confirm time"}
      </Button>
    </div>
  );
}
