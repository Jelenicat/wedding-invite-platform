export const BISERNA_ASSETS = "/images/biserna";

const openingDuration = 3700;
const prefetchSheets = 4;
const downloadConcurrency = 4;

function easeBetween(start, end, time) {
  const progress = Math.max(0, Math.min(1, (time - start) / (end - start)));
  return progress * progress * (3 - 2 * progress);
}

export function prepareBisernaMotion() {
  const controller = new AbortController();
  const { signal } = controller;
  const decoded = new Map();
  const blobs = [];

  function getSheet(index) {
    if (decoded.has(index)) return decoded.get(index);

    const image = new Image();
    const url = URL.createObjectURL(blobs[index]);
    const sheet = { image: null, failed: false };
    image.src = url;
    sheet.ready = image.decode()
      .then(
        () => { sheet.image = image; },
        () => { sheet.failed = true; },
      )
      .finally(() => URL.revokeObjectURL(url));
    decoded.set(index, sheet);
    return sheet;
  }

  async function download() {
    const response = await fetch(`${BISERNA_ASSETS}/motion.json`, { signal });
    if (!response.ok) return null;
    const motion = await response.json();
    let nextIndex = 0;

    async function downloadSheets() {
      while (!signal.aborted && nextIndex < motion.sheets.length) {
        const index = nextIndex++;
        const file = await fetch(`${BISERNA_ASSETS}/${motion.sheets[index]}`, { signal });
        if (!file.ok) throw new Error("Slika animacije nije dostupna.");
        const blob = await file.blob();
        if (!signal.aborted) {
          blobs[index] = blob;
          if (index < prefetchSheets) getSheet(index);
        }
      }
    }

    // Završi preuzimanje pre otvaranja, a u memoriji dekodiraj samo listove koji se koriste.
    await Promise.all(Array.from({ length: downloadConcurrency }, downloadSheets));
    if (signal.aborted) return null;
    const first = blobs.slice(0, prefetchSheets).map((_, index) => getSheet(index));
    await Promise.all(first.map((sheet) => sheet.ready));
    return !signal.aborted && first.every((sheet) => sheet.image) ? motion : null;
  }

  function dispose() {
    controller.abort();
    decoded.clear();
    blobs.length = 0;
  }

  const ready = download().catch(() => {
    dispose();
    return null;
  });

  function keepUpcomingSheets(current, lastIndex) {
    for (const index of decoded.keys()) {
      if (index < current) decoded.delete(index);
    }
    const end = Math.min(current + prefetchSheets - 1, lastIndex);
    for (let index = current + 1; index <= end; index++) getSheet(index);
  }

  return { ready, getSheet, keepUpcomingSheets, dispose };
}

export function playBisernaMotion(envelope, motion, resources, finish) {
  const bow = envelope.querySelector(".biserna-envelope__bow");
  const canvas = envelope.querySelector(".biserna-envelope__silk");
  const viewport = canvas.parentElement;
  const leftDoor = envelope.querySelector(".biserna-door--left");
  const rightDoor = envelope.querySelector(".biserna-door--right");
  const context = canvas.getContext("2d");
  if (!context) return null;

  let measure;
  let request;
  let needsFit = true;
  let painted = -1;
  let paintedLeft;
  let paintedRight;
  let currentSheet = -1;
  let previousPaint;

  function requestFit() {
    needsFit = true;
  }

  function fitSilk() {
    const area = canvas.getBoundingClientRect();
    const tile = bow.getBoundingClientRect();
    const density = Math.min(window.devicePixelRatio || 1, 2);
    measure = {
      tileWidth: tile.width,
      tileHeight: tile.height,
      tileX: tile.left - area.left,
      tileY: tile.top - area.top,
      bowWidth: tile.width / motion.span,
      paperWidth: tile.width / motion.span * motion.panel,
      leftWidth: leftDoor.getBoundingClientRect().width,
      rightWidth: rightDoor.getBoundingClientRect().width,
    };
    canvas.width = Math.round(area.width * density);
    canvas.height = Math.round(area.height * density);
    context.setTransform(density, 0, 0, density, 0, 0);
    context.imageSmoothingQuality = "medium";
    needsFit = false;
    painted = -1;
    previousPaint = null;
  }

  function drawSilk(index, image, leftOffset, rightOffset) {
    if (painted === index && paintedLeft === leftOffset && paintedRight === rightOffset) return;

    const [, sourceX, sourceY, left, top, width, height] = motion.frames[index];
    const { tileX, tileY, tileWidth, tileHeight } = measure;
    const scaleX = tileWidth / motion.size;
    const scaleY = tileHeight / motion.height;
    const x = tileX + left * scaleX;
    const y = tileY + top * scaleY;
    if (previousPaint) context.clearRect(...previousPaint);

    if (leftOffset === 0 && rightOffset === 0) {
      context.drawImage(image, sourceX, sourceY, width, height, x, y, width * scaleX, height * scaleY);
    } else {
      // Krajevi prate svoju stranu trake kad se razdvoje.
      const leftWidth = Math.max(0, Math.min(width, motion.size / 2 - left));
      const rightWidth = width - leftWidth;
      if (leftWidth) {
        context.drawImage(image, sourceX, sourceY, leftWidth, height, x - leftOffset, y, leftWidth * scaleX, height * scaleY);
      }
      if (rightWidth) {
        context.drawImage(image, sourceX + leftWidth, sourceY, rightWidth, height, x + leftWidth * scaleX + rightOffset, y, rightWidth * scaleX, height * scaleY);
      }
    }

    const leftTravel = Math.abs(leftOffset);
    const rightTravel = Math.abs(rightOffset);
    previousPaint = [
      x - leftTravel - 1,
      y - 1,
      width * scaleX + leftTravel + rightTravel + 2,
      height * scaleY + 2,
    ];
    painted = index;
    paintedLeft = leftOffset;
    paintedRight = rightOffset;
  }

  canvas.hidden = false;
  fitSilk();
  window.addEventListener("resize", requestFit, { passive: true });

  let start = performance.now();
  let lastTick = start;

  function paint(now) {
    const time = Math.max(0, now - start);
    const tick = Math.max(0, now - lastTick);
    lastTick = now;

    if (time >= openingDuration) {
      finish();
      return;
    }
    if (time < 145) {
      request = requestAnimationFrame(paint);
      return;
    }

    const frame = Math.min(motion.count - 1, Math.floor(time * motion.fps / 1000));
    const [sheetIndex] = motion.frames[frame];
    const sheet = resources.getSheet(sheetIndex);
    if (sheet.failed) {
      finish();
      return;
    }
    if (!sheet.image) {
      start += tick;
      request = requestAnimationFrame(paint);
      return;
    }
    if (sheetIndex !== currentSheet) {
      currentSheet = sheetIndex;
      resources.keepUpcomingSheets(sheetIndex, motion.sheets.length - 1);
    }
    if (needsFit) fitSilk();

    const slide = .105 * easeBetween(2200, 2810, time)
      + .925 * easeBetween(2830, openingDuration, time);
    const slideWidth = measure.paperWidth * slide;
    const release = easeBetween(3470, 3680, time);
    const wideProgress = slide * release;
    const edgeTravel = .46 * measure.paperWidth * release;
    const leftOffset = (measure.leftWidth - measure.paperWidth) * wideProgress + edgeTravel;
    const rightOffset = (measure.rightWidth - measure.paperWidth) * wideProgress + edgeTravel;

    if (slide > 0) {
      leftDoor.style.transform = `translateX(${-slideWidth - leftOffset}px)`;
      rightDoor.style.transform = `translateX(${slideWidth + rightOffset}px)`;
    }
    if (frame !== painted) {
      const sampleTime = frame * 1000 / motion.fps;
      const drop = .10 * easeBetween(1830, 2370, sampleTime)
        + .08 * easeBetween(2270, 2980, sampleTime)
        + .35 * easeBetween(2900, 3620, sampleTime);
      viewport.style.setProperty("--sash-drop", `${drop * measure.bowWidth}px`);
    }
    drawSilk(frame, sheet.image, leftOffset, rightOffset);
    bow.style.visibility = "hidden";
    request = requestAnimationFrame(paint);
  }

  request = requestAnimationFrame(paint);
  return () => {
    cancelAnimationFrame(request);
    window.removeEventListener("resize", requestFit);
    canvas.width = 0;
    canvas.height = 0;
  };
}
