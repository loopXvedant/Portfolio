import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./helpers";

const FROM = "VEDANT";
const TO = "PORTFOLIO";
const GLYPHS = "01/<>#+";
const SLOT_EM = 0.68;

// Timeline (seconds), one continuous motion:
// 0.0-0.5 dot bloom + ring, 0.3-1.1 VEDANT flip-in + hold,
// 1.1-1.9 morph to PORTFOLIO, 1.9-2.3 shine hold,
// 2.3-3.0 FLIP handoff into the hero word while the curtain lifts.
const T_MORPH_START = 1.1;
const T_MORPH_END = 1.9;
const T_HANDOFF = 2.3;
const T_END = 3.0;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOutExpo = (v: number) => (v >= 1 ? 1 : 1 - Math.pow(2, -10 * v));
const easeInOutCubic = (v: number) =>
  v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2;

// Harmless freeze hook for frame-accurate preview screenshots: ?intro=1.5
// renders the timeline frozen at that second. No effect without the param.
function frozenAt(): number | null {
  try {
    const raw = new URLSearchParams(window.location.search).get("intro");
    if (raw === null) return null;
    const v = Number.parseFloat(raw);
    return Number.isFinite(v) ? Math.min(T_END, Math.max(0, v)) : null;
  } catch {
    return null;
  }
}

interface Flip {
  dx: number;
  dy: number;
  scale: number;
}

export function Preloader({
  onHandoff,
  onDone,
}: {
  onHandoff: () => void;
  onDone: () => void;
}) {
  const reduced = useReducedMotion();
  const [t, setT] = useState(0);
  const [fontReady, setFontReady] = useState(false);
  const wordRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<Flip | null>(null);
  const flagsRef = useRef({ handoff: false, done: false });
  const callbacksRef = useRef({ onHandoff, onDone });
  const skipRef = useRef(false);
  callbacksRef.current = { onHandoff, onDone };

  const fireHandoff = () => {
    if (flagsRef.current.handoff) return;
    flagsRef.current.handoff = true;
    callbacksRef.current.onHandoff();
  };
  const finish = () => {
    if (flagsRef.current.done) return;
    flagsRef.current.done = true;
    fireHandoff();
    callbacksRef.current.onDone();
  };

  useEffect(() => {
    if (reduced) {
      finish();
      return;
    }
    // Letters wait for the display font (capped) so there is no FOUT jump;
    // the dot/ring phase covers the wait.
    let cancelled = false;
    const cap = window.setTimeout(() => !cancelled && setFontReady(true), 350);
    if (document.fonts?.load) {
      document.fonts
        .load('700 100px "Space Grotesk"')
        .then(() => !cancelled && setFontReady(true))
        .catch(() => !cancelled && setFontReady(true));
    } else {
      setFontReady(true);
    }

    const frozen = frozenAt();
    if (frozen !== null) {
      setT(frozen);
      document.documentElement.style.setProperty(
        "--intro-hand",
        String(easeInOutCubic(clamp01((frozen - T_HANDOFF) / (T_END - T_HANDOFF)))),
      );
      if (frozen >= T_HANDOFF) fireHandoff();
      if (frozen >= T_END) finish();
      return () => {
        cancelled = true;
        window.clearTimeout(cap);
      };
    }

    let raf = 0;
    let start = performance.now();
    let last = start;
    let elapsed = 0;
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (skipRef.current && elapsed < T_HANDOFF) elapsed = T_HANDOFF;
      elapsed += dt * (skipRef.current ? 2.4 : 1);
      const shown = Math.min(elapsed, T_END);
      setT(shown);
      document.documentElement.style.setProperty(
        "--intro-hand",
        String(easeInOutCubic(clamp01((shown - T_HANDOFF) / (T_END - T_HANDOFF)))),
      );
      if (elapsed >= T_HANDOFF) fireHandoff();
      if (elapsed >= T_END) {
        finish();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      window.clearTimeout(cap);
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  if (reduced) return null;

  const morphP = easeInOutCubic(clamp01((t - T_MORPH_START) / (T_MORPH_END - T_MORPH_START)));
  const shineP = clamp01((t - T_MORPH_END) / (T_HANDOFF - T_MORPH_END));
  const handP = easeInOutCubic(clamp01((t - T_HANDOFF) / (T_END - T_HANDOFF)));

  // Measure the FLIP target once, as the handoff begins.
  if (t >= T_HANDOFF && flipRef.current === null && wordRef.current) {
    const from = wordRef.current.getBoundingClientRect();
    const heroEl = document.querySelector(".hero-word");
    let hero: DOMRect | undefined;
    if (heroEl) {
      const range = document.createRange();
      range.selectNodeContents(heroEl);
      hero = range.getBoundingClientRect();
    }
    if (hero && from.width > 0) {
      flipRef.current = {
        dx: hero.left + hero.width / 2 - (from.left + from.width / 2),
        dy: hero.top + hero.height / 2 - (from.top + from.height / 2),
        scale: hero.width / from.width,
      };
    } else {
      flipRef.current = { dx: 0, dy: window.innerHeight * 0.28, scale: 1.35 };
    }
  }
  const flip = flipRef.current;
  const wordTransform = flip
    ? `translate(${flip.dx * handP}px, ${flip.dy * handP}px) scale(${1 + (flip.scale - 1) * handP})`
    : undefined;
  // Curtain lifts slightly behind the word movement; word hands over to the
  // real hero word in the last stretch so there is never a double word.
  const curtainOpacity = 1 - clamp01((handP - 0.08) / 0.72);
  const wordOpacity = 1 - clamp01((handP - 0.78) / 0.22);
  const chromeOpacity = 1 - clamp01(handP / 0.35);

  const dotP = clamp01(t / 0.5);
  const ringP = easeOutExpo(clamp01(t / 1.4));

  return (
    <div
      className="preloader"
      style={{ backgroundColor: `rgba(0, 0, 0, ${curtainOpacity})` }}
      onClick={() => {
        skipRef.current = true;
      }}
      role="button"
      aria-label="Skip intro animation"
      title="Click to skip"
    >
      <div
        className="preloader-dot"
        aria-hidden="true"
        style={{
          opacity:
            chromeOpacity * clamp01(t / 0.22) * (1 - clamp01((t - 0.45) / 0.4)),
          transform: `scale(${0.4 + easeOutExpo(dotP) * 2.2})`,
        }}
      />
      <div
        className="preloader-ring"
        aria-hidden="true"
        style={{
          opacity: chromeOpacity * (0.12 + ringP * 0.5) * (1 - handP),
          transform: `scale(${0.72 + ringP * 0.34 + handP * 0.25})`,
        }}
      />
      <div
        ref={wordRef}
        className="preloader-word"
        aria-hidden="true"
        style={{ transform: wordTransform, opacity: wordOpacity }}
      >
        {TO.split("").map((toCh, i) => {
          // Entrance flip-in (VEDANT letters only; extra slots arrive in morph).
          const enterP = fontReady
            ? easeOutExpo(clamp01((t - 0.3 - i * 0.07) / 0.55))
            : 0;
          // Morph: each letter settles left to right.
          const settleAt = (i / TO.length) * 0.72;
          const localMorph = clamp01((morphP - settleAt) / 0.28);
          const settled = localMorph >= 1;
          const morphing = t >= T_MORPH_START && !settled;

          let ch: string;
          let opacity: number;
          if (t < T_MORPH_START) {
            ch = i < FROM.length ? FROM[i] : "";
            opacity = enterP;
          } else if (settled) {
            ch = toCh;
            opacity = 1;
          } else if (localMorph <= 0) {
            ch = i < FROM.length ? FROM[i] : "";
            opacity = i < FROM.length ? 1 : 0;
          } else {
            // Soft scramble: calm glyphs, low opacity, only while unsettled.
            const tickIndex = Math.floor(t * 11) + i * 3;
            ch = GLYPHS[tickIndex % GLYPHS.length];
            opacity = 0.38 + localMorph * 0.4;
          }

          // Extra slots (letters 7-9) expand gradually during the morph so
          // the word width grows smoothly instead of jumping.
          const slotGrow =
            i < FROM.length
              ? 1
              : easeInOutCubic(clamp01((morphP - (i - FROM.length) * 0.14) / 0.6));
          const width = SLOT_EM * slotGrow;

          const wave = morphing ? Math.sin(t * 16 + i * 1.3) * 3 * (1 - localMorph) : 0;
          const rotateX = (1 - enterP) * 88 + (morphing ? (1 - localMorph) * 24 : 0);
          const translateY = (1 - enterP) * 70 + wave;

          // Metallic shine sweep during the hold: a bright band travels
          // across letters left to right via background position.
          const shineX = 120 - shineP * 240 + i * 9;

          return (
            <span
              key={i}
              className="preloader-letter"
              style={{
                width: `${width}em`,
                opacity,
                transform: `translateY(${translateY}px) rotateX(${rotateX}deg)`,
                backgroundPosition: `${shineX}% 0`,
              }}
            >
              {ch}
            </span>
          );
        })}
      </div>
      <p className="preloader-hint" style={{ opacity: chromeOpacity * clamp01((t - 0.7) / 0.5) }}>
        VEDANT HORE - OFFENSIVE SECURITY
      </p>
    </div>
  );
}
