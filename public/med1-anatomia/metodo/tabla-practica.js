// (17/11/2026) Practicar con «Todo el tema en una tabla» (Ander): tres juegos sacados de la propia tabla del tema
//   · «¿Qué enfermedad es?»: una fila sin el nombre (entera o solo lo que la distingue) → elige la enfermedad
//   · «¿Qué va en esta casilla?»: se tapa una casilla → elige entre 4 de la misma columna
//   · «Gemelas»: dos enfermedades que se confunden → ¿cuál de los dos datos es de cada una?
// Uso: TablaPractica.open({ R, etiqueta, rich, eu, cols }) — R = ESTUDIO_RESUMEN[tema], cols = [{ic, name, color}]
(() => {
  const OWL = p => (window.buhoSrc ? buhoSrc(p) : `/metodo/buho/buho-${p}.png`);
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const plain = s => String(s || "").replace(/\*\*|\[\[[a-z]:|\]\]|[_*]/g, "").replace(/\s+/g, " ").trim();
  const key = s => plain(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const empty = x => !x || plain(x) === "—" || plain(x) === "-";
  // palabras del nombre que delatan la respuesta («Sézary» en «células de Sézary»)
  const GEN = /^(sindrome|enfermedad|linfoma|tumor|tumores|tipo|fase|forma|cutaneo|cutanea|cutaneos|cronica|cronico|aguda|agudo|infantil|adulto|adulta|primaria|primario|secundaria|secundario|simple|mucosa|mucoso|nodular|difuso|gaixotasuna|sindromea|mota|fasea|lesiones|lesion|placas|parche|patch)$/;
  const giveaway = n => [...new Set(key(n).replace(/\(.*?\)/g, " ").split(/[^a-z0-9ñ]+/).filter(w => w.length >= 5 && !GEN.test(w)))];
  // sin tildes (Sézary = sezary) y por raíz (tumoral → «Tumores», pierna → «Piernas»)
  const mask = (txt, words) => String(txt).replace(/[\p{L}\d]{5,}/gu, m => { const k = key(m); return words.some(w => k.slice(0, 5) === w.slice(0, 5)) ? "▢▢▢" : m; });

  function build(R, cols, n, tipo) {
    const D = R.dist ?? -1;
    const rows = R.grupos.flatMap((g, gi) => g.filas.map(f => ({ ...f, gi, g: g.n, color: g.color })));
    const others = (r, pool) => { const same = shuffle(pool.filter(x => x.gi === r.gi)), rest = shuffle(pool.filter(x => x.gi !== r.gi)); return [...same, ...rest]; };
    const enf = () => shuffle(rows).filter(r => r.c.filter(x => !empty(x)).length >= 2).map(r => {
      const words = giveaway(r.n);
      const onlyDist = D >= 0 && !empty(r.c[D]) && Math.random() < .45;
      const shown = r.c.map((x, j) => ({ j, x })).filter(o => !empty(o.x) && (!onlyDist || o.j === D)).map(o => ({ ...o, x: mask(o.x, words) })).filter(o => key(o.x).replace(/▢|[^a-z0-9]/g, "").length >= 3);
      if (!shown.some(o => key(o.x).replace(/▢/g, "").length > 6)) return null;
      const names = others(r, rows.filter(x => key(x.n) !== key(r.n))).map(x => x.n).filter((x, i, a) => a.indexOf(x) === i).slice(0, 4);
      if (names.length < 1) return null;
      const opts = shuffle([r.n, ...names]);
      return { t: "enf", r, shown, onlyDist, opts, ok: opts.indexOf(r.n) };
    }).filter(Boolean);
    const cas = () => shuffle(rows.flatMap(r => r.c.map((x, j) => ({ r, j, x })).filter(o => !empty(o.x)))).map(({ r, j, x }) => {
      const pool = others(r, rows.filter(o => o !== r && !empty(o.c[j]) && key(o.c[j]) !== key(x)));
      const dis = pool.filter((o, i) => pool.findIndex(w => key(w.c[j]) === key(o.c[j])) === i).slice(0, 4);
      if (dis.length < 2) return null;
      // ninguna opción dice el nombre de su enfermedad («células de Sézary»)
      const words = [r, ...dis].flatMap(o => giveaway(o.n));
      const good = mask(x, words), opts = shuffle([good, ...dis.map(o => mask(o.c[j], words))]);
      return { t: "cas", r, j, opts, ok: opts.indexOf(good) };
    }).filter(Boolean);
    const gem = () => {
      const out = [];
      for (const a of shuffle(rows)) {
        const pool = rows.filter(b => b !== a && b.gi === a.gi);
        for (const b of shuffle(pool.length ? pool : rows.filter(b => b !== a))) {
          const js = r => r.c.map((x, j) => j).filter(j => !empty(a.c[j]) && !empty(b.c[j]) && key(a.c[j]) !== key(b.c[j]));
          const cand = js(a);
          if (!cand.length) continue;
          const j = cand.includes(D) && Math.random() < .6 ? D : cand[Math.floor(Math.random() * cand.length)];
          const words = [...giveaway(a.n), ...giveaway(b.n)], va = mask(a.c[j], words), vb = mask(b.c[j], words);
          if (key(va) === key(vb)) continue;
          const opts = shuffle([va, vb]);
          out.push({ t: "gem", r: a, b, j, opts, ok: opts.indexOf(va) });
          break;
        }
      }
      return out;
    };
    const take = (arr, k, seen) => { const res = []; for (const q of arr) { const id = q.t + q.r.n + (q.j ?? ""); if (seen.has(id)) continue; seen.add(id); res.push(q); if (res.length >= k) break; } return res; };
    const seen = new Set();
    if (tipo === "enf") return take(enf(), n, seen);
    if (tipo === "cas") return take(cas(), n, seen);
    if (tipo === "gem") return take(gem(), n, seen);
    const k = Math.ceil(n / 3);
    return shuffle([...take(enf(), k, seen), ...take(cas(), k, seen), ...take(gem(), n - 2 * k, seen)]);
  }

  function open({ R, etiqueta, rich, eu = false, cols, english = false, n = 12 }) {
    if (!R || document.querySelector(".tp-ov")) return;
    const r = x => rich ? rich(x, false) : esc(plain(x));
    const T = eu ? {
      tag: "Taularekin praktikatu", x: "Itxi", mix: "Nahasian", mixD: "Hiru jokoak nahastuta · 12 galdera",
      enf: "Zein gaixotasun da?", enfD: "Errenkada bat izenik gabe: asmatu gaixotasuna", cas: "Zer doa gelaxka honetan?", casD: "Gelaxka bat estalita: aukeratu zutabe bereko 4tik",
      gem: "Bikiak", gemD: "Nahasten diren bi gaixotasun: datu bakoitza norena da?", qEnf: "Zein gaixotasun da?", qEnfD: "Bereizten duena bakarrik:", qCas: (n, c) => `<b>${n}</b> · ${c}`,
      qGem: (a, b) => `Bata <b>${a}</b> da eta bestea <b>${b}</b>. Zein da <b>${a}</b>?`, ok: "Zuzena!", ko: "Erantzuna:", next: "Hurrengoa →", end: "Emaitza ikusi →",
      res: "Emaitza", fails: "Huts egindakoak", again: "Berriro", other: "Beste joko bat", close: "Itzuli taulara", perfect: "Bat ere hutsik gabe!", none: "Taula honek ez du nahikoa daturik joko honetarako.", of: "/", hint: "Aukeratu · 1-4"
    } : {
      tag: "Practicar con la tabla", x: "Cerrar", mix: "Mezcla", mixD: "Los tres juegos mezclados · 12 preguntas",
      enf: "¿Qué enfermedad es?", enfD: "Una fila sin el nombre: adivina la enfermedad", cas: "¿Qué va en esta casilla?", casD: "Una casilla tapada: elige entre 4 de la misma columna",
      gem: "Gemelas", gemD: "Dos enfermedades que se confunden: ¿de quién es cada dato?", qEnf: "¿Qué enfermedad es?", qEnfD: "Solo lo que la distingue:", qCas: (n, c) => `<b>${n}</b> · ${c}`,
      qGem: (a, b) => `Una es <b>${a}</b> y la otra <b>${b}</b>. ¿Cuál es de <b>${a}</b>?`, ok: "¡Correcto!", ko: "Era:", next: "Siguiente →", end: "Ver el resultado →",
      res: "Resultado", fails: "Los fallos", again: "Otra vez", other: "Otro juego", close: "Volver a la tabla", perfect: "¡Sin un solo fallo!", none: "Esta tabla no tiene datos suficientes para este juego.", of: "de", hint: "Elige · 1-4"
    };
    // (02/12) Tablas de temas sin enfermedades (técnicas, fármacos, estructuras: R.u): preguntas neutras
    if (R.u) Object.assign(T, eu ? { enf: "Zein da?", enfD: "Errenkada bat izenik gabe: asmatu zein den", gemD: "Nahasten diren bi: datu bakoitza norena da?", qEnf: "Zein da?" }
      : { enf: "¿Cuál es?", enfD: "Una fila sin el nombre: adivina cuál es", gemD: "Dos que se confunden: ¿de quién es cada dato?", qEnf: "¿Cuál es?" });
    if (english) Object.assign(T, {
      tag:"Practise with the table", x:"Close", mix:"Mixed practice", mixD:"Questions from all three games",
      enf:"Identify the row", enfD:"Use the clues to identify the missing label", cas:"Fill the cell", casD:"Choose the matching value from the same column",
      gem:"Compare a pair", gemD:"Decide which value belongs to each row", qEnf:"Which row do these clues identify?", qEnfD:"Which row has this distinguishing feature?",
      qGem:(a,b)=>`Which value belongs to <b>${a}</b> when compared with <b>${b}</b>?`,
      ok:"Correct!", ko:"Correct answer:", next:"Next →", end:"Show result →", res:"Result", fails:"Review mistakes",
      again:"Try again", other:"Choose a game", close:"Back to table", perfect:"All correct!", none:"This table needs more distinct entries for this game.", of:"/", hint:"Choose an answer"
    });
    const C = cols || R.cols.map(c => ({ ic: "•", name: c, color: "#8a97a3" }));
    const colLab = j => `<span class="tp-col" style="--cc:${C[j].color}">${C[j].ic} ${esc(C[j].name)}</span>`;
    const ov = document.createElement("div");
    ov.className = "tp-ov";
    let st = null;
    const menu = () => {
      st = null;
      ov.innerHTML = `<div class="tp" role="dialog" aria-modal="true" aria-label="${esc(T.tag)}">
        <header class="tp-h"><img src="${OWL("leyendo")}" alt="" draggable="false"><div><span class="tp-tag">🎯 ${T.tag}</span><small>${esc(R.h)}</small></div><button type="button" class="tp-x" data-x aria-label="${T.x}">✕</button></header>
        <div class="tp-b tp-menu">${[["mix", "🎲", T.mix, T.mixD, "#f07a1a"], ["enf", "🔎", T.enf, T.enfD, "#8c74dc"], ["cas", "🧩", T.cas, T.casD, "#2fa37a"], ["gem", "👯", T.gem, T.gemD, "#e4647a"]]
          .map(([k, ic, h, d, c]) => `<button type="button" class="tp-mode" data-mode="${k}" style="--mc:${c}"><span class="tp-mi">${ic}</span><span><b>${h}</b><small>${d}</small></span><i aria-hidden="true">→</i></button>`).join("")}</div></div>`;
    };
    const start = tipo => {
      const qs = build(R, C, n, tipo);
      if (!qs.length) { ov.querySelector(".tp-b").insertAdjacentHTML("afterbegin", `<p class="tp-none">${T.none}</p>`); return; }
      st = { tipo, qs, i: 0, picked: null, ok: 0, fails: [] };
      paint();
    };
    const label = q => q.t === "enf" ? T.enf : q.t === "cas" ? T.cas : T.gem;
    const body = q => {
      if (q.t === "enf") return `<h3 class="tp-q">${q.onlyDist ? T.qEnfD : T.qEnf}</h3>
        <div class="tp-row" style="--fc:${q.r.color}">${q.shown.map(o => `<div class="tp-cell${o.j === R.dist ? " dist" : ""}">${colLab(o.j)}<div>${r(o.x)}</div></div>`).join("")}</div>`;
      if (q.t === "cas") return `<h3 class="tp-q">${T.qCas(esc(q.r.n), colLab(q.j))}</h3>
        <div class="tp-row" style="--fc:${q.r.color}">${q.r.c.map((x, j) => j === q.j ? `<div class="tp-cell hole">${colLab(j)}<div>?</div></div>` : empty(x) ? "" : `<div class="tp-cell dim">${colLab(j)}<div>${r(x)}</div></div>`).join("")}</div>`;
      return `<h3 class="tp-q">${T.qGem(esc(q.r.n), esc(q.b.n))}</h3><p class="tp-sub">${colLab(q.j)}</p>`;
    };
    const after = q => {
      if (q.t === "enf") return `<div class="tp-ans" style="--fc:${q.r.color}"><b>${esc(q.r.n)}</b>${q.r.c.map((x, j) => empty(x) ? "" : `<div>${colLab(j)} <span>${r(x)}</span></div>`).join("")}</div>`;
      if (q.t === "gem") return `<div class="tp-ans two"><div style="--fc:${q.r.color}"><b>${esc(q.r.n)}</b><div>${r(q.r.c[q.j])}</div></div><div style="--fc:${q.b.color}"><b>${esc(q.b.n)}</b><div>${r(q.b.c[q.j])}</div></div></div>`;
      return "";
    };
    const paint = () => {
      const q = st.qs[st.i], done = st.picked !== null, good = st.picked === q.ok;
      ov.innerHTML = `<div class="tp" role="dialog" aria-modal="true" aria-label="${esc(T.tag)}">
        <header class="tp-h"><img src="${OWL(done ? (good ? "celebrando" : "pensando") : "leyendo")}" alt="" draggable="false">
          <div><span class="tp-tag">🎯 ${label(q)}</span><small>${st.i + 1} ${T.of} ${st.qs.length} · ✓ ${st.ok}</small></div>
          <button type="button" class="tp-x" data-x aria-label="${T.x}">✕</button></header>
        <div class="tp-bar"><i style="width:${(st.i + (done ? 1 : 0)) / st.qs.length * 100}%"></i></div>
        <div class="tp-b">${body(q)}
          <div class="tp-opts ${q.t === "gem" ? "two" : ""}">${q.opts.map((o, k) => `<button type="button" class="tp-opt${done ? (k === q.ok ? " ok" : k === st.picked ? " ko" : " fold") : ""}" data-k="${k}"${done ? " disabled" : ""}><span class="tp-k">${k + 1}</span><span>${q.t === "enf" ? `<b>${esc(o)}</b>` : r(o)}</span></button>`).join("")}</div>
          ${done ? `<div class="tp-res ${good ? "ok" : "ko"}">${good ? `✓ ${T.ok}` : `✗ ${T.ko} ${q.t === "enf" ? esc(q.opts[q.ok]) : ""}`}</div>${after(q)}` : ""}</div>
        <footer class="tp-f">${done ? `<button type="button" class="tp-next" data-next>${st.i < st.qs.length - 1 ? T.next : T.end}</button>` : `<span>${T.hint}</span>`}</footer></div>`;
      if (done) { ov.querySelector("[data-next]").focus(); ov.querySelector(".tp-res")?.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
    };
    const result = () => {
      const p = Math.round(st.ok / st.qs.length * 100);
      ov.innerHTML = `<div class="tp" role="dialog" aria-modal="true" aria-label="${esc(T.res)}">
        <header class="tp-h"><img src="${OWL(p >= 70 ? "celebrando" : "pensando")}" alt="" draggable="false"><div><span class="tp-tag">🎯 ${T.res}</span><small>${esc(R.h)}</small></div><button type="button" class="tp-x" data-x aria-label="${T.x}">✕</button></header>
        <div class="tp-b"><div class="tp-score"><b>${st.ok}<span>/${st.qs.length}</span></b><small>${p}%</small></div>
          ${st.fails.length ? `<h4 class="tp-fh">${T.fails}</h4><ul class="tp-fails">${st.fails.map(q => `<li><span class="tp-ft">${label(q)}</span> ${q.t === "enf" ? `<b>${esc(q.r.n)}</b>` : q.t === "cas" ? `<b>${esc(q.r.n)}</b> · ${esc(C[q.j].name)}: ${r(q.opts[q.ok])}` : `<b>${esc(q.r.n)}</b> · ${esc(C[q.j].name)}: ${r(q.r.c[q.j])} <em>(${esc(q.b.n)}: ${r(q.b.c[q.j])})</em>`}</li>`).join("")}</ul>` : `<p class="tp-perfect">🎉 ${T.perfect}</p>`}</div>
        <footer class="tp-f"><button type="button" class="tp-alt" data-close>${T.close}</button><button type="button" class="tp-alt" data-menu>${T.other}</button><button type="button" class="tp-next" data-again>${T.again}</button></footer></div>`;
      try { window.TablaPractica.onResult?.({ ok: st.ok, n: st.qs.length, tipo: st.tipo }); } catch { /* sin progreso */ }
    };
    const pick = k => {
      if (!st || st.picked !== null) return;
      const q = st.qs[st.i];
      if (k < 0 || k >= q.opts.length) return;
      st.picked = k;
      if (k === q.ok) st.ok += 1; else st.fails.push(q);
      paint();
    };
    const next = () => { if (st.i < st.qs.length - 1) { st.i += 1; st.picked = null; paint(); ov.querySelector(".tp-b").scrollTop = 0; } else result(); };
    const close = () => { ov.remove(); window.removeEventListener("keydown", onKey, true); };
    const onKey = e => {
      if (e.key === "Tab") return;
      e.stopImmediatePropagation();
      if (e.key === "Escape") { e.preventDefault(); return close(); }
      if (!st) return;
      const k = "1234".indexOf(e.key);
      if (st.picked === null && k >= 0) { e.preventDefault(); return pick(k); }
      if (st.picked !== null && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); if (ov.querySelector("[data-next]")) next(); }
    };
    ov.addEventListener("click", e => {
      if (e.target === ov || e.target.closest("[data-x],[data-close]")) return close();
      const m = e.target.closest("[data-mode]"); if (m) return start(m.dataset.mode);
      const b = e.target.closest("[data-k]"); if (b) return pick(+b.dataset.k);
      if (e.target.closest("[data-next]")) return next();
      if (e.target.closest("[data-again]")) return start(st.tipo);
      if (e.target.closest("[data-menu]")) return menu();
    });
    window.addEventListener("keydown", onKey, true);
    menu();
    document.body.append(ov);
  }
  window.TablaPractica = { open, build };
})();
