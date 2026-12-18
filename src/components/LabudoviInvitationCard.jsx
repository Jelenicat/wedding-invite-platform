import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { LabudoviLetters } from "./LabudoviIntro";
import LabudoviRSVP from "./LabudoviRSVP";
import LabudoviCountdown from "./LabudoviCountdown";
import { addToCalendar } from "../utils/calendar";
import "../styles/newcard.css";

const ICONS = new Set(["calendar", "rings", "toast", "dinner", "pin"]);
const DEFAULT_PROGRAM_ICONS = {
  "Građansko venčanje": "rings",
  "Ceremonija venčanja": "rings",
  "Koktel kraj jezera": "toast",
  "Večera i slavlje": "dinner",
};

function mapsLinkFor(place) {
  return place ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}` : "";
}

function LabudoviIcon({ name, className = "" }) {
  if (!ICONS.has(name)) return null;

  return (
    <img
      className={`labudovi-icon ${className}`.trim()}
      src={`/icons/portrait-blanc/${name}.svg`}
      width="32"
      height="32"
      alt=""
    />
  );
}

export default function LabudoviInvitationCard({
  groomName,
  brideName,
  weddingDate,
  weddingTime,
  venue,
  details = {},
  slug,
  type,
}) {
  const cardRef = useRef(null);
  const letterRef = useRef(null);
  const letterHeadingRef = useRef(null);
  const [cueDismissed, setCueDismissed] = useState(false);

  const style = details.labudovi || {};
  const dateISO = details.dateISO;
  const weddingAt = Date.parse(dateISO);
  const hasDate = Number.isFinite(weddingAt);
  const timeZone = style.timeZone || "Europe/Belgrade";
  const formatDate = (options) =>
    new Intl.DateTimeFormat("sr-Latn", { ...options, timeZone }).format(weddingAt);

  const dayAndMonth = hasDate
    ? formatDate({ day: "numeric", month: "long" })
    : details.date || weddingDate;
  const year = hasDate ? formatDate({ year: "numeric" }) : "";
  const time = weddingTime || (hasDate ? formatDate({ hour: "2-digit", minute: "2-digit" }) : "");
  const dateLabel = [dayAndMonth, year].filter(Boolean).join(" ");
  const programDate = hasDate ? `${formatDate({ weekday: "long" })}, ${dateLabel}` : dateLabel;
  const locationName = details.locationName || venue;
  const address = details.locationAddress;
  const locationText = [locationName, address].filter(Boolean).join(", ");
  const mapLink = details.showLocationButton !== false && (details.locationButtonLink || mapsLinkFor(locationText));
  const events = (details.events || []).map((event) => {
    const place = event.location || (event.mapLink ? event.note : "");
    const mapQuery = place && [place, event.address || address].filter(Boolean).join(", ");
    return { ...event, place, placeLink: event.mapLink || mapsLinkFor(mapQuery) };
  });
  const venueInProgram = events.some(({ place, placeLink }) => place === locationName && placeLink);
  const couple = [groomName, brideName].filter(Boolean).join(" i ");

  useLayoutEffect(() => {
    const card = cardRef.current;
    if (!card.closest(".labudovi-is-arriving") || !("IntersectionObserver" in window)) return;

    card.classList.add("labudovi-has-appearances");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        target.classList.add("labudovi-has-appeared");
        observer.unobserve(target);
      });
    }, { threshold: 0.13 });

    card.querySelectorAll("[data-labudovi-reveal]").forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      card.classList.remove("labudovi-has-appearances");
    };
  }, []);

  useEffect(() => {
    const updateCue = () => setCueDismissed(window.scrollY > 28);
    updateCue();
    window.addEventListener("scroll", updateCue, { passive: true });
    return () => window.removeEventListener("scroll", updateCue);
  }, []);

  function showLetter(event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    letterRef.current?.scrollIntoView({ block: "start", behavior: reduceMotion ? "instant" : "smooth" });
    letterHeadingRef.current?.focus({ preventScroll: true });
  }

  function saveDate() {
    const hours = Number(details.calendarDurationHours);
    const calendarLocation = details.calendarLocation;

    addToCalendar({
      brideName,
      groomName,
      eventTitle: couple ? `Venčanje - ${couple}` : undefined,
      dateISO,
      durationHours: Number.isFinite(hours) && hours > 0 ? hours : 6,
      venue: calendarLocation || locationText,
      mapLink: calendarLocation ? mapsLinkFor(calendarLocation) : mapLink || "",
      note: details.note || details.welcomeText || "",
    });
  }

  return (
    <div ref={cardRef} className="labudovi-story">
      <section className="labudovi-swan-hero" aria-labelledby="labudovi-open-title">
        <div
          className="labudovi-swan-illustration"
          role="img"
          aria-label="Sepija gravura dva labuda na Paliću sa Velikom terasom u daljini"
        >
          <svg className="labudovi-ripple-definitions" width="0" height="0" aria-hidden="true">
            <defs>
              <filter id="labudovi-water-ripple" x="-3%" y="-3%" width="106%" height="106%" colorInterpolationFilters="sRGB">
                <feTurbulence type="fractalNoise" baseFrequency=".012 .16" numOctaves="1" seed="8" result="waves" />
                <feDisplacementMap in="SourceGraphic" in2="waves" scale="7" xChannelSelector="R" yChannelSelector="G" />
              </filter>
            </defs>
          </svg>
          <span className="labudovi-water-wave" style={{ filter: 'url("#labudovi-water-ripple")' }} aria-hidden="true" />
        </div>
        <h1 className="labudovi-swan-monogram" id="labudovi-open-title" tabIndex={-1} aria-label={couple}>
          <LabudoviLetters className="labudovi-monogram-letters" groomName={groomName} brideName={brideName} />
        </h1>
        <a
          className={`labudovi-scroll-cue${cueDismissed ? " labudovi-is-dismissed" : ""}`}
          href="#pismo"
          onClick={showLetter}
        >
          <span>Listaj dalje</span>
          <span className="labudovi-scroll-arrow" aria-hidden="true" />
        </a>
      </section>

      <section ref={letterRef} className="labudovi-letter-note" id="pismo" tabIndex={-1} aria-labelledby="labudovi-letter-title">
        <article className="labudovi-letter-sheet">
          <h2
            ref={letterHeadingRef}
            className="labudovi-letter-salutation"
            id="labudovi-letter-title"
            tabIndex={-1}
            data-labudovi-reveal=""
          >
            {style.salutation || "Dragi naši,"}
          </h2>
          {details.welcomeText && (
            <p className="labudovi-letter-message" data-labudovi-reveal="">{details.welcomeText}</p>
          )}
          <span className="labudovi-note-emblem" data-labudovi-reveal="ornament" aria-hidden="true" />
          <div className="labudovi-letter-date" data-labudovi-reveal="">
            {dayAndMonth && <time className="labudovi-letter-day" dateTime={hasDate ? dateISO : undefined}>{dayAndMonth}</time>}
            {(year || time) && <span className="labudovi-quiet-label">{[year, time].filter(Boolean).join(" · ")}</span>}
          </div>
          {locationText && <p className="labudovi-letter-place" data-labudovi-reveal="">{locationText}</p>}
        </article>
      </section>

      <div className="labudovi-invitation-details">
        <section
          className="labudovi-program-card labudovi-details-paper"
          id="detalji"
          tabIndex={-1}
          aria-labelledby="labudovi-details-title"
          data-labudovi-reveal="paper"
        >
          {programDate && <p className="labudovi-quiet-label" data-labudovi-reveal="">{programDate}</p>}
          <h2 className="labudovi-section-title" id="labudovi-details-title" tabIndex={-1} data-labudovi-reveal="">
            Program dana
          </h2>
          {events.length > 0 && (
            <ol className="labudovi-schedule">
              {events.map(({ time: eventTime, label, note, icon, place, placeLink }, index) => (
                <li key={`${eventTime}-${label}-${index}`} data-labudovi-reveal="">
                  <LabudoviIcon name={icon ?? DEFAULT_PROGRAM_ICONS[label]} className="labudovi-schedule-icon" />
                  {eventTime && <time dateTime={eventTime}>{eventTime}</time>}
                  <p>{label}</p>
                  {placeLink && (
                    <a
                      className="labudovi-map-link labudovi-schedule-map"
                      href={placeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={place ? `${place} na mapi` : `Mapa za ${label}`}
                    >
                      <LabudoviIcon name="pin" />
                      {place || "Otvori mapu"}
                    </a>
                  )}
                  {note && note !== place && <p className="labudovi-schedule-note">{note}</p>}
                </li>
              ))}
            </ol>
          )}
          {locationText && !venueInProgram && (
            <div className="labudovi-venue" data-labudovi-reveal="">
              <p className="labudovi-quiet-label">Lokacija</p>
              <h3>{locationName}</h3>
              {address && <p>{address}</p>}
              {mapLink && (
                <a className="labudovi-map-link" href={mapLink} target="_blank" rel="noopener noreferrer">
                  <LabudoviIcon name="pin" />
                  {details.locationButtonText || "Otvori mapu"}
                </a>
              )}
            </div>
          )}
        </section>

        {details.showRSVP !== false && (
          <LabudoviRSVP slug={slug} type={type} details={details} groomName={groomName} brideName={brideName} />
        )}
      </div>

      <LabudoviCountdown
        groomName={groomName}
        brideName={brideName}
        weddingAt={weddingAt}
        dateLabel={[dateLabel, time].filter(Boolean).join(" · ")}
        closing={style.closing}
        signatures={style.signatures}
        calendarAction={hasDate && details.showCalendarButton !== false && (
          <button className="labudovi-calendar-button" type="button" data-labudovi-reveal="" onClick={saveDate}>
            <LabudoviIcon name="calendar" />
            Sačuvaj datum
          </button>
        )}
      />
    </div>
  );
}
