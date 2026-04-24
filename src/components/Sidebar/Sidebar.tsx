import OrdoLogo from "../OrdoLogo/OrdoLogo";
import Icon from "../Icon/Icon";
import SummaryRow from "../SummaryRow/SummaryRow";
import type { EventType, BookingSlot } from "../../types";
import { formatSlotTime } from "../../utils/time";
import "./Sidebar.css";

function cleanTz(tz: string) { return tz.replace(/_/g, " "); }
function formatLongDay(d: Date) { return d.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" }); }

export default function Sidebar({ host, stepIndex, eventType: _eventType, selectedSlot, selectedDay, timezone }: {
  host: { name: string; title: string; avatar: string };
  stepIndex: number;
  eventType: EventType | null;
  selectedSlot: BookingSlot | null;
  selectedDay: Date;
  timezone: string;
}) {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <div className="sidebar__mark">
          <OrdoLogo size={22} />
        </div>
        <div>
          <div className="sidebar__brand-name">Ordo</div>
          <div className="sidebar__brand-tagline">The calendar that runs itself</div>
        </div>
      </div>

      <div className="sidebar__body">
        <div className="sidebar__host">
          <div className="sidebar__avatar">{host.avatar}</div>
          <div>
            <div className="sidebar__host-name">{host.name}</div>
            <div className="sidebar__host-title">{host.title}</div>
          </div>
        </div>

        <div className="sidebar__card">
          <div className="sidebar__eyebrow">Booking</div>
          <div className="sidebar__card-title">Choose a time that works.</div>
          <p className="sidebar__card-text">Ordo will handle the confirmation, reminders, and calendar details after you book.</p>
        </div>

        {selectedSlot && (
          <div className="sidebar__card">
            <div className="sidebar__eyebrow">Selected</div>
            <SummaryRow label="Date" value={formatLongDay(selectedDay)} />
            <SummaryRow label="Time" value={formatSlotTime(selectedSlot.display_start)} />
            <SummaryRow label="Timezone" value={cleanTz(timezone)} />
          </div>
        )}
      </div>

      <div className="sidebar__steps">
        {([[1, "Meeting type"], [2, "Date & time"], [3, "Your details"], [4, "Confirmed"]] as [number, string][]).map(([num, label]) => {
          const completed = stepIndex > num;
          const current = stepIndex === num;
          const active = completed || current;
          return (
            <div
              key={label}
              className={`sidebar__step${active ? " is-active" : ""}${current ? " is-current" : ""}`}
            >
              <div className="sidebar__step-bubble">
                {completed ? <Icon name="check" size={12} /> : num}
              </div>
              <span className="sidebar__step-label">{label}</span>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
