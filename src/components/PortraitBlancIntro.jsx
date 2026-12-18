import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import AdriaticaIntro from "./AdriaticaIntro.jsx";
import { PortraitBlancFrameTransfer, PortraitBlancInitials, PortraitBlancRingTrace } from "./PortraitBlancGoldTransition.jsx";
import "../styles/newintro.css";

function drawVideoFrame(video, canvas) {
  const { readyState, videoWidth, videoHeight } = video;
  if (!canvas || readyState < video.HAVE_CURRENT_DATA || !videoWidth || !videoHeight) return false;

  const context = canvas.getContext("2d");
  if (!context) return false;

  const scale = Math.min(1, 1920 / Math.max(videoWidth, videoHeight));
  const width = Math.max(1, Math.round(videoWidth * scale));
  const height = Math.max(1, Math.round(videoHeight * scale));
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }

  try {
    context.drawImage(video, 0, 0, width, height);
    return true;
  } catch {
    return false;
  }
}

export default function PortraitBlancIntro({
  brideName,
  groomName,
  videoSrc,
  image,
  details = {},
  onStartMusic,
  children,
}) {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [playback, setPlayback] = useState("waiting");
  const [buffering, setBuffering] = useState(true);
  const [hasFinalFrame, setHasFinalFrame] = useState(false);
  const [scrollCueHidden, setScrollCueHidden] = useState(false);
  const coverRef = useRef(null);
  const videoRef = useRef(null);
  const frameRef = useRef(null);
  const frameTimeRef = useRef(0);
  const filmFinishedRef = useRef(false);
  const letterRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const options = details.portraitBlanc;
  const variant = options?.variant === "gold" ? "gold" : "silver";
  const hasFilm = Boolean(videoSrc) && !reducedMotion;
  const showVideo = hasFilm && playback !== "failed" && playback !== "ended";
  const canRead = envelopeOpened && !showVideo;
  const showRingTrace = variant === "gold" && playback === "ended" && hasFinalFrame && !reducedMotion;
  const names = [brideName, groomName].map((name) => name?.trim()).filter(Boolean);
  const initials = names.map((name) => Array.from(name)[0].toLocaleUpperCase("sr-Latn"));

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    if (envelopeOpened) coverRef.current?.focus({ preventScroll: true });
  }, [envelopeOpened]);

  useEffect(() => {
    if (!canRead) return;

    const updateScrollCue = () => setScrollCueHidden(window.scrollY > 4);
    updateScrollCue();
    window.addEventListener("scroll", updateScrollCue, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollCue);
  }, [canRead]);

  const playFilm = useCallback((manual = false) => {
    if (filmFinishedRef.current) return;

    const video = videoRef.current;
    if (!video || video.error) {
      setPlayback("failed");
      return;
    }

    setPlayback("waiting");
    setBuffering(true);
    video.muted = true;
    video.play().catch((error) => {
      if (videoRef.current !== video || filmFinishedRef.current) return;

      const next = !manual && error.name === "NotAllowedError" ? "blocked" : "failed";
      setPlayback((state) => state === "waiting" ? next : state);
    });
  }, []);

  useEffect(() => {
    if (envelopeOpened && showVideo) playFilm();
  }, [envelopeOpened, showVideo, playFilm]);

  useEffect(() => {
    if (!envelopeOpened || !showVideo || !buffering || playback === "blocked") {
      return;
    }

    const timer = window.setTimeout(() => {
      if (filmFinishedRef.current) return;
      videoRef.current?.pause();
      setPlayback("failed");
    }, 12000);

    return () => window.clearTimeout(timer);
  }, [envelopeOpened, showVideo, buffering, playback]);

  const rememberFrame = (video) => {
    const time = video.currentTime;
    if (time <= 0 || time < frameTimeRef.current) return;

    if (drawVideoFrame(video, frameRef.current)) frameTimeRef.current = time;
  };

  const finishFilm = ({ currentTarget: video }) => {
    if (filmFinishedRef.current) return;

    filmFinishedRef.current = true;
    rememberFrame(video);
    setHasFinalFrame(frameTimeRef.current > 0);
    video.pause();
    setBuffering(false);
    setPlayback("ended");
  };

  const showLetter = () => {
    const letter = letterRef.current;
    letter?.focus({ preventScroll: true });
    letter?.scrollIntoView({
      block: "start",
      behavior: reducedMotion ? "instant" : "smooth",
    });
  };

  return (
    <main className="portrait-blanc" data-variant={variant} lang="sr-Latn">
      <section
        ref={coverRef}
        className="pb-cover"
        data-letter-ready={canRead}
        data-playback={playback}
        data-ring-trace={showRingTrace ? "true" : undefined}
        tabIndex={-1}
        aria-label={names.join(" i ") || "Pozivnica"}
        style={{ "--pb-video-position": options?.videoPosition }}
      >
        {(showVideo || playback === "ended") && (
          <canvas ref={frameRef} className="pb-cover-frame" aria-hidden="true" />
        )}
        {showVideo && (
          <video
            ref={videoRef}
            className="pb-cover-video"
            data-playback={playback}
            src={videoSrc}
            muted
            playsInline
            loop={false}
            preload="auto"
            aria-hidden="true"
            onPlay={(event) => {
              if (filmFinishedRef.current) event.currentTarget.pause();
            }}
            onPlaying={() => {
              if (filmFinishedRef.current) return;
              setPlayback("playing");
              setBuffering(false);
            }}
            onWaiting={() => {
              if (!filmFinishedRef.current) setBuffering(true);
            }}
            onTimeUpdate={({ currentTarget: video }) => {
              if (video.duration - video.currentTime <= 0.4) rememberFrame(video);
            }}
            onEnded={finishFilm}
            onError={() => {
              if (!filmFinishedRef.current) setPlayback("failed");
            }}
          />
        )}
        <div className="pb-cover-shade" aria-hidden="true" />
        <div className="pb-cover-paper-fade" aria-hidden="true" />
        {showRingTrace && (
          <PortraitBlancRingTrace coverRef={coverRef} frameRef={frameRef} ringOrigin={options?.ringOrigin} />
        )}

        {envelopeOpened && playback === "blocked" && !canRead && (
          <button
            className="pb-cover-play"
            type="button"
            onClick={() => {
              coverRef.current?.focus({ preventScroll: true });
              playFilm(true);
            }}
          >
            Pusti snimak
          </button>
        )}

        {canRead && (
          <div className="pb-cover-overlay">
            <div className="pb-cover-monogram" aria-hidden="true">
              <img className="pb-cover-ornament" src="/images/portrait-blanc/monogram-srebro.webp" alt="" />
              <PortraitBlancInitials initials={initials} />
            </div>
            <button
              type="button"
              className="pb-cover-scroll"
              data-scrolled={scrollCueHidden}
              aria-controls="portrait-blanc-letter"
              onClick={showLetter}
            >
              Listaj dalje
              <img src="/icons/portrait-blanc/down.svg" alt="" width="20" height="20" />
            </button>
          </div>
        )}

        {!envelopeOpened && (
          <div className="adriatica pb-envelope">
            <AdriaticaIntro
              brideName={brideName}
              groomName={groomName}
              overCover
              onStartMusic={onStartMusic}
              onEnter={() => setEnvelopeOpened(true)}
            />
          </div>
        )}
      </section>

      {canRead && (
        <div id="portrait-blanc-letter" className="pb-letter" ref={letterRef} tabIndex={-1}>
          {children}
        </div>
      )}
      {showRingTrace && image && (
        <PortraitBlancFrameTransfer
          coverRef={coverRef}
          letterRef={letterRef}
          image={image}
          photoPosition={options?.photoPosition}
          initials={initials}
        />
      )}
    </main>
  );
}
