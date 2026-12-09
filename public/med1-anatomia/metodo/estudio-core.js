// 25/11 (Ander): en Navidad (26 nov – 6 ene; 26/11 Ander: «activa navidad», antes empezaba el 1 dic) Hontza se viste de Olentzero o de Papá Noel, uno cada día.
// ?navidad=1 fuerza Olentzero, ?navidad=2 Papá Noel y ?navidad=0 lo quita. El parpadeo (capa con los ojos cerrados del búho
// normal) no se pone en Navidad, porque no encaja con el gorro. Poses solo navideñas: carbon, regalo, chocolate, jojojo;
// fuera de Navidad caen en una pose normal.
window.buhoSrc = (() => {
  const q = /[?&]navidad=([012])/.exec(location.search);
  const d = new Date(), m = d.getMonth();
  const temporada = m === 11 || (m === 0 && d.getDate() <= 6) || (m === 10 && d.getDate() >= 26);
  const dia = Math.floor((d - new Date(2026, 0, 1)) / 864e5);
  const traje = q ? ["", "navidad", "papanoel"][q[1]] : temporada ? (dia % 2 ? "papanoel" : "navidad") : "";
  window.BUHO_NAVIDAD = !!traje;
  window.BUHO_TRAJE = traje;
  const NORMAL = { carbon: "pensando", regalo: "celebrando", chocolate: "frente", jojojo: "celebrando", contento: "celebrando", saco: "frente" };
  const OLENTZERO = { jojojo: "celebrando" };
  return p => {
    if (window.APP_CONFIG?.buhoAlternativo) return window.APP_CONFIG.buhoAlternativo;
    if (!traje || p === "parpadeo") return `/metodo/buho/buho-${NORMAL[p] || p}.png`;
    return `/metodo/buho/${traje}/buho-${traje === "navidad" ? OLENTZERO[p] || p : p}.png`;
  };
})();
// Nieve en vez de confeti en Navidad (lo usa confetti() de estudio.js)
window.nieveNavidad = () => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < 70; i++) {
    const c = document.createElement("i");
    c.className = "copo";
    c.textContent = i % 3 ? "•" : "❄";
    c.style.left = `${Math.random() * 100}vw`;
    c.style.fontSize = `${10 + Math.random() * 16}px`;
    c.style.setProperty("--dx", `${(Math.random() - .5) * 80}px`);
    c.style.animationDuration = `${2.6 + Math.random() * 2.4}s`;
    c.style.animationDelay = `${Math.random() * .8}s`;
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 6200);
  }
};
// 17/11 (Ander: «las bolas negras no me molan», «párrafos que siguen en la próxima diapositiva»): apuntes pasados de PDF
// traen «●/○/■» escritos como texto (→ viñeta normal de nivel 1/2/3) y frases partidas por el salto de página, a veces
// entre dos partes de la misma diapositiva (→ se vuelven a unir). Los ficheros de datos no se tocan.
window.limpiaApunte = slides => {
  const BUL = { "●": 1, "○": 2, "■": 3 };
  const plain = x => (x || "").replace(/\*\*/g, "").trim();
  let n = 0, nb = 0;
  for (const s of slides) {
    if (!s.blocks) continue;
    s.blocks = s.blocks.map(b => {
      if (b.t !== "p" && b.t !== "li") return b;
      const m = /^\s*(\**)\s*([●○■])\s*/.exec(b.x || "");
      if (!m) return b;
      nb++;
      const l = BUL[m[2]];
      return { ...b, t: "li", ...(l > 1 ? { l } : {}), x: m[1] + (b.x || "").slice(m[0].length) };
    });
  }
  const OPC = /^(\*\*)?\s*([a-eA-E]|i{1,3}|iv)\s*(\*\*)?\s*[.)]\s/;   // opciones de examen «a) …», «b. …»
  const cortado = b => b && (b.t === "p" || b.t === "li") && plain(b.x).length > 30 && /[\p{L}\d,]$/u.test(plain(b.x)) && !OPC.test(b.x || "")
    && !/^[a-záéíóúñü]/.test(plain(b.x)) && (plain(b.x).length >= 60 || /[.,;:()→]/.test(plain(b.x)));   // no notas sueltas en minúscula ni pies de foto
  const sigue = b => b && b.t === "p" && !OPC.test(b.x || "") && /^(\*\*)?[a-záéíóúñü]/.test(b.x || "");
  const une = (a, b) => { a.x = a.x.replace(/\s+$/, "") + " " + b.x.replace(/^\s+/, ""); n++; };
  for (let k = 0; k < slides.length; k++) {
    const s = slides[k];
    if (!s.blocks) continue;
    for (let i = 0; i + 1 < s.blocks.length; i++) {
      while (i + 1 < s.blocks.length && cortado(s.blocks[i]) && sigue(s.blocks[i + 1])) { une(s.blocks[i], s.blocks[i + 1]); s.blocks.splice(i + 1, 1); }
    }
    const nx = slides[k + 1], a = s.blocks.at(-1);
    if (nx?.blocks?.length && s.part && nx.part && nx.part[0] === s.part[0] + 1 && nx.h === s.h && (nx.n || "") === (s.n || "")
        && cortado(a) && sigue(nx.blocks[0]) && (nx.blocks.length > 1 || (nx.imgs || []).length)) {
      une(a, nx.blocks[0]); nx.blocks.splice(0, 1);
    }
  }
  return { n, nb };
};
window.ESTUDIO = { temas: [], diapos: {} };
window.registerTema = tema => window.ESTUDIO.temas.push(tema);
// Portada con mapa mental en todos los temas (como en Derma): la primera diapositiva es siempre la portada.
// Si el apunte empieza con el título o el índice (aunque lleve número, p. ej. «1 GAIA: …»), esa es la portada;
// si empieza ya con contenido o fotos, se añade una portada delante. Las tablas-índice sueltas tras la portada se quitan.
window.registerDiapos = d => {
  const S = d.slides || [];
  window.limpiaApunte(S);
  const plain = b => (b.x || "").replace(/\*\*/g, "").trim();
  const titleLike = b => b.t === "table" || (b.t !== "ans" && plain(b).length < 90 && (/\bGAIA\b|\bTEMA\b|^T\d|AURKIBIDE|ÍNDICE|^[.\d\s]*$/i.test(plain(b)) || !plain(b)));
  const isTitleSlide = x => x && !(x.imgs || []).length && ((x.blocks || []).every(titleLike) ||
    (/\bGAIA\b|\bTEMA\b|^T\d/i.test(x.h || "") && x.blocks.filter(b => b.t !== "table").reduce((n, b) => n + plain(b).length, 0) < 300));
  const map = S.map((_, k) => k);
  let out;
  if (S.length && (!S[0].n || isTitleSlide(S[0]))) {
    out = [{ ...S[0], n: "", cover: 1 }];
    map[0] = 0;
  } else {
    out = [{ n: "", h: "Portada", blocks: [], imgs: [], part: null, cover: 1 }];
    if (S.length) map[0] = 1;
    if (S.length) out.push(S[0]);
  }
  for (let k = 1; k < S.length; k++) {
    const x = S[k];
    const loneIndex = out.length === 1 && !x.n && !(x.imgs || []).length && (x.blocks || []).length && x.blocks.every(b => b.t === "table");
    // antes del primer apartado: el índice en un recuadro y la nota «lo marcado en amarillo…» del apunte (aquí no hay amarillo)
    const tocBox = b => b.t === "table" && b.rows.length === 1 && b.rows[0].length === 1 && String(b.rows[0][0]).split("\n").length >= 8;
    const yellow = b => /horiz markatuta|marcad[oa]s? en amarillo|en amarillo/i.test(b.x || "") && plain(b).length < 300;
    if (out.length === 1 && !(x.imgs || []).length && (x.blocks || []).length && x.blocks.every(b => tocBox(b) || yellow(b))) { map[k] = -1; continue; }
    if (loneIndex) { map[k] = -1; continue; }
    map[k] = out.length; out.push(x);
  }
  out = window.recolocaFotos(d.tema, out, d.outline);
  const tidy = window.tidyDiapos(out);
  const fus = window.fusionaDiapos(d.tema, tidy.slides);
  const cut = window.cortaDiapos(d.tema, fus.slides);
  const jun = window.juntaSueltas(cut.slides);
  d.slides = window.subeTitulos(jun.slides);
  if (d.outline) d.outline = d.outline.filter(o => map[o.k] > 0 && fus.map[tidy.map[map[o.k]]] >= 0).map(o => ({ ...o, k: jun.map[cut.map[fus.map[tidy.map[map[o.k]]]]] }));
  window.ponPatrones(d);
  window.ESTUDIO.diapos[d.tema] = d;
};
// Capa de repaso (patrones-diapos.js): diapositiva de patrón tras cada enfermedad, «no confundir» y píldora de lo que ya ha caído. Los apuntes no se tocan.
// (02/12/2026, Ander) Las marcas «Ha caído» se suman: si varias caen en la misma diapositiva se juntan sus años y sus
// preguntas (antes la última pisaba a las demás). Las de exámenes que no estaban enlazados van en data/caidos-examenes.js.
const caidoAno = l => /clase/i.test(l) ? -1 : Number((String(l).match(/\d{4}/) || [0])[0]);
window.caidoEtiqueta = ls => {
  const o = [...ls].sort((a, b) => caidoAno(b) - caidoAno(a));
  return o.length > 3 ? `${o.slice(0, 2).join(" · ")} · +${o.length - 2}` : o.join(" · ");
};
window.ponPatrones = d => {
  const P = window.ESTUDIO_PATRONES?.[d.tema];
  const text = s => (s.blocks || []).flatMap(b => b.t === "table" ? b.rows.flat() : [b.x || ""]).join(" ");
  const marca = (c, q) => {
    const re = new RegExp(c.re, "i");
    d.slides.filter(s => s.n === c.n && re.test(text(s))).forEach(s => {
      s.caidoL = [...new Set([...(s.caidoL || []), ...String(c.ex).split(" · ")])];
      if (q?.length) s.caidoQ = [...new Set([...(s.caidoQ || []), ...q])];
      s.caido = window.caidoEtiqueta(s.caidoL);
    });
  };
  for (const c of P?.caidos || []) marca(c, window.ESTUDIO_CAIDOS_Q?.caidos?.[`${d.tema}|${c.n}|${c.re}`]);  // preguntas de examen detrás de la píldora
  for (const c of window.ESTUDIO_CAIDOS_MAS?.[d.tema] || []) marca(c, c.q);
  if (!P) return;
  for (const p of P.patrones) {
    const at = d.slides.map(s => s.n).lastIndexOf(p.tras);  // las ya puestas llevan su mismo n: la siguiente va detrás
    if (at < 0) { console.warn("Patrón sin apartado:", d.tema, p.tras); continue; }
    const clean = x => x.replace(/\*\*/g, "");
    const blocks = p.tipo === "comparar"
      ? [...p.filas.map(r => ({ t: "li", x: `${r.k}: ${p.cols.map((c, j) => `${c}, ${clean(r["abcd"[j]] || "—")}`).join(". ")}.` })), ...(p.igual ? [{ t: "p", x: p.igual }] : [])]
      : [...(p.lema ? [{ t: "p", x: clean(p.lema) }] : []), ...p.filas.map(r => ({ t: "li", x: `${r.k}: ${clean(r.v)}.` }))];
    d.slides.splice(at + 1, 0, { n: d.slides[at].n, h: p.h, sec: d.slides[at].sec, blocks, imgs: [], patron: { ...p, sec: p.sec || P.sec } });
    if (d.outline) d.outline.forEach(o => { if (o.k > at) o.k++; });
  }
};
// Orden de lectura más limpio sin tocar los apuntes generados (docx_a_diapos.py + extra_diapos.js siguen igual):
// 1) viñetas «•» escritas como texto → lista; lo que cuelga de un «…:» → segundo nivel
// 2) trozos sueltos de un mismo apartado (una frase y nada más) → se juntan con su vecino si caben
// 3) frase de entrada de un apartado padre sola en su diapositiva → entradilla de su primer subapartado
window.tidyDiapos = slides => {
  const plain = x => (x || "").replace(/\*\*/g, "").trim();
  const words = s => (s.blocks || []).reduce((n, b) => n + (b.t === "table" ? b.rows.flat().join(" ") : plain(b.x)).split(/\s+/).filter(Boolean).length, 0);
  const nImg = s => (s.imgs || []).length;
  const hasTable = s => (s.blocks || []).some(b => b.t === "table");
  const ANN = /\b(hurrengo(ak)?|honako(ak)?|hauek|ondorengo(ak)?|siguientes?|los siguientes|las siguientes|son|incluye|incluyen|destacan|tipos|motak|ditu|dira|daude|ditugu|izan daitezke|puede ser|pueden ser)\s*:$/i;
  const label = x => /^\*\*[^*]{1,80}?:\s*\*\*|^\*\*[^*]{1,80}\*\*\s*:/.test(x);   // «**Kiesselbach-en plexua:** …»: hermano, no hijo
  // tablas que estaban como captura (tablas-fotos.js) → tabla de verdad al final del texto; la imagen queda como «original»
  const TAB = window.ESTUDIO_TABLAS || {};
  for (const s of slides) {
    const t = (s.imgs || []).filter(x => TAB[x]);
    if (!t.length) continue;
    // keep: la foto lleva además un dibujo (tabla + figura) → se queda a la vista
    s.imgs = s.imgs.filter(x => !TAB[x] || TAB[x].keep);
    s.blocks = [...(s.blocks || []), ...t.map(x => ({ t: "table", rows: TAB[x].rows, cap: TAB[x].t, nota: TAB[x].nota, lista: TAB[x].lista, orig: TAB[x].keep ? "" : x }))];
  }
  let prevS = null, carry = false;   // la lista anunciada sigue en la parte siguiente del mismo apartado
  for (const s of slides) {
    if (s.cover || !s.blocks) continue;
    const cont = prevS && s.part && prevS.part && s.part[0] === prevS.part[0] + 1 && s.h === prevS.h && (s.n || "") === (prevS.n || "") && JSON.stringify(s.sub || null) === JSON.stringify(prevS.sub || null);
    const inherit = cont ? carry : false;
    prevS = s; carry = false;
    s.blocks = s.blocks.map(b => b.t === "p" && /^\s*[•▪◦·]\s*/.test(b.x || "") ? { ...b, t: "li", x: b.x.replace(/^\s*[•▪◦·]\s*/, "") }
      : b.t === "li" && /^\s*[-•▪◦·]\s+/.test(b.x || "") ? { ...b, x: b.x.replace(/^\s*[-•▪◦·]\s+/, "") } : b);
    // «Leve: <5% / Moderado: 5-10% / Grave: >10%»: tres o más líneas cortas «clave: valor» seguidas → tabla pequeña sin cabecera
    const kv = b => (b.t === "p" || b.t === "li") && !b.l && /^\**([^:*]{1,40}?)\**\s*:\s*\**([^:]+?)\**$/.exec(plain(b.x));
    const okKv = m => m && m[1].split(/\s+/).length <= 4 && m[2].split(/\s+/).length <= 6 && !/[.;]\s*\S/.test(m[2]) && !/^[^a-záéíóúñ]{6,}$/.test(m[2]);
    for (let i = 0; i < s.blocks.length; i++) {
      let j = i;
      while (j < s.blocks.length && okKv(kv(s.blocks[j]))) j++;
      if (j - i >= 3) {
        const rows = s.blocks.slice(i, j).map(b => { const m = kv(b); return [`**${m[1].trim()}**`, m[2].trim().replace(/\.$/, "")]; });
        s.blocks = [...s.blocks.slice(0, i), { t: "table", rows, nohead: 1 }, ...s.blocks.slice(j)];
      }
    }
    if (s.blocks.some(b => b.l > 1)) continue;
    // «**Estreptokokoak:** … Hurrengo infekzioak sortuko ditu:» anuncia una lista: lo que sigue (aunque sean «**X:**») cuelga de él
    // «**HIPERQUERATOSIS**: … Puede ser:» → «**Ortoqueratótica**», «**Paraqueratósica**» cuelgan; el siguiente en MAYÚSCULAS («**PAPILOMATOSIS**») vuelve arriba
    const capsLabel = x => { const m = /^\*\*([^*]+)\*\*/.exec(x || ""); return !!m && /[A-ZÁÉÍÓÚÑ]{4}/.test(m[1]) && m[1] === m[1].toUpperCase(); };
    let open = false, ann = inherit;
    s.blocks = s.blocks.map(b => {
      if (b.t !== "li") { open = ann = false; return b; }
      const t = plain(b.x);
      if (ann && ann.caps && capsLabel(b.x)) ann = false;
      if (ann && !t.endsWith(":")) return { ...b, l: 2 };
      if (open && !label(b.x) && !t.endsWith(":") && t.split(/\s+/).length <= 18) return { ...b, l: 2 };
      open = t.endsWith(":");
      ann = open && label(b.x) && t.split(/\s+/).length > 3 && ANN.test(t) && { caps: capsLabel(b.x) };
      return b;
    });
    carry = ann;
  }
  const same = (a, b) => a && b && !a.cover && !b.cover && (a.n || "") === (b.n || "") && a.h === b.h && JSON.stringify(a.sub || null) === JSON.stringify(b.sub || null);
  // «Errefluxua › Diagnostikoa» + «Errefluxua › Tratamendua»: mismo apartado, subtítulos genéricos → una diapositiva con subtítulos dentro
  const GEN = /^(kontzeptua|definizioa|sarrera|diagnostikoa|tratamendua|klinika|etiologia|etiopatogenia|epidemiologia|konplikazioak|sintomak|fisiopatologia|pronostikoa|eboluzioa|patogenia|histologia|prebentzioa|azterketa osagarriak|diagnostiko diferentziala|concepto|definición|introducción|diagnóstico|tratamiento|clínica|etiología|epidemiología|complicaciones|pronóstico|evolución|histología|prevención|pruebas complementarias|diagnóstico diferencial|clínica y diagnóstico|diagnóstico y tratamiento)\s*:?$/i;
  const tail = s => (s.sub || []).slice(0, -1).join("›");
  const sibling = (a, b) => a && b && !a.cover && !b.cover && (a.n || "") === (b.n || "") && a.h === b.h && b.sub?.length && GEN.test(plain(b.sub[b.sub.length - 1]))
    && (JSON.stringify(a.sub || []) === JSON.stringify(b.sub.slice(0, -1)) || (a.sub?.length === b.sub.length && tail(a) === tail(b) && GEN.test(plain(a.sub[a.sub.length - 1]))));
  const fits = (a, b) => {
    const w = words(a) + words(b), im = nImg(a) + nImg(b);
    if (im > 3 || (hasTable(a) && hasTable(b))) return false;
    return w <= (im ? 85 : 115) || (Math.min(words(a), words(b)) <= 12 && w <= (im ? 110 : 140));
  };
  const join = (a, b) => {
    const o = { ...a, blocks: [...a.blocks, ...b.blocks], imgs: [...(a.imgs || []), ...(b.imgs || [])] };
    for (const k of ["caps", "tags"]) if (a[k] || b[k]) o[k] = { ...(a[k] || {}), ...(b[k] || {}) };
    for (const k of ["xi", "xq"]) if (a[k] || b[k]) o[k] = [...(a[k] || []), ...(b[k] || [])];
    if (a.xs || b.xs) o.xs = a.xs || b.xs;
    return o;
  };
  const out = [], map = [];
  slides.forEach((s, k) => {
    const prev = out[out.length - 1];
    if (same(prev, s) && fits(prev, s)) { out[out.length - 1] = join(prev, s); map[k] = out.length - 1; return; }
    // el texto corto sube con su apartado; las fotos que no caben se quedan en la siguiente (diapositiva de fotos)
    if (same(prev, s) && nImg(s) && words(s) <= 15 && words(prev) + words(s) <= 140 && !hasTable(s)) {
      out[out.length - 1] = { ...prev, blocks: [...prev.blocks, ...s.blocks] };
      s = { ...s, blocks: [] };
    }
    if (sibling(prev, s) && !prev.part && !s.part && fits(prev, s)) {
      const o = join(prev, { ...s, blocks: [{ t: "h3", x: plain(s.sub[s.sub.length - 1]).replace(/:$/, "") }, ...s.blocks] });
      if (!prev.blocks.some(b => b.t === "h3") && prev.sub && GEN.test(plain(prev.sub[prev.sub.length - 1]))) { o.blocks.unshift({ t: "h3", x: plain(prev.sub[prev.sub.length - 1]).replace(/:$/, "") }); o.sub = prev.sub.slice(0, -1); if (!o.sub.length) delete o.sub; }
      out[out.length - 1] = o; map[k] = out.length - 1; return;
    }
    map[k] = out.length; out.push(s);
  });
  // entradilla: «2 Anatomia klinikoa» con una frase y sin fotos, seguido de «2.1 …»
  const fin = [], map2 = [];
  for (let k = 0; k < out.length; k++) {
    const s = out[k], nx = out[k + 1];
    if (s.n && nx?.n?.startsWith(s.n + ".") && !s.cover && !nImg(s) && !hasTable(s) && words(s) <= 30 && !out.some((x, j) => j !== k && same(x, s))) {
      out[k + 1] = { ...nx, blocks: [...s.blocks.map(b => ({ ...b, lead: 1 })), ...nx.blocks] };
      map2[k] = fin.length; continue;
    }
    map2[k] = fin.length; fin.push(out[k]);
  }
  // partes («2/3») recontadas
  for (let k = 0; k < fin.length;) {
    let e = k; while (same(fin[e], fin[e + 1])) e++;
    for (let j = k; j <= e; j++) fin[j] = { ...fin[j], part: e > k ? [j - k + 1, e - k + 1] : null };
    k = e + 1;
  }
  return { slides: fin, map: slides.map((_, k) => map2[map[k]]) };
};
// partes («2/3»): diapositivas seguidas del mismo apartado
window.cuentaPartes = out => {
  const same = (a, b) => a && b && !a.cover && !b.cover && (a.n || "") === (b.n || "") && a.h === b.h && JSON.stringify(a.sub || null) === JSON.stringify(b.sub || null);
  for (let k = 0; k < out.length;) {
    let e = k; while (same(out[e], out[e + 1])) e++;
    for (let j = k; j <= e; j++) out[j] = { ...out[j], part: e > k ? [j - k + 1, e - k + 1] : null };
    k = e + 1;
  }
  return out;
};
// Enfermedades explicadas dos veces en el mismo tema (apunte de este año + comisión de otro año) → una sola vez, sin tocar el apunte.
// Diapositiva: «n» o «n|texto» (apartado n que contiene ese texto). Bloques: trozo de texto (sin **), «=texto» si es exacto,
// "*" todos; en un párrafo de varias líneas se lleva solo la línea. Fotos: trozo final del nombre, "*" todas.
//   lleva: bloques (b) y fotos (f) de una diapositiva a otra (a), al final o tras el bloque con «tras»; pre = frase del apunte delante
//   quita: bloques o fotos repetidos (o sobrantes);  junta: diapositivas enteras detrás de las de «a», con su título (h3: "titulo" → lo que lo distingue)
// Lo que se queda vacío desaparece.
window.ESTUDIO_FUSION = {
  // orl10: el 11/11 se reordenó el propio orl10-diapos.js; ya no necesita fusiones.
};
window.fusionaDiapos = (tema, slides) => {
  const F = window.ESTUDIO_FUSION[tema];
  if (!F) return { slides, map: slides.map((_, k) => k) };
  const plain = x => String(x || "").replace(/\*\*/g, "").trim();
  const text = s => [s.h, ...(s.sub || []), ...(s.blocks || []).map(b => b.t === "table" ? b.rows.flat().join(" ") : b.x)].map(plain).join(" ");
  const words = s => (s.blocks || []).reduce((n, b) => n + plain(b.t === "table" ? b.rows.flat().join(" ") : b.x).split(/\s+/).filter(Boolean).length, 0);
  let out = slides.map(s => ({ ...s, blocks: [...(s.blocks || [])], imgs: [...(s.imgs || [])] }));
  const home = new Map(out.map((s, k) => [s, k]));
  const pick = sel => { const [n, t] = sel.split("|"); return out.filter(s => !s.cover && (s.n || "") === n && (!t || text(s).includes(t))); };
  const hit = (x, q) => q.startsWith("=") ? plain(x) === q.slice(1) : plain(x).includes(q);
  // saca de s los bloques pedidos (o la línea, si el párrafo tiene varias) y los devuelve en orden
  const take = (s, qs) => {
    if (qs === "*") { const b = s.blocks; s.blocks = []; return b; }
    const got = [];
    s.blocks = s.blocks.flatMap(b => {
      const box = b.t === "table" && b.rows.length === 1 && b.rows[0].length === 1;   // recuadro: va por líneas, como un párrafo
      if (b.t === "table" && !box) { if (qs.some(q => hit(b.rows.flat().join(" "), q))) { got.push(b); return []; } return [b]; }
      const L = (box ? b.rows[0][0] : b.x || "").split("\n");
      if (L.length > 1) {
        const keep = L.filter(l => !(qs.some(q => hit(l, q)) && got.push(box ? { t: "li", x: l } : { ...b, x: l })));
        return keep.length ? [box ? { ...b, rows: [[keep.join("\n")]] } : { ...b, x: keep.join("\n") }] : [];
      }
      if (box) { if (qs.some(q => hit(L[0], q))) { got.push(b); return []; } return [b]; }
      if (qs.some(q => hit(b.x, q))) { got.push(b); return []; }
      return [b];
    });
    return got;
  };
  const takeImgs = (s, fs) => { if (!fs) return []; const got = s.imgs.filter(x => fs === "*" || fs.some(y => x.includes(y + "."))); s.imgs = s.imgs.filter(x => !got.includes(x)); return got; };
  for (const op of F) {
    if (op.quita) { for (const s of pick(op.quita)) { take(s, op.b || []); takeImgs(s, op.f); } continue; }
    if (op.lleva) {
      const to = pick(op.a).reduce((m, s) => !m || s.imgs.length < m.imgs.length ? s : m, null);
      if (!to) continue;
      let bl = [], im = [], caps = {};
      for (const s of pick(op.lleva)) { bl.push(...take(s, op.b || [])); const g = takeImgs(s, op.f); im.push(...g); for (const x of g) if (s.caps?.[x]) caps[x] = s.caps[x]; }
      bl = bl.map(b => ({ ...b, l: undefined }));
      if (bl.length) bl = [...(op.h3 ? [{ t: "h3", x: op.h3 }] : []), ...(op.pre ? [{ t: "li", x: op.pre }] : []), ...bl];
      const at = op.tras ? to.blocks.findIndex(b => b.t !== "table" && hit(b.x, op.tras)) : -1;
      to.blocks = at >= 0 ? [...to.blocks.slice(0, at + 1), ...bl, ...to.blocks.slice(at + 1)] : [...to.blocks, ...bl];
      to.imgs.push(...im.filter(x => !to.imgs.includes(x)));
      if (Object.keys(caps).length) to.caps = { ...(to.caps || {}), ...caps };
      continue;
    }
    if (op.junta) {
      const mv = pick(op.junta), tg = pick(op.a);
      if (!mv.length || !tg.length) continue;
      const a = tg[tg.length - 1];
      out = out.filter(s => !mv.includes(s));
      const strip = s => plain(s.h).startsWith(plain(a.h)) ? plain(s.h).slice(plain(a.h).length).trim() : "";
      const re = mv.map((s, i) => {
        const h3 = op.h3 === "titulo" ? strip(s) : i === 0 ? op.h3 : "";
        return { ...s, n: a.n, h: a.h, sec: a.sec, sub: a.sub, xs: a.xs, blocks: [...(h3 && (op.h3 !== "titulo" || h3 !== strip(mv[i - 1] || {})) ? [{ t: "h3", x: h3[0] + h3.slice(1).toLowerCase() }] : []), ...s.blocks] };
      });
      // trozos pequeños seguidos → juntos si caben
      const packed = [];
      for (const s of re) {
        const p = packed[packed.length - 1];
        if (p && words(p) + words(s) <= 110 && p.imgs.length + s.imgs.length <= 3) { p.blocks.push(...s.blocks); p.imgs.push(...s.imgs); if (s.caps) p.caps = { ...(p.caps || {}), ...s.caps }; }
        else packed.push(s);
      }
      out.splice(out.indexOf(a) + 1, 0, ...packed);
    }
  }
  out = out.filter(s => s.cover || s.imgs.length || s.blocks.some(b => b.t !== "h3"));
  // si la primera diapositiva de un apartado se ha ido, el índice lleva a la siguiente que queda de ese apartado
  const idx = slides.map((_, k) => out.findIndex(x => home.get(x) === k));
  const map = slides.map((s, k) => { for (let j = k; j < slides.length && slides[j].n === s.n && slides[j].h === s.h; j++) if (idx[j] >= 0 && out[idx[j]].n === s.n) return idx[j]; return -1; });
  return { slides: window.cuentaPartes(out), map };
};
// Diapositivas demasiado cargadas → en dos o más, sin tocar el apunte (se corta lo que ya se ve, tras tidyDiapos).
// [tema, principio del título, partes]; cada parte: at = texto donde empieza (sin **; la 1.ª empieza al principio),
// h3 = subtítulo opcional, i = fotos que lleva (trozo final del nombre); las fotos sin parte se quedan en la 1.ª.
// Solo se corta si están todos los «at»; una tabla se parte por filas (repite la cabecera) y un recuadro por líneas.
window.ESTUDIO_CORTES = [
  ["orl5", "Aho-barrunbearen eta faringearen", [{ h3: "Aho-barrunbea", i: ["a17", "a19"] }, { h3: "Faringea", at: "Faringea: garezur-oinarritik", i: ["a15", "a16", "a18"] }]],
  ["orl1", "Epistaxiaren tratamendu mailakatua", [{}, { at: "Aurreko taponamendua" }]],
  ["tema14", "Livedo reticularis", [{}, { at: "Mecanismo" }]],
  ["tema17", "LUPUS ERITEMATOSO", [{}, { at: "Dominio clínico" }]],
  ["kardio1", "Sakoneko zainetako tronbosia", [{ i: ["image15"] }, { at: "ZAINETAKO GAIXOTASUN TRONBOENBOLIKOAREN PROFILAXIA", i: ["image27"] }, { at: "ANTIKOAGULANTE ZUZENAK:", i: ["image44"] }]],
  ["kardio2", "DIAGNOSTIKOA", [{}, { at: "IRIZPIDE TXIKIAK" }]],
  ["kardio3", "DUKE-ren irizpideak", [{}, { at: "b. Asaldura endokardikoaren ebidentzia" }, { at: "2. PROBABILITATE BAXUKOAK" }]],
  ["kirugia5", "Laburpena", [{}, { h3: "Toraxeko zatia", at: "Hasteko toraxean dagoen" }, { h3: "Abdomeneko zatia eta anastomosia", at: "Urdaila pareko egituretatik" }, { h3: "Fugak, kolona, alde onak eta txarrak", at: "Izan ere, fuga anastomosikoan" }]],
  ["kirugia8", "Linfadenektomia", [{ i: ["image52", "image15", "image11", "image5"] }, { h3: "Gastroepiploikoak eta 6. taldea", at: "Gantza kentzean, eskumarantz", i: ["image13"] },
    { h3: "Duodenoaren mozketa eta D2 (8, 9, 11)", at: "Hurrengo pausoa, ezkerreko gantza", i: ["image36"] }, { h3: "D2 (1, 7, 8, 9) eta urdailaren mozketa", at: "D2 linfadenektomia (1.", i: ["image3", "image7", "image47"] }]],
  ["kirugia15", "Tratamendua", [{}, { at: "Klinika: asintomatikoa" }, { at: "Konplikazio ohikoenak" }]],
];
window.cortaDiapos = (tema, slides) => {
  const C = window.ESTUDIO_CORTES.filter(c => c[0] === tema);
  if (!C.length) return { slides, map: slides.map((_, k) => k) };
  // posición de «at» en un texto con ** (pueden caer en medio)
  const find = (x, at) => { const m = new RegExp(at.split("").map(c => c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("\\**")).exec(x || ""); return m ? m.index : -1; };
  const halves = (x, i) => { let a = x.slice(0, i).replace(/\s+$/, ""), b = x.slice(i); if ((a.match(/\*\*/g) || []).length % 2) { a += "**"; b = "**" + b; } return [a, b]; };
  const bare = (x, i) => x.slice(0, i).replace(/[*\s]/g, "");   // texto antes de «at» (sin ** ni espacios)
  // corte antes de «at»: devuelve los bloques con un {t:"cut"} metido, o null si no está
  const mark = (blocks, at) => {
    for (let i = 0; i < blocks.length; i++) {
      const b = blocks[i];
      if (b.t === "cut") continue;
      if (b.t !== "table") {
        const p = find(b.x, at);
        if (p < 0) continue;
        if (!bare(b.x, p)) return [...blocks.slice(0, i), { t: "cut" }, ...blocks.slice(i)];
        const [x1, x2] = halves(b.x, p);
        return [...blocks.slice(0, i), { ...b, x: x1 }, { t: "cut" }, { ...b, x: x2, lead: undefined }, ...blocks.slice(i + 1)];
      }
      for (let r = 0; r < b.rows.length; r++) {
        const row = b.rows[r], c = row.findIndex(x => find(x, at) >= 0);
        if (c < 0) continue;
        const p = find(row[c], at);
        let top, rest;
        if (!bare(row[c], p) && c === 0) { if (r === 0) return [...blocks.slice(0, i), { t: "cut" }, ...blocks.slice(i)]; top = b.rows.slice(0, r); rest = b.rows.slice(r); }
        else if (row.length === 1) { const [x1, x2] = halves(row[0], p); top = [...b.rows.slice(0, r), [x1]]; rest = [[x2], ...b.rows.slice(r + 1)]; }
        else return null;
        const head = !b.nohead && b.rows[0].length > 1 && r > 0 ? [b.rows[0]] : [];
        return [...blocks.slice(0, i), { ...b, rows: top }, { t: "cut" }, { t: "table", rows: [...head, ...rest], nohead: b.nohead }, ...blocks.slice(i + 1)];
      }
    }
    return null;
  };
  const same = (a, b) => a && b && !a.cover && !b.cover && (a.n || "") === (b.n || "") && a.h === b.h && JSON.stringify(a.sub || null) === JSON.stringify(b.sub || null);
  const out = [], map = [];
  slides.forEach((s, k) => {
    if (map[k] != null) return;
    map[k] = out.length;
    for (const [, h, P] of C) {
      if (s.cover || !(s.h || "").startsWith(h)) continue;
      let bl = s.blocks || [];
      for (const p of P.slice(1)) if (p.at && !(bl = mark(bl, p.at))) break;
      if (!bl) continue;
      const parts = [[]];
      for (const b of bl) b.t === "cut" ? parts.push([]) : parts[parts.length - 1].push(b);
      // cola suelta del mismo apartado (una viñeta que seguía la lista) → al final de la 1.ª parte
      const nx = slides[k + 1];
      if (same(s, nx) && !(nx.imgs || []).length && !nx.blocks.some(b => b.t === "table") && nx.blocks.map(b => b.x).join(" ").split(/\s+/).length <= 12) { parts[0].push(...nx.blocks); map[k + 1] = out.length; }
      let j = 0;
      const own = P.map(p => (s.imgs || []).filter(x => (p.i || []).some(y => x.includes(y + "."))));
      out.push(...P.map((p, n) => ({ ...s, blocks: [...(p.h3 ? [{ t: "h3", x: p.h3 }] : []), ...(p.at || !n ? parts[j++] || [] : [])],
        imgs: n ? own[n] : (s.imgs || []).filter(x => !own.slice(1).flat().includes(x)) })));
      return;
    }
    out.push(s);
  });
  return { slides: window.cuentaPartes(out), map };
};
// (02/12/2026, Ander: «las burbujas de enumeración están mal colocadas») En algunos apuntes el título del apartado siguiente
// («3. ERDIKO BELARRIKO TUMOREAK», en mayúsculas) quedó como último párrafo de la diapositiva anterior y salía abajo como burbuja numerada.
// Se pasa al principio de la diapositiva siguiente, donde empieza ese apartado; si esa diapositiva ya se titula así, se quita.
// Los puntos numerados normales («4. Infekzioa…», en minúsculas) no se tocan.
window.subeTitulos = slides => {
  const bare = x => String(x || "").replace(/\*\*/g, "").trim();
  const norm = x => bare(x).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  const titulo = b => {
    if (!b || b.t !== "p" || b.enum || b.head || b.lbl) return null;
    const m = bare(b.x).match(/^(\d{1,2})[.)]\s+(\S.{2,95}?)\s*:?$/);
    if (!m || /[.;]$/.test(m[2])) return null;
    const letras = m[2].replace(/[^\p{L}]/gu, "");
    return letras.length >= 3 && letras.replace(/\p{Lu}/gu, "").length <= letras.length * 0.2 ? m : null;
  };
  for (let i = 0; i < slides.length - 1; i++) {
    const bl = slides[i].blocks || [];
    const m = bl.length > 1 && titulo(bl[bl.length - 1]);
    if (!m) continue;
    const b = bl.pop(), nx = slides[i + 1];
    if (norm(nx.h) !== norm(m[2])) nx.blocks = [b, ...(nx.blocks || [])];
  }
  return slides;
};
// Diapositivas casi vacías (una línea, sin fotos ni tabla: «3.5 Tratamiento: Permetrina 1%») → con su apartado vecino, con subtítulo dentro:
// la que abre subapartados entra de entradilla en el primero; si no, se junta con la anterior (o la siguiente) del mismo apartado.
// Fotos sueltas (1-2, sin texto) tras el texto de su apartado → en esa misma diapositiva si caben.
window.juntaSueltas = slides => {
  const plain = x => (x || "").replace(/\*\*/g, "").trim();
  const words = s => (s.blocks || []).reduce((n, b) => n + (b.t === "table" ? b.rows.flat().join(" ") : plain(b.x)).split(/\s+/).filter(Boolean).length, 0);
  const nImg = s => (s.imgs || []).length;
  const hasTable = s => (s.blocks || []).some(b => b.t === "table");
  const same = (a, b) => a && b && !a.cover && !b.cover && (a.n || "") === (b.n || "") && a.h === b.h && JSON.stringify(a.sub || null) === JSON.stringify(b.sub || null);
  const stub = s => s && !s.cover && !s.goto && !s.part && !nImg(s) && !hasTable(s) && words(s) <= 12;
  const up = n => (n || "").split(".").slice(0, -1).join(".");
  const sameHead = (a, b) => (a.n || "") === (b.n || "") && a.h === b.h;
  const isPre = (p, q) => p.length < q.length && p.every((x, i) => x === q[i]);
  const parentOf = (a, b) => !!a.n && ((b.n || "").startsWith(a.n + ".") || (sameHead(a, b) && isPre(a.sub || [], b.sub || [])));
  const related = (a, b) => a && b && !a.cover && !b.cover && (sameHead(a, b) || (!!up(b.n) && (a.n === up(b.n) || (a.n || "").startsWith(up(b.n) + "."))));
  const fits = (a, b) => !a.goto && !b.goto && nImg(a) + nImg(b) <= 3 && !(hasTable(a) && hasTable(b)) && words(a) + words(b) <= (nImg(a) + nImg(b) ? 95 : 125);
  const nice = t => { t = plain(t).replace(/\s*:\s*$/, ""); const L = t.replace(/[^\p{L}]/gu, ""); return L && L.replace(/[^\p{Lu}]/gu, "").length / L.length > .7 ? t.charAt(0) + t.slice(1).toLowerCase() : t; };
  const own = s => nice(s.sub?.length ? s.sub[s.sub.length - 1] : s.h);
  // subtítulo de b dentro de a: lo que lo distingue
  const label = (a, b) => {
    if (!sameHead(a, b)) return `${b.n} ${own(b)}`;
    const A = a.sub || [], B = b.sub || [];
    let i = 0; while (i < A.length && i < B.length && A[i] === B[i]) i++;
    return B.length > i ? B.slice(i).map(nice).join(" › ") : own(b);
  };
  const join = (a, b, h3) => {
    const o = { ...a, blocks: [...(a.blocks || []), ...(h3 ? [{ t: "h3", x: h3 }] : []), ...(b.blocks || [])], imgs: [...(a.imgs || []), ...(b.imgs || []).filter(x => !(a.imgs || []).includes(x))] };
    for (const k of ["caps", "tags"]) if (a[k] || b[k]) o[k] = { ...(a[k] || {}), ...(b[k] || {}) };
    for (const k of ["xi", "xq"]) if (a[k] || b[k]) o[k] = [...(a[k] || []), ...(b[k] || [])];
    if (a.xs || b.xs) o.xs = a.xs || b.xs;
    return o;
  };
  const out = [], map = [];
  slides.forEach((s, k) => {
    const prev = out[out.length - 1], nx = slides[k + 1];
    // fotos sueltas tras su texto
    if (same(prev, s) && nImg(s) && words(s) <= 3 && !hasTable(s) && nImg(prev) + nImg(s) <= 3 && words(prev) <= (nImg(s) > 1 ? 90 : 115)) {
      out[out.length - 1] = join(prev, s); map[k] = out.length - 1; return;
    }
    // cola de una diapositiva partida (1-2 líneas, sin fotos ni tabla: «Irudi probak 2/2») → al final de la anterior
    if (same(prev, s) && s.part && !nImg(s) && !hasTable(s) && words(s) <= 18 && words(prev) + words(s) <= 140) {
      out[out.length - 1] = join(prev, s); map[k] = out.length - 1; return;
    }
    // «1 Urtikaria» · «1.1 Patogenia › Edema» (suelta) · «1.1 Patogenia › Mastozitoa», o la que abre subapartados: va con los suyos, no con la anterior
    const remark = stub(s) && s.sub?.length && nx && !nx.cover && s.blocks.every(b => /^\(.*\)\.?$/.test(plain(b.x))) && !slides.some((x, j) => j !== k && same(x, s));
    const ahead = remark || (stub(s) && nx && !nx.cover && (parentOf(s, nx) || (sameHead(s, nx) && !sameHead(prev || {}, s))));
    if (prev && !ahead && (stub(prev) || stub(s)) && related(prev, s) && !s.part && fits(prev, s)) {
      let o = join(prev, s, label(prev, s));
      // «Parasitosiak › Toxoplasmosia» + «Parasitosiak › Leishmaniasia»: el título pasa a lo que comparten y cada uno lleva su subtítulo
      const A = prev.sub || [], B = s.sub || [];
      if (sameHead(prev, s) && A.length && !prev.part && !isPre(A, B) && !isPre(B, A) && prev.blocks?.[0]?.t !== "h3") {
        let i = 0; while (i < A.length && A[i] === B[i]) i++;
        const L = o.blocks.findIndex(b => !b.lead);
        o.blocks.splice(L < 0 ? 0 : L, 0, { t: "h3", x: A.slice(i).map(nice).join(" › ") });
        o.sub = A.slice(0, i); if (!o.sub.length) delete o.sub;
      }
      out[out.length - 1] = o; map[k] = out.length - 1; return;
    }
    // «Haurretan: Klinika… Motak:» antes de «Haurretan › Tosferina» (que no cabe con ella): entradilla del primero, con su subtítulo detrás
    if (stub(s) && nx && !nx.cover && parentOf(s, nx) && !fits(s, nx) && words(s) + words(nx) <= 150 && !slides.some((x, j) => j !== k && same(x, s))) {
      slides[k + 1] = { ...nx, blocks: [...s.blocks.map(b => ({ ...b, lead: 1 })), { t: "h3", x: label(s, nx) }, ...(nx.blocks || [])] };
      map[k] = out.length; return;
    }
    // «Artikulazio eta lotailuak» con solo «(batzuk gorago azalduta daude)»: abre lo que viene, entradilla de la siguiente
    if (remark) {
      slides[k + 1] = { ...nx, blocks: [{ t: "p", lead: 1, x: `**${own(s)}** ${s.blocks.map(b => plain(b.x)).join(" ")}` }, ...(nx.blocks || [])] };
      map[k] = out.length; return;
    }
    map[k] = out.length; out.push(s);
  });
  return { slides: window.cuentaPartes(out), map };
};
// Fotos pegadas a la diapo de al lado al convertir el apunte (ORL 8: la del keratoakantoma en «Garrantzizko lau ideia», la de la ránula en «Osteoma»):
// si ni la diapo ni las anteriores del mismo apartado nombran lo que dice su pie (o la ficha de la foto) y una de las 3 de al lado sí, la foto se va allí
window.recolocaFotos = (temaId, slides, outline) => {
  const tema = (window.ESTUDIO.temas || []).find(t => t.id === temaId);
  const ficha = new Map();
  if (tema?.img) for (const fm of tema.familias || []) for (const f of fm.fichas || []) for (const n of [...(f.fotos || []), ...(f.fotosLado || [])]) {
    const src = tema.img(n);
    if (!ficha.has(src)) ficha.set(src, []);
    ficha.get(src).push(f.nombre);
  }
  const fold = x => String(x || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\*\*/g, "");
  const heads = s => [s.h, ...(s.sub || [])];
  // apartados de arriba (4.1 «Tumore epitelial onberak» encima de 4.1.2): también cuentan como «la diapo ya habla de esto»
  const parents = s => { const b = (s.n || "").split("."), o = []; for (let L = 1; L < b.length; L++) { const x = (outline || []).find(y => y.n === b.slice(0, L).join(".")); if (x) o.push(x.h); } return o; };
  const T = slides.map(s => fold([tema?.titulo, ...heads(s), ...parents(s), ...(s.blocks || []).flatMap(b => b.t === "table" ? b.rows.flat() : [b.x])].join(" \n ")));
  const H = slides.map(s => fold(s.sub?.length ? s.sub[s.sub.length - 1] : s.h));
  const kasu = s => /kasu|caso/i.test(heads(s).join(" "));
  // «Haurdunaldiko granuloma piogenikoa (kasua)» → haurdunaldi*, granulom*, piogenik* en cualquier orden
  // en el título, en orden («Hodgkin linfoma» no es «Linfoma ez Hodgkin»); «Errinitis basomotorea/NARES»: vale cualquiera de las dos
  // «Kondroma, lipoma, schwanoma…»: cualquiera de ellas; «5. maila · Atzeko taponamendua»: «maila» solo no dice de qué es
  // (12/11/2026) velocidad: las mismas fichas se repiten foto tras foto → los patrones se compilan una vez y cada (patrón, texto) se mira una vez
  const OWN = window.__ownerRx || (window.__ownerRx = new Map()), seen = new Map();
  const memo = (r, t) => { let m = seen.get(r); if (!m) seen.set(r, m = new Map()); let v = m.get(t); if (v === undefined) m.set(t, v = r.test(t)); return v; };
  // y antes de la expresión, lo barato: si la palabra ni aparece en el texto, la expresión tampoco puede dar sí
  const owner = name => {
    const key = String(name);
    if (!OWN.has(key)) OWN.set(key, ownerRx(key));
    return OWN.get(key).map(o => ({
      any: t => o.lits.every((l, i) => t.includes(l) && memo(o.any[i] || (o.any[i] = new RegExp(`(?<![\\p{L}])${o.esc[i]}`, "u")), t)),
      seq: t => o.lits.every(l => t.includes(l)) && memo(o.seq || (o.seq = new RegExp(`(?<![\\p{L}])${o.esc.join("[\\p{L}]*[\\s\\S]{0,25}?(?<![\\p{L}])")}`, "u")), t)
    }));
  };
  const ownerRx = name => fold(String(name).split(/\s*(?::|·|\()\s*/)[0]).split(/\s*(?:\/|,|\beta\b|\by\b)\s*/).map(alt => {
    const w = alt.split(/[\s-]+/).filter(x => x.length >= 4 && !/^(eta|edo|bere|para|como|con|del|los|las)$/.test(x)).slice(0, 4);
    if (!w.some(x => x.length >= 5 && !/^(maila|mota|forma|tipo|grado|fase|kasu|caso|tratamend|tratamient|definizi|definici|epidemiolog|fisiopatolog|horma|protokol|oinarri|jarraipen|diagnost|klinik|clinic|sailkapen|clasific|concept|kontzeptu|sarrera|introduc|geruza|etiolog|patogen)/.test(x))) return null;
    return w.map(x => x.length > 6 ? x.slice(0, -2) : x);
  }).filter(Boolean).map(lits => ({ lits, esc: lits.map(x => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), any: [], seq: null }));
  const out = slides.map(s => ({ ...s }));
  slides.forEach((s, k) => {
    if (s.cover) return;
    for (const src of s.imgs || []) {
      const tests = [s.caps?.[src], ...(ficha.get(src) || [])].filter(Boolean).flatMap(owner);
      // «En la foto ① se ve…»: la diapo habla de su foto, se queda
      if (!tests.length || /[①-⑮]|\ben (la|esta|estas|las) (foto|imagen)|\bla foto\b|\bargazki(an|ak|a|etan)\b|\birudi(an|etan)\b/.test(T[k])) continue;
      let here = tests.some(f => f.any(T[k]));
      for (let j = k - 1; !here && j >= 0 && slides[j].h === s.h && (slides[j].n || "") === (s.n || ""); j--) here = tests.some(f => f.any(T[j]));
      // «Mukozelea eta ranula › Mukozelea» con la foto de la ránula: el apartado común nombra las dos, manda el subapartado hermano que la lleva en el título
      const sib = here && s.sub?.length && [k + 1, k - 1, k + 2, k - 2].find(j => j >= 0 && j < slides.length && slides[j].h === s.h && slides[j].sub?.length &&
        tests.some(f => f.seq(fold(slides[j].sub[slides[j].sub.length - 1]))));
      if (typeof sib === "number" && !tests.some(f => f.any(fold([s.sub[s.sub.length - 1], ...(s.blocks || []).flatMap(b => b.t === "table" ? b.rows.flat() : [b.x])].join(" \n "))))) here = false;
      if (here) continue;
      // destino: la diapo que lleva la enfermedad en el título (en los casos clínicos basta con que el texto la nombre); nunca el título del tema ni un apartado de arriba
      const ok = j => j >= 0 && j < slides.length && !slides[j].cover && !/^(t\d+|gaia|tema)\b/i.test(slides[j].h || "") && !(slides[j].n && (s.n || "").startsWith(slides[j].n + "."));
      const to = [k + 1, k - 1, k + 2, k - 2, k + 3, k - 3].find(j => ok(j) && tests.some(f => f.seq(H[j]) || (kasu(s) && kasu(slides[j]) && f.any(T[j]))));
      if (to == null) continue;
      const a = out[k], b = out[to];
      a.imgs = a.imgs.filter(x => x !== src);
      b.imgs = [src, ...(b.imgs || []).filter(x => x !== src)];
      for (const key of ["caps", "tags"]) if (a[key]?.[src] != null) { b[key] = { ...(b[key] || {}), [src]: a[key][src] }; a[key] = { ...a[key] }; delete a[key][src]; }
    }
  });
  return out;
};
// Preguntas añadidas después (data/temaN-mas.js): se suman al final de cada bloque para no mover las que ya tienen progreso
// Formato: (window.ESTUDIO.mas = window.ESTUDIO.mas || []).push(["tema7", { "t7-hvs": { datos: [[pregunta, respuesta, [falsas]]], campos: { "t7-em": { tto: "…" } } } }])
// Casos asistidos (data/…-asistidos.js): pistas de cada caso clínico para el diferencial guiado
window.registerAsistidos = (temaId, casos) => { const A = window.ESTUDIO.asistidos = window.ESTUDIO.asistidos || {}; A[temaId] = { ...(A[temaId] || {}), ...casos }; };
window.registerCasos = (temaId, casos) => { const C = window.ESTUDIO.casos = window.ESTUDIO.casos || {}; C[temaId] = { ...(C[temaId] || {}), ...casos }; };
// Paciente ilustrado de una ficha (data/…-paciente.js)
window.registerPaciente = (temaId, fichaId, P) => { const T = window.ESTUDIO.pacientes = window.ESTUDIO.pacientes || {}; (T[temaId] = T[temaId] || {})[fichaId] = P; };
window.registerMas = (temaId, porBloque) => { (window.ESTUDIO.mas = window.ESTUDIO.mas || []).push([temaId, porBloque]); };
// (17/11/2026) Primera carga más rápida: los extras que solo se usan al abrirlos (lección animada, versión al grano,
// mapa mental y búho, casos con voz) se piden por detrás y con prioridad baja, y la app se enseña en cuanto llega lo
// básico; al llegar los extras, la portada se repinta (evento «estudio-extras»). Con la app ya guardada en el móvil
// (service worker) o con ?todo, se cargan como siempre, de golpe y en orden, porque ya es instantáneo.
window.cargarExtras = srcs => {
  const E = window.ESTUDIO;
  let guardada = false;
  try { guardada = !!navigator.serviceWorker?.controller; } catch { /* sin service worker */ }
  if (guardada || /[?&]todo\b/.test(location.search) || !srcs.length) {
    E.extrasListos = true;
    document.write(srcs.map(s => `<script src="${s}"><\/script>`).join(""));
    return;
  }
  E.extrasListos = false;
  let falta = srcs.length;
  const uno = () => { if (--falta > 0) return; E.extrasListos = true; dispatchEvent(new Event("estudio-extras")); };
  for (const s of srcs) {
    const el = document.createElement("script");
    el.src = s; el.async = false; el.fetchPriority = "low";
    el.onload = el.onerror = uno;
    document.head.append(el);
  }
};
