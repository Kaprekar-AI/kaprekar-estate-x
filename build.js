#!/usr/bin/env node
/**
 * Build script para Kaprekar Estate.X
 *
 * - Minifica CSS con clean-css (API de Node, sin shell)
 * - Minifica JS con terser (API de Node, sin shell)
 * - Copia el index.html al directorio _build con rutas corregidas
 * - Copia assets (imágenes, etc.) al directorio _build
 *
 * Uso: node build.js          -> build de producción en _build/
 *      node build.js --watch  -> recompilación al detectar cambios
 */

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname);
const SRC = ROOT;
const DIST = path.join(ROOT, "_build");

const SRC_CSS = path.join(SRC, "css", "style.css");
const SRC_CSS_RESPONSIVE = path.join(SRC, "css", "responsive-a11y.css");
const SRC_CSS_TYPOGRAPHY = path.join(SRC, "css", "typography.css");
const SRC_JS = path.join(SRC, "js", "main.js");
const SRC_HTML = path.join(SRC, "index.html");

const DIST_CSS = path.join(DIST, "css", "style.min.css");
const DIST_CSS_RESPONSIVE = path.join(DIST, "css", "responsive-a11y.min.css");
const DIST_CSS_TYPOGRAPHY = path.join(DIST, "css", "typography.min.css");
const DIST_JS = path.join(DIST, "js", "main.min.js");
const DIST_HTML = path.join(DIST, "index.html");

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function copyFile(src, dst) {
  fs.copyFileSync(src, dst);
}

function minifyCss() {
  const CleanCSS = require("clean-css");

  // style.css principal
  ensureDir(path.dirname(DIST_CSS));
  const css = fs.readFileSync(SRC_CSS, "utf8");
  const minified = new CleanCSS({
    level: 2,
    rebase: false,
    relativeTo: path.dirname(SRC_CSS),
  }).minify(css);
  fs.writeFileSync(DIST_CSS, minified.styles, "utf8");
  const size = fs.statSync(DIST_CSS).size;
  console.log(`[css] style.css -> css/style.min.css (${size} bytes)`);

  // responsive-a11y.css (capa de mejoras)
  ensureDir(path.dirname(DIST_CSS_RESPONSIVE));
  const cssResp = fs.readFileSync(SRC_CSS_RESPONSIVE, "utf8");
  const minifiedResp = new CleanCSS({
    level: 2,
    rebase: false,
    relativeTo: path.dirname(SRC_CSS_RESPONSIVE),
  }).minify(cssResp);
  fs.writeFileSync(DIST_CSS_RESPONSIVE, minifiedResp.styles, "utf8");
  const sizeResp = fs.statSync(DIST_CSS_RESPONSIVE).size;
  console.log(`[css] responsive-a11y.css -> css/responsive-a11y.min.css (${sizeResp} bytes)`);

  // typography.css (sistema tipográfico variable y fluido)
  ensureDir(path.dirname(DIST_CSS_TYPOGRAPHY));
  const cssTypo = fs.readFileSync(SRC_CSS_TYPOGRAPHY, "utf8");
  const minifiedTypo = new CleanCSS({
    level: 2,
    rebase: false,
    relativeTo: path.dirname(SRC_CSS_TYPOGRAPHY),
  }).minify(cssTypo);
  fs.writeFileSync(DIST_CSS_TYPOGRAPHY, minifiedTypo.styles, "utf8");
  const sizeTypo = fs.statSync(DIST_CSS_TYPOGRAPHY).size;
  console.log(`[css] typography.css -> css/typography.min.css (${sizeTypo} bytes)`);
}

function minifyJs() {
  const { minify_sync } = require("terser");
  ensureDir(path.dirname(DIST_JS));
  const code = fs.readFileSync(SRC_JS, "utf8");
  const result = minify_sync(code, {
    mangle: true,
    compress: {
      drop_console: false,
      drop_debugger: false,
    },
    format: {
      comments: /^!|@license|@preserve|@cc_on/i,
    },
  });
  if (result.error) {
    throw new Error(result.error.message || "Terser error");
  }
  fs.writeFileSync(DIST_JS, result.code, "utf8");
  const size = fs.statSync(DIST_JS).size;
  console.log(`[js] main.js -> js/main.min.js (${size} bytes)`);
}

function copyHtml() {
  ensureDir(path.dirname(DIST_HTML));
  let html = fs.readFileSync(SRC_HTML, "utf8");

  // Rutas de desarrollo -> rutas de producción minificadas
  html = html.replace(
    '<link rel="stylesheet" href="css/style.css">',
    '<link rel="stylesheet" href="css/style.min.css">'
  );
  html = html.replace(
    '<link rel="stylesheet" href="css/responsive-a11y.css">',
    '<link rel="stylesheet" href="css/responsive-a11y.min.css">'
  );
  html = html.replace(
    '<link rel="stylesheet" href="css/typography.css">',
    '<link rel="stylesheet" href="css/typography.min.css">'
  );
  html = html.replace(
    '<script src="js/main.js" defer></script>',
    '<script src="js/main.min.js" defer></script>'
  );

  fs.writeFileSync(DIST_HTML, html, "utf8");
  const size = fs.statSync(DIST_HTML).size;
  console.log(`[html] index.html -> index.html (${size} bytes)`);
}

function copyAssets() {
  const assetsSrc = path.join(SRC, "assets");
  const assetsDst = path.join(DIST, "assets");
  if (fs.existsSync(assetsSrc)) {
    ensureDir(assetsDst);
    function copyRecursive(src, dst) {
      const entries = fs.readdirSync(src, { withFileTypes: true });
      for (const entry of entries) {
        const s = path.join(src, entry.name);
        const d = path.join(dst, entry.name);
        if (entry.isDirectory()) {
          ensureDir(d);
          copyRecursive(s, d);
        } else {
          copyFile(s, d);
        }
      }
    }
    copyRecursive(assetsSrc, assetsDst);
    console.log(`[assets] assets/ -> assets/`);
  }
}

function build() {
  console.log("\n=== Kaprekar Estate.X — Build ===\n");
  try {
    minifyCss();
  } catch (e) {
    console.error("[css] Error:", e.message);
  }
  try {
    minifyJs();
  } catch (e) {
    console.error("[js] Error:", e.message);
  }
  copyHtml();
  copyAssets();
  console.log("\nBuild completo en _build/\n");
}

function watch() {
  build();
  console.log("Observando cambios...\n");
  const chokidar = require("chokidar");
  const watcher = chokidar.watch(
    [SRC_CSS, SRC_JS, SRC_HTML, path.join(SRC, "assets")],
    { ignoreInitial: true, persistent: true }
  );
  watcher.on("change", (file) => {
    console.log(`\nCambio detectado: ${file}`);
    build();
  });
}

const isWatch = process.argv.includes("--watch");
if (isWatch) {
  watch();
} else {
  build();
}
