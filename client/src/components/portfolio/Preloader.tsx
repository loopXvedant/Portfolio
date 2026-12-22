import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./helpers";

const FROM = "VEDANT";
const TO = "PORTFOLIO";
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&/<>";

export function Preloader({ onDone }: { onDone: () => void }) {
  const reduced = useReducedMotion();
  const [text, setText] = useState(FROM);
  const [phase, setPhase] = useState<"in" | "morph" | "out">("in");
  const doneRef = useRef(false);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    onDone();
  };

  useEffect(() => {
    if (reduced) {
      finish();
      return;
    }
    const timers: number[] = [];
    let scramble: number | undefined;

    timers.push(
      window.setTimeout(() => {
        setPhase("morph");
        const start = performance.now();
        const duration = 750;
        scramble = window.setInterval(() => {
          const t = Math.min(1, (performance.now() - start) / duration);
          const settled = Math.floor(t * TO.length);
          let next = "";
          for (let i = 0; i < TO.length; i++) {
            if (i < settled) {
              next += TO[i];
            } else if (t < 0.35 && i < FROM.length) {
              next += FROM[i];
            } else {
              next += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            }
          }
          setText(next);
          if (t >= 1) {
            setText(TO);
            if (scramble) window.clearInterval(scramble);
          }
        }, 45);
      }, 950),
    );

    timers.push(window.setTimeout(() => setPhase("out"), 1850));
    timers.push(window.setTimeout(finish, 2250));

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      if (scramble) window.clearInterval(scramble);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  if (reduced) return null;

  return (
    <div
      className={`preloader ${phase === "out" ? "preloader-out" : ""}`}
      onClick={finish}
      role="button"
      aria-label="Skip intro animation"
      title="Click to skip"
    >
      <div className="preloader-dot" aria-hidden="true" />
      <div className="preloader-ring" aria-hidden="true" />
      <div className="preloader-word" aria-hidden="true">
        {text.split("").map((ch, i) => (
          <span
            key={`${phase}-${i}`}
            className="preloader-letter"
            style={{ animationDelay: `${120 + i * 70}ms` }}
          >
            {ch}
          </span>
        ))}
      </div>
      <p className="preloader-hint">VEDANT HORE - OFFENSIVE SECURITY</p>
    </div>
  );
}
