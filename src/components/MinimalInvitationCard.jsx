import { motion } from "framer-motion";
import { useLayoutEffect } from "react";
import MinimalRSVP from "./MinimalRSVP";
import MinimalCountdown from "./MinimalCountdown";
import "../styles/card.css";
import "../styles/rsvp.css";
import andjelaAndrijaStyles from "../styles/andjela-andrija-5.css?url";

// AA5 only: small, one-time reveals as each element enters the visible screen.
// No scroll listener, layout measurement on scroll, or animation on other slugs.
const AA5_REVEAL_GROUPS = [
  [".minimal-slug-andjela-andrija-5", [
    [".minimal-invitation-kicker", "fade", 0],
    [".minimal-invitation-monogram", "fade", 65],
    [".minimal-invitation-names > span:first-child", "left", 120],
    [".minimal-invitation-names > .minimal-invitation-amp", "soft", 180],
    [".minimal-invitation-names > span:last-child", "right", 120],
    [".minimal-invitation-text", "rise", 45],
    [".minimal-invitation-date-label", "fade", 0],
    [".minimal-invitation-date", "rise", 80],
    [".aa5-program-original .minimal-section-title, .aa5-heading, .minimal-dresscode-editorial .minimal-section-title", "rise", 0],
    [".aa5-program-original .minimal-timeline-icon", "soft", 0],
    [".aa5-program-original .minimal-timeline-line", "line-vertical", 60],
    [".aa5-program-original .minimal-timeline-time", "fade", 40],
    [".aa5-program-original .minimal-timeline-title", "right", 85],
    [".aa5-program-date", "fade", 0],
    [".aa5-venue-art", "art", 0],
    [".aa5-venue-label", "fade", 0],
    [".aa5-venue-copy h4", "rise", 65],
    [".aa5-venue-copy .aa5-address", "fade", 90],
    [".aa5-map-link", "rise", 80],
    [".minimal-dresscode-note-editorial", "fade", 0],
    [".minimal-dresscode-role-title", "rise", 0],
    [".minimal-dresscode-role-text", "rise", 65],
    [".aa5-bridesmaids-eyebrow", "fade", 0],
    [".aa5-bridesmaids-title", "rise", 65],
    [".aa5-bridesmaids-divider", "line", 90],
    [".aa5-bridesmaids-intro", "rise", 0],
    [".aa5-bridesmaids-number", "soft", 0],
    [".aa5-bridesmaids-item-copy h4", "right", 40],
    [".aa5-bridesmaids-item-copy p", "rise", 80],
    [".aa5-bridesmaids-closing-text", "rise", 0],
    [".aa5-bridesmaids-closing-heart", "soft", 120],
    [".minimal-invitation-note", "fade", 0],
  ]],
  [".minimal-rsvp-slug-andjela-andrija-5", [
    [".minimal-rsvp-title", "rise", 0],
    [".minimal-rsvp-subtitle", "rise", 70],
    [".minimal-rsvp-divider", "line", 90],
    [".aa5-form-body > .aa5-choices:first-child > legend", "rise", 0],
  ]],
  [".aa5-travel-with-contact", [
    [".aa-travel-eyebrow, .aa-travel-card-eyebrow", "fade", 0],
    [".aa-travel-title, .aa-travel-card-title", "rise", 60],
    [".aa-travel-divider", "line", 90],
    [".aa-travel-intro, .aa-travel-card-text", "rise", 0],
    [".aa-travel-icon", "soft", 0],
    [".aa-travel-link", "rise", 80],
    [".aa-travel-hotel-copy", "right", 0],
    [".aa-travel-hotel-arrow", "fade", 90],
    [".aa5-hotel-discount-line", "line-vertical", 0],
    [".aa5-hotel-discount-icon", "fade", 100],
    [".aa5-hotel-discount-title", "rise", 140],
    [".aa5-hotel-discount-text", "rise", 220],
    [".aa-travel-footer", "fade", 0],
  ]],
  [".aa5-contact-section", [
    [".aa5-contact-eyebrow", "fade", 0],
    [".aa5-contact-heading h3", "rise", 50],
    [".aa5-contact-hint", "rise", 80],
    [".aa5-contact-person-copy", "right", 0],
    [".aa5-contact-phone", "fade", 80],
  ]],
  [".aa5-finale", [
    [".minimal-countdown-kicker", "fade", 0],
    [".minimal-countdown-divider", "line", 80],
    [".minimal-countdown-note", "rise", 0],
    [".minimal-countdown-calendar-btn", "rise", 0],
    [".minimal-countdown-calendar-hint", "fade", 75],
    [".aa5-childhood-ending-small", "fade", 0],
    [".aa5-childhood-ending-image", "photo", 0],
    [".aa5-childhood-ending-text", "rise", 80],
  ]],
];

function useAA5ScrollReveals(enabled, language) {
  useLayoutEffect(() => {
    if (!enabled || !window.IntersectionObserver) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;
    const targets = new Set();
    let observer;
    const clear = (node) => {
      node.removeAttribute("data-aa5-reveal");
      node.removeAttribute("data-aa5-reveal-state");
      node.style.removeProperty("--aa5-reveal-delay");
    };
    const show = (node, immediately = false) => {
      observer?.unobserve(node);
      if (immediately) clear(node);
      else if (node.dataset.aa5RevealState === "pending") {
        node.dataset.aa5RevealState = "shown";
      }
    };
    const onFocus = (event) => {
      let node = event.target;
      while (node instanceof Element) {
        if (targets.has(node)) show(node, true);
        node = node.parentElement;
      }
    };
    const onAnimationEnd = (event) => {
      if (targets.has(event.target) && event.animationName.startsWith("aa5-scroll-")) {
        clear(event.target);
      }
    };
    const onPreference = (event) => {
      if (event.matches) {
        observer?.disconnect();
        targets.forEach(clear);
      }
    };
    try {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) show(entry.target);
        });
      }, { root: null, rootMargin: "0px 0px 12px 0px", threshold: 0 });
      AA5_REVEAL_GROUPS.forEach(([rootSelector, group]) => {
        document.querySelectorAll(rootSelector).forEach((root) => {
          group.forEach(([selector, effect, delay]) => {
            root.querySelectorAll(selector).forEach((node) => {
              if (targets.has(node)) return;
              targets.add(node);
              node.dataset.aa5Reveal = effect;
              node.dataset.aa5RevealState = "pending";
              node.style.setProperty("--aa5-reveal-delay", `${delay}ms`);
              observer.observe(node);
            });
          });
        });
      });
    } catch {
      observer?.disconnect();
      targets.forEach(clear);
      return;
    }
    document.addEventListener("focusin", onFocus);
    document.addEventListener("animationend", onAnimationEnd);
    preference.addEventListener?.("change", onPreference);
    return () => {
      observer.disconnect();
      targets.forEach(clear);
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("animationend", onAnimationEnd);
      preference.removeEventListener?.("change", onPreference);
    };
  }, [enabled, language]);
}

function MinimalInvitationCard({ brideName, groomName, details = {}, backgroundImage, slug, type, script = "latin", language = "sr", }) {
    const isAndjelaAndrija5 = slug === "andjela-andrija-5";
    useAA5ScrollReveals(isAndjelaAndrija5, language);
    const safeBrideName = brideName || "Bride";
    const safeGroomName = groomName || "Groom";
    const finalBg = backgroundImage || "/images/minimal-bg.jpg";
    const shouldUseNamesSvg = slug === "jovana-dusan-1";
    const isAndrijanaMarko = slug === "andrijana-marko" || slug === "andrijana-marko-1";
    const isJovanaAleksandarSlug = slug === "jovana-aleksandar";
    const splitPersonName = (fullName = "") => {
        const parts = fullName.trim().split(/\s+/);
        return {
            firstName: parts[0] || "",
            lastName: parts.slice(1).join(" "),
        };
    };
    const brideCardName = splitPersonName(safeBrideName);
    const groomCardName = splitPersonName(safeGroomName);
    const t = language === "de"
        ? {
            invitation: "Einladung",
            date: "Datum",
            plan: "Tagesablauf",
            dressCode: "Dresscode",
            women: "Damen:",
            men: "Herren:",
            location: "Standort anzeigen",
        }
        : language === "en"
            ? {
                invitation: "Invitation",
                date: "Date",
                plan: "Wedding timeline",
                dressCode: "Dress code",
                women: "Ladies:",
                men: "Gentlemen:",
                location: "View location",
            }
            : script === "cyrillic"
                ? {
                    invitation: "Позивница",
                    date: "Датум",
                    plan: "План венчања",
                    dressCode: "Дрес код",
                    women: "Даме:",
                    men: "Мушкарци:",
                    location: "Погледај локацију",
                }
                : {
                    invitation: "Pozivnica",
                    date: "Datum",
                    plan: "Plan venčanja",
                    dressCode: "Dress code",
                    women: "Dame:",
                    men: "Muškarci:",
                    location: "Pogledaj lokaciju",
                };
    const iconMap = {
        gathering: "/icons/gathering.svg",
        guests: "/icons/guests.svg",
        church: "/icons/church.svg",
        groom: "/icons/groom.svg",
        civil: "/icons/civil.svg",
        ceremony: "/icons/ceremony.svg",
        dinner: "/icons/dinner.svg",
        restaurant: "/icons/restaurant.svg",
        party: "/icons/party.svg",
        rings: "/icons/rings.svg",
        angel: "/icons/angel.svg",
        dresscode: "/icons/dresscode.svg",
        cake: "/icons/cake.svg",
        vecera: "/icons/vecera.svg",
    };
    const timelineItems = details.events?.filter((item) => item.label || item.time) || [];
    const shouldShowDressCode = details.showDressCode &&
        (details.dressCodeTitle ||
            details.dressCodeNote ||
            details.dressCodeWomen ||
            details.dressCodeMen ||
            details.dressCodePalette?.length > 0);
    return (<>

      {isAndjelaAndrija5 && (
        <link rel="stylesheet" href={andjelaAndrijaStyles} precedence="andjela-andrija-5" />
      )}

      <motion.section className={`minimal-invitation-card minimal-slug-${slug || ""}`} initial={isAndjelaAndrija5 ? false : { opacity: 0, y: 24 }} animate={isAndjelaAndrija5 ? undefined : { opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>

        <div className="minimal-invitation-bg" style={{ backgroundImage: `url(${finalBg})` }}/>

        <div className="minimal-invitation-overlay"/>

        <div className="minimal-invitation-paper">

          <div className="minimal-invitation-frame"/>

          <p className="minimal-invitation-kicker">

            {t.invitation}

          </p>

          <div className="minimal-invitation-monogram">

            <span>{safeBrideName[0]}</span>

            <span className="minimal-invitation-monogram-and">

              &

            </span>

            <span>{safeGroomName[0]}</span>

          </div>

          {slug === "gordana-milos" && (<p className="minimal-gordana-milos-vow">

              Везани љубављу, заједно пред Богом

            </p>)}

          {shouldUseNamesSvg ? (<div className="minimal-names-svg-wrap" aria-label={`${safeBrideName} & ${safeGroomName}`}>

              <span className="minimal-names-svg-mask"/>

            </div>) : (<h1 className={`minimal-invitation-names ${script === "cyrillic"
                ? "minimal-invitation-names-cyrillic"
                : ""} ${isJovanaAleksandarSlug
                ? "minimal-invitation-names-full"
                : ""} ${slug === "teodora-petar"
                ? "teodora-petar-card-names"
                : ""}`}>

              {isJovanaAleksandarSlug ? (<>

                  <span className="minimal-person-name">

                    <span className="minimal-person-first">

                      {brideCardName.firstName}

                    </span>

                    {brideCardName.lastName && (<span className="minimal-person-last">

                        {brideCardName.lastName}

                      </span>)}

                  </span>

                  <span className="minimal-invitation-amp minimal-invitation-amp-full">

                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">

                      <path d="M12 20

                        c-6-4.5-9-7.5-9-11

                        c0-2.5 2-4.5 4.5-4.5

                        c1.5 0 3 .8 4.5 2.3

                        c1.5-1.5 3-2.3 4.5-2.3

                        C19 4.5 21 6.5 21 9

                        c0 3.5-3 6.5-9 11z"/>

                    </svg>

                  </span>

                  <span className="minimal-person-name minimal-person-name-groom">

                    <span className="minimal-person-first">

                      {groomCardName.firstName}

                    </span>

                    {groomCardName.lastName && (<span className="minimal-person-last">

                        {groomCardName.lastName}

                      </span>)}

                  </span>

                </>) : (<>

                  <span>{safeBrideName}</span>

                  <span className="minimal-invitation-amp">

                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">

                      <path d="M12 20

                        c-6-4.5-9-7.5-9-11

                        c0-2.5 2-4.5 4.5-4.5

                        c1.5 0 3 .8 4.5 2.3

                        c1.5-1.5 3-2.3 4.5-2.3

                        C19 4.5 21 6.5 21 9

                        c0 3.5-3 6.5-9 11z"/>

                    </svg>

                  </span>

                  <span>{safeGroomName}</span>

                </>)}

            </h1>)}

          {details.welcomeText && (<p className="minimal-invitation-text">

              {details.welcomeText}

            </p>)}

          {details.date && (<div className="minimal-invitation-date-block">

              <span className="minimal-invitation-date-label">

                {t.date}

              </span>

              <p className="minimal-invitation-date">

                {slug === "jovana-stefan"
                ? details.date
                    .replace(/^(\d{1,2})(\s)/, "$1.$2")
                    .replace(/(\d{4})$/, "$1.")
                : details.date}

              </p>

            </div>)}

          {isAndjelaAndrija5 && <AndjelaAndrijaWeddingDay details={details} language={language} iconMap={iconMap} />}

          {!isAndjelaAndrija5 && timelineItems.length > 0 && (<div className="minimal-program-card minimal-program-editorial">

              <h3 className="minimal-section-title minimal-script-title">

                {t.plan}

              </h3>

              <div className="minimal-timeline">

                {timelineItems.map((event, index) => (<motion.div key={`${event.label}-${index}`} className="minimal-timeline-row" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{
                    once: true,
                    amount: 0.2,
                }} transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                }}>

                    <div className="minimal-timeline-left">

                      <div className="minimal-timeline-icon">

                        <img src={iconMap[event.icon] ||
                    "/icons/guests.svg"} alt={event.label}/>

                      </div>

                      {index !== timelineItems.length - 1 && (<span className="minimal-timeline-line"/>)}

                    </div>

                    <div className="minimal-timeline-right">

                      <p className="minimal-timeline-time">

                        {event.time}

                        {!isAndrijanaMarko &&
                    event.location && (<>

                              <span className="minimal-timeline-separator">

                                {" "}

                                |{" "}

                              </span>

                              <a href={event.mapLink ||
                        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.location)}`} target="_blank" rel="noopener noreferrer" className="minimal-timeline-location-inline minimal-timeline-location-link">

                                {event.location}

                              </a>

                            </>)}

                      </p>

                      <h4 className="minimal-timeline-title">

                        {event.label}

                      </h4>

                      {isAndrijanaMarko &&
                    event.location && (<a href={event.mapLink ||
                        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.location)}`} target="_blank" rel="noopener noreferrer" className="minimal-timeline-location-below">

                            {event.location}

                          </a>)}

                    </div>

                  </motion.div>))}

              </div>

            </div>)}

          {shouldShowDressCode && (<div className="minimal-extra-card minimal-dresscode-editorial">

              <h3 className="minimal-section-title minimal-script-title">

                {details.dressCodeTitle || t.dressCode}

              </h3>

              {details.dressCodeNote && (<p className="minimal-section-note minimal-dresscode-note-editorial">

                  {details.dressCodeNote}

                </p>)}

              {details.dressCodeWomen && (<div className="minimal-dresscode-role">

                  <p className="minimal-dresscode-role-title">

                    {t.women}

                  </p>

                  <p className="minimal-dresscode-role-text">

                    {details.dressCodeWomen}

                  </p>

                </div>)}

              {details.dressCodePalette?.length > 0 && (<div className="minimal-palette-box">

                  <div className="minimal-palette minimal-palette-editorial">

                    {details.dressCodePalette.map((color, index) => (<span key={`${color}-${index}`} className="minimal-palette-dot minimal-palette-dot-editorial" style={{
                        backgroundColor: color,
                    }} aria-label={`dress code color ${index + 1}`}/>))}

                  </div>

                </div>)}

              {details.dressCodeMen && (<div className="minimal-dresscode-role minimal-dresscode-role-men">

                  <p className="minimal-dresscode-role-title">

                    {t.men}

                  </p>

                  <p className="minimal-dresscode-role-text">

                    {details.dressCodeMen}

                  </p>

                </div>)}

            </div>)}

          {slug === "andjela-andrija-5" && (
            <section className="aa5-bridesmaids-card">
              <p className="aa5-bridesmaids-eyebrow">
                {language === "de"
                  ? "FÜR UNSERE BRAUTJUNGFERN"
                  : "ZA NAŠE DEVERUŠE"}
              </p>

              <h3 className="aa5-bridesmaids-title">
                {language === "de"
                  ? "An der Seite der Braut – von den ersten Momenten an"
                  : "Uz mladu, od prvih trenutaka"}
              </h3>

              <div className="aa5-bridesmaids-divider" />

              <p className="aa5-bridesmaids-intro">
                {language === "de"
                  ? "Ihr Lieben, wir wünschen uns, dass ihr einen besonderen Teil dieses Tages an der Seite der Braut verbringt – von den Vorbereitungen, den ersten Lächeln und Fotos bis zur Zeremonie."
                  : "Drage naše, želimo da jedan poseban deo ovog dana provedete uz mladu — od priprema, prvih osmeha i fotografija, pa sve do ceremonije."}
              </p>

              <div className="aa5-bridesmaids-list">
                <div className="aa5-bridesmaids-item">
                  <span className="aa5-bridesmaids-number">01</span>

                  <div className="aa5-bridesmaids-item-copy">
                    <h4>
                      {language === "de"
                        ? "An der Seite der Braut"
                        : "Uz mladu"}
                    </h4>

                    <p>
                      {language === "de"
                        ? "An diesem Morgen ist euer Platz bei der Braut – für gemeinsame Vorbereitungen, Aufregung, Lachen und all die kleinen Momente, die wir für immer in Erinnerung behalten werden."
                        : "Vaše mesto tog jutra je uz mladu — da zajedno podelite pripreme, tremu, smeh i one male trenutke koje ćemo zauvek pamtiti."}
                    </p>
                  </div>
                </div>

                <div className="aa5-bridesmaids-item">
                  <span className="aa5-bridesmaids-number">02</span>

                  <div className="aa5-bridesmaids-item-copy">
                    <h4>
                      {language === "de"
                        ? "Ein gemeinsamer Look"
                        : "Jedan zajednički izgled"}
                    </h4>

                    <p>
                      {language === "de"
                        ? "Für die Vorbereitungen und die Zeremonie möchten wir, dass ihr alle dasselbe Kleid tragt, damit ein harmonisches und besonderes Gesamtbild entsteht."
                        : "Za pripreme i ceremoniju želimo da sve budete u istim haljinama, kako bismo zajedno stvorile skladnu i posebnu uspomenu."}
                    </p>
                  </div>
                </div>

                <div className="aa5-bridesmaids-item">
                  <span className="aa5-bridesmaids-number">03</span>

                  <div className="aa5-bridesmaids-item-copy">
                    <h4>
                      {language === "de"
                        ? "Im Restaurant"
                        : "U restoranu"}
                    </h4>

                    <p>
                      {language === "de"
                        ? "Sobald wir im Restaurant angekommen sind, könnt ihr euch gerne umziehen und den Abend in einem Outfit eurer Wahl weiterfeiern – wichtig ist, dass ihr euch wohlfühlt."
                        : "Po dolasku u restoran, slobodno se presvucite i nastavite slavlje u odeći po svom izboru — najvažnije nam je da se osećate lepo i opušteno."}
                    </p>
                  </div>
                </div>
              </div>

              <p className="aa5-bridesmaids-closing">
                <span className="aa5-bridesmaids-closing-text">
                  {language === "de"
                    ? "Danke, dass ihr an unserer Seite seid und diesen Tag noch besonderer macht."
                    : "Hvala vam što ćete biti uz nas i što ćete ovaj dan učiniti još posebnijim."}
                </span>
                <svg className="aa5-bridesmaids-closing-heart" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 20S3 14.2 3 8.8C3 3.8 9.1 2.3 12 7c2.9-4.7 9-3.2 9 1.8C21 14.2 12 20 12 20Z" />
                </svg>
              </p>
            </section>
          )}

          {!isAndjelaAndrija5 && details.mapLink && (<div className="minimal-location-section">

              <a href={details.mapLink} target="_blank" rel="noreferrer" className="minimal-map-link">

                {t.location}

              </a>

            </div>)}

          {details.note && (<p className="minimal-invitation-note">

              {details.note}

            </p>)}

        </div>

      </motion.section>

      <MinimalRSVP slug={slug} eventType={type} brideName={safeBrideName} groomName={safeGroomName} details={details} script={script} language={language}/>


      {slug === "andjela-andrija-5" &&
            details?.foreignGuests?.enabled && (<section className="aa-travel-section aa5-travel-with-contact">

            <div className="aa-travel-inner">

              {details.foreignGuests.eyebrow && (<p className="aa-travel-eyebrow">

                  {details.foreignGuests.eyebrow}

                </p>)}

              {details.foreignGuests.title && (<h2 className="aa-travel-title">

                  {details.foreignGuests.title}

                </h2>)}

              <div className="aa-travel-divider"/>

              {details.foreignGuests.intro && (<p className="aa-travel-intro">

                  {details.foreignGuests.intro}

                </p>)}

              {details.foreignGuests.arrival && (<div className="aa-travel-card aa-travel-card--arrival">

                  <div className="aa-travel-icon" aria-hidden="true">

                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">

                      <path d="M22 2 9.5 14.5"/>

                      <path d="m22 2-7 20-4-8-8-4 19-8Z"/>

                    </svg>

                  </div>

                  <div className="aa-travel-card-content">

                    {details.foreignGuests.arrival.eyebrow && (<p className="aa-travel-card-eyebrow">

                        {details.foreignGuests.arrival.eyebrow}

                      </p>)}

                    {details.foreignGuests.arrival.title && (<h3 className="aa-travel-card-title">

                        {details.foreignGuests.arrival.title}

                      </h3>)}

                    {details.foreignGuests.arrival.text && (<p className="aa-travel-card-text">

                        {details.foreignGuests.arrival.text}

                      </p>)}

                    {details.foreignGuests.arrival.mapLink && (<a href={details.foreignGuests.arrival.mapLink} target="_blank" rel="noopener noreferrer" className="aa-travel-link">

                        {details.foreignGuests.arrival.buttonText ||
                        t.location}

                      </a>)}

                  </div>

                </div>)}

              {details.foreignGuests.accommodation && (<div className="aa-travel-card aa-travel-card--stay">

                  <div className="aa-travel-icon" aria-hidden="true">

                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">

                      <path d="M3 21h18"/>

                      <path d="M5 21V9l7-5 7 5v12"/>

                      <path d="M9 21v-6h6v6"/>

                    </svg>

                  </div>

                  <div className="aa-travel-card-content">

                    {details.foreignGuests.accommodation.eyebrow && (<p className="aa-travel-card-eyebrow">

                        {details.foreignGuests.accommodation.eyebrow}

                      </p>)}

                    {details.foreignGuests.accommodation.title && (<h3 className="aa-travel-card-title">

                        {details.foreignGuests.accommodation.title}

                      </h3>)}

                    {details.foreignGuests.accommodation.text && (<p className="aa-travel-card-text">

                        {details.foreignGuests.accommodation.text}

                      </p>)}

                    {Array.isArray(details.foreignGuests.accommodation.hotels) &&
                    details.foreignGuests.accommodation.hotels.length >
                        0 && (<div className="aa-travel-hotels">

                          {details.foreignGuests.accommodation.hotels.map((hotel, index) => (<div className="aa-travel-hotel" key={`${hotel.name || "hotel"}-${index}`}>

                                <div className="aa-travel-hotel-copy">

                                  {hotel.name &&
                            (hotel.mapLink ? (<a href={hotel.mapLink} target="_blank" rel="noopener noreferrer" className="aa-travel-hotel-name aa-travel-hotel-name--link">

                                        {hotel.name}

                                      </a>) : (<p className="aa-travel-hotel-name">

                                        {hotel.name}

                                      </p>))}

                                  {hotel.note && (<p className="aa-travel-hotel-note">

                                      {hotel.note}

                                    </p>)}

                                </div>

                                {hotel.mapLink && (<a href={hotel.mapLink} target="_blank" rel="noopener noreferrer" className="aa-travel-hotel-arrow" aria-label={`${t.location}: ${hotel.name || ""}`}>

                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                                      <circle cx="12" cy="10" r="2.5" />
                                    </svg>
                                    <span>{language === "de" ? "Karte" : "Mapa"}</span>

                                  </a>)}

                                {isAndjelaAndrija5 && hotel.name === "Hotel Izvor" && (
                                  <div className="aa5-hotel-discount">
                                    <span className="aa5-hotel-discount-line" aria-hidden="true" />
                                    <div className="aa5-hotel-discount-heading">
                                      <svg className="aa5-hotel-discount-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                                        <rect x="3" y="8" width="18" height="4" rx="0.5" />
                                        <path d="M5 12v9h14v-9M12 8v13M12 8H7.5a2.5 2.5 0 1 1 2.2-3.7L12 8Zm0 0h4.5a2.5 2.5 0 1 0-2.2-3.7L12 8Z" />
                                      </svg>
                                      <span className="aa5-hotel-discount-title">
                                        {language === "de" ? "Ein Vorteil für unsere Gäste" : "Posebna pogodnost za naše goste"}
                                      </span>
                                    </div>
                                    <p className="aa5-hotel-discount-text">
                                      {language === "de"
                                        ? "Für unsere Hochzeitsgäste gelten vergünstigte Übernachtungspreise. Meldet euch bei Interesse gerne bei uns."
                                        : "Za naše goste obezbeđen je popust na noćenje. Ukoliko ste zainteresovani, slobodno nam se javite."}
                                    </p>
                                  </div>
                                )}

                              </div>))}

                        </div>)}

                    {details.foreignGuests.accommodation.footer && (<p className="aa-travel-footer">

                        {details.foreignGuests.accommodation.footer}

                      </p>)}

                  </div>

                </div>)}

              <AndjelaPlannerContact details={details} language={language} />

            </div>

          </section>)}

      {isAndjelaAndrija5 && !details?.foreignGuests?.enabled && (
        <AndjelaPlannerContact details={details} language={language} />
      )}

        {slug === "ana-nemanja" && (<motion.section className="ana-nemanja-contact-section" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true, amount: 0.2 }}>

    <div className="ana-nemanja-contact-inner">

      <p className="ana-nemanja-contact-kicker">

        Kontakt

      </p>

      <h2 className="ana-nemanja-contact-title">

        Tu smo za sva pitanja

      </h2>

      <div className="ana-nemanja-contact-divider"/>

      <p className="ana-nemanja-contact-text">

        Ukoliko vam je potrebna dodatna informacija,

        slobodno nam se javite.

      </p>

      <div className="ana-nemanja-contact-grid">

        <a href="tel:+381637252476" className="ana-nemanja-contact-person">

          <span className="ana-nemanja-contact-name">

            Ana

          </span>

          <span className="ana-nemanja-contact-phone">

            063 725 2476

          </span>

        </a>

        <a href="tel:+381692731994" className="ana-nemanja-contact-person">

          <span className="ana-nemanja-contact-name">

            Nemanja

          </span>

          <span className="ana-nemanja-contact-phone">

            069 273 1994

          </span>

        </a>

      </div>

      <span className="ana-nemanja-contact-heart">

        ♡

      </span>

    </div>

  </motion.section>)}

      {!isAndjelaAndrija5 && details.dateISO && (<MinimalCountdown targetDate={details.dateISO} brideName={safeBrideName} groomName={safeGroomName} details={details} script={script} slug={slug} language={language}/>)}
      {isAndjelaAndrija5 && (
        <div className="aa5-finale">
          {details.dateISO && (
            <div className="aa5-countdown-shell">
              <MinimalCountdown targetDate={details.dateISO} brideName={safeBrideName} groomName={safeGroomName} details={details} script={script} slug={slug} language={language}/>
            </div>
          )}
  <section className="aa5-childhood-ending">
    <div className="aa5-childhood-ending-inner">
      <span className="aa5-childhood-ending-small">
        A &amp; A
      </span>

      <div className="aa5-childhood-ending-image-wrap">
        <img
          src="/images/andjela-andrija-kids.png"
          alt=""
          className="aa5-childhood-ending-image"
          draggable={false}
        />
      </div>

      <p className="aa5-childhood-ending-text">
        {language === "de"
          ? "Von den ersten Umarmungen bis zu diesem besonderen Tag."
          : "Od prvih zagrljaja do ovog posebnog dana."}
      </p>
    </div>
  </section>
        </div>
      )}


    </>);
}
const ANDJELA_PROGRAM = [
  {
    time: "12:00", icon: "gathering", approximate: true,
    sr: { label: "Okupljanje kod mlade", note: "Adresu okupljanja javićemo naknadno." },
    de: { label: "Treffen bei der Braut", note: "Die Adresse geben wir noch bekannt." },
  },
  {
    time: "12:30", icon: "guests",
    sr: { label: "Polazak ka crkvi" },
    de: { label: "Abfahrt zur Kirche" },
  },
  {
    time: "13:00", icon: "church",
    sr: { label: "Crkveno venčanje", note: "U Hramu Svetih apostola Petra i Pavla. Termin čeka potvrdu." },
    de: { label: "Kirchliche Trauung", note: "In der Kirche der Heiligen Apostel Petrus und Paulus. Die Uhrzeit wird noch bestätigt." },
  },
  {
    time: "13:30–14:00", icon: "guests",
    sr: { label: "Zajedničko fotografisanje", note: "Ispred crkve." },
    de: { label: "Gemeinsame Fotos", note: "Vor der Kirche." },
  },
  {
    time: "14:30–15:30", icon: "restaurant",
    sr: { label: "Piće dobrodošlice", note: "Vidimo se u Hotelu Izvor." },
    de: { label: "Sektempfang", note: "Wir treffen uns im Hotel Izvor." },
  },
  {
    time: "16:00", icon: "dinner",
    sr: { label: "Predjelo uz muziku", note: "Zauzimamo mesta za stolovima na otvorenom." },
    de: { label: "Vorspeise mit Musik", note: "Wir nehmen an den Tischen im Freien Platz." },
  },
  {
    time: "16:30", icon: "rings",
    sr: { label: "Dolazak mladenaca i prvi ples" },
    de: { label: "Einzug des Brautpaars und erster Tanz" },
  },
  {
    time: "17:00", icon: "civil",
    sr: { label: "Građansko venčanje", note: "Posle ceremonije sledi bacanje bidermajera. Termin ceremonije čeka potvrdu." },
    de: { label: "Standesamtliche Trauung", note: "Anschließend wird der Brautstrauß geworfen. Die Uhrzeit der Trauung wird noch bestätigt." },
  },
  {
    time: "17:15", icon: "vecera",
    sr: { label: "Svečana večera", note: "Služi se glavno jelo." },
    de: { label: "Festessen", note: "Der Hauptgang wird serviert." },
  },
  {
    time: "18:00", icon: "party",
    sr: { label: "Vreme je za ples" },
    de: { label: "Die Tanzfläche öffnet" },
  },
  {
    time: "21:00", icon: "cake",
    sr: { label: "Svadbena torta" },
    de: { label: "Hochzeitstorte" },
  },
  {
    time: "23:00", icon: "party", approximate: true,
    sr: { label: "Planirani završetak proslave" },
    de: { label: "Voraussichtliches Ende der Feier" },
  },
];

const ANDJELA_CHURCH = {
  address: "Aranđelovac",
  mapLink: "https://www.google.com/maps/place/Orthodox+Church+of+the+Holy+Apostles+Peter+%26+Paul/@44.3131492,20.559008,705m/data=!3m2!1e3!4b1!4m6!3m5!1s0x47574d38498d40af:0xcf3fb18cc9eb93a2!8m2!3d44.3131492!4d20.5615829!16s%2Fg%2F11c5qpw3fh?hl=de-ch&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D",
};

const ANDJELA_RECEPTION = {
  name: "Hotel Izvor",
  address: "Mišarska 2b, Aranđelovac",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Hotel+Izvor%2C+Mi%C5%A1arska+2b%2C+Aran%C4%91elovac",
};

const ANDJELA_PLANNER = {
  name: "Sofija Muljus",
  phone: "+381 66 213233",
};

const ANDJELA_DAY_COPY = {
  sr: {
    schedule: "Plan venčanja",
    planned: "Okvirni raspored za nedelju, 12. septembar",
    places: "Mesta venčanja",
    around: "Oko",
    churchName: "Hram Svetih apostola Petra i Pavla",
    church: "Crkveno venčanje",
    reception: "Svadbeno slavlje",
    map: "Pogledaj lokaciju",
    contact: "Za sva pitanja",
    contactHint: "Slobodno se obratite nama, našim porodicama ili organizatorki venčanja.",
  },
  de: {
    schedule: "Tagesablauf",
    planned: "Vorläufiger Ablauf für Sonntag, den 12. September",
    places: "Unsere Hochzeitsorte",
    around: "Ca.",
    churchName: "Kirche der Heiligen Apostel Petrus und Paulus",
    church: "Kirchliche Trauung",
    reception: "Hochzeitsfeier",
    map: "Standort anzeigen",
    contact: "Für eure Fragen",
    contactHint: "Wendet euch gerne an uns, unsere Familien oder unsere Hochzeitsplanerin.",
  },
};

function AndjelaVenue({ venue, kind, label, mapText }) {
  return (
    <article className="aa5-venue">
      <div className={`aa5-venue-art aa5-venue-art--${kind}`} aria-hidden="true" />
      <div className="aa5-venue-copy">
        <p className="aa5-venue-label">{label}</p>
        <h4>{venue.name}</h4>
        {venue.address && <p className="aa5-address">{venue.address}</p>}
        {venue.mapLink && (
          <a className="aa5-map-link" href={venue.mapLink} target="_blank" rel="noopener noreferrer"
             aria-label={`${mapText} · ${venue.name}`}>
            {mapText}
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4 12 12 4M4.5 4H12v7.5" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          </a>
        )}
      </div>
    </article>
  );
}

// Za ovaj slug prikazuje se samo šest glavnih događaja.
const AA5_SHORT_TIMES = new Set(["12:00", "13:00", "14:30", "16:30", "17:00", "17:15"]);
const AA5_ESSENTIAL_NOTE_TIMES = new Set(["12:00", "13:00"]);
const AA5_HOTEL_TIMES = new Set(["14:30", "16:30", "17:00", "17:15"]);
const aa5EventStart = (time) => String(time || "").match(/\d{1,2}:\d{2}/)?.[0];

function AndjelaAndrijaWeddingDay({ details, language, iconMap }) {
  const lang = language === "de" ? "de" : "sr";
  const t = ANDJELA_DAY_COPY[lang];
  // Koristi lokalizovani program iz postojećeg sluga kad god postoji.
  const events = details.events?.length
    ? details.events
    : ANDJELA_PROGRAM.map(event => ({
        ...event[lang],
        icon: event.icon,
        time: event.approximate ? `${t.around} ${event.time}` : event.time,
      }));
  const visibleEvents = events.filter(event => AA5_SHORT_TIMES.has(aa5EventStart(event.time)));
  const hotelLocation = details.venue || "Hotel Izvor, Aranđelovac";
  const weddingVenues = details.weddingVenues || {
    church: { ...ANDJELA_CHURCH, name: t.churchName },
    reception: ANDJELA_RECEPTION,
  };
  return (
    <>
      <section className="minimal-program-card minimal-program-editorial aa5-program-original" aria-labelledby="aa5-program-title">
        <h3 className="minimal-section-title minimal-script-title" id="aa5-program-title">
          {t.schedule}
        </h3>

        <div className="minimal-timeline" id="aa5-program-list">
          {visibleEvents.map((event, index) => {
            const start = aa5EventStart(event.time);
            const eventIcon = start === "14:30" ? "party"
              : start === "16:30" ? "restaurant"
              : start === "17:15" ? "vecera"
              : event.icon;
            const locationText = AA5_HOTEL_TIMES.has(start)
              ? hotelLocation
              : (AA5_ESSENTIAL_NOTE_TIMES.has(start) ? event.note : event.location);
            return (
              <div key={`${event.time}-${event.label}`} className="minimal-timeline-row">
                <div className="minimal-timeline-left">
                  <div className="minimal-timeline-icon">
                    <img src={iconMap[eventIcon] || "/icons/guests.svg"} alt={event.label} />
                  </div>
                  {index !== visibleEvents.length - 1 && <span className="minimal-timeline-line" />}
                </div>
                <div className="minimal-timeline-right">
                  <p className="minimal-timeline-time">
                    {event.time}
                    {locationText && <>
                      <span className="minimal-timeline-separator">{" | "}</span>
                      <span className="minimal-timeline-location-inline">{locationText}</span>
                    </>}
                  </p>
                  <h4 className="minimal-timeline-title">{event.label}</h4>
                </div>
              </div>
            );
          })}
        </div>

        <p className="aa5-program-date">{t.planned}</p>
      </section>

      <div className="aa5-day aa5-venues-only">
      <section aria-labelledby="aa5-places-title" className="aa5-places">
        <h3 className="aa5-heading" id="aa5-places-title">{t.places}</h3>
        <div className="aa5-venue-grid">
          <AndjelaVenue kind="church" venue={weddingVenues.church} label={t.church} mapText={t.map} />
          <AndjelaVenue kind="reception" venue={weddingVenues.reception} label={t.reception} mapText={t.map} />
        </div>
      </section>

      </div>
    </>
  );
}

function AndjelaPlannerContact({ details, language }) {
  const lang = language === "de" ? "de" : "sr";
  const t = ANDJELA_DAY_COPY[lang];
  const plannerContact = details.plannerContact || ANDJELA_PLANNER;
  return (
    <section className="aa5-contact-section" aria-labelledby="aa5-planner-title">
      <div className="aa5-contact-heading">
        <span className="aa5-contact-eyebrow">KONTAKT</span>
        <h3 id="aa5-planner-title">{t.contact}</h3>
      </div>
      <p className="aa5-contact-hint">{t.contactHint}</p>
      <div className="aa5-contact-person">
        <div className="aa5-contact-person-copy">
          <p className="aa5-contact-name">{plannerContact.name}</p>
          <span className="aa5-contact-role">{lang === "de" ? "Hochzeitsplanerin" : "Organizatorka venčanja"}</span>
        </div>
        <a className="aa5-contact-phone" href={`tel:${plannerContact.phone.replace(/[^+\d]/g, "")}`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7.5 3.5H5a2 2 0 0 0-2 2c0 8.6 7 15.5 15.5 15.5a2 2 0 0 0 2-2v-2.5l-5-2-1.5 2.5a13 13 0 0 1-7-7L9.5 8z" />
          </svg>
          <span>{plannerContact.phone}</span>
        </a>
      </div>
    </section>
  );
}

export default MinimalInvitationCard;
