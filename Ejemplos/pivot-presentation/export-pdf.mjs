// Exporta cada slide del deck a una página de un PDF.
// Captura cada slide a 1920x1080 (lo que se ve en pantalla) y las une.
import puppeteer from "puppeteer";
import { writeFileSync } from "fs";

const BASE = "http://localhost:5180";
const SLIDES = 11;            // número de diapositivas
const W = 1920, H = 1080;     // resolución de captura (16:9)
const OUT = "C:/Users/RodrigoMl/Desktop/MarketLens - Slides.pdf";

const browser = await puppeteer.launch({
  headless: "new",
  args: ["--no-sandbox", "--force-device-scale-factor=2"], // 2x = nitidez
  defaultViewport: { width: W, height: H, deviceScaleFactor: 2 },
});

const page = await browser.newPage();
const images = [];

for (let i = 1; i <= SLIDES; i++) {
  await page.goto(`${BASE}/${i}`, { waitUntil: "networkidle0" });
  // Ocultar la barra inferior de controles del presentador (timer, flechas,
  // puntos) para que el PDF entregado muestre solo el contenido de la slide.
  await page.addStyleTag({
    content: `.fixed.bottom-0 { display: none !important; }`,
  });
  // Esperar a que termine la animación de entrada (framer-motion ~0.4s)
  await new Promise((r) => setTimeout(r, 1200));
  const shot = await page.screenshot({ type: "png" });
  images.push(Buffer.from(shot).toString("base64"));
  console.log(`Slide ${i}/${SLIDES} capturada`);
}

// Construir un HTML donde cada imagen ocupa una página completa 16:9
const pagesHtml = images
  .map(
    (b64) =>
      `<div class="page"><img src="data:image/png;base64,${b64}"/></div>`
  )
  .join("");

const html = `<!doctype html><html><head><style>
  @page { size: ${W}px ${H}px; margin: 0; }
  * { margin: 0; padding: 0; }
  html, body { background: #000; }
  .page { width: ${W}px; height: ${H}px; overflow: hidden; page-break-after: always; }
  .page:last-child { page-break-after: auto; }
  img { width: ${W}px; height: ${H}px; display: block; }
</style></head><body>${pagesHtml}</body></html>`;

await page.setContent(html, { waitUntil: "domcontentloaded", timeout: 120000 });
await new Promise((r) => setTimeout(r, 1500)); // dar tiempo a renderizar las imágenes
const pdf = await page.pdf({
  width: `${W}px`,
  height: `${H}px`,
  printBackground: true,
  pageRanges: `1-${SLIDES}`,
});

writeFileSync(OUT, pdf);
await browser.close();
console.log(`\n✅ PDF generado: ${OUT}  (${SLIDES} páginas)`);
