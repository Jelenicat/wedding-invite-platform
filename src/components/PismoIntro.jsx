import { useLayoutEffect, useRef, useState } from "react";
import "../styles/newintro.css";

const OPENING_FALLBACK_MS = 2450;
const FADE_ANIMATION = "pismo-remove-desk";
const CREST_FALLBACK_MS = 1920;
const SECTION_IDS = new Set(["pozivnica", "pismo", "detalji", "rsvp", "odbrojavanje"]);

function linkedSection() {
  if (typeof window === "undefined") return "";
  const id = window.location.hash.slice(1);
  return SECTION_IDS.has(id) ? id : "";
}

export function PismoInitials({ groomName, brideName, className, separate = false }) {
  const initials = [groomName, brideName]
    .map((name) => Array.from(name?.trim() || "")[0]?.toLocaleUpperCase("sr-Latn"))
    .filter(Boolean);

  return (
    <span className={className} aria-hidden="true">
      {separate ? initials.map((initial, index) => <span key={index}>{initial}</span>) : initials.join("")}
    </span>
  );
}

export function PismoWax({ groomName, brideName, className = "" }) {
  return (
    <span className={`pismo-wax ${className}`.trim()} aria-hidden="true">
      <img src="/images/pismo/vosak.webp" width="384" height="384" alt="" />
      <PismoInitials className="pismo-wax-monogram" {...{ groomName, brideName }} />
    </span>
  );
}

export default function PismoIntro({ groomName, brideName, onStartMusic, children }) {
  const [targetId] = useState(linkedSection);
  const [stage, setStage] = useState(targetId ? "open" : "sealed");
  const [revealCrest, setRevealCrest] = useState(false);
  const invitationRef = useRef(null);
  const openingRef = useRef(null);
  const openButtonRef = useRef(null);
  const covered = stage !== "open";
  const names = [groomName, brideName].filter(Boolean).join(" i ");

  useLayoutEffect(() => {
    if (!covered) return;

    const root = document.documentElement;
    root.classList.add("pismo-envelope-lock");
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    return () => root.classList.remove("pismo-envelope-lock");
  }, [covered]);

  useLayoutEffect(() => {
    if (covered) return;

    const invitation = invitationRef.current;
    const target = targetId === "pozivnica" ? invitation : targetId && invitation.querySelector(`#${targetId}`);

    if (target) {
      target.scrollIntoView({ block: "start", behavior: "instant" });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    (target || invitation.querySelector("h1") || invitation).focus({ preventScroll: true });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const visibleFraction = 0.12;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.intersectionRatio < visibleFraction) continue;
        entry.target.classList.add("pismo-is-visible");
        observer.unobserve(entry.target);
      }
    }, { threshold: visibleFraction });

    invitation.classList.add("pismo-observe");
    invitation.querySelectorAll("[data-pismo-reveal]").forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      invitation.classList.remove("pismo-observe");
    };
  }, [covered, targetId]);

  useLayoutEffect(() => {
    if (stage !== "opening") return;

    const opening = openingRef.current;
    let crestPrepared = false;

    function liftCrest() {
      if (crestPrepared) return;

      const letter = invitationRef.current.querySelector(".pismo-letter");
      const crest = letter?.querySelector(".pismo-letter-crest");
      if (!crest) return;

      const frame = crest.getBoundingClientRect();
      if (!frame.width || !frame.height) return;

      const { clientWidth, clientHeight } = opening;
      const restingCenter = frame.top - letter.getBoundingClientRect().top + frame.height / 2;
      const offset = clientHeight / 2 - restingCenter;
      const scale = Math.max(1, Math.min((clientWidth * .87) / frame.width, (clientHeight * .55) / frame.height, 1.9));

      crest.style.setProperty("--crest-offset", `${offset}px`);
      crest.style.setProperty("--crest-scale", String(scale));
      crestPrepared = true;
      setRevealCrest(true);
    }

    function startFade(event) {
      if (event.target === opening && event.animationName === FADE_ANIMATION) liftCrest();
    }

    function finishFade(event) {
      if (event.target === opening && event.animationName === FADE_ANIMATION) setStage("open");
    }

    opening.addEventListener("animationstart", startFade);
    opening.addEventListener("animationend", finishFade);
    const crestTimer = window.setTimeout(liftCrest, CREST_FALLBACK_MS);
    const finishTimer = window.setTimeout(() => setStage("open"), OPENING_FALLBACK_MS);

    return () => {
      opening.removeEventListener("animationstart", startFade);
      opening.removeEventListener("animationend", finishFade);
      window.clearTimeout(crestTimer);
      window.clearTimeout(finishTimer);
    };
  }, [stage]);

  function openEnvelope() {
    if (stage !== "sealed") return;
    onStartMusic?.();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStage(reducedMotion ? "open" : "opening");
  }

  function keepEnvelopeFocus(event) {
    if (event.key !== "Tab") return;
    event.preventDefault();
    openButtonRef.current?.focus();
  }

  return (
    <div className="pismo" lang="sr-Latn">
      <link rel="preload" as="image" href="/images/pismo/koverta.webp" />
      <link rel="preload" as="image" href="/images/pismo/kartica-imena.webp" />

      {covered && (
        <section
          ref={openingRef}
          className={`pismo-opening${stage === "opening" ? " pismo-is-opening" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-label={names ? `Pismo za venčanje · ${names}` : "Pismo za venčanje"}
          onKeyDown={keepEnvelopeFocus}
        >
          <div className="pismo-envelope">
            <div className="pismo-envelope-lining" aria-hidden="true" />
            <div className="pismo-emerging-sheet" aria-hidden="true">
              <div className="pismo-emerging-card">
                <span className="pismo-emerging-names">{names}</span>
              </div>
            </div>
            <div className="pismo-envelope-front" aria-hidden="true" />
            <div className="pismo-envelope-flap" aria-hidden="true" />
            <div className="pismo-envelope-face" aria-hidden="true" />
            <button
              ref={openButtonRef}
              className="pismo-entry-trigger"
              type="button"
              aria-controls="pozivnica"
              disabled={stage === "opening"}
              onClick={openEnvelope}
            >
              <PismoWax className="pismo-entry-wax" {...{ groomName, brideName }} />
              <span className="pismo-caption pismo-entry-label">Otvori pismo</span>
            </button>
          </div>
        </section>
      )}

      <main
        ref={invitationRef}
        className={`pismo-invitation${revealCrest ? " pismo-from-envelope" : ""}`}
        id="pozivnica"
        tabIndex={-1}
        hidden={stage === "sealed"}
        inert={covered}
      >
        {stage !== "sealed" && children}
      </main>
    </div>
  );
}
