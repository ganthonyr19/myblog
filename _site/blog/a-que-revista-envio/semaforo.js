/* Semáforo de la revista · Blog · Anthony Romero-Cerdán · MIT
   Nueve preguntas de sí / no / no sé sobre una revista candidata.
   Orienta sobre su legitimidad; no evalúa si tu artículo encaja en ella
   ni reemplaza el criterio científico. */
(function () {
  "use strict";

  // tipo "alerta": responder "sí" es una señal de riesgo.
  // tipo "garantia": responder "no" es una señal de riesgo; "no sé" pide verificar.
  // peso 2 = bandera roja; peso 1 = precaución.
  var P = [
    { t: "¿Te garantizan la aceptación o una revisión por pares en pocos días?", tipo: "alerta", peso: 2,
      por: "Una revista seria no garantiza la aceptación de un manuscrito que todavía no ha revisado." },
    { t: "¿El cobro por publicar aparece recién después de la aceptación, o su web no dice cuánto ni por qué cobra?", tipo: "alerta", peso: 2,
      por: "Los cobros deben estar a la vista antes de enviar. Avisarlos después de aceptar es una práctica que describe el ICMJE en las revistas depredadoras." },
    { t: "¿Su nombre o su web se parecen mucho a los de otra revista conocida, o su dirección web no coincide con la que figura en las bases de datos?", tipo: "alerta", peso: 2,
      por: "Así operan las revistas secuestradas. Busca el título en el verificador de Retraction Watch y entra a la revista desde la base de datos, no desde un correo." },
    { t: "¿Te llegó una invitación por correo, sin que la conocieras, para enviarle un artículo?", tipo: "alerta", peso: 1,
      por: "Una invitación no prueba nada por sí sola, pero la solicitud agresiva e indiscriminada es parte de la definición de revista depredadora. Verifica la revista por tu cuenta." },
    { t: "¿Presume métricas que no verificas en su fuente (por ejemplo, un \"factor de impacto\" que no aparece en el JCR)?", tipo: "alerta", peso: 1,
      por: "Hay métricas con nombres parecidos al factor de impacto. Comprueba la cifra en el JCR, en Scopus o en SJR, no en la web de la revista." },
    { t: "¿Confirmaste en la propia base de datos (NLM Catalog, Master Journal List, Scopus, SciELO o DOAJ) que la revista está incluida hoy?", tipo: "garantia", peso: 1,
      por: "Lo que la revista dice de sí misma no basta: la inclusión se verifica en la base, y puede cambiar." },
    { t: "¿Su comité editorial tiene nombres y afiliaciones que puedes verificar?", tipo: "garantia", peso: 1,
      por: "En revistas depredadoras es frecuente que figuren editores sin su consentimiento." },
    { t: "¿Explica cómo es su revisión por pares (quién revisa, cuántos revisores, cómo se decide)?", tipo: "garantia", peso: 1,
      por: "Una revista seria describe su proceso editorial en su web." },
    { t: "¿Tú o tus colegas han leído o citado artículos de esa revista?", tipo: "garantia", peso: 1,
      por: "Conocer lo que publica es la mejor señal de que tu artículo encaja y de que la revista es real." }
  ];

  var resp = new Array(P.length).fill(null);   // "si" | "no" | "ns"

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  function evaluar() {
    var rojas = [], amarillas = [], dudas = 0, contestadas = 0;
    P.forEach(function (p, i) {
      var r = resp[i];
      if (r === null) return;
      contestadas++;
      var riesgo = (p.tipo === "alerta" && r === "si") || (p.tipo === "garantia" && r === "no");
      if (r === "ns") dudas++;
      if (riesgo) (p.peso === 2 ? rojas : amarillas).push(p.por);
      else if (r === "ns" && p.peso === 2) amarillas.push(p.por);
    });
    return { rojas: rojas, amarillas: amarillas, dudas: dudas, contestadas: contestadas };
  }

  function pintarResultado(caja) {
    var e = evaluar();
    caja.innerHTML = "";
    var clase, titulo, texto;
    if (e.contestadas === 0) {
      clase = "sem-vacio"; titulo = "Responde las preguntas";
      texto = "El resultado aparece aquí y se actualiza con cada respuesta.";
    } else if (e.rojas.length) {
      clase = "sem-rojo"; titulo = "Bandera roja";
      texto = "No envíes tu manuscrito hasta aclarar lo siguiente:";
    } else if (e.amarillas.length || e.dudas) {
      clase = "sem-ambar"; titulo = "Precaución";
      texto = e.amarillas.length ? "Verifica esto antes de decidir:"
        : "Respondiste \"no sé\" en " + e.dudas + (e.dudas === 1 ? " pregunta" : " preguntas") + ": averígualo antes de decidir.";
    } else if (e.contestadas < P.length) {
      clase = "sem-vacio"; titulo = "Vas bien";
      texto = "Sin señales de riesgo por ahora. Faltan " + (P.length - e.contestadas) + " preguntas.";
    } else {
      clase = "sem-verde"; titulo = "Sin señales de riesgo";
      texto = "Ninguna de tus respuestas sugiere una revista dudosa. Ahora decide si tu artículo encaja en ella: alcance, lector y tipo de artículo.";
    }
    caja.className = "sem-resultado " + clase;
    caja.appendChild(el("p", "sem-titulo", titulo));
    caja.appendChild(el("p", null, texto));
    var lista = e.rojas.concat(e.amarillas);
    if (lista.length) {
      var ul = el("ul");
      lista.forEach(function (t) { ul.appendChild(el("li", null, t)); });
      caja.appendChild(ul);
    }
  }

  function iniciar() {
    var raiz = document.getElementById("semaforo");
    if (!raiz) return;
    raiz.innerHTML = "";
    var ol = el("ol", "sem-lista");
    var caja = el("div", "sem-resultado");
    caja.setAttribute("aria-live", "polite");

    P.forEach(function (p, i) {
      var li = el("li", "sem-item");
      li.appendChild(el("p", "sem-preg", p.t));
      var g = el("div", "sem-ops");
      g.setAttribute("role", "group");
      g.setAttribute("aria-label", "Respuesta a la pregunta " + (i + 1));
      [["si", "Sí"], ["no", "No"], ["ns", "No sé"]].forEach(function (o) {
        var b = el("button", "sem-op", o[1]);
        b.type = "button";
        b.setAttribute("aria-pressed", "false");
        b.addEventListener("click", function () {
          resp[i] = resp[i] === o[0] ? null : o[0];
          Array.prototype.forEach.call(g.children, function (c) { c.setAttribute("aria-pressed", "false"); });
          if (resp[i] !== null) b.setAttribute("aria-pressed", "true");
          pintarResultado(caja);
        });
        g.appendChild(b);
      });
      li.appendChild(g);
      ol.appendChild(li);
    });

    var reiniciar = el("button", "sem-reinicio", "Empezar de nuevo");
    reiniciar.type = "button";
    reiniciar.addEventListener("click", function () {
      resp = new Array(P.length).fill(null);
      iniciar();
    });

    raiz.appendChild(ol);
    raiz.appendChild(caja);
    raiz.appendChild(reiniciar);
    pintarResultado(caja);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
