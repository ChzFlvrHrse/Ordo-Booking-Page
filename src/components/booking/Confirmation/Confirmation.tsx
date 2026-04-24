import Icon from "../../Icon/Icon";
import SummaryRow from "../../SummaryRow/SummaryRow";
import type { BookingSlot, EventType } from "../../../types";
import { formatSlotTime } from "../../../utils/time";
import "./Confirmation.css";

function formatLongDay(d: Date) { return d.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" }); }
function cleanTz(tz: string) { return tz.replace(/_/g, " "); }

export default function Confirmation({ host, eventType, selectedDay, selectedSlot, timezone, onReset }: {
  host: { name: string; title: string; avatar: string };
  eventType: EventType | null;
  selectedDay: Date;
  selectedSlot: BookingSlot | null;
  timezone: string;
  onReset: () => void;
}) {
  return (
    <div className="confirmation">
      <div className="confirmation__inner">
        <div className="confirmation__check">
          <Icon name="check" size={28} />
        </div>
        <h1 className="confirmation__title">You're all set.</h1>
        <p className="confirmation__subtitle">
          Your meeting with {host.name} has been booked. A confirmation will arrive shortly.
        </p>
        <div className="confirmation__summary">
          <SummaryRow label="Meeting" value={eventType?.name ?? "—"} />
          <SummaryRow label="Date" value={formatLongDay(selectedDay)} />
          <SummaryRow label="Time" value={selectedSlot ? `${formatSlotTime(selectedSlot.display_start)} ${cleanTz(timezone)}` : "—"} />
          <SummaryRow label="Host" value={host.name} />
        </div>
        <button className="confirmation__reset" onClick={onReset}>
          Book another time
        </button>
      </div>
    </div>
  );
}
