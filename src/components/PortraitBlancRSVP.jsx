import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import MinimalRSVP from "./MinimalRSVP";
import "../styles/newrsvp.css";

function PortraitBlancConfirmation({ fullName = "", brideName, groomName }) {
  const firstName = fullName.trim().split(/\s+/)[0];
  const initials = [brideName, groomName]
    .map(name => Array.from(name?.trim() || "")[0] || "")
    .join("")
    .toLocaleUpperCase("sr-Latn");

  return (
    <div className="pb-rsvp-confirmation" role="status" aria-atomic="true">
      <div className="pb-rsvp-confirmation-seal" aria-hidden="true">
        <img src="/images/adriatica-destination/bronzani-pecat.webp" alt="" width="80" height="80" />
        <span>{initials}</span>
      </div>
      <p className="pb-script">{firstName ? `Hvala, ${firstName}!` : "Hvala!"}</p>
      <p>Vaša potvrda je uspešno poslata.</p>
    </div>
  );
}

export default function PortraitBlancRSVP({ slug, type, brideName, groomName, details, reveal }) {
  const options = details.rsvpOptions || {};
  const closesAt = Date.parse(options.closesAt);
  const [now, setNow] = useState(Date.now);
  const closed = details.rsvpClosed || closesAt <= now;
  const useSeal = details.portraitBlanc?.variant === "gold";

  useEffect(() => {
    if (closed || !Number.isFinite(closesAt)) return;

    const refresh = () => setNow(Date.now());
    const delay = Math.max(0, closesAt - Date.now());
    // Browser timers can only represent delays up to roughly 25 days.
    const timer = window.setTimeout(refresh, Math.min(delay, 2147483647));
    document.addEventListener("visibilitychange", refresh);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [closed, closesAt, now]);

  return (
    <motion.section id="pb-rsvp" className="pb-section pb-rsvp" aria-labelledby="pb-rsvp-title" {...reveal}>
      <div className="pb-rsvp-sheet">
        <img
          className="pb-rsvp-emblem"
          src="/icons/portrait-blanc/reply.svg"
          alt=""
          width="36"
          height="36"
          loading="lazy"
        />
        <h2 id="pb-rsvp-title" className="pb-script">Potvrdite dolazak</h2>
        {closed ? (
          <p className="pb-rsvp-note">Rok za potvrdu dolaska je istekao.</p>
        ) : (
          <>
            {options.deadlineLabel && (
              <p className="pb-rsvp-note">
                Javite nam da li dolazite do <span>{options.deadlineLabel}</span>
              </p>
            )}
            <MinimalRSVP
              slug={slug}
              eventType={type}
              brideName={brideName}
              groomName={groomName}
              details={details}
              script="latin"
              language="sr"
              renderConfirmation={useSeal ? ({ fullName }) => (
                <PortraitBlancConfirmation
                  key="portrait-blanc-confirmation"
                  fullName={fullName}
                  brideName={brideName}
                  groomName={groomName}
                />
              ) : undefined}
            />
          </>
        )}
      </div>
    </motion.section>
  );
}
