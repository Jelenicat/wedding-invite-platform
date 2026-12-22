import { useEffect, useState } from "react";

export default function PismoCountdown({ weddingAt, dateISO, dateLabel, place, calendarAction }) {
  const [now, setNow] = useState(Date.now);
  const hasDate = Number.isFinite(weddingAt);
  const seconds = hasDate ? Math.max(0, Math.ceil((weddingAt - now) / 1000)) : 0;
  const running = seconds > 0;

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const units = [
    ["Dana", String(Math.floor(seconds / 86400))],
    ["Sati", String(Math.floor(seconds / 3600) % 24).padStart(2, "0")],
    ["Minuta", String(Math.floor(seconds / 60) % 60).padStart(2, "0")],
    ["Sekundi", String(seconds % 60).padStart(2, "0")],
  ];

  return (
    <section className="pismo-save-film" id="odbrojavanje" tabIndex={-1} aria-labelledby="pismo-countdown-title">
      <div className="pismo-save-writing" data-pismo-reveal="">
        <h2 className="pismo-countdown-title" id="pismo-countdown-title" data-pismo-ink="">Do našeg <em>venčanja</em></h2>
        {(dateLabel || place) && (
          <p className="pismo-caption pismo-save-date-line" data-pismo-ink="">
            {dateLabel && <time dateTime={hasDate ? dateISO : undefined}>{dateLabel}</time>}
            {dateLabel && place && " · "}{place}
          </p>
        )}
        {hasDate && (
          <dl className="pismo-countdown" aria-label="Vreme do venčanja" data-pismo-ink="">
            {units.map(([label, value]) => (
              <div key={label}>
                <dt className="pismo-caption">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}
        {calendarAction}
      </div>
    </section>
  );
}
