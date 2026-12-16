import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { addToCalendar } from "../utils/calendar";

const monthLabel = new Intl.DateTimeFormat("sr-Latn-RS", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const weekdayLabel = new Intl.DateTimeFormat("sr-Latn-RS", {
  weekday: "short",
  timeZone: "UTC",
});
const fullDateLabel = new Intl.DateTimeFormat("sr-Latn-RS", {
  dateStyle: "full",
  timeZone: "UTC",
});

export function PortraitBlancDate({ dateISO, label }) {
  const datePart = dateISO?.match(/^\d{4}-\d{2}-\d{2}/)?.[0];
  const weddingDay = new Date(datePart + "T12:00:00Z");
  const hasDate = Boolean(datePart) && !Number.isNaN(weddingDay.getTime())
    && weddingDay.toISOString().slice(0, 10) === datePart;
  if (!hasDate && !label) return null;

  let days = [];
  if (hasDate) {
    const month = weddingDay.getUTCMonth();
    const year = weddingDay.getUTCFullYear();
    const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
    const firstDay = Math.min(Math.max(1, weddingDay.getUTCDate() - 2), lastDay - 4);
    days = Array.from({ length: 5 }, (_, index) => (
      new Date(Date.UTC(year, month, firstDay + index, 12))
    ));
  }

  return (
    <section className="pb-date" aria-label="Datum venčanja">
      {hasDate ? (
        <>
          <p className="pb-script pb-month">{monthLabel.format(weddingDay)}</p>
          <ul className="pb-date-days" role="list">
            {days.map((day) => (
              <li key={day.getUTCDate()}>
                <time
                  dateTime={day.toISOString().slice(0, 10)}
                  aria-label={fullDateLabel.format(day)}
                  aria-current={day.getTime() === weddingDay.getTime() ? "date" : undefined}
                >
                  <span>{weekdayLabel.format(day).replace(/\.$/, "")}</span>
                  <b>{day.getUTCDate()}</b>
                </time>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="pb-script pb-month">{label}</p>
      )}
    </section>
  );
}

export function PortraitBlancSaveDate({ brideName, groomName, details, venue, mapLink }) {
  const { dateISO, showCalendarButton, note, calendarDurationHours } = details;
  if (showCalendarButton !== true || !Number.isFinite(Date.parse(dateISO))) return null;

  const saveDate = () => addToCalendar({
    brideName,
    groomName,
    dateISO,
    venue,
    mapLink,
    note: note?.replace(/\r?\n/g, " "),
    durationHours: calendarDurationHours,
  });

  return (
    <button type="button" className="pb-link pb-save-date" onClick={saveDate}>
      <img src="/icons/portrait-blanc/calendar.svg" alt="" width="17" height="17" />
      Sačuvaj datum
    </button>
  );
}

export default function PortraitBlancCountdown({ dateISO }) {
  const targetTime = Date.parse(dateISO);
  const [now, setNow] = useState(Date.now);
  const clockRef = useRef(null);
  const clockInView = useInView(clockRef, { amount: 0.45 });
  const reducedMotion = useReducedMotion();
  const active = targetTime > now;

  useEffect(() => {
    if (!active) return;

    const refresh = () => setNow(Date.now());
    const timer = window.setInterval(refresh, 1000);
    document.addEventListener("visibilitychange", refresh);

    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [active]);

  if (!active) return null;

  const remaining = Math.floor((targetTime - now) / 1000);
  const values = [
    ["dana", Math.floor(remaining / 86400)],
    ["sati", Math.floor(remaining / 3600) % 24],
    ["min", Math.floor(remaining / 60) % 60],
    ["sek", remaining % 60],
  ];

  return (
    <section className="pb-section pb-countdown" aria-labelledby="pb-countdown-title">
      <img className="pb-section-icon" src="/icons/portrait-blanc/clock.svg" alt="" width="32" height="32" loading="lazy" />
      <h2 id="pb-countdown-title" className="pb-script">Do venčanja je ostalo</h2>
      <dl className="pb-countdown-clock" ref={clockRef}>
        {values.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              <motion.span
                key={value}
                initial={clockInView && !reducedMotion ? { opacity: 0.45, y: 5 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.33, ease: "easeOut" }}
              >
                {String(value).padStart(2, "0")}
              </motion.span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
