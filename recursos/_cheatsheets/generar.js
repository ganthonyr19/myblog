// Convierte un cheatsheet HTML (A4 horizontal) en PDF de una página y en una vista previa JPG.
// Uso: CHROMIUM=/ruta/chrome node recursos/_cheatsheets/generar.js recursos/_cheatsheets/or-rr-rp.html pdf-files/temas/or-rr-rp.pdf images/cheatsheets/or-rr-rp_es.jpg
const path = require("path");
const { chromium } = require(path.join(__dirname, "../../prospecto/_plantilla/node_modules/playwright"));
(async () => {
  const [entrada, pdf, jpg] = process.argv.slice(2);
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  const p = await b.newPage({ viewport: { width: 1123, height: 794 }, deviceScaleFactor: 2 });
  await p.goto("file://" + path.resolve(entrada));
  const desborda = await p.evaluate(() => document.querySelector(".hoja").scrollHeight > document.querySelector(".hoja").clientHeight + 1);
  if (desborda) console.warn("AVISO: el contenido no cabe en una página");
  await p.pdf({ path: pdf, width: "297mm", height: "210mm", printBackground: true });
  if (jpg) await p.screenshot({ path: jpg, type: "jpeg", quality: 85 });
  await b.close();
})();
