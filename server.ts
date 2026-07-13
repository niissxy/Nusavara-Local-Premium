import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

function getRequestProtocol(req: express.Request): string {
  const proto = req.headers["x-forwarded-proto"] || req.protocol;
  return typeof proto === "string" ? proto.split(",")[0].trim() : "http";
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // API or health check routes can be added here
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", time: new Date().toISOString() });
  });

  // Dev vs Prod handling
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });

    // Custom middleware to dynamically rewrite metadata domain in development
    app.use(async (req, res, next) => {
      const url = req.originalUrl;
      const acceptsHtml = req.headers.accept && req.headers.accept.includes("text/html");
      const isHtmlRoute = url === "/" || url === "/index.html" || (acceptsHtml && !url.startsWith("/api") && !url.includes("."));
      
      if (isHtmlRoute) {
        try {
          const rawHtml = fs.readFileSync(path.join(process.cwd(), "index.html"), "utf-8");
          const html = await vite.transformIndexHtml(url, rawHtml);
          
          // Get current request base URL
          const currentProtocol = getRequestProtocol(req);
          const currentHost = req.get("host") || "localhost:3000";
          const dynamicOrigin = `${currentProtocol}://${currentHost}`;

          // Replace hardcoded demo domain with the actual active host
          const modifiedHtml = html.replace(/https:\/\/nusavara-local-premium\.vercel\.app/g, dynamicOrigin);

          res.status(200).set({ "Content-Type": "text/html" }).end(modifiedHtml);
          return;
        } catch (e) {
          vite.ssrFixStacktrace(e as Error);
          next(e);
          return;
        }
      }
      next();
    });

    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");

    // Serve index.html dynamically in production with corrected social meta tags
    app.get("/", (req, res) => {
      try {
        const rawHtml = fs.readFileSync(path.join(distPath, "index.html"), "utf-8");
        const currentProtocol = getRequestProtocol(req);
        const currentHost = req.get("host") || "nusavara-local-premium.vercel.app";
        const dynamicOrigin = `${currentProtocol}://${currentHost}`;

        const modifiedHtml = rawHtml.replace(/https:\/\/nusavara-local-premium\.vercel\.app/g, dynamicOrigin);
        res.status(200).set({ "Content-Type": "text/html" }).end(modifiedHtml);
      } catch (err) {
        res.status(500).send("Error loading app shell");
      }
    });

    // Serve other built static assets
    app.use(express.static(distPath));

    // Fallback for SPA routing with dynamic metadata injection
    app.get("*", (req, res) => {
      try {
        const rawHtml = fs.readFileSync(path.join(distPath, "index.html"), "utf-8");
        const currentProtocol = getRequestProtocol(req);
        const currentHost = req.get("host") || "nusavara-local-premium.vercel.app";
        const dynamicOrigin = `${currentProtocol}://${currentHost}`;

        const modifiedHtml = rawHtml.replace(/https:\/\/nusavara-local-premium\.vercel\.app/g, dynamicOrigin);
        res.status(200).set({ "Content-Type": "text/html" }).end(modifiedHtml);
      } catch (err) {
        res.status(500).send("Error loading app shell");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Nusavara Server] Ready on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start Nusavara Express + Vite server:", err);
});
