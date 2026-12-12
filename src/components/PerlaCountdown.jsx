import { useEffect, useState } from "react";
import { addToCalendar } from "../utils/calendar";

const countdownLabels = {
  latin: {
    remaining: "Do našeg venčanja",
    archive: "Dan za pamćenje",
    calendar: "Sačuvaj datum",
    intro: "Sa radošću odbrojavamo dane do trenutka kada ćemo izgovoriti sudbonosno da.",
    note: "Biće nam posebno zadovoljstvo da ovaj dan podelimo sa vama.",
    units: ["dana", "sati", "min", "sek"],
  },
  cyrillic: {
    remaining: "До нашег венчања",
    archive: "Дан за памћење",
    calendar: "Сачувај датум",
    intro: "Са радошћу одбројавамо дане до тренутка када ћемо изговорити судбоносно да.",
    note: "Биће нам посебно задовољство да овај дан поделимо са вама.",
    units: ["дана", "сати", "мин", "сек"],
  },
  en: {
    remaining: "Until our wedding",
    archive: "A day to remember",
    calendar: "Add to calendar",
    intro: "We are joyfully counting down the days until we say our vows.",
    note: "It would mean so much to share this day with you.",
    units: ["days", "hours", "min", "sec"],
  },
  de: {
    remaining: "Bis zu unserer Hochzeit",
    archive: "Ein unvergesslicher Tag",
    calendar: "Zum Kalender hinzufügen",
    intro: "Mit Freude zählen wir die Tage bis zu dem Moment, in dem wir Ja sagen.",
    note: "Es wäre uns eine große Freude, diesen Tag mit Ihnen zu teilen.",
    units: ["Tage", "Std.", "Min.", "Sek."],
  },
};

export default function PerlaCountdown({
  slug, targetDate, brideName, groomName, venue, details = {}, language = "sr", script = "latin",
}) {
  const t = language === "en" || language === "de"
    ? countdownLabels[language]
    : countdownLabels[script === "cyrillic" ? "cyrillic" : "latin"];

  const isMartinaLakic = slug === "martina-lakic" && language === "sr" && script === "latin";
  const target = Date.parse(targetDate);
  const [now, setNow] = useState(Date.now);

  useEffect(() => {
    if (!Number.isFinite(target)) return;
    const start = Date.now();
    setNow(start);
    if (start >= target) return;
    const timer = window.setInterval(() => {
      const time = Date.now();
      setNow(time);
      if (time >= target) window.clearInterval(timer);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [target]);

  if (!Number.isFinite(target)) return null;

  const seconds = Math.max(0, Math.ceil((target - now) / 1000));
  const digits = [
    Math.floor(seconds / 86400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ];

  function saveDate() {
    addToCalendar({
      brideName,
      groomName,
      dateISO: targetDate,
      venue: details.venue || venue || details.locationName,
      mapLink: details.mapLink || details.locationButtonLink,
      note: details.note,
      durationHours: details.calendarDurationHours ?? 6,
      language,
    });
  }

  const introText = details.countdownIntro || t.intro;
  const noteText = details.countdownNote || t.note;

  return (
    <section className="perla-countdown">
      <h2 className="perla-heading">{seconds ? (isMartinaLakic ? "Do našeg vjenčanja" : t.remaining) : t.archive}</h2>
      <p className="perla-countdown-copy">{introText}</p>

      {seconds > 0 && (
        <div className="perla-clock" role="timer" aria-live="off">
          {digits.map((digit, i) => (
            <span key={i}>
              <b>{String(digit).padStart(2, "0")}</b>
              <small>{t.units[i]}</small>
            </span>
          ))}
        </div>
      )}

      <p className="perla-countdown-note">{noteText}</p>

      {details.showCalendarButton === true && (
        <button type="button" className="perla-text-link perla-calendar" onClick={saveDate}>
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <rect x="3.3" y="4.8" width="13.4" height="12.2" rx="1.3" />
            <path d="M6.6 3v3.7M13.4 3v3.7M3.7 8.7h12.6" />
          </svg>
          <span>{t.calendar}</span>
        </button>
      )}

      <span className="perla-countdown-pearl" aria-hidden="true" />
    </section>
  );
}
