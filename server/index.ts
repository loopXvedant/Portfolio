import express, { Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { serveStatic } from "./static";
import { createServer } from "http";
import os from "os";

const app = express();
app.use((req, res, next) => {
  try {
    decodeURI(req.url);
    next();
  } catch {
    res.status(400).end();
  }
});

const httpServer = createServer(app);

// Allow raw JSON when needed
declare module "http" {
  interface IncomingMessage {
    rawBody?: Buffer;
  }
}

app.use(
  express.json({
    verify: (req: any, _res, buf) => {
      req.rawBody = buf;
    },
  })
);

app.use(express.urlencoded({ extended: false }));

// Simple log helper
function log(message: string, source = "server") {
  const time = new Date().toLocaleTimeString();
  console.log(`[${time}] [${source}] ${message}`);
}

// API Logging
app.use((req, res, next) => {
  const start = Date.now();
  const originalJson = res.json.bind(res);

  res.json = (data) => {
    const duration = Date.now() - start;
    if (req.path.startsWith("/api")) {
      log(`${req.method} ${req.path} ${res.statusCode} - ${duration}ms`);
    }
    return originalJson(data);
  };

  next();
});

(async () => {
  // Register routes before Vite
  await registerRoutes(httpServer, app);

  // Error handler
  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    log(`Error: ${message}`, "error");
  });

  // Attach Vite only during development
  if (process.env.NODE_ENV === "production") {
    serveStatic(app);
  } else {
    const { setupVite } = await import("./vite");
    await setupVite(httpServer, app);
  }

  // -------------------------------
  // 🚀 Final Server Listener (Windows Safe)
  // -------------------------------
  const port = Number(process.env.PORT) || 5000;

  httpServer.listen(port, "0.0.0.0", () => {
    const networks = os.networkInterfaces();
    let localIP = "localhost";

    for (const key in networks) {
      networks[key]?.forEach((net) => {
        if (net.family === "IPv4" && !net.internal) {
          localIP = net.address;
        }
      });
    }

    console.log("\n====================================");
    console.log(`⚡ Local:        http://localhost:${port}`);
    console.log(`📱 Mobile/Other: http://${localIP}:${port}`);
    console.log("====================================\n");
  });
})();
