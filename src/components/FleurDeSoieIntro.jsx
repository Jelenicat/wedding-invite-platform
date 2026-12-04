import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import "../styles/newintro.css";

const ASSETS = "/fleur-de-soie";
const OPENING_FALLBACK_MS = 1910;

const CYRILLIC = {
  dž: "џ", lj: "љ", nj: "њ",
  a: "а", b: "б", c: "ц", č: "ч", ć: "ћ", d: "д", đ: "ђ", e: "е",
  f: "ф", g: "г", h: "х", i: "и", j: "ј", k: "к", l: "л", m: "м",
  n: "н", o: "о", p: "п", r: "р", s: "с", š: "ш", t: "т", u: "у",
  v: "в", z: "з", ž: "ж",
};

export function fdsText(language, script, serbian, english, german) {
  if (language === "en") return english;
  if (language === "de") return german;
  if (script !== "cyrillic") return serbian;

  return serbian.replace(/dž|lj|nj|[a-zčćđšž]/giu, (match) => {
    const lower = match.toLowerCase();
    const letter = CYRILLIC[lower] || lower;
    return match[0] === lower[0] ? letter : letter.toUpperCase();
  });
}

export function fdsUrl(path) {
  return path ? `url(${JSON.stringify(path)})` : undefined;
}

const ICONS = {
  gathering: "gathering",
  guests: "gathering",
  church: "church",
  rings: "rings",
  civil: "rings",
  ceremony: "rings",
  groom: "rings",
  dinner: "dinner",
  restaurant: "dinner",
  vecera: "dinner",
  party: "party",
  cake: "cake",
  pin: "pin",
  travel: "travel",
  info: "info",
  calendar: "calendar",
  sound: "sound",
  muted: "muted",
  arrow: "arrow",
  check: "check",
};

export function FdsIcon({ name = "info", src, className = "" }) {
  const file = Object.hasOwn(ICONS, name) ? ICONS[name] : "info";
  return (
    <span
      className={`fds-icon ${className}`}
      style={{ "--fds-icon-image": fdsUrl(src || `${ASSETS}/icons/${file}.svg`) }}
      aria-hidden="true"
    />
  );
}

export function getFdsMonogram(brideName, groomName, custom) {
  if (typeof custom === "string") return custom;
  const initials = [brideName, groomName].map((name) => name?.match(/\p{L}/u)?.[0]);
  return initials.filter(Boolean).join(" · ").toUpperCase();
}

const ease = [0.22, 1, 0.36, 1];

export function FdsReveal({ as = "div", children, className, delay = 0 }) {
  const reduceMotion = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduceMotion ? false : { y: 16, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.22, margin: "0px 0px -38px 0px" }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.62, delay, ease }}
    >
      {children}
    </Tag>
  );
}

export function FdsInk({ children }) {
  const text = typeof children === "number" ? String(children) : children;
  if (typeof text !== "string" || !text) return children;

  return (
    <span className="fds-ink">
      <span className="fds-ink-base">{text}</span>
      <span className="fds-ink-white" data-fds-lettering={text} aria-hidden="true" />
    </span>
  );
}

function FdsPetals({ cardRef, phase, language }) {
  const imageId = `fds-ink-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const bloomRef = useRef(null);
  const imageRef = useRef(null);
  const masksRef = useRef(null);

  useLayoutEffect(() => {
    const card = cardRef.current;
    const root = card?.closest(".fds-root");
    const bloom = bloomRef.current;
    const image = imageRef.current;
    const masks = masksRef.current;
    if (phase !== "open" || !root || !bloom || !image || !masks) return;

    const svg = "http://www.w3.org/2000/svg";
    const photo = new Image();
    const activeMasks = new Map();
    let maskCount = 0;
    let source = "";
    let imageWidth;
    let imageHeight;
    let frame = 0;
    let movingUntil = 0;

    function updateMasks() {
      const current = new Set(card.querySelectorAll(".fds-ink-white"));
      for (const [element, { mask }] of activeMasks) {
        if (current.has(element)) continue;
        mask.remove();
        activeMasks.delete(element);
      }
      for (const element of current) {
        if (activeMasks.has(element)) continue;
        const mask = document.createElementNS(svg, "mask");
        const reference = document.createElementNS(svg, "use");
        const maskId = `${imageId}-${maskCount++}`;
        mask.id = maskId;
        mask.setAttribute("maskUnits", "objectBoundingBox");
        mask.setAttribute("x", "0");
        mask.setAttribute("y", "0");
        mask.setAttribute("width", "1");
        mask.setAttribute("height", "1");
        reference.setAttribute("href", `#${imageId}`);
        mask.append(reference);
        masks.append(mask);
        element.style.setProperty("--fds-ink-mask", `url("#${maskId}")`);
        activeMasks.set(element, { mask, reference });
      }
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(paint);
    }

    function followMotion() {
      movingUntil = performance.now() + 1200;
      schedule();
    }

    function paint(now) {
      frame = 0;
      const style = getComputedStyle(bloom);
      const url = style.backgroundImage.match(/^url\(["']?(.*?)["']?\)$/)?.[1] || "";
      if (url !== source) {
        source = url;
        if (url) {
          photo.src = url;
          image.setAttribute("href", url);
        } else {
          photo.removeAttribute("src");
          image.removeAttribute("href");
        }
      }

      const hasPetals = source && photo.complete && photo.naturalWidth > 0 && Number(style.opacity) > 0.03;
      if (hasPetals) {
        const flower = bloom.getBoundingClientRect();
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        const candidates = [...activeMasks.keys()].map((element) => [element, element.getBoundingClientRect()]);
        const scale = Math.min(parseFloat(style.width) / photo.naturalWidth, parseFloat(style.height) / photo.naturalHeight);
        const width = photo.naturalWidth * scale;
        const height = photo.naturalHeight * scale;
        const matrix = new DOMMatrixReadOnly(style.transform === "none" ? undefined : style.transform);
        const { a, b, c, d } = matrix;

        // Align each text mask with the rotated, centered background image.
        const x = flower.left + (flower.width - a * width - c * height) / 2;
        const y = flower.top + (flower.height - b * width - d * height) / 2;

        if (width !== imageWidth || height !== imageHeight) {
          image.setAttribute("width", width);
          image.setAttribute("height", height);
          imageWidth = width;
          imageHeight = height;
        }
        for (const [element, box] of candidates) {
          const visible = box.width > 0 && box.height > 0 &&
            box.right > 0 && box.left < viewportWidth && box.bottom > 0 && box.top < viewportHeight &&
            box.right > flower.left && box.left < flower.right && box.bottom > flower.top && box.top < flower.bottom;
          element.toggleAttribute("data-fds-petals-visible", visible);
          if (!visible) continue;

          const record = activeMasks.get(element);
          const transform = `matrix(${a} ${b} ${c} ${d} ${x - box.left} ${y - box.top})`;
          if (record.transform !== transform) {
            record.reference.setAttribute("transform", transform);
            record.transform = transform;
          }
        }
      } else {
        for (const element of activeMasks.keys()) element.removeAttribute("data-fds-petals-visible");
      }

      if (now < movingUntil) schedule();
    }

    const stateObserver = new MutationObserver(followMotion);
    stateObserver.observe(root, { attributes: true, attributeFilter: ["data-fds-scene", "data-fds-palette"] });
    const contentObserver = new MutationObserver((records) => {
      const inkChanged = records.some(({ addedNodes, removedNodes }) =>
        [...addedNodes, ...removedNodes].some((node) => node.nodeType === Node.ELEMENT_NODE &&
          (node.matches(".fds-ink-white") || node.querySelector(".fds-ink-white"))));
      if (inkChanged) {
        updateMasks();
        followMotion();
      }
    });
    contentObserver.observe(card, { childList: true, subtree: true });
    const resizeObserver = window.ResizeObserver ? new ResizeObserver(followMotion) : null;
    resizeObserver?.observe(card);
    photo.addEventListener("load", followMotion);
    document.fonts?.addEventListener("loadingdone", followMotion);
    window.addEventListener("scroll", followMotion, { capture: true, passive: true });
    window.addEventListener("resize", followMotion, { passive: true });
    updateMasks();
    followMotion();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", followMotion, true);
      window.removeEventListener("resize", followMotion);
      photo.removeEventListener("load", followMotion);
      document.fonts?.removeEventListener("loadingdone", followMotion);
      resizeObserver?.disconnect();
      stateObserver.disconnect();
      contentObserver.disconnect();
      for (const element of activeMasks.keys()) {
        element.style.removeProperty("--fds-ink-mask");
        element.removeAttribute("data-fds-petals-visible");
      }
      masks.replaceChildren();
    };
  }, [cardRef, phase, language, imageId]);

  return (
    <>
      <svg className="fds-ink-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <image id={imageId} ref={imageRef} preserveAspectRatio="none" />
          <g ref={masksRef} />
        </defs>
      </svg>
      <div className="fds-scene-petals">
        <div className="fds-scene-bloom" ref={bloomRef} />
      </div>
    </>
  );
}

function FdsLanguageSwitcher({ controls }) {
  const { language, script, onLanguageChange, showLanguageSwitcher, languages = [], languageLabels = {} } =
    controls;
  const t = (sr, en, de) => fdsText(language, script, sr, en, de);
  if (!showLanguageSwitcher) return null;
  return (
    <div className="fds-controls">
      <div className="fds-languages" role="group" aria-label={t("Jezik", "Language", "Sprache")}>
        {[...new Set(languages)].map((lang) => (
          <button
            type="button"
            key={lang}
            aria-pressed={language === lang}
            lang={lang}
            onClick={() => onLanguageChange?.(lang)}
          >
            {languageLabels[lang] || lang.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
}

const MOBILE_SCENE_QUERY = "(max-width: 699px), (hover: none) and (pointer: coarse)";

function useStaticFloralScene() {
  const [staticScene, setStaticScene] = useState(
    () => typeof window !== "undefined" && window.matchMedia(MOBILE_SCENE_QUERY).matches
  );

  useEffect(() => {
    const query = window.matchMedia(MOBILE_SCENE_QUERY);
    const update = () => setStaticScene(query.matches);
    query.addEventListener("change", update);
    update();
    return () => query.removeEventListener("change", update);
  }, []);

  return staticScene;
}

export function FleurDeSoieStage({
  Intro = FleurDeSoieIntro,
  Invitation,
  introProps,
  invitationProps,
}) {
  const [phase, setPhase] = useState("closed");
  const [chapter, setChapter] = useState("cover");
  const staticScene = useStaticFloralScene();
  const cardRef = useRef(null);
  const headingRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const settings = introProps.details?.fleurDeSoie || {};
  const palette = settings.palette || "burgundy";
  const assets = {
    ...settings.assets,
    ...settings.assetsByPalette?.[palette],
  };

  function openInvitation() {
    if (phase !== "closed") return;
    introProps.onStartMusic?.();
    setPhase(reduceMotion ? "open" : "opening");
  }

  const finishOpening = useCallback(() => {
    setPhase((current) => current === "opening" ? "open" : current);
  }, []);

  useEffect(() => {
    if (phase !== "opening") return;
    if (reduceMotion) {
      setPhase("open");
      return;
    }
    const timer = window.setTimeout(finishOpening, OPENING_FALLBACK_MS);
    return () => window.clearTimeout(timer);
  }, [phase, reduceMotion, finishOpening]);

  useLayoutEffect(() => {
    if (phase === "closed" && window.scrollY > 0) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    if (phase === "open") headingRef.current?.focus({ preventScroll: true });
  }, [phase]);

  useEffect(() => {
    if (phase !== "open" || staticScene || !window.IntersectionObserver) return;
    const panels = [...(cardRef.current?.querySelectorAll("[data-fds-chapter]") || [])];
    const footer = cardRef.current?.querySelector("footer[data-fds-chapter]");
    const inFocus = new Set();
    let atEnd = false;
    let observer;

    function update() {
      if (atEnd) {
        setChapter("closing");
        return;
      }
      const point = window.innerHeight * 0.48;
      let closest;
      let distance = Infinity;
      for (const panel of inFocus) {
        const { top, bottom } = panel.getBoundingClientRect();
        const nextDistance = Math.max(top - point, point - bottom, 0);
        if (nextDistance < distance) {
          closest = panel;
          distance = nextDistance;
        }
      }
      if (closest) setChapter(closest.dataset.fdsChapter);
    }

    function observe() {
      observer?.disconnect();
      inFocus.clear();
      const height = window.innerHeight;

      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) inFocus.add(entry.target);
          else inFocus.delete(entry.target);
        }
        update();
      }, { rootMargin: `-${Math.round(height * 0.43)}px 0px -${Math.round(height * 0.47)}px 0px` });

      panels.forEach((panel) => observer.observe(panel));
    }

    const endObserver = new IntersectionObserver(([entry]) => {
      atEnd = entry.intersectionRatio >= 0.95;
      update();
    }, { threshold: 0.95 });
    if (footer) endObserver.observe(footer);
    observe();
    window.addEventListener("resize", observe, { passive: true });
    return () => {
      observer?.disconnect();
      endObserver.disconnect();
      window.removeEventListener("resize", observe);
    };
  }, [phase, invitationProps.language, staticScene]);

  const locale = !introProps.language || introProps.language === "sr"
    ? introProps.script === "cyrillic" ? "sr-Cyrl" : "sr-Latn"
    : introProps.language;

  return (
    <div
      className="fds-root"
      data-fds-palette={palette}
      data-fds-phase={phase}
      data-fds-scene={phase === "open" ? (staticScene ? "cover" : chapter) : phase}
      data-fds-pocket-face={assets.pocketFace || assets.pocket ? "" : undefined}
      lang={locale}
      style={{
        "--fds-bloom": fdsUrl(assets.bloom),
        "--fds-silk": fdsUrl(assets.coverImage || assets.silk || invitationProps.backgroundImage),
        "--fds-envelope-flap-image": fdsUrl(assets.flap),
        "--fds-envelope-pocket-image": fdsUrl(assets.pocket),
        "--fds-envelope-pocket-inset": assets.pocket ? "45.9% 0 0" : undefined,
        "--fds-envelope-face-image": fdsUrl(assets.pocketFace),
        "--fds-stamp": fdsUrl(assets.stamp),
        "--fds-bloom-filter": assets.bloomFilter === "none" ? "brightness(1)" : assets.bloomFilter,
        "--fds-silk-filter": assets.silkFilter === "none" ? "brightness(1)" : assets.silkFilter,
      }}
    >
      <div className="fds-scene" aria-hidden="true">
        <div className="fds-scene-satin" />
        {!staticScene && <FdsPetals cardRef={cardRef} phase={phase} language={invitationProps.language} />}
      </div>
      <div ref={cardRef} className="fds-card-layer" aria-hidden={phase !== "open"} inert={phase !== "open"}>
        <Invitation {...invitationProps} headingRef={headingRef} />
      </div>
      {phase !== "open" && <Intro {...introProps} phase={phase} onOpen={openInvitation} onEnter={finishOpening} />}
      <FdsLanguageSwitcher controls={introProps} />
    </div>
  );
}

export default function FleurDeSoieIntro({
  brideName,
  groomName,
  introText,
  details = {},
  script = "latin",
  language = "sr",
  phase = "closed",
  onOpen,
  onEnter,
}) {
  const settings = details.fleurDeSoie || {};
  const t = (sr, en, de) => fdsText(language, script, sr, en, de);
  const monogram = getFdsMonogram(brideName, groomName, settings.monogram);
  const introTitle = settings.introTitle || t("Koverta za venčanje", "Wedding envelope", "Hochzeitsumschlag");
  const openLabel = settings.openLabel || t("Otvori pozivnicu", "Open invitation", "Einladung öffnen");
  const closed = phase === "closed";

  return (
    <section className="fds-intro" aria-label={introTitle}>
      <button type="button" className="fds-envelope-button" aria-label={openLabel} onClick={onOpen} aria-disabled={!closed}>
        <span className="fds-envelope" aria-hidden="true">
          <span
            className="fds-envelope-lower"
            onAnimationEnd={(event) => {
              if (event.target === event.currentTarget && event.animationName === "fds-envelope-pocket-open") onEnter?.();
            }}
          >
            <span className="fds-envelope-pocket" />
          </span>
          <span className="fds-envelope-flap">
            <span className="fds-flap-front" />
            <span className="fds-seal">
              {settings.stampMonogram && <span className="fds-seal-monogram">{monogram}</span>}
            </span>
          </span>
        </span>
        <span className="fds-intro-copy">
          <span className="fds-intro-cta">{openLabel}</span>
          {introText && <span className="fds-intro-note">{introText}</span>}
        </span>
      </button>
    </section>
  );
}
