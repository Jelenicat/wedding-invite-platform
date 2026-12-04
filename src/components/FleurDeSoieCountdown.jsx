import { useEffect, useState } from "react";
import { addToCalendar } from "../utils/calendar";
import { FdsIcon, FdsInk, FdsReveal, fdsText } from "./FleurDeSoieIntro";

function getRemaining(target) {
  return Number.isFinite(target) ? Math.max(0, Math.ceil((target - Date.now()) / 1000)) : 0;
}

export default function FleurDeSoieCountdown({
  targetDate,
  brideName,
  groomName,
  venue,
  details = {},
  language = "sr",
  script = "latin",
}) {
  const target = targetDate ? new Date(targetDate).getTime() : NaN;
  const settings = details.fleurDeSoie || {};
  const valid = Number.isFinite(target);
  const showCountdown = valid && settings.showCountdown !== false;
  const showCalendar = valid && details.showCalendarButton === true;
  const t = (sr, en, de) => fdsText(language, script, sr, en, de);
  const [clock, setClock] = useState(() => ({ target, remaining: getRemaining(target) }));

  useEffect(() => {
    if (!showCountdown) return;
    let timer;
    function tick() {
      const remaining = getRemaining(target);
      setClock({ target, remaining });
      if (remaining === 0) window.clearInterval(timer);
    }
    if (target > Date.now()) timer = window.setInterval(tick, 1000);
    tick();
    return () => window.clearInterval(timer);
  }, [showCountdown, target]);

  if (!showCountdown && !showCalendar) return null;
  const remaining = clock.target === target ? clock.remaining : getRemaining(target);
  const fractions = [
    [Math.floor(remaining / 86400), t("dana", "days", "Tage")],
    [Math.floor(remaining / 3600) % 24, t("sati", "hours", "Stunden")],
    [Math.floor(remaining / 60) % 60, t("min", "min", "Min.")],
    [remaining % 60, t("sek", "sec", "Sek.")],
  ];

  function calendar() {
    addToCalendar({
      brideName,
      groomName,
      dateISO: targetDate,
      venue: details.venue || venue,
      mapLink: details.mapLink || details.locationButtonLink,
      note: details.note,
      durationHours: details.calendarDurationHours,
      language,
    });
  }

  return (
    <section className="fds-countdown fds-section fds-paper" data-fds-chapter="closing">
      <FdsReveal className="fds-content fds-count-inner">
        {showCountdown && (
          <>
            <h2 className="fds-section-title">
              <FdsInk>{remaining > 0
                ? settings.countdownTitle || t("Do našeg dana", "Until our wedding", "Bis zu unserer Hochzeit")
                : t("Dan venčanja je stigao", "Our wedding day is here", "Unser Hochzeitstag ist da")}</FdsInk>
            </h2>
            {remaining > 0 && (
              <div className="fds-clock" role="timer" aria-live="off">
                {fractions.map(([value, label]) => (
                  <div className="fds-clock-unit" key={label}>
                    <span><FdsInk>{String(value).padStart(2, "0")}</FdsInk></span>
                    <span><FdsInk>{label}</FdsInk></span>
                  </div>
                ))}
              </div>
            )}
            {settings.countdownNote && <p className="fds-body-copy"><FdsInk>{settings.countdownNote}</FdsInk></p>}
          </>
        )}
        {showCalendar && (
          <button className="fds-action fds-calendar" type="button" onClick={calendar}>
            <FdsIcon name="calendar" />
            {t("Sačuvaj datum", "Save the date", "Datum speichern")}
          </button>
        )}
      </FdsReveal>
    </section>
  );
}
