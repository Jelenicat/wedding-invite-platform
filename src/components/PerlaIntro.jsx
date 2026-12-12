import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import "../styles/newcard.css";
import "../styles/newintro.css";

const perlaMedia = "/images/perla/";
const engravedPairs = { AB: "ab", LT: "lt" };

function perlaInitials(bride, groom, groomFirst) {
  const names = groomFirst ? [groom, bride] : [bride, groom];
  return names.map((name) => {
    const letters = Array.from(String(name || "").trim().normalize("NFC"));
    return letters[0]?.toLocaleUpperCase() || "";
  });
}

function perlaEngraving(initials) {
  return engravedPairs[initials.join("")] || null;
}

function hideMissingDecoration(event) {
  event.currentTarget.style.visibility = "hidden";
}

function FilmSources({ engraving, onExhausted }) {
  return (
    <>
      {engraving && <>
        <source src={`/videos/perla/reljef-${engraving}.mp4`} type="video/mp4" />
        <source src={`/videos/perla/reljef-${engraving}.webm`} type="video/webm" />
      </>}
      <source data-plain="" src="/videos/perla/reljef.mp4" type="video/mp4" />
      <source data-plain="" src="/videos/perla/reljef.webm" type="video/webm" onError={onExhausted} />
    </>
  );
}

const introLabels = {
  latin: {
    open: "Pogledaj pozivnicu",
    next: "Listaj dalje",
    film: "Reljefni monogram",
  },
  cyrillic: {
    open: "Погледај позивницу",
    next: "Листај даље",
    film: "Рељефни монограм",
  },
  en: {
    open: "Open the invitation",
    next: "Scroll down",
    film: "Embossed monogram",
  },
  de: {
    open: "Einladung öffnen",
    next: "Weiterblättern",
    film: "Geprägtes Monogramm",
  },
};

function introText(language, script) {
  return language === "en" || language === "de"
    ? introLabels[language]
    : introLabels[script === "cyrillic" ? "cyrillic" : "latin"];
}

export function PerlaMonogram({ initials }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [first, second] = initials;
  if (!first && !second) return null;
  return (
    <svg className="perla-letters" viewBox="0 0 263 320" aria-hidden="true" focusable="false">
      <defs><filter id={id} x="-25%" y="-25%" width="160%" height="160%" colorInterpolationFilters="sRGB">
        <feGaussianBlur in="SourceAlpha" stdDeviation=".75" result="soft" />
        <feOffset in="soft" dx=".95" dy="1.3" result="rim" />
        <feComposite in="SourceAlpha" in2="rim" operator="out" result="cut" />
        <feFlood floodColor="#715b53" /><feComposite in2="cut" operator="in" result="shadow" />
        <feFlood floodColor="#fffcf4" /><feComposite in2="rim" operator="in" result="light" />
        <feMerge><feMergeNode in="light" /><feMergeNode in="SourceGraphic" /><feMergeNode in="shadow" /></feMerge>
      </filter></defs>
      <g fill="#ae9c91" filter={`url(#${id})`} textAnchor="middle">
        {first && <text className="perla-letter-a" x={second ? 109 : 130} y={second ? 138 : 182} fontSize="100">{first}</text>}
        {first && second && <text className="perla-letter-amp" x="128" y="159" fontSize="38">&amp;</text>}
        {second && <text className="perla-letter-b" x={first ? 134 : 130} y={first ? 219 : 182} fontSize="100">{second}</text>}
      </g>
    </svg>
  );
}

function FilmPlayback({ initials, engraving, finish }) {
  const film = useRef(null);
  const letters = useRef(null);
  const [drawInitials, setDrawInitials] = useState(!engraving);

  function selectTrack(event) {
    const video = event.currentTarget;
    const plainTracks = Array.from(video.querySelectorAll("source[data-plain]"));
    setDrawInitials(plainTracks.some((track) => track.src === video.currentSrc));
  }

  useEffect(() => {
    const video = film.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) {
      finish();
      return;
    }
    let active = true;
    let timer;
    function end() {
      if (active) finish();
    }
    function progress() {
      clearTimeout(timer);
      timer = window.setTimeout(end, 6500);
      letters.current?.style.setProperty("--perla-write", video.currentTime.toFixed(3));
    }
    function change(event) {
      if (event.matches) end();
    }
    video.addEventListener("timeupdate", progress);
    motion.addEventListener("change", change);
    progress();
    video.muted = true;
    video.play()?.catch((error) => {
      if (error.name !== "AbortError") end();
    });
    return () => {
      active = false;
      clearTimeout(timer);
      video.removeEventListener("timeupdate", progress);
      motion.removeEventListener("change", change);
    };
  }, [finish]);

  return (
    <>
      <video ref={film} className="perla-film-frame" poster={perlaMedia + "film-pocetak.webp"}
        autoPlay muted playsInline preload="auto" disablePictureInPicture
        onLoadedMetadata={selectTrack} onEnded={finish}
        onError={(event) => { if (event.target === event.currentTarget) finish(); }}>
        <FilmSources engraving={engraving} onExhausted={finish} />
      </video>
      {drawInitials && <div className="perla-film-type" ref={letters} data-finished="false">
        <PerlaMonogram initials={initials} />
      </div>}
    </>
  );
}

function FilmStill({ initials, engraving }) {
  const [poster, setPoster] = useState("loading");
  const source = perlaMedia + (engraving ? `film-${engraving}.webp` : "film-prazan.webp");
  return (
    <>
      {poster !== "ready" && <div className="perla-film-type">
        <img src={perlaMedia + "ornament.webp"} alt="" onError={hideMissingDecoration}
          style={{ display: "block", width: "100%", height: "100%" }} />
      </div>}
      {poster !== "failed" && <img className="perla-film-frame" src={source} alt=""
        style={{ visibility: poster === "ready" ? "visible" : "hidden" }}
        onLoad={() => setPoster("ready")} onError={() => setPoster("failed")} />}
      {(!engraving || poster !== "ready") && <div className="perla-film-type" data-finished="true">
        <PerlaMonogram initials={initials} />
      </div>}
    </>
  );
}

export function PerlaMonogramFilm({
  brideName, groomName, groomFirst, language, script, finished, finish, scroll, sectionId,
}) {
  const t = introText(language, script);
  const initials = perlaInitials(brideName, groomName, groomFirst);
  const engraving = perlaEngraving(initials);
  const stage = useRef(null);
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    stage.current?.focus({ preventScroll: true });
  }, []);
  return (
    <section className="perla-film" ref={stage} tabIndex={-1} aria-label={[t.film, initials.filter(Boolean).join(" & ")].join(" · ")}>
      <div className="perla-film-art" aria-hidden="true">
        {finished
          ? <FilmStill key={engraving} initials={initials} engraving={engraving} />
          : <FilmPlayback key={engraving} initials={initials} engraving={engraving} finish={finish} />}
      </div>
      {finished && <button type="button" className="perla-next" aria-controls={sectionId} onClick={scroll}>
        <span>{t.next}</span><svg viewBox="0 0 19 27" aria-hidden="true"><path d="M9.5 2v20m-6-6 6 7 6-7" /></svg>
      </button>}
    </section>
  );
}

export default function PerlaIntro({
  brideName, groomName, details = {}, language = "sr", script = "latin", isOpen = false,
  onOpen, onEnter, languages = [], languageLabels = {}, showLanguageSwitcher, onLanguageChange,
}) {
  const t = introText(language, script);
  const initials = perlaInitials(brideName, groomName, details.perla?.groomFirst);
  function open() {
    if (isOpen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) (onEnter || onOpen)?.();
    else (onOpen || onEnter)?.();
  }
  return (
    <section className="perla perla-intro" lang={language} data-script={script} data-opening={isOpen}>
      {showLanguageSwitcher && onLanguageChange && <div className="perla-languages" role="group" aria-label="Jezik / Language">
        {languages.map((code) => <button type="button" aria-pressed={code === language} key={code}
          onClick={() => onLanguageChange(code)}>{languageLabels[code] || code.toUpperCase()}</button>)}
      </div>}
      <button type="button" className="perla-open" onClick={open} disabled={isOpen} aria-label={t.open}>
        <span className="perla-folds" aria-hidden="true">
          <svg className="perla-seams" viewBox="0 0 1000 1000" preserveAspectRatio="none" focusable="false">
            <path d="M-4 1004 500 625 1004 1004" vectorEffect="non-scaling-stroke" />
            <path d="M-4 1005.4 500 626.4 1004 1005.4" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="perla-hinge">
            <span className="perla-flap-shadow"><span className="perla-flap" /></span>
            <span className="perla-emblem">
              <img src={perlaMedia + "ornament.webp"} alt="" fetchPriority="high" onError={hideMissingDecoration} />
              <PerlaMonogram initials={initials} />
            </span>
            <img className="perla-pearl" src={perlaMedia + "biser.webp"} alt="" onError={hideMissingDecoration} />
          </span>
        </span>
        <span className="perla-open-label">{t.open}</span>
      </button>
      {isOpen && <video className="perla-warmup" aria-hidden="true" muted playsInline preload="auto">
        <FilmSources engraving={perlaEngraving(initials)} />
      </video>}
    </section>
  );
}
