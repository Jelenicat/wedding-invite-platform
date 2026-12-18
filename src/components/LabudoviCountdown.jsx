import { useEffect, useState } from "react";
import { LabudoviLetters } from "./LabudoviIntro";

export default function LabudoviCountdown({
  groomName, brideName, weddingAt, dateLabel, closing, signatures, calendarAction,
}) {
  const [now, setNow] = useState(Date.now);
  const hasDate = Number.isFinite(weddingAt);
  const remaining = hasDate ? Math.max(0, Math.ceil((weddingAt - now) / 1000)) : 0;

  const running = remaining > 0;

  useEffect(() => {
    if (!running) return;

    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const units = [
    ["Dana", Math.floor(remaining / 86400)],
    ["Sati", Math.floor((remaining % 86400) / 3600)],
    ["Minuta", Math.floor((remaining % 3600) / 60)],
    ["Sekundi", remaining % 60],
  ];
  const signers = [
    { key: "groom", name: groomName, image: signatures?.groom },
    { key: "bride", name: brideName, image: signatures?.bride },
  ].filter(({ name, image }) => name || image);

  return (
    <>
      {(hasDate || dateLabel) && (
        <section className="labudovi-countdown-section" id="odbrojavanje" tabIndex={-1} aria-labelledby="labudovi-countdown-title">
          <div className="labudovi-countdown-landscape" data-labudovi-reveal="ornament" aria-hidden="true" />
          <div className="labudovi-countdown-content">
            <h2 className="labudovi-countdown-title" id="labudovi-countdown-title" tabIndex={-1} data-labudovi-reveal="">
              Do našeg venčanja
            </h2>
            {running && (
              <div className="labudovi-countdown-timer" role="timer" aria-live="off">
                {units.map(([label, value]) => (
                  <div key={label} className="labudovi-timer-unit" data-labudovi-reveal="">
                    <span className="labudovi-timer-number">{String(value).padStart(2, "0")}</span>
                    <span className="labudovi-quiet-label">{label}</span>
                  </div>
                ))}
              </div>
            )}
            {hasDate && remaining === 0 && <p className="labudovi-countdown-end" role="status">Naš dan je stigao.</p>}
            {!hasDate && <p className="labudovi-countdown-date">{dateLabel}</p>}
            {calendarAction}
          </div>
        </section>
      )}

      <footer className="labudovi-closing-letter" aria-label="Poruka mladenaca">
        <div className="labudovi-closing-sheet" data-labudovi-reveal="paper">
          <span className="labudovi-closing-emblem" data-labudovi-reveal="ornament" aria-hidden="true" />
          {closing && <p className="labudovi-closing-message" data-labudovi-reveal="">{closing}</p>}
          <p className="labudovi-closing-affection" data-labudovi-reveal="">S ljubavlju,</p>
          {signers.some(({ image }) => image) && (
            <div className="labudovi-closing-signatures" data-labudovi-reveal="">
              {signers.map(({ key, name, image }) => image ? (
                <img key={key} src={image} alt={name ? `Potpis: ${name}` : "Potpis"} width="144" height="48" loading="lazy" />
              ) : (
                <span key={key}>{name}</span>
              ))}
            </div>
          )}
          <div className="labudovi-closing-monogram" data-labudovi-reveal="ornament" role="img" aria-label="Inicijali mladenaca">
            <LabudoviLetters className="labudovi-monogram-letters" groomName={groomName} brideName={brideName} />
          </div>
        </div>
      </footer>
    </>
  );
}
