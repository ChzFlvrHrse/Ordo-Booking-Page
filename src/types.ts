export type Step = "types" | "slots" | "form" | "done";

export type EventType = {
  slug: string;
  name: string;
  duration_minutes: number;
  description: string | null;
  location: string | null;
};

export type BookingSlot = {
  start: string;
  end: string;
  display_start: string;
  display_end: string;
  display_tz: string;
};

export type AvailabilityResponse = {
  success: boolean;
  event_type: {
    name: string;
    duration_minutes: number;
    description: string | null;
    location: string | null;
  };
  timezone: string;
  slots: BookingSlot[];
  count: number;
};

export type BookingPayload = {
  attendee_name: string;
  attendee_email: string;
  attendee_phone: string | null;
  sms_consent: boolean;
  start: string;
  timezone: string;
  notes: string | null;
};

export type BookingResponse = {
  success: boolean;
  booking_id: number;
  start: string;
  end: string;
  timezone: string;
};

export type EventTypesResponse = {
  success: boolean;
  host: {
    username: string;
    timezone: string;
  };
  event_types: EventType[];
};
