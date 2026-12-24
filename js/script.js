"use strict";

const OPENING_CLASS = "is-opening";
// Matches the end of the opening sequence in style.css.
const OPENING_DURATION = 2600;
const FLIPPING_OUT_CLASS = "is-flipping-out";
const FLIPPING_IN_CLASS = "is-flipping-in";
const TURNED_AWAY_CLASS = "is-turned-away";
// Matches the length of one half of the flip in style.css.
const FLIP_HALF_DURATION = 300;
const VIDEO_ORIGIN = "https://www.youtube-nocookie.com";
// The outro fades in from 91.9 seconds, so the letter turns just before that.
const VIDEO_FLIP_TIME = 91.5;
// If the time messages fail, "end" still stops the player before the outro.
const VIDEO_URL = `${VIDEO_ORIGIN}/embed/jtV9cgRq9Fc` +
  "?autoplay=1&playsinline=1&rel=0&enablejsapi=1&end=92";
const VIDEO_TITLE = "Arnout Van den Bossche - De Relatiefluisteraar";
const CONFETTI_DURATION = 3500;
const CONFETTI_COUNT = 110;
const CONFETTI_COLORS = ["#f2b632", "#d23c4a", "#f3f8f7", "#58a899"];

let openingTimer = null;
let flipTimer = null;
let confettiFrame = null;

window.addEventListener("load", initialize);

function initialize() {
  const btnOpen = document.getElementById("btn-open");
  const btnClose = document.getElementById("btn-close");
  const btnFlip = document.getElementById("btn-flip");
  const btnFlipBack = document.getElementById("btn-flip-back");

  if (btnOpen === null || btnClose === null ||
    btnFlip === null || btnFlipBack === null) {
    return;
  }

  btnOpen.addEventListener("click", openEnvelope);
  btnClose.addEventListener("click", closeLetter);
  btnFlip.addEventListener("click", () => flipLetter(true));
  btnFlipBack.addEventListener("click", () => flipLetter(false));
  window.addEventListener("message", handleVideoMessage);
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function openEnvelope() {
  const sctEnvelope = document.getElementById("envelope-scene");

  // A second tap during the animation must not start it again.
  if (sctEnvelope === null || openingTimer !== null) {
    return;
  }

  if (prefersReducedMotion()) {
    showLetter();
    return;
  }

  sctEnvelope.classList.add(OPENING_CLASS);
  openingTimer = setTimeout(showLetter, OPENING_DURATION);
}

function showLetter() {
  openingTimer = null;
  toggleLetter(true);

  const hdgLetter = document.getElementById("letter-title");
  if (hdgLetter !== null) {
    hdgLetter.focus({ preventScroll: true });
  }

  if (!prefersReducedMotion()) {
    startConfetti();
  }
}

function flipLetter(isBackVisible) {
  const artLetter = document.getElementById("letter");

  if (artLetter === null || flipTimer !== null) {
    return;
  }

  stopConfetti();

  if (prefersReducedMotion()) {
    showLetterSide(isBackVisible);
    return;
  }

  artLetter.classList.remove(FLIPPING_IN_CLASS);
  artLetter.classList.add(FLIPPING_OUT_CLASS);
  flipTimer = setTimeout(() => {
    flipTimer = null;
    artLetter.classList.remove(FLIPPING_OUT_CLASS);
    artLetter.classList.add(FLIPPING_IN_CLASS);
    showLetterSide(isBackVisible);
  }, FLIP_HALF_DURATION);
}

function showLetterSide(isBackVisible) {
  const divFront = document.getElementById("letter-front");
  const divBack = document.getElementById("letter-back");
  const btnNext = document.getElementById(
    isBackVisible ? "btn-flip-back" : "btn-flip");

  if (divFront === null || divBack === null || btnNext === null) {
    return;
  }

  divFront.classList.toggle(TURNED_AWAY_CLASS, isBackVisible);
  divBack.classList.toggle(TURNED_AWAY_CLASS, !isBackVisible);

  if (isBackVisible) {
    playVideo();
  } else {
    removeVideo();
  }

  btnNext.focus({ preventScroll: true });
}

// The player is only added on request, so YouTube gets no data before that.
function playVideo() {
  const divVideo = document.getElementById("video");
  if (divVideo === null) {
    return;
  }

  const ifrVideo = document.createElement("iframe");
  ifrVideo.title = VIDEO_TITLE;
  ifrVideo.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
  ifrVideo.referrerPolicy = "strict-origin-when-cross-origin";
  ifrVideo.addEventListener("load", requestVideoMessages);
  ifrVideo.src = VIDEO_URL;
  divVideo.replaceChildren(ifrVideo);
  divVideo.scrollIntoView({ block: "center" });
}

// Asks the player to report its playing time through postMessage.
function requestVideoMessages(e) {
  e.currentTarget.contentWindow.postMessage(
    JSON.stringify({ event: "listening" }), VIDEO_ORIGIN);
}

function handleVideoMessage(e) {
  const ifrVideo = document.querySelector("#video iframe");

  if (ifrVideo === null || e.origin !== VIDEO_ORIGIN ||
    e.source !== ifrVideo.contentWindow || typeof e.data !== "string") {
    return;
  }

  const info = JSON.parse(e.data).info;
  if (info && info.currentTime >= VIDEO_FLIP_TIME) {
    flipLetter(false);
  }
}

// Removing the player also stops the sound.
function removeVideo() {
  const divVideo = document.getElementById("video");
  if (divVideo !== null) {
    divVideo.replaceChildren();
  }
}

function closeLetter() {
  clearTimeout(flipTimer);
  flipTimer = null;
  stopConfetti();
  toggleLetter(false);

  const btnOpen = document.getElementById("btn-open");
  if (btnOpen !== null) {
    btnOpen.focus({ preventScroll: true });
  }
}

function toggleLetter(isOpen) {
  const sctEnvelope = document.getElementById("envelope-scene");
  const artLetter = document.getElementById("letter");

  if (sctEnvelope === null || artLetter === null) {
    return;
  }

  sctEnvelope.classList.remove(OPENING_CLASS);
  artLetter.classList.remove(FLIPPING_OUT_CLASS, FLIPPING_IN_CLASS);
  sctEnvelope.hidden = isOpen;
  artLetter.hidden = !isOpen;
  window.scrollTo(0, 0);
}

function createConfettiPiece(width, height) {
  const direction = Math.random() < 0.5 ? -1 : 1;

  // Pieces shoot inwards from both bottom corners.
  return {
    x: direction === 1 ? 0 : width,
    y: height * 0.85,
    speedX: direction * Math.random() * width * 0.9,
    speedY: -height * (0.6 + Math.random() * 0.8),
    size: 6 + Math.random() * 7,
    angle: Math.random() * Math.PI,
    spin: (Math.random() - 0.5) * 12,
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)]
  };
}

function startConfetti() {
  const cnvConfetti = document.getElementById("confetti");
  if (cnvConfetti === null) {
    return;
  }

  const context = cnvConfetti.getContext("2d");
  if (context === null) {
    return;
  }

  const width = window.innerWidth;
  const height = window.innerHeight;
  const scale = window.devicePixelRatio || 1;
  const gravity = height * 1.1;
  const pieces = [];
  const startTime = performance.now();

  cnvConfetti.width = width * scale;
  cnvConfetti.height = height * scale;
  context.scale(scale, scale);

  for (let i = 0; i < CONFETTI_COUNT; i++) {
    pieces.push(createConfettiPiece(width, height));
  }

  function drawFrame(now) {
    const elapsed = now - startTime;
    const seconds = Math.max(elapsed, 0) / 1000;

    context.clearRect(0, 0, width, height);

    if (elapsed >= CONFETTI_DURATION) {
      confettiFrame = null;
      return;
    }

    pieces.forEach((piece) => {
      const x = piece.x + piece.speedX * seconds;
      const y = piece.y + piece.speedY * seconds +
        0.5 * gravity * seconds * seconds;

      context.save();
      context.translate(x, y);
      context.rotate(piece.angle + piece.spin * seconds);
      context.fillStyle = piece.color;
      context.fillRect(-piece.size / 2, -piece.size / 4,
        piece.size, piece.size / 2);
      context.restore();
    });

    confettiFrame = requestAnimationFrame(drawFrame);
  }

  confettiFrame = requestAnimationFrame(drawFrame);
}

function stopConfetti() {
  const cnvConfetti = document.getElementById("confetti");

  if (confettiFrame !== null) {
    cancelAnimationFrame(confettiFrame);
    confettiFrame = null;
  }

  // Setting the width also clears the canvas.
  if (cnvConfetti !== null) {
    cnvConfetti.width = 0;
  }
}
