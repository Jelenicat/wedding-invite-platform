import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import PortraitBlancCountdown, { PortraitBlancDate, PortraitBlancSaveDate } from "./PortraitBlancCountdown";
import PortraitBlancRSVP from "./PortraitBlancRSVP";
import "../styles/newcard.css";

const icons = {
  clock: "clock",
  toast: "toast",
  glass: "toast",
  rings: "rings",
  dinner: "dinner",
  cake: "cake",
  party: "party",
  chapel: "chapel",
};

const paperOrnament = "/images/portrait-blanc/ornament-papir.webp";
const ease = [0.19, 0.72, 0.24, 1];

const group = {
  hidden: {},
  visible: { transition: { delayChildren: 0.05, staggerChildren: 0.1 } },
};

const lift = {
  hidden: { opacity: 0, y: 17 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.66, ease } },
};

const unfold = {
  hidden: { opacity: 0, clipPath: "inset(0 40%)" },
  visible: { opacity: 1, clipPath: "inset(0 0%)", transition: { duration: 0.78, ease } },
};

const portraitReveal = {
  hidden: { opacity: 0, scale: 0.935, y: 14, clipPath: "ellipse(32% 34% at 50% 50%)" },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    clipPath: "ellipse(73% 73% at 50% 50%)",
    transition: { duration: 1.05, ease },
  },
};

const iconReveal = {
  hidden: { opacity: 0, scale: 0.78, rotate: -9 },
  visible: { opacity: 1, scale: 1, rotate: 0, transition: { duration: 0.64, ease } },
};

function getMapLink(location) {
  return location
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`
    : "";
}

export default function PortraitBlancInvitationCard({
  brideName,
  groomName,
  weddingDate,
  venue,
  image,
  slug,
  type = "wedding",
  details = {},
}) {
  const options = details.portraitBlanc || {};
  const names = [brideName, groomName].map((name) => name?.trim()).filter(Boolean);
  const signature = names.join(" & ");
  const dateLabel = details.date || weddingDate;
  const events = details.events || [];
  const location = details.locationName || details.venue || venue;
  const locationQuery = [location, details.locationAddress].filter(Boolean).join(", ");
  const mapLink = details.locationButtonLink || details.mapLink || getMapLink(locationQuery);
  const palette = details.dressCodePalette || [];
  const floralBackground = typeof options.floralBackground === "string"
    ? options.floralBackground.trim()
    : "";
  const showCountdown = options.showCountdown !== false && Boolean(details.dateISO);

  const reducedMotion = useReducedMotion();
  const reveal = reducedMotion || typeof IntersectionObserver === "undefined"
    ? {}
    : {
        variants: group,
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, amount: 0.2 },
      };

  return (
    <MotionConfig reducedMotion="user">
      <div className="pb-paper">
        <motion.header className="pb-section pb-welcome" {...reveal}>
          <motion.p className="pb-script pb-salutation" variants={lift}>
            {options.salutation || "Dragi naši,"}
          </motion.p>
          <motion.p className="pb-welcome-text" variants={lift}>
            {details.welcomeText ||
              "Pozivamo vas da budete uz nas na dan venčanja i da zajedno proslavimo početak našeg zajedničkog života."}
          </motion.p>

          {image && (
            <motion.figure className="pb-portrait" variants={portraitReveal}>
              <img
                className="pb-portrait-photo"
                src={image}
                alt={names.join(" i ")}
                style={{ objectPosition: options.photoPosition }}
                decoding="async"
                onError={(event) => { event.currentTarget.hidden = true; }}
              />
              <img
                className="pb-portrait-frame"
                src="/images/portrait-blanc/ovalni-ram.webp"
                alt=""
                width="1122"
                height="1402"
                decoding="async"
                draggable={false}
              />
            </motion.figure>
          )}

          <motion.img
            className="pb-tiny-heart"
            src="/icons/portrait-blanc/heart.svg"
            alt=""
            width="16"
            height="16"
            variants={iconReveal}
          />
          <motion.h1 className="pb-script pb-signature" variants={lift}>{signature}</motion.h1>
          <motion.img className="pb-paper-ornament pb-welcome-ornament" src={paperOrnament} alt="" variants={unfold} />

          <motion.div variants={lift}>
            <PortraitBlancDate dateISO={details.dateISO} label={dateLabel} />
          </motion.div>
        </motion.header>

        {events.length > 0 && (
          <section className="pb-section pb-program-card" aria-labelledby="pb-program-title">
            <div className="pb-program-names" aria-hidden="true">
              {names.map((name, index) => (
                <span
                  key={index}
                  style={{ "--pb-watermark-size": `${Math.min(24, 153 / Array.from(name).length)}cqi` }}
                >
                  {name}
                </span>
              ))}
            </div>

            <motion.header className="pb-program-heading" {...reveal}>
              <motion.h2 id="pb-program-title" className="pb-script" variants={lift}>Program dana</motion.h2>
            </motion.header>

            <ol className="pb-program-events" role="list">
              {events.map((event, index) => {
                const locationLink = event.mapLink || getMapLink(event.location);
                const clockTime = /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(event.time);
                const icon = Object.hasOwn(icons, event.icon) ? icons[event.icon] : "clock";

                return (
                  <motion.li
                    key={event.id || `${event.time}-${event.label}-${index}`}
                    className="pb-program-event"
                    {...reveal}
                  >
                    <motion.img
                      className="pb-program-icon"
                      src={`/icons/portrait-blanc/${icon}.svg`}
                      alt=""
                      width="42"
                      height="42"
                      loading="lazy"
                      variants={iconReveal}
                    />
                    {event.time && (
                      clockTime
                        ? <motion.time className="pb-program-time" dateTime={event.time} variants={lift}>{event.time}</motion.time>
                        : <motion.span className="pb-program-time" variants={lift}>{event.time}</motion.span>
                    )}
                    <motion.div className="pb-program-description" variants={lift}>
                      <h3>{event.label}</h3>
                      {event.location && (
                        <a className="pb-program-map" href={locationLink} target="_blank" rel="noreferrer">
                          {event.location}
                        </a>
                      )}
                      {(event.note || event.description) && <p>{event.note || event.description}</p>}
                    </motion.div>
                  </motion.li>
                );
              })}
            </ol>
          </section>
        )}

        {location && (
          <motion.section className="pb-section pb-venue" aria-labelledby="pb-venue-title" {...reveal}>
            <motion.img className="pb-paper-ornament" src={paperOrnament} alt="" loading="lazy" variants={unfold} />
            <motion.h2 id="pb-venue-title" className="pb-script" variants={lift}>Lokacija</motion.h2>
            <motion.div className="pb-venue-copy" variants={lift}>
              <p className="pb-venue-name">{location}</p>
              {details.locationAddress && <p className="pb-venue-address">{details.locationAddress}</p>}
              {mapLink && details.showLocationButton !== false && (
                <a className="pb-link pb-venue-link" href={mapLink} target="_blank" rel="noreferrer">
                  <img src="/icons/portrait-blanc/pin.svg" alt="" width="18" height="18" />
                  {details.locationButtonText || "Otvori mapu"}
                </a>
              )}
            </motion.div>
          </motion.section>
        )}
      </div>

      <div className="pb-floral-band">
        <div
          className="pb-stationery pb-floral-wallpaper"
          data-custom-background={floralBackground ? "" : undefined}
          style={floralBackground
            ? { "--pb-floral-image": `url(${JSON.stringify(floralBackground)})` }
            : undefined}
          aria-hidden="true"
        />
        <div className="pb-paper pb-floral-content">
          {details.showDressCode && (
            <motion.section className="pb-section pb-dress" aria-labelledby="pb-dress-title" {...reveal}>
              <motion.img
                className="pb-section-icon"
                src="/icons/portrait-blanc/hanger.svg"
                alt=""
                width="42"
                height="42"
                loading="lazy"
                variants={iconReveal}
              />
              <motion.h2 id="pb-dress-title" className="pb-script" variants={lift}>
                {details.dressCodeTitle || "Dress code"}
              </motion.h2>
              {details.dressCodeNote && <motion.p variants={lift}>{details.dressCodeNote}</motion.p>}
              {palette.length > 0 && (
                <motion.ul className="pb-palette" role="list" aria-label="Predložene boje" variants={group}>
                  {palette.map((swatch, index) => {
                    const color = typeof swatch === "string" ? swatch : swatch.color;
                    const label = typeof swatch === "string" ? swatch : swatch.label || color;

                    return (
                      <motion.li key={`${color}-${index}`} title={label} variants={iconReveal}>
                        <span className="pb-palette-swatch" style={{ backgroundColor: color }} aria-hidden="true" />
                        <span className="pb-visually-hidden">{label}</span>
                      </motion.li>
                    );
                  })}
                </motion.ul>
              )}
              {(details.dressCodeWomen || details.dressCodeMen) && (
                <motion.dl className="pb-dress-notes" variants={lift}>
                  {details.dressCodeWomen && (
                    <div><dt>Za dame</dt><dd>{details.dressCodeWomen}</dd></div>
                  )}
                  {details.dressCodeMen && (
                    <div><dt>Za gospodu</dt><dd>{details.dressCodeMen}</dd></div>
                  )}
                </motion.dl>
              )}
            </motion.section>
          )}

          <PortraitBlancRSVP
            slug={slug}
            type={type}
            brideName={brideName}
            groomName={groomName}
            details={details}
            reveal={reveal.initial ? { ...reveal, variants: lift } : reveal}
          />
          {showCountdown && <PortraitBlancCountdown dateISO={details.dateISO} />}
          <PortraitBlancSaveDate
            brideName={brideName}
            groomName={groomName}
            details={details}
            venue={locationQuery}
            mapLink={mapLink}
          />
        </div>
      </div>

      <div className="pb-paper pb-closing-paper">
        <motion.footer className="pb-section pb-footer" {...reveal}>
          <motion.img className="pb-paper-ornament" src={paperOrnament} alt="" loading="lazy" variants={unfold} />
          <motion.p className="pb-footer-closing" variants={lift}>{options.closing || "Vidimo se!"}</motion.p>
          <motion.p className="pb-script pb-footer-names" variants={lift}>{signature}</motion.p>
        </motion.footer>
      </div>
    </MotionConfig>
  );
}
