import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import "../styles/newcard.css";
import "../styles/newintro.css";

const perlaMedia = "/images/perla/";

function perlaInitials(bride, groom, groomFirst) {
  const names = groomFirst ? [groom, bride] : [bride, groom];
  return names.map((name) => {
    const letters = Array.from(String(name || "").trim().normalize("NFC"));
    return letters[0]?.toLocaleUpperCase() || "";
  });
}

// Neutralni film: inicijali se dodaju kao SVG, bez unapred snimljenog &.
function perlaFilm(format = "mp4") {
  return "/videos/perla/reljef." + format;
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

// Ručno oblikovani vektorski monogram LT (nije slika niti font).
// Svako slovo zadržava svoju klasu zbog postojeće animacije filma.
function PerlaArtLT() {
  return (
    <>
      <g className="perla-letter-a">
        {/* Kaligrafsko L: tanki ulaz, široki potez i završna petlja. */}
        <path d="M 137 119 C 145 108 146 97 138 94 C 128 90 118 100 112 113 C 104 130 99 145 89 157 C 82 166 74 169 69 165 C 65 161 70 156 78 156 C 90 155 103 163 119 169 C 132 174 143 176 153 169 C 147 178 134 181 119 175 C 101 168 89 159 78 159 C 72 159 69 162 72 164 C 76 166 83 161 91 148 C 99 135 105 115 116 102 C 124 92 135 88 141 93 C 150 99 146 111 137 119 Z" />
      </g>
      <g className="perla-letter-b">
        {/* T se nadovezuje na završni potez L, bez dodatnih simbola. */}
        <path d="M 111 178 C 105 175 107 168 113 163 C 124 154 143 153 161 154 C 178 155 191 158 196 150 C 194 162 180 163 163 160 C 141 156 123 157 114 165 C 108 170 108 175 111 178 Z" />
        <path d="M 168 158 C 157 166 152 179 145 191 C 135 210 124 221 111 221 C 100 221 94 214 96 204 C 97 200 99 197 101 195 C 96 207 101 217 111 217 C 121 217 129 204 137 189 C 144 175 152 163 162 158 Z" />
      </g>
    </>
  );
}

function PerlaEnvelopeFinish({ id, customLT }) {
  return (
    <>
      <filter id={id} x="-25%" y="-25%" width="150%" height="150%" colorInterpolationFilters="sRGB">
        <feGaussianBlur in="SourceAlpha" stdDeviation=".4" result="soft" />
        <feOffset in="soft" dx=".75" dy=".95" result="lit" />
        <feFlood floodColor="#fffdf5" floodOpacity={customLT ? ".85" : ".96"} result="lightColor" />
        <feComposite in="lightColor" in2="lit" operator="in" result="highlight" />
        <feOffset in="soft" dx="-.4" dy="-.55" result="shade" />
        <feFlood floodColor={customLT ? "#a99b86" : "#84755e"} floodOpacity={customLT ? ".30" : ".50"} result="shadowColor" />
        <feComposite in="shadowColor" in2="shade" operator="in" result="shadow" />
        <feMerge>
          <feMergeNode in="highlight" />
          <feMergeNode in="shadow" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <linearGradient id={`${id}-ink`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={customLT ? "#d8cfbd" : "#b6a78e"} />
        <stop offset=".55" stopColor={customLT ? "#cfc4b1" : "#a99a81"} />
        <stop offset="1" stopColor={customLT ? "#ded5c5" : "#beb19a"} />
      </linearGradient>
    </>
  );
}

// Svetlost dolazi odozgo sleva: unutrašnja ivica je tamna, a donji rub hvata svetlo.
function PerlaEngraving({ id, small }) {
  return (
    <>
      <linearGradient id={`${id}-ink`} x1="0%" y1="0%" x2="75%" y2="100%">
        <stop offset="0%" stopColor="#b9a995" />
        <stop offset="34%" stopColor="#dbd0bf" />
        <stop offset="66%" stopColor={small ? "#baaa91" : "#cabea9"} />
        <stop offset="100%" stopColor="#dfd5c5" />
      </linearGradient>
      <filter id={id} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
        <feGaussianBlur in="SourceAlpha" stdDeviation=".44" result="edge" />
        <feOffset in="edge" dx={small ? 1.1 : .72} dy={small ? 1.5 : 1.05} result="rim" />
        <feComposite in="rim" in2="SourceAlpha" operator="out" result="outerLip" />
        <feFlood floodColor="#fffdf3" result="light" />
        <feComposite in="light" in2="outerLip" operator="in" result="litLip" />

        <feOffset in="edge" dx={small ? 1.35 : .95} dy={small ? 1.85 : 1.32} result="inset" />
        <feComposite in="SourceAlpha" in2="inset" operator="out" result="cut" />
        <feFlood floodColor="#746553" floodOpacity=".87" result="shade" />
        <feComposite in="shade" in2="cut" operator="in" result="innerShadow" />

        <feOffset in="edge" dx="-.48" dy="-.65" result="opposite" />
        <feComposite in="SourceAlpha" in2="opposite" operator="out" result="lowerWall" />
        <feFlood floodColor="#fff8e9" floodOpacity=".67" result="reflectedLight" />
        <feComposite in="reflectedLight" in2="lowerWall" operator="in" result="innerLight" />
        <feMerge>
          <feMergeNode in="litLip" />
          <feMergeNode in="SourceGraphic" />
          <feMergeNode in="innerShadow" />
          <feMergeNode in="innerLight" />
        </feMerge>
      </filter>
    </>
  );
}

export function PerlaMonogram({ initials, engraving }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [first, second] = initials;
  if (!first && !second) return null;
  const pair = Boolean(first && second);
  const customLT = first === "L" && second === "T";
  // ML: zbijeni kaligrafski monogram, sa malim razmakom između poteza.
  // Iste koordinate na koverti, filmu i završnom ornamentu.
  const customML = first === "M" && second === "L";
  return (
    <svg className="perla-letters" viewBox="0 0 263 320" aria-hidden="true" focusable="false">
      <defs>
        {engraving
          ? <PerlaEngraving id={id} small={engraving === "small"} />
          : <PerlaEnvelopeFinish id={id} customLT={customLT} />}
      </defs>
      <g fill={`url(#${id}-ink)`} filter={`url(#${id})`} opacity={engraving ? .92 : 1}>
        {customLT ? (
          <g transform={`translate(131.5 160) scale(${engraving === "small" ? .80 : .72}) translate(-131.5 -156.5)`}>
            <PerlaArtLT />
          </g>
        ) : (
          <g textAnchor="middle" fontWeight="400"
            style={{ fontFamily: "var(--perla-script, cursive)", fontStyle: "var(--perla-script-style, normal)" }}>
            {/* Ostali parovi: automatski, kompaktni inicijali bez &. */}
            {first && <text className="perla-letter-a" x={customML ? 115 : pair ? 116 : 131.5}
              y={customML ? 156 : pair ? 157 : 184} fontSize={pair ? 82 : 88}>{first}</text>}
            {second && <text className="perla-letter-b" x={customML ? 148 : pair ? 146 : 131.5}
              y={customML ? 191 : pair ? 185 : 184} fontSize={pair ? 82 : 88}>{second}</text>}
          </g>
        )}
      </g>
    </svg>
  );
}

export function PerlaMonogramFilm({
  brideName, groomName, groomFirst, language, script, finished, finish, scroll, sectionId,
}) {
  const t = introText(language, script);
  const initials = perlaInitials(brideName, groomName, groomFirst);
  const film = useRef(null);
  const letters = useRef(null);
  const stage = useRef(null);
  const source = perlaFilm();
  const [cueHidden, setCueHidden] = useState(false);
  const [filmFallback, setFilmFallback] = useState(false);
  const completed = useRef(false);

  // CSS završava otkrivanje drugog inicijala na približno 3.47 s;
  // dodatnih ~0.3 s ostavlja prostor za postojeći opacity transition.
  const cueTime = 3.8;

  function completeFilm() {
    if (completed.current) return;
    completed.current = true;
    finish();
  }

  function videoUnavailable() {
    setFilmFallback(true);
    completeFilm();
  }

  useLayoutEffect(() => { window.scrollTo(0, 0); stage.current?.focus({ preventScroll: true }); }, []);
  // Perla: tekst i strelica nestaju pri prvom skrolovanju nadole.
  // Mesto u grid-u ostaje rezervisano, tako da se monogram ne pomera.
  useEffect(() => {
    if (!finished || cueHidden || !stage.current) return;
    const initialTop = stage.current.getBoundingClientRect().top;
    const hideOnScroll = () => {
      const top = stage.current?.getBoundingClientRect().top;
      if (window.scrollY > 8 || (top != null && top < initialTop - 8)) {
        setCueHidden(true);
      }
    };
    window.addEventListener("scroll", hideOnScroll, { passive: true, capture: true });
    hideOnScroll();
    return () => window.removeEventListener("scroll", hideOnScroll, true);
  }, [finished, cueHidden]);

  useEffect(() => {
    const video = film.current;
    if (finished || filmFallback || !video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) { videoUnavailable(); return; }
    let active = true;
    let timer;
    function unavailable() {
      if (!active) return;
      videoUnavailable();
    }
    function progress() {
      clearTimeout(timer);
      timer = window.setTimeout(unavailable, 3500);
      const time = video.currentTime;
      letters.current?.style.setProperty("--perla-write", time.toFixed(3));
      // Otključaj sadržaj i natpis čim su inicijali potpuno vidljivi.
      // Video ostaje u DOM-u, nastavlja do kraja i zadržava poslednji kadar.
      if (time >= cueTime) completeFilm();
    }
    function change(e) { if (e.matches && active) videoUnavailable(); }
    video.addEventListener("timeupdate", progress);
    motion.addEventListener("change", change);
    progress();
    video.muted = true;
    video.play()?.catch((e) => {
      if (!active || e.name === "AbortError") return;
      if (e.name === "NotAllowedError") videoUnavailable();
      else unavailable();
    });
    return () => {
      active = false;
      clearTimeout(timer);
      video.removeEventListener("timeupdate", progress);
      motion.removeEventListener("change", change);
    };
  }, [source, finished, filmFallback, finish]);
  return (
    <section className="perla-film" ref={stage} tabIndex={-1} aria-label={[t.film, initials.filter(Boolean).join(" ")].join(" · ")}>
      <div className="perla-film-art" aria-hidden="true"
        style={filmFallback ? { maskImage: "none", WebkitMaskImage: "none" } : undefined}>
        {!filmFallback && (
          <video key={source} className="perla-film-frame" ref={film} autoPlay muted playsInline preload="auto"
            disablePictureInPicture onEnded={completeFilm}
            onError={(e) => { if (e.target === e.currentTarget) videoUnavailable(); }}>
            <source src={source} type="video/mp4" />
            <source src={perlaFilm("webm")} type="video/webm" onError={videoUnavailable} />
          </video>
        )}
        {/* Isti SVG i isti položaj tokom celog filma i nakon završetka. */}
        <div className="perla-film-type" ref={letters} data-finished={finished || filmFallback}>
          {filmFallback && <img className="perla-film-frame" src={perlaMedia + "ornament.webp"} alt="" style={{ objectFit: "fill" }} />}
          <PerlaMonogram initials={initials} engraving="large" />
        </div>
      </div>
      {finished && <button type="button" className="perla-next" aria-controls={sectionId}
        disabled={cueHidden} aria-hidden={cueHidden || undefined}
        style={{
          transition: typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "opacity .22s ease, visibility .22s",
          ...(cueHidden ? { animation: "none", opacity: 0, visibility: "hidden", pointerEvents: "none" } : {}),
        }}
        onClick={() => { setCueHidden(true); scroll?.(); }}>
        <span className="perla-cue-label">{t.next}</span>
        <svg viewBox="0 0 30 20" aria-hidden="true" focusable="false">
          <path d="M15 2v14m-5-5 5 5 5-5" />
        </svg>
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
  // Jedna visina spoja za poklopac, biser i SVG pregibe.
  // Inline geometrija ima prednost nad prethodnim CSS override-ima.
  const flapHeight = 75;
  const seamY = flapHeight * 10;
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
            <path d={`M-4 1004 500 ${seamY} 1004 1004`} vectorEffect="non-scaling-stroke" />
            <path d={`M-4 1005.4 500 ${seamY + 1.4} 1004 1005.4`} vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="perla-hinge" style={{ height: `${flapHeight}%` }}>
            <span className="perla-flap-shadow"><span className="perla-flap" style={{ clipPath: "polygon(-24% -10%,124% -10%,50.55% 99.8%,50% 100%,49.45% 99.8%)" }} /></span>
            <span className="perla-emblem" style={{ top: "45%" }}>
              <img src={perlaMedia + "ornament.webp"} alt="" fetchPriority="high" />
              <PerlaMonogram initials={initials} engraving="large" />
            </span>
            <img className="perla-pearl" style={{ top: "100%" }} src={perlaMedia + "biser.webp"} alt="" />
          </span>
        </span>
        <span className="perla-open-label perla-cue-label">{t.open}</span>
      </button>
      {isOpen && <video className="perla-warmup" aria-hidden="true" muted playsInline preload="auto">
        <source src={perlaFilm()} type="video/mp4" /><source src={perlaFilm("webm")} type="video/webm" />
      </video>}
    </section>
  );
}
