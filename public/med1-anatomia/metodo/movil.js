// (30/11/2026) La app en el móvil: complemento de movil.css. Solo actúa con pantallas de 640 px o menos.
// - En las tiras que se deslizan (asignaturas de la cabecera y barra de temas) deja a la vista la que está abierta
//   y sombrea el borde por el que hay más.
// - En pantallas táctiles quita las pistas de teclado («Teclado: A–E o 1–5», «Continuar ↵»), que ahí no sirven.
(() => {
  const movil = matchMedia("(max-width: 640px)");
  const tactil = matchMedia("(hover: none) and (pointer: coarse)");
  const TIRAS = ".top .subjects, .tema-bar.tp3";
  const centrada = new WeakMap(), oyendo = new WeakSet();

  const bordes = tira => {
    const fin = tira.scrollWidth - tira.clientWidth;
    tira.classList.toggle("mas-izda", tira.scrollLeft > 2);
    tira.classList.toggle("mas-dcha", fin > 2 && tira.scrollLeft < fin - 2);
  };
  const centrar = tira => {
    const on = tira.querySelector(".on");
    if (on && centrada.get(tira) !== on && tira.scrollWidth > tira.clientWidth) {
      const t = tira.getBoundingClientRect(), r = on.getBoundingClientRect();
      tira.scrollLeft += (r.left + r.width / 2) - (t.left + t.width / 2);
      centrada.set(tira, on);
    }
    if (!oyendo.has(tira)) { oyendo.add(tira); tira.addEventListener("scroll", () => bordes(tira), { passive: true }); }
    bordes(tira);
  };
  const sinTeclado = raiz => {
    raiz.querySelectorAll("p.hint:not(.mv-no)").forEach(p => { if (/^\s*(Teclado|Teklatua)\b/.test(p.textContent)) p.classList.add("mv-no"); });
    raiz.querySelectorAll("button").forEach(b => {
      const n = b.lastChild;
      if (n && n.nodeType === 3 && / ↵\s*$/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/ ↵\s*$/, "");
    });
  };

  let pendiente = false;
  const repasar = () => {
    pendiente = false;
    if (!movil.matches) return;
    document.querySelectorAll(TIRAS).forEach(centrar);
    if (tactil.matches) sinTeclado(document);
  };
  const pedir = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(repasar); } };

  const empezar = () => {
    new MutationObserver(pedir).observe(document.body, { childList: true, subtree: true });
    addEventListener("resize", pedir, { passive: true });
    movil.addEventListener?.("change", pedir);
    document.fonts?.ready.then(() => { document.querySelectorAll(TIRAS).forEach(t => centrada.delete(t)); pedir(); });
    pedir();
  };
  if (document.body) empezar(); else addEventListener("DOMContentLoaded", empezar, { once: true });
})();
