import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./helpers";

interface Particle {
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  shade: number;
  driftX: number;
  driftY: number;
  accent: boolean;
}

/**
 * Particle portrait sampled from /profile.jpg.
 * Mouse / touch repels particles, they spring back home.
 * `dissolve` (0..1) scatters them upward as the hero scrolls away.
 */
export function ParticlePortrait({ dissolve }: { dissolve: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const dissolveRef = useRef(dissolve);
  dissolveRef.current = dissolve;
  const reduced = useReducedMotion();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (failed) return;
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setFailed(true);
      return;
    }

    let particles: Particle[] = [];
    let raf = 0;
    let running = true;
    let visible = true;
    let width = 0;
    let height = 0;
    const mouse = { x: -9999, y: -9999, active: false };
    const img = new Image();
    img.src = "/profile.jpg";

    const build = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(240, rect.width);
      height = Math.max(280, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!img.complete || img.naturalWidth === 0) return;

      const isMobile = width < 560;
      const cols = isMobile ? 106 : 152;
      const rows = Math.round(cols * (height / width));
      const sample = document.createElement("canvas");
      sample.width = cols;
      sample.height = rows;
      const sctx = sample.getContext("2d", { willReadFrequently: true });
      if (!sctx) return;

      // Crop to head + shoulders area of the source photo.
      const sw = img.naturalWidth * 0.64;
      const sh = img.naturalHeight * 0.62;
      const sx = img.naturalWidth * 0.18;
      const sy = 0;
      sctx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
      let data: Uint8ClampedArray;
      try {
        data = sctx.getImageData(0, 0, cols, rows).data;
      } catch {
        setFailed(true);
        return;
      }

      particles = [];
      const cellW = width / cols;
      const cellH = height / rows;
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const idx = (row * cols + col) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const brightness = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
          // Skin is warm (r >> b) while the grey background and dark shirt
          // are neutral/cool, so warmth + brightness isolates the subject.
          const warmth = Math.max(0, (r - b) / 255);
          const score = brightness * 0.65 + warmth * 1.1;
          const isGhost = score <= 0.3 && brightness > 0.19;
          if (score <= 0.3 && !isGhost) continue;
          if (isGhost && Math.random() > 0.14) continue;
          const strength = isGhost
            ? 0.08
            : Math.pow(Math.min(1, (score - 0.3) / 0.45), 0.85);
          if (!isGhost && Math.random() > 0.34 + strength * 0.6) continue;
          const jitterX = (Math.random() - 0.5) * cellW * 0.9;
          const jitterY = (Math.random() - 0.5) * cellH * 0.9;
          const ndx = (col / cols - 0.5) * 2;
          const ndy = (row / rows - 0.46) * 2;
          const edgeDist = Math.sqrt(ndx * ndx + ndy * ndy);
          const edgeFade = Math.max(0, Math.min(1, (1.12 - edgeDist) / 0.42));
          if (edgeFade <= 0.02) continue;
          const hx = col * cellW + cellW / 2 + jitterX;
          const hy = row * cellH + cellH / 2 + jitterY;
          particles.push({
            hx,
            hy,
            x: hx + (Math.random() - 0.5) * 28,
            y: hy + (Math.random() - 0.5) * 28,
            vx: 0,
            vy: 0,
            size: 0.55 + strength * 1.05,
            alpha: (0.24 + strength * 0.58) * edgeFade,
            shade: 0.38 + strength * 0.62,
            driftX: (Math.random() - 0.5) * 220,
            driftY: -60 - Math.random() * 240,
            accent: Math.random() < 0.012,
          });
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const d = dissolveRef.current;
      const repelRadius = 95;
      for (const p of particles) {
        const homeX = p.hx + p.driftX * d;
        const homeY = p.hy + p.driftY * d;
        if (!reduced) {
          if (mouse.active) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < repelRadius * repelRadius && distSq > 0.01) {
              const dist = Math.sqrt(distSq);
              const force = ((repelRadius - dist) / repelRadius) * 2.6;
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
          }
          p.vx += (homeX - p.x) * 0.028;
          p.vy += (homeY - p.y) * 0.028;
          p.vx *= 0.86;
          p.vy *= 0.86;
          p.x += p.vx;
          p.y += p.vy;
        } else {
          p.x = homeX;
          p.y = homeY;
        }
        const fade = p.alpha * (1 - d * 0.85);
        if (fade <= 0.01) continue;
        if (p.accent) {
          ctx.fillStyle = `rgba(255, 59, 31, ${fade.toFixed(3)})`;
        } else {
          const v = Math.round(255 * p.shade);
          const blue = Math.min(255, Math.round(v * 1.04));
          ctx.fillStyle = `rgba(${v}, ${v}, ${blue}, ${fade.toFixed(3)})`;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      if (!running) return;
      if (visible && !document.hidden) draw();
      raf = requestAnimationFrame(loop);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active =
        mouse.x > -80 && mouse.x < rect.width + 80 && mouse.y > -80 && mouse.y < rect.height + 80;
    };
    const onPointerLeave = () => {
      mouse.active = false;
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(build, 160);
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 },
    );
    io.observe(wrap);

    img.onload = () => {
      build();
      if (reduced) draw();
    };
    img.onerror = () => setFailed(true);
    if (img.complete && img.naturalWidth > 0) build();

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", onResize);
    if (!reduced) raf = requestAnimationFrame(loop);
    else draw();

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
      window.clearTimeout(resizeTimer);
    };
  }, [failed, reduced]);

  if (failed) {
    return (
      <div className="particle-wrap" ref={wrapRef}>
        <img src="/profile.jpg" alt="Vedant Hore" className="particle-fallback" />
      </div>
    );
  }

  return (
    <div className="particle-wrap" ref={wrapRef} aria-hidden="true">
      <div className="particle-halo" />
      <canvas ref={canvasRef} className="particle-canvas" />
    </div>
  );
}
