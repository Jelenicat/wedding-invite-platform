import { BISERNA_ASSETS } from "./bisernaMotion";
import BisernaRSVP from "./BisernaRSVP";
import "../styles/newcard.css";

const monthNames = new Intl.DateTimeFormat("sr-Latn", { month: "long", timeZone: "UTC" });
const programIcons = new Map([
  ["calendar", (
    <>
      <rect x="7" y="11" width="34" height="30" rx="2" />
      <path d="M7 20h34M16 7v9m16-9v9m-14 13 4 4 8-8" />
    </>
  )],
  ["toast", (
    <>
      <g transform="rotate(15 15 24)">
        <path d="M9 6h12v13c0 5-2.7 8.3-6 8.3S9 24 9 19V6Zm0 8h12m-6 13.5v11m-4 1h8" />
        <path d="M12 17.5h.1m4 3.5h.1" />
      </g>
      <g transform="rotate(-15 33 24)">
        <path d="M27 6h12v13c0 5-2.7 8.3-6 8.3s-6-3.3-6-8.3V6Zm0 8h12m-6 13.5v11m-4 1h8" />
        <path d="M31 18.5h.1m4 3.5h.1" />
      </g>
    </>
  )],
  ["rings", (
    <>
      <path d="M20 14.5 14.5 8l3-3h5l3 3-5.5 6.5ZM14.5 8h11" />
      <circle cx="19.5" cy="26" r="11.7" />
      <circle cx="19.5" cy="26" r="8.9" />
      <path d="M27.8 18a11.7 11.7 0 1 1-2.3 19.4m3.7-16.6a8.9 8.9 0 1 1-1.2 14.7m-7.1-21.2 1.5-6.1m-4.8 0 1.6 6.1" />
    </>
  )],
  ["dinner", (
    <>
      <circle cx="23.5" cy="24" r="13" />
      <circle cx="23.5" cy="24" r="9.3" />
      <path d="M4.2 8.5v8.1c0 1.9 1.3 3.4 2.9 3.4S10 18.5 10 16.6V8.5m-2.9 0v29.2m32.7-13.1H43m0-16.1c-3.7 3.7-4.2 9-4.2 16.1H43m0-16.1v29.2" />
    </>
  )],
  ["pin", (
    <>
      <path d="M37 20.3c0 10.1-13 21.2-13 21.2S11 30.4 11 20.3a13 13 0 1 1 26 0Z" />
      <circle cx="24" cy="20.3" r="5.5" />
    </>
  )],
]);
const iconsByLabel = new Map([
  ["Okupljanje gostiju", "toast"],
  ["Ceremonija", "rings"],
  ["Građansko venčanje", "rings"],
  ["Crkveno venčanje", "rings"],
  ["Svečana večera", "dinner"],
]);

function getDates(dateISO, dateLabel) {
  const iso = typeof dateISO === "string" ? dateISO.slice(0, 10) : "";
  const date = new Date(`${iso}T12:00:00Z`);
  if (!Number.isFinite(date.getTime())) return { long: dateLabel, short: dateLabel };

  const [year, month, day] = iso.split("-");
  return {
    iso,
    long: `${Number(day)} / ${monthNames.format(date)} / ${year}`,
    short: `${day} · ${month} · ${year.slice(-2)}`,
  };
}

function PaperShapes() {
  return (
    <svg className="biserna-art-definitions" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="biserna-portrait-cut" clipPathUnits="objectBoundingBox">
          <path d="M.231 .004H.769C.815 .004 .862 .026 .873 .066
            C.897 .072 .912 .093 .915 .12C.968 .139 .997 .178 .997 .23V.77
            C.997 .822 .968 .861 .915 .88C.912 .907 .897 .928 .873 .934
            C.862 .974 .815 .996 .769 .996H.231C.185 .996 .138 .974 .127 .934
            C.103 .928 .088 .907 .085 .88C.032 .861 .003 .822 .003 .77V.23
            C.003 .178 .032 .139 .085 .12C.088 .093 .103 .072 .127 .066
            C.138 .026 .185 .004 .231 .004Z" />
        </clipPath>
        <linearGradient id="biserna-paper-shade" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
          <stop offset="0" stopColor="#fffdf9" />
          <stop offset=".57" stopColor="#fbf8f2" />
          <stop offset="1" stopColor="#eee7df" />
        </linearGradient>
        <symbol id="biserna-paper-ticket" viewBox="0 0 400 560" preserveAspectRatio="none">
          <path
            d="M26 2H374Q374 26 398 26V534Q374 534 374 558H26Q26 534 2 534V26Q26 26 26 2Z"
            fill="url(#biserna-paper-shade)"
            stroke="#fffaf7"
            strokeWidth="3"
          />
          <path
            d="M32 8H368Q372 29 392 32V528Q372 531 368 552H32Q28 531 8 528V32Q28 29 32 8Z"
            fill="none"
            stroke="#a892843f"
            strokeWidth="1"
          />
          <path
            d="M36 13H364Q370 32 387 37V523Q370 528 364 547H36Q30 528 13 523V37Q30 32 36 13Z"
            fill="none"
            stroke="#fff"
            strokeWidth=".8"
          />
        </symbol>
      </defs>
    </svg>
  );
}

function LaceCard({ className, id, title, children }) {
  const titleId = `biserna-${id}-title`;
  return (
    <section className={`biserna-lace-card ${className}`} id={id} aria-labelledby={titleId} data-biserna-reveal="lace">
      <span className="biserna-lace biserna-lace--tl" aria-hidden="true" />
      <span className="biserna-lace biserna-lace--tr" aria-hidden="true" />
      <span className="biserna-lace biserna-lace--bl" aria-hidden="true" />
      <span className="biserna-lace biserna-lace--br" aria-hidden="true" />
      <div className="biserna-lace-copy">
        <h2 className="biserna-section-title" id={titleId}>{title}</h2>
        {children}
      </div>
    </section>
  );
}

function ProgramIcon({ name, className }) {
  const size = name === "pin" ? 16 : 48;

  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      stroke="#504d48"
      strokeWidth={name === "pin" || name === "calendar" ? 1.65 : 1.35}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {programIcons.get(name)}
    </svg>
  );
}

export default function BisernaInvitationCard({
  brideName,
  groomName,
  weddingDate,
  venue,
  image,
  details = {},
  slug,
  type = "wedding",
}) {
  const config = details.biserna || {};
  const names = [groomName, brideName].filter(Boolean);
  const signature = names.join(" i ");
  const dates = getDates(details.dateISO, details.date || weddingDate);
  const events = Array.isArray(details.events) ? details.events : [];
  const palette = Array.isArray(details.dressCodePalette) ? details.dressCodePalette : [];
  const venueName = config.venueTitle || details.locationName || venue;
  const programVenue = details.locationName || venueName;
  const showLocation = details.showLocationButton !== false && details.locationButtonLink;
  const showContact = config.contactName || config.contactText || config.contactEmail;

  return (
    <>
      <PaperShapes />

      <section className="biserna-hero" id="naslovna" aria-labelledby="biserna-names">
        <div className="biserna-hero__bow" aria-hidden="true" />
        <figure className="biserna-portrait">
          <div className="biserna-portrait__mat">
            <img
              className="biserna-portrait__image"
              src={image || `${BISERNA_ASSETS}/portrait.webp`}
              alt={signature}
              width="800"
              height="1200"
              decoding="async"
            />
          </div>
        </figure>
        <h1 id="biserna-names" tabIndex={-1}>
          {names.length === 2 ? <><bdi>{names[0]}</bdi> <span>&amp;</span> <bdi>{names[1]}</bdi></> : signature}
        </h1>
        {dates.long && <time className="biserna-hero__date biserna-micro" dateTime={dates.iso}>{dates.long}</time>}
        <a className="biserna-hero__direction biserna-micro" href="#pozdrav">
          <span>Listajte nadole</span>
          <span className="biserna-hero__arrow" aria-hidden="true" />
        </a>
      </section>

      <LaceCard className="biserna-welcome" id="pozdrav" title={config.welcomeTitle || "Draga porodico i prijatelji!"}>
        {details.welcomeText && <p className="biserna-micro">{details.welcomeText}</p>}
        {dates.short && <time className="biserna-welcome-date" dateTime={dates.iso}>{dates.short}</time>}
      </LaceCard>

      {(events.length > 0 || venueName || showLocation) && (
        <section className="biserna-schedule" id="raspored" aria-labelledby="biserna-schedule-title">
          <h2 className="biserna-section-title" id="biserna-schedule-title" data-biserna-reveal="rise">Satnica</h2>
          {events.length > 0 ? (
            <ol className="biserna-agenda" role="list">
              {events.map(({ time, label, title, location, icon }, index) => {
                const name = label || title;
                const place = location || programVenue;
                const symbol = programIcons.has(icon) ? icon : iconsByLabel.get(name) || "calendar";
                return (
                  <li className="biserna-agenda-item" key={`${time}-${index}`} data-biserna-reveal="agenda">
                    <ProgramIcon name={symbol} className="biserna-agenda-icon" />
                    {time && <time className="biserna-agenda-time" dateTime={time}>{time}</time>}
                    {name && <p className="biserna-agenda-event biserna-micro">{name}</p>}
                    {place && <p className="biserna-agenda-place">{place}</p>}
                  </li>
                );
              })}
            </ol>
          ) : (
            venueName && (
              <div className="biserna-venue" data-biserna-reveal="rise">
                <p className="biserna-venue-label biserna-micro">{config.venueLabel || "Restoran"}</p>
                <p className="biserna-venue-name">{venueName}</p>
              </div>
            )
          )}
          {showLocation && (
            <a
              className="biserna-pill biserna-map-link"
              href={details.locationButtonLink}
              target="_blank"
              rel="noopener noreferrer"
              data-biserna-reveal="rise"
            >
              <ProgramIcon name="pin" className="biserna-map-icon" />
              {details.locationButtonText || "Na mapi"}
            </a>
          )}
        </section>
      )}

      {details.showDressCode && (
        <section className="biserna-ticket biserna-dress" id="dress-code" aria-labelledby="biserna-dress-title" data-biserna-reveal="ticket">
          <svg className="biserna-ticket-art" viewBox="0 0 400 560" preserveAspectRatio="none" aria-hidden="true">
            <use href="#biserna-paper-ticket" />
          </svg>
          <h2 className="biserna-section-title" id="biserna-dress-title">
            {details.dressCodeTitle || "Stil odevanja"}
          </h2>
          {details.dressCodeNote && <p className="biserna-micro">{details.dressCodeNote}</p>}
          {palette.length > 0 && (
            <ul className="biserna-swatches" role="list" aria-label="Paleta boja">
              {palette.map((color, index) => (
                <li
                  className="biserna-swatch"
                  key={`${color}-${index}`}
                  style={{ "--swatch": color }}
                  aria-label={config.paletteLabels?.[index] || `Boja ${index + 1}`}
                />
              ))}
            </ul>
          )}
        </section>
      )}

      {showContact && (
        <LaceCard className="biserna-contact" id="kontakt" title="Kontakt">
          {config.contactText && <p className="biserna-micro">{config.contactText}</p>}
          {config.contactName && <p className="biserna-micro">{config.contactName}</p>}
          {config.contactEmail && <a className="biserna-pill" href={`mailto:${config.contactEmail}`}>Pošaljite poruku</a>}
        </LaceCard>
      )}

      <BisernaRSVP slug={slug} type={type} details={details} />

      <footer className="biserna-closing" data-biserna-reveal="rise">{signature}</footer>
    </>
  );
}
