// Convierte un cheatsheet HTML (A4 horizontal) en PDF de una página y en una vista previa JPG.
// Uso: CHROMIUM=/ruta/chrome node recursos/_cheatsheets/generar.js recursos/_cheatsheets/or-rr-rp.html pdf-files/temas/or-rr-rp.pdf images/cheatsheets/or-rr-rp_es.jpg
const path = require("path");
const { chromium } = require(path.join(__dirname, "../../prospecto/_plantilla/node_modules/playwright"));
(async () => {
  const [entrada, pdf, jpg] = process.argv.slice(2);
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  const p = await b.newPage({ viewport: { width: 1123, height: 794 }, deviceScaleFactor: 2 });
  await p.goto("file://" + path.resolve(entrada));
  // Llena la hoja: agranda el contenido (zoom de .cols) hasta justo antes de que desborde.
  const fr = await p.evaluate(() => { const cols=document.querySelector(".cols"); const cs=[...cols.children];
    const alto=c=>{const k=[...c.children]; return k.length? k[k.length-1].getBoundingClientRect().bottom-c.getBoundingClientRect().top : 0;};
    let f=getComputedStyle(cols).gridTemplateColumns.split(" ").map(parseFloat); const t=f.reduce((a,b)=>a+b,0); f=f.map(x=>x/t*cs.length);
    let mejor=f.slice(), peor=1e9;
    for(let it=0;it<40;it++){ cols.style.gridTemplateColumns=f.map(x=>x.toFixed(3)+"fr").join(" ");
      const h=cs.map(alto), mx=Math.max(...h); if(mx<peor){peor=mx; mejor=f.slice();}
      const m=h.reduce((a,b)=>a+b,0)/h.length; f=f.map((x,i)=>Math.min(1.9,Math.max(0.55,x*Math.pow(h[i]/m,0.35)))); }
    cols.style.gridTemplateColumns=mejor.map(x=>x.toFixed(3)+"fr").join(" "); return mejor.map(x=>x.toFixed(2)).join("/"); });
  const z = await p.evaluate(() => {
    const hoja = document.querySelector(".hoja"), cols = document.querySelector(".cols");
    const cabe = () => hoja.scrollHeight <= hoja.clientHeight + 1 && hoja.scrollWidth <= hoja.clientWidth + 1;
    let lo = 0.8, hi = 1.6;
    for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; cols.style.zoom = m; if (cabe()) lo = m; else hi = m; }
    cols.style.zoom = lo; return lo;
  });
  console.log("cols",fr,"zoom", z.toFixed(3));
  if (z < 0.85) console.warn("AVISO: hubo que achicar mucho; recorta texto");
  await p.addStyleTag({ content: "html,body{height:210mm;overflow:hidden}" });
  await p.pdf({ path: pdf, width: "297mm", height: "210mm", printBackground: true, pageRanges: "1" });
  if (jpg) await p.screenshot({ path: jpg, type: "jpeg", quality: 85 });
  await b.close();
})();
