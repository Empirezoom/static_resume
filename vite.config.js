import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const WORKSPACE_ROOT = __dirname;

const PUBLIC_FILES = new Set([
  "favicon.svg",
  "site.webmanifest",
  "sitemap.xml",
  "robots.txt",
  "dex.svg",
  "empirecodes_logo.jpg",
  "logo.jpg",
]);

const ALLOWED_LOCAL_PREFIXES = ["vendor/", "downloads/"];
const ALLOWED_EXACT_PATHS = new Set([
  ...PUBLIC_FILES,
  "FILE/Anthony_Matthew_CV_v7.pdf",
  "FILE/Anthony_Matthew_Canada_CV_v7.pdf",
  "FILE/Anthony_Matthew_v7_canada.pdf",
  "FILE/Anthony_Matthew_CV_v6.pdf",
  "FILE/empirecodes_speech.mp4",
  "Andriod_app_video.mp4",
]);

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
  ".eot": "application/vnd.ms-fontobject",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".pdf": "application/pdf",
  ".mp4": "video/mp4",
  ".apk": "application/vnd.android.package-archive",
};

function isAllowedPublicPath(relPath) {
  const clean = relPath.replace(/^\/+/, "").replace(/\\/g, "/");
  if (ALLOWED_EXACT_PATHS.has(clean)) return true;
  return ALLOWED_LOCAL_PREFIXES.some((prefix) => clean.startsWith(prefix));
}

function createStaticAssetMiddleware() {
  return (req, res, next) => {
    const rawUrl = (req.url || "").split("?")[0].split("#")[0];
    const relPath = decodeURIComponent(rawUrl).replace(/^\/+/, "");
    if (!relPath || !isAllowedPublicPath(relPath)) {
      return next();
    }

    const fullPath = path.resolve(WORKSPACE_ROOT, relPath);
    if (!fullPath.startsWith(WORKSPACE_ROOT) || !fs.existsSync(fullPath)) {
      return next();
    }

    const stat = fs.statSync(fullPath);
    if (!stat.isFile()) return next();

    const ext = path.extname(fullPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";

    const rangeHeader = req.headers.range;
    if (rangeHeader) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader);
      if (match) {
        const start = match[1] ? parseInt(match[1], 10) : 0;
        const end = match[2] ? Math.min(parseInt(match[2], 10), stat.size - 1) : stat.size - 1;
        res.statusCode = 206;
        res.setHeader("Content-Type", contentType);
        res.setHeader("Content-Range", `bytes ${start}-${end}/${stat.size}`);
        res.setHeader("Accept-Ranges", "bytes");
        res.setHeader("Content-Length", String(end - start + 1));
        fs.createReadStream(fullPath, { start, end }).pipe(res);
        return;
      }
    }

    res.statusCode = 200;
    res.setHeader("Content-Type", contentType);
    res.setHeader("Content-Length", String(stat.size));
    res.setHeader("Accept-Ranges", "bytes");
    fs.createReadStream(fullPath).pipe(res);
  };
}

function empirecodesStaticPlugin() {
  return {
    name: "empirecodes-static-assets",
    configureServer(server) {
      server.middlewares.use(createStaticAssetMiddleware());
    },
    configurePreviewServer(server) {
      server.middlewares.use(createStaticAssetMiddleware());
    },
    transformIndexHtml: {
      order: "post",
      handler(html) {
        const staticHeadLinks = [
          '    <link rel="icon" type="image/svg+xml" href="favicon.svg" />',
          '    <link rel="icon" type="image/jpeg" href="empirecodes_logo.jpg" />',
          '    <link rel="apple-touch-icon" sizes="180x180" href="empirecodes_logo.jpg" />',
          '    <link rel="image_src" href="https://empirecodes.com.ng/vendor/art/empirecodes-og-logo.jpg" />',
          '    <link rel="manifest" href="site.webmanifest" />',
          '    <link rel="sitemap" type="application/xml" title="Sitemap" href="sitemap.xml" />',
          '    <link rel="preload" as="image" href="empirecodes_logo.jpg" />',
          '    <link rel="preload" as="image" href="vendor/art/founder-portrait.jpg" />',
        ].join("\n");
        const vendorStyles = [
          '    <link rel="stylesheet" href="vendor/fonts/fonts.css" />',
          '    <link rel="stylesheet" href="vendor/fontawesome/css/all.min.css" />',
          '    <link rel="stylesheet" href="vendor/swiper/swiper-bundle.min.css" />',
        ].join("\n");
        const vendorScripts = [
          '    <script src="vendor/qrcode.min.js"></script>',
          '    <script src="vendor/lenis/lenis.min.js"></script>',
          '    <script src="vendor/gsap/gsap.min.js"></script>',
          '    <script src="vendor/gsap/ScrollTrigger.min.js"></script>',
          '    <script src="vendor/swiper/swiper-bundle.min.js"></script>',
        ].join("\n");

        return html
          .replace("<!-- STATIC_HEAD_LINKS_PLACEHOLDER -->", staticHeadLinks)
          .replace("<!-- VENDOR_STYLES_PLACEHOLDER -->", vendorStyles)
          .replace("<!-- VENDOR_SCRIPTS_PLACEHOLDER -->", vendorScripts);
      },
    },
    writeBundle(options) {
      const outDir = options.dir || path.resolve(WORKSPACE_ROOT, "dist");
      for (const file of PUBLIC_FILES) {
        const src = path.join(WORKSPACE_ROOT, file);
        if (fs.existsSync(src)) {
          fs.copyFileSync(src, path.join(outDir, file));
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), empirecodesStaticPlugin()],
  publicDir: false,
  build: {
    outDir: "dist",
    emptyOutDir: true,
    sourcemap: false,
    rollupOptions: {
      input: {
        main: path.resolve(WORKSPACE_ROOT, "index.html"),
        policy: path.resolve(WORKSPACE_ROOT, "policy.html"),
      },
    },
  },
});
