import type { AvailabilityResponse, BookingPayload, BookingResponse, EventTypesResponse } from "../types";

const BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5000";

export async function fetchEventTypes(username: string): Promise<EventTypesResponse> {
  const url = `${BASE_URL}/scheduling/event-types/${username}`;
  const res = await fetch(url);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error ?? "Failed to fetch event types");
  }
  return res.json();
}

export async function fetchAvailability(
  username: string,
  slug: string,
  timezone: string
): Promise<AvailabilityResponse> {
  const url = `${BASE_URL}/scheduling/availability/${username}/${slug}?timezone=${encodeURIComponent(timezone)}`;
  const res = await fetch(url);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error ?? "Failed to fetch availability");
  }
  return res.json();
}

export async function createBooking(
  username: string,
  slug: string,
  payload: BookingPayload
): Promise<BookingResponse> {
  const url = `${BASE_URL}/scheduling/book/${username}/${slug}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error ?? "Failed to create booking");
  }
  return res.json();
}
