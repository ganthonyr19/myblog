"""Renderiza una imagen (PNG) o un carrusel (PDF) de LinkedIn y revisa que nada se desborde.

Uso. Estilo azul y carrusel: copia el HTML dentro de myblog/images/marcas/ (ahí están sus fuentes y logos).
Estilos prospecto y receta: déjalo en esta carpeta plantillas/ (usa fuentes/ y logo-tinta.png) y copia aquí el emblema .svg de la serie desde myblog/images/marcas/.
  python3 render.py <archivo.html> <salida.png>   # una imagen 1080 x 1350
  python3 render.py <archivo.html> <salida.pdf>   # carrusel: una página por cada .lamina
En modo PDF también guarda <salida>-N.png de cada lámina para revisarlas.
"""
import sys, asyncio
from playwright.async_api import async_playwright

W, H = 1080, 1350
REVISION = """() => {
  const laminas = [...document.querySelectorAll('.lamina')];
  const cajas = laminas.length ? laminas : [document.body];
  const problemas = [];
  cajas.forEach((c, i) => {
    const r = c.getBoundingClientRect();
    const pie = c.querySelector('.pie');
    const tope = pie ? pie.getBoundingClientRect().top - 16 : r.bottom - 40;
    c.querySelectorAll('*').forEach(e => {
      if (e.matches('.cuerpo,.hoja') || e.closest('.pie') || e.closest('.curva') || e.closest('svg')) return;
      const b = e.getBoundingClientRect();
      if (!b.width || !b.height) return;
      if (b.right > r.right - 40 || b.left < r.left + 40) problemas.push(`lámina ${i+1}: <${e.tagName.toLowerCase()} class="${e.className}"> se sale por los lados`);
      if (b.bottom > tope) problemas.push(`lámina ${i+1}: <${e.tagName.toLowerCase()} class="${e.className}"> se encima con el pie (${Math.round(b.bottom)} > ${Math.round(tope)})`);
    });
    const cuerpo = c.querySelector('.cuerpo');
    if (cuerpo && !c.matches('.portada')) {
      // Carrusel: el contenido centrado debe ocupar al menos la mitad del espacio libre entre la cabecera y el pie.
      const hijos = [...cuerpo.children].map(e => e.getBoundingClientRect());
      const alto = Math.max(...hijos.map(b => b.bottom)) - Math.min(...hijos.map(b => b.top));
      const cab = c.querySelector('.cab').getBoundingClientRect().bottom;
      if (alto < 0.5 * (tope - cab)) problemas.push(`lámina ${i+1}: el contenido es pequeño para la lámina (${Math.round(alto)} de ${Math.round(tope - cab)} px): agranda la letra o junta láminas`);
    } else {
      const caja = c.querySelector('.hoja') || c;
      const ultimo = Math.max(...[...caja.children].filter(e => !e.matches('.pie,.curva,.firma,.sello')).map(e => e.getBoundingClientRect().bottom));
      if (tope - ultimo > 260) problemas.push(`lámina ${i+1}: queda un espacio vacío grande (${Math.round(tope - ultimo)} px) antes del pie`);
    }
  });
  return [cajas.length, [...new Set(problemas)]];
}"""

async def main(src, out):
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome")
        pg = await b.new_page(viewport={"width": W, "height": H})
        await pg.goto("file://" + src)
        await pg.evaluate("document.fonts.ready")
        await pg.wait_for_timeout(500)
        n, problemas = await pg.evaluate(REVISION)
        if out.endswith(".pdf"):
            await pg.pdf(path=out, width=f"{W}px", height=f"{H}px", print_background=True,
                         margin={"top": "0", "right": "0", "bottom": "0", "left": "0"})
            for i in range(n):
                await pg.set_viewport_size({"width": W, "height": H * n})
                await pg.screenshot(path=out[:-4] + f"-{i+1}.png", clip={"x": 0, "y": i * H, "width": W, "height": H})
        else:
            await pg.screenshot(path=out)
        await b.close()
        print(f"{n} lámina(s) → {out}")
        print("Revisión: sin problemas" if not problemas else "PROBLEMAS:\n- " + "\n- ".join(problemas))
        sys.exit(1 if problemas else 0)

asyncio.run(main(sys.argv[1], sys.argv[2]))
