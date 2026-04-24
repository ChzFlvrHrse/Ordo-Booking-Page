import Field from "../../Field/Field";
import Icon from "../../Icon/Icon";
import SummaryRow from "../../SummaryRow/SummaryRow";
import type { BookingSlot, EventType } from "../../../types";
import { formatSlotTime } from "../../../utils/time";
import "./BookingForm.css";

function formatLongDay(d: Date) { return d.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" }); }
function cleanTz(tz: string) { return tz.replace(/_/g, " "); }

export default function BookingForm({ form, setForm, eventType, selectedDay, selectedSlot, timezone, canBook, booking, bookingError, onBook }: {
  form: { name: string; email: string; phone: string; notes: string; textReminders: boolean };
  setForm: (f: any) => void;
  eventType: EventType | null;
  selectedDay: Date;
  selectedSlot: BookingSlot | null;
  timezone: string;
  canBook: boolean;
  booking: boolean;
  bookingError: string | null;
  onBook: () => void;
}) {
  return (
    <div>
      <h1 className="booking-form__title">Enter your details</h1>
      <p className="booking-form__subtitle">You'll receive a confirmation shortly after booking.</p>

      <div className="booking-form__grid">
        <div className="booking-form__fields">
          <Field icon="user" label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="Jane Smith" />
          <Field icon="mail" label="Email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} placeholder="jane@example.com" type="email" />
          <Field icon="phone" label="Phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder="Optional — get a text reminder" />

          <label className="booking-form__checkbox">
            <input
              type="checkbox"
              checked={form.textReminders}
              onChange={(e) => setForm({ ...form, textReminders: e.target.checked })}
            />
            <div>
              <div className="booking-form__checkbox-title">Text me reminders</div>
              <div className="booking-form__checkbox-hint">Receive helpful reminders before the meeting. Message and data rates may apply.</div>
            </div>
          </label>

          <label className="booking-form__notes">
            <div className="booking-form__notes-label">
              <Icon name="message" size={14} /> Notes
            </div>
            <textarea
              className="booking-form__notes-textarea"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Anything you'd like to share before the meeting?"
            />
          </label>
        </div>

        <div className="booking-form__summary">
          <div className="booking-form__summary-eyebrow">Summary</div>
          <SummaryRow label="Meeting" value={eventType?.name ?? "—"} />
          <SummaryRow label="Duration" value={eventType ? `${eventType.duration_minutes} min` : "—"} />
          <SummaryRow label="Date" value={formatLongDay(selectedDay)} />
          <SummaryRow label="Time" value={selectedSlot ? formatSlotTime(selectedSlot.display_start) : "—"} />
          <SummaryRow label="Timezone" value={cleanTz(timezone)} />
          {bookingError && <div className="booking-form__error">{bookingError}</div>}
          <button
            className="booking-form__submit"
            onClick={onBook}
            disabled={!canBook || booking}
          >
            {booking ? "Booking..." : "Book meeting"}
          </button>
        </div>
      </div>
    </div>
  );
}
