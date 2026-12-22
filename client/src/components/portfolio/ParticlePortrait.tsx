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
  glow: number;
  phase: number;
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
    // Pre-rendered soft glow sprite for the brightest grains.
    const glowSprite = document.createElement("canvas");
    glowSprite.width = 64;
    glowSprite.height = 64;
    const gctx = glowSprite.getContext("2d");
    if (gctx) {
      const grad = gctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, "rgba(255,255,255,0.55)");
      grad.addColorStop(0.35, "rgba(255,255,255,0.16)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      gctx.fillStyle = grad;
      gctx.fillRect(0, 0, 64, 64);
    }
    let raf = 0;
    let running = true;
    let visible = true;
    let width = 0;
    let height = 0;
    const mouse = { x: -9999, y: -9999, active: false };
    const img = new Image();
    img.src = "/profile-particles.jpg";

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
      // Fine sampling field, but particles are NOT placed on this lattice:
      // strong deterministic jitter + variable keep-probability + mixed
      // sizes break the printed halftone grid into scattered reel dust.
      const cols = isMobile ? 150 : 230;
      const rows = Math.round(cols * (height / width));
      const sample = document.createElement("canvas");
      sample.width = cols;
      sample.height = rows;
      const sctx = sample.getContext("2d", { willReadFrequently: true });
      if (!sctx) return;

      // Derivative asset is already tightly cropped with a black background;
      // cover-fit it into the sample grid, anchored to the top.
      const targetAspect = cols / rows;
      const srcAspect = img.naturalWidth / img.naturalHeight;
      let sw = img.naturalWidth;
      let sh = img.naturalHeight;
      if (srcAspect > targetAspect) sw = sh * targetAspect;
      else sh = sw / targetAspect;
      const sx = (img.naturalWidth - sw) / 2;
      sctx.drawImage(img, sx, 0, sw, sh, 0, 0, cols, rows);
      let data: Uint8ClampedArray;
      try {
        data = sctx.getImageData(0, 0, cols, rows).data;
      } catch {
        setFailed(true);
        return;
      }

      // Deterministic hash so scatter is stable across loads/resizes.
      const rand = (a: number, b: number) => {
        let n = (a * 374761393 + b * 668265263) | 0;
        n = (n ^ (n >> 13)) | 0;
        n = Math.imul(n, 1274126177);
        return ((n ^ (n >> 16)) >>> 0) / 4294967295;
      };
      // Bell-ish jitter in [-1, 1]: most particles near home, some stray.
      const bell = (a: number, b: number) =>
        rand(a, b) + rand(a + 31, b + 17) - 1;

      const lumAt = new Float32Array(cols * rows);
      const warmAt = new Float32Array(cols * rows);
      for (let i = 0; i < cols * rows; i++) {
        const r = data[i * 4];
        const g = data[i * 4 + 1];
        const b = data[i * 4 + 2];
        lumAt[i] = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
        warmAt[i] = Math.max(0, (r - b) / 255);
      }

      particles = [];
      const cellW = width / cols;
      const cellH = height / rows;
      const scale = Math.max(0.55, Math.min(1, width / 600));
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const i = row * cols + col;
          const lum = lumAt[i];
          const warmth = warmAt[i];
          const rowFrac = row / rows;
          const ndx = (col / cols - 0.5) * 2;
          const ndy = (rowFrac - 0.42) * 2;
          const edgeDist = Math.sqrt(ndx * ndx + ndy * ndy);
          const edgeFade = Math.max(0, Math.min(1, (1.12 - edgeDist) / 0.42));
          if (edgeFade <= 0.02) continue;

          // Warm + bright = skin subject. Dark warm pixels inside the face
          // ellipse are features (eyes, brows, beard, hairline): render them
          // as small dark dots instead of leaving holes.
          const strength = Math.max(
            0,
            Math.min(1, (warmth * 2.6 + lum * 0.55 - 0.16) / 0.78),
          );
          const inFace =
            (ndx / 0.66) ** 2 + ((rowFrac - 0.36) / 0.4) ** 2 < 1;
          const isFeature = inFace && lum > 0.015 && lum < 0.42 && warmth > 0.012;

          // Hair / silhouette edge: strong luminance step on a dark warm
          // pixel. Dim silver dust here keeps the hair outline visible
          // against black instead of merging into it.
          const gx =
            col > 0 && col < cols - 1 ? Math.abs(lumAt[i + 1] - lumAt[i - 1]) : 0;
          const gy =
            row > 0 && row < rows - 1
              ? Math.abs(lumAt[i + cols] - lumAt[i - cols])
              : 0;
          const isEdge =
            Math.max(gx, gy) > 0.16 && lum < 0.38 && warmth > 0.006 && rowFrac < 0.5;

          if (strength <= 0.04 && !isFeature && !isEdge) continue;

          // Depth: dense and bright at face centre, thinning to dust at
          // the silhouette so edges dissolve instead of ending in a cut.
          const centre = Math.max(0, 1 - Math.sqrt(ndx * ndx + ((rowFrac - 0.38) * 2.2) ** 2) / 1.05);
          let keepProb: number;
          if (isFeature && strength <= 0.04) keepProb = 0.78;
          else if (isEdge && strength <= 0.04) keepProb = 0.72;
          else keepProb = (0.44 + strength * 0.55) * (0.62 + centre * 0.62);
          if (rand(col, row) > keepProb * (0.35 + edgeFade * 0.65)) continue;

          // Neck/shoulders fade out instead of forming a column.
          const neckFade =
            rowFrac <= 0.66
              ? 1
              : Math.max(0.08, 1 - ((rowFrac - 0.66) / 0.34) * 0.92);
          // Ears catch the light in the source photo; pull them back.
          const earDim =
            Math.abs(ndx) > 0.5 && Math.abs(ndx) < 0.82 && rowFrac > 0.28 && rowFrac < 0.54
              ? 0.68
              : 1;

          // Scatter: jitter spans multiple cells so no lattice survives.
          const hx = col * cellW + cellW / 2 + bell(col + 999, row) * cellW * 2.1;
          const hy = row * cellH + cellH / 2 + bell(col, row + 999) * cellH * 2.1;

          const shade =
            isFeature && strength <= 0.04
              ? 0.32 + lum * 0.85
              : isEdge && strength <= 0.04
                ? 0.42 + lum * 0.7
                : Math.max(0.1, Math.min(1, 0.24 + Math.pow(lum, 1.12) * 0.98));
          // Mixed sizes: mostly fine dust, a few larger glowing grains.
          const sizeRoll = rand(col + 55, row + 55);
          const size =
            Math.min(
              2.5,
              (0.52 + strength * 0.95) * (0.55 + sizeRoll * sizeRoll * 1.8),
            ) *
            scale *
            (0.65 + neckFade * 0.35);
          particles.push({
            hx,
            hy,
            x: hx + bell(col + 7, row + 7) * 70,
            y: hy + bell(col + 13, row + 13) * 70,
            vx: 0,
            vy: 0,
            size,
            alpha:
              (isFeature && strength <= 0.04
                ? 0.88
                : isEdge && strength <= 0.04
                  ? 0.74
                  : 0.36 + strength * 0.68) *
              (0.74 + rand(col + 77, row + 77) * 0.42) *
              (0.72 + centre * 0.45) *
              edgeFade *
              neckFade *
              earDim,
            shade: shade * (0.82 + earDim * 0.18),
            driftX: (rand(col + 21, row) - 0.5) * 220,
            driftY: -60 - rand(col, row + 21) * 240,
            // Only the brightest grains glow, softly.
            glow: shade > 0.78 && rand(col + 91, row + 91) < 0.55 ? 1 : 0,
            phase: rand(col + 111, row + 111) * Math.PI * 2,
          });
        }
      }

      // Loose dust halo: faint grains drifting off the silhouette, the
      // dissolve-into-air edge from the reference reel.
      const dustCount = isMobile ? 380 : 950;
      for (let k = 0; k < dustCount; k++) {
        const col = Math.floor(rand(k + 5000, 1) * cols);
        const row = Math.floor(rand(2, k + 5000) * rows);
        const i = row * cols + col;
        const lum = lumAt[i];
        const warmth = warmAt[i];
        const strength = Math.max(
          0,
          Math.min(1, (warmth * 2.6 + lum * 0.55 - 0.16) / 0.78),
        );
        if (strength <= 0.06) continue;
        const rowFrac = row / rows;
        if (rowFrac > 0.78) continue;
        const cx = width / 2;
        const cy = height * 0.42;
        const px = col * cellW;
        const py = row * cellH;
        const out = 8 + rand(k + 6000, 3) * rand(k + 7000, 4) * 86;
        const ang = Math.atan2(py - cy, px - cx) + bell(k + 8000, 5) * 0.7;
        const hx = px + Math.cos(ang) * out;
        const hy = py + Math.sin(ang) * out - rand(k + 9000, 6) * 18;
        particles.push({
          hx,
          hy,
          x: hx + bell(k + 11, 7) * 50,
          y: hy + bell(k + 12, 8) * 50,
          vx: 0,
          vy: 0,
          size: (0.35 + rand(k + 13, 9) * 0.85) * scale,
          alpha: 0.09 + rand(k + 14, 10) * 0.26,
          shade: 0.55 + rand(k + 15, 11) * 0.45,
          driftX: (rand(k + 16, 12) - 0.5) * 260,
          driftY: -80 - rand(k + 17, 13) * 260,
          glow: rand(k + 18, 14) < 0.08 ? 1 : 0,
          phase: rand(k + 19, 15) * Math.PI * 2,
        });
      }
    };

    const draw = (now = 0) => {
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
        // Gentle twinkle keeps the dust alive; off for reduced motion.
        const twinkle = reduced ? 1 : 0.92 + Math.sin(now * 0.0011 + p.phase) * 0.08;
        const fade = Math.min(1, p.alpha * twinkle) * (1 - d * 0.85);
        if (fade <= 0.01) continue;
        if (p.glow) {
          const gr = p.size * 5.2;
          ctx.globalAlpha = fade * 0.5;
          ctx.drawImage(glowSprite, p.x - gr, p.y - gr, gr * 2, gr * 2);
          ctx.globalAlpha = 1;
        }
        const v = Math.round(255 * p.shade);
        const blue = Math.min(255, Math.round(v * 1.04));
        ctx.fillStyle = `rgba(${v}, ${v}, ${blue}, ${fade.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      if (!running) return;
      if (visible && !document.hidden) draw(performance.now());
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
        <img src="/profile-particles.jpg" alt="Vedant Hore" className="particle-fallback" />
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
