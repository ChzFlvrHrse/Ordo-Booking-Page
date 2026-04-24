import Icon from "../../Icon/Icon";
import type { BookingSlot, EventType } from "../../../types";
import { formatSlotTime } from "../../../utils/time";
import "./SlotPicker.css";

function formatDay(d: Date) { return d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" }); }
function formatLongDay(d: Date) { return d.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" }); }
function cleanTz(tz: string) { return tz.replace(/_/g, " "); }

const timezones = [
  "America/New_York", "America/Chicago", "America/Denver",
  "America/Los_Angeles", "Europe/Dublin", "Europe/London",
];

export default function SlotPicker({ duration, eventType, days, selectedDay, setSelectedDay, slots, loading, error, selectedSlot, setSelectedSlot, timezone, setTimezone, onContinue }: {
  duration: string;
  eventType: EventType | null;
  days: Date[];
  selectedDay: Date;
  setSelectedDay: (d: Date) => void;
  slots: BookingSlot[];
  loading: boolean;
  error: string | null;
  selectedSlot: BookingSlot | null;
  setSelectedSlot: (s: BookingSlot) => void;
  timezone: string;
  setTimezone: (tz: string) => void;
  onContinue: () => void;
}) {
  return (
    <div>
      <div className="slot-picker__header">
        <div>
          <div className="slot-picker__badge">
            <Icon name="clock" size={12} /> {duration}
          </div>
          <h1 className="slot-picker__title">Select a date and time</h1>
          {eventType?.description && (
            <p className="slot-picker__description">{eventType.description}</p>
          )}
        </div>
        <label className="slot-picker__tz">
          <Icon name="globe" size={14} />
          <select
            className="slot-picker__tz-select"
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
          >
            {timezones.map((tz) => <option key={tz} value={tz}>{tz}</option>)}
          </select>
        </label>
      </div>

      <div className="slot-picker__grid">
        <div className="slot-picker__days">
          <div className="slot-picker__days-heading">
            <Icon name="calendar" size={14} /> Dates
          </div>
          {days.map((day) => {
            const active = day.toDateString() === selectedDay.toDateString();
            return (
              <button
                key={day.toISOString()}
                className={`slot-picker__day${active ? " is-active" : ""}`}
                onClick={() => setSelectedDay(day)}
              >
                {formatDay(day)} {active && <Icon name="check" size={12} />}
              </button>
            );
          })}
        </div>

        <div className="slot-picker__panel">
          <div className="slot-picker__panel-head">
            <div>
              <div className="slot-picker__panel-date">{formatLongDay(selectedDay)}</div>
              <div className="slot-picker__panel-tz">Times shown in {cleanTz(timezone)}</div>
            </div>
            {!loading && !error && (
              <span className="slot-picker__count">{slots.length} available</span>
            )}
          </div>

          {loading && <div className="slot-picker__message">Loading slots...</div>}
          {error && <div className="slot-picker__message is-error">{error}</div>}
          {!loading && !error && slots.length === 0 && (
            <div className="slot-picker__message">No availability on this day.</div>
          )}

          {!loading && !error && slots.length > 0 && (
            <div className="slot-picker__slots">
              {slots.map((slot) => {
                const active = selectedSlot?.start === slot.start;
                return (
                  <button
                    key={slot.start}
                    className={`slot-picker__slot${active ? " is-active" : ""}`}
                    onClick={() => setSelectedSlot(slot)}
                  >
                    <div className="slot-picker__slot-time">{formatSlotTime(slot.display_start)}</div>
                    <div className="slot-picker__slot-meta">{duration} meeting</div>
                  </button>
                );
              })}
            </div>
          )}

          <div className="slot-picker__footer">
            <button
              className="slot-picker__continue"
              onClick={onContinue}
              disabled={!selectedSlot}
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
