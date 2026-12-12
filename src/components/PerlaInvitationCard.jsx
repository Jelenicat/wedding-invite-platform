import { useCallback, useId, useLayoutEffect, useRef, useState } from "react";
import PerlaRSVP from "./PerlaRSVP";
import PerlaCountdown from "./PerlaCountdown";
import { PerlaMonogram, PerlaMonogramFilm } from "./PerlaIntro";
import "../styles/newcard.css";

const cardLabels = {
  latin: {
    schedule: "Raspored venčanja",
    reply: "Potvrdite dolazak",
    finalGreeting: "Do skorog viđenja",
    map: "Pogledaj lokaciju",
    dress: "Dress code",
  },
  cyrillic: {
    schedule: "Распоред венчања",
    reply: "Потврдите долазак",
    finalGreeting: "До скорог виђења",
    map: "Погледај локацију",
    dress: "Дрес код",
  },
  en: {
    schedule: "The wedding day",
    reply: "Kindly reply",
    finalGreeting: "See you soon",
    map: "View location",
    dress: "Dress code",
  },
  de: {
    schedule: "Unser Hochzeitstag",
    reply: "Bitte um Rückmeldung",
    finalGreeting: "Bis bald",
    map: "Standort anzeigen",
    dress: "Kleiderordnung",
  },
};

function printedDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || "");
  return m ? [m[3], m[2], m[1]].join(".") : "";
}

function PerlaWelcome({ text }) {
  // Prelom prati delove svečane rečenice. Ručni prelomi u tekstu iz sluga imaju prednost.
  const phrases = typeof text === "string" && !/[\r\n]/.test(text)
    ? text.split(/[ \t]+(?=(?:pozivamo vas|позивамо вас|da zajedno|да заједно|povodom|поводом)\s)/iu)
    : [];
  if (phrases.length !== 4) return <p className="perla-welcome">{text}</p>;
  return (
    <p className="perla-welcome perla-welcome-lines">
      {phrases.map((phrase, i) => <span key={i}>{i > 0 && " "}{phrase}</span>)}
    </p>
  );
}

const icons = { gathering: "kuca", guests: "kuca", home: "kuca", departure: "auto", car: "auto", transport: "auto", celebration: "srca", rings: "srca", party: "srca" };
function ProgramItem({ item, mapLabel }) {
  const place = [item.location, item.address].filter(Boolean).join(", ");
  const href = item.mapLink || (place && "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(place));
  return (
    <li className="perla-event">
      <img className="perla-picto" src={item.iconSrc || "/icons/perla/" + (icons[item.icon] || "srca") + ".svg"} alt="" loading="lazy" />
      <div>
        {item.time && <p className="perla-time">{item.time}</p>}
        {item.label && <h3>{item.label}</h3>}
        {href && (
          <a className="perla-place" href={href} target="_blank" rel="noopener noreferrer"
            aria-label={[mapLabel, place || item.label].filter(Boolean).join(" · ")}>
            <span className="perla-venue">
              {item.location || item.address || mapLabel}
              <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
                <path d="M2.5 9.5 9 3M3.4 3H9v5.6" />
              </svg>
            </span>
            {item.location && item.address && <span className="perla-address">{item.address}</span>}
          </a>
        )}
        {item.note && <p className="perla-place">{item.note}</p>}
      </div>
    </li>
  );
}

// Keep the original RSVP and its submission logic; only remove the disclosure UI.
function PerlaOpenReply({ heading, children }) {
  const root = useRef(null);
  useLayoutEffect(() => {
    const node = root.current;
    if (!node) return;
    const keepOpen = () => {
      node.querySelectorAll("details.perla-reply").forEach((reply) => {
        if (!reply.open) reply.open = true;
      });
    };
    keepOpen();
    const observer = new MutationObserver(keepOpen);
    observer.observe(node, { subtree: true, childList: true, attributes: true, attributeFilter: ["open"] });
    return () => observer.disconnect();
  }, []);
  return (
    <div className="perla-reply-frame" ref={root}>
      <h2 className="perla-heading perla-reply-frame-title">{heading}</h2>
      {children}
    </div>
  );
}

// Perla: animacije samo unutar otvorene pozivnice, jednom po elementu.
// Bez dodatnih biblioteka i bez uticaja na dimenzije / scroll poziciju.
const perlaRevealRules = [
  // Glavna pozivnica nastaje kao jedan list papira, bez animiranja delova.
  [".perla-sheet", "sheet"],
  [".perla-portrait", "portrait"],
  [".perla-program > .perla-heading, .perla-dress > .perla-heading, .perla-countdown > .perla-heading", "title"],
  [".perla-event > .perla-picto", "engrave"],
  [".perla-event .perla-time", "ink"],
  [".perla-event h3", "title"],
  [".perla-event a.perla-place", "soft"],
  [".perla-event p.perla-place, .perla-dress > p, .perla-dress .perla-colors", "ink"],
  [".perla-reply-frame", "reply-frame"],
  [".perla-reply-frame .perla-heading, .perla-reply-frame .perla-reply-note, .perla-closed p", "ink"],
  [".perla-reply-frame .minimal-rsvp-field, .perla-reply-frame .minimal-rsvp-choice-block, .perla-reply-frame .minimal-rsvp-button", "soft"],
  [".perla-countdown-copy, .perla-countdown-note", "ink"],
  [".perla-clock", "clock"],
  [".perla-calendar", "soft"],
  [".perla-countdown-pearl", "engrave"],
  [".perla-finale-greeting", "title"],
  [".perla-finale-emblem", "emblem"],
];

function usePerlaScrollReveal(rootRef, active, visit, language, script) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!active || !root || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    const pending = new Set();
    const registered = new Set();
    let frame = 0;
    let stopped = false;

    function reveal(node, animate = true) {
      if (!registered.has(node)) return;
      node.dataset.perlaReveal = animate ? "shown" : "ready";
      pending.delete(node);
      observer.unobserve(node);
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!pending.has(entry.target)) continue;
        if (entry.boundingClientRect.bottom <= 0) reveal(entry.target, false);
        else if (entry.isIntersecting) reveal(entry.target);
      }
    }, { threshold: 0, rootMargin: "0px 0px -24px 0px" });

    function register(node, kind) {
      if (stopped || registered.has(node) || !root.contains(node)) return;
      if (node.getClientRects().length === 0) return;
      registered.add(node);
      node.dataset.perlaRevealKind = kind;
      if (node.getBoundingClientRect().bottom <= 0) {
        node.dataset.perlaReveal = "ready";
        return;
      }
      node.dataset.perlaReveal = "pending";
      pending.add(node);
      observer.observe(node);
    }

    function scan(scope) {
      for (const [selector, kind] of perlaRevealRules) {
        if (scope.matches?.(selector)) register(scope, kind);
        scope.querySelectorAll(selector).forEach((node) => register(node, kind));
      }
    }

    // Ako se brzo preskoči sekcija, ne ostavljamo sadržaj sakrivenim iznad ekrana.
    function onScroll() {
      if (frame || stopped || pending.size === 0) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        for (const node of pending) {
          if (!root.contains(node)) {
            observer.unobserve(node);
            pending.delete(node);
            registered.delete(node);
          } else if (node.getBoundingClientRect().bottom <= 0) {
            reveal(node, false);
          }
        }
      });
    }

    // Tastatura i aktivna RSVP polja uvek imaju prioritet nad animacijom.
    function onFocus(event) {
      if (!event.target.matches?.("a, button, input, select, textarea, summary")) return;
      for (const node of registered) {
        if (node.contains(event.target)) reveal(node, false);
      }
    }

    function stopMotion(event) {
      if (!event.matches) return;
      stopped = true;
      for (const node of registered) reveal(node, false);
      observer.disconnect();
    }

    scan(root);
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    root.addEventListener("focusin", onFocus);
    motion.addEventListener?.("change", stopMotion);

    // Nova polja za dodatne goste nastaju dinamički u postojećoj RSVP formi.
    // Ne posmatramo tekst odbrojavanja koji se menja svake sekunde.
    const reply = root.querySelector(".perla-reply-frame");
    const changes = reply && "MutationObserver" in window
      ? new MutationObserver((records) => {
          for (const record of records) {
            for (const node of record.addedNodes) {
              if (node.nodeType === 1) scan(node);
            }
          }
          for (const node of registered) {
            if (!root.contains(node)) {
              observer.unobserve(node);
              pending.delete(node);
              registered.delete(node);
            }
          }
        }) : null;
    changes?.observe(reply, { childList: true, subtree: true });

    return () => {
      stopped = true;
      observer.disconnect();
      changes?.disconnect();
      window.removeEventListener("scroll", onScroll, true);
      root.removeEventListener("focusin", onFocus);
      motion.removeEventListener?.("change", stopMotion);
      if (frame) window.cancelAnimationFrame(frame);
      for (const node of registered) {
        delete node.dataset.perlaReveal;
        delete node.dataset.perlaRevealKind;
      }
    };
  }, [rootRef, active, visit, language, script]);
}

export default function PerlaInvitationCard({
  brideName, groomName, weddingDate, weddingTime, venue, details = {}, slug, type = "wedding", script = "latin", language = "sr",
}) {
  const t = language === "en" || language === "de"
    ? cardLabels[language]
    : cardLabels[script === "cyrillic" ? "cyrillic" : "latin"];
  const isMartinaLakic = slug === "martina-lakic" && language === "sr" && script === "latin";
  const paper = useRef(null);
  const title = useRef(null);
  const sectionId = useId();
  const headingId = useId();
  const visit = slug || "perla";
  const [done, setDone] = useState(null);
  const finish = useCallback(() => setDone(visit), [visit]);
  usePerlaScrollReveal(paper, visit === done, visit, language, script);
  const print = details.perla || {};
  const finalInitials = (print.groomFirst ? [groomName, brideName] : [brideName, groomName])
    .map((name) => Array.from(String(name || "").trim().normalize("NFC"))[0]?.toLocaleUpperCase() || "");
  const configured = print.nameLines?.filter(Boolean);
  const names = configured?.length ? configured : [brideName, groomName].filter(Boolean);
  const joiner = names.length === 2 && (isMartinaLakic ? /\s+(i)$/iu : /\s+(sa|са)$/iu).exec(names[0]);
  const date = details.date || weddingDate || printedDate(details.dateISO);
  const events = (details.events || []).filter((e) => e && (e.label || e.time || e.location || e.address));
  const map = details.locationButtonLink || details.mapLink;
  const location = details.locationName || details.venue || venue;
  const dress = details.showDressCode && (details.dressCodeNote || details.dressCodeTitle || details.dressCodeWomen || details.dressCodeMen || details.dressCodePalette?.length);
  function goToCard() {
    title.current?.focus({ preventScroll: true });
    paper.current?.scrollIntoView({ block:"start", behavior: window.matchMedia("(prefers-reduced-motion:reduce)").matches ? "instant" : "smooth" });
  }
  return (
    <main className="perla perla-invitation" lang={language} data-script={script} data-slug={slug === "martina-lakic" ? slug : undefined}>
      <PerlaMonogramFilm
        key={visit}
        brideName={brideName}
        groomName={groomName}
        groomFirst={print.groomFirst}
        language={language}
        script={script}
        finished={visit === done}
        finish={finish}
        scroll={goToCard}
        sectionId={sectionId}
      />
      {visit === done && <div id={sectionId} className="perla-content" ref={paper}>
        <article className="perla-sheet" aria-labelledby={headingId}>
          <div className="perla-sheet-art" aria-hidden="true"><i /><i /><i /></div>
          {details.welcomeText && <PerlaWelcome text={details.welcomeText} />}
          <h1 className="perla-names" id={headingId} ref={title} tabIndex={-1} aria-label={names.join(" ")}>{names.map((name, i) =>
            <span key={i}>{i === 0 && joiner ? <>{name.slice(0, joiner.index)}<i>{joiner[1]}</i></> : name}</span>)}</h1>
          {date && <p className="perla-date"><time dateTime={details.dateISO?.slice(0,10)}>{date}</time></p>}
          {print.closing && <p className="perla-closing">{print.closing}</p>}
          {details.rsvpSignature && <p className="perla-signature">{details.rsvpSignature}</p>}
        </article>
        <div className="perla-below">
          {events.length > 0 && <section className="perla-program"><h2 className="perla-heading">{isMartinaLakic ? "Raspored vjenčanja" : t.schedule}</h2>
            <ol className="perla-events">{events.map((item,i) => <ProgramItem key={i} item={item} mapLabel={t.map} />)}</ol></section>}
          {!events.length && (weddingTime || location) && <p>{[weddingTime, location].filter(Boolean).join(" · ")}</p>}
          {map && (details.showLocationButton || !events.length) && <a className="perla-text-link" href={map} target="_blank" rel="noopener noreferrer">{details.locationButtonText || t.map}</a>}
          {Boolean(dress) && <section className="perla-dress"><h2 className="perla-heading">{details.dressCodeTitle || t.dress}</h2>
            {[details.dressCodeNote,details.dressCodeWomen,details.dressCodeMen].filter(Boolean).map((note,i) => <p key={i}>{note}</p>)}
            {!!details.dressCodePalette?.length && <div className="perla-colors">{details.dressCodePalette.map((c,i) => <i key={i} title={c} style={{backgroundColor:c}} />)}</div>}
          </section>}
          {print.portraitSrc && (
            <figure className={`perla-portrait${slug === "martina-lakic" ? " perla-martina-portrait" : ""}`}
              style={{ width: "min(72vw, 314px)", "--perla-portrait-mask": `url(${JSON.stringify(print.portraitSrc)})` }}>
              <img src={print.portraitSrc} alt={print.portraitAlt || `${brideName} i ${groomName}`}
                width={print.portraitWidth || 1122} height={print.portraitHeight || 1402} loading="lazy" decoding="async" />
            </figure>
          )}
          <PerlaOpenReply heading={t.reply}>
            <PerlaRSVP key={visit} slug={slug} eventType={type} brideName={brideName} groomName={groomName} details={details} script={script} language={language} />
          </PerlaOpenReply>
          <PerlaCountdown slug={slug} targetDate={details.dateISO} brideName={brideName} groomName={groomName} venue={venue} details={details} script={script} language={language} />
          <footer className="perla-finale">
            <p className="perla-finale-greeting">{print.finalGreeting || t.finalGreeting}</p>
            <div className="perla-finale-emblem" aria-hidden="true">
              <img className="perla-finale-ornament" src="/images/perla/ornament.webp" alt="" loading="lazy" />
              <PerlaMonogram initials={finalInitials} engraving="small" />
            </div>
          </footer>
        </div>
      </div>}
    </main>
  );
}
