import { addToCalendar } from "../utils/calendar";
import { PismoInitials, PismoWax } from "./PismoIntro";
import PismoRSVP from "./PismoRSVP";
import PismoCountdown from "./PismoCountdown";
import "../styles/newcard.css";

const PHOTO_PATH = "/images/pismo";
const ICONS = new Set(["rings", "toast", "dinner", "pin", "calendar"]);
const PROGRAM_ICONS = ["rings", "toast", "dinner"];
const DEFAULT_NOTE = [
  "Dragi naši, sa radošću vas",
  "pozivamo da budete uz nas",
  "kada jedno drugom kažemo „da“.",
  "Od prvog zagrljaja do",
  "poslednje pesme, želimo da",
  "naš dan pamtimo sa vama.",
  "Voleli bismo da zajedno",
  "proslavimo ovaj dan uz ljude",
  "koje najviše volimo.",
  "Nazdravićemo našem danu,",
  "pa nastaviti veče uz muziku",
  "i ples sa našim najmilijima.",
  "Jedva čekamo da se vidimo.",
];

function mapFor(place) {
  return place ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}` : "";
}

function PismoIcon({ name }) {
  if (!ICONS.has(name)) return null;

  return <img className="pismo-icon" src={`/icons/portrait-blanc/${name}.svg`} width="32" height="32" alt="" />;
}

export default function PismoInvitationCard({
  groomName,
  brideName,
  weddingDate,
  venue,
  details = {},
  slug,
  type,
}) {
  const options = details.pismo || {};
  const couple = [groomName, brideName].filter(Boolean).join(" i ");
  const { dateISO } = details;
  const weddingAt = Date.parse(dateISO);
  const hasDate = Number.isFinite(weddingAt);
  const timeZone = options.timeZone || "Europe/Belgrade";
  const dateLabel = weddingDate || details.date || (hasDate ? new Intl.DateTimeFormat("sr-Latn", {
    day: "numeric", month: "long", year: "numeric", timeZone,
  }).format(weddingAt) : "");
  const detailDate = hasDate
    ? `${new Intl.DateTimeFormat("sr-Latn", { weekday: "long", timeZone }).format(weddingAt)}, ${dateLabel}`
    : dateLabel;
  const place = options.countdownPlace ?? details.locationAddress ?? venue;
  const mainLocation = [details.locationName, details.locationAddress].filter(Boolean).join(", ") || venue;
  const calendarLocation = details.calendarLocation || mainLocation;
  const photos = options.photos || {};
  const paragraphs = options.storyParagraphs || [
    "Od prvog zagrljaja do poslednje pesme, želimo da naš dan pamtimo sa vama.",
  ];
  const handwriting = options.handwrittenLines || DEFAULT_NOTE;
  const events = Array.isArray(details.events) ? details.events : [];
  const showRsvp = details.showRSVP !== false;
  const showCountdown = hasDate || Boolean(dateLabel);

  function saveDate() {
    const hours = Number(details.calendarDurationHours);
    addToCalendar({
      brideName,
      groomName,
      eventTitle: couple ? `Venčanje - ${couple}` : undefined,
      dateISO,
      venue: calendarLocation,
      durationHours: Number.isFinite(hours) && hours > 0 ? hours : 6,
      mapLink: details.calendarLocation ? mapFor(calendarLocation) : (details.locationButtonLink || mapFor(calendarLocation)),
      note: details.note || details.welcomeText || "",
    });
  }

  return (
    <>
      <div className="pismo-paper-opening">
        <article className="pismo-letter" id="pismo" tabIndex={-1} aria-labelledby="pismo-couple">
          <div className="pismo-letter-copy">
            <div className="pismo-letter-crest" aria-hidden="true">
              <PismoInitials className="pismo-letter-initials" separate {...{ groomName, brideName }} />
            </div>
            <p className="pismo-letter-greeting" data-pismo-ink="">{options.salutation || "Dragi naši,"}</p>
            <p className="pismo-letter-first" data-pismo-ink="">
              {details.welcomeText || "Sa radošću vas pozivamo da budete uz nas kada jedno drugom kažemo „da“."}
            </p>
            {options.letterSecond && <p className="pismo-letter-second" data-pismo-ink="">{options.letterSecond}</p>}
            <p className="pismo-letter-love" data-pismo-ink="">S ljubavlju,</p>
            <h1 className="pismo-letter-meta" id="pismo-couple" tabIndex={-1} data-pismo-ink="">
              {groomName}{groomName && brideName && <> <span>i</span> </>}{brideName}
              {!couple && "Venčanje"}
            </h1>
          </div>
        </article>

        <section className="pismo-story" aria-labelledby="pismo-story-title">
          <figure className="pismo-story-collage">
            <div className="pismo-story-handwriting" aria-hidden="true">
              {handwriting.map((line, index) => <span key={index}>{line}</span>)}
              {couple && <span>S ljubavlju, {couple}</span>}
            </div>
            <img src={photos.story || `${PHOTO_PATH}/nasa-prica.webp`} width="840" height="1050" alt={photos.storyAlt || "Crno-beli detalj ruke sa burmom na reveru sakoa"} />
          </figure>
          <div className="pismo-story-message" data-pismo-reveal="">
            <h2 className="pismo-story-title" id="pismo-story-title" data-pismo-ink="">Naša <span>priča</span></h2>
            {paragraphs.map((paragraph, index) => <p key={index} data-pismo-ink="">{paragraph}</p>)}
            {couple && <p className="pismo-story-signature" data-pismo-ink="">{couple}</p>}
          </div>
        </section>
      </div>

      <section id="detalji" tabIndex={-1} aria-labelledby="pismo-programme-title">
        <div className="pismo-detail-film pismo-film-block">
          <div className="pismo-film-picture pismo-detail-picture" data-pismo-reveal="">
            <img src={photos.details || `${PHOTO_PATH}/detalji.webp`} width="1440" height="960" alt={photos.detailsAlt || "Crno-bela fotografija venčanog vela na drvenoj klupi"} />
          </div>
          <div className="pismo-detail-arrival" data-pismo-reveal="">
            <div className="pismo-detail-print">
              <p className="pismo-detail-label" data-pismo-ink="">Detalji <em>venčanja</em></p>
              {detailDate && <p className="pismo-caption" data-pismo-ink=""><time dateTime={hasDate ? dateISO : undefined}>{detailDate}</time></p>}
              <PismoWax className="pismo-detail-seal" {...{ groomName, brideName }} />
            </div>
          </div>
        </div>

        <div className="pismo-timeline">
          <h2 id="pismo-programme-title" data-pismo-reveal="" data-pismo-ink="">Program <em>dana</em></h2>
          {events.length > 0 && (
            <ol className="pismo-day-plan" role="list">
              {events.map(({ time, label, location, address, mapLink, icon, note }, index) => {
                const eventPlace = location || (mapLink ? note : "");
                const eventLink = mapLink || (eventPlace && mapFor([eventPlace, address || details.locationAddress].filter(Boolean).join(", ")));

                return (
                  <li key={`${time}-${label}-${index}`} className="pismo-event" data-pismo-reveal="">
                    <span className="pismo-event-icon"><PismoIcon name={icon || PROGRAM_ICONS[index]} /></span>
                    {time && <time className="pismo-event-time" dateTime={time} data-pismo-ink="">{time}</time>}
                    <h3 className="pismo-event-title" data-pismo-ink="">{label}</h3>
                    {eventLink && (
                      <a className="pismo-map-link" href={eventLink} target="_blank" rel="noopener" data-pismo-ink="">
                        <PismoIcon name="pin" /> {eventPlace || details.locationButtonText || "Otvori mapu"}
                      </a>
                    )}
                    {note && note !== eventPlace && <p className="pismo-event-note" data-pismo-ink="">{note}</p>}
                  </li>
                );
              })}
            </ol>
          )}
          {events.length === 0 && mainLocation && (
            <div className="pismo-event pismo-venue" data-pismo-reveal="">
              <p className="pismo-event-title" data-pismo-ink="">{mainLocation}</p>
              {details.showLocationButton !== false && (
                <a className="pismo-map-link" href={details.locationButtonLink || mapFor(mainLocation)} target="_blank" rel="noopener" data-pismo-ink="">
                  <PismoIcon name="pin" /> {details.locationButtonText || "Otvori mapu"}
                </a>
              )}
            </div>
          )}
        </div>
      </section>

      {(showRsvp || showCountdown) && (
        <div className="pismo-closing-scenes">
          <div className="pismo-film-picture pismo-closing-picture" aria-hidden="true" data-pismo-reveal="">
            <img src={photos.closing || `${PHOTO_PATH}/rsvp-odbrojavanje.webp`} width="1440" height="960" alt="" />
          </div>
          {showRsvp && <PismoRSVP {...{ slug, type, details, groomName, brideName }} />}
          {showCountdown && (
            <PismoCountdown
              {...{ weddingAt, dateISO, dateLabel, place }}
              calendarAction={hasDate && details.showCalendarButton !== false && (
                <button className="pismo-action pismo-calendar-action" type="button" onClick={saveDate} data-pismo-ink="">
                  <PismoIcon name="calendar" /> Sačuvaj datum
                </button>
              )}
            />
          )}
        </div>
      )}

      <footer className="pismo-closing" data-pismo-reveal="">
        <p className="pismo-closing-message" data-pismo-ink="">{options.closing || "Jedva čekamo da zajedno nazdravimo."}</p>
        {couple && <p className="pismo-closing-names" data-pismo-ink="">{couple}</p>}
      </footer>
    </>
  );
}
