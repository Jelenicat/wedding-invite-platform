import { useEffect, useId, useRef, useState } from "react";
import FleurDeSoieRSVP from "./FleurDeSoieRSVP";
import FleurDeSoieCountdown from "./FleurDeSoieCountdown";
import { FdsIcon, FdsInk, FdsReveal, fdsText, getFdsMonogram } from "./FleurDeSoieIntro";
import "../styles/newcard.css";

function SectionHeading({ title, id, note }) {
  return (
    <FdsReveal className="fds-section-heading">
      <h2 id={id} className="fds-section-title"><FdsInk>{title}</FdsInk></h2>
      {note && <p className="fds-body-copy"><FdsInk>{note}</FdsInk></p>}
    </FdsReveal>
  );
}

function MapButton({ href, label, name, prominent = false }) {
  if (!href) return null;
  return (
    <a
      className={prominent ? "fds-action fds-action-outline" : "fds-text-link"}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={name ? `${label} · ${name}` : undefined}
    >
      <FdsIcon name={prominent ? "pin" : "arrow"} />
      <FdsInk>{label}</FdsInk>
    </a>
  );
}

function getMapLink(place) {
  return place
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`
    : undefined;
}

function WeddingDate({ date, time, venue, details, t }) {
  const iso = details.dateISO;
  const isoParts = typeof iso === "string" && iso.match(/^(\d{4})-(\d{2})-(\d{2})(?:T|$)/);
  const hasDate = isoParts && Number.isFinite(Date.parse(iso));
  const dateLabel = date || (hasDate ? `${isoParts[3]}.${isoParts[2]}.${isoParts[1]}.` : "");
  const name = details.locationName || details.venue || venue;
  const address = details.locationAddress;
  const map = details.showLocationButton === false
    ? undefined
    : details.locationButtonLink || details.mapLink || getMapLink([name, address].filter(Boolean).join(", "));

  if (!dateLabel && !time && !name && !address && !map) return null;

  return (
    <section className="fds-occasion fds-floral-band" data-fds-chapter="occasion" aria-label={t("Datum i mesto", "Date and venue", "Datum und Ort")}>
      <div className="fds-occasion-inner fds-content">
        {(dateLabel || time) && (
          <FdsReveal className="fds-occasion-date">
            <p className="fds-eyebrow"><FdsInk>{t("Datum venčanja", "Wedding date", "Hochzeitsdatum")}</FdsInk></p>
            {hasDate && (
              <time className="fds-date-numerals" dateTime={iso}>
                <span className="fds-visually-hidden">{dateLabel}</span>
                <span aria-hidden="true">
                  <FdsInk>{isoParts[3]}</FdsInk><i><FdsInk>·</FdsInk></i>
                  <FdsInk>{isoParts[2]}</FdsInk><i><FdsInk>·</FdsInk></i>
                  <FdsInk>{isoParts[1].slice(-2)}</FdsInk>
                </span>
              </time>
            )}
            {dateLabel && <p className={hasDate ? "fds-date-wording" : "fds-date-wording fds-date-written"} aria-hidden={hasDate || undefined}><FdsInk>{dateLabel}</FdsInk></p>}
            {time && <p className="fds-occasion-time"><FdsInk>{time}</FdsInk></p>}
          </FdsReveal>
        )}
        {(name || address || map) && (
          <FdsReveal className="fds-occasion-venue" delay={0.1}>
            <p className="fds-eyebrow"><FdsInk>{t("Mesto proslave", "Reception venue", "Ort der Feier")}</FdsInk></p>
            {name && <h2><FdsInk>{name}</FdsInk></h2>}
            {address && <p className="fds-body-copy"><FdsInk>{address}</FdsInk></p>}
            <MapButton
              href={map}
              label={details.locationButtonText || t("Pogledaj lokaciju", "View location", "Standort anzeigen")}
              name={name}
              prominent
            />
          </FdsReveal>
        )}
      </div>
    </section>
  );
}

const MINIMAL_EVENT_ICONS = new Set([
  "gathering", "guests", "crkva", "groom", "civil", "ceremony", "dinner",
  "restaurant", "party", "rings", "angel", "dresscode", "vecera",
]);

function DetailIcon({ name, src, className = "" }) {
  return (
    <span className={`fds-detail-icon fds-ink ${className}`} aria-hidden="true">
      <FdsIcon name={name} src={src} className="fds-ink-base" />
      <span className="fds-ink-white"><FdsIcon name={name} src={src} /></span>
    </span>
  );
}

function Schedule({ title, note, events, id }) {
  if (!events.length) return null;
  return (
    <section className="fds-schedule fds-section fds-paper" data-fds-chapter="schedule" aria-labelledby={id}>
      <div className="fds-content">
        <SectionHeading title={title} id={id} note={note} />
        <ol className="fds-schedule-list" role="list">
          {events.map((event, index) => {
            const href = event.mapLink || getMapLink(event.location);
            const icon = event.icon || "guests";
            const iconSrc = event.iconSrc || (MINIMAL_EVENT_ICONS.has(icon) ? `/icons/${icon}.svg` : undefined);
            return (
              <FdsReveal
                as="li"
                className="fds-event"
                delay={(index % 3) * 0.05}
                key={event.id || `${event.time}-${event.label}-${index}`}
              >
                <DetailIcon name={icon} src={iconSrc} className="fds-event-icon" />
                {event.time && <span className="fds-event-time"><FdsInk>{event.time}</FdsInk></span>}
                {event.label && <h3 className="fds-event-title"><FdsInk>{event.label}</FdsInk></h3>}
                {event.location && (
                  <a className="fds-event-place" href={href} target="_blank" rel="noopener noreferrer">
                    <FdsInk>{event.location}</FdsInk><FdsIcon name="arrow" />
                  </a>
                )}
                {event.note && <p className="fds-event-note"><FdsInk>{event.note}</FdsInk></p>}
              </FdsReveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function Locations({ locations, id, t }) {
  if (!locations.length) return null;
  return (
    <section className="fds-locations fds-section" data-fds-chapter="locations" aria-labelledby={id}>
      <div className="fds-content">
        <SectionHeading title={t("Lokacije venčanja", "Wedding locations", "Unsere Hochzeitsorte")} id={id} />
        <div className="fds-location-grid">
          {locations.map(([key, venue]) => (
            <FdsReveal as="article" className="fds-location" key={key}>
              {venue.image && <img src={venue.image} alt={venue.imageAlt || ""} loading="lazy" decoding="async" />}
              <DetailIcon name={key === "church" ? "church" : "pin"} src={key === "church" ? "/icons/crkva.svg" : undefined} />
              {venue.label && <p className="fds-eyebrow"><FdsInk>{venue.label}</FdsInk></p>}
              <h3><FdsInk>{venue.name}</FdsInk></h3>
              {venue.address && <p className="fds-location-address"><FdsInk>{venue.address}</FdsInk></p>}
              <MapButton
                href={venue.showLocationButton === false ? undefined : venue.mapLink || getMapLink([venue.name, venue.address].filter(Boolean).join(", "))}
                label={t("Pogledaj lokaciju", "View location", "Standort anzeigen")}
                name={venue.name}
              />
            </FdsReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SilkSwatches({ colors = [], label }) {
  if (!colors.length) return null;
  return (
    <ul className="fds-swatch-list" aria-label={label}>
      {colors.map((item, index) => {
        const color = typeof item === "string" ? item : item.color;
        if (!color) return null;
        const name = typeof item === "string" ? color : item.label || color;
        return (
          <FdsReveal
            as="li"
            className="fds-swatch-item"
            key={`${color}-${index}`}
            delay={(index % 5) * 0.055}
          >
            <span className="fds-swatch" style={{ "--fds-swatch-color": color }} aria-hidden="true" />
            <span className="fds-swatch-label"><FdsInk>{name}</FdsInk></span>
          </FdsReveal>
        );
      })}
    </ul>
  );
}

function DressCode({ details, id, t }) {
  const {
    dressCodeTitle, dressCodeNote, dressCodePalette, dressCodeWomen, dressCodeMen,
    dressCodeWomenPalette, dressCodeMenPalette,
  } = details;
  const hasGroups = Boolean(dressCodeWomen || dressCodeMen || dressCodeWomenPalette?.length || dressCodeMenPalette?.length);
  if (!details.showDressCode || !(dressCodeTitle || dressCodeNote || dressCodePalette?.length || hasGroups)) return null;

  return (
    <section className="fds-dress fds-section" data-fds-chapter="dress" aria-labelledby={id}>
      <div className="fds-content">
        <SectionHeading id={id} title={dressCodeTitle || t("Dres kod", "Dress code", "Dresscode")} note={dressCodeNote} />
        <SilkSwatches colors={dressCodePalette} label={t("Paleta za goste", "Guest dress palette", "Farben für Gäste")} />
        {hasGroups && (
          <div className="fds-dress-notes">
            {[
              [t("Za dame", "For women", "Für Damen"), dressCodeWomen, dressCodeWomenPalette],
              [t("Za muškarce", "For men", "Für Herren"), dressCodeMen, dressCodeMenPalette],
            ].map(([label, copy, colors]) => (copy || colors?.length) && (
              <FdsReveal as="article" className="fds-dress-note" key={label}>
                <h3><FdsInk>{label}</FdsInk></h3>
                {copy && <p><FdsInk>{copy}</FdsInk></p>}
                <SilkSwatches colors={colors} label={label} />
              </FdsReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Gallery({ photos, id, title, t }) {
  const [active, setActive] = useState(0);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  if (!photos.length) return null;
  const index = active % photos.length;
  const photo = photos[index];
  const labelFor = (i) => t(`Fotografija ${i + 1}`, `Photo ${i + 1}`, `Foto ${i + 1}`);

  function move(direction) {
    setActive((current) => (current + direction + photos.length) % photos.length);
  }

  function open(event, selected) {
    triggerRef.current = event.currentTarget;
    setActive(selected);
    dialogRef.current?.showModal();
  }

  return (
    <section className="fds-gallery fds-section fds-paper" data-fds-chapter="gallery" aria-labelledby={id}>
      <div className="fds-content">
        <SectionHeading id={id} title={title} />
        <div className={photos.length === 1 ? "fds-gallery-grid fds-gallery-single" : "fds-gallery-grid"}>
          {photos.map((item, i) => (
            <FdsReveal className="fds-gallery-print" delay={(i % 3) * 0.08} key={`${item.src}-${i}`}>
              <button type="button" onClick={(event) => open(event, i)} aria-label={item.alt || labelFor(i)}>
                <img src={item.src} alt={item.alt || labelFor(i)} loading="lazy" decoding="async" />
              </button>
            </FdsReveal>
          ))}
        </div>
      </div>
      <dialog
        className="fds-gallery-dialog"
        ref={dialogRef}
        aria-label={title}
        onClose={() => triggerRef.current?.focus({ preventScroll: true })}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <div className="fds-gallery-view">
          <button type="button" autoFocus className="fds-gallery-close" aria-label={t("Zatvori galeriju", "Close gallery", "Galerie schließen")} onClick={() => dialogRef.current?.close()}>×</button>
          <img src={photo.src} alt={photo.alt || labelFor(index)} loading="lazy" />
          {photos.length > 1 && (
            <div className="fds-gallery-nav">
              <button type="button" aria-label={t("Prethodna fotografija", "Previous photo", "Vorheriges Foto")} onClick={() => move(-1)}><FdsIcon name="arrow" /></button>
              <p aria-live="polite">{index + 1} / {photos.length}</p>
              <button type="button" aria-label={t("Sledeća fotografija", "Next photo", "Nächstes Foto")} onClick={() => move(1)}><FdsIcon name="arrow" /></button>
            </div>
          )}
        </div>
      </dialog>
    </section>
  );
}

function GuestInformation({ details, settings, id, t }) {
  const travel = details.foreignGuests?.enabled ? details.foreignGuests : null;
  const info = [
    ...(settings.guestInfo || []),
    ...(travel?.arrival ? [{ ...travel.arrival, icon: "travel" }] : []),
    ...(travel?.accommodation ? [{ ...travel.accommodation, icon: "pin" }] : []),
  ].filter((item) => item.title || item.text || item.link || item.mapLink || item.buttonLink || item.hotels?.length);
  const contacts = settings.contacts || (details.plannerContact ? [details.plannerContact] : []);
  const showContacts = settings.showContacts !== false && contacts.some((contact) => contact.name || contact.email || contact.phone);
  if (!info.length && !showContacts && !details.note) return null;

  return (
    <section className="fds-info fds-section fds-paper" data-fds-chapter="info" aria-labelledby={id}>
      <div className="fds-content">
        <SectionHeading id={id} title={settings.infoTitle || travel?.title || t("Za naše goste", "For our guests", "Für unsere Gäste")} note={travel?.intro} />
        {info.length > 0 && (
          <div className="fds-info-list">
            {info.map((item, i) => {
              const href = item.link || item.mapLink || item.buttonLink;
              return (
                <FdsReveal as="article" className="fds-info-item" key={item.id || `${item.title}-${i}`}>
                  <DetailIcon name={item.icon} src={item.iconSrc} />
                  {(item.title || item.eyebrow) && <h3><FdsInk>{item.title || item.eyebrow}</FdsInk></h3>}
                  {item.text && <p><FdsInk>{item.text}</FdsInk></p>}
                  {href && <MapButton href={href} label={item.linkLabel || item.buttonText || t("Pogledaj lokaciju", "View location", "Standort anzeigen")} name={item.title} />}
                  {item.hotels?.map((hotel, index) => (
                    <p className="fds-hotel" key={`${hotel.name}-${index}`}>
                      {hotel.mapLink
                        ? <a href={hotel.mapLink} target="_blank" rel="noopener noreferrer"><FdsInk>{hotel.name}</FdsInk></a>
                        : <FdsInk>{hotel.name}</FdsInk>}
                      {hotel.note && <span className="fds-hotel-note"><FdsInk>{hotel.note}</FdsInk></span>}
                    </p>
                  ))}
                  {item.footer && <p><FdsInk>{item.footer}</FdsInk></p>}
                </FdsReveal>
              );
            })}
          </div>
        )}
        {showContacts && (
          <FdsReveal className="fds-contacts">
            <h3><FdsInk>{settings.contactsTitle || t("Za pitanja", "Questions", "Fragen")}</FdsInk></h3>
            {settings.contactText && <p><FdsInk>{settings.contactText}</FdsInk></p>}
            <ul role="list">
              {contacts.filter((contact) => contact.name || contact.email || contact.phone).map((contact, i) => (
                <li key={`${contact.name}-${i}`}>
                  {contact.name && <span className="fds-contact-name"><FdsInk>{contact.name}</FdsInk></span>}
                  {contact.role && <span className="fds-contact-role"><FdsInk>{contact.role}</FdsInk></span>}
                  {contact.phone && <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}><FdsInk>{contact.phone}</FdsInk></a>}
                  {contact.email && <a href={`mailto:${contact.email}`}><FdsInk>{contact.email}</FdsInk></a>}
                </li>
              ))}
            </ul>
          </FdsReveal>
        )}
        {details.note && <FdsReveal className="fds-info-note"><p><FdsInk>{details.note}</FdsInk></p></FdsReveal>}
      </div>
    </section>
  );
}

export default function FleurDeSoieInvitationCard({
  brideName,
  groomName,
  weddingDate,
  weddingTime,
  venue,
  details = {},
  slug,
  type,
  script = "latin",
  language = "sr",
  headingRef,
  rsvpDeadline,
}) {
  const id = useId();
  const [hasScrolled, setHasScrolled] = useState(false);
  const settings = details.fleurDeSoie || {};
  const t = (sr, en, de) => fdsText(language, script, sr, en, de);
  const date = details.date || weddingDate;
  const time = weddingTime || details.dateISO?.match(/T(\d{2}:\d{2})/)?.[1];
  const names = [brideName, groomName].filter(Boolean);
  const monogram = getFdsMonogram(brideName, groomName, settings.monogram);
  const events = (details.events || []).filter((item) => item && (item.label || item.time));
  const locations = Object.entries(details.weddingVenues || {}).filter(([, location]) => location?.name);
  const photos = (settings.gallery || details.sliderImages || [])
    .map((photo) => typeof photo === "string" ? { src: photo } : photo)
    .filter((photo) => photo?.src);
  const hasWelcome = Boolean(details.welcomeText || settings.welcomeTitle);
  const firstSection = hasWelcome ? "welcome" : "date";
  const nextSectionId = `${id}-${firstSection}`;
  const canJump = hasWelcome || Boolean(date || time || venue || details.venue || details.locationName || details.mapLink || details.locationAddress);

  useEffect(() => {
    if (!canJump || hasScrolled) return;

    function hideAfterScroll() {
      if (window.scrollY > 0) setHasScrolled(true);
    }

    hideAfterScroll();
    window.addEventListener("scroll", hideAfterScroll, { passive: true });
    return () => window.removeEventListener("scroll", hideAfterScroll);
  }, [canJump, hasScrolled]);

  function jump(event) {
    const next = document.getElementById(nextSectionId);
    if (!next) return;
    event.preventDefault();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    next.focus({ preventScroll: true });
    next.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });
  }

  return (
    <article className="fds-invitation">
      <section className="fds-hero" data-fds-chapter="cover" aria-labelledby={`${id}-title`}>
        <div className="fds-hero-copy">
          <p className="fds-hero-kicker fds-eyebrow"><FdsInk>{settings.heroLabel || t("Pozivnica za venčanje", "Wedding invitation", "Hochzeitseinladung")}</FdsInk></p>
          <h1 className="fds-hero-names" tabIndex={-1} id={`${id}-title`} ref={headingRef}>
            {names[0] && <span className="fds-hero-name fds-hero-name-first" data-long={names[0].length > 13}><FdsInk>{names[0]}</FdsInk></span>}
            {names.length === 2 && (
              <>
                <span className="fds-hero-amp"><FdsInk>&amp;</FdsInk></span>
                <span className="fds-hero-name fds-hero-name-second" data-long={names[1].length > 13}><FdsInk>{names[1]}</FdsInk></span>
              </>
            )}
          </h1>
          {date && <p className="fds-hero-date"><time dateTime={details.dateISO}><FdsInk>{date}</FdsInk></time></p>}
        </div>
        {canJump && !hasScrolled && (
          <a className="fds-scroll-indicator" href={`#${nextSectionId}`} onClick={jump} aria-label={t("Pređi na detalje", "Go to details", "Zu den Details")}>
            <FdsIcon name="arrow" />
          </a>
        )}
      </section>

      {hasWelcome && (
        <section className="fds-welcome fds-section fds-paper" data-fds-chapter="welcome" id={`${id}-welcome`} tabIndex={-1}>
          <FdsReveal className="fds-content fds-welcome-copy">
            <h2 className="fds-section-title"><FdsInk>{settings.welcomeTitle || t("Dragi naši", "Dearest family and friends", "Liebe Familie, liebe Freunde")}</FdsInk></h2>
            {details.welcomeText && <p className="fds-body-copy"><FdsInk>{details.welcomeText}</FdsInk></p>}
          </FdsReveal>
        </section>
      )}
      <div id={`${id}-date`} tabIndex={-1}><WeddingDate date={date} time={time} venue={venue} details={details} t={t} /></div>

      {settings.showSchedule !== false && <Schedule title={settings.scheduleTitle || t("Svadbeni raspored", "Wedding schedule", "Tagesablauf")} note={settings.scheduleNote} events={events} id={`${id}-schedule`} />}
      {settings.showLocations !== false && <Locations locations={locations} id={`${id}-locations`} t={t} />}
      <DressCode details={details} id={`${id}-dress`} t={t} />
      {settings.showGallery !== false && <Gallery photos={photos} id={`${id}-gallery`} title={settings.galleryTitle || t("U kadru", "In photographs", "In Bildern")} t={t} />}
      {settings.showGuestInfo !== false && <GuestInformation details={details} settings={settings} id={`${id}-info`} t={t} />}
      {settings.showRSVP !== false && <FleurDeSoieRSVP slug={slug} eventType={type} details={details} deadline={rsvpDeadline} language={language} script={script} />}
      <FleurDeSoieCountdown targetDate={details.dateISO} {...{ brideName, groomName, venue, details, script, language }} />

      <footer className="fds-footer fds-paper" data-fds-chapter="closing">
        <FdsReveal className="fds-content fds-signature">
          {settings.closingText && <p><FdsInk>{settings.closingText}</FdsInk></p>}
          {monogram && <span className="fds-footer-monogram" aria-hidden="true"><FdsInk>{monogram}</FdsInk></span>}
          {names.length > 0 && <span className="fds-visually-hidden">{names.join(" & ")}</span>}
        </FdsReveal>
      </footer>
    </article>
  );
}
