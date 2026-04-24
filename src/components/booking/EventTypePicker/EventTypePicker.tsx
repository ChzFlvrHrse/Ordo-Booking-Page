import Icon from "../../Icon/Icon";
import type { EventType } from "../../../types";
import "./EventTypePicker.css";

export default function EventTypePicker({ eventTypes, loading, error, onSelect }: {
  eventTypes: EventType[];
  loading: boolean;
  error: string | null;
  onSelect: (et: EventType) => void;
}) {
  return (
    <div>
      <h1 className="event-type-picker__title">What would you like to book?</h1>
      <p className="event-type-picker__subtitle">
        Select a meeting type to see available times in your timezone.
      </p>

      {loading && <div className="event-type-picker__message">Loading meeting types...</div>}
      {error && <div className="event-type-picker__message is-error">{error}</div>}
      {!loading && !error && eventTypes.length === 0 && (
        <div className="event-type-picker__message">No meeting types available.</div>
      )}

      {!loading && !error && eventTypes.length > 0 && (
        <div className="event-type-picker__list">
          {eventTypes.map((et) => (
            <button
              key={et.slug}
              className="event-type-picker__card"
              onClick={() => onSelect(et)}
            >
              <div className="event-type-picker__card-body">
                <div className="event-type-picker__card-head">
                  <span className="event-type-picker__card-name">{et.name}</span>
                  <span className="event-type-picker__card-badge">
                    <Icon name="clock" size={12} /> {et.duration_minutes} min
                  </span>
                </div>
                {et.description && (
                  <div className="event-type-picker__card-description">{et.description}</div>
                )}
              </div>
              <div className="event-type-picker__card-chevron">
                <Icon name="chevron-right" size={16} />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
