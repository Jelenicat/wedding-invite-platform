import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "../styles/newintro.css";

const OPENING_DURATION = 2450;
const SECTIONS = ["pozivnica", "pismo", "detalji", "rsvp", "odbrojavanje"];

function getLinkedSection() {
  if (typeof window === "undefined") return "";
  const section = window.location.hash.slice(1);
  return SECTIONS.includes(section) ? section : "";
}

export function LabudoviLetters({ groomName, brideName, className }) {
  return (
    <span className={className} aria-hidden="true">
      {[groomName, brideName].filter(Boolean).map((name, index) => (
        <span key={index}>{Array.from(name.trim())[0]?.toLocaleUpperCase("sr-Latn")}</span>
      ))}
    </span>
  );
}

export default function LabudoviIntro({ groomName, brideName, onStartMusic, children }) {
  const [linkedSection] = useState(getLinkedSection);
  const [stage, setStage] = useState(linkedSection ? "ready" : "sealed");
  const contentRef = useRef(null);
  const opening = stage === "opening";
  const covered = stage === "sealed" || opening;
  const animated = opening || stage === "opened";

  useLayoutEffect(() => {
    if (linkedSection) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [linkedSection]);

  useLayoutEffect(() => {
    if (!covered) return;

    const root = document.documentElement;
    root.classList.add("labudovi-envelope-closed");
    return () => root.classList.remove("labudovi-envelope-closed");
  }, [covered]);

  useLayoutEffect(() => {
    if (covered) return;

    const section = linkedSection && document.getElementById(linkedSection);
    if (section) {
      section.scrollIntoView({ block: "start", behavior: "instant" });
      section.focus({ preventScroll: true });
      return;
    }

    contentRef.current?.querySelector("h1")?.focus({ preventScroll: true });
  }, [covered, linkedSection]);

  useEffect(() => {
    if (!opening) return;

    const fallback = window.setTimeout(() => setStage("opened"), OPENING_DURATION + 150);
    return () => window.clearTimeout(fallback);
  }, [opening]);

  function openEnvelope() {
    if (stage !== "sealed") return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStage(reduceMotion ? "ready" : "opening");
    onStartMusic?.();
  }

  function finishOpening(event) {
    if (event.target === event.currentTarget && event.animationName === "labudovi-reveal-illustration") {
      setStage("opened");
    }
  }

  return (
    <div className="labudovi" lang="sr-Latn" style={{ "--opening-length": `${OPENING_DURATION}ms` }}>
      <link
        rel="preload"
        as="image"
        fetchPriority="high"
        href="/images/labudovi/palic-portret.webp"
        media="(max-width: 700px), (max-aspect-ratio: 4/5)"
      />
      <link
        rel="preload"
        as="image"
        fetchPriority="high"
        href="/images/labudovi/palic-pejzaz.webp"
        media="(width > 700px) and (aspect-ratio > 4/5)"
      />

      {covered && (
        <section
          className={`labudovi-cover${opening ? " labudovi-is-opening" : ""}`}
          aria-label="Koverta"
          onAnimationEnd={finishOpening}
        >
          <div className="labudovi-envelope-scene" aria-hidden="true">
            <div className="labudovi-envelope-pocket">
              <div className="labudovi-envelope-lower" />
            </div>
            <div className="labudovi-envelope-flap">
              <div className="labudovi-flap-face" />
            </div>
          </div>

          <div className="labudovi-names-card" aria-hidden="true">
            <div className="labudovi-couple-names">
              <span>{groomName}</span>
              <span className="labudovi-couple-and">&amp;</span>
              <span>{brideName}</span>
            </div>
          </div>

          <button
            className="labudovi-cover-button"
            type="button"
            aria-controls="pozivnica"
            aria-expanded={opening}
            disabled={opening}
            onClick={openEnvelope}
          >
            <span className="labudovi-seal" aria-hidden="true">
              <LabudoviLetters className="labudovi-seal-mark" groomName={groomName} brideName={brideName} />
            </span>
            <span className="labudovi-open-hint">Otvori pozivnicu</span>
          </button>
        </section>
      )}

      <main
        ref={contentRef}
        id="pozivnica"
        tabIndex={-1}
        className={`labudovi-invitation${animated ? " labudovi-is-arriving" : ""}`}
        hidden={stage === "sealed"}
        inert={covered}
      >
        {stage !== "sealed" && children}
      </main>
    </div>
  );
}
