import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false,
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

export function useInView<T extends HTMLElement>(threshold = 0.18) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            obs.disconnect();
          }
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="eyebrow">
      <span className="eyebrow-dot" aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionSweep() {
  const { ref, inView } = useInView<HTMLDivElement>(0.05);
  const reduced = useReducedMotion();
  return (
    <div
      ref={ref}
      className={`section-sweep ${inView || reduced ? "is-in" : ""}`}
      aria-hidden="true"
    />
  );
}

interface SplitHeadingProps {
  /** Each entry is one line. Use { accent: "word" } segments inside a line via |accent| markers. */
  lines: string[];
  className?: string;
  as?: "h1" | "h2";
}

/**
 * Split-letter masked heading reveal. Wrap an accent word in |pipes|
 * to render it in italic serif. Example: "FEATURED |research|"
 */
export function SplitHeading({ lines, className = "", as = "h2" }: SplitHeadingProps) {
  const { ref, inView } = useInView<HTMLHeadingElement>(0.25);
  const reduced = useReducedMotion();
  const Tag = as;
  let letterIndex = 0;
  return (
    <Tag ref={ref} className={`split-heading ${className} ${inView || reduced ? "is-in" : ""}`}>
      {lines.map((line, li) => {
        const segments = line.split("|");
        return (
          <span className="split-line" key={li}>
            {segments.map((segment, si) => {
              const isAccent = si % 2 === 1;
              const words = segment.split(" ");
              return words.map((word, wi) => {
                if (!word) return null;
                return (
                  <span
                    className={`split-word ${isAccent ? "split-accent" : ""}`}
                    key={`${si}-${wi}`}
                  >
                    {word.split("").map((ch, ci) => {
                      const delay = letterIndex++ * 28;
                      return (
                        <span className="split-letter-mask" key={ci}>
                          <span
                            className="split-letter"
                            style={{ transitionDelay: reduced ? "0ms" : `${delay}ms` }}
                          >
                            {ch}
                          </span>
                        </span>
                      );
                    })}
                    <span className="split-space">&nbsp;</span>
                  </span>
                );
              });
            })}
          </span>
        );
      })}
    </Tag>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.12);
  const reduced = useReducedMotion();
  return (
    <div
      ref={ref}
      className={`reveal ${inView || reduced ? "is-in" : ""} ${className}`}
      style={{ transitionDelay: reduced ? "0ms" : `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function TiltCard({
  children,
  className = "",
  maxTilt = 9,
}: {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const [style, setStyle] = useState<CSSProperties>({});

  const onMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * maxTilt * 2;
    const ry = (px - 0.5) * maxTilt * 2;
    setStyle({
      transform: `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`,
      ["--glare-x" as string]: `${(px * 100).toFixed(1)}%`,
      ["--glare-y" as string]: `${(py * 100).toFixed(1)}%`,
    });
  };
  const onLeave = () => setStyle({});

  return (
    <div
      ref={ref}
      className={`tilt-card ${className}`}
      style={style}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
      <span className="tilt-glare" aria-hidden="true" />
    </div>
  );
}

export function Counter({
  value,
  suffix = "",
  label,
}: {
  value: number;
  suffix?: string;
  label: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const duration = 1400;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(value * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, value]);

  return (
    <div ref={ref} className="stat">
      <div className="stat-value">
        {display}
        <span className="stat-suffix">{suffix}</span>
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}
