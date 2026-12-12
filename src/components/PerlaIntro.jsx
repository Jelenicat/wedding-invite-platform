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
function PerlaEngraving({ id, small, fixedRegion = false }) {
  return (
    <>
      <linearGradient id={`${id}-ink`} x1="0%" y1="0%" x2="75%" y2="100%">
        <stop offset="0%" stopColor="#b9a995" />
        <stop offset="34%" stopColor="#dbd0bf" />
        <stop offset="66%" stopColor={small ? "#baaa91" : "#cabea9"} />
        <stop offset="100%" stopColor="#dfd5c5" />
      </linearGradient>
      <filter id={id} {...(fixedRegion
        ? { filterUnits: "userSpaceOnUse", x: 0, y: 0, width: 263, height: 320 }
        : { x: "-20%", y: "-20%", width: "140%", height: "140%" })} colorInterpolationFilters="sRGB">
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
          ? <PerlaEngraving id={id} small={engraving === "small"} fixedRegion={customML} />
          : <PerlaEnvelopeFinish id={id} customLT={customLT} />}
      </defs>
      <g fill={`url(#${id}-ink)`} filter={`url(#${id})`} opacity={engraving ? .92 : 1}>
        {customLT ? (
          <g transform={`translate(131.5 160) scale(${engraving === "small" ? .80 : .72}) translate(-131.5 -156.5)`}>
            <PerlaArtLT />
          </g>
        ) : customML ? (
          // Fiksni vektorski obrisi ML: M ima potez izvan nominalne širine fonta.
          // Safari više ne računa granice SVG filtera prema text advance širini.
          <g>
            <path className="perla-letter-a" d="M90.482 156.82Q87.94 156.82 85.644 155.385Q83.348 153.95 82.2 150.998Q81.79 149.932 81.626 148.743Q81.462 147.554 81.462 146.406Q81.462 145.258 81.872 145.258Q82.364 145.258 82.364 145.914Q82.364 149.768 84.291 151.736Q86.218 153.704 89.088 153.704Q91.958 153.704 94.623 152.064Q97.288 150.424 99.584 147.882Q103.356 143.782 105.98 139.559Q108.604 135.336 110.777 130.867Q112.95 126.398 115.164 121.56Q116.558 118.608 118.649 116.394Q120.74 114.18 123.692 113.36L123.774 113.278H119.264Q116.394 113.278 113.196 113.524Q109.998 113.77 107.415 114.59Q104.832 115.41 103.684 117.05Q102.946 118.116 102.946 119.51Q102.946 120.904 103.684 122.216Q104.422 123.528 105.57 124.102Q105.734 124.266 105.734 124.348Q105.734 124.512 105.365 124.717Q104.996 124.922 104.586 124.84Q103.93 124.43 102.946 123.487Q101.962 122.544 101.183 121.478Q100.404 120.412 100.158 119.674Q99.83 118.69 99.83 117.706Q99.83 115.738 101.265 114.508Q102.7 113.278 104.996 112.622Q107.292 111.966 109.957 111.679Q112.622 111.392 115.123 111.351Q117.624 111.31 119.428 111.31H128.284Q128.448 111.31 128.448 111.392Q128.448 111.638 127.915 112.089Q127.382 112.54 127.218 112.54Q125.168 112.95 124.184 114.713Q123.2 116.476 123.282 120.33Q123.282 120.33 123.323 122.134Q123.364 123.938 123.446 126.808Q123.528 129.678 123.61 132.958Q123.692 136.238 123.774 139.272Q123.856 142.306 123.938 144.356V144.848L152.392 114.836Q155.098 111.966 157.763 109.957Q160.428 107.948 163.298 108.194Q163.38 108.194 163.421 108.235Q163.462 108.276 163.462 108.276Q163.462 108.522 163.134 108.85Q162.806 109.178 162.396 109.26Q160.264 109.178 158.542 110.9Q156.82 112.622 155.344 115Q154.606 116.23 153.13 118.895Q151.654 121.56 149.809 125.168Q147.964 128.776 146.078 132.794Q144.192 136.812 142.593 140.666Q140.994 144.52 140.01 147.677Q139.026 150.834 139.026 152.802Q139.026 155.098 140.584 155.098Q141.24 155.098 141.978 154.77Q143.044 154.36 144.356 153.54Q145.668 152.72 146.734 151.654Q148.866 149.604 150.506 147.431Q152.146 145.258 152.474 144.93Q152.72 144.602 152.884 144.602Q153.212 144.602 153.212 145.094Q153.212 145.586 152.884 145.996Q152.228 146.816 150.67 148.825Q149.112 150.834 147.021 152.884Q144.93 154.934 142.552 156Q141.814 156.328 140.994 156.533Q140.174 156.738 139.354 156.738Q137.55 156.738 136.115 155.631Q134.68 154.524 134.68 151.9Q134.68 149.358 135.869 146.119Q137.058 142.88 138.575 139.805Q140.092 136.73 141.076 134.598Q142.142 132.384 143.782 128.94Q145.422 125.496 147.554 121.97L123.938 146.898Q123.856 147.554 123.364 148.169Q122.872 148.784 121.806 149.194Q121.232 149.44 120.248 150.506Q119.264 151.572 118.936 151.982Q118.936 152.064 118.69 152.064Q118.444 152.064 118.198 151.9Q117.952 151.736 118.034 151.654Q120.166 148.948 120.248 144.192L120.33 142.224Q120.494 138.78 120.576 134.967Q120.658 131.154 120.699 127.833Q120.74 124.512 120.74 122.421Q120.74 120.33 120.74 120.33Q120.74 118.362 121.314 116.886Q121.888 115.41 122.708 114.344Q121.314 115.41 120.002 116.886Q118.69 118.362 117.788 120.166Q116.558 122.708 115 126.726Q113.442 130.744 111.433 135.254Q109.424 139.764 107.005 144.069Q104.586 148.374 101.634 151.49Q99.584 153.704 96.427 155.262Q93.27 156.82 90.482 156.82Z" />
            <path className="perla-letter-b" d="M126.229 191.574Q126.147 191.656 126.065 191.656Q125.819 191.656 125.819 190.918Q125.819 190.426 126.106 189.893Q126.393 189.36 127.213 189.278Q129.509 189.114 131.559 187.72Q133.609 186.326 135.167 184.399Q136.725 182.472 137.381 180.75L144.925 161.89Q146.483 158.036 148.492 154.428Q150.501 150.82 153.658 148.524Q156.815 146.228 161.653 146.228Q163.539 146.228 165.466 146.679Q167.393 147.13 168.705 148.114Q170.017 149.098 170.017 150.902Q170.017 151.148 170.017 151.394Q170.017 151.64 169.935 151.886Q169.689 153.198 168.5 154.51Q167.311 155.822 166.655 157.79Q166.573 158.364 165.917 158.364Q165.343 158.364 165.671 157.626Q166.327 156.642 166.696 155.289Q167.065 153.936 167.065 152.542Q167.065 150.41 166.081 148.77Q165.097 147.13 162.719 147.13Q160.587 147.13 158.373 148.36Q156.159 149.59 154.519 152.624L139.349 180.586Q137.217 184.522 135.454 186.203Q133.691 187.884 132.543 188.294H152.305Q156.241 188.294 159.603 188.048Q162.965 187.802 163.703 186.818Q164.523 185.67 164.523 184.358Q164.523 182.308 162.309 181.324Q162.063 181.16 162.063 180.996Q162.063 180.832 162.268 180.668Q162.473 180.504 162.801 180.668Q163.539 180.996 164.564 182.103Q165.589 183.21 166.491 184.481Q167.393 185.752 167.639 186.49Q167.885 187.228 167.885 187.966Q167.885 191.328 162.063 191.328Q157.471 191.328 152.223 191Q146.975 190.672 141.85 190.262Q136.725 189.852 132.215 189.688Q130.493 189.524 128.812 190.139Q127.131 190.754 126.229 191.574Z" />
          </g>
        ) : (
          <g textAnchor="middle" fontWeight="400"
            style={{ fontFamily: "var(--perla-script, cursive)", fontStyle: "var(--perla-script-style, normal)" }}>
            {/* Ostali parovi: automatski, kompaktni inicijali bez &. */}
            {first && <text className="perla-letter-a" x={pair ? 116 : 131.5}
              y={pair ? 157 : 184} fontSize={pair ? 82 : 88}>{first}</text>}
            {second && <text className="perla-letter-b" x={pair ? 146 : 131.5}
              y={pair ? 185 : 184} fontSize={pair ? 82 : 88}>{second}</text>}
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
    const initialScroll = window.scrollY;
    const hideOnScroll = () => {
      const top = stage.current?.getBoundingClientRect().top;
      if (window.scrollY > initialScroll + 8 || (top != null && top < initialTop - 8)) {
        setCueHidden(true);
      }
    };
    window.addEventListener("scroll", hideOnScroll, { passive: true, capture: true });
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
            <span className="perla-pearl" style={{ top: "100%", aspectRatio: "1 / 1" }}>
              <img src={perlaMedia + "biser.webp"} alt="" style={{
                display: "block", width: "100%", height: "100%", objectFit: "contain",
                clipPath: "circle(48% at 50% 50%)", WebkitClipPath: "circle(48% at 50% 50%)",
              }} />
            </span>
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
