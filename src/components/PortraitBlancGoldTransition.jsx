import { useEffect, useLayoutEffect, useRef } from "react";

const monogramFrame = "/images/portrait-blanc/monogram-srebro.webp";
const photoFrame = "/images/portrait-blanc/ovalni-ram.webp";

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const mix = (a, b, amount) => a + (b - a) * amount;

function easeBetween(start, end, value) {
  const t = clamp((value - start) / (end - start));
  return t * t * (3 - 2 * t);
}

function ringOnCover(frame, width, height, origin) {
  const zoom = Math.max(width / frame.width, height / frame.height);
  const renderedWidth = frame.width * zoom;
  const renderedHeight = frame.height * zoom;
  const [horizontal, vertical] = getComputedStyle(frame).objectPosition.split(/\s+/);
  const position = (part) => part?.endsWith("%") ? Number.parseFloat(part) / 100 : 0.5;

  // Locate the ring from the Gold reference recording, then account for the video's own crop.
  const referenceZoom = Math.max(506 / frame.width, 742 / frame.height);
  const referenceWidth = frame.width * referenceZoom;
  const referenceHeight = frame.height * referenceZoom;
  const defaultX = 0.5 + 506 * 0.04 / referenceWidth;
  const defaultY = 0.5 + 742 * 0.3 / referenceHeight;
  const x = Number.isFinite(origin?.x) ? clamp(origin.x / 100) : defaultX;
  const y = Number.isFinite(origin?.y) ? clamp(origin.y / 100) : defaultY;

  return {
    x: clamp(x * renderedWidth + (width - renderedWidth) * position(horizontal), width * 0.06, width * 0.94),
    y: clamp(y * renderedHeight + (height - renderedHeight) * position(vertical), height * 0.12, height * 0.92),
  };
}

function curvePoint(from, control, to, progress) {
  return {
    x: mix(mix(from.x, control.x, progress), mix(control.x, to.x, progress), progress),
    y: mix(mix(from.y, control.y, progress), mix(control.y, to.y, progress), progress),
  };
}

export function PortraitBlancInitials({ initials }) {
  return (
    <div className="pb-cover-initials" data-pair={initials.length === 2}>
      {initials.map((initial, index) => <span key={index}>{initial}</span>)}
    </div>
  );
}

export function PortraitBlancRingTrace({ coverRef, frameRef, ringOrigin }) {
  const traceRef = useRef(null);

  useLayoutEffect(() => {
    const canvas = traceRef.current;
    const cover = coverRef.current;
    const frame = frameRef.current;
    const monogram = cover?.querySelector(".pb-cover-monogram");
    if (!canvas || !cover || !frame || !monogram) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const bounds = cover.getBoundingClientRect();
    const oval = monogram.getBoundingClientRect();
    const { width, height } = bounds;
    if (!width || !height || !oval.width || !frame.width) return;

    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.scale(ratio, ratio);
    const source = ringOnCover(frame, width, height, ringOrigin);
    const center = { x: oval.left - bounds.left + oval.width * 0.495, y: oval.top - bounds.top + oval.height * 0.501 };
    const radiusX = oval.width * 0.394;
    const radiusY = oval.height * 0.351;
    const startAngle = Math.PI * 0.44;
    const anglePoint = (angle) => ({
      x: center.x + Math.cos(angle) * radiusX,
      y: center.y + Math.sin(angle) * radiusY,
    });
    const join = anglePoint(startAngle);
    const control = { x: join.x + width * 0.12, y: mix(source.y, join.y, 0.4) };
    let started;
    let request;

    function draw(now) {
      started ??= now;
      const elapsed = now - started;
      const travel = easeBetween(60, 355, elapsed);
      const trace = easeBetween(355, 1040, elapsed);
      const fade = 1 - easeBetween(990, 1390, elapsed);
      const angle = startAngle - trace * Math.PI * 2;
      const tip = trace > 0 ? anglePoint(angle) : curvePoint(source, control, join, travel);
      context.clearRect(0, 0, width, height);
      if (fade === 0) return;

      context.lineCap = "round";
      context.strokeStyle = "#b3864b";
      context.lineWidth = 1.25;
      context.globalAlpha = 0.66 * (1 - easeBetween(380, 800, elapsed));
      context.beginPath();
      context.moveTo(source.x, source.y);
      for (let step = 1; step <= 12; step += 1) {
        const point = curvePoint(source, control, join, travel * step / 12);
        context.lineTo(point.x, point.y);
      }
      context.stroke();

      if (trace > 0) {
        context.globalAlpha = 0.9 * fade;
        context.beginPath();
        context.ellipse(center.x, center.y, radiusX, radiusY, 0, startAngle, angle, true);
        context.stroke();
      }

      const glow = context.createRadialGradient(tip.x, tip.y, 0, tip.x, tip.y, 11);
      glow.addColorStop(0, "#fffdf3");
      glow.addColorStop(0.22, "#f1cf91");
      glow.addColorStop(1, "#c6995800");
      context.globalAlpha = fade * easeBetween(0, 90, elapsed);
      context.fillStyle = glow;
      context.fillRect(tip.x - 11, tip.y - 11, 22, 22);
      request = requestAnimationFrame(draw);
    }

    request = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(request);
  }, [coverRef, frameRef, ringOrigin]);

  return <canvas ref={traceRef} className="pb-ring-trace" aria-hidden="true" />;
}

export function PortraitBlancFrameTransfer({ coverRef, letterRef, image, photoPosition, initials }) {
  const transferRef = useRef(null);

  useEffect(() => {
    const transfer = transferRef.current;
    const cover = coverRef.current;
    const letter = letterRef.current;
    const invitation = cover?.parentElement;
    const monogram = cover?.querySelector(".pb-cover-monogram");
    const portrait = letter?.querySelector(".pb-welcome .pb-portrait");
    const originalPhoto = portrait?.querySelector(".pb-portrait-photo");
    if (!transfer || !cover || !letter || !invitation || !monogram || !portrait || !originalPhoto) return;

    let disposed = false;
    let request = 0;
    let measuredWidth = 0;
    let measuredHeight = 0;

    function hideTransfer() {
      transfer.hidden = true;
      invitation.removeAttribute("data-pb-frame-moving");
      invitation.style.removeProperty("--pb-transfer-welcome");
      invitation.style.removeProperty("--pb-transfer-film");
    }

    function update() {
      request = 0;
      const coverRect = cover.getBoundingClientRect();
      const letterRect = letter.getBoundingClientRect();
      const distance = letterRect.top - coverRect.top;
      if (distance <= 0 || letterRect.top <= 1) {
        hideTransfer();
        stopListening();
        return;
      }

      const scroll = -coverRect.top;
      if (scroll <= 1) {
        hideTransfer();
        return;
      }

      const start = monogram.getBoundingClientRect();
      const end = portrait.getBoundingClientRect();
      if (!start.width || !end.width || !end.height || originalPhoto.hidden) {
        hideTransfer();
        return;
      }

      const progress = clamp(scroll / distance);
      const movement = easeBetween(0.03, 0.7, progress);
      const portraitMix = easeBetween(0.56, 0.88, progress);
      const x = mix(start.left, end.left, movement);
      const y = mix(start.top + scroll * 0.82, end.top, movement);
      const scaleX = mix(start.width / end.width, 1, movement);
      const scaleY = mix(start.height / end.height, 1, movement);

      if (measuredWidth !== end.width || measuredHeight !== end.height) {
        measuredWidth = end.width;
        measuredHeight = end.height;
        transfer.style.width = `${end.width}px`;
        transfer.style.height = `${end.height}px`;
      }

      transfer.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scaleX}, ${scaleY})`;
      transfer.style.setProperty("--pb-transfer-portrait", portraitMix);
      transfer.style.setProperty("--pb-transfer-monogram", 1 - portraitMix);
      transfer.style.setProperty("--pb-transfer-initials", 1 - easeBetween(0.27, 0.55, progress));
      invitation.style.setProperty("--pb-transfer-welcome", easeBetween(0.57, 0.74, progress));
      invitation.style.setProperty("--pb-transfer-film", 1 - easeBetween(0.18, 0.72, progress));
      invitation.setAttribute("data-pb-frame-moving", "");
      transfer.hidden = false;
    }

    function schedule() {
      if (!request) request = requestAnimationFrame(update);
    }

    function stopListening() {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    }

    const assets = [originalPhoto, ...transfer.querySelectorAll("img")];
    Promise.all(assets.map(asset => asset.decode())).then(() => {
      if (disposed) return;
      invitation.setAttribute("data-pb-frame-ready", "");
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      schedule();
    }).catch(() => {
      // The paper and its portrait are already available in the normal flow.
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(request);
      stopListening();
      hideTransfer();
      invitation.removeAttribute("data-pb-frame-ready");
    };
  }, [coverRef, letterRef, image, photoPosition]);

  return (
    <div ref={transferRef} className="pb-portrait-transfer" aria-hidden="true" hidden>
      <img className="pb-cover-ornament pb-transfer-monogram" src={monogramFrame} alt="" decoding="async" />
      <PortraitBlancInitials initials={initials} />
      <div className="pb-transfer-portrait">
        <img className="pb-portrait-photo" src={image} alt="" decoding="async" style={{ objectPosition: photoPosition }} />
        <img className="pb-portrait-frame" src={photoFrame} alt="" decoding="async" />
      </div>
    </div>
  );
}
