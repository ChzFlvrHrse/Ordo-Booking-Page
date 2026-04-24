import { useState, useMemo, useEffect } from "react";
import { useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { fetchAvailability, createBooking, fetchEventTypes } from "../../api/client";
import type { Step, BookingSlot, EventType } from "../../types";
import Sidebar from "../../components/Sidebar/Sidebar";
import BackButton from "../../components/BackButton/BackButton";
import EventTypePicker from "../../components/booking/EventTypePicker/EventTypePicker";
import SlotPicker from "../../components/booking/SlotPicker/SlotPicker";
import BookingForm from "../../components/booking/BookingForm/BookingForm";
import Confirmation from "../../components/booking/Confirmation/Confirmation";
import "./BookingPage.css";

function getDetectedTimezone() {
  try { return Intl.DateTimeFormat().resolvedOptions().timeZone || "America/New_York"; }
  catch { return "America/New_York"; }
}

function buildDays(windowDays: number = 30) {
  const now = new Date();
  return Array.from({ length: windowDays }, (_, i) => {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    return d;
  });
}

const host = { name: "Nate Scott", title: "Ordo", avatar: "NS" };

export default function BookingPage() {
  const { username, slug: urlSlug } = useParams<{ username: string; slug?: string }>();

  const [step, setStep] = useState<Step>(urlSlug ? "slots" : "types");
  const [timezone, setTimezone] = useState(getDetectedTimezone());
  const days = useMemo(() => buildDays(), []);
  const [selectedDay, setSelectedDay] = useState<Date>(days[0]);
  const [selectedSlot, setSelectedSlot] = useState<BookingSlot | null>(null);

  const [eventType, setEventType] = useState<EventType | null>(null);
  const [eventTypes, setEventTypes] = useState<EventType[]>([]);
  const [loadingEventTypes, setLoadingEventTypes] = useState(false);
  const [eventTypesError, setEventTypesError] = useState<string | null>(null);

  const [slots, setSlots] = useState<BookingSlot[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [slotsError, setSlotsError] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "", email: "", phone: "", notes: "", textReminders: true,
  });
  const [booking, setBooking] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);

  const activeSlug = urlSlug ?? eventType?.slug ?? null;
  const canBook = Boolean(form.name.trim() && form.email.trim() && selectedSlot);

  useEffect(() => {
    if (!username || step !== "types") return;
    setLoadingEventTypes(true);
    setEventTypesError(null);

    fetchEventTypes(username)
      .then((data) => setEventTypes(data.event_types))
      .catch((err) => setEventTypesError(err.message))
      .finally(() => setLoadingEventTypes(false));
  }, [username, step]);

  useEffect(() => {
    if (!username || !activeSlug) return;
    setLoadingSlots(true);
    setSlotsError(null);
    setSelectedSlot(null);

    fetchAvailability(username, activeSlug, timezone)
      .then((data) => {
        const y = selectedDay.getFullYear();
        const m = String(selectedDay.getMonth() + 1).padStart(2, "0");
        const d = String(selectedDay.getDate()).padStart(2, "0");
        const dayStr = `${y}-${m}-${d}`;
        const filtered = data.slots.filter((s) => s.display_start.startsWith(dayStr));
        setSlots(filtered);
        if (!eventType) {
          setEventType({
            slug: activeSlug,
            name: data.event_type.name,
            duration_minutes: data.event_type.duration_minutes,
            description: data.event_type.description,
            location: data.event_type.location,
          });
        }
      })
      .catch((err) => setSlotsError(err.message))
      .finally(() => setLoadingSlots(false));
  }, [username, activeSlug, selectedDay, timezone]);

  async function handleBook() {
    if (!canBook || !username || !activeSlug || !selectedSlot) return;
    setBooking(true);
    setBookingError(null);
    try {
      await createBooking(username, activeSlug, {
        attendee_name: form.name,
        attendee_email: form.email,
        attendee_phone: form.phone.trim() || null,
        sms_consent: form.textReminders,
        start: selectedSlot.start,
        timezone,
        notes: form.notes.trim() || null,
      });
      setStep("done");
    } catch (err: any) {
      setBookingError(err.message);
    } finally {
      setBooking(false);
    }
  }

  const stepIndex = { types: 1, slots: 2, form: 3, done: 4 }[step];
  const duration = eventType ? `${eventType.duration_minutes} min` : "—";

  return (
    <div className="booking-page">
      <div className="booking-page__glow booking-page__glow--top" />
      <div className="booking-page__glow booking-page__glow--bottom" />

      <div className="booking-page__card">
        <Sidebar
          host={host}
          stepIndex={stepIndex}
          eventType={eventType}
          selectedSlot={selectedSlot}
          selectedDay={selectedDay}
          timezone={timezone}
        />

        <section className="booking-page__main">
          <AnimatePresence mode="wait">

            {step === "types" && (
              <motion.div key="types" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.22 }}>
                <EventTypePicker
                  eventTypes={eventTypes}
                  loading={loadingEventTypes}
                  error={eventTypesError}
                  onSelect={(et) => {
                    setEventType(et);
                    setStep("slots");
                  }}
                />
              </motion.div>
            )}

            {step === "slots" && (
              <motion.div key="slots" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.22 }}>
                {!urlSlug && <BackButton onClick={() => setStep("types")} />}
                <SlotPicker
                  duration={duration}
                  eventType={eventType}
                  days={days}
                  selectedDay={selectedDay}
                  setSelectedDay={(d) => { setSelectedDay(d); setSelectedSlot(null); }}
                  slots={slots}
                  loading={loadingSlots}
                  error={slotsError}
                  selectedSlot={selectedSlot}
                  setSelectedSlot={setSelectedSlot}
                  timezone={timezone}
                  setTimezone={(tz) => { setTimezone(tz); setSelectedSlot(null); }}
                  onContinue={() => setStep("form")}
                />
              </motion.div>
            )}

            {step === "form" && (
              <motion.div key="form" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.22 }}>
                <BackButton onClick={() => setStep("slots")} />
                <BookingForm
                  form={form}
                  setForm={setForm}
                  eventType={eventType}
                  selectedDay={selectedDay}
                  selectedSlot={selectedSlot}
                  timezone={timezone}
                  canBook={canBook}
                  booking={booking}
                  bookingError={bookingError}
                  onBook={handleBook}
                />
              </motion.div>
            )}

            {step === "done" && (
              <motion.div key="done" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
                <Confirmation
                  host={host}
                  eventType={eventType}
                  selectedDay={selectedDay}
                  selectedSlot={selectedSlot}
                  timezone={timezone}
                  onReset={() => {
                    setStep(urlSlug ? "slots" : "types");
                    setSelectedSlot(null);
                    if (!urlSlug) setEventType(null);
                    setForm({ name: "", email: "", phone: "", notes: "", textReminders: true });
                  }}
                />
              </motion.div>
            )}

          </AnimatePresence>
        </section>
      </div>
    </div>
  );
}
