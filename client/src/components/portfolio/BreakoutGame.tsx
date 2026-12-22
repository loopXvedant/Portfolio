import { useEffect, useRef, useState } from "react";

const W = 960;
const H = 520;

interface Brick {
  x: number;
  y: number;
  alive: boolean;
}

type GameState = "idle" | "playing" | "won" | "lost";

function buildBricks(): Brick[] {
  const off = document.createElement("canvas");
  off.width = W;
  off.height = 240;
  const octx = off.getContext("2d", { willReadFrequently: true });
  if (!octx) return [];
  octx.fillStyle = "#fff";
  octx.textAlign = "center";
  octx.textBaseline = "middle";
  octx.font = "900 118px 'Space Grotesk', Arial, sans-serif";
  octx.fillText("FIND THE", W / 2, 62);
  octx.fillText("BUG", W / 2, 182);
  let data: Uint8ClampedArray;
  try {
    data = octx.getImageData(0, 0, W, 240).data;
  } catch {
    return [];
  }
  const bricks: Brick[] = [];
  const step = 13;
  for (let y = 0; y < 240; y += step) {
    for (let x = 0; x < W; x += step) {
      const alpha = data[(y * W + x) * 4 + 3];
      if (alpha > 120) bricks.push({ x: x + step / 2, y: y + 36, alive: true });
    }
  }
  return bricks;
}

export function BreakoutGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState<GameState>("idle");
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const gameRef = useRef({
    bricks: [] as Brick[],
    paddleX: W / 2,
    ballX: W / 2,
    ballY: H - 90,
    vx: 4.2,
    vy: -5.2,
    keys: new Set<string>(),
    state: "idle" as GameState,
    score: 0,
    lives: 3,
  });
  gameRef.current.state = state;

  const reset = (toState: GameState) => {
    const g = gameRef.current;
    g.bricks = buildBricks();
    g.paddleX = W / 2;
    g.ballX = W / 2;
    g.ballY = H - 90;
    g.vx = 4.2 * (Math.random() > 0.5 ? 1 : -1);
    g.vy = -5.2;
    g.score = 0;
    g.lives = 3;
    setScore(0);
    setLives(3);
    setState(toState);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const g = gameRef.current;
    if (g.bricks.length === 0) g.bricks = buildBricks();

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.width * (H / W) * dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.width * (H / W)}px`;
    };
    resize();
    window.addEventListener("resize", resize);

    const toGameX = (clientX: number) => {
      const rect = canvas.getBoundingClientRect();
      return ((clientX - rect.left) / rect.width) * W;
    };
    const onPointerMove = (e: PointerEvent) => {
      g.paddleX = Math.max(70, Math.min(W - 70, toGameX(e.clientX)));
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (g.state !== "playing") return;
      if (["ArrowLeft", "ArrowRight", " "].includes(e.key)) e.preventDefault();
      g.keys.add(e.key);
    };
    const onKeyUp = (e: KeyboardEvent) => g.keys.delete(e.key);
    canvas.addEventListener("pointermove", onPointerMove);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    let raf = 0;
    let last = performance.now();
    const paddleW = 140;
    const paddleH = 12;
    const paddleY = H - 42;
    const ballR = 9;

    const step = (now: number) => {
      const dt = Math.min(2, (now - last) / 16.667);
      last = now;
      const scaleX = canvas.width / W;
      const scaleY = canvas.height / H;
      ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
      ctx.clearRect(0, 0, W, H);

      if (g.state === "playing") {
        if (g.keys.has("ArrowLeft")) g.paddleX = Math.max(70, g.paddleX - 9 * dt);
        if (g.keys.has("ArrowRight")) g.paddleX = Math.min(W - 70, g.paddleX + 9 * dt);

        g.ballX += g.vx * dt;
        g.ballY += g.vy * dt;
        if (g.ballX < ballR || g.ballX > W - ballR) {
          g.vx *= -1;
          g.ballX = Math.max(ballR, Math.min(W - ballR, g.ballX));
        }
        if (g.ballY < ballR) {
          g.vy = Math.abs(g.vy);
          g.ballY = ballR;
        }
        // Paddle collision
        if (
          g.vy > 0 &&
          g.ballY + ballR >= paddleY &&
          g.ballY - ballR <= paddleY + paddleH &&
          Math.abs(g.ballX - g.paddleX) <= paddleW / 2 + ballR
        ) {
          const offset = (g.ballX - g.paddleX) / (paddleW / 2);
          const speed = Math.min(9.5, Math.hypot(g.vx, g.vy) * 1.015);
          const angle = offset * 1.05;
          g.vx = Math.sin(angle) * speed;
          g.vy = -Math.cos(angle) * speed;
          g.ballY = paddleY - ballR - 1;
        }
        // Brick collision
        for (const brick of g.bricks) {
          if (!brick.alive) continue;
          const dx = g.ballX - brick.x;
          const dy = g.ballY - brick.y;
          if (dx * dx + dy * dy < (ballR + 5) * (ballR + 5)) {
            brick.alive = false;
            g.score += 10;
            setScore(g.score);
            if (Math.abs(dx) > Math.abs(dy)) g.vx *= -1;
            else g.vy *= -1;
            break;
          }
        }
        if (g.bricks.every((b) => !b.alive)) {
          setState("won");
        }
        if (g.ballY > H + 30) {
          g.lives -= 1;
          setLives(g.lives);
          if (g.lives <= 0) {
            setState("lost");
          } else {
            g.ballX = g.paddleX;
            g.ballY = H - 90;
            g.vx = 4.2 * (Math.random() > 0.5 ? 1 : -1);
            g.vy = -5.2;
          }
        }
      }

      // Bricks
      ctx.fillStyle = "rgba(240, 244, 248, 0.92)";
      for (const brick of g.bricks) {
        if (!brick.alive) continue;
        ctx.beginPath();
        ctx.arc(brick.x, brick.y, 4.4, 0, Math.PI * 2);
        ctx.fill();
      }
      // Paddle
      ctx.fillStyle = "#f2f5f8";
      const px = g.paddleX - paddleW / 2;
      ctx.beginPath();
      ctx.roundRect(px, paddleY, paddleW, paddleH, 6);
      ctx.fill();
      ctx.fillStyle = "#ff3b1f";
      ctx.fillRect(g.paddleX - 3, paddleY, 6, paddleH);
      // Ball
      const grad = ctx.createRadialGradient(g.ballX - 3, g.ballY - 3, 1, g.ballX, g.ballY, ballR + 6);
      grad.addColorStop(0, "#ffb199");
      grad.addColorStop(0.45, "#ff5a1f");
      grad.addColorStop(1, "rgba(255,59,31,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(g.ballX, g.ballY, ballR + 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ff3b1f";
      ctx.beginPath();
      ctx.arc(g.ballX, g.ballY, ballR, 0, Math.PI * 2);
      ctx.fill();

      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  return (
    <div className="game" ref={wrapRef}>
      <div className="game-hud">
        <span>
          SCORE <strong>{score}</strong>
        </span>
        <span className="game-lives" aria-label={`${lives} lives remaining`}>
          {[0, 1, 2].map((i) => (
            <span key={i} className={`game-life ${i < lives ? "is-on" : ""}`} />
          ))}
        </span>
        <span className="game-hint">MOUSE / TOUCH / ARROW KEYS</span>
      </div>
      <div className="game-stage">
        <canvas
          ref={canvasRef}
          className={`game-canvas ${state === "playing" ? "is-playing" : ""}`}
          aria-label="Breakout game - break the dot-matrix FIND THE BUG text"
        />
        {state !== "playing" && (
          <div className="game-overlay">
            <p className="game-overlay-title">
              {state === "idle" && "Destructible dot matrix. Break it if you can."}
              {state === "won" && "All bugs found. Clean sweep."}
              {state === "lost" && "The bugs escaped this time."}
            </p>
            <button type="button" className="btn btn-accent" onClick={() => reset("playing")}>
              {state === "idle" ? "Start game" : "Play again"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
