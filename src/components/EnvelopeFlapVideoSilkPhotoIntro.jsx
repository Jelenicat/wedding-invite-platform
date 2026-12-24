import { useEffect, useRef, useState } from "react";
import EnvelopeFlapIntro from "./EnvelopeFlapIntro";
import "../styles/envelope-flap-video-silk-photo.css";

const INITIALS_DURATION_MS = 2500;
const VIDEO_WAIT_MS = 10000;
const KATARINA_STEFAN_FRAME = "/images/katarina-stefan/monogram-frame.webp";
const MONOGRAM_BEFORE_PAPER_FADE_MS = 3350;
const PAPER_FADE_MS = 650;

function firstInitial(name) {
  return Array.from(name?.trim() || "")[0]?.toLocaleUpperCase("sr-Latn") || "";
}

export default function EnvelopeFlapVideoSilkPhotoIntro({
  brideName,
  groomName,
  videoSrc,
  backgroundImage,
  details = {},
  slug,
  script,
  language,
  onEnter,
  onStartMusic,
}) {
  const isKatarinaStefan = slug === "katarina-stefan";
  const videoRef = useRef(null);
  const videoRequested = useRef(false);
  const [stage, setStage] = useState("envelope");
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [videoVisible, setVideoVisible] = useState(false);
  const [buffering, setBuffering] = useState(true);
  const initialsDuration = isKatarinaStefan
    ? MONOGRAM_BEFORE_PAPER_FADE_MS + PAPER_FADE_MS
    : INITIALS_DURATION_MS;

  useEffect(() => {
    if (stage !== "video" || !buffering) return undefined;

    const timeout = window.setTimeout(() => {
      videoRef.current?.pause();
      setStage("initials");
    }, VIDEO_WAIT_MS);

    return () => window.clearTimeout(timeout);
  }, [stage, buffering]);

  useEffect(() => {
    if (stage !== "initials" || !envelopeOpen) return undefined;

    const timeout = window.setTimeout(() => onEnter?.(), initialsDuration);
    return () => window.clearTimeout(timeout);
  }, [stage, envelopeOpen, initialsDuration, onEnter]);

  function playVideo() {
    if (videoRequested.current) return;
    videoRequested.current = true;

    const video = videoRef.current;
    if (!video || video.error) {
      setStage("initials");
      return;
    }

    setStage("video");
    video.play().catch(() => setStage("initials"));
  }

  function startAfterFlapOpens(event) {
    if (
      event.animationName === "efi-open-flap" &&
      event.target.classList.contains("efi-flap")
    ) {
      playVideo();
    }
  }

  function finishEnvelope() {
    setEnvelopeOpen(true);
    playVideo();
  }

  const backdrop = details.cardBackgroundImage || backgroundImage;
  const brideInitial = firstInitial(brideName);
  const groomInitial = firstInitial(groomName);
  const monogramTiming = isKatarinaStefan ? {
    "--monogram-before-paper-fade": `${MONOGRAM_BEFORE_PAPER_FADE_MS}ms`,
    "--monogram-paper-fade-duration": `${PAPER_FADE_MS}ms`,
  } : undefined;

  return (
    <div
      className={`flap-video-silk-photo-intro${isKatarinaStefan ? " flap-video-silk-photo-intro--katarina-stefan" : ""}`}
      style={!isKatarinaStefan && backdrop ? { backgroundImage: `url(${JSON.stringify(backdrop)})` } : undefined}
      data-can-reveal={isKatarinaStefan ? videoVisible || stage === "initials" : undefined}
      onAnimationEnd={isKatarinaStefan ? startAfterFlapOpens : undefined}
    >
      {isKatarinaStefan && <link rel="preload" as="image" href={KATARINA_STEFAN_FRAME} />}
      {isKatarinaStefan && stage === "initials" && backdrop && (
        <link rel="preload" as="image" href={backdrop} />
      )}

      {videoSrc && (
        <video
          ref={videoRef}
          className="flap-video-silk-photo-intro__video"
          data-visible={videoVisible}
          src={videoSrc}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          onPlaying={() => {
            setVideoVisible(true);
            setBuffering(false);
          }}
          onWaiting={() => setBuffering(true)}
          onEnded={() => setStage("initials")}
          onError={() => setStage((current) => current === "video" ? "initials" : current)}
        />
      )}

      {!envelopeOpen && (
        <EnvelopeFlapIntro
          slug={slug}
          details={details}
          script={script}
          language={language}
          openHint="Dodirnite da otvorite pismo"
          onEnter={finishEnvelope}
          onStartMusic={onStartMusic}
        />
      )}

      {stage === "initials" && envelopeOpen && (
        <div className="flap-video-silk-photo-intro__ending" style={monogramTiming}>
          {isKatarinaStefan ? (
            <div
              className="flap-video-silk-photo-intro__monogram"
              role="img"
              aria-label={`${brideName} i ${groomName}`}
            >
              <img
                className="flap-video-silk-photo-intro__frame"
                src={KATARINA_STEFAN_FRAME}
                width={800}
                height={1268}
                alt=""
              />
              <span className="flap-video-silk-photo-intro__letter flap-video-silk-photo-intro__letter--bride" aria-hidden="true">
                {brideInitial}
              </span>
              <span className="flap-video-silk-photo-intro__letter flap-video-silk-photo-intro__letter--groom" aria-hidden="true">
                {groomInitial}
              </span>
            </div>
          ) : (
            <div className="flap-video-silk-photo-intro__initials" role="img" aria-label={`${brideName} i ${groomName}`}>
              <span aria-hidden="true">{brideInitial}</span>
              <span className="flap-video-silk-photo-intro__ampersand" aria-hidden="true">&amp;</span>
              <span aria-hidden="true">{groomInitial}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
