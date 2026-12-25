import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { BISERNA_ASSETS, playBisernaMotion, prepareBisernaMotion } from "./bisernaMotion";
import "../styles/newintro.css";

const sections = ["naslovna", "pozdrav", "raspored", "dress-code", "kontakt", "rsvp"];
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function getLinkedSection() {
  if (typeof window === "undefined") return "";
  const section = window.location.hash.slice(1);
  return sections.includes(section) ? section : "";
}

function disposePlayback(session) {
  window.clearTimeout(session.timer);
  session.stop?.();
  session.resources?.dispose();
  session.stop = null;
  session.resources = null;
}

export default function BisernaIntro({ children, onStartMusic }) {
  const [linkedSection] = useState(getLinkedSection);
  const [phase, setPhase] = useState(linkedSection ? "open" : "closed");
  const envelopeRef = useRef(null);
  const mainRef = useRef(null);
  const sessionRef = useRef(null);
  const opened = phase === "open" || phase === "unwrapped";

  useLayoutEffect(() => {
    if (opened) return;
    const root = document.documentElement;
    root.classList.add("biserna-envelope-locked");
    return () => root.classList.remove("biserna-envelope-locked");
  }, [opened]);

  useEffect(() => {
    const reducedMotion = window.matchMedia(reducedMotionQuery);
    const session = {
      active: true,
      started: false,
      finished: false,
      timer: null,
      stop: null,
      resources: !linkedSection && !reducedMotion.matches ? prepareBisernaMotion() : null,
    };
    sessionRef.current = session;
    return () => {
      session.active = false;
      disposePlayback(session);
    };
  }, [linkedSection]);

  useLayoutEffect(() => {
    if (!opened) return;
    const main = mainRef.current;
    const target = linkedSection && main.querySelector(`#${linkedSection}`);
    if (target) {
      target.scrollIntoView({ block: "start", behavior: "instant" });
      return;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    main.querySelector("h1")?.focus({ preventScroll: true });
  }, [linkedSection, opened]);

  useEffect(() => {
    if (!opened || !("IntersectionObserver" in window) || window.matchMedia(reducedMotionQuery).matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) {
          target.classList.add("biserna-section-entered");
          observer.unobserve(target);
        }
      }
    }, { rootMargin: "55px 0px" });
    mainRef.current.querySelectorAll("[data-biserna-reveal]").forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [opened]);

  async function openEnvelope() {
    const session = sessionRef.current;
    if (!session?.active || session.started) return;
    session.started = true;
    onStartMusic?.();
    const reducedMotion = window.matchMedia(reducedMotionQuery);

    function finish() {
      if (!session.active || session.finished) return;
      session.finished = true;
      const animated = Boolean(session.stop) && !reducedMotion.matches;
      disposePlayback(session);
      setPhase(animated ? "unwrapped" : "open");
    }

    if (reducedMotion.matches) {
      finish();
      return;
    }

    setPhase("waiting");
    session.timer = window.setTimeout(finish, 6500);
    const resources = session.resources ??= prepareBisernaMotion();
    const motion = await resources.ready;
    if (!session.active || session.finished) return;
    window.clearTimeout(session.timer);

    if (motion && !reducedMotion.matches && envelopeRef.current) {
      session.stop = playBisernaMotion(envelopeRef.current, motion, resources, finish);
    }
    if (!session.stop) {
      finish();
      return;
    }

    setPhase("opening");
    session.timer = window.setTimeout(finish, 5600);
  }

  const envelopeClass = phase === "opening" ? " biserna-is-opening" : "";
  const surfaceClass = phase === "unwrapped" ? " biserna-is-unwrapped" : "";

  return (
    <div className={opened ? "biserna" : "biserna biserna-is-sealed"} lang="sr-Latn">
      {!opened && (
        <div className={`biserna-envelope${envelopeClass}`} ref={envelopeRef}>
          <div className="biserna-envelope__window">
            <div className="biserna-envelope__lining" aria-hidden="true" />
            <div className="biserna-door biserna-door--left" aria-hidden="true">
              <div className="biserna-door__ribbon" />
            </div>
            <div className="biserna-door biserna-door--right" aria-hidden="true">
              <div className="biserna-door__ribbon" />
            </div>
            <img
              className="biserna-envelope__bow"
              src={`${BISERNA_ASSETS}/closed.webp`}
              alt=""
              aria-hidden="true"
              width="960"
              height="1280"
              fetchPriority="high"
            />
            <canvas className="biserna-envelope__silk" aria-hidden="true" hidden />
            <button
              className="biserna-envelope__open"
              type="button"
              aria-label="Otvori pozivnicu"
              aria-controls="biserna-pozivnica"
              aria-expanded={false}
              disabled={phase !== "closed"}
              onClick={openEnvelope}
            />
          </div>
        </div>
      )}

      <main
        className={`biserna-surface${surfaceClass}`}
        id="biserna-pozivnica"
        ref={mainRef}
        inert={!opened}
      >
        {children}
      </main>
    </div>
  );
}
