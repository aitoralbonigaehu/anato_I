(() => {
  "use strict";

  // Configuración por asignatura (index.html puede definir window.APP_CONFIG). Sin ella: Dermatología.
  const CFG = window.APP_CONFIG || {};
  // (02/12/2026) CFG.homeTxt = { fichas(n, bloques), tablas(n, bloques), tests, testsAll }: textos de la portada del tema para asignaturas que no van de enfermedades (Historia de 1.º)
  // Etiqueta de los casos: euskera en las asignaturas que lo piden (kasuLabel en APP_CONFIG)
  const [KASU_1, KASU_N] = CFG.kasuLabel || ["Caso clínico", "Casos clínicos"];
  // Cursos (20/11/2026): la lista única de asignaturas está en cursos.js; PAG = la asignatura de esta página (SO no tiene)
  const CUR = window.CURSOS || null;
  const PAG = CUR?.pagina || null;
  const CURSO = PAG?.curso || 4;
  const KICK = CFG.kicker || (CUR ? CUR.kicker(CURSO, false) : "Galdakano Medicina · 4.º");
  const LABELS = {
    que: "Qué es", como: "Cómo lo hace", indica: "Indicaciones",
    agente: "Agente", contexto: "Contexto", via: "Cómo llega", quien: "A quién · inmunidad", frecuencia: "Frecuencia",
    carga: "Carga bacilar", donde: "Dónde", aspecto: "Cómo se ve", formas: "Formas", evolucion: "Evolución",
    clave: "Pista clave", nervios: "Nervios", idr: "Intradermorreacción", histo: "Histología",
    patogenia: "Patogenia", dx: "Diagnóstico", dd: "Diagnóstico diferencial", tto: "Tratamiento", deficit: "Signo", utilidad: "Qué aporta",
    protege: "De qué protege", falla: "Si falla", fallo: "Pegas y precauciones", exceso: "Si se sobreexpresa",
    origen: "Origen", funcion: "Función", marcador: "Marcador", desemboca: "Desemboca", estimulo: "Estímulo",
    cifras: "Cifras", fibras: "Fibras", otros: "Además", transmision: "Transmisión", prevencion: "Prevención", cuando: "Cuándo pedirla", ganglios: "Adenopatías"
  };
  const QUESTION = {
    indica: "¿Para qué se usa?",
    via: "¿Cómo llega a la piel?", quien: "¿A quién afecta?", donde: "¿Dónde aparece?",
    aspecto: "¿Cómo se ve?", evolucion: "¿Cómo evoluciona?", dx: "¿Cómo se diagnostica?",
    tto: "¿Cuál es el tratamiento?", patogenia: "¿Cuál es su patogenia?", dd: "¿Con qué se hace el diagnóstico diferencial?", contexto: "¿En qué contexto aparece?", deficit: "¿Qué signo produce?",
    clave: "¿Cuál es la pista clave?", frecuencia: "¿Qué frecuencia o importancia tiene?",
    carga: "¿Cuántos bacilos tiene?", idr: "¿Cómo sale la intradermorreacción?", histo: "¿Qué se ve en la histología?",
    nervios: "¿Cómo están los nervios?", formas: "¿Qué formas de presentación tiene?", utilidad: "¿Qué aporta y qué la caracteriza?",
    que: "¿Qué es y qué hace?", como: "¿Cómo cumple esta función?", protege: "¿De qué protege?", falla: "¿Qué pasa si falla?", fallo: "¿Qué pegas o precauciones tiene?",
    exceso: "¿Qué pasa si se sobreexpresa?", origen: "¿Qué origen tiene?", funcion: "¿Qué función tiene?", marcador: "¿Qué marcador tiene?",
    desemboca: "¿Dónde desemboca?", estimulo: "¿Qué la estimula?", cifras: "¿Qué cifras hay que saber?", fibras: "¿Qué fibras tiene?",
    otros: "¿Qué más hay que saber?", transmision: "¿Cómo se transmite?", prevencion: "¿Cómo se previene?", agente: "¿Qué agente lo causa?", cuando: "¿Cuándo hay que pedir serología de VIH?", ganglios: "¿Cómo son las adenopatías?"
  };
  Object.assign(LABELS, CFG.labels || {});
  Object.assign(QUESTION, CFG.questions || {});
  const COLORS = { coral: "#ef7b88", lilac: "#8f7ae0", mint: "#57c99c", yellow: "#f6cf4a", blue: "#45a9d1" };
  const STORE = CFG.store || "derma-fichas-v1";
  const KEY = name => (CFG.prefix || "derma") + "-" + name;
  const SUBJECT = CFG.subject || "Dermatología";
  const SESSION_SIZE = 10;
  const TOTAL_TEMAS = CFG.totalTemas || 37;
  // (20/11/2026, Ander) mintegiak «M7» → «M7 mintegia», ez «M7. gaia»
  const gaiaEU = (e, suf = "") => /^M\d/.test(e) ? `${e} mintegia${suf}` : `${e}. gaia${suf}`;
  const ETIQUETAS = CFG.etiquetas || { 17: "17.1", 18: "17.2", 19: "18.1", 20: "18.2", 21: "18.3", 22: "19", 23: "20", 24: "21", 25: "22", 26: "23", 27: "24", 28: "25.1", 29: "25.2", 30: "26", 31: "PA1", 32: "PA2", 33: "PA3", 34: "PA4", 35: "27", 36: "28", 37: "PA5" };

  const DEFAULTS = () => ({ items: {}, learned: {}, daily: {}, goal: 30, examDate: "", exams: [], read: {}, confusions: {}, fread: {}, act: {}, rounds: {} });
  const app = document.getElementById("app");
  const TITULOS = CFG.titulos || {
    tema1: "Anatomía y generalidades de la piel", tema2: "Diagnóstico y tratamiento en dermatología",
    tema3: "Infecciones bacterianas", tema4: "Infecciones por micobacterias", tema5: "VIH",
    tema6: "Infecciones de transmisión sexual", tema7: "Infecciones víricas", tema8: "Infecciones fúngicas",
    tema9: "Dermatosis zooparasitarias", tema10: "Psoriasis y dermatosis papuloescamosas",
    tema11: "Enfermedades ampollosas autoinmunes", tema12: "Enfermedades granulomatosas no infecciosas",
    tema13: "Folículo pilosebáceo y anejos", tema14: "Dermatosis reactivas", tema15: "Eccemas",
    tema16: "Prurito, urticaria y prúrigo", tema17: "Conectivopatías I", tema18: "Conectivopatías II",
    tema19: "Tumores benignos I", tema20: "Tumores benignos II", tema21: "Tumores benignos melanocíticos",
    tema22: "Enfermedades de depósito", tema23: "Paniculitis", tema24: "Vasculitis",
    tema25: "Lesiones premalignas", tema26: "Tumores malignos",
    tema27: "Linfomas cutáneos", tema28: "Genodermatosis I", tema29: "Genodermatosis II", tema30: "Anomalías vasculares",
    tema31: "Terapéutica dermatológica", tema32: "Fotodermatosis y fotoprotección", tema33: "Técnicas diagnósticas y terapéuticas", tema34: "Cirugía dermatológica",
    tema35: "Mastocitosis e histiocitosis", tema36: "Enfermedades endocrinometabólicas y carenciales", tema37: "Dermatoscopia"
  };
  for (const id of Object.keys(window.ESTUDIO.diapos)) {
    if (!window.ESTUDIO.temas.some(t => t.id === id)) {
      window.ESTUDIO.temas.push({ id, numero: Number(id.replace(/\D/g, "")), titulo: TITULOS[id] || id, img: () => "", familias: [] });
    }
  }
  const temas = window.ESTUDIO.temas.sort((a, b) => CFG.ordenPorEtiqueta
    ? String(ETIQUETAS[a.numero] ?? a.numero).localeCompare(String(ETIQUETAS[b.numero] ?? b.numero), "es", { numeric: true })
    : a.numero - b.numero);
  for (const [temaId, porBloque] of window.ESTUDIO.mas || []) {
    const t = temas.find(x => x.id === temaId);
    for (const [famId, extra] of Object.entries(porBloque)) {
      const fam = t?.familias.find(f => f.id === famId);
      if (!fam) { console.warn("registerMas: no existe", temaId, famId); continue; }
      fam.datos = [...(fam.datos || []), ...(extra.datos || [])];
      fam.kasuak = [...(fam.kasuak || []), ...(extra.kasuak || [])];
      for (const [fid, campos] of Object.entries(extra.campos || {})) {
        const f = fam.fichas.find(x => x.id === fid);
        if (f) for (const [k, v] of Object.entries(campos)) if (!f[k]) f[k] = v;
      }
    }
  }
  // Casos reescritos (data/…-casos.js): historia completa, datos clave pintados por tipo y preguntas por áreas (diagnóstico, causa, pruebas, tratamiento).
  // Sustituyen al caso kN del bloque (o se añaden al final); sus preguntas llevan id nuevo (…:kNv2qM) y no heredan el progreso de las antiguas
  for (const [temaId, casos] of Object.entries(window.ESTUDIO.casos || {})) {
    const t = temas.find(x => x.id === temaId);
    for (const [key, C] of Object.entries(casos)) {
      const [famId, kn] = key.split(":k"), ci = Number(kn);
      const fam = t?.familias.find(f => f.id === famId);
      if (!fam || !(ci <= (fam.kasuak || []).length)) { console.warn("registerCasos: no existe", temaId, key); continue; }
      fam.kasuak = fam.kasuak || [];
      const old = fam.kasuak[ci] || {};
      // sin h se queda la historia del caso (los del profe ya son completos); sin g, sus preguntas e ids
      fam.kasuak[ci] = { titulo: C.titulo || old.titulo, fotos: C.fotos || old.fotos, historia: C.h || old.historia, galderak: C.g || old.galderak, v: C.g ? 2 : old.v };
      const A = window.ESTUDIO.asistidos = window.ESTUDIO.asistidos || {};
      (A[temaId] = A[temaId] || {})[key] = { q: C.q, p: C.p.map(([x, why, cat, no]) => [x, why, [], no || {}, cat]), k: C.k };
    }
  }
  for (const t of temas) t.etiqueta = ETIQUETAS[t.numero] || String(t.numero);
  // (27/11/2026, Ander) Hospital: si el del usuario tiene índice propio (data/hospital-<id>.js), los temas llevan su numeración
  // y su orden. El id interno (temaN) no cambia: el progreso, el MIR y los exámenes siguen yendo por tema.
  const HOSP = CUR?.miHospital?.() || "galdakao";
  const HIDX = HOSP !== "galdakao" ? window.ESTUDIO.hospitales?.[HOSP] || null : null;
  // Temas y bloques de un solo hospital («soloHosp»: "basurto", p. ej. úlceras o uñas): los demás no los ven. Se quitan en el sitio.
  for (let i = temas.length - 1; i >= 0; i--) if (temas[i].soloHosp && temas[i].soloHosp !== HOSP) temas.splice(i, 1);
  for (const t of temas) if (t.familias.some(f => f.soloHosp)) t.familias = t.familias.filter(f => !f.soloHosp || f.soloHosp === HOSP);
  const HSHORT = {};
  if (HIDX) {
    const orden = new Map(), entradas = [...HIDX.temas, ...(HIDX.practicas || [])];
    entradas.forEach(([, id], i) => { if (id && !orden.has(id)) orden.set(id, i); });
    for (const t of temas) {
      t.etiquetaGaldakao = t.etiqueta;
      t.etiqueta = HIDX.etiqueta?.[t.id] || `G${t.etiqueta}`;
      const cortos = [...new Set(HIDX.temas.filter(e => e[1] === t.id).map(e => e[2]))];
      if (cortos.length) HSHORT[t.numero] = cortos.join(" · ");
      t.hospTitulos = entradas.filter(e => e[1] === t.id).map(([et, , , tit]) => [et, tit]);
    }
    // Solo sus temas: los que Basurto no tiene (técnicas, cirugía, mastocitosis) no salen. Se quitan en el sitio (el mismo array).
    const suyos = temas.filter(t => orden.has(t.id)).sort((a, b) => orden.get(a.id) - orden.get(b.id));
    temas.splice(0, temas.length, ...suyos);
    // Exámenes de otros años: todos, de cualquier hospital (Ander, 27/11: «nos interesa tener exámenes de otros años»)
  }
  let progress = load();
  let savedTema = null;
  try { savedTema = localStorage.getItem(KEY("tema")); } catch { /* sin almacenamiento */ }
  // (20/11/2026, idea de Andoni) «Todos los temas»: de serie entran todos; se pueden quitar unos cuantos (se guarda en este dispositivo)
  let temasFuera = new Set();
  try { temasFuera = new Set(JSON.parse(localStorage.getItem(KEY("todosFuera")) || "[]")); } catch { /* sin almacenamiento */ }
  const temasMarcados = () => temas.filter(t => !temasFuera.has(t.id));
  const temasSel = () => { const s = temasMarcados(); return s.length ? s : temas; };
  const guardaFuera = () => { try { localStorage.setItem(KEY("todosFuera"), JSON.stringify([...temasFuera])); } catch { /* sin almacenamiento */ } };
  const pasadoSel = it => it.fuera || !temasFuera.has(it.tema?.id);
  let SHORT_NAMES = {};
  let chosen = false;
  try { chosen = sessionStorage.getItem("estudio-asig") === "1"; } catch { chosen = true; }
  const hasUser = () => !!window.DermaCloud?.profile?.user;
  // Curso de cada usuario (A1): viaja con su usuario en la nube; sin nada guardado = 4.º
  if (PAG && window.DermaCloud?.canal) window.DermaCloud.canal("galdakano.derma.anki.curso.v1", CUR.canal);
  // Ir a la primera asignatura de su curso (tras crear usuario o entrar, si es de otro curso que esta página)
  function irAMiCurso() {
    if (!PAG || CUR.miCurso() === CURSO) return false;
    const ini = CUR.inicio(CUR.miCurso());
    if (!ini || ini === PAG) return false;
    location.replace(ini.href);
    return true;
  }
  // Cuentas limitadas a una sola asignatura (ari → Sistemas Operativos) y asignaturas privadas (CFG.soloUsers): el resto no entra
  const SOLO_USERS = { ari: "so" };
  function gateUser() {
    const u = window.DermaCloud?.profile?.user;
    if (!u) return false;
    const solo = SOLO_USERS[u], here = CFG.prefix || "derma";
    const target = solo && solo !== here ? solo : CFG.soloUsers && !CFG.soloUsers.includes(u) ? "metodo" : "";
    if (!target) return false;
    location.replace(`../${target}/`);
    return true;
  }
  const wantGlobal = location.hash === "#global";
  const wantSubjects = location.hash === "#asignaturas";
  if (wantGlobal) { chosen = true; try { sessionStorage.setItem("estudio-asig", "1"); history.replaceState(null, "", location.pathname + location.search); } catch { /* sin almacenamiento */ } }
  let state = { view: !CFG.standalone && !hasUser() ? "account" : wantGlobal ? "progress" : wantSubjects ? "subjects" : chosen || CFG.standalone ? "home" : "subjects", temaId: temas.find(t => t.id === savedTema)?.id || temas.find(t => t.familias.length)?.id || temas[0]?.id };
  let keyHandler = null;

  function load() {
    try { return { ...DEFAULTS(), ...JSON.parse(localStorage.getItem(STORE) || "{}") }; }
    catch { return DEFAULTS(); }
  }
  function saveLocal() { try { localStorage.setItem(STORE, JSON.stringify(progress)); } catch { /* sin almacenamiento */ } }
  function save() { saveLocal(); window.DermaCloud?.changed(); }

  const examKey = e => `${e.d}|${e.tema}|${e.nota}|${e.n}|${e.ts || 0}`;
  function mergeRemote(remote) {
    if (!remote || typeof remote !== "object") return;
    const before = JSON.stringify(progress);
    for (const [id, it] of Object.entries(remote.items || {})) {
      const mine = progress.items[id];
      if (it && typeof it === "object" && (!mine || (it.t || 0) > (mine.t || 0))) progress.items[id] = it;
    }
    for (const [id, on] of Object.entries(remote.learned || {})) if (on) progress.learned[id] = true;
    for (const [day, n] of Object.entries(remote.daily || {})) progress.daily[day] = Math.max(progress.daily[day] || 0, Number(n) || 0);
    if ((remote.settingsT || 0) > (progress.settingsT || 0)) {
      progress.goal = remote.goal || progress.goal;
      progress.examDate = remote.examDate || "";
      progress.settingsT = remote.settingsT;
    }
    progress.rounds = progress.rounds || {};
    for (const [id, r] of Object.entries(remote.rounds || {})) {
      const mine = progress.rounds[id];
      if (!mine || (r.r || 0) > (mine.r || 0)) progress.rounds[id] = r;
      else if ((r.r || 0) === (mine.r || 0)) mine.done = [...new Set([...(mine.done || []), ...(r.done || [])])];
    }
    // Encuesta de dificultad: gana la más reciente (respondida o aplazada en otro dispositivo)
    if (remote.encuesta && (remote.encuesta.t || 0) > (progress.encuesta?.t || 0)) progress.encuesta = remote.encuesta;
    // Ejercicio de tablas: la novedad vista/votada y cada tabla hecha, gana lo más reciente
    if (remote.novTablas && (remote.novTablas.t || 0) > (progress.novTablas?.t || 0)) progress.novTablas = remote.novTablas;
    for (const k of ["mapas", "buho", "grano", "casoDia", "casoVoz", "cvDia"]) for (const [id, d] of Object.entries(remote[k] || {})) {
      if (d && (d.t || 0) > (progress[k]?.[id]?.t || 0)) (progress[k] ||= {})[id] = d;
    }
    for (const [id, d] of Object.entries(remote.tablasEj || {})) {
      if (d && (d.t || 0) > (progress.tablasEj?.[id]?.t || 0)) (progress.tablasEj ||= {})[id] = d;
    }
    // Voto «lección animada en más temas»: gana el más reciente
    if (remote.votoLeccion && (remote.votoLeccion.t || 0) > (progress.votoLeccion?.t || 0)) progress.votoLeccion = remote.votoLeccion;
    // Buzón de sugerencias: unión por fecha (no se pierde ninguna enviada desde otro dispositivo)
    if (Array.isArray(remote.sugerencias)) {
      const seen = new Set((progress.sugerencias || []).map(x => x.t));
      progress.sugerencias = [...(progress.sugerencias || []), ...remote.sugerencias.filter(x => x && x.t && !seen.has(x.t))].sort((a, b) => a.t - b.t).slice(-50);
    }
    // MODO ANDER: rondas hechas (unión de lo visto en todos los dispositivos)
    if (remote.anderSim && typeof remote.anderSim === "object") {
      const m = progress.anderSim ||= { t: [], k: [], n: 0 }, r = remote.anderSim;
      m.t = [...new Set([...(m.t || []), ...(r.t || [])])]; m.k = [...new Set([...(m.k || []), ...(r.k || [])])];
      m.n = Math.max(m.n || 0, r.n || 0); if (r.avisado && !m.avisado) m.avisado = r.avisado;
    }
    // Casa de Hontza: muebles comprados (unión; gana la primera fecha)
    for (const [id, t] of Object.entries(remote.casa?.o || {})) if (t && !progress.casa?.o?.[id]) ((progress.casa ||= {}).o ||= {})[id] = t;
    for (const d of Object.keys(remote.casa?.d || {})) ((progress.casa ||= {}).d ||= {})[d] = 1;
    for (const [k, v] of Object.entries(remote.casa?.c || {})) if (Array.isArray(v) && !(progress.casa?.c?.[k]?.[1] >= v[1])) ((progress.casa ||= {}).c ||= {})[k] = v;
    progress.fread = progress.fread || {};
    for (const [id, n] of Object.entries(remote.fread || {})) progress.fread[id] = Math.max(progress.fread[id] || 0, Number(n) || 0);
    progress.act = progress.act || {};
    for (const [day, a] of Object.entries(remote.act || {})) {
      const mine = progress.act[day] || {};
      const out = {};
      for (const k of new Set([...Object.keys(mine), ...Object.keys(a || {})])) {
        if (Array.isArray(mine[k]) || Array.isArray(a?.[k])) out[k] = [...new Set([...(mine[k] || []), ...(a?.[k] || [])])];
        else out[k] = Math.max(mine[k] || 0, a?.[k] || 0);
      }
      progress.act[day] = out;
    }
    progress.tiempo = progress.tiempo || {};
    for (const [id, days] of Object.entries(remote.tiempo || {})) {
      const mine = progress.tiempo[id] = progress.tiempo[id] || {};
      for (const [day, s] of Object.entries(days || {})) mine[day] = Math.max(mine[day] || 0, Number(s) || 0);
    }
    progress.lec = progress.lec || {};
    for (const [id, r] of Object.entries(remote.lec || {})) if (r && (!progress.lec[id] || (r.t || 0) > (progress.lec[id].t || 0))) progress.lec[id] = r;
    progress.rondas = progress.rondas || {};
    // (30/11/2026) Antes se emparejaban por posición: con una ronda «fantasma» de más en un dispositivo se mezclaban rondas distintas
    // («24 nov – 30 nov»). Ahora se emparejan por día de inicio (la 1.ª de ese día con la 1.ª, etc.) y las abiertas de segundos se tiran.
    const rondaMerge = (a, b) => {
      const cz = a.cz || b.cz ? { ok: Math.max(a.cz?.ok || 0, b.cz?.ok || 0), ko: Math.max(a.cz?.ko || 0, b.cz?.ko || 0) } : undefined;
      return { i: a.i, f: [a.f, b.f].filter(Boolean).sort()[0] || "", s: Math.max(a.s || 0, b.s || 0), ...(cz ? { cz } : {}) };
    };
    for (const [id, list] of Object.entries(remote.rondas || {})) {
      const mine = progress.rondas[id] || [], theirs = Array.isArray(list) ? list.filter(Boolean) : [];
      const byDay = new Map();
      for (const [src, arr] of [[0, mine], [1, theirs]]) for (const r of arr) {
        if (!r?.i) continue;
        const g = byDay.get(r.i) || byDay.set(r.i, [[], []]).get(r.i);
        g[src].push(r);
      }
      const out = [];
      for (const [, [a, b]] of byDay) for (let k = 0; k < Math.max(a.length, b.length); k++) out.push(a[k] && b[k] ? rondaMerge(a[k], b[k]) : { ...(a[k] || b[k]) });
      out.sort((x, y) => x.i < y.i ? -1 : x.i > y.i ? 1 : (x.f || "9") < (y.f || "9") ? -1 : 1);
      // solo puede quedar abierta la última; las abiertas de antes con segundos sobran
      progress.rondas[id] = out.filter((r, k) => r.f || k === out.length - 1 || (r.s || 0) >= 120);
    }
    // Modo activo y Mis datos: gana el registro más reciente
    for (const k of ["tapar", "sq", "resumen", "datos", "ejes", "ejer", "saved", "ca"]) {
      progress[k] = progress[k] || {};
      for (const [id, r] of Object.entries(remote[k] || {})) if (r && (!progress[k][id] || (r.t || 0) > (progress[k][id].t || 0))) progress[k][id] = r;
    }
    progress.confusions = progress.confusions || {};
    for (const [key, c] of Object.entries(remote.confusions || {})) {
      const mine = progress.confusions[key] || {};
      progress.confusions[key] = { n: Math.max(mine.n || 0, c.n || 0), t: Math.max(mine.t || 0, c.t || 0) };
    }
    for (const [id, r] of Object.entries(remote.read || {})) {
      const mine = progress.read[id] || {};
      progress.read[id] = { last: (r.t || 0) > (mine.t || 0) ? r.last : mine.last ?? 0, max: Math.max(mine.max || 0, r.max || 0), t: Math.max(mine.t || 0, r.t || 0), n: Math.max(mine.n || 0, r.n || 0) };
      // lectura en curso (ini) y última lectura terminada (fin), para las píldoras «Ha caído» de cada lectura
      for (const k of ["ini", "fin"]) { const v = Math.max(mine[k] || 0, r[k] || 0); if (v) progress.read[id][k] = v; }
    }
    const seen = new Set(progress.exams.map(examKey));
    for (const e of remote.exams || []) if (!seen.has(examKey(e))) { progress.exams.push(e); seen.add(examKey(e)); }
    progress.exams.sort((a, b) => (a.ts || 0) - (b.ts || 0));
    if (JSON.stringify(progress) === before) return;
    saveLocal();
    updateDaily(false);
    // Repintado silencioso: sin repetir las animaciones de entrada (si no, la pantalla «parpadea» al sincronizar)
    if (state.view === "home" || state.view === "family" || state.view === "subjects") {
      document.body.classList.add("quiet");
      const y = scrollY;
      render();
      scrollTo(0, y);
      requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.remove("quiet")));
    }
  }

  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function rich(text, animate = true) {
    let i = 0;
    return esc(text)
      .replace(/\[\[([acdtgnp]):(.+?)\]\]/g, (_, tone, value) => `<mark class="mk mk-${tone}" style="--d:${animate ? (0.12 + 0.1 * i++).toFixed(2) : 0}s">${value}</mark>`)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  }
  // Id de cada pregunta de caso: los reescritos (v2) llevan id propio
  function kqId(fam, ci, k, qi) { return `${fam.id}:k${ci}${k.v ? "v" + k.v : ""}q${qi}`; }
  // Historia del caso: con los datos clave rodeados por tipo si el caso los tiene (paciente, clínica, pruebas)
  function histHtml(k) {
    const A = kasuA(k);
    if (!A?.p?.length) return [].concat(k.historia).map(p => `<p>${rich(p, false)}</p>`).join("");
    const c = { k, A };
    return `<div class="ca-hist">${caHistoria(c, caSpans(c))}</div>`;
  }
  // Fotos de los casos con el crédito (autor y licencia) que lleva el pie de la diapo tras « · », sin el diagnóstico
  let creditos;
  const fotoCredito = src => {
    if (!creditos) { creditos = new Map(); for (const d of Object.values(window.ESTUDIO.diapos || {})) for (const sl of d.slides || []) for (const [k, c] of Object.entries(sl.caps || {})) if (c.includes(" · ")) creditos.set(k, c.slice(c.lastIndexOf(" · ") + 3)); }
    return creditos.get(src) || "";
  };
  const kasuFotos = (k, tema, attrs) => (k.fotos || []).map(n => { const src = tema.img(n), c = fotoCredito(src); return c ? `<figure class="kasu-fig"><img ${attrs(src)} alt="" data-zoom loading="lazy"><figcaption>${esc(c)}</figcaption></figure>` : `<img ${attrs(src)} alt="" data-zoom loading="lazy">`; }).join("");
  const plain = t => String(t ?? "").replace(/\[\[[a-z]:(.+?)\]\]/g, "$1").replace(/\*\*(.+?)\*\*/g, "$1");
  // En el test se ve solo el núcleo de la respuesta (sin la explicación que la acompaña), para que la longitud no la delate.
  // Se corta tras «:», «→» o «;» si lo de después no lleva dato marcado, y se quitan los paréntesis sin dato marcado.
  let lastCut = null;
  const optText = (raw, keepParens = false) => {
    lastCut = null;
    const marks = [];
    let t = String(raw ?? "").replace(/\[\[[a-z]:(.+?)\]\]/g, m => `\u0001${marks.push(m) - 1}\u0002`);
    const has = x => x.includes("\u0001");
    if (marks.length) {
      t = t.replace(/\s*\(([^()]*)\)/g, (m, x) => has(x) ? m : "");
      for (const sep of [": ", " → ", "; "]) {
        let depth = 0, cut = -1;
        for (let i = 0; i < t.length && cut < 0; i++) {
          if (t[i] === "(") depth++; else if (t[i] === ")") depth--; else if (!depth && t.startsWith(sep, i)) cut = i;
        }
        // un «Sí»/«No» pelado no se corta: el porqué es lo que distingue la buena
        if (cut > 0 && has(t.slice(0, cut)) && !has(t.slice(cut)) && !/^\W*\u0001\d+\u0002\W*$/.test(t.slice(0, cut))) { t = t.slice(0, cut); lastCut = sep; break; }
      }
    }
    else if (!keepParens) {
      const sin = t.replace(/\s*\([^()]*\)/g, "");
      if (sin.trim().length >= 8) t = sin;
    }
    t = t.replace(/\u0001(\d+)\u0002/g, (m, k) => marks[k]);
    return plain(t).replace(/\s+([.,;:])/g, "$1").replace(/[.\s]+$/, "").trim();
  };

  // corta en el primer «sep» que esté fuera de paréntesis
  const cutAt = (t, sep) => {
    let depth = 0;
    for (let i = 0; i < t.length; i++) {
      if (t[i] === "(") depth++; else if (t[i] === ")") depth--;
      else if (!depth && t.startsWith(sep, i)) return t.slice(0, i).replace(/[.\s]+$/, "").trim();
    }
    return t;
  };
  // «Nombre: explicación» → «Nombre» (fuera de paréntesis; nunca un «Sí»/«No» pelado)
  function headOf(t, min = 8, seps = [": ", "; ", " → "]) {
    let depth = 0;
    for (let i = 0; i < t.length; i++) {
      if (t[i] === "(") depth++; else if (t[i] === ")") depth--;
      else if (!depth && seps.some(sp => t.startsWith(sp, i))) {
        const h = t.slice(0, i).trim();
        return h.length >= min && t.length - i >= 12 && !/^(s[ií]|no)\b/i.test(h) ? h : null;
      }
    }
    return null;
  }
  const keysOf = t => [...String(t ?? "").matchAll(/\[\[[a-z]:(.+?)\]\]/g)].map(m => m[1]);
  const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  const shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const temaById = id => temas.find(t => t.id === id);
  // Siguiente tema con apuntes, para saltar a él al acabar uno
  const nextTema = tema => { const k = temas.indexOf(tema); return k < 0 ? null : temas.slice(k + 1).find(t => window.ESTUDIO.diapos?.[t.id]) || null; };
  const nextTemaBtn = (tema, cls = "") => { const nx = tema && nextTema(tema); return nx ? `<button class="btn ${cls}" type="button" data-next-tema="${esc(nx.id)}">${EU_T ? `Hurrengoa: ${gaiaEU(esc(nx.etiqueta))}` : `Siguiente: Tema ${esc(nx.etiqueta)}`} →</button>` : ""; };
  const bindNextTema = () => app.querySelector("[data-next-tema]")?.addEventListener("click", e => { const nx = temaById(e.currentTarget.dataset.nextTema); state.temaId = nx.id; openSlides(nx, 0); });
  const famById = (tema, id) => tema.familias.find(f => f.id === id);
  const level = id => progress.items[id]?.l ?? 0;

  // ---------- Progreso: repaso espaciado, meta diaria y examen ----------
  const DAY = 864e5;
  // ---------- (27/11/2026, Ander) Cuánto falta para cada examen: semanas y días ----------
  // Las fechas van en metodo/cursos.js (examenes: [{ fecha: "AAAA-MM-DD", t: "Partziala" }]) para cada asignatura.
  // eu: el idioma de quien lo muestra (la portada de 4.º va en castellano aunque la asignatura sea en euskera)
  function faltaExamen(fecha, eu = EU) {
    const d = new Date(fecha + "T00:00:00"), n = Math.round((d - new Date().setHours(0, 0, 0, 0)) / DAY);
    if (n < 0) return null;
    const w = Math.floor(n / 7), r = n % 7;
    const txt = n === 0 ? (eu ? "gaur!" : "¡hoy!") : n === 1 ? (eu ? "bihar!" : "¡mañana!")
      : n < 14 ? (eu ? `${n} egun falta` : `faltan ${n} días`)
      : eu ? `${w} aste${r ? ` eta ${r} egun` : ""} falta` : `faltan ${w} semanas${r ? ` y ${r} ${r === 1 ? "día" : "días"}` : ""}`;
    const MES = eu ? "urt. ots. mar. api. mai. eka. uzt. abu. ira. urr. aza. abe.".split(" ") : "ene. feb. mar. abr. may. jun. jul. ago. sep. oct. nov. dic.".split(" ");
    return { n, txt, cuando: eu ? `${MES[d.getMonth()]} ${d.getDate()}` : `${d.getDate()} ${MES[d.getMonth()]}`, urge: n <= 14 };
  }
  // Próximo examen de una asignatura (el más cercano que no ha pasado)
  // t: "parcial" | "ordinaria" | "extra" se traduce según quien lo muestra; cualquier otro texto sale tal cual
  const EXN = { parcial: ["Parcial", "Partziala"], ordinaria: ["Examen", "Azterketa"], extra: ["Extraordinaria", "Ez-ohikoa"] };
  const nomExamen = (x, eu = EU) => EXN[x.t] ? EXN[x.t][eu ? 1 : 0] : (x.t || (eu ? "Azterketa" : "Examen"));
  const proxExamen = (sub, eu = EU) => (window.CURSOS?.examenes ? window.CURSOS.examenes(sub) : sub?.examenes || []).map(x => ({ ...x, f: faltaExamen(x.fecha, eu) })).filter(x => x.f).sort((a, b) => a.f.n - b.f.n)[0] || null;
  const INTERVALS = [1, 3, 7, 15, 30, 60];
  const todayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  // Repaso espaciado tipo Anki: lo fallado vuelve a los 10 min; lo sabido, con intervalos que crecen según la facilidad (ease) de cada pregunta.
  const MIN = 6e4;
  const isDue = id => { const it = progress.items[id]; return !!it && !!it.due && it.due <= Date.now(); };
  const ivOf = it => it.iv ?? (it.l >= 3 ? INTERVALS[it.s || 0] : 0);
  function capIv(days) {
    const ex = daysToExam();
    const cap = ex !== null && ex >= 2 ? Math.min(180, ex - 1) : 180;
    return Math.max(1, Math.min(Math.round(days), cap));
  }
  function plan(item, result) {
    const it = { l: 0, s: 0, ok: 0, ko: 0, ...(progress.items[item.id] || {}) };
    const cur = it.l, now = Date.now(), e = it.e || 2.5, iv = ivOf(it);
    const lapse = () => { if (cur >= 3) it.lap = (it.lap || 0) + 1; };
    if (result === "mcq-ok") {
      if (cur < 3) { it.l = Math.min(cur + 1, 2); it.due = now + (it.l >= 2 ? DAY : 10 * MIN); }
    } else if (result === "mcq-ko" || result === "write-no") {
      lapse();
      it.l = result === "mcq-ko" ? 0 : 1; it.iv = 0; it.e = Math.max(1.3, e - 0.2); it.due = now + 10 * MIN;
    } else if (result === "write-mid") {
      it.e = Math.max(1.3, e - 0.15);
      if (cur >= 3) { it.iv = capIv(Math.max(1, iv * 1.2)); it.due = now + it.iv * DAY; }
      else { it.l = 2; it.iv = 0; it.due = now + DAY; }
    } else if (result === "write-yes") {
      if (cur < 3) { it.l = 3; it.iv = capIv(1); }
      else { const onTime = !it.due || it.due <= now; it.iv = onTime ? capIv(Math.max(iv + 1, iv * e)) : Math.max(iv, 1); }
      it.due = now + it.iv * DAY;
    }
    return it;
  }
  function whenLabel(ms) {
    const d = (ms - Date.now()) / DAY;
    const eu = document.documentElement.lang === "eu";
    if (d < 1 / 24) return `${Math.max(1, Math.round(d * 1440))} min`;
    if (d < 1.5) return eu ? "egun 1" : "1 día";
    if (d < 45) return eu ? `${Math.round(d)} egun` : `${Math.round(d)} días`;
    return eu ? `${Math.round(d / 30)} hilabete` : `${Math.round(d / 30)} meses`;
  }
  // (02/12/2026) En euskera para Historia de 1.º (EU); en castellano, igual que antes
  const gradeBtns = (item, mid) => { const eu = document.documentElement.lang === "eu";
    return `<div class="grade">
        <button class="btn g-no" type="button" data-g="no">1 · ${eu ? "Ez nekien" : "No la sabía"}<small>${eu ? `${whenLabel(plan(item, "write-no").due)} barru` : `vuelve en ${whenLabel(plan(item, "write-no").due)}`}</small></button>
        <button class="btn g-mid" type="button" data-g="mid">2 · ${mid || (eu ? "Erdizka" : "A medias")}<small>${eu ? `${whenLabel(plan(item, "write-mid").due)} barru` : `vuelve en ${whenLabel(plan(item, "write-mid").due)}`}</small></button>
        <button class="btn g-yes" type="button" data-g="yes">3 · ${eu ? "Banekien" : "La sabía"}<small>${eu ? `${whenLabel(plan(item, "write-yes").due)} barru` : `vuelve en ${whenLabel(plan(item, "write-yes").due)}`}</small></button>
      </div>`; };
  const doneToday = () => progress.daily[todayKey()] || 0;
  function dayStreak() {
    const d = new Date();
    if (doneToday() < progress.goal) d.setDate(d.getDate() - 1);
    let n = 0;
    while ((progress.daily[todayKey(d)] || 0) >= progress.goal) { n += 1; d.setDate(d.getDate() - 1); }
    return n;
  }
  function daysToExam() {
    // (30/11/2026, Ander) Manda la fecha oficial de la asignatura (cursos.js, la de la cabecera «Examen 9 dic»). Una fecha personal
    // vieja (1 dic) adelantaba todos los repasos a hoy y pintaba de naranja hasta los temas recién leídos.
    const of = PAG ? proxExamen(PAG) : null;
    if (of?.f) return of.f.n;
    if (!progress.examDate) return null;
    const [y, m, d] = progress.examDate.split("-").map(Number);
    const today = new Date(); today.setHours(0, 0, 0, 0);
    return Math.round((new Date(y, m - 1, d) - today) / DAY);
  }
  // Registro diario: s = diapositivas vistas, f = fichas vistas, dk = temas leídos enteros, fm = familias de fichas leídas enteras, tm = temas tocados
  function logAct(kind, val = null) {
    progress.act = progress.act || {};
    const a = progress.act[todayKey()] = progress.act[todayKey()] || {};
    if (val === null) a[kind] = (a[kind] || 0) + 1;
    else { a[kind] = a[kind] || []; if (!a[kind].includes(val)) a[kind].push(val); }
  }
  const weakness = id => { const it = progress.items[id] || {}; return (it.ko || 0) * 2 - (it.ok || 0); };

  // ---------- Tiempo en las diapositivas (solo para el usuario de Ander) ----------
  // Cuenta mientras la pestaña está a la vista y hay actividad (tecla, ratón, toque, scroll o la voz leyendo).
  // Si no se toca nada en 5 min, se pausa y de ese hueco solo cuenta 1 min (lo que se tarda en leer antes de irse).
  // progress.tiempo = { temaId: { "AAAA-MM-DD": segundos } } · progress.rondas = { temaId: [{ i: inicio, f: fin ("" = en curso), s: segundos }] }
  // Una ronda es una pasada por el tema: se cierra al llegar a la última diapositiva y la siguiente lectura abre otra.
  const TIME_USERS = ["ander"];
  const IDLE = 300, GRACE = 60;
  const timeOn = () => TIME_USERS.includes(window.DermaCloud?.profile?.user || "");
  const temaSecs = id => Object.values(progress.tiempo?.[id] || {}).reduce((n, s) => n + s, 0);
  const daySecs = key => Object.values(progress.tiempo || {}).reduce((n, t) => n + (t[key] || 0), 0);
  const rondasOf = id => progress.rondas?.[id] || [];
  const openRonda = id => { const r = rondasOf(id).at(-1); return r && !r.f ? r : null; };
  // (30/11/2026, Ander) Volver a abrir las diapositivas un momento después de terminar abre una ronda nueva:
  // no se enseña «en curso» ni cuenta para «ronda N» hasta que lleva 2 minutos de lectura
  const rondasVis = id => rondasOf(id).filter(r => r.f || r.s >= 120).map((r, k, all) => {
    // (30/11) Ronda que se abrió con un vistazo de segundos (p. ej. justo después de terminar la anterior) y se leyó otro día:
    // empieza el primer día con lectura de verdad (≥ 2 min en ese tema, quitando lo de otras rondas de ese mismo día)
    const end = r.f || todayKey(), t = progress.tiempo?.[id] || {};
    if (r.i >= end) return r;
    const resto = d => (t[d] || 0) - all.filter(x => x !== r && x.i === d && x.f === d).reduce((n, x) => n + (x.s || 0), 0);
    if (resto(r.i) >= 120) return r;
    const d = Object.keys(t).filter(d => d > r.i && d <= end && resto(d) > 0).sort()[0];
    return d ? { ...r, i: d } : r;
  });
  const fmtDay = k => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d).toLocaleDateString("es-ES", { day: "numeric", month: "short" }).replace(".", ""); };
  const fmtTime = s => s < 60 ? "<1 min" : s < 3600 ? `${Math.round(s / 60)} min` : `${Math.floor(s / 3600)} h ${String(Math.round(s % 3600 / 60)).padStart(2, "0")} min`;
  const SlideClock = (() => {
    let tema = null, lastAct = 0, lastTick = Date.now(), sinceAct = 0, pending = 0, sinceSave = 0, paused = false, manual = false, done = null;
    const total = () => Math.max(0, (openRonda(tema)?.s ?? (rondasOf(tema).length ? 0 : temaSecs(tema))) + pending);
    const clockText = () => {
      const s = Math.floor(total()), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), ss = String(s % 60).padStart(2, "0");
      if (done) return `✓ <span class="long">Ronda ${rondasOf(tema).length} · </span>${fmtTime(done.s)}`;
      const n = (openRonda(tema) ? 0 : 1) + rondasOf(tema).length, hms = `${h ? `${h}:${String(m).padStart(2, "0")}` : m}:${ss}`;
      return paused ? `▶ <span class="long">En pausa · </span>${hms}` : `<span class="long">Ronda ${n} · </span>⏱ ${hms}`;
    };
    function paint() {
      const el = app.querySelector("[data-clock]");
      if (!el) return;
      el.innerHTML = clockText();
      el.classList.toggle("paused", paused && !done);
      el.classList.toggle("done", !!done);
    }
    function flush() {
      if (!tema) return;
      const whole = Math.trunc(pending);
      if (!whole) return;
      pending -= whole;
      progress.tiempo = progress.tiempo || {};
      const t = progress.tiempo[tema] = progress.tiempo[tema] || {};
      const k = todayKey();
      t[k] = Math.max(0, (t[k] || 0) + whole);
      progress.rondas = progress.rondas || {};
      const rs = progress.rondas[tema] = progress.rondas[tema] || [];
      // Lo leído antes de que existieran las rondas pasa a la primera
      if (!rs.length && temaSecs(tema) > Math.max(0, whole)) rs.push({ i: Object.keys(t).sort()[0], f: "", s: temaSecs(tema) - Math.max(0, whole) });
      if (!openRonda(tema)) rs.push({ i: k, f: "", s: 0 });
      const r = rs.at(-1);
      if (r.i < k && r.s < 120) { r.i = k; r.s = 0; }   // (30/11) un vistazo de segundos de otro día no es el inicio de la ronda
      r.s = Math.max(0, r.s + whole);
      sinceSave = 0;
      save();
    }
    function activity() {
      lastAct = Date.now();
      sinceAct = 0;
      if (paused && !manual) { paused = false; paint(); }   // la pausa a mano solo se quita con otro clic
    }
    // (01/12) Un clic en el reloj lo pausa; otro clic lo vuelve a poner en marcha
    function toggle() {
      if (!tema || done) return;
      if (paused) { manual = false; paused = false; lastTick = Date.now(); activity(); }
      else { manual = true; paused = true; sinceAct = 0; flush(); }
      paint();
    }
    function tick() {
      const now = Date.now();
      const dt = Math.min(5, (now - lastTick) / 1000); // si el ordenador se duerme no cuenta el hueco
      lastTick = now;
      if (!tema) return;
      if (state.view !== "slides" || !timeOn()) { flush(); tema = null; return; }
      if (document.hidden || paused || done) return; // ronda terminada: no cuenta hasta volver a abrir el tema
      if (window.speechSynthesis?.speaking) activity();
      if ((now - lastAct) / 1000 > IDLE) {
        pending -= Math.max(0, sinceAct - GRACE);
        sinceAct = 0;
        paused = true;
        flush();
        paint();
        return;
      }
      pending += dt; sinceAct += dt; sinceSave += dt;
      if (sinceSave >= 20) flush();
      paint();
    }
    // El reloj encontrado bajo el puntero. En pantalla completa el cursor oculto pone una capa encima (cursor-idle): se mira también dónde cae
    const clockAt = e => {
      const c = tema && app.querySelector("[data-clock]");
      if (!c) return null;
      if (e.target?.closest?.("[data-clock]")) return c;
      const r = c.getBoundingClientRect();
      return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom ? c : null;
    };
    ["keydown", "pointerdown", "pointermove", "wheel", "touchstart", "scroll"].forEach(ev => addEventListener(ev, e => { if (tema && !(/^(pointer|touch)/.test(ev) && clockAt(e))) activity(); }, { passive: true, capture: true }));
    document.addEventListener("click", e => {
      const b = clockAt(e);
      if (!b) return;
      e.preventDefault(); e.stopPropagation();
      toggle(); b.blur();
    }, true);
    document.addEventListener("visibilitychange", () => { if (!tema) return; if (document.hidden) flush(); else activity(); });
    addEventListener("pagehide", flush);
    setInterval(tick, 1000);
    return {
      leave() { flush(); tema = null; done = null; },
      // Aciertos del modo activo dentro de la ronda en curso
      tally(ok) {
        if (!tema || !timeOn()) return;
        flush();
        const r = openRonda(tema);
        if (!r) return;
        r.cz = r.cz || { ok: 0, ko: 0 };
        r.cz[ok ? "ok" : "ko"]++;
      },
      // Última diapositiva: se cierra la ronda y devuelve lo que ha durado
      finish() {
        if (!tema) return 0;
        flush();
        const r = openRonda(tema);
        if (!r) return 0;
        r.f = todayKey();
        done = r;
        save();
        paint();
        return r.s;
      },
      // Se llama en cada diapositiva: arranca el reloj al entrar en un tema
      enter(id) {
        if (!timeOn()) return "";
        if (tema !== id) { flush(); tema = id; pending = 0; sinceAct = 0; paused = manual = false; done = null; activity(); }
        return `<button type="button" class="clock ${done ? "done" : paused ? "paused" : ""}" data-clock title="Tiempo en las diapositivas de este tema. Cada pasada entera por el tema es una ronda. Toca el reloj para pausarlo o seguir; también se pausa solo si no tocas nada en 5 minutos o cambias de pestaña.">${clockText()}</button>`;
      }
    };
  })();

  // ---------- Voz ----------
  const Voice = (() => {
    const synth = window.speechSynthesis;
    const RATES = [1, 1.2, 1.4, 0.85];
    let voice = null;
    let queue = [];
    let button = null;
    let token = 0;
    let prefs = { auto: false, rate: 1 };
    try { prefs = { ...prefs, ...JSON.parse(localStorage.getItem("derma-voz") || "{}") }; } catch { /* sin almacenamiento */ }
    const savePrefs = () => { try { localStorage.setItem("derma-voz", JSON.stringify(prefs)); } catch { /* sin almacenamiento */ } };

    const spanish = () => (synth?.getVoices() || []).filter(v => /^es/i.test(v.lang));
    function pickVoice() {
      const es = spanish();
      const chosen = es.find(v => v.name === prefs.voice);
      const score = v => (/jorge|diego|juan|pablo/i.test(v.name) ? 6 : 0) + (/premium|enhanced|mejorad|siri/i.test(v.name) ? 5 : 0) + (/es-ES/i.test(v.lang) ? 2 : 0) + (/^(eddy|reed|rocko|grandpa|grandma|flo|sandy|shelley)/i.test(v.name) ? -3 : 0);
      voice = chosen || [...es].sort((a, b) => score(b) - score(a))[0] || null;
      onVoices();
    }
    let onVoices = () => {};
    if (synth) { pickVoice(); synth.addEventListener?.("voiceschanged", pickVoice); }

    const SAY = [
      [/(\d+)\s*[–-]\s*(\d+)/g, "$1 a $2"], [/>\s*(\d+)/g, "más de $1"], [/<\s*(\d+)/g, "menos de $1"],
      [/(\d+)\s*mm\b/g, "$1 milímetros"], [/(\d+)\s*h\b/g, "$1 horas"],
      [/[①-⑮]/g, c => String(c.charCodeAt(0) - 0x2460 + 1)],
      [/\bp\. ?ej\./gi, "por ejemplo"], [/\b4\.º/g, "cuarto"], [/\b5\.º/g, "quinto"],
      [/\bTh1\b/g, "T H 1"], [/\bTh2\b/g, "T H 2"], [/\bTMP-SMX\b/g, "trimetoprim sulfametoxazol"],
      [/\bPCR\b/g, "P C R"], [/\bBCG\b/g, "B C G"], [/\bVIH\b/g, "V I H"], [/\bIGRA\b/g, "igra"],
      [/\bBAAR\b/g, "bacilos ácido alcohol resistentes"], [/\bHLA\b/g, "H L A"], [/\bTBC\b/g, "tuberculosis"],
      [/\bM\. (tuberculosis|leprae|marinum|ulcerans|chelonae|fortuitum|bovis)/g, "Mycobacterium $1"],
      [/[→·]/g, ", "], [/\s\/\s|\//g, " o "], [/\(/g, ", "], [/\)/g, ", "], [/\s+,/g, ","]
    ];
    const speakable = t => SAY.reduce((s, [re, rep]) => s.replace(re, rep), plain(t));

    function setButton(on) {
      if (!button) return;
      button.classList.toggle("on", on);
      if (!button.dataset.lab) button.dataset.lab = button.innerHTML; // al parar vuelve a su texto («▶ Explicación», «▶ Azalpena»…)
      button.innerHTML = on ? (document.documentElement.lang === "eu" ? "■ Gelditu" : "■ Parar") : button.dataset.lab;
    }
    function stop() {
      token += 1;
      queue = [];
      synth?.cancel();
      document.querySelectorAll(".reading").forEach(el => el.classList.remove("reading"));
      setButton(false);
    }
    function nextSegment() {
      document.querySelectorAll(".reading").forEach(el => el.classList.remove("reading"));
      const seg = queue.shift();
      if (!seg) { setButton(false); return; }
      if (seg.el) { seg.el.classList.add("reading"); seg.el.scrollIntoView({ behavior: "smooth", block: "nearest" }); }
      const u = new SpeechSynthesisUtterance(speakable(seg.text));
      u.lang = voice?.lang || "es-ES";
      if (voice) u.voice = voice;
      u.rate = prefs.rate;
      const mine = token;
      u.onend = () => { if (mine === token) nextSegment(); };
      u.onerror = () => { if (mine === token) stop(); };
      synth.speak(u);
    }
    function play(segments, btn) {
      if (!synth) return;
      const wasPlaying = button === btn && btn?.classList.contains("on");
      stop();
      if (wasPlaying) return;
      button = btn;
      queue = segments.filter(s => s.text && plain(s.text).trim());
      setButton(true);
      nextSegment();
    }
    return {
      available: !!synth,
      play, stop,
      get auto() { return prefs.auto; },
      toggleAuto() { prefs.auto = !prefs.auto; savePrefs(); return prefs.auto; },
      get rate() { return prefs.rate; },
      voices: () => spanish(),
      get voiceName() { return voice?.name || ""; },
      setVoice(name) { prefs.voice = name; savePrefs(); pickVoice(); play([{ text: "Hola. Así sonará la explicación de cada ficha." }], null); },
      set onVoices(fn) { onVoices = fn; fn(); },
      cycleRate() { prefs.rate = RATES[(RATES.indexOf(prefs.rate) + 1) % RATES.length]; savePrefs(); return prefs.rate; }
    };
  })();

  function speakButton(label = "▶ Escuchar") {
    return Voice.available ? `<button class="speak" type="button" data-speak>${label}</button>` : "";
  }
  function bindSpeak(root, buildSegments, autoplay = false) {
    const btn = root.querySelector("[data-speak]");
    if (!btn) return;
    btn.onclick = () => Voice.play(buildSegments(), btn);
    if (autoplay && Voice.auto) setTimeout(() => Voice.play(buildSegments(), btn), 350);
  }

  // ---------- Preguntas ----------
  const FIELDS = Object.keys(LABELS);
  // (02/12/2026, auditoría de preguntas) Pregunta propia de un apartado en una ficha (preg: { campo: "…" }) cuando la genérica
  // no le encaja: «Síndrome DRESS · ¿Cuándo hay que pedir serología de VIH?», «Metotrexato · ¿Cómo cumple esta función?»
  const qCampo = (f, field) => f?.preg?.[field] || QUESTION[field] || LABELS[field];
  // Tipo de ficha por su nombre (castellano y euskera): en «¿Qué es?» las falsas son del mismo tipo que la buena;
  // si no, en una de tratamiento se descartaba sola la opción que era una enfermedad
  const KIND_TTO = /tratamiento|tratamendu|terapia|terapi[ae]|cirugia|kirurgi|ebakuntza|ectomia|ektomia|otomia|ostomia|plastia|antibiotic|antibiotiko|corticoide|kortikoide|ipratropio|merocel|taponamient|taponamendu|enboliza|emboliza|cauteriza|kauteriza|laser|radioterapia|erradioterapia|quimioterapia|kimioterapia|biologic|biologiko|isotretino|retinoide|metotrex|ciclospor|dapsona|antihistam|antifungic|antifungik|antiviral|antibirik|crema|krema|farmac|farmako|botika|drenaje|drenatze|\w+mab\b|calcipotriol|terbinafina|aciclovir|protesis|protesia|implante|inplante|audifono|entzungailu|mohs|crioterap|krioterap|criocirug|alilamina|azoles|polienos|imidazol|txerto|inmunosupres|immunosupres|toxina botulin|toxina botulinikoa/;
  const KIND_PRUEBA = /biopsia|analitica|serolog|\bpcr\b|cultivo|kultibo|resonancia|erresonantzia|\btac\b|\bota\b|eskaner|ecograf|ekografi|radiolog|erradiolog|radiograf|erradiograf|audiometr|timpanometr|tinpanometr|endoscop|endoskop|laringoscop|laringoskop|fibroscop|fibroskop|rinoscop|errinoskop|otoscop|otoskop|frotis|\bkoh\b|dermatoscop|potencial|potentzial|\btest(?!ikulu)|\bproba|citolog|zitologi|paaf|puncion|puntzio|mantoux|vdrl|\brpr\b|elisa|\beia\b|western|inmunoblot|antigeno|antigenoa|inmunofluoresc|immunofluoresz|weber|rinne|estroboscop|estroboskop|nistagmograf|kaloriko|calorica|\bemg\b|electromiograf|polisomnograf|sialograf|campo oscuro|luz de wood|diascop|tzanck|dlqi|\bpasi\b|indice|indizea|escala|eskala|clasificacion|sailkapen|criterios|irizpide|estadio/;
  // Nombres que son de enfermedad o lesión aunque lleven «arteria», «célula», «nervio»… (Arteritis, Linfoma de células grandes, Nevus de Ota)
  const KIND_ENF = /\w{3,}itis\b|\w{3,}itisa\b|\w{3,}oma\b|\w{3,}osis\b|\w{3,}osia\b|sindrome|nevus|nevo\b|lesion|lesio|haustura|fractura|afectacion|afektazio|konplikazio|complicacion|patologica|enfermedad|gaixotasun|infeccion|infekzio|absceso|abszesu|quiste|kiste|ulcera|ultzera|paralisi|hipoakusia|gorreria|vertigo|bertigo|neuropatia|xerostomia|microstomia|hantura|inflamacion|arrisku faktore|factores de riesgo/;
  const KIND_SIGNO = /^(el |la )?(signo|fenomeno|zeinu|fenomeno)|signo de|zeinua\b|maniobra/;
  const KIND_ANAT = /arteria|\bvena\b|nervio|nerbio|meato|musculo|muskulu|funcion|funtzio|hueso|hezur|cartilago|kartilago|conducto|hodia\b|capa\b|geruza|celula|zelula|anatomia|fisiologia|histologia de|fosa|hobia\b|seno (maxilar|frontal|esfenoidal)|sinu (maxilarra|frontala|esfenoidala)/;
  const KINDS = new WeakMap();
  const fichaKind = f => {
    // Primero el tipo puesto a mano (data/tipos-fichas.js); si no, la regla del nombre
    if (!KINDS.has(f)) KINDS.set(f, f.kind || window.ESTUDIO.tipos?.[f.id] || kindOf(norm(f.nombre)));
    return KINDS.get(f);
  };
  function kindOf(n) {
    if (/tratamiento|tratamendu|terapia|kirurgia|cirugia/.test(n) && !/diagnostico diferencial/.test(n)) return "tto";
    if (KIND_SIGNO.test(n)) return "signo";
    if (/^(biopsia|proba|test|pruebas?\b)|\bproba$/.test(n)) return "prueba";
    return KIND_ENF.test(n) ? "enf" : KIND_TTO.test(n) ? "tto" : KIND_PRUEBA.test(n) ? "prueba" : KIND_ANAT.test(n) ? "anat" : "enf";
  }
  const clueKey = f => ["pista", "aspecto", "deficit", "utilidad"].find(k => f[k]) || FIELDS.find(k => f[k]);
  function clueOf(fam, f) {
    const c = f.pista || f.aspecto || f.deficit || f.utilidad || f[FIELDS.find(k => f[k])];
    return CFG.tapaPista && !f.pista ? tapaPista(c, f) : c;
  }
  // (28/11/2026, revisión de 5.º, CFG.tapaPista) En «Zer da?» la pista no dice el nombre: «…hidrozelea…» → «…»
  // (cada palabra propia del nombre, con sus terminaciones: abszesua, abszesuak…). La ficha con «pista» propia se queda como está.
  const PISTA_GEN = new Set("giltzurrun giltzurruneko gaineko guruin guruina guruinaren sindromea gaixotasuna gaixotasun lesioa lesioak tumorea tumoreak tumore akutua kronikoa haurren haurdunaldiko jaioberriaren obulutegiko umetoki umetokiko bularreko hezur hezurreko eta ala edo".split(" "));
  function tapaPista(text, f) {
    const ws = norm(String(f.nombre).replace(/\s*\(.*?\)/g, "")).split(" ").filter(w => w.length >= 5 && !PISTA_GEN.has(w));
    let t = String(text ?? "");
    for (const w of ws) {
      const raiz = w.slice(0, Math.max(5, w.length - 2)).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      t = t.replace(new RegExp(`(^|[^\\p{L}])${raiz}\\p{L}*`, "giu"), "$1…");
    }
    return t;
  }
  // Una foto compartida por varias fichas del tema (esquemas generales) no sirve para «¿Qué es?»: varias respuestas valdrían
  const fotoUsos = new WeakMap();
  const fotoUnica = (tema, n) => {
    if (!fotoUsos.has(tema)) { const m = new Map(); for (const fm of tema.familias) for (const x of fm.fichas) for (const k of new Set(x.fotos || [])) m.set(k, (m.get(k) || 0) + 1); fotoUsos.set(tema, m); }
    // (12/11/2026) fotos que no bastan para diagnosticar (un bulto en el cuello): no se preguntan como «¿Qué es?»
    if ((tema.noFotoTest || []).some(x => String(x) === String(n))) return false;
    return (fotoUsos.get(tema).get(n) || 0) <= 1;
  };
  // (28/11/2026, revisión de 5.º) Marcas de la ficha para las preguntas automáticas (si no las lleva, todo igual que antes):
  // sinZerDa = la ficha es un apartado («Epidemiologia», «Pielonefritisa: OTA»), no algo que se pueda adivinar: sin «Zer da?»,
  // sin foto en el test de fotos, sin su «Zer da?» de campo y nunca como opción falsa; sinTest = sin ninguna pregunta automática
  // (repasos, «egia ala gezurra», «MIR galderak»). CFG.sinTestCampos: campos que en esa asignatura no son pregunta («otros»).
  const SIN_CAMPOS = new Set(CFG.sinTestCampos || []);
  const noOpcion = o => o.sinZerDa || o.sinTest;
  // (02/12/2026, auditoría) sinTestCampos en la ficha: apartados suyos que no son pregunta ni opción falsa (no responden a su etiqueta:
  // «Mintz krikotiroideoa · Zer drainatzen da hemen?» → «Garrantzi klinikoa: koniotomia…»). Siguen en la ficha.
  const sinCampo = (o, field) => (o.sinTestCampos || []).includes(field);
  // corto = { campo: "…" }: versión corta y entendible de ese campo para las opciones del test (la ficha y «escribir» siguen con el texto entero)
  const testu = (o, field) => o.corto?.[field] || o[field];
  // CFG.areas (números de tema por aparato: [[1, 2, 10], [3, 4]…]): las falsas de otros temas salen solo de la misma área
  // (en Erradiologia, una ecografía de testículo no compite con una de mama), salvo que en el área no haya ni dos con ese campo.
  // Sin CFG.areas, de todos los temas, como antes.
  const AREA = new Map();
  (CFG.areas || []).forEach((g, k) => g.forEach(n => AREA.set(n, k)));
  const otrosTemasDe = (tema, field) => {
    // (30/11/2026, Izaro y Ander) En las de 5.º las falsas solo salen del propio tema: en «Radioterapia del cáncer de mama»
    // salían la epidemiología o los tipos del basocelular (mismo área, otro tema) y se acertaba por descarte.
    // Si el tema no da para 2 falsas, la pregunta sale del test (sigue en la ficha y en «escribir»).
    if (CFG.falsasDelTema) return [];
    const todos = temas.filter(t => t !== tema);
    if (!AREA.size) return todos;
    const area = todos.filter(t => AREA.get(t.numero) === AREA.get(tema.numero));
    return !field || area.flatMap(t => t.familias.flatMap(x => x.fichas)).filter(o => o[field]).length >= 2 ? area : todos;
  };
  function itemsOfFamily(tema, fam) {
    const out = [];
    for (const f of fam.fichas) {
      if (f.sinTest) continue;
      for (const field of FIELDS) {
        if (f[field] && !SIN_CAMPOS.has(field) && !sinCampo(f, field) && !(f.sinZerDa && field === "que")) out.push({ id: `${f.id}:${field}`, type: "field", field, f, fam, tema });
      }
      if (f.sinZerDa) continue;
      if (fam.fichas.length > 1) out.push({ id: `${f.id}:id`, type: "identify", f, fam, tema });
      if (tema.fotosTest !== false) for (const n of f.fotos || []) if (fotoUnica(tema, n)) out.push({ id: `${f.id}:foto${n}`, type: "photo", n, f, fam, tema });
    }
    // Explicación propia de cada pregunta (data/exp/temaN.js → window.ESTUDIO.exp[id]): por qué es esa y por qué no las otras
    const EXP = window.ESTUDIO.exp || {};
    (fam.datos || []).forEach((d, k) => out.push({ id: `${fam.id}:q${k}`, type: "qa", q: d[0], a: d[1], wrong: d[2], trampa: ["trampa", "caso", "examen"].includes(d[3]), caso: d[3] === "caso", examen: d[3] === "examen", sn: d[4], exp: EXP[`${fam.id}:q${k}`], f: { nombre: fam.nombre }, fam, tema }));
    // Fotos con pregunta propia (dermatoscopia, KOH, histología, signos…): [n, pregunta, respuesta, [3 incorrectas]]
    (fam.fotosQ || []).forEach(([n, q, a, wrong]) => out.push({ id: `${fam.id}:fq${n}`, type: "qa", n, q, a, wrong, f: { nombre: fam.nombre }, fam, tema }));
    // Casos clínicos reales (de los profes): historia + varias preguntas en orden
    (fam.kasuak || []).forEach((k, ci) => k.galderak.forEach(([q, a, wrong], qi) =>
      out.push({ id: kqId(fam, ci, k, qi), type: "qa", q, a, wrong, kasu: k, kq: qi, exp: EXP[kqId(fam, ci, k, qi)], f: { nombre: fam.nombre }, fam, tema })));
    return out;
  }
  // fotosLado: fotos que se ven en la ficha y al lado de las preguntas, pero no entran en «¿Qué es?» por foto (serían ambiguas)
  const verFotos = f => [...(f.fotos || []), ...(f.fotosLado || [])];
  const isPhotoItem = it => it.type === "photo" || (it.type === "qa" && it.n);
  // Foto al lado cuando la pregunta ya nombra la enfermedad y no pregunta por cómo se ve (la foto no debe chivar)
  const VISUAL_FIELDS = new Set(["aspecto", "donde", "deficit", "clave", "formas"]);
  const VISUAL_Q = /\b(donde|aparece|como (es|son|se ve|queda)|aspecto|color|lesion|locali|que se ve|dermatosc|forma|signo|que deja|patron|distribu|zona|particular|textura|cicatri|deja|macula|pliegue|ojo|ocular|tenir|persisten|tipo|variante|clinica|caracter|tamano|diametro|mucosa|se llama|nombre|recibe|morfolog|imagen|foto|recuerda|vista|tacto|distingu|diferenci|confund|predomin|alteraci|fluoresc|wood|sale|pierde|ceja|pelo|ungue|roj|blanc|negr|amarill|marron|violac|comedon|papul|pustul|vesic|ampoll|costr|escam|descam|nodul|ulcer|placa|borde|habon|duro|es dura|blando|brill|sobre que)|^que es (el|la|los|las|un|una) /;
  const famFotos = new WeakMap();
  function qaPhoto(item) {
    if (SUBJECT !== "Dermatología" || /^tema[12]$/.test(item.tema.id) || /tto/.test(item.fam.id)) return null;
    const q = norm(item.q);
    if (VISUAL_Q.test(q)) return null;
    if (!famFotos.has(item.fam)) famFotos.set(item.fam, item.fam.fichas.filter(f => verFotos(f).length)
      .map(f => ({ f, k: norm(f.nombre.replace(/\s*\(.*?\)/g, "")) })).filter(x => x.k.length >= 4).sort((a, b) => b.k.length - a.k.length));
    const hit = famFotos.get(item.fam).find(x => ` ${q} `.includes(` ${x.k} `));
    return hit ? hit.f : null;
  }
  const itemsOfTema = tema => tema.familias.flatMap(fam => itemsOfFamily(tema, fam));

  // «¿Qué es?» por foto: las falsas son enfermedades que se parecen (data/parecidas.js), de cualquier tema;
  // de relleno, solo fichas con foto (nunca «Corticoides tópicos», «PASI»…)
  const PARECIDAS = window.ESTUDIO.parecidas || null;
  let fichaById = null;
  const NO_CLIN = new Set((PARECIDAS?.noClinicas || "").split(/\s+/));
  // Fotos con el diagnóstico escrito (títulos de diapositiva): en la pregunta va la copia tapada (data/tapadas.js) y al responder vuelve la original
  const TAPADAS = new Set((window.ESTUDIO.tapadas || "").split(/\s+/));
  function qimg(src) {
    const m = src.match(/^(.*\/)?([^/]+)\.jpg$/);
    return m && TAPADAS.has(m[2]) ? `src="${m[1] || ""}tapadas/${m[2]}.jpg" data-orig="${src}"` : `src="${src}"`;
  }
  // (25/11, compañeros de Ander: «xeroderma pigmentoso causa… opción sin sentido») Las fichas que son un apartado de una
  // enfermedad («Etapas del xeroderma pigmentoso», «Clínica del SED», «Propranolol en el hemangioma infantil») no son un
  // diagnóstico: no salen como opción falsa, y si la foto es suya la buena se llama como la enfermedad.
  const SUB_PRE = /^(etapas|cl[ií]nica|problemas|complicaciones|diagn[oó]stico|tratamiento|manejo|tipos|otros signos|signos|anatom[ií]a patol[oó]gica|propranolol|genes)\s+(?:en\s+)?(?:del?|de la|de los|de las|el|la)\s+/i;
  const SUB_SUF = /:\s*(generalidades|cl[ií]nica|lesiones espec[ií]ficas|manejo|tipos)$/i;
  const esApartado = o => SUB_PRE.test(o.nombre) || SUB_SUF.test(o.nombre);
  const dxName = n => {
    const t = String(n).replace(SUB_SUF, ""), m = /^genes\b/i.test(t) ? null : t.match(SUB_PRE);
    if (!m) return t;
    const r = t.slice(m[0].length);
    return r[0].toUpperCase() + r.slice(1);
  };
  // (29/11/2026, Ander) Tests de 5 opciones (A–E), como en el examen: 4 falsas cuando las hay
  const FALSAS = 4;
  function photoOptions(item) {
    const { f, fam, tema } = item;
    if (!fichaById) { fichaById = new Map(); for (const t of temas) for (const fm of t.familias) for (const x of fm.fichas) fichaById.set(x.id, x); }
    const key = s => norm(s.replace(/\s*\(.*?\)/g, ""));
    const buena = dxName(f.nombre), kb = ` ${key(buena)} `;
    const seen = new Set([key(f.nombre), key(buena)]), out = [];
    // fuera también la falsa que contiene a la buena o cabe en ella («Hemangioma infantil» / «Hemangioma infantil ulcerado»)
    const add = (text, ficha) => { const k = key(text); if (out.length < FALSAS && !seen.has(k) && !kb.includes(` ${k} `) && !` ${k} `.includes(kb)) { seen.add(k); out.push({ text, ok: false, ficha }); } };
    const conFoto = list => list.filter(o => o !== f && !NO_CLIN.has(o.id) && !esApartado(o) && (o.fotos || []).length && (!f.aspecto || o.aspecto));
    for (const tok of shuffle(((PARECIDAS.mapa || {})[f.id] || "").match(/«[^»]+»|\S+/g) || [])) {
      if (tok.startsWith("«")) add(tok.slice(1, -1), null);
      else if (fichaById.has(tok) && !esApartado(fichaById.get(tok))) add(fichaById.get(tok).nombre, fichaById.get(tok));
    }
    for (const o of shuffle(conFoto(fam.fichas))) add(o.nombre, o);
    for (const o of shuffle(conFoto(tema.familias.filter(x => x !== fam).flatMap(x => x.fichas)))) add(o.nombre, o);
    return shuffle([{ text: buena, ok: true, ficha: f }, ...out]);
  }

  const nombresDe = new WeakMap();
  function tapaNombre(text, ficha) {
    if (!ficha?.nombre) return text;
    if (!nombresDe.has(ficha)) {
      const n = ficha.nombre, alias = [...n.matchAll(/\(([^)]+)\)/g)].map(m => m[1]);
      const base = n.replace(/\s*\([^)]*\)/g, "").trim();
      const list = [base, base.split(":")[0], ...alias].map(x => x.replace(/[«»"]/g, "").trim()).filter(x => x.length >= 5 && !/^(qu[eé] es|cl[ií]nica|tipos?|formas?)$/i.test(x));
      nombresDe.set(ficha, [...new Set(list)].sort((a, b) => b.length - a.length)
        .map(x => new RegExp(`(^|[^\\p{L}])${x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}])`, "giu")));
    }
    let t = text;
    for (const re of nombresDe.get(ficha)) t = t.replace(re, "$1…");
    return t;
  }
  // Palabras propias del nombre de la ficha (sin las genéricas): «Placa chagrin (piel de zapa)» → chagrin
  const NOM_GEN = new Set("placas manchas maculas papulas tumores tumor lesion lesiones enfermedad sindrome signos criterios diagnostico tratamiento complicaciones faciales periungueales".split(" "));
  const palabrasNombre = f => norm(String(f?.nombre || "")).split(/[^a-z0-9]+/).filter(w => w.length >= 6 && !NOM_GEN.has(w));
  function sinFraseNombre(text, ficha) {
    const ws = palabrasNombre(ficha);
    if (!ws.length) return text;
    const fr = String(text).split(/(?<=\.)\s+(?=[A-ZÁÉÍÓÚÑ¿«"])/);
    if (fr.length < 2) return text;
    const keep = [fr[0], ...fr.slice(1).filter(x => !ws.some(w => ` ${norm(x)} `.includes(w)))];
    return keep.join(" ");
  }
  // «Fibromas ungueales o periungueales = criterio mayor; …» → «Criterio mayor; …» (el sujeto delata de qué ficha es)
  const sinSujeto = t => { const m = String(t).match(/^(\p{L}[\p{L} ,-]{6,58})\s=\s+(\S[\s\S]*)$/u); return m && /\s/.test(m[1].trim()) ? m[2][0].toUpperCase() + m[2].slice(1) : t; };
  // Raíces (5 primeras letras) de las palabras que identifican algo: nombres, agentes… sin las genéricas
  const RAIZ_GEN = new Set("trata enfer sindr lesio cutan croni aguda forma tipos infec comun grave prima secun gener clini placa manch tumor signo crite diagn compl facia otras otros parte segun sobre puede donde cuand entre adema antes despu mayor menor sangr derma dermi epide micro hongo nodul frecu polim ampol histo genet topic intra espec bacil autos mosai local siste macul papul vesic pustu ulcer costr escam muy".split(" "));
  const raices = list => list.flatMap(t => norm(plain(String(t || ""))).split(/[^a-z0-9]+/)).filter(w => w.length >= 5).map(w => w.slice(0, 5)).filter(r => !RAIZ_GEN.has(r));
  const SIN_TEST = new Set();
  const sameGroup = (fam, field, a, b) => (fam.iguales?.[field] || []).some(g => g.includes(a.id) && g.includes(b.id));
  function optionsFor(item) {
    const { f, fam, tema } = item;
    if (item.pair) {
      const other = item.pair.find(o => o !== f);
      if (item.type === "field") return shuffle([{ text: plain(testu(f, item.field)), raw: f[item.field], ok: true, ficha: f }, { text: plain(testu(other, item.field)), raw: other[item.field], ok: false, ficha: other }]);
      return shuffle([{ text: f.nombre, ok: true, ficha: f }, { text: other.nombre, ok: false, ficha: other }]);
    }
    if (item.opts) return item.opts.map((t, k) => ({ text: t, raw: t, ok: k === item.ok }));
    if (item.type === "qa") {
      // Si la buena conserva un paréntesis con dato, las falsas también lo conservan
      let right = optText(item.a);
      const sepR = lastCut;
      const keep = right.includes("(");
      let wrongs = item.wrong.map(w => optText(w, keep));
      // Si a la buena se le cortó la explicación, a las falsas se les corta por el mismo sitio (si no, la buena es la corta)
      if (sepR) {
        const cut = wrongs.map(w => cutAt(w, sepR));
        if (cut.every(w => w.length >= 3) && new Set([right, ...cut]).size === cut.length + 1) wrongs = cut;
      }
      // Que la buena no se delate por ser la más larga: si lo es de largo, se queda con lo de antes de «:» (la explicación sale al corregir)
      const mx = Math.max(...wrongs.map(w => w.length));
      const cutAll = right.length > 1.4 * mx && headOf(right) ? [headOf(right), ...wrongs.map(w => headOf(w) || w)] : null;
      if (cutAll && new Set(cutAll).size === cutAll.length) { right = cutAll[0]; wrongs = cutAll.slice(1); }
      // Si a la buena ya se le quitó la explicación (tras «:»), las falsas tampoco la llevan (si no, se nota por la forma)
      else if (!/: /.test(right) && /: /.test(plain(item.a).replace(/\([^()]*\)/g, ""))) {
        const cut = wrongs.map(w => headOf(w, 3, [": "]));
        if (cut.every(Boolean) && new Set([right, ...cut]).size === cut.length + 1) wrongs = cut;
      }
      // (25/11) Si al acortar dos opciones quedan iguales (la diferencia estaba en un paréntesis o tras «:»), van enteras
      if (new Set([right, ...wrongs].map(norm)).size < wrongs.length + 1) {
        const full = t => plain(t).replace(/\s+([.,;:])/g, "$1").replace(/[.\s]+$/, "").trim();
        right = full(item.a); wrongs = item.wrong.map(full);
      }
      return shuffle([{ text: right, raw: item.a, ok: true }, ...wrongs.map((w, k) => ({ text: w, raw: item.wrong[k], ok: false }))]);
    }
    if (item.type === "field") {
      const field = item.field;
      // Cada opción tapa el nombre de su propia enfermedad (si no, «…recuerda a la psoriasis» se delata sola),
      // quita las frases de después que hablan del nombre («El nombre viene de "La peau de chagrin"») y el «Fibromas… =» del principio
      const limpia = o => ({ ...o, text: tapaNombre(sinSujeto(sinFraseNombre(o.text, o.ficha)), o.ficha) });
      const buena = limpia({ text: plain(testu(f, field)), raw: f[field], ok: true, ficha: f });
      const nb = ` ${norm(buena.text)} `, seen = new Set([plain(f[field]), norm(buena.text)]);
      const rivals = [];
      // (28/11/2026, Ander) Fuera la falsa que se delata porque nombra su propia enfermedad o su agente: «Extracción de la pulga»
      // (tungiasis) en el tratamiento de las garrapatas. Solo cuenta si esa palabra no sale en la ficha preguntada ni en su bloque;
      // en «¿Qué agente?» el agente de la falsa es la propia opción, así que ahí solo cuenta el nombre.
      const propias = new Set(raices([f.nombre, fam.nombre, ...FIELDS.map(k => f[k])]));
      const delata = (text, o) => {
        const prohibidas = new Set(raices([o?.nombre, field === "agente" ? "" : o?.agente]).filter(r => !propias.has(r)));
        return raices([text]).some(r => prohibidas.has(r));
      };
      // Fuera la falsa que contiene a la buena o cabe en ella («Gram.» / «Gram y cultivo»): las dos serían verdad
      const add = (o, value) => {
        if (!value || seen.has(plain(value))) return;
        // Un apartado («Diagnostikoa», «…: ezaugarriak») no compite con su «Zer da?»: no tiene nada que ver con una enfermedad
        if (o.sinTest || sinCampo(o, field) || (o.sinZerDa && field === "que")) return;
        seen.add(plain(value));
        const op = limpia({ text: plain(testu(o, field)), raw: value, ok: false, ficha: o }), n = ` ${norm(op.text)} `;
        if (delata(op.text, o)) return;
        if (n.trim() && !seen.has(n.trim()) && !n.includes(nb) && !nb.includes(n)) { seen.add(n.trim()); rivals.push(op); }
      };
      // Primero las fichas del bloque que se parecen a esta (una placa frente a otra placa, no frente a «ET: complicaciones»)
      // «General» = la enfermedad entera (su nombre va en el del bloque), sus criterios o un «ET: …»
      const general = o => /^[^:]{1,14}:\s/.test(o.nombre) || /^(criterios?|irizpide)/.test(norm(o.nombre)) || norm(fam.nombre).includes(norm(o.nombre.replace(/\s*\(.*?\)/g, "")));
      const parecida = o => general(o) === general(f) && fichaKind(o) === fichaKind(f);
      const delBloque = shuffle(fam.fichas.filter(o => o !== f && !sameGroup(fam, field, f, o)));
      for (const o of [...delBloque.filter(parecida), ...delBloque.filter(o => !parecida(o))]) add(o, o[field]);
      if (rivals.length < FALSAS) {
        for (const o of shuffle(tema.familias.filter(x => x !== fam).flatMap(x => x.fichas))) {
          if (rivals.length >= FALSAS) break;
          add(o, o[field]);
        }
      }
      // Antes se rellenaba con OTRO campo (salían opciones absurdas): ahora, el mismo campo de otros temas
      if (rivals.length < FALSAS) {
        for (const o of shuffle(otrosTemasDe(tema, field).flatMap(t => t.familias.flatMap(x => x.fichas)))) {
          if (rivals.length >= FALSAS) break;
          add(o, o[field]);
        }
      }
      // Sin al menos dos falsas que no se delaten, la pregunta no sale como test (se queda en la ficha y en «escribir»)
      if (rivals.length < 2) SIN_TEST.add(item.id); else SIN_TEST.delete(item.id);
      return shuffle([buena, ...rivals.slice(0, FALSAS)]);
    }
    if (item.type === "photo" && PARECIDAS) return photoOptions(item);
    // «¿Qué es?» por pista: si es una enfermedad con foto, las parecidas; si no, fichas del MISMO tipo
    // (misma clase de pista): nunca «Biológicos» o «Corticoide + calcipotriol» frente a una enfermedad
    if (item.type === "identify" && PARECIDAS && clueKey(f) === "aspecto" && (f.fotos || []).length && !NO_CLIN.has(f.id)) return photoOptions(item);
    const k = clueKey(f), kd = fichaKind(f), tipo = o => fichaKind(o) === kd && !noOpcion(o) && norm(o.nombre) !== norm(f.nombre), mismo = o => clueKey(o) === k && tipo(o) && !NO_CLIN.has(o.id);
    const otrasDelTema = tema.familias.filter(x => x !== fam).flatMap(x => x.fichas), otrosTemas = otrosTemasDe(tema).flatMap(t => t.familias.flatMap(x => x.fichas));
    let pool = [];
    // Primero las del bloque del mismo tipo (enfermedad, tratamiento, prueba, signo, anatomía); luego el resto del tema y otros temas
    for (const list of [fam.fichas.filter(tipo), otrasDelTema.filter(mismo), otrasDelTema.filter(tipo), otrosTemas.filter(mismo), otrosTemas.filter(tipo)]) {
      for (const o of shuffle(list)) if (o !== f && pool.length < FALSAS && !pool.some(p => p.nombre === o.nombre)) pool.push(o);
    }
    // De relleno, cualquier ficha del bloque y luego del tema o del área (nunca un apartado ni otra con el mismo nombre)
    for (const list of [fam.fichas, otrasDelTema, otrosTemas]) for (const o of shuffle(list)) if (pool.length < FALSAS && o !== f && !pool.includes(o) && !noOpcion(o) && norm(o.nombre) !== norm(f.nombre) && !pool.some(p => p.nombre === o.nombre)) pool.push(o);
    // Con menos de 2 falsas no es un test (A/B a cara o cruz): se pide escrita
    if (pool.length < 2) SIN_TEST.add(item.id); else SIN_TEST.delete(item.id);
    return shuffle([{ text: f.nombre, ok: true, ficha: f }, ...pool.map(o => ({ text: o.nombre, ok: false, ficha: o }))]);
  }

  function famPercent(tema, fam) {
    const items = itemsOfFamily(tema, fam);
    if (!items.length) return 0;
    return Math.round(items.reduce((s, it) => s + level(it.id), 0) / (items.length * 3) * 100);
  }

  // ---------- Vistas ----------
  function setView(next) {
    Voice.stop();
    Dicta.stop();
    SlideClock.leave();
    if (document.body.classList.contains("present")) {
      document.body.classList.remove("present");
      if (document.fullscreenElement) document.exitFullscreen?.();
    }
    state = { ...state, ...next };
    keyHandler = null;
    window.scrollTo({ top: 0 });
    render();
  }

  function render() {
    if (state.view !== "casa") {
      if (document.fullscreenElement === app && document.body.classList.contains("casa-on")) document.exitFullscreen().catch(() => {});
      document.body.classList.remove("casa-on");
      casaWalk++;
    }
    { const n = document.querySelector("[data-casa-n]"); if (n) n.textContent = casaMonedas(); }
    document.body.dataset.vista = state.view; // cloud.js: la versión nueva se aplica sola solo en la portada (nunca a mitad de un test)
    app.classList.remove("quiet");
    if (gateUser()) return;
    if (!CFG.standalone && !hasUser() && state.view !== "account") state.view = "account";
    if (state.view === "account") return renderAccount();
    if (state.view === "subjects") return renderSubjects();
    if (!temas.length) return renderLaster(); // asignatura nueva sin contenido todavía
    if (state.view === "progress") return renderProgress();
    if (state.view === "home") return NEW_HOME ? renderHomeNew() : renderHome();
    if (state.view === "fichas") return renderFichasAll();
    if (state.view === "tablas") return renderTablas();
    if (state.view === "todos") return renderTodos();
    if (state.view === "sim") return renderSim();
    if (state.view === "simpick") return renderSimPick();
    if (state.view === "simfin") return renderSimFin();
    if (state.view === "casa") return renderCasa();
    if (state.view === "simres") return renderSimRes();
    if (state.view === "simrev") return renderSimRev();
    if (state.view === "sinfin") return renderSinFin();
    if (state.view === "pasados") return renderPasados();
    if (state.view === "calor") return renderCalor();
    if (state.view === "recordar") return renderRecordar();
    if (state.view === "tablasB") return renderTablasBloque();
    if (state.view === "resumen") return renderResumen();
    if (state.view === "trainer") return renderTrainer();
    if (state.view === "farmacos") return renderFarmacos();
    if (state.view === "trat") return renderTrat();
    if (state.view === "dianas") return renderDianas();
    if (state.view === "nombres") return renderNombres();
    if (state.view === "trucos") return renderTrucos();
    if (state.view === "family") return renderFamily();
    if (state.view === "ficha") return renderFicha();
    if (state.view === "paciente") return renderPaciente();
    if (state.view === "question") return renderQuestion();
    if (state.view === "result") return renderResult();
    if (state.view === "slides") return renderSlides();
    if (state.view === "asistido") return renderAsistido();
    if (state.view === "datos") return renderDatos();
    if (state.view === "compare") return renderCompare();
    if (state.view === "confusions") return renderConfusions();
  }

  const legend = () => CFG.legend ? `<div class="legend static">${CFG.legend.map(([k, t]) => `<span><mark class="mk mk-${k}">${esc(t)}</mark></span>`).join("")}</div>` : `<div class="legend static">
    <span><mark class="mk mk-a">agente · huésped</mark></span>
    <span><mark class="mk mk-c">pista clínica</mark></span>
    <span><mark class="mk mk-d">diagnóstico</mark></span>
    <span><mark class="mk mk-t">tratamiento</mark></span>
    <span><mark class="mk mk-g">gravedad</mark></span>
    <span><mark class="mk mk-p">dato clave</mark></span>
  </div>`;

  // Barra de temas (con «Vista global» al principio)
  function temaBar(tema, global = false) {
    if (CFG.noTemaBar) return "";
    if (NEW_HOME) return temaPicker(tema, global);
    const tabs = Array.from({ length: TOTAL_TEMAS }, (_, i) => {
      const t = temas.find(x => x.numero === i + 1);
      const short = (CFG.short || { 1: "Anatomía", 2: "Lesiones", 3: "Bacterianas", 4: "Micobacterias", 5: "VIH", 6: "ITS", 7: "Víricas", 8: "Fúngicas", 9: "Parásitos", 10: "Psoriasis", 11: "Ampollosas", 12: "Granulomas", 13: "Anejos", 14: "Reactivas", 15: "Eccemas", 16: "Urticaria", 17: "Conectivo I", 18: "Conectivo II", 19: "Benignos I", 20: "Benignos II", 21: "Melanocíticos", 22: "Depósito", 23: "Paniculitis", 24: "Vasculitis", 25: "Premalignas", 26: "Malignos", 27: "Linfomas", 28: "Genoderm. I", 29: "Genoderm. II", 30: "Vasculares", 31: "Terapéutica", 32: "Fotoprot.", 33: "Técnicas", 34: "Cirugía", 35: "Mastocitosis", 36: "Endocrino", 37: "Dermatoscopia" })[i + 1] || "";
      const pct = t ? (() => { const its = itemsOfTema(t); return its.length ? Math.round(its.filter(it => level(it.id) >= 3).length / its.length * 100) : 0; })() : 0;
      return `<button class="tema-tab ${!global && t && t.id === tema.id ? "on" : ""}" type="button" ${t ? `data-tema="${t.id}"` : "disabled"} style="--p:${pct}%"><b>${ETIQUETAS[i + 1] || i + 1}</b><span>${short}</span></button>`;
    }).join("");
    return `<div class="tema-bar">
        <button class="tema-arrow" type="button" data-tema-step="-1" aria-label="Tema anterior" ${global || temas.indexOf(tema) === 0 ? "disabled" : ""}>‹</button>
        <nav class="tema-tabs" aria-label="Temas"><button class="tema-tab global ${global ? "on" : ""}" type="button" data-global><b>📊</b><span>Vista global</span></button>${tabs}</nav>
        <button class="tema-arrow" type="button" data-tema-step="1" aria-label="Tema siguiente" ${!global && temas.indexOf(tema) === temas.length - 1 ? "disabled" : ""}>›</button>
      </div>`;
  }
  function bindTemaBar(tema, global = false) {
    const nav = app.querySelector(".tema-tabs");
    const on = nav?.querySelector(".tema-tab.on");
    if (nav && on) nav.scrollLeft = on.offsetLeft - nav.offsetLeft - nav.clientWidth / 2 + on.clientWidth / 2;
    app.querySelectorAll("[data-tema-step]").forEach(b => b.onclick = () => {
      const t = global ? temas[0] : temas[temas.indexOf(tema) + Number(b.dataset.temaStep)];
      if (!t) return;
      try { localStorage.setItem(KEY("tema"), t.id); } catch { /* sin almacenamiento */ }
      setView({ view: "home", temaId: t.id });
    });
    app.querySelectorAll("[data-tema]").forEach(b => b.onclick = () => {
      try { localStorage.setItem(KEY("tema"), b.dataset.tema); } catch { /* sin almacenamiento */ }
      setView({ view: "home", temaId: b.dataset.tema });
    });
    app.querySelector("[data-global]")?.addEventListener("click", () => setView({ view: "progress" }));
    app.querySelector("[data-todos]")?.addEventListener("click", () => setView({ view: "todos" }));
  }

  function renderHome() {
    const tema = temaById(state.temaId);
    const all = itemsOfTema(tema);
    const mastered = all.filter(it => level(it.id) >= 3).length;
    const cards = tema.familias.map((fam, i) => {
      const pct = famPercent(tema, fam);
      const n = itemsOfFamily(tema, fam).length;
      const fr = progress.fread?.[fam.id] || 0;
      const status = (!progress.learned[fam.id] ? "Nueva · empieza leyendo" : pct >= 100 ? "Dominada ✓" : `${pct}% dominado`) + (fr ? ` · 📖 fichas ×${fr}` : "");
      return `<button class="fam enter" style="--fc:${COLORS[fam.color]};animation-delay:${i * 0.04}s" type="button" data-fam="${fam.id}">
        <span class="chip">${fam.fichas.length ? `${fam.fichas.length} fichas · ` : ""}${n} preguntas</span>
        <h3>${esc(fam.nombre)}</h3>
        <span class="sub">${esc(fam.agente)}</span>
        <span class="meta"><span>${status}</span></span>
        <span class="bar"><i style="--w:${pct}%"></i></span>
      </button>`;
    }).join("");
    app.innerHTML = `
      ${temaBar(tema)}
      <section class="hero enter">
        <span class="kicker">${esc(KICK)} · ${esc(SUBJECT)}</span>
        <h1>Tema ${tema.etiqueta}: ${esc(tema.titulo)}</h1>
        <p>Elige una familia. Primero lees las fichas; después la app te pregunta: primero en test y, cuando aciertas dos veces, escribiendo tú la respuesta.</p>
      </section>
      ${datosCard(tema)}
      ${leccionCard(tema)}
      ${slidesCard(tema)}
      ${navHola()}${todayPanel(tema, all, mastered)}
      ${tema.familias.length ? `<div class="fam-grid">${cards}</div>` : (EU ? `<div class="soon"><b>Gai honek diapositibak bakarrik ditu.</b> Irakurri gai osoa diapositibetan.</div>` : `<div class="soon"><b>Fichas y preguntas en preparación.</b> De momento puedes leer el tema completo en diapositivas.</div>`)}
      <p class="hint" style="margin-top:22px">${legend()}</p>`;
    bindTemaBar(tema);
    app.querySelectorAll("[data-fam]").forEach(b => b.onclick = () => setView({ view: "family", famId: b.dataset.fam }));
    app.querySelector("[data-mix]").onclick = () => startSession(tema, null, "all");
    app.querySelector("[data-slides]")?.addEventListener("click", () => openSlides(tema));
    app.querySelector("[data-leccion]")?.addEventListener("click", () => openLeccion(tema));
    app.querySelector("[data-slides-start]")?.addEventListener("click", () => openSlides(tema, 0));
    app.querySelector("[data-datos]")?.addEventListener("click", () => setView({ view: "datos", datosTema: tema.id, datosFrom: "home", datoAll: false, datoShow: false }));
    app.querySelector("[data-review]").onclick = () => startSession(tema, null, "review");
    app.querySelector("[data-progress]").onclick = () => setView({ view: "progress" });
    app.querySelector("[data-hero]").onclick = () => {
      if (temas.some(t => itemsOfTema(t).some(it => isDue(it.id)))) startSession(tema, null, "review", null, true);
      else startSession(tema, null);
    };
    app.querySelector("[data-photos]").onclick = () => startSession(tema, null, "photos");
    app.querySelector("[data-flash]").onclick = () => startSession(tema, null, "flash");
    app.querySelector("[data-cases]").onclick = () => openCasosHub([tema], () => openCases([tema], "home", tema, false));
    app.querySelector("[data-progress-2]").onclick = () => setView({ view: "progress" });
    app.querySelector("[data-weak]").onclick = () => startSession(tema, null, "weak");
    app.querySelector("[data-confusions]").onclick = () => setView({ view: "confusions" });
    app.querySelector("[data-exam]").onclick = () => startSession(tema, null, "exam");
    app.querySelector("[data-goal]").onchange = e => { progress.goal = Number(e.target.value); progress.settingsT = Date.now(); save(); updateDaily(false); render(); };
    app.querySelector("[data-exam-date]").onchange = e => { progress.examDate = e.target.value; progress.settingsT = Date.now(); save(); render(); };
  }


  // ---------- Pantalla de tema en pasos (leer → fichas → tablas → preguntas) ----------
  // Desde el 21/10 en todas las asignaturas, igual que en Dermatología.
  const NEW_HOME = true;

  // Todos los temas a la vista en dos filas: número, nombre corto y color según toque releer
  function temaPicker(tema, global = false) {
    const SHORT = SHORT_NAMES = CFG.short || { 1: "Anatomía", 2: "Lesiones", 3: "Bacterianas", 4: "Micobacterias", 5: "VIH", 6: "ITS", 7: "Víricas", 8: "Fúngicas", 9: "Parásitos", 10: "Psoriasis", 11: "Ampollosas", 12: "Granulomas", 13: "Anejos", 14: "Reactivas", 15: "Eccemas", 16: "Urticaria", 17: "Conectivo I", 18: "Conectivo II", 19: "Benignos I", 20: "Benignos II", 21: "Melanocíticos", 22: "Depósito", 23: "Paniculitis", 24: "Vasculitis", 25: "Premalignas", 26: "Malignos", 27: "Linfomas", 28: "Genoderm. I", 29: "Genoderm. II", 30: "Vasculares", 31: "Terapéutica", 32: "Fotoprot.", 33: "Técnicas", 34: "Cirugía", 35: "Mastocitosis", 36: "Endocrino", 37: "Dermatoscopia" };
    if (HIDX) Object.assign(SHORT, HSHORT);
    // Compacto (12/11): número y debajo una barrita con lo dominado (ámbar si toca releer); el tema abierto, con su nombre
    // o: número, nombre y título del hospital (índice de Basurto); desde .map llega el índice (un número): no cuenta
    const celda = (t, o) => {
      o = o && typeof o === "object" ? o : {};
      const x = window.ESTUDIO.diapos[t.id] ? readingOf(t) : null;
      const st = x ? x.status.cls : "none";
      const sub = !x ? "" : st === "late" || st === "today" ? (EU_T ? "berriz irakurtzeko" : "toca releer") : x.n ? `${EU_T ? "irakurrita" : "leído"} ×${x.n}` : st === "mid" ? (EU_T ? "erdizka" : "a medias") : "";
      const its = itemsOfTema(t), pct = its.length ? Math.round(its.filter(it => level(it.id) >= 3).length / its.length * 100) : 0;
      // (15/11/2026, Ander: «salen vacíos si ya los he leído») La barrita es la lectura: llena si el tema se ha leído entero
      // al menos una vez (ámbar si toca releer), a medias según la diapo a la que llegaste; lo dominado queda en el título
      const fill = !x ? 0 : x.lastRead ? 100 : st === "mid" && x.total ? Math.round(((readOf(t).last || 0) + 1) / x.total * 100) : 0;
      const on = !global && t.id === tema.id;
      const et = o.et || t.etiqueta, tit = o.tit || t.titulo;
      return `<button class="tp3-cell st-${st} ${on ? "on" : ""}" type="button" data-tema="${t.id}" style="--p:${Math.max(fill, fill ? 8 : 0)}%" title="${EU_T ? `${gaiaEU(et)}` : `Tema ${et}`}: ${esc(tit)} · ${pct}% ${EU_T ? "menderatuta" : "dominado"}${sub ? ` · ${sub}` : ""}"><b>${et}${on ? `<span>${esc(o.short || SHORT[t.numero] || t.titulo)}</span>` : ""}</b><i></i></button>`;
    };
    // Casilla del índice del hospital: abre el tema de la app que lo cubre; sin tema aún, apagada («Pronto»)
    const celdaH = ([et, id, short, tit]) => {
      const t = id && temas.find(x => x.id === id);
      if (t) return celda(t, { et, short, tit });
      return `<button class="tp3-cell st-none tp3-pronto" type="button" disabled title="${EU_T ? `${gaiaEU(et)}` : `Tema ${et}`}: ${esc(tit || short)} · ${EU_T ? "laster" : "pronto en la app"}"><b>${et}</b><i></i></button>`;
    };
    const grupoH = lista => { const nombre = HIDX?.nombrePracticas?.[EU_T ? "eu" : "es"] || (EU_T ? "Praktikak" : "Prácticas"); return lista.length ? `<div class="tp3-practicas" role="group" aria-label="${nombre}"><strong>${nombre}</strong>${lista.join("")}</div>` : ""; };
    const todos = `<button class="tp3-cell tp2-all ${["todos", "sinfin", "recordar", "pasados"].includes(state.view) ? "on" : ""}" type="button" data-todos title="${EU_T ? "Gai guztiak nahastuta" : "Todos los temas mezclados"}"><b>${ico("sigma")}<span>${EU_T ? "Gai guztiak" : "Todos los temas"}</span></b></button>`;
    // (22/11/2026, Ander) Parcial: los temas que entran van dentro de un recuadro con la fecha y los días que faltan.
    // CFG.parcial = { fecha: "AAAA-MM-DD", sub, fuera: [numeros que NO entran] }; los temas nuevos entran por defecto.
    const pz = CFG.parcial;
    if (pz) {
      const fuera = new Set(HIDX ? [] : pz.fuera || []);
      // Hospital con índice propio: dentro del recuadro van sus casillas (su numeración, las apagadas y sus prácticas)
      const dentro = HIDX ? HIDX.temas.map(celdaH).join("") + grupoH((HIDX.practicas || []).map(celdaH)) : temas.filter(t => !fuera.has(t.numero)).map(celda).join(""), resto = HIDX ? "" : temas.filter(t => fuera.has(t.numero)).map(celda).join("");
      const d = new Date(pz.fecha + "T00:00:00"), falta = Math.ceil((d - new Date().setHours(0, 0, 0, 0)) / DAY);
      const MES = EU_T ? "urtarrilak otsailak martxoak apirilak maiatzak ekainak uztailak abuztuak irailak urriak azaroak abenduak".split(" ") : "enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre".split(" ");
      const cuando = EU_T ? `${MES[d.getMonth()]} ${d.getDate()}` : `${d.getDate()} de ${MES[d.getMonth()]}`;
      const quedan = faltaExamen(pz.fecha, EU_T)?.txt || (EU_T ? "eginda" : "hecho");
      const head = `<span class="tp3-pz-h">${ico("exam")}<b>${EU_T ? "Partziala" : "Parcial"}</b><span>${esc(pz.sub || "")}${pz.sub ? " · " : ""}${cuando}</span><em>${quedan}</em></span>`;
      return `<nav class="tema-bar tp3" aria-label="Temas">${todos}<div class="tp3-pz" title="${EU_T ? "Partzialean sartzen diren gaiak" : "Temas que entran en el parcial"}">${head}${dentro}</div>${resto}</nav>`;
    }
    // (27/11/2026) Las asignaturas sin parcial llevan la fecha del examen y lo que falta al lado de «Todos los temas»
    const ex = proxExamen(PAG, EU_T);
    const exChip = ex ? `<span class="tp3-pz-h tp3-ex${ex.f.urge ? " urge" : ""}" title="${EU_T ? "Azterketara arte" : "Hasta el examen"}">${ico("exam")}<b>${esc(nomExamen(ex, EU_T))}</b><span>${ex.f.cuando}</span><em>${ex.f.txt}</em></span>` : "";
    if (HIDX) return `<nav class="tema-bar tp3" aria-label="Temas">${todos}${exChip}${HIDX.temas.map(celdaH).join("")}${grupoH((HIDX.practicas || []).map(celdaH))}</nav>`;
    const esPractica = t => /^PA\d+$/i.test(t.etiqueta);
    const practicas = temas.filter(esPractica);
    if (practicas.length) {
      const orden = (a, b) => String(a.etiqueta).localeCompare(String(b.etiqueta), "es", { numeric: true });
      const teoria = temas.filter(t => !esPractica(t)).sort(orden);
      const etiqueta = EU_T ? "Praktikak" : "Prácticas";
      return `<nav class="tema-bar tp3" aria-label="Temas">${todos}${exChip}${teoria.map(celda).join("")}<div class="tp3-practicas" role="group" aria-label="${etiqueta}"><strong>${etiqueta}</strong>${practicas.sort(orden).map(celda).join("")}</div></nav>`;
    }
    return `<nav class="tema-bar tp3" aria-label="Temas">${todos}${exChip}${temas.map(celda).join("")}</nav>`;
  }

  // Datos de ejes (tablas, tratamientos, datos estrella, quién y dónde) de los temas que ya los tienen
  const ejesOf = tema => window.ESTUDIO.ejes?.[tema.id] || null;

  function practiceLabel(tema, all) {
    const today0 = new Date().setHours(0, 0, 0, 0);
    const rd = progress.rounds?.[tema.id] || { r: 1, done: all.filter(it => (progress.items[it.id]?.t || 0) >= today0).map(it => it.id) };
    const done = all.filter(it => rd.done.includes(it.id)).length;
    if (EU_T) return done && done < all.length ? `${rd.r > 1 ? `${rd.r}. txanda` : "Txanda"}: ${done} / ${all.length} eginda` : `${all.length} galdera · asmatzen baduzu, tranpa edo azterketako galdera bat dator, huts egin arte`;
    return done && done < all.length ? `Sigue la ronda${rd.r > 1 ? ` ${rd.r}` : ""}: faltan ${all.length - done} de ${all.length}` : `${all.length} preguntas · si aciertas, te cae una trampa o de examen hasta que falles`;
  }

  // Iconos de línea (portada del tema y cabecera), mismo trazo para todos
  const ICO = {
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    repeat: '<path d="M17 2.5l3 3-3 3"/><path d="M4 11.5v-1a5 5 0 0 1 5-5h11"/><path d="M7 21.5l-3-3 3-3"/><path d="M20 12.5v1a5 5 0 0 1-5 5H4"/>',
    cal: '<rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M16 2.5v4M8 2.5v4M3 10h18"/>',
    book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
    cards: '<rect x="3" y="7" width="13" height="14" rx="2.5"/><path d="M7 3.5h11.5A2.5 2.5 0 0 1 21 6v11.5"/><path d="M6.5 12h6M6.5 16h4"/>',
    table: '<rect x="3" y="3" width="18" height="18" rx="2.5"/><path d="M3 9h18M12 3v18"/>',
    ask: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    target: '<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4.1 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    exam: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3.2"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
    steth: '<path d="M5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 12 0V4a2 2 0 0 0-2-2h-1"/><path d="M8 15v1a6 6 0 0 0 12 0v-4"/><circle cx="20" cy="10" r="2"/>',
    trap: '<path d="m21.7 18-8-14a2 2 0 0 0-3.4 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3"/><path d="M12 9v4M12 17h.01"/>',
    chart: '<path d="M3 3v18h18"/><path d="M8 17v-4M13 17V7M18 17v-7"/>',
    cube: '<path d="M21 8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
    pin: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
    sigma: '<path d="M18 7V4H6l6 8-6 8h12v-3"/>',
    play: '<circle cx="12" cy="12" r="9.5"/><path d="m10 8.5 5.5 3.5-5.5 3.5z" fill="currentColor"/>'
  };
  const ico = k => `<svg class="svgi" viewBox="0 0 24 24" aria-hidden="true">${ICO[k] || ""}</svg>`;
  // (13/11/2026) Icono del mapa mental (nodo central y cuatro ramas), en vez del emoji 🗺️
  const MAPA_ICO = `<svg viewBox="0 0 48 48" width="42" height="42" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M24 24 11 12M24 24 37 12M24 24 11 36M24 24 37 36" opacity=".85"/><rect x="15" y="18" width="18" height="12" rx="6" fill="#fff" stroke="none"/><circle cx="9" cy="10" r="5" fill="#ffd36e" stroke="none"/><circle cx="39" cy="10" r="5" fill="#7ee0b8" stroke="none"/><circle cx="9" cy="38" r="5" fill="#ff9fb0" stroke="none"/><circle cx="39" cy="38" r="5" fill="#9fd8ff" stroke="none"/></svg>`;
  const icoOr = x => ICO[x] ? ico(x) : x; // emoji de siempre o nombre de icono

  // Bloque de color liso, todos del mismo tamaño (preguntas y entrenadores de la pantalla del tema)
  // stat: línea de progreso abajo ({ txt, p }); big: la tarjeta principal (Práctica)
  const stile = (attr, icon, name, sub, color, stat = null, big = false) => `<button class="stile ${big ? "stile-big" : ""}" type="button" ${attr} style="--sc:${color}"><span class="stile-ico" aria-hidden="true">${icoOr(icon)}</span><b>${name}</b><span class="stile-sub">${sub}</span>${stat ? `<span class="stile-stat">${stat.txt}${stat.p != null ? `<i style="--p:${stat.p}%"></i>` : ""}</span>` : ""}${big ? `<span class="stile-go">${EU_T ? "Hasi" : "Empezar"} →</span>` : ""}</button>`;
  // (16/11) La tarjeta de casos lleva al búho cuando hay casos que caen (Ander: «mételos aquí», en vez de tarjetas sueltas)
  const conBuho = html => html.replace('class="stile ', 'class="stile stile-casos ').replace(/<\/button>$/, `<img class="stile-buho" src="${buhoSrc("cartel")}" alt="" draggable="false"></button>`);

  // ---------- Repaso de lo leído hoy (23/11/2026, Ander) ----------
  // Test solo de los temas que has terminado de leer hoy: a las 12 son 3, a las 4 ya son 7… El botón crece solo durante el día.
  // Los que has abierto hoy sin terminar salen aparte, sin marcar; se pueden añadir (o quitar uno leído) tocando su chip.
  // (23/11/2026, Ander) …y lo mismo con lo leído ayer: selector «Hoy | Ayer». Sin elegir, sale hoy; si hoy aún no hay nada y ayer sí, ayer.
  const hoyCambios = { dia: "", quitar: new Set(), poner: new Set() };
  let hoyDiaElegido = null, hoyDiaSes = 0;   // 0 = hoy, 1 = ayer
  const leidoKey = d => d ? addDays(todayKey(), -d) : todayKey();
  function leidosDe(d) {
    const a = progress.act?.[leidoKey(d)] || {}, dk = new Set(a.dk || []), tm = new Set(a.tm || []);
    return { enteros: temas.filter(t => dk.has(t.id) && itemsOfTema(t).length), medias: temas.filter(t => !dk.has(t.id) && tm.has(t.id) && itemsOfTema(t).length) };
  }
  // (23/11/2026, Ander) Solo salen los días en los que has leído alguna diapositiva; si ninguno, no sale el recuadro
  const hayLeido = x => { const { enteros, medias } = leidosDe(x); return enteros.length + medias.length > 0; };
  const hoyDia = () => { const d = hoyDiaElegido ?? (hayLeido(0) || !hayLeido(1) ? 0 : 1); return hayLeido(d) ? d : 1 - d; };
  function leidosHoy(d = hoyDia()) {
    const key = leidoKey(d);
    if (hoyCambios.dia !== key) Object.assign(hoyCambios, { dia: key, quitar: new Set(), poner: new Set() });
    const { enteros, medias } = leidosDe(d);
    const sel = enteros.filter(t => !hoyCambios.quitar.has(t.id)).concat(medias.filter(t => hoyCambios.poner.has(t.id)));
    return { enteros, medias, sel, d };
  }
  const hoyN = sel => Math.min(40, 10 * sel.length, sel.flatMap(itemsOfTema).filter(it => !it.kasu).length);
  function hoyCard(where = "todos") {
    const dias = [0, 1].filter(hayLeido);
    if (where !== "fin" && !dias.length) return "";
    const { enteros, medias, sel, d } = leidosHoy(where === "fin" ? 0 : hoyDia());
    const T = EU ? { k: "Gaurko errepasoa", h: d ? "Atzo irakurritakoaren testa" : "Gaur irakurritakoaren testa", p: d ? "Atzo osorik irakurri zenituen gaiak bakarrik." : "Bakarrik gaur osorik irakurri dituzun gaiak. Berez hazten da: bukatzen duzun gai bakoitza hemen sartzen da.", none: d ? "Atzo ez zenuen gairik osorik irakurri." : "Gaur ez duzu oraindik gairik osorik irakurri. Bat bukatzean, hemen agertuko da.", mid: "erdizka", go: n => `Testa hasi · ${n} galdera`, pick: "Aukeratu gutxienez gai bat.", hoy: "Gaur", ayer: "Atzo" }
              : { k: "Repaso de lo leído", h: d ? "Test de lo que leíste ayer" : "Test de lo que has leído hoy", p: d ? "Solo los temas que terminaste de leer ayer." : "Solo los temas que has terminado de leer hoy. Crece solo: cada tema que acabas entra aquí.", none: d ? "Ayer no terminaste de leer ningún tema." : "Hoy aún no has terminado de leer ningún tema. En cuanto acabes uno, saldrá aquí.", mid: "a medias", go: n => `Empezar test · ${n} preguntas`, pick: "Elige al menos un tema.", hoy: "Hoy", ayer: "Ayer" };
    if (where === "fin") return sel.length ? `<button class="rs-btn sl-fin-tb sl-fin-hoy" type="button" data-hoy><span class="rs-ico" aria-hidden="true">📅</span><span class="rs-btxt"><b>${T.h}</b><span>${sel.length} ${EU ? "gai" : sel.length === 1 ? "tema" : "temas"} · ${hoyN(sel)} ${EU ? "galdera" : "preguntas"}</span></span><i aria-hidden="true">→</i></button>` : "";
    const chip = (t, on, mid) => `<button type="button" class="ts-chip ${on ? "on" : ""}" data-hoy-t="${t.id}" aria-pressed="${on}" title="${esc(t.titulo)}"><b>${esc(t.etiqueta)}</b><span>${esc(SHORT_NAMES[t.numero] || t.titulo)}${mid ? ` · ${T.mid}` : ""}</span><svg class="ts-tick" viewBox="0 0 24 24" aria-hidden="true">${on ? '<path d="M5 12.5l4.5 4.5L19 7.5"/>' : '<path d="M12 6v12M6 12h12"/>'}</svg></button>`;
    const chips = enteros.map(t => chip(t, !hoyCambios.quitar.has(t.id), false)).concat(medias.map(t => chip(t, hoyCambios.poner.has(t.id), true))).join("");
    const nDe = x => leidosDe(x).enteros.length;
    const seg = dias.length < 2 ? "" : `<span class="ts-seg" role="group" aria-label="${T.k}">${[0, 1].map(x => `<button type="button" data-hoy-dia="${x}" aria-pressed="${d === x}" ${d === x ? 'class="on"' : ""}>${x ? T.ayer : T.hoy}${nDe(x) ? ` · ${nDe(x)}` : ""}</button>`).join("")}</span>`;
    return `<section class="ts-sel hoy-sel enter" aria-label="${T.k}">
        <div class="ts-head">
          <span class="ts-ico" aria-hidden="true">📅</span>
          <div class="ts-tit"><h3>${T.h}</h3><p>${enteros.length || medias.length ? T.p : T.none}</p></div>
          <div class="ts-side">${seg}${sel.length ? `<button type="button" class="btn primary hoy-go" data-hoy>${T.go(hoyN(sel))} →</button>` : ""}</div>
        </div>
        ${chips ? `<div class="ts-chips">${chips}</div>` : ""}
        ${chips && !sel.length ? `<p class="ts-hint">${T.pick}</p>` : ""}
      </section>`;
  }
  function bindLeidoHoy(from) {
    app.querySelectorAll("[data-hoy-t]").forEach(b => b.onclick = () => {
      const id = b.dataset.hoyT, { enteros } = leidosHoy(), lista = enteros.some(t => t.id === id) ? hoyCambios.quitar : hoyCambios.poner;
      if (lista.has(id)) lista.delete(id); else lista.add(id);
      render();
    });
    app.querySelectorAll("[data-hoy-dia]").forEach(b => b.onclick = () => { hoyDiaElegido = Number(b.dataset.hoyDia); render(); });
    app.querySelectorAll("[data-hoy]").forEach(b => b.onclick = () => startHoy(from));
  }
  function startHoy(from = "todos") {
    hoyDiaSes = from === "fin" ? 0 : hoyDia();
    const { sel } = leidosHoy(hoyDiaSes);
    if (!sel.length) return;
    startSession(sel[0], null, "hoy", null, true, "mcq");
    if (state.view === "question") Object.assign(state.session, { from: "todos", hoyTemas: sel.map(t => t.id), hoyDia: hoyDiaSes, again: () => startHoy(from) });
  }

  // Todos los temas: las mismas formas de preguntar que en cada tema, pero mezclando toda la asignatura
  function renderTodos() {
    const T = temaById(state.temaId);
    const marcados = temasMarcados(), sel = temasSel(), selIds = new Set(sel.map(t => t.id));
    const everything = sel.flatMap(itemsOfTema);
    const photoCount = everything.filter(isPhotoItem).length;
    const caseCount = casesN(sel), caDueN = sel.flatMap(casosOf).filter(caDue).length, nVozT = (window.CasosVoz?.lista(CD_ASIG) || []).filter(C => selIds.has(C.tema)).length;
    const trampaCount = everything.filter(it => it.trampa).length, hardN = dificilCount(everything, T, true);
    const lastExam = progress.exams.filter(e => !e.tema && !e.pasado && !e.sim).slice(-1)[0], lastSim = progress.exams.filter(e => e.sim).slice(-1)[0];
    // (20/11/2026, Ander) el MIR va en su propia tarjeta; «Beste urteetako azterketak» son los exámenes de Galdakao
    const pasLocal = (window.ESTUDIO.pasados || []).filter(x => x.id !== "mir"), mirX = (window.ESTUDIO.pasados || []).find(x => x.id === "mir");
    const nPasados = pasLocal.reduce((n, x) => n + x.preguntas.length, 0), nMir = mirX ? mirX.preguntas.length : 0, lastMir = progress.exams.filter(e => e.pasado === "mir").slice(-1)[0];
    const nGenially = (window.ESTUDIO.genially || []).reduce((n, banco) => n + banco.preguntas.length, 0);
    const nDatos = datosAll().length, nSaved = savedList().length;
    app.innerHTML = `
      ${temaBar(T, true)}
      <section class="hero enter">
        <span class="kicker">${esc(KICK)} · ${esc(SUBJECT)}</span>
        <h1>${EU ? "Gai guztiak" : "Todos los temas"}</h1>
        <p>${EU ? `${sel.length} gaietako galderak nahastuta, benetako azterketan bezala.` : `Preguntas de ${sel.length === temas.length ? "los" : ""} ${sel.length} temas mezcladas, como en el examen de verdad.`}</p>
      </section>
      ${hoyCard()}
      <section class="ts-sel enter" aria-label="${EU ? "Sartzen diren gaiak" : "Temas que entran"}">
        <div class="ts-head">
          <span class="ts-ico" aria-hidden="true">${ico("sigma")}</span>
          <div class="ts-tit"><h3>${EU ? "Zein gai sartzen dira?" : "¿Qué temas entran?"}</h3><p>${EU ? "Sakatu gai bat kentzeko edo berriz jartzeko." : "Toca un tema para quitarlo o volver a ponerlo."}</p></div>
          <div class="ts-side">
            <span class="ts-n"><b>${marcados.length}</b>/${temas.length}</span>
            <span class="ts-seg" role="group"><button type="button" data-ts-all ${marcados.length === temas.length ? "disabled" : ""}>${EU ? "Denak" : "Todos"}</button><button type="button" data-ts-none ${!marcados.length ? "disabled" : ""}>${EU ? "Bat ere ez" : "Ninguno"}</button></span>
          </div>
        </div>
        <span class="ts-meter" aria-hidden="true"><i style="--w:${Math.round(marcados.length / temas.length * 100)}%"></i></span>
        <div class="ts-chips">${temas.map(t => { const on = !temasFuera.has(t.id); return `<button type="button" class="ts-chip ${on ? "on" : ""}" data-ts="${t.id}" aria-pressed="${on}" title="${esc(t.titulo)}"><b>${esc(t.etiqueta)}</b><span>${esc(SHORT_NAMES[t.numero] || t.titulo)}</span><svg class="ts-tick" viewBox="0 0 24 24" aria-hidden="true">${on ? '<path d="M5 12.5l4.5 4.5L19 7.5"/>' : '<path d="M12 6v12M6 12h12"/>'}</svg></button>`; }).join("")}</div>
        ${!marcados.length ? `<p class="ts-hint">${EU ? "Aukeratu gutxienez gai bat ariketak ikusteko." : "Elige al menos un tema para ver los ejercicios."}</p>` : ""}
      </section>
      ${!marcados.length ? "" : `<section class="step-card tone-amber enter">
        <span class="step-ico" aria-hidden="true">🔀</span>
        <div class="step-info"><span class="kicker">${EU ? "Dena nahastuta" : "Todo mezclado"}</span><h3>${EU ? `Entrenatu ${esc(SUBJECT)} osoarekin` : `Entrénate con toda ${esc(SUBJECT)}`}</h3>
          <div class="reco-ander">
            <span class="reco-tag">⭐ ${EU ? "Anderrek gomendatua" : "Recomendado por Ander"}</span>
            <div class="solid-tiles reco-tiles">
            ${stile("data-t-mix", "🎯", EU ? "Askotariko praktika" : "Práctica variada", EU ? `${everything.length} galdera geldialdirik gabe, formatu askotan: testa, idatzi, egia ala gezurra, lotu, hutsuneak eta taulak` : `${everything.length} preguntas sin parar en todos los formatos: test, escribir, verdadero o falso, une, huecos y tablas`, "#e07a1f")}
            ${stile("data-t-tests", "📝", EU ? "Test amaigabeak" : "Tests sin fin", CFG.homeTxt?.testsAll ? CFG.homeTxt.testsAll : EU ? "Test galderak bakarrik, geldialdirik gabe: kasu klinikoak eta beste urteetako azterketakoak ere bai" : `Solo preguntas tipo test, sin parar: también ${KASU_N.toLowerCase()} y preguntas de exámenes de otros años`, "#3558d6")}
            ${caseCount || nVozT ? (x => x.replace('class="stile ', 'class="stile reco-casos '))((nVozT ? conBuho : x => x)(stile("data-t-cases", "🩺", EU ? "Kasu klinikoak" : "Casos clínicos", EU ? `${nVozT ? `${nVozT} kasu, ahotsarekin edo gabe${caseCount ? ", eta " : ""}` : ""}${caseCount ? `${caseCount} kasu gai guztietatik, datu gakoak margotuta` : ""}${caDueN ? ` · ${caDueN} errepasatzeko` : ""}` : `${nVozT ? `${nVozT} casos que caen, con voz o sin voz${caseCount ? ", y " : ""}` : ""}${caseCount ? `${caseCount} casos de todos los temas con los datos clave pintados` : ""}${caDueN ? ` · ${caDueN} para repasar` : ""}`, "#7a5fd3"))) : ""}
            </div>
          </div>
          <div class="solid-tiles">
            ${hardN ? stile("data-t-dificil", "🔥", EU ? "Modu zaila" : "Modo difícil", hayChungos() ? (CFG.dificilSub ? `${CFG.dificilSub} · 30 por ronda` : EU ? "Ahaztu ohi diren datu zailak eta benetako azterketa-galderak, gai guztietatik · 5 aukera · 30 txandako" : "Datos chungos que se olvidan y preguntas de examen reales de todos los temas · 5 opciones · 30 por ronda")
              : EU ? `Tranpak, kasuak eta azterketakoak gai guztietatik${nPasados + nMir ? " (beste urteetakoak ere)" : ""} · 30 txandako` : `Solo trampas, casos y de examen de todos los temas (también de otros años) · 30 por ronda`, "#c2410c") : ""}
            ${hayDesa() ? stile("data-t-desa", "✍️", DESA_T.t, EU ? `${desaItems(temasSel()).length} galdera labur gai guztietatik: idatziz edo hitz eginez 🎤 erantzun, eta gako-ideiak markatzen dira · 10 txanda bakoitzeko` : `${desaItems(temasSel()).length} preguntas cortas de todos los temas: respondes escribiendo o hablando 🎤 y se marcan las ideas clave · 10 por ronda`, "#0f766e") : ""}
            ${stile("data-t-sim", "🏁", SIM_T.tile, SIM_T.tileSub(lastSim ? String(lastSim.nota).replace(".", ",") : null), "#f26b1d")}
            ${photoCount ? stile("data-t-photos", "📷", EU ? "Argazki-testa" : "Test de fotos", EU ? `${photoCount} argazki gai guztietatik · aukeratu zer den` : `${photoCount} fotos de todos los temas · elige qué es`, "#d9485f") : ""}
            ${trampaCount ? stile("data-t-trampas", "🪤", EU ? "Tranpa-galderak" : "Preguntas trampa", EU ? `${trampaCount} harrapatzeko gai guztietatik: 20 txandako` : `${trampaCount} a pillar de todos los temas: 20 por ronda`, "#b23a48") : ""}
            ${nGenially ? stile("data-t-genially", "🧩", "Preguntas de Genially", `${nGenially} ejercicios de APB`, "#7a5fd3") : ""}
            ${nPasados ? stile("data-t-pasados", "📜", EU ? "Beste urteetako azterketak" : "Exámenes de otros años", (n => EU ? `${n > 1 ? `${n} bilduma · ` : ""}${nPasados} galdera azalpenarekin` : `${n > 1 ? `${n} exámenes reales · ` : ""}${nPasados} preguntas con su explicación`)(pasLocal.length), "#6b4f2a") : ""}
            ${calorDatos() ? stile("data-t-calor", "🔥", EU ? "Zer erortzen da gehien?" : "¿Qué cae más?", (d => EU ? `Bero-mapa: ${d.ex.length} azterketa, galderaz galdera gaika` : `Mapa de calor: ${d.ex.length} exámenes, pregunta a pregunta por tema`)(calorDatos()), "#d9480f") : ""}
            ${nMir ? stile("data-t-mir", "🩺", "MIR", EU ? `${nMir} galdera zure apunteekin erantzun daitezkeenak · ${mirX.azar || 40} ausaz aldiro${lastMir ? ` · azken nota: ${String(lastMir.nota).replace(".", ",")}` : ""}` : `${nMir} preguntas que se responden con tus apuntes · ${mirX.azar || 40} al azar cada vez${lastMir ? ` · tu última nota: ${String(lastMir.nota).replace(".", ",")}` : ""}`, "#1f5fa8") : ""}
            ${stile("data-t-datos", "⭐", EU ? "Gogoratzeko" : "Para recordar", EU ? (nSaved + nDatos ? `${nSaved} galdera (gordeak eta huts eginak) · ${nDatos} datu azpimarratuta` : "Gordetzen edo huts egiten duzuna, eta diapositibetan azpimarratzen duzuna") : nSaved + nDatos ? `${nSaved} ${nSaved === 1 ? "pregunta" : "preguntas"} (guardadas y falladas) · ${nDatos} ${nDatos === 1 ? "dato subrayado" : "datos subrayados"}` : "Lo que guardes o falles, y lo que subrayes en las diapositivas", "#22966c")}
          </div>
        </div>
      </section>`}
      ${window.ESTUDIO_FARMACOS || SUBJECT === "Dermatología" || trucosList().length || trucoIndex().size ? `<section class="step-card tone-mint enter">
        <span class="step-ico" aria-hidden="true">👀</span>
        <div class="step-info"><span class="kicker">${EU ? "Begirada batean" : "De un vistazo"}</span><h3>${EU ? "Gai guztiak elkarren ondoan" : "Toda la asignatura junta, sin ir diapo por diapo"}</h3>
          <div class="solid-tiles">
            ${window.ESTUDIO_FARMACOS || SUBJECT === "Dermatología" ? stile("data-t-trat", "💊", EU ? "Tratamenduak" : "Tratamientos", EU ? "Farmako bakoitza: non erabiltzen den eta non EZ" : "Cada fármaco: dónde se usa y dónde NO", "#168078") : ""}
            ${farmNombres().length ? stile("data-t-nombres", "🧩", EU ? "Farmakoen izenak" : "Nombres de fármacos", EU ? `${farmNombres().length} farmako: gaixotasunetik izenera` : `${farmNombres().length} fármacos: de la enfermedad al nombre, por sílabas`, "#c2610f") : ""}
            ${trucoIndex().size ? stile("data-t-dianas", "🧬", EU ? "Biologikoak eta itua" : "Biológicos y dianas", EU ? `${trucoIndex().size} farmako: zeren aurka, trukoa eta non` : `${trucoIndex().size} fármacos: a qué atacan, truco del nombre y dónde se usan`, "#6a45c9") : ""}
            ${trucosList().length ? stile("data-t-trucos", "🎯", EU ? "Azterketako trukoak" : "Trucos de examen", `${trucosList().length} ${EU ? "konparaketa: nahasten dena, elkarren ondoan" : "comparativas: lo que se confunde, lado a lado"}`, "#8f4fd6") : ""}
          </div>
        </div>
      </section>` : ""}`;
    bindTemaBar(T, true);
    bindCasosVoz();
    bindLeidoHoy("todos");
    app.querySelector("[data-t-trat]")?.addEventListener("click", () => setView({ view: "trat", tratQ: "", tratF: "" }));
    app.querySelector("[data-t-dianas]")?.addEventListener("click", () => setView({ view: "dianas", dianaQ: "" }));
    app.querySelector("[data-t-nombres]")?.addEventListener("click", () => startNombres(null));
    app.querySelector("[data-t-trucos]")?.addEventListener("click", () => setView({ view: "trucos", tkQ: "", tkT: "" }));
    const go = (sel, mode) => app.querySelector(sel)?.addEventListener("click", () => {
      startSession(T, null, mode, null, true);
      if (state.view === "question") state.session.from = "todos";
    });
    app.querySelector("[data-t-mix]")?.addEventListener("click", () => setView({ view: "sinfin", sfTest: false }));
    app.querySelector("[data-t-tests]")?.addEventListener("click", () => setView({ view: "sinfin", sfTest: true }));
    const reTodos = () => { guardaFuera(); const y = window.scrollY; renderTodos(); app.querySelectorAll(".enter").forEach(e => e.classList.remove("enter")); window.scrollTo(0, y); };
    app.querySelectorAll("[data-ts]").forEach(b => b.onclick = () => { const id = b.dataset.ts; temasFuera.has(id) ? temasFuera.delete(id) : temasFuera.add(id); reTodos(); });
    app.querySelector("[data-ts-all]")?.addEventListener("click", () => { temasFuera.clear(); reTodos(); });
    app.querySelector("[data-ts-none]")?.addEventListener("click", () => { temasFuera = new Set(temas.map(t => t.id)); reTodos(); });
    // (16/11) «Examen mezclado» quitado de «Todos los temas»: el simulacro hace lo mismo y mejor (Ander)
    app.querySelector("[data-t-sim]")?.addEventListener("click", () => SIM_NEW ? (setView({ view: "simpick" }), window.scrollTo({ top: 0 })) : startSim("normal"));
    go("[data-t-photos]", "photos");
    go("[data-t-trampas]", "trampas");
    go("[data-t-dificil]", "dificil");
    go("[data-t-desa]", "desarrollo");
    go("[data-t-flash]", "flash");
    app.querySelector("[data-t-cases]")?.addEventListener("click", () => openCasosHub(sel, () => {
      openCases(sel, "todos", T, true);
      if (state.view === "question") state.session.from = "todos";
    }));
    app.querySelector("[data-t-datos]")?.addEventListener("click", () => setView({ view: "recordar" }));
    app.querySelector("[data-t-pasados]")?.addEventListener("click", () => setView({ view: "pasados" }));
    app.querySelector("[data-t-genially]")?.addEventListener("click", () => {
      setView({ view: "pasados" });
      app.querySelector("#repaso-genially")?.focus();
    });
    app.querySelector("[data-t-calor]")?.addEventListener("click", () => setView({ view: "calor" }));
    app.querySelector("[data-t-mir]")?.addEventListener("click", () => startPasado(T, "mir"));
  }

  // ---------- (25/11/2026) ¿Qué cae más? Mapa de calor de los exámenes de otros años, tema a tema ----------
  // Junta los exámenes de la app (ESTUDIO.pasados, salvo clase y MIR) y los de la comisión (data/calor-examenes.js → ESTUDIO.calor):
  // cada pregunta lleva el número interno de su tema (0 = fuera de los apuntes de este año).
  let calorCache = null;
  function calorDatos() {
    if (calorCache) return calorCache;
    const C = window.ESTUDIO.calor;
    const deApp = (window.ESTUDIO.pasados || []).filter(x => x.id !== "mir" && x.id !== "clase" && !(C?.omitir || []).includes(x.id))
      .map(x => ({ id: x.id, titulo: x.titulo, curso: x.curso || x.titulo.replace(/^\D+/, ""), centro: x.centro || (CFG.standalone ? "" : "Galdakao"), temas: x.preguntas.map(q => typeof q[4] === "string" ? +q[4].replace(/\D/g, "") || 0 : q[4]) }));   // «kardio5», «ganat5» → 5
    const ex = [...deApp, ...(C?.examenes || [])].filter(e => e.temas?.length);
    if (!ex.length) return null;
    const anio = e => +String(e.curso).match(/\d{4}/)?.[0] || 0;
    ex.sort((a, b) => anio(a) - anio(b) || String(a.curso).localeCompare(String(b.curso)));
    return (calorCache = { ex, anio });
  }
  function renderCalor() {
    const T = temaById(state.temaId), d = calorDatos();
    if (!d) return setView({ view: "todos" });
    const desde = state.calorDesde ?? 0, orden = state.calorOrden || "freq";
    const ex = d.ex.filter(e => d.anio(e) >= desde);
    const total = ex.reduce((n, e) => n + e.temas.length, 0);
    const num = t => +String(t.id).replace(/\D/g, "") || t.numero;
    const filas = temas.map(t => {
      const n = num(t), por = ex.map(e => e.temas.filter(x => x === n).length), suma = por.reduce((a, b) => a + b, 0);
      return { t, por, suma, media: suma / (ex.length || 1) };
    });
    const fuera = ex.reduce((s, e) => s + e.temas.filter(x => !x).length, 0);
    const max = Math.max(1, ...filas.map(f => f.suma));
    const lista = orden === "freq" ? [...filas].sort((a, b) => b.suma - a.suma) : filas;
    const nivel = c => c >= 4 ? 4 : c;
    const anios = [...new Set(d.ex.map(d.anio))].filter(Boolean);
    const cortes = [[0, EU ? "Denak" : "Todos"], ...[2015, 2019, 2022].filter(y => anios.some(a => a >= y)).map(y => [y, `${EU ? "" : "Desde "}${y}${EU ? "tik" : ""}`])];
    const cel = (e, c) => `<i class="cl-c l${nivel(c)}" title="${esc(e.titulo)}: ${c}"></i>`;
    app.innerHTML = `
      ${temaBar(T, true)}
      <section class="hero enter"><span class="kicker">${EU ? "Gai guztiak" : "Todos los temas"} · ${esc(SUBJECT)}</span><h1>${EU ? "Zer erortzen da gehien?" : "¿Qué cae más?"}</h1>
        <p>${EU ? `${ex.length} azterketa eta ${total} galdera, bakoitza bere gaian. Zenbat eta gorriago, orduan eta gehiago erori da.` : `${ex.length} exámenes y ${total} preguntas, cada una en su tema. Cuanto más rojo, más veces ha caído.`}</p></section>
      <section class="cl-box enter">
        <div class="cl-ctl">
          <span class="ts-seg" role="group">${cortes.map(([y, l]) => `<button type="button" data-cl-desde="${y}" ${desde === y ? 'aria-pressed="true" class="on"' : ""}>${l}</button>`).join("")}</span>
          <span class="ts-seg" role="group"><button type="button" data-cl-orden="freq" ${orden === "freq" ? 'class="on"' : ""}>${EU ? "Gehien erortzen dena" : "Lo que más cae"}</button><button type="button" data-cl-orden="tema" ${orden === "tema" ? 'class="on"' : ""}>${EU ? "Gaien ordena" : "Orden del temario"}</button></span>
        </div>
        <div class="cl-ley" aria-hidden="true"><span>${EU ? "Azterketa bakoitza karratu bat da (zaharrena ezkerrean):" : "Cada examen es un cuadradito (el más antiguo a la izquierda):"}</span>${[0, 1, 2, 3, 4].map(l => `<i class="cl-c l${l}"></i><small>${l === 4 ? "4+" : l}</small>`).join("")}</div>
        <ol class="cl-list">${lista.map((f, i) => `<li><button type="button" class="cl-row" data-cl-tema="${f.t.id}">
            ${orden === "freq" ? `<span class="cl-pos">${i + 1}</span>` : ""}<b class="cl-tag">${esc(f.t.etiqueta)}</b>
            <span class="cl-name">${esc(SHORT_NAMES[f.t.numero] || f.t.titulo)}</span>
            <span class="cl-strip">${ex.map((e, k) => cel(e, f.por[k])).join("")}</span>
            <span class="cl-bar"><i style="--w:${Math.round(f.suma / max * 100)}%"></i></span>
            <span class="cl-n"><b>${f.suma}</b><small>${total ? Math.round(f.suma / total * 100) : 0} % · ${String(f.media.toFixed(1)).replace(".", ",")}${EU ? "/azt." : "/examen"}</small></span>
          </button></li>`).join("")}</ol>
        ${fuera ? `<p class="cl-nota">${EU ? `Aurtengo apunteetatik kanpo: ${fuera} galdera.` : `Fuera de los apuntes de este año: ${fuera} preguntas.`} ${EU ? "Azterketa zaharretako galderak aurtengo apunteetako gaian sartu dira." : "Las preguntas de exámenes antiguos van al tema de los apuntes de este año que las cubre."}</p>` : ""}
      </section>`;
    bindTemaBar(T, true);
    app.querySelectorAll("[data-cl-desde]").forEach(b => b.onclick = () => { state.calorDesde = +b.dataset.clDesde; const y = scrollY; renderCalor(); scrollTo(0, y); });
    app.querySelectorAll("[data-cl-orden]").forEach(b => b.onclick = () => { state.calorOrden = b.dataset.clOrden; const y = scrollY; renderCalor(); scrollTo(0, y); });
    app.querySelectorAll("[data-cl-tema]").forEach(b => b.onclick = () => {
      try { localStorage.setItem(KEY("tema"), b.dataset.clTema); } catch { /* sin almacenamiento */ }
      setView({ view: "home", temaId: b.dataset.clTema });
    });
  }

  // ---------- Exámenes de otros años: las preguntas tal cual salieron, en su orden y con sus opciones ----------
  const pasadoById = id => (window.ESTUDIO.pasados || []).find(x => x.id === id)
    || (window.ESTUDIO.genially || []).find(x => x.id === id);
  function pasadoItems(ex) {
    const fam = { id: `pasado-${ex.id}`, nombre: ex.titulo, color: "yellow", fichas: [] };
    return ex.preguntas.map(([q, opts, ok, exp, tn, n, img]) => {   // img (opcional): EKG/foto de la pregunta, ruta relativa a la asignatura
      const tema = temas.find(t => t.id === `tema${tn}` || t.id === String(tn)) || temas[0];   // Derma: número del tema; otras asignaturas: id («kardio5»)
      const nof = (ex.noOficial || []).includes(Number(String(n).split("-")[0]));   // MIR de antes de 2022: copia no oficial
      const fotosPregunta = Array.isArray(img) ? img : img ? [img] : [];
      return { id: `pasado:${ex.id}:${n}`, type: "qa", q, a: opts[ok], wrong: opts.filter((_, k) => k !== ok), opts, ok, exp, num: n, pimg: fotosPregunta[0], fotosPregunta, fuera: !tn, nof, aviso: ex.aviso,
        f: { nombre: ex.titulo }, fam: { ...fam, nombre: `${ex.titulo} · ${EU ? `${n}. galdera` : `pregunta ${n}`}` }, tema, mode: "mcq" };
    });
  }
  // ---------- «Ha caído» clicable: la píldora abre la pregunta de examen tal cual salió y se puede contestar ----------
  // tid: tema cuya lectura cuenta (en las diapositivas, el que lees; en las tarjetas de trucos, el primero de la tarjeta)
  function caidoPill(label, q, tid = null) {
    if (!q?.length) return `<span class="pt-pill ex">📝 ${label}</span>`;
    const h = caidoHecha(q, tid);
    return `<button type="button" class="pt-pill ex cq-go${h ? " hecha" : ""}" data-caido-q="${esc(q.join(" "))}"${tid ? ` data-caido-t="${esc(tid)}"` : ""} title="${EU ? "Egin galdera" : "Hacer la pregunta"}">📝 ${label}<i aria-hidden="true">${caidoBoton(h)}</i></button>`;
  }
  // 17/11 (Ander): una vez contestada, la píldora sale en verde como hecha (en cualquier diapositiva o tarjeta donde aparezca)
  // (23/11/2026, Ander) …pero solo en la lectura en curso del tema: en la lectura siguiente vuelve a salir sin hacer.
  // progress.read[tema].ini = cuándo empezó la lectura en curso (se pone en renderSlides)
  const caidoHecha = (q, tid = null) => {
    const ini = (tid || state.view === "slides") ? progress.read?.[tid || state.temaId]?.ini || 0 : 0;
    return q.length > 0 && q.every(id => { const r = progress.items[id]; return r && (r.ok || 0) + (r.ko || 0) > 0 && (r.t || 0) >= ini; });
  };
  const caidoBoton = h => h ? (EU ? "✓ Eginda" : "✓ Hecha") : `${EU ? "Egin" : "Hazla"} →`;
  function caidoRefresca() {
    document.querySelectorAll("[data-caido-q]").forEach(b => {
      const h = caidoHecha(b.dataset.caidoQ.split(" "), b.dataset.caidoT || null);
      b.classList.toggle("hecha", h);
      const i = b.querySelector("i");
      if (i) i.textContent = caidoBoton(h);
    });
  }
  function pasadoItem(id) {
    const ex = pasadoById(id.split(":")[1]);
    return ex ? pasadoItems(ex).find(it => it.id === id) : null;
  }
  function openCaidoQ(ids) {
    // (02/12/2026) Historia de 1.º: las preguntas de examen son abiertas (desa:<id>). Se lee, se mira la respuesta y uno mismo dice si la sabía
    const qs = ids.map(id => id.startsWith("desa:") ? desaItems(temas).find(it => it.id === id) : pasadoItem(id)).filter(Boolean);
    if (!qs.length || document.querySelector(".cq-ov")) return;
    let i = 0, picked = null;
    const ov = document.createElement("div");
    ov.className = "cq-ov";
    const T = EU ? { tag: "Azterketan", q: "galdera", ok: "Zuzena!", ko: "Erantzuna:", next: "Hurrengo galdera →", back: "Itzuli apunteetara", hint: "Aukeratu bat", x: "Itxi" }
                 : { tag: "Ha caído", q: "pregunta", ok: "¡Correcto!", ko: "Era la", next: "Siguiente pregunta →", back: "Volver al apunte", hint: "Elige una opción", x: "Cerrar" };
    const paint = () => {
      const it = qs[i];
      if (!it.opts) return paintOpen(it);
      const ex = pasadoById(it.id.split(":")[1]), done = picked !== null, good = picked === it.ok;
      ov.innerHTML = `<div class="cq" role="dialog" aria-modal="true" aria-label="${esc(T.tag)}">
        <header class="cq-h"><img src="${buhoSrc(done ? (good ? "celebrando" : "pensando") : "leyendo")}" alt="" draggable="false">
          <div><span class="cq-tag">📝 ${T.tag} · ${esc(ex.titulo)}</span><small>${T.q} ${it.num}${qs.length > 1 ? ` · ${i + 1}/${qs.length}` : ""}</small></div>
          <button type="button" class="cq-x" data-x aria-label="${T.x}">✕</button></header>
        <div class="cq-b"><h3 class="cq-q">${rich(it.q, false)}</h3>${it.pimg ? `<img class="q-photo q-ekg" src="${esc(it.pimg)}" alt="" data-zoom>` : ""}
          <div class="opts tq">${it.opts.map((o, k) => `<button class="opt static${done ? (k === it.ok ? " ok" : k === picked ? " ko" : " fold") : ""}" type="button" data-k="${k}"${done ? " disabled" : ""}><span class="k k${k}">${LETRAS[k]}</span><span>${optTxt(o)}</span></button>`).join("")}</div>
          ${done ? `<div class="cq-res ${good ? "ok" : "ko"}">${good ? `✓ ${T.ok}` : `✗ ${T.ko} ${LETRAS[it.ok]}`}</div>${it.exp ? whyHTML(it.exp) : ""}` : ""}</div>
        <footer class="cq-f">${done ? `<button type="button" class="cq-next" data-next>${i < qs.length - 1 ? T.next : T.back}</button>` : `<span>${T.hint} · 1-${it.opts.length}</span>`}</footer></div>`;
      if (done) ov.querySelector("[data-next]").focus();
    };
    // Pregunta abierta: picked = null (sin ver) → "ver" (respuesta a la vista) → 1 sabía / 0 no sabía
    const TO = EU ? { see: "Erakutsi erantzuna", yes: "✓ Banekien", no: "✗ Ez nekien", hint: "Pentsatu erantzuna eta sakatu zuriunea", ans: "Erantzuna", ok: "Ondo!", ko: "Hurrengoan bai" }
                  : { see: "Ver la respuesta", yes: "✓ La sabía", no: "✗ No la sabía", hint: "Piensa la respuesta y pulsa espacio", ans: "Respuesta", ok: "¡Bien!", ko: "La próxima sí" };
    const paintOpen = it => {
      const seen = picked !== null, graded = picked === 0 || picked === 1;
      const ex = it.examenes?.length ? it.examenes.join(" · ") : (it.f?.nombre || "");
      ov.innerHTML = `<div class="cq" role="dialog" aria-modal="true" aria-label="${esc(T.tag)}">
        <header class="cq-h"><img src="${buhoSrc(graded ? (picked ? "celebrando" : "pensando") : "leyendo")}" alt="" draggable="false">
          <div><span class="cq-tag">📝 ${T.tag}${ex ? ` · ${esc(ex)}` : ""}</span><small>${qs.length > 1 ? `${i + 1}/${qs.length}` : ""}</small></div>
          <button type="button" class="cq-x" data-x aria-label="${T.x}">✕</button></header>
        <div class="cq-b"><h3 class="cq-q">${rich(it.q, false)}</h3>
          ${seen ? `<div class="cq-res ${graded ? (picked ? "ok" : "ko") : "ok"}"><b>${TO.ans}:</b> ${rich(it.a, false)}</div>${it.exp ? whyHTML(it.exp) : ""}` : ""}</div>
        <footer class="cq-f">${!seen ? `<button type="button" class="cq-next" data-see>${TO.see}</button>`
          : !graded ? `<button type="button" class="cq-next" data-grade="1">${TO.yes}</button> <button type="button" class="cq-next" data-grade="0">${TO.no}</button>`
          : `<button type="button" class="cq-next" data-next>${i < qs.length - 1 ? T.next : T.back}</button>`}</footer></div>`;
      ov.querySelector("[data-see],[data-grade],[data-next]")?.focus();
    };
    const grade = k => {
      const it = qs[i];
      if (picked !== "ver") return;
      picked = k;
      const rec = { l: 0, s: 0, ok: 0, ko: 0, ...(progress.items[it.id] || {}) };
      if (k) rec.ok += 1; else rec.ko += 1;
      rec.t = Date.now();
      progress.items[it.id] = rec;
      const key = todayKey();
      progress.daily[key] = (progress.daily[key] || 0) + 1;
      save();
      caidoRefresca();
      paint();
    };
    const pick = k => {
      const it = qs[i];
      if (!it.opts) return;
      if (picked !== null || k < 0 || k >= it.opts.length) return;
      picked = k;
      // Cuenta como cualquier pregunta de examen de otros años (mismo id que en «Exámenes de otros años»)
      const rec = { l: 0, s: 0, ok: 0, ko: 0, ...(progress.items[it.id] || {}) };
      if (k === it.ok) rec.ok += 1; else rec.ko += 1;
      rec.t = Date.now();
      progress.items[it.id] = rec;
      const key = todayKey();
      progress.daily[key] = (progress.daily[key] || 0) + 1;
      save();
      caidoRefresca();
      paint();
      ov.querySelector(".cq-res")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    };
    const next = () => { if (i < qs.length - 1) { i += 1; picked = null; paint(); ov.querySelector(".cq-b").scrollTop = 0; } else close(); };
    const close = () => { ov.remove(); window.removeEventListener("keydown", onKey, true); };
    const onKey = e => {
      if (e.key === "Tab") return;
      e.stopImmediatePropagation();
      if (e.key === "Escape") { e.preventDefault(); return close(); }
      if (!qs[i].opts) {
        if (picked === null && (e.key === " " || e.key === "Enter")) { e.preventDefault(); picked = "ver"; return paint(); }
        if (picked === "ver" && (e.key === "1" || e.key === "2")) { e.preventDefault(); return grade(e.key === "1" ? 1 : 0); }
        if ((picked === 0 || picked === 1) && (e.key === "Enter" || e.key === " " || e.key === "ArrowRight")) { e.preventDefault(); next(); }
        return;
      }
      const n = "12345".indexOf(e.key) >= 0 ? "12345".indexOf(e.key) : "abcde".indexOf(e.key.toLowerCase());
      if (picked === null && n >= 0 && e.key.length === 1) { e.preventDefault(); return pick(n); }
      // (27/11/2026, Ander) Ya contestada, la flecha derecha también sigue: a la siguiente o de vuelta al apunte
      if (picked !== null && (e.key === "Enter" || e.key === " " || e.key === "ArrowRight")) { e.preventDefault(); next(); }
    };
    ov.addEventListener("click", e => {
      if (e.target === ov || e.target.closest("[data-x]")) return close();
      if (e.target.closest("[data-see]")) { picked = "ver"; return paint(); }
      const g = e.target.closest("[data-grade]");
      if (g) return grade(+g.dataset.grade);
      const b = e.target.closest("[data-k]");
      if (b) return pick(+b.dataset.k);
      if (e.target.closest("[data-next]")) next();
    });
    window.addEventListener("keydown", onKey, true);
    paint();
    document.body.append(ov);
  }
  // La píldora vive dentro de diapositivas y tarjetas que tienen sus propios clics: se atiende antes que ellos
  document.addEventListener("click", e => {
    const b = e.target.closest?.("[data-caido-q]");
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    openCaidoQ(b.dataset.caidoQ.split(" "));
  }, true);
  // Por turnos: una pregunta de cada tema y vuelta a empezar (orden de temas al azar en cada vuelta),
  // así todos los temas salen lo mismo aunque unos tengan más repasos pendientes; dentro de cada tema manda rank
  // (ordenar: opcional, ordena cada tema a su manera; si no, por rank)
  function porTurnos(list, rank, ordenar = g => g.sort((a, b) => rank(a) - rank(b))) {
    const grupos = new Map();
    for (const it of list) { const k = it.fuera ? "fuera" : it.tema?.id; if (!grupos.has(k)) grupos.set(k, []); grupos.get(k).push(it); }
    for (const [k, g] of grupos) grupos.set(k, ordenar(g));
    const out = [];
    while (grupos.size) {
      const orden = shuffle([...grupos.keys()]);
      if (orden.length > 1 && orden[0] === (out[out.length - 1]?.fuera ? "fuera" : out[out.length - 1]?.tema?.id)) orden.push(orden.shift());
      for (const k of orden) { const g = grupos.get(k); out.push(g.shift()); if (!g.length) grupos.delete(k); }
    }
    return out;
  }
  // Racha: la mitad son preguntas de examen (reales de otros años o «tipo examen»); el resto, casos clínicos y trampas cortas,
  // en el orden examen → caso → examen → trampa (rotando de tema dentro de cada grupo)
  // (lv: opcional; «Tests sin fin» pone primero las nunca vistas)
  function rachaPool(pool, inCat, lv = it => level(it.id)) {
    const turnos = l => [...porTurnos(l.filter(it => !inCat(it)), lv), ...porTurnos(l.filter(it => inCat(it)), lv)];
    const examen = turnos(pool.filter(it => it.opts || it.examen)), casos = turnos(pool.filter(it => it.caso)), cortas = turnos(pool.filter(it => !it.caso && !it.opts && !it.examen)), out = [];
    while (examen.length || casos.length || cortas.length) out.push(...examen.splice(0, 1), ...casos.splice(0, 1), ...examen.splice(0, 1), ...cortas.splice(0, 1));
    return out;
  }
  // Modo difícil (y racha de la práctica del tema): trampas, casos y preguntas de examen del tema, también las de otros años
  function dificilPool(all, tema, everything) {
    const pasados = pasadosUnicos().filter(it => everything ? pasadoSel(it) : (!it.fuera && it.tema === tema));
    return rachaPool(shuffle(all.filter(it => it.trampa).concat(pasados)), () => 1);
  }
  const pasadosScope = (tema, everything) => pasadosUnicos().filter(it => everything ? pasadoSel(it) : (!it.fuera && it.tema === tema));
  // (28/11/2026, Ander) Nuevo Modo difícil: «Datos chungos» (data/chungos.js: lo concreto que se olvida y los bloques que más
  // se fallan) + preguntas de examen reales (de otros años y MIR), 5 opciones A-E. Las trampas, casos y «tipo examen» quedan
  // en la práctica normal (no salían más difíciles). En asignaturas sin chungos el Modo difícil sigue como antes.
  // Enunciado con afirmaciones (una por línea): la pregunta de título y las afirmaciones debajo, en letra normal
  const chungoQ = q => { const [h, ...l] = q.split("\n"); return l.length ? `${esc(h)}<span style="display:block;margin-top:10px;font-size:.8em;font-weight:500;line-height:1.5">${l.map(esc).join("<br>")}</span>` : esc(q); };
  const hayChungos = () => (window.ESTUDIO.chungos || []).length > 0;
  // (01/12/2026, Ander) CFG.chungosEnTest (Derecho Romano de Noa): los chungos también van en el test normal (práctica del tema,
  // sin fin, examen, trampas y la racha), no solo en el Modo difícil. Cuentan como trampas para la racha.
  const CHX_TR = CFG.chungosEnTest ? { trampa: true } : {};
  function chungoItems(scope) {
    const ids = new Set(scope.map(t => t.id));
    return (window.ESTUDIO.chungos || []).filter(c => ids.has(c.tema)).map(c => {
      const tema = temas.find(t => t.id === c.tema);
      // (28/11) Casos con foto: la foto sale en la pregunta (con su versión tapada si la hay)
      const foto = c.foto != null && tema?.img ? { pimg: tema.img(c.foto) } : {};
      // Las de «Solo 1 y 2…» / «Todas…» van en su orden; las demás se barajan cada vez
      // (28/11/2026, Ander) «¿Cuáles son verdaderas?»: se marcan varias y solo vale si aciertas todas
      if (c.multi) {
        const verd = c.multi.map((x, k) => x[1] ? LETRAS[k] : null).filter(Boolean);
        const fam = { id: "chungos", nombre: `${EU ? "Datu zaila" : "Dato chungo"} · ${c.sobre}`, color: "coral", fichas: [] };
        return { id: `chungo:${c.id}`, type: "qa", chungo: true, multi: c.multi, q: c.q, opts: c.multi.map(x => x[0]),
          a: verd.length ? `${EU ? "Egiazkoak" : "Verdaderas"}: ${verd.join(", ")}` : (EU ? "Bat ere ez da egia" : "Ninguna es verdadera"), wrong: [], exp: c.exp, f: { nombre: fam.nombre }, fam, tema, mode: "mcq", ...foto, ...CHX_TR };
      }
      const opts = c.fijas ? c.fijas.map(x => x[0]) : shuffle([c.ok, ...c.no.map(x => x[0])]);
      const ok = c.fijas ? c.buena : opts.indexOf(c.ok);
      const fam = { id: "chungos", nombre: `${EU ? "Datu zaila" : "Dato chungo"} · ${c.sobre}`, color: "coral", fichas: [] };
      return { id: `chungo:${c.id}`, type: "qa", chungo: true, q: c.q, a: opts[ok], wrong: opts.filter((_, k) => k !== ok), opts, ok, exp: c.exp, f: { nombre: fam.nombre }, fam, tema, mode: "mcq", ...foto, ...CHX_TR };
    });
  }
  // (01/12/2026, Ander) Preguntas cortas de desarrollo (Derecho de Noa): respondes con tus palabras, escribiendo o hablando,
  // y se marcan las ideas clave ([[c:…]] de la respuesta modelo) que has dicho. Se corrigen como las de escribir.
  const hayDesa = () => (window.ESTUDIO.desarrollo || []).length > 0;
  // (02/12/2026) Historia de 1.º (euskera): el examen son preguntas cortas de un dato, no de desarrollo. CFG.desaLabel cambia el nombre
  const DESA_EU = document.documentElement.lang === "eu";   // (EU se declara más abajo)
  const DESA_T = { t: CFG.desaLabel || (DESA_EU ? "Garapen-galderak" : "Preguntas de desarrollo"), fam: CFG.desaFam || (DESA_EU ? "Galdera laburra" : "Desarrollo") };
  function desaItems(scope) {
    const ids = new Set(scope.map(t => t.id));
    return (window.ESTUDIO.desarrollo || []).filter(d => ids.has(d.tema)).map(d => {
      const fam = { id: "desarrollo", nombre: `${DESA_T.fam} · ${d.sobre}`, color: "mint", fichas: [] };
      return { id: `desa:${d.id}`, type: "qa", desarrollo: true, q: d.q, a: d.a, wrong: [], exp: d.exp, examenes: d.ex || null, f: { nombre: d.ex?.length ? `${fam.nombre} · 📜 ${d.ex.join(" · ")}` : fam.nombre }, fam, tema: temas.find(t => t.id === d.tema), mode: "write" };
    });
  }
  // (01/12/2026, Ander) Dictado: en las respuestas largas se puede hablar en vez de teclear (CFG.dictado; Web Speech API de Chrome, Edge y Safari)
  const SRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const Dicta = {
    rec: null,
    stop() { const r = this.rec; this.rec = null; if (r) { r.onresult = null; try { r.stop(); } catch (e) {} } },
    bind(btn, input) {
      const idle = () => { btn.classList.remove("on"); btn.textContent = EU_T ? "🎤 Hitz egin" : "🎤 Hablar"; };
      btn.onclick = () => {
        if (this.rec) { this.stop(); idle(); return; }
        const rec = new SRec();
        rec.lang = EU_T ? "eu-ES" : "es-ES"; rec.continuous = true; rec.interimResults = true;
        const base = input.value.trim() ? input.value.trim() + " " : "";
        rec.onresult = e => { input.value = base + [...e.results].map(r => r[0].transcript.trim()).join(" "); input.scrollTop = input.scrollHeight; };
        rec.onerror = e => toast(e.error === "not-allowed" || e.error === "service-not-allowed" ? "Para hablar, deja que la página use el micrófono." : e.error === "no-speech" ? "No te he oído; prueba otra vez." : "El dictado se ha cortado; vuelve a pulsar 🎤.");
        rec.onend = () => { if (this.rec === rec) this.rec = null; idle(); };
        this.rec = rec;
        try { rec.start(); btn.classList.add("on"); btn.textContent = EU_T ? "⏹ Gelditu" : "⏹ Parar"; } catch (e) { this.rec = null; }
      };
    },
  };
  // Ronda: un chungo y una de examen real, alternando; dentro de cada grupo, por turnos de tema y primero lo menos sabido
  function chungosRonda(tema, everything) {
    const lv = it => level(it.id);
    const ch = porTurnos(shuffle(chungoItems(scopeTemas(tema, everything))), lv), pas = porTurnos(shuffle(pasadosScope(tema, everything)), lv), out = [];
    while ((ch.length || pas.length) && out.length < 30) out.push(...ch.splice(0, 1), ...pas.splice(0, 1));
    return out.slice(0, 30);
  }
  const dificilCount = (all, tema, everything) => hayChungos() ? chungoItems(scopeTemas(tema, everything)).length + pasadosScope(tema, everything).length
    : all.filter(it => it.trampa).length + pasadosScope(tema, everything).length;
  // (24/11, Ander) Caja «Exámenes de otros años» del tema: solo las de este tema, de la más reciente a la más antigua.
  // Si una pregunta se repitió, sale una vez con todos los años en que cayó (anos).
  const pasadoCorto = t => t.replace(/^Examen /, "");
  // (26/11/2026, Ander) año y hospital: «2023-24 · Galdakao» (sin hospital si no está confirmado)
  const pasadoConCentro = t => { const c = (window.ESTUDIO.pasados || []).find(x => x.titulo === t)?.centro; return pasadoCorto(t) + (c ? ` · ${c}` : ""); };
  function pasadosTema(tema) {
    const byK = new Map();
    for (const ex of (window.ESTUDIO.pasados || []).filter(x => x.id !== "mir" && x.id !== "clase")) for (const it of pasadoItems(ex)) {
      if (it.fuera || it.tema !== tema) continue;
      const k = norm(it.q).slice(0, 60) + "|" + norm(it.a);
      if (byK.has(k)) byK.get(k).anos.push(ex.titulo); else byK.set(k, { ...it, anos: [ex.titulo] });
    }
    return [...byK.values()];
  }
  function pasadosUnicos() {
    const seenQ = new Set();
    return (window.ESTUDIO.pasados || []).flatMap(pasadoItems).filter(it => { const k = norm(it.q).slice(0, 60) + "|" + norm(it.a); if (seenQ.has(k)) return false; seenQ.add(k); return true; });
  }
  function startPasado(T, id) {
    const pool = id === "mix" ? (window.ESTUDIO.pasados || []).filter(x => x.id !== "mir").flatMap(pasadoItems) : pasadoItems(pasadoById(id));
    // Mezcla: 40 al azar sin repetir la misma pregunta de dos años (mismo enunciado)
    let queue = pool;
    if (id === "mix") {
      const seenQ = new Set();
      queue = shuffle(pool).filter(it => { const k = norm(it.q).slice(0, 60); if (seenQ.has(k)) return false; seenQ.add(k); return true; }).slice(0, 40);
    } else if (pasadoById(id)?.azar) queue = shuffle(pool).slice(0, pasadoById(id).azar); // MIR: N al azar cada vez
    // (26/11/2026) Larraitz: «azterketetan zergatik ezin da atzera joan?». Como el simulacro: se va y se vuelve entre preguntas,
    // se puede dejar en blanco y marcar, y no se corrige hasta entregar (4 fallos = −1).
    const qs = queue.map(it => ({ it, sec: 0, opts: optionsFor(it), pick: null, flag: false })).filter(q => !SIN_TEST.has(q.it.id));
    const titulo = id === "mix" ? (EU ? "Beste urteetako azterketak" : "Exámenes de otros años") : (pasadoById(id)?.titulo || "") + (pasadoById(id)?.centro ? ` · ${pasadoById(id).centro}` : "");
    state.sim = { qs, cases: [], cur: 0, t0: Date.now(), pasado: id, titulo, from: id === "mir" ? "todos" : "pasados" };
    keyHandler = null;
    setView({ view: "sim" });
    window.scrollTo({ top: 0 });
  }
  function renderPasados() {
    const T = temaById(state.temaId);
    const list = (window.ESTUDIO.pasados || []).filter(x => x.id !== "mir");
    const last = id => progress.exams.filter(e => e.pasado === id).slice(-1)[0];
    const notaTxt = e => e ? ` · ${EU ? "azken nota" : "tu última nota"}: ${String(e.nota).replace(".", ",")}` : "";
    const fuera = list.some(x => x.preguntas.some(q => !q[4]));
    const genially = window.ESTUDIO.genially || [];
    app.innerHTML = `
      ${temaBar(T, true)}
      <section class="hero enter"><span class="kicker">${EU ? "Gai guztiak" : "Todos los temas"} · ${esc(SUBJECT)}</span><h1>${EU ? "Beste urteetako azterketak" : "Exámenes de otros años"}</h1>
        <p>${EU ? "Galderak bilduman dauden bezala (aukerak eta ordena). Zuzentzean zergatia azaltzen dizut. Nota zigorrarekin eta zigorrik gabe ateratzen da (4 huts = −1)." : "Las preguntas tal cual salieron (sus opciones y su orden). Al corregir te explico por qué. La nota sale con y sin penalización (cada 4 fallos restan 1)."}</p></section>
      <section class="step-card tone-amber enter"><span class="step-ico" aria-hidden="true">📜</span>
        <div class="step-info"><span class="kicker">${EU ? "Aukeratu azterketa" : "Elige examen"}</span><h3>${EU ? "Egin benetakoa balitz bezala" : "Hazlo como el de verdad"}</h3>
          <div class="solid-tiles">
            ${list.map(x => stile(`data-pasado="${x.id}"`, "📜", x.titulo, `${x.preguntas.length} ${EU ? "galdera" : "preguntas"} · ${esc(x.sub)}${notaTxt(last(x.id))}`, "#6b4f2a")).join("")}
            ${list.length > 1 ? stile(`data-pasado="mix"`, "🔀", EU ? "Denak nahastuta" : "Mezcla de todos", EU ? `40 galdera ausaz ${list.length} bildumetatik${notaTxt(last("mix"))}` : `40 preguntas al azar de los ${list.length} exámenes${notaTxt(last("mix"))}`, "#8a6a3a") : ""}
          </div>
          ${fuera ? `<p class="hint">Las marcadas «fuera de tus apuntes» son de temas que no están en los apuntes de la app.</p>` : ""}
        </div>
      </section>
      ${genially.length ? `<section class="step-card enter" aria-labelledby="repaso-genially">
        <span class="step-ico" aria-hidden="true">🧩</span>
        <div class="step-info">
          <h3 id="repaso-genially" tabindex="-1">Preguntas de Genially</h3>
          <div class="solid-tiles">
            ${genially.map(x => stile(`data-pasado="${esc(x.id)}"`, "🧩", x.titulo, `${x.preguntas.length} preguntas${notaTxt(last(x.id))}`, "#7a5fd3")).join("")}
          </div>
          ${genially.filter(x => x.galeria?.length).map(x => `<details class="kasu-box">
            <summary>Láminas de ${esc(x.titulo)}</summary>
            <div class="genially-galeria">
              ${x.galeria.map(([src, pie], i) => `<figure class="kasu-fig">
                <a href="${esc(src)}" target="_blank" rel="noopener noreferrer"><img class="q-photo" src="${esc(src)}" alt="${esc(pie || `Lámina ${i + 1}`)}" loading="lazy"></a>
                <figcaption>${esc(pie || `Lámina ${i + 1}`)}</figcaption>
              </figure>`).join("")}
            </div>
          </details>`).join("")}
          <p class="hint">Adaptación de APB · ${genially.map(x => `<a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">Genially de ${esc(x.titulo)}</a>`).join(" · ")}</p>
        </div>
      </section>` : ""}`;
    bindTemaBar(T, true);
    app.querySelectorAll("[data-pasado]").forEach(b => b.onclick = () => startPasado(T, b.dataset.pasado));
  }

  // ---------- Práctica sin fin por tipo de pregunta ----------
  // Las preguntas de campo van por su campo; las preguntas sueltas (datos de examen), por palabras de su enunciado
  const CATS = [
    { id: "tto", ico: "💊", name: "Tratamiento", sub: "Qué se da en cada enfermedad", color: "#22966c", fields: ["tto", "prevencion", "indica"], re: /tratamiento|\btto\b|f[aá]rmaco|terap|se trata|indicad|antibi[oó]tic|cirug/i },
    { id: "dx", ico: "🔬", name: "Diagnóstico y pruebas", sub: "Biopsia, histología, IFD, cultivos, diferencial", color: "#2f7fc4", fields: ["dx", "histo", "dd", "idr", "marcador", "cuando", "utilidad"], re: /diagn[oó]s|biops|histol|\bIFD\b|\bIFI\b|cultivo|prueba|serolog|dermatosc|\bKOH\b|Wood|tinci[oó]n|anatom[ií]a patol/i },
    { id: "causa", ico: "🧬", name: "Causa y patogenia", sub: "Agente, autoinmune o inmunomediada, genes, desencadenantes", color: "#7a5fd3", fields: ["agente", "patogenia", "via", "transmision", "contexto", "carga", "como"], re: /caus|agente|etiolog|patogen|autoinm|inmunomed|anticuerpo|ant[ií]geno|\bHLA\b|gen[ée]tic|hereda|herencia|mutaci|desencaden|transmi|virus|bacteria|hongo/i },
    { id: "epi", ico: "👤", name: "Quién, dónde y cuánto", sub: "Edad, sexo, zona del cuerpo, país, frecuencia", color: "#c98a0c", fields: ["quien", "donde", "frecuencia", "cifras"], re: /edad|sexo|mujer|var[oó]n|hombre|ni[nñ]os?\b|ancian|frecuen|incidencia|prevalen|d[oó]nde|locali[zc]|\bzona|pa[ií]s|%/i },
    { id: "clin", ico: "👁", name: "Clínica: cómo se ve", sub: "Lesiones, formas, evolución y fotos", color: "#d9485f", fields: ["aspecto", "formas", "evolucion", "deficit", "nervios", "ganglios"], re: /c[oó]mo (se ve|es la)|lesi[oó]n|cl[ií]nica|aspecto|signo|s[ií]ntoma|evoluci|aparece/i },
    { id: "clave", ico: "🔑", name: "Pistas clave", sub: "El dato que te da el diagnóstico", color: "#e07a1f", fields: ["clave"], re: /patognom|caracter[ií]stic|t[ií]pic|\bclave\b/i }
  ];
  const QA_ORDER = ["tto", "dx", "causa", "epi", "clave", "clin"];
  function catOf(it) {
    if (it.type === "field") return CATS.find(c => c.fields.includes(it.field))?.id || null;
    if (it.type === "photo") return "clin";
    if (it.type === "qa" && !it.kasu) return QA_ORDER.find(id => CATS.find(c => c.id === id).re.test(plain(it.q))) || null;
    return null;
  }
  let endlessCat = null;
  function renderSinFin() {
    const T = temaById(state.temaId);
    const everything = temasSel().flatMap(itemsOfTema);
    const n = id => everything.filter(it => catOf(it) === id).length;
    // (27/11/2026, Ander) Dos entradas: «Práctica variada» (todos los formatos y ejercicios) y «Tests sin fin» (solo test, también casos)
    const TST = !!state.sfTest;
    const nom = TST ? (EU ? "Test amaigabeak" : "Tests sin fin") : (EU ? "Askotariko praktika" : "Práctica variada");
    app.innerHTML = `
      ${temaBar(T, true)}
      <button class="back" type="button" data-back>← Todos los temas</button>
      <section class="hero enter"><span class="kicker">${nom} · ${esc(SUBJECT)}</span><h1>${EU ? "Zer praktikatu nahi duzu?" : "¿Qué quieres practicar?"}</h1>
        <p>${TST ? (EU ? "Gai guztietako test galderak, bata bestearen atzetik, zuk gelditu arte: kasu klinikoak eta beste urteetako azterketakoak ere bai. Lehenengo oraindik ikusi ez dituzunak, tartean errepasatzeko batzuk." : `Preguntas tipo test de todos los temas, una detrás de otra hasta que pares: también ${KASU_N.toLowerCase()} y preguntas de exámenes de otros años. Primero lo que aún no has visto, con algún repaso entre medias.`)
          : (EU ? "Gai guztietako galderak formatu askotan: testa, idatzi, egia ala gezurra, lotu, hutsuneak eta taulak. Lehenengo oraindik ikusi ez dituzunak, tartean errepasatzeko batzuk." : "Preguntas de todos los temas en todos los formatos: test, escribir, verdadero o falso, une, huecos y tablas. Primero lo que aún no has visto, con algún repaso entre medias.")}</p></section>
      <section class="step-card ${TST ? "tone-blue" : "tone-amber"} enter">
        <span class="step-ico" aria-hidden="true">${TST ? "📝" : "🎯"}</span>
        <div class="step-info"><span class="kicker">Elige el tipo</span><h3>Todo mezclado o un solo tipo</h3>
          <div class="solid-tiles">
            ${stile(`data-cat=""`, "🔀", "Todo mezclado", `${everything.length} preguntas de cualquier tipo`, "#3d4f63")}
            ${CATS.map(c => { const k = n(c.id); return k ? stile(`data-cat="${c.id}"`, c.ico, c.name, `${k} preguntas · ${c.sub}`, c.color) : ""; }).join("")}
          </div>
        </div>
      </section>`;
    bindTemaBar(T, true);
    app.querySelector("[data-back]").onclick = () => setView({ view: "todos" });
    app.querySelectorAll("[data-cat]").forEach(b => b.onclick = () => {
      endlessCat = b.dataset.cat || null;
      startSession(T, null, "endless", null, true, TST ? "test" : undefined);
      endlessCat = null;
      if (state.view === "question") state.session.from = "sinfin";
    });
  }

  // ---------- Para recordar: lo que guardas a mano, lo que fallas y lo que subrayas en las diapositivas ----------
  let ITEM_MAP = null;
  const itemMap = () => ITEM_MAP || (ITEM_MAP = new Map(temas.flatMap(itemsOfTema).map(it => [it.id, it])));
  // Los casos inventados (vignette) se guardan como «¿qué enfermedad es?» de esa ficha
  const saveIdOf = it => itemMap().has(it.id) ? it.id : it.f?.id && itemMap().has(`${it.f.id}:id`) ? `${it.f.id}:id` : null;
  const isSaved = id => !!(progress.saved?.[id] && !progress.saved[id].del);
  const savedList = src => Object.entries(progress.saved || {}).filter(([id, r]) => r && !r.del && itemMap().has(id) && (!src || r.src === src)).map(([id, r]) => ({ id, ...r }));
  function markSaved(id, src) {
    progress.saved = progress.saved || {};
    const r = progress.saved[id];
    if (r && !r.del && (r.src === "yo" || src === "fallo")) return;
    progress.saved[id] = { src, t: Date.now() };
  }
  function unsave(id) { if (progress.saved?.[id]) progress.saved[id] = { ...progress.saved[id], del: true, t: Date.now() }; }
  function startRecordar(src) {
    const T = temaById(state.temaId);
    const items = savedList(src).map(r => itemMap().get(r.id));
    if (!items.length) { toast("Aquí no hay nada todavía."); return; }
    startSession(T, null, "recordar", items, true);
    if (state.view === "question") Object.assign(state.session, { from: "recordar", again: () => startRecordar(src) });
  }
  function renderRecordar() {
    const T = temaById(state.temaId);
    const mine = savedList("yo").length, fallos = savedList("fallo").length;
    const nDatos = datosAll().length, datosHoy = datosDue(null).length;
    const dis = n => n ? "" : " disabled";
    app.innerHTML = `
      ${temaBar(T, true)}
      <button class="back" type="button" data-back>← Todos los temas</button>
      <section class="hero enter"><span class="kicker">Para recordar · ${esc(SUBJECT)}</span><h1>Para recordar</h1>
        <p>Lo que guardas con ☆ mientras respondes, lo que fallas y lo que subrayas en las diapositivas. Un fallo sale de aquí cuando lo aciertas; lo guardado a mano se queda hasta que lo quites.</p></section>
      <section class="step-card tone-mint enter">
        <span class="step-ico" aria-hidden="true">⭐</span>
        <div class="step-info"><span class="kicker">Repasar</span><h3>Vuelve a lo que se te escapa</h3>
          <div class="solid-tiles">
            ${stile(`data-rec="all"${dis(mine + fallos)}`, "🔀", "Todo junto", `${mine + fallos} ${mine + fallos === 1 ? "pregunta" : "preguntas"}: guardadas y falladas`, "#3d4f63")}
            ${stile(`data-rec="yo"${dis(mine)}`, "⭐", "Guardadas por ti", mine ? `${mine} ${mine === 1 ? "pregunta" : "preguntas"}` : "Pulsa ☆ en cualquier pregunta", "#e07a1f")}
            ${stile(`data-rec="fallo"${dis(fallos)}`, "❌", "Mis fallos", fallos ? `${fallos} ${fallos === 1 ? "pregunta fallada" : "preguntas falladas"}` : "Aún no has fallado nada", "#d9485f")}
            ${stile("data-rec-datos", "🧷", "Datos subrayados", nDatos ? `${nDatos} ${nDatos === 1 ? "dato" : "datos"}${datosHoy ? ` · ${datosHoy} para hoy` : " · nada para hoy"}` : "Subraya en las diapositivas y pulsa «Guardar en Mis datos»", "#22966c")}
          </div>
        </div>
      </section>
      <section class="pg-card enter rec-reset">
        <span class="kicker">Empezar de cero</span>
        <p class="muted">Vacía una lista para empezar limpio. Tus lecturas, rondas y progreso de preguntas no se tocan.</p>
        <div class="cta-row">
          <button class="btn" type="button" data-clear="yo"${dis(mine)}>Vaciar guardadas</button>
          <button class="btn" type="button" data-clear="fallo"${dis(fallos)}>Vaciar fallos</button>
          <button class="btn" type="button" data-clear="datos"${dis(nDatos)}>Borrar datos subrayados</button>
        </div>
      </section>`;
    bindTemaBar(T, true);
    app.querySelector("[data-back]").onclick = () => setView({ view: "todos" });
    app.querySelectorAll("[data-rec]").forEach(b => b.onclick = () => startRecordar(b.dataset.rec === "all" ? null : b.dataset.rec));
    app.querySelector("[data-rec-datos]").onclick = () => setView({ view: "datos", datosTema: null, datosFrom: "recordar", datoAll: false, datoShow: false });
    app.querySelectorAll("[data-clear]").forEach(b => b.onclick = () => {
      const k = b.dataset.clear;
      const what = { yo: "todas las preguntas guardadas", fallo: "la lista de fallos", datos: "todos los datos subrayados" }[k];
      if (!confirm(`¿Seguro que quieres borrar ${what}? No se puede deshacer.`)) return;
      const now = Date.now();
      if (k === "datos") for (const d of datosAll()) progress.datos[d.id] = { ...progress.datos[d.id], del: true, t: now };
      else for (const r of savedList(k)) unsave(r.id);
      save(); renderRecordar();
    });
  }

  // (16/11) «Caso del día · Recomendado por Ander»: ahora es un «caso que cae» con el búho y voz (Ander 16/11:
  // «eso quítalo y sustitúyelo por los nuevos casos con búho más audio»). El antiguo caso-dia.js queda sin uso.
  const CD_ASIG = CFG.prefix || "metodo";
  const diaN = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
  function cvDeHoy() {
    const L0 = window.CasosVoz?.lista(CD_ASIG) || [], conVoz = L0.filter(C => !C.mudo);
    const todos = conVoz.length ? conVoz : L0;  // solo los que tienen voz; si la asignatura no tiene ninguno (ORL, 19/11), los de leer
    if (!todos.length) return null;
    const hoy = diaN(), fijo = progress.cvDia?._hoy;
    if (fijo?.d === hoy) return window.CasosVoz.byId(fijo.id) || null;  // el mismo caso todo el día, aunque lo hagas
    const libres = todos.filter(C => !progress.cvDia?.[C.id]?.skip && !progress.casoVoz?.[C.id]?.done);
    const L = libres.length ? libres : todos;
    const C = L[hoy % L.length];
    (progress.cvDia ||= {})._hoy = { d: hoy, id: C.id, t: Date.now() };
    return C;
  }
  // (20/11/2026) Ander: «este tipo de recuadros yo lo quitaría». La tarjeta ya no se pinta en la portada; se deja la función por si vuelve.
  function casoDiaCard() {
    const C = cvDeHoy();
    if (!C || progress.cvDia?.[C.id]?.skip) return "";  // «No me interesa»: fuera hasta mañana
    const st = progress.casoVoz?.[C.id], t = temaById(C.tema);
    return `<section class="cd-home cd-cv enter ${st?.done ? "done" : ""}">
        <img class="cd-buho" src="${buhoSrc("cartel")}" alt="" draggable="false">
        <div><span class="kicker">⭐ ${EU ? "Anderrek gomendatua · Gaurko kasua" : "Recomendado por Ander · Caso del día"}</span><h3>${esc(C.corto)}</h3>
          <p>${st?.done ? (EU ? `Eginda: ${st.ok}/${st.n}. Nahi duzunean errepika dezakezu.` : `Hecho: ${st.ok}/${st.n}. Puedes repetirlo cuando quieras.`) : `${esc(C.titulo)}${t ? (EU ? ` · ${gaiaEU(esc(t.etiqueta))}` : ` · Tema ${esc(t.etiqueta)}`) : ""} · ${esc(C.caidas)}`}</p></div>
        <div class="cd-acts"><button class="cd-go" type="button" data-caso-dia>${st?.done ? (EU ? "Errepikatu" : "Repetir") : C.mudo ? (EU ? "📖 Irakurri kasua" : "📖 Leer el caso") : (EU ? "🎧 Entzun kasua" : "🎧 Escuchar el caso")} →</button>${st?.done ? "" : `<button class="cd-skip" type="button" data-caso-skip>${EU ? "Ez zait interesatzen" : "No me interesa"}</button>`}</div>
      </section>`;
  }
  // (16/11) «Casos que caen»: casos de examen narrados con voz y el búho (casos-voz.js + data/casos-voz.js)
  const casosVozDe = tema => (window.CasosVoz?.lista(CD_ASIG) || []).filter(c => c.tema === tema.id);
  // (16/11) La tarjeta «Casos clínicos» abre primero los casos narrados (con voz o sin voz) y debajo los de siempre (Ander 16/11)
  function openCasosHub(list, goOld) {
    const ids = new Set(list.map(t => t.id));
    const L = (window.CasosVoz?.lista(CD_ASIG) || []).filter(C => ids.has(C.tema)).sort((a, b) => (temaById(a.tema)?.numero || 0) - (temaById(b.tema)?.numero || 0));  // por orden de tema
    if (!L.length) return goOld();
    let voz = true;
    try { voz = JSON.parse(localStorage.getItem("cv-voz") ?? "true"); } catch (e) {}
    const nOld = casesN(list);
    const hayVoz = L.some(C => !C.mudo), todosCaidos = L.every(C => C.examenes?.length);  // (19/11) ORL: casos sin voz y no todos caídos
    if (!hayVoz) voz = false;
    const ov = document.createElement("div");
    ov.className = "cvhub-ov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true");
    const pinta = () => {
      ov.innerHTML = `<div class="cvhub">
        <button class="q-close dialog-x" type="button" data-x aria-label="Cerrar">×</button>
        <header><img src="${buhoSrc("cartel")}" alt="" draggable="false">
          <div><span class="kicker">🩺 ${EU ? "Kasu klinikoak" : "Casos clínicos"}</span>
          <h2>${todosCaidos ? (EU ? "Azterketan erortzen diren kasuak" : "Casos que caen") : (EU ? "Hontzaren kasu klinikoak" : "Casos clínicos con Hontza")}</h2>
          <p>${todosCaidos ? (EU ? "Azterketan erori direnak, pistak koloretan eta azterketako galderekin." : "Los que han caído en examen, con las pistas por colores y preguntas como las del examen.") : (EU ? "Erori direnak eta klasean edo apunteetan daudenak, pistak koloretan eta azterketako galderekin." : "Los que han caído y los que están en clase o en los apuntes, con las pistas por colores y preguntas como las del examen.")}</p></div></header>
        ${hayVoz ? `<div class="cvhub-modo" role="radiogroup">
          <button type="button" role="radio" aria-checked="${voz}" data-voz="1"${voz ? ' class="on"' : ""}>🎧 ${EU ? "Ahotsez" : "Con voz"}<small>${EU ? "Kontatu egiten dizute" : "Te lo cuentan y se va pintando"}</small></button>
          <button type="button" role="radio" aria-checked="${!voz}" data-voz="0"${voz ? "" : ' class="on"'}>📖 ${EU ? "Ahotsik gabe" : "Sin voz"}<small>${EU ? "Testu osoa, zure erritmoan" : "El texto entero, a tu ritmo"}</small></button>
        </div>` : ""}
        <div class="cvt-list">${L.map(C => {
          const st = progress.casoVoz?.[C.id], t = temaById(C.tema);
          return `<button type="button" class="cvt-item${st?.done ? " done" : ""}" data-caso-voz="${esc(C.id)}">
            <span class="cvt-tema">${t ? (EU ? `${gaiaEU(esc(t.etiqueta))}` : `Tema ${esc(t.etiqueta)}`) : ""}</span>
            <b>${esc(C.corto)}</b><small>${esc(C.titulo)} · ${esc(C.caidas)}</small>
            <span class="cvt-go">${st?.done ? `✓ ${st.ok}/${st.n} · ${EU ? "Errepikatu" : "Repetir"}` : voz && !C.mudo ? `▶ ${EU ? "Entzun" : "Escuchar"}` : `📖 ${EU ? "Irakurri" : "Leer"}`}</span></button>`;
        }).join("")}</div>
        ${nOld ? `<button type="button" class="cvhub-old" data-old>${EU ? `Beste ${nOld} kasuak, testean →` : `Los otros ${nOld} casos, en test →`}</button>` : ""}
      </div>`;
      ov.querySelector("[data-x]").onclick = cerrar;
      ov.querySelectorAll("[data-voz]").forEach(b => b.onclick = () => { voz = b.dataset.voz === "1"; try { localStorage.setItem("cv-voz", JSON.stringify(voz)); } catch (e) {} pinta(); });
      ov.querySelectorAll("[data-caso-voz]").forEach(b => b.onclick = () => { cerrar(); window.CasosVoz.open({ caso: window.CasosVoz.byId(b.dataset.casoVoz), voz, save: d => { (progress.casoVoz ||= {})[b.dataset.casoVoz] = d; save(); }, close: () => render() }); });
      ov.querySelector("[data-old]")?.addEventListener("click", () => { cerrar(); goOld(); });
    };
    const onKey = e => { if (e.key === "Escape") cerrar(); };
    function cerrar() { ov.remove(); document.removeEventListener("keydown", onKey); }
    ov.addEventListener("click", e => { if (e.target === ov) cerrar(); });
    document.addEventListener("keydown", onKey);
    pinta(); document.body.append(ov);
  }
  function openCasoVoz(C) {
    window.CasosVoz.open({ caso: C, save: d => { (progress.casoVoz ||= {})[C.id] = d; save(); }, close: () => render() });
  }
  function bindCasosVoz() {
    const pid = new URLSearchParams(location.search).get("casovoz"), PC = pid && window.CasosVoz?.byId(pid);
    if (PC && !bindCasosVoz.auto) { bindCasosVoz.auto = true; setTimeout(() => openCasoVoz(PC), 300); }
    app.querySelectorAll("[data-caso-voz]").forEach(b => b.addEventListener("click", () => openCasoVoz(window.CasosVoz.byId(b.dataset.casoVoz))));
  }
  // Sin portada automática: la tarjeta se queda arriba y el caso se abre al pulsar (Ander 16/11)
  function bindCasoDia() {
    app.querySelector("[data-caso-skip]")?.addEventListener("click", () => {
      const C = cvDeHoy(); if (!C) return;
      (progress.cvDia ||= {})[C.id] = { t: Date.now(), skip: true }; save(); render();
    });
    app.querySelector("[data-caso-dia]")?.addEventListener("click", () => { const C = cvDeHoy(); if (C) openCasoVoz(C); });
  }
  function renderHomeNew() {
    const tema = temaById(state.temaId);
    const all = itemsOfTema(tema);
    const deck = fichasDeck(tema);
    const nFichas = tema.familias.reduce((n, f) => n + f.fichas.length, 0);
    const fpos = fichasPos(tema);
    const fReads = Math.min(...tema.familias.filter(f => f.fichas.length).map(f => progress.fread?.[f.id] || 0));
    const lastExam = progress.exams.filter(e => e.tema === tema.id).slice(-1)[0];
    const photoCount = all.filter(isPhotoItem).length, caseCount = casesN([tema]), nVoz = casosVozDe(tema).length, trampaCount = all.filter(it => it.trampa).length, hardN = dificilCount(all, tema, false);
    const caDueN = casosOf(tema).filter(caDue).length;
    const ej = ejesOf(tema);
    const bloques = tablaBloques(tema);
    const nTablas = bloques.reduce((n, b) => n + b.tablas.length + (b.fam ? 1 : 0), 0);
    // Progreso del tema (portada 12/11): diapositivas leídas, fichas vistas y preguntas dominadas
    const sdeck = window.ESTUDIO.diapos[tema.id];
    const sTot = sdeck ? sdeck.slides.length : 0, rr = sdeck ? readOf(tema) : {};
    const sSeen = sdeck && rr.t ? Math.min(sTot, (rr.max || 0) + 1) : 0;
    const famsF = tema.familias.filter(f => f.fichas.length);
    const fSeen = Math.min(nFichas, Math.max(fpos, famsF.filter(f => progress.fread?.[f.id]).reduce((n, f) => n + f.fichas.length, 0)));
    const mastered = all.filter(it => level(it.id) >= 3).length, dueN = all.filter(it => isDue(it.id)).length;
    const pctQ = all.length ? Math.round(mastered / all.length * 100) : null;
    const ringP = pctQ ?? (sTot ? Math.round(sSeen / sTot * 100) : 0);
    // Dónde estás: primero leer, luego fichas, luego preguntas
    const aqui = sdeck && sSeen < sTot ? "slides" : deck.length && fReads < 1 ? "fichas" : all.length ? "preg" : sdeck ? "slides" : null;
    const here = k => aqui === k ? `<span class="here-badge">${EU_T ? "Hemen zaude" : "Estás aquí"}</span>` : "";
    const ctaTxt = aqui === "slides" ? (sSeen ? (EU_T ? `Jarraitu: ${Math.min((rr.last || 0) + 1, sTot)}. diapositiba` : `Seguir: diapositiva ${Math.min((rr.last || 0) + 1, sTot)}`) : (EU_T ? "Hasi irakurtzen" : "Empezar a leer"))
      : aqui === "fichas" ? (fpos ? (EU_T ? `Jarraitu fitxekin · ${fpos + 1}/${deck.length}` : `Seguir con las fichas · ${fpos + 1}/${deck.length}`) : (EU_T ? "Ireki fitxak" : "Abrir fichas"))
      : (EU_T ? "Praktikatu" : "Practicar");
    const hstat = (n, tot, lab) => `<div class="hs"><b>${n} <span>/ ${tot}</span></b><span class="hs-bar"><i style="--w:${tot ? Math.round(n / tot * 100) : 0}%"></i></span><small>${lab}</small></div>`;
    const heroHtml = `<section class="hero hero-tema enter">
        <div class="ht-main">
          <span class="kicker">${esc(EU_T && !CFG.kicker ? (CUR ? CUR.kicker(CURSO, true) : "Galdakao · Medikuntza 4.") : KICK)} · ${esc(SUBJECT)}</span>
          <h1>${EU_T ? `${gaiaEU(tema.etiqueta)}` : `Tema ${tema.etiqueta}`}: ${esc(tema.titulo)}</h1>
          ${HIDX && tema.hospTitulos?.length ? `<p class="hosp-nota">📍 ${esc(CUR.hospitales[HOSP].n)}: ${tema.hospTitulos.map(([et, tit]) => `<b>${esc(/^PA/.test(et) ? et : (EU_T ? gaiaEU(et) : `tema ${et}`))}</b> ${esc(tit)}`).join(" · ")}</p>` : ""}
          <p>${CFG.homeNote || (EU_T ? `Irakurri diapositibak${resumenOf(tema) ? ", alderatu dena taula batean" : bloques.length ? ", alderatu tauletan" : ""}, errepasatu fitxak eta entrenatu galderekin.` : `Lee las diapositivas${resumenOf(tema) ? ", compáralo todo en una tabla" : bloques.length ? ", compara en tablas" : ""}, repasa las fichas y entrénate con preguntas.`)}</p>
        </div>
        <div class="ht-ring" style="--p:${ringP}"><div><b>${ringP}%</b><small>${pctQ != null ? (EU_T ? "menderatuta" : "dominado") : (EU_T ? "irakurrita" : "leído")}</small></div></div>
        <div class="ht-stats">
          ${sdeck ? hstat(sSeen, sTot, EU_T ? "diapositiba irakurrita" : "diapositivas leídas") : ""}
          ${deck.length ? hstat(fSeen, nFichas, EU_T ? "fitxa ikusita" : "fichas vistas") : ""}
          ${all.length ? hstat(mastered, all.length, EU_T ? "galdera menderatuta" : "preguntas dominadas") : ""}
          ${aqui ? `<div class="ht-cta"><button class="btn ht-go" type="button" data-hero-go>${ctaTxt} →</button>${all.length && aqui !== "preg" ? `<button class="btn ht-glass" type="button" data-mix-2>${ico("target")}${EU_T ? "Praktikatu" : "Practicar"}</button>` : ""}</div>` : ""}
        </div>
      </section>`;
    // (26/11) Ander: «yo quitaría lo de los pasos»: sin «Paso N ·», solo el nombre
    const stepTxt = (es, eu) => EU_T ? eu : es;
    const fichasHtml = deck.length ? `<section class="step-card step-new tone-mint ${aqui === "fichas" ? "is-here" : ""} enter">${here("fichas")}
        <span class="step-ico" aria-hidden="true">${ico("cards")}</span>
        <div class="step-info"><span class="kicker">${stepTxt("Fichas", "Fitxak")}</span><h3>${EU_T ? "Gaiaren fitxak" : "Fichas del tema"}</h3>
          <p class="muted">${CFG.homeTxt?.fichas ? CFG.homeTxt.fichas(nFichas, tema.familias.length) : EU_T ? `${nFichas} fitxa ${tema.familias.length} bloketan, bata bestearen atzetik: bloke bakoitzaren logika eta gaixotasun bakoitzaren funtsezkoa.` : `${nFichas} fichas en ${tema.familias.length} bloques, una detrás de otra: la lógica de cada bloque y cada enfermedad con lo esencial.`}${fReads ? ` <b class="read-n">🗂 ${EU_T ? `Osorik irakurrita: ${fReads} aldiz` : `Leídas ${fReads} ${fReads === 1 ? "vez" : "veces"} enteras`}</b>` : ""}</p>
          <div class="prog"><span class="bar"><i style="--w:${nFichas ? Math.round(fSeen / nFichas * 100) : 0}%"></i></span>${fSeen} / ${nFichas}</div>
          <div class="fam-jump">${tema.familias.map(f => `<button type="button" class="fam-chip ${progress.fread?.[f.id] ? "done" : ""}" style="--fc:${COLORS[f.color]}" data-fj="${deck.findIndex(x => x.fam === f)}">${progress.fread?.[f.id] ? "✓ " : ""}${esc(f.nombre)}</button>`).join("")}</div>
        </div>
        <div class="step-cta">
          <button class="btn big primary" type="button" data-fichas-all>${fpos > 0 ? `${EU_T ? "Jarraitu" : "Seguir"} · ${fpos + 1}/${deck.length}` : (EU_T ? "Ireki fitxak" : "Abrir fichas")} →</button>
          ${fpos > 0 ? `<button class="btn ghost" type="button" data-fichas-start>${EU_T ? "Hasieratik" : "Desde el principio"}</button>` : ""}
        </div>
      </section>` : "";
    // (26/11) Ander: «lo mejor es dejar todo el tema en una tabla, que está más currado». Con tabla del tema, el paso 3 solo la abre;
    // sin ella, siguen las tablas por bloques.
    const RS = resumenOf(tema), rsN = RS ? RS.grupos.reduce((k, g) => k + g.filas.length, 0) : 0;
    const tablasHtml = RS ? `<section class="step-card step-new tone-lilac enter">
        <span class="step-ico" aria-hidden="true">${ico("table")}</span>
        <div class="step-info"><span class="kicker">${stepTxt("Tablas", "Taulak")}</span><h3>${RL().t}</h3>
          <p class="muted">${rsU(RS) ? (EU_T ? `${rsN} ${rsU(RS)} ${RS.grupos.length} taldetan, aurrez aurre. Estali gelaxkak edo zutabeak eta bete buruz.` : `${rsN} ${rsU(RS)} en ${RS.grupos.length} grupos, cara a cara. Tapa casillas o columnas y rellénalas de memoria.`) : EU_T ? `${rsN} gaixotasun ${RS.grupos.length} taldetan, bakoitza besteetatik bereizten duenarekin. Estali gelaxkak edo zutabeak eta bete buruz.` : `${rsN} enfermedades en ${RS.grupos.length} grupos, cada una con lo que la distingue de las demás. Tapa casillas o columnas y rellénalas de memoria.`}</p>
        </div>
        <div class="step-cta"><button class="btn big primary lilac" type="button" data-resumen><span aria-hidden="true">🗺️</span> ${EU_T ? "Ireki taula" : "Abrir la tabla"} →</button></div>
      </section>` : bloques.length ? `<section class="step-card step-new tone-lilac enter">
        <span class="step-ico" aria-hidden="true">${ico("table")}</span>
        <div class="step-info"><span class="kicker">${stepTxt("Tablas", "Taulak")}</span><h3>${EU_T ? "Alderatu antzekoak" : "Compara lo que se parece"}</h3>
          <p class="muted">${CFG.homeTxt?.tablas ? CFG.homeTxt.tablas(nTablas, bloques.length) : EU_T ? `${nTablas} taula ${bloques.length} bloketan: talde bereko gaixotasunak aurrez aurre. Estali gelaxkak edo zutabeak eta bete buruz.` : `${nTablas} ${nTablas === 1 ? "tabla" : "tablas"} en ${bloques.length} ${bloques.length === 1 ? "bloque" : "bloques"}: enfermedades del mismo grupo cara a cara. Tapa casillas o columnas y rellénalas de memoria.`}</p>
        </div>
        <div class="step-cta"><button class="btn big primary lilac" type="button" data-tablas>${EU_T ? "Ireki taulak" : "Abrir tablas"} →</button>${resumenOf(tema) ? `<button class="btn big rs-cta" type="button" data-resumen><span aria-hidden="true">🗺️</span> ${RL().t} →</button>` : ""}</div>
      </section>` : "";
    const photoItems = all.filter(isPhotoItem), photoM = photoItems.filter(it => level(it.id) >= 3).length;
    const trampas = all.filter(it => it.trampa), caught = trampas.filter(it => (progress.items[it.id]?.ok || 0) > 0).length;
    const pct = (n, t) => t ? Math.round(n / t * 100) : 0;
    const pasT = pasadosTema(tema), pasOk = pasT.filter(it => (progress.items[it.id]?.ok || 0) > 0).length;
    const pasAnos = (window.ESTUDIO.pasados || []).filter(x => x.id !== "mir" && x.id !== "clase").map(x => [pasadoCorto(x.titulo), pasT.filter(it => it.anos.includes(x.titulo)).length]).filter(([, n]) => n);
    const pasHtml = pasT.length ? stile("data-pasados-tema", "📜", EU_T ? "Beste urteetako azterketak" : "Exámenes de otros años",
      `${EU_T ? `Gai honetako ${pasT.length} galdera, irten ziren bezala eta azalpenarekin` : `${pasT.length} ${pasT.length === 1 ? "pregunta" : "preguntas"} de este tema tal cual salieron, con su explicación`}<span class="pas-anos">${pasAnos.map(([t, n]) => `<i>${esc(t)} · ${n}</i>`).join("")}</span>`,
      "#9a5b2e", { txt: `${pasOk} / ${pasT.length} ${EU_T ? "asmatuta" : "acertadas"}`, p: pct(pasOk, pasT.length) }).replace('class="stile ', 'class="stile stile-pasados ') : "";
    const pregHtml = all.length ? `<section class="step-card step-new tone-amber ${aqui === "preg" ? "is-here" : ""} enter">${here("preg")}
        <span class="step-ico" aria-hidden="true">${ico("ask")}</span>
        <div class="step-info"><span class="kicker">${stepTxt("Preguntas", "Galderak")}</span><h3>${EU_T ? "Entrenatu galderekin" : "Entrénate con preguntas"}</h3>
          <div class="solid-tiles st-modes con-tests${pasT.length ? " con-pasados" : ""}">
            ${stile("data-mix", "target", EU_T ? "Askotariko praktika" : "Práctica variada", `<span class="pv-fmt">${EU_T ? "Testa, idatzi, egia ala gezurra, lotu, hutsuneak eta taulak" : "Test, escribir, verdadero o falso, une, huecos y tablas"}</span>${practiceLabel(tema, all)}`, "#e07a1f", { txt: EU_T ? `${mastered} menderatuta · ${dueN} gaur errepasatzeko` : `${mastered} dominadas · ${dueN} para repasar hoy`, p: pct(mastered, all.length) }, true)}
            ${stile("data-tests", "repeat", EU_T ? "Test amaigabeak" : "Tests sin fin", CFG.homeTxt?.tests ? CFG.homeTxt.tests : EU_T ? `Test galderak bakarrik, geldialdirik gabe: kasu klinikoak${pasT.length ? " eta beste urteetako azterketakoak" : ""} ere bai` : `Solo preguntas tipo test, sin parar: también ${KASU_N.toLowerCase()}${pasT.length ? " y de exámenes de otros años" : ""}`, "#3558d6", { txt: EU_T ? `${all.length + pasT.length} galdera` : `${all.length + pasT.length} preguntas` }).replace('class="stile ', 'class="stile stile-tests ')}
            ${hardN ? stile("data-dificil", "flame", EU_T ? "Modu zaila" : "Modo difícil", hayChungos() ? (CFG.dificilSub || (EU_T ? "Ahaztu ohi diren datu zailak eta benetako azterketa-galderak · 5 aukera" : "Datos chungos que se olvidan y preguntas de examen reales · 5 opciones"))
              : EU_T ? `Tranpak, kasuak eta azterketakoak${(window.ESTUDIO.pasados || []).length ? " (beste urteetakoak ere)" : ""}` : `Solo trampas, casos y de examen${(window.ESTUDIO.pasados || []).length ? " (también de otros años)" : ""}`, "#c2410c", { txt: EU_T ? `${Math.min(30, hardN)} txandako` : `${Math.min(30, hardN)} por ronda` }) : ""}
            ${hayDesa() && desaItems([tema]).length ? stile("data-desa", "✍️", DESA_T.t, EU ? "Zure hitzekin erantzun, idatziz edo hitz eginez 🎤; esan dituzun gako-ideiak markatzen dira" : "Responde con tus palabras, escribiendo o hablando 🎤; se marcan las ideas clave que has dicho", "#0f766e", { txt: EU ? `${desaItems([tema]).filter(it => level(it.id) >= 2).length} / ${desaItems([tema]).length} menderatuta · 10 txanda bakoitzeko` : `${desaItems([tema]).filter(it => level(it.id) >= 2).length} / ${desaItems([tema]).length} dominadas · 10 por ronda` }) : ""}
            ${stile("data-exam", "exam", EU_T ? "Azterketa" : "Examen", EU_T ? "20 galdera, notarekin" : "20 preguntas con nota", "#2f7fc4", lastExam ? { txt: `${EU_T ? "Azken nota" : "Última nota"}: ${String(lastExam.nota).replace(".", ",")}` } : null)}
            ${photoCount ? stile("data-photos", "camera", EU_T ? "Argazki-testa" : "Test de fotos", EU_T ? `${photoCount} argazki · aukeratu zer den` : `${photoCount} fotos · elige qué es`, "#d9485f", { txt: `${photoM} / ${photoItems.length}`, p: pct(photoM, photoItems.length) }) : ""}
            ${caseCount || nVoz ? (nVoz ? conBuho : x => x)(stile("data-cases", "steth", EU_T ? "Kasu klinikoak" : "Casos clínicos", EU_T ? `${caseCount} kasu, datu gakoak margotuta: diagnostikoa, kausa, probak eta tratamendua` : nVoz ? `${nVoz} ${nVoz > 1 ? "casos que caen" : "caso que cae"}${caseCount ? ` y ${caseCount} casos con los datos clave pintados` : ""}` : `${caseCount} casos con los datos clave pintados: diagnóstico, causa, pruebas y tratamiento`, "#7a5fd3", caDueN ? { txt: EU_T ? `${caDueN} errepasatzeko` : `${caDueN} para repasar` } : null)) : ""}
            ${trampaCount ? stile("data-trampas", "trap", EU_T ? "Tranpa-galderak" : "Preguntas trampa", EU_T ? `${trampaCount} harrapatzeko: faltsua, salbuespenak, nahasten dena` : `${trampaCount} a pillar: la falsa, excepciones, lo que se confunde`, "#b23a48", { txt: `${caught} / ${trampaCount} ${EU_T ? "harrapatuta" : "pilladas"}`, p: pct(caught, trampaCount) }) : ""}
            ${pasHtml}
          </div>
        </div>
      </section>` : "";
    const entrenaHtml = ej ? `<section class="step-card tone-blue enter">
        <span class="step-ico" aria-hidden="true">🧠</span>
        <div class="step-info"><span class="kicker">Entrenadores del tema</span><h3>Lo que más cuesta, por separado</h3>
          <div class="solid-tiles">${TRAINERS.filter(tr => trainerItems(tr.id, [tema]).length).map(tr => stile(`data-trainer="${tr.id}"`, tr.ico, tr.name, tr.sub, tr.solid)).join("")}</div>
        </div>
      </section>` : "";
    const datosHtml = datosCard(tema), datosVacia = datosHtml.includes("datos-empty");
    app.innerHTML = `
      ${temaBar(tema)}
      ${navHola()}
      ${heroHtml}
      ${datosVacia ? "" : datosHtml}
      ${leccionCard(tema)}
      ${slidesCard(tema, aqui)}
      ${tablasHtml}
      ${fichasHtml}
      ${pregHtml}
      ${entrenaHtml}
      ${mapaBuhoCard(tema)}
      ${!all.length && !deck.length ? (EU ? `<div class="soon"><b>Gai honek diapositibak bakarrik ditu.</b> Irakurri gai osoa diapositibetan.</div>` : `<div class="soon"><b>Fichas y preguntas en preparación.</b> De momento puedes leer el tema completo en diapositivas.</div>`) : ""}
      ${datosVacia ? datosHtml : ""}
      <p class="hint" style="margin-top:22px">${legend()}</p>`;
    bindTemaBar(tema);
    bindCasoDia();
    bindCasosVoz();
    const on = (sel, fn) => app.querySelector(sel)?.addEventListener("click", fn);
    on("[data-slides]", () => openSlides(tema));
    on("[data-leccion]", () => openLeccion(tema));
    on("[data-grano]", () => openGrano(tema));
    on("[data-mapa]", () => openMapa(tema));
    on("[data-buho]", () => openBuho(tema));
    on("[data-slides-start]", () => openSlides(tema, 0));
    on("[data-datos]", () => setView({ view: "datos", datosTema: tema.id, datosFrom: "home", datoAll: false, datoShow: false }));
    on("[data-fichas-all]", () => setView({ view: "fichas", fx: fpos, famsCounted: new Set() }));
    on("[data-fichas-start]", () => setView({ view: "fichas", fx: 0, famsCounted: new Set() }));
    app.querySelectorAll("[data-fj]").forEach(b => b.onclick = () => setView({ view: "fichas", fx: Number(b.dataset.fj), famsCounted: new Set() }));
    on("[data-tablas]", () => setView({ view: "tablas" }));
    on("[data-resumen]", () => setView({ view: "resumen" }));
    on("[data-mix]", () => startSession(tema, null, "all"));
    on("[data-mix-2]", () => startSession(tema, null, "all"));
    on("[data-tests]", () => startSession(tema, null, "endless", null, false, "test"));
    on("[data-hero-go]", () => aqui === "slides" ? openSlides(tema) : aqui === "fichas" ? setView({ view: "fichas", fx: fpos, famsCounted: new Set() }) : startSession(tema, null, "all"));
    on("[data-exam]", () => startSession(tema, null, "exam"));
    on("[data-photos]", () => startSession(tema, null, "photos"));
    on("[data-flash]", () => startSession(tema, null, "flash"));
    on("[data-cases]", () => openCasosHub([tema], () => openCases([tema], "tema", tema, false)));
    on("[data-trampas]", () => startSession(tema, null, "trampas"));
    on("[data-dificil]", () => startSession(tema, null, "dificil"));
    on("[data-desa]", () => startSession(tema, null, "desarrollo"));
    on("[data-pasados-tema]", () => startSession(tema, null, "pasados"));
    app.querySelectorAll("[data-trainer]").forEach(b => b.onclick = () => startTrainer(b.dataset.trainer, [tema]));
  }

  // Todas las fichas del tema seguidas, bloque a bloque (sin preguntas mezcladas)
  function fichasDeck(tema) {
    const list = [];
    if (CFG.noFichas) return list;
    tema.familias.forEach((fam, b) => {
      if (fam.fichas.length) fam.fichas.forEach((f, k) => list.push({ fam, b, f, k, first: k === 0, lastOfFam: k === fam.fichas.length - 1 }));
      else if (fam.logica || fam.datos?.length) list.push({ fam, b, f: null, k: 0, first: true, lastOfFam: true });
    });
    return list;
  }
  const fposKey = t => KEY("fpos-" + t.id);
  function fichasPos(t) { try { return Number(localStorage.getItem(fposKey(t))) || 0; } catch { return 0; } }

  function renderFichasAll() {
    const tema = temaById(state.temaId);
    const list = fichasDeck(tema);
    const i = Math.min(Math.max(0, state.fx || 0), list.length - 1);
    const { fam, b, f, k, first, lastOfFam } = list[i];
    const fc = COLORS[fam.color];
    const last = i === list.length - 1;
    try { localStorage.setItem(fposKey(tema), String(last ? 0 : i)); } catch { /* sin almacenamiento */ }
    if (state.fichaSeen !== `all:${tema.id}:${i}`) {
      state.fichaSeen = `all:${tema.id}:${i}`; logAct("f"); logAct("tm", tema.id);
      state.famsCounted = state.famsCounted || new Set();
      if (lastOfFam && !state.famsCounted.has(fam.id)) {
        state.famsCounted.add(fam.id);
        progress.fread = progress.fread || {};
        progress.fread[fam.id] = (progress.fread[fam.id] || 0) + 1;
        logAct("fm", fam.id);
      }
      save();
    }
    const blocks = tema.familias.filter(x => list.some(y => y.fam === x));
    const datos = first && fam.datos?.length ? `<div class="comun">${fam.datos.map(([q, a]) => `<div><b>${esc(q)}</b>${rich(a, false)}</div>`).join("")}</div>` : "";
    const photos = f ? verFotos(f).map(n => `<img src="${tema.img(n)}" alt="${esc(f.nombre)}" data-zoom loading="lazy">`).join("") : "";
    app.innerHTML = `
      <div class="deck-top fx-top" style="--fc:${fc}">
        <button class="back" type="button" data-home style="margin:0">← Tema ${tema.etiqueta}</button>
        <label class="fx-jump"><span class="sr-only">Ir al bloque</span><select data-fx-jump>${blocks.map(x => `<option value="${list.findIndex(y => y.fam === x)}" ${x === fam ? "selected" : ""}>${esc(x.nombre)}</option>`).join("")}</select></label>
        <span class="fx-count">${i + 1}/${list.length}</span>
      </div>
      <div class="bar fx-bar"><i style="--w:${Math.round((i + 1) / list.length * 100)}%"></i></div>
      ${first ? `<section class="fam-intro enter" style="--fc:${fc}">
        <div class="speak-row"><span class="kicker">Bloque ${blocks.indexOf(fam) + 1} de ${blocks.length}${fam.fichas.length ? ` · ${fam.fichas.length} ${fam.fichas.length === 1 ? "ficha" : "fichas"}` : ""}</span>${f ? "" : speakButton()}</div>
        <h2>${esc(fam.nombre)}</h2>
        ${fam.agente ? `<span class="muted"><em>${esc(fam.agente)}</em></span>` : ""}
        ${fam.logica ? `<p class="logic-text">${rich(fam.logica)}</p>` : ""}
        ${fam.examen ? `<div class="note exam"><b>Examen.</b> ${esc(fam.examen)}</div>` : ""}
        ${datos}
      </section>` : ""}
      ${f ? `<article class="ficha enter" style="--fc:${fc}">
        <div class="speak-row"><span class="chip">${esc(fam.nombre)} · ${k + 1}/${fam.fichas.length}</span>${speakButton()}</div>
        <h2>${esc(f.nombre)}</h2>
        <div class="ficha-body ${photos ? "has-photo" : ""}">
          <div class="fields">${fieldsHtml(f)}</div>
          ${photos ? `<div class="photos">${photos}</div>` : ""}
        </div>
        ${f.logica ? `<div class="note why"><b>Lógica.</b> ${rich(f.logica, false)}</div>` : ""}
        ${f.examen ? `<div class="note exam"><b>Examen.</b> ${esc(f.examen)}</div>` : ""}
        ${pacBoton(tema, f)}
      </article>` : ""}
      <div class="nav-row">
        <button class="btn" type="button" data-prev ${i === 0 ? "disabled" : ""}>← Anterior</button>
        ${last ? `<button class="btn primary" type="button" data-start>Practicar el tema →</button>`
               : `<button class="btn primary" type="button" data-next>Siguiente →</button>`}
      </div>
      <p class="hint">Teclado: ← →${lastOfFam && !last ? ` · lo siguiente: ${esc(list[i + 1].fam.nombre)}` : ""}</p>`;
    const go = d => { const n = i + d; if (n >= 0 && n < list.length) setView({ fx: n }); };
    const finish = () => { tema.familias.forEach(markLearned); startSession(tema, null, "all"); };
    app.querySelector("[data-home]").onclick = () => setView({ view: "home" });
    app.querySelector("[data-fx-jump]").onchange = e => setView({ fx: Number(e.target.value) });
    app.querySelector("[data-prev]").onclick = () => go(-1);
    app.querySelector("[data-next]")?.addEventListener("click", () => go(1));
    app.querySelector("[data-start]")?.addEventListener("click", finish);
    app.querySelector("[data-paciente]")?.addEventListener("click", () => setView({ view: "paciente", famId: fam.id, fi: k, pacFrom: "fichas" }));
    bindZoom();
    const fieldKeys = f ? Object.keys(LABELS).filter(x => f[x]) : [];
    bindSpeak(app, () => [
      ...(first && fam.logica ? [{ el: app.querySelector(".fam-intro .logic-text"), text: `${fam.nombre}. ${fam.logica}` }] : []),
      ...(f ? [{ el: app.querySelector(".ficha h2"), text: f.nombre },
        ...[...app.querySelectorAll(".ficha .field")].map((el, x) => ({ el, text: `${LABELS[fieldKeys[x]]}. ${f[fieldKeys[x]]}` }))] : [])
    ].filter(x => x.el), true);
    keyHandler = e => {
      if (e.target.closest?.("select")) return;
      if (e.key === " ") { e.preventDefault(); app.querySelector("[data-speak]")?.click(); }
      if (e.key === "ArrowRight") last ? finish() : go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
  }

  // «Hoy» (meta diaria y repasos de toda la asignatura): en Derma va en la Vista global
  function hoyPanel() {
    const done = doneToday(), goal = progress.goal, streak = dayStreak(), days = daysToExam();
    const everything = temas.flatMap(t => itemsOfTema(t));
    const remaining = everything.filter(it => level(it.id) < 3).length;
    const dueAll = everything.filter(it => isDue(it.id)).length;
    const tomorrow = new Date(); tomorrow.setHours(24, 0, 0, 0);
    const dueTomorrow = everything.filter(it => { const d = progress.items[it.id]?.due; return d && d > Date.now() && d < tomorrow.getTime() + DAY; }).length;
    const ring = Math.min(100, Math.round(done / goal * 100));
    const perDay = days > 0 ? Math.ceil(remaining / days) : null;
    const examLine = days === null ? `<span class="muted">Pon la fecha y te digo cuánto estudiar al día</span>`
      : days < 0 ? `<span class="muted">La fecha ya ha pasado</span>`
      : `<b>${days}</b> ${days === 1 ? "día" : "días"}${perDay ? ` · unas <b>${perDay}</b> preguntas nuevas al día` : ""}`;
    return `<section class="dash-hoy enter">
        <div class="ring ${done >= goal ? "met" : ""}" style="--p:${ring}"><b>${done}</b><span>/${goal}</span></div>
        <div class="hoy-main">
          <span class="kicker">Hoy · todos los temas</span>
          <h2>${done >= goal ? "¡Meta de hoy cumplida! 🎉" : `Te faltan <span>${goal - done}</span> preguntas para tu meta`}</h2>
          <div class="hoy-meta">
            <span class="chip-soft">🔥 <b>${streak}</b> ${streak === 1 ? "día" : "días"} de racha</span>
            <label class="chip-soft">🎯 Meta <select data-goal>${[15, 30, 50, 80, 120].map(g => `<option value="${g}" ${g === goal ? "selected" : ""}>${g}</option>`).join("")}</select></label>
            <label class="chip-soft">📅 Examen <input type="date" data-exam-date value="${esc(progress.examDate)}"></label>
          </div>
          <p class="hoy-exam">${examLine}</p>
        </div>
        <div class="hoy-cta">
          <button class="btn ${dueAll ? "fun-test" : "primary"} big" type="button" data-hoy-go>${dueAll ? `Repasar ahora <span class="count-pill">${dueAll}</span>` : "Practicar un tema →"}</button>
          <span class="muted small">${dueAll ? `Repasos de todos los temas` : "No tienes repasos pendientes"} · mañana <b>${dueTomorrow}</b></span>
        </div>
      </section>`;
  }
  function bindHoy(tema) {
    app.querySelector("[data-hoy-go]")?.addEventListener("click", () => {
      if (temas.some(t => itemsOfTema(t).some(it => isDue(it.id)))) startSession(tema, null, "review", null, true);
      else setView({ view: "home" });
    });
    app.querySelector("[data-goal]")?.addEventListener("change", e => { progress.goal = Number(e.target.value); progress.settingsT = Date.now(); save(); updateDaily(false); render(); });
    app.querySelector("[data-exam-date]")?.addEventListener("change", e => { progress.examDate = e.target.value; progress.settingsT = Date.now(); save(); render(); });
  }


  // ---------- Tablas por grupo y entrenadores (tratamientos, datos estrella, quién y dónde, diferencias) ----------
  // Los datos salen de data/temaN-ejes.js: tablas [{titulo, cols, filas:[{nombre, celdas}]}] y enf [{nombre, grupo, tto, farmacos, quien, donde, geo, estrella}]
  // Bloques de tablas: las de data/temaN-ejes.js (por su campo bloque: id de familia o un nombre propio)
  // y, en cada familia con 2+ fichas, la comparativa automática de sus fichas
  function tablaBloques(tema) {
    const tablas = ejesOf(tema)?.tablas || [];
    const famIds = new Set(tema.familias.map(f => f.id));
    const out = [];
    tablas.forEach((tb, k) => {
      if (famIds.has(tb.bloque)) return;
      const name = tb.bloque || "Tablas del tema";
      let b = out.find(x => x.key === name);
      if (!b) out.push(b = { key: name, name, color: COLORS.lilac, tablas: [], fam: null });
      b.tablas.push(k);
    });
    tema.familias.forEach(f => {
      const own = tablas.map((tb, k) => tb.bloque === f.id ? k : -1).filter(k => k >= 0);
      const auto = f.fichas.length > 1 && sharedFields(f.fichas).length > 0;
      if (own.length || auto) out.push({ key: f.id, name: f.nombre, color: COLORS[f.color] || COLORS.lilac, tablas: own, fam: auto ? f : null });
    });
    return out;
  }
  function bloqueTables(tema, b) {
    const ej = ejesOf(tema);
    const list = b.tablas.map(k => { const tb = ej.tablas[k]; return { k, title: tb.titulo, nota: tb.nota, cols: tb.cols, rows: tb.filas.map(r => ({ name: r.nombre, cells: r.celdas })) }; });
    if (b.fam) {
      const fields = sharedFields(b.fam.fichas);
      list.push({ k: null, title: b.tablas.length ? "Las fichas del bloque, cara a cara" : "Las fichas, cara a cara", cols: fields.map(k => LABELS[k]), rows: b.fam.fichas.map(f => ({ name: f.nombre, cells: fields.map(k => f[k] || "") })) });
    }
    return list;
  }

  function renderTablas() {
    const tema = temaById(state.temaId);
    const bl = tablaBloques(tema);
    app.innerHTML = `
      <button class="back" type="button" data-home>← Tema ${tema.etiqueta}</button>
      <section class="fam-head enter"><span class="kicker">Tablas · Tema ${tema.etiqueta}</span><h1>Compara lo que se parece</h1>
        <span class="muted">Elige un bloque y te salen todas sus tablas juntas.</span></section>
      ${resumenBtn(tema, "rs-feat")}
      <div class="tb-blocks">${bl.map((b, i) => {
        const nt = b.tablas.length + (b.fam ? 1 : 0);
        const ne = new Set(bloqueTables(tema, b).flatMap(t => t.rows.map(r => r.name))).size;
        return `<button class="tb-block enter" type="button" style="--fc:${b.color}" data-tb="${i}"><span class="tb-ico" aria-hidden="true">▦</span><span class="tb-txt"><b>${esc(b.name)}</b><span>${nt} ${nt === 1 ? "tabla" : "tablas"} · ${ne} enfermedades</span></span><i aria-hidden="true">→</i></button>`;
      }).join("")}</div>`;
    app.querySelector("[data-home]").onclick = () => setView({ view: "home" });
    app.querySelectorAll("[data-tb]").forEach(btn => btn.onclick = () => setView({ view: "tablasB", tbKey: bl[Number(btn.dataset.tb)].key }));
    app.querySelector("[data-resumen]")?.addEventListener("click", () => setView({ view: "resumen" }));
  }

  // (15/11) «Todo el tema en una tabla» (data/resumen-temas.js): una fila por enfermedad, agrupadas por bloque
  const resumenOf = tema => tema && window.ESTUDIO_RESUMEN?.[tema.id];
  // (02/12) Temas sin enfermedades: u = ["técnicas", "teknika"] (qué son las filas) y col = ["Técnica", "Teknika"] (1.ª columna)
  const rsU = R => R?.u ? (EU_T ? R.u[1] : R.u[0]) : null, rsCol0 = R => R?.col ? (EU_T ? R.col[1] : R.col[0]) : null;
  const RL = () => EU_T ? { t: "Gai osoa taula batean", sub: (n, g) => `${n} gaixotasun ${g} taldetan, bakoitza bereizten duenarekin`, fin: "Amaierara iritsi zara: errepasatu gai osoa taula batean", finSub: "Gaixotasun bakoitza errenkada batean, besteetatik bereizten duenarekin", kick: e => `Gai osoa taula batean · ${gaiaEU(e)}`, enf: "gaixotasun", gr: "talde", dat: "datu bakoitzeko", help: "Estali gelaxka bat edo zutabe bat eta esan buruz. Sakatu gaixotasun bat bere diapositibara joateko.", all: "Guztiak", hide: "Dena estali", show: "Dena erakutsi", rnd: "Erdia ausaz estali", dist: "⚡ Bereizten duena estali", pGr: "Taldeak", pTap: "Estali", sNada: "Ezer ez", sTodo: "Dena", sMitad: "Erdia", sDist: "⚡ Bereizten duena", col: "Gaixotasuna", colT: "Zutabea estali edo erakutsi", back: e => `← ${gaiaEU(e)}` }
    : { t: "Todo el tema en una tabla", sub: (n, g) => `${n} enfermedades en ${g} grupos, con lo que distingue a cada una`, fin: "Has llegado al final: repasa todo el tema en una tabla", finSub: "Cada enfermedad en una fila, con lo que la distingue de las demás", kick: e => `Todo el tema en una tabla · Tema ${e}`, enf: "enfermedades", gr: "grupos", dat: "datos de cada una", help: "Tapa una casilla o una columna y dila de memoria. Toca una enfermedad para ir a su diapositiva.", all: "Todas", hide: "Tapar todo", show: "Mostrar todo", rnd: "Tapar la mitad al azar", dist: "⚡ Tapar lo que la distingue", pGr: "Grupos", pTap: "Tapar", sNada: "Nada", sTodo: "Todo", sMitad: "La mitad", sDist: "⚡ Lo que la distingue", col: "Enfermedad", colT: "Tapar o destapar la columna", back: e => `← Tema ${e}` };
  function resumenBtn(tema, cls = "") {
    const R = resumenOf(tema);
    if (!R) return "";
    const n = R.grupos.reduce((k, g) => k + g.filas.length, 0);
    return `<button class="rs-btn ${cls} enter" type="button" data-resumen><span class="rs-ico" aria-hidden="true">🗺️</span><span class="rs-btxt"><b>${RL().t}</b><span>${rsU(R) ? (EU_T ? `${n} ${rsU(R)} ${R.grupos.length} taldetan` : `${n} ${rsU(R)} en ${R.grupos.length} grupos`) : RL().sub(n, R.grupos.length)}</span></span><i aria-hidden="true">→</i></button>`;
  }
  // Color e icono de cada columna = el de su rotulador (germen amarillo, clínica lila, diagnóstico verde, tratamiento azul)
  const RS_COLS = [["distingue", "⚡", "#f07a1a"], ["bereiz", "⚡", "#f07a1a"], ["vía", "🚪", "#e0a91a"], ["bide", "🚪", "#e0a91a"], ["germen", "🦠", "#e0a91a"], ["agente", "🦠", "#e0a91a"], ["eragile", "🦠", "#e0a91a"], ["causa", "🦠", "#e0a91a"], ["kausa", "🦠", "#e0a91a"], ["jatorri", "🦠", "#e0a91a"], ["anticuerpo", "🎯", "#e0a91a"], ["antigorputz", "🎯", "#e0a91a"], ["diana", "🎯", "#e0a91a"],
    ["gen", "🧬", "#e0a91a"], ["herencia", "🧬", "#e0a91a"], ["herentzia", "🧬", "#e0a91a"], ["quién", "👤", "#8c74dc"], ["nor ", "👤", "#8c74dc"], ["nor·", "👤", "#8c74dc"], ["edad", "👤", "#8c74dc"], ["adina", "👤", "#8c74dc"], ["dónde", "📍", "#8c74dc"], ["non", "📍", "#8c74dc"], ["kokapen", "📍", "#8c74dc"], ["localiza", "📍", "#8c74dc"],
    ["cómo", "👁️", "#e4647a"], ["clínica", "👁️", "#e4647a"], ["klinika", "👁️", "#e4647a"], ["itxura", "👁️", "#e4647a"], ["sintoma", "👁️", "#e4647a"], ["síntoma", "👁️", "#e4647a"], ["lesión", "👁️", "#e4647a"], ["lesio", "👁️", "#e4647a"],
    ["histolog", "🧫", "#7a5fd3"], ["histo", "🧫", "#7a5fd3"], ["nivel", "🧫", "#7a5fd3"], ["maila", "🧫", "#7a5fd3"], ["asocia", "🔗", "#7a5fd3"], ["lotu", "🔗", "#7a5fd3"], ["elkart", "🔗", "#7a5fd3"],
    ["incuba", "⏱️", "#8c74dc"], ["gangli", "🔘", "#7a5fd3"], ["adenop", "🔘", "#7a5fd3"], ["diagn", "🔬", "#2fa37a"], ["inmunofl", "🔬", "#2fa37a"], ["immunofl", "🔬", "#2fa37a"], ["serolog", "🔬", "#2fa37a"], ["prueba", "🔬", "#2fa37a"], ["proba", "🔬", "#2fa37a"], ["trata", "💊", "#2a96c4"], ["tto", "💊", "#2a96c4"], ["pronós", "⏳", "#d6455d"], ["pronost", "⏳", "#d6455d"], ["evoluc", "⏳", "#d6455d"], ["bilakaer", "⏳", "#d6455d"], ["riesgo", "⚠️", "#d6455d"], ["arrisku", "⚠️", "#d6455d"],
    // (02/12) columnas de las tablas nuevas (también temas de técnicas, fármacos y estructuras)
    ["qué es", "🔎", "#4f7cac"], ["zer da", "🔎", "#4f7cac"], ["para qué", "🎯", "#2fa37a"], ["zertarako", "🎯", "#2fa37a"], ["indica", "🎯", "#2fa37a"], ["adierazpen", "🎯", "#2fa37a"],
    ["complica", "⚠️", "#d6455d"], ["konplikazio", "⚠️", "#d6455d"], ["efecto", "⚠️", "#d6455d"], ["ondorio", "⚠️", "#d6455d"], ["cómo se hace", "🛠️", "#7a5fd3"], ["nola egin", "🛠️", "#7a5fd3"], ["técnica", "🛠️", "#7a5fd3"], ["teknika", "🛠️", "#7a5fd3"],
    ["mecanismo", "⚙️", "#e0a91a"], ["mekanismo", "⚙️", "#e0a91a"], ["fisiopat", "⚙️", "#e0a91a"], ["imagen", "🩻", "#2fa37a"], ["irudi", "🩻", "#2fa37a"], ["fármaco", "💊", "#2a96c4"], ["farmako", "💊", "#2a96c4"], ["nor", "👤", "#8c74dc"]];
  const rsCol = c => { const l = c.toLowerCase(); const m = RS_COLS.find(([k]) => l.includes(k)); return { ic: m?.[1] || "•", color: m?.[2] || "#8a97a3", name: c.replace(/^⚡\s*/, "") }; };
  function renderResumen() {
    const tema = temaById(state.temaId), R = resumenOf(tema);
    if (!R) return setView({ view: "tablas" });
    const L = RL();
    const n = R.grupos.reduce((k, g) => k + g.filas.length, 0);
    const D = R.dist ?? -1;
    const C = R.cols.map(rsCol);
    // et (17/11): dato suelto de una columna que casi siempre iba vacía (serología de VIH, «se confunde con»): etiqueta pequeña en «lo que la distingue»
    const cell = (x, j, tag = "td", et = "") => {
      const e = et && j === D ? `<span class="rs-et">${rich(et, false)}</span>` : "";
      if ((!x || x === "—") && !e) return `<${tag} class="empty${j === D ? " rs-dist" : ""}">—</${tag}>`;
      return `<${tag} class="tb-c${j === D ? " rs-dist" : ""}" data-j="${j}"><div class="v">${x && x !== "—" ? rich(x, false) : ""}${e}</div><span class="q" aria-hidden="true"><b>?</b></span></${tag}>`;
    };
    const name = f => `<button type="button" class="rs-name" data-d="${esc(JSON.stringify(f.d ?? ""))}"><span>${esc(f.n)}<em aria-hidden="true">↗</em></span></button>`;
    let only = null;
    app.innerHTML = `
      <!-- (26/11) Ander: sin la cabecera grande («ya sabemos todo eso») ni el menú de asignaturas; grupos y tapar en una barra a todo el ancho -->
      <header class="rs-head enter">
        <button class="rs-back" type="button" data-back>${L.back(tema.etiqueta)}</button>
        <div class="rs-ht"><span class="rs-kick">🗺️ ${L.t} · ${n} ${rsU(R) || L.enf}</span><h1>${esc(R.h)}</h1></div>
        ${window.TablaPractica ? `<button class="btn rs-prac" type="button" data-tprac>🎯 ${EU_T ? "Taularekin praktikatu" : "Practicar con la tabla"}</button>` : ""}
      </header>
      <section class="rs-panel enter">
        <div class="rs-pg"><span class="rs-plab">${L.pGr}</span>
          <div class="rs-chips"><button type="button" class="rs-chip on" data-g="all">${L.all} <small>${n}</small></button>${R.grupos.map((g, gi) => `<button type="button" class="rs-chip" data-g="${gi}" style="--fc:${g.color}"><i></i>${esc(g.n)} <small>${g.filas.length}</small></button>`).join("")}</div></div>
        <div class="rs-pt"><span class="rs-plab">${L.pTap}</span>
          <div class="rs-seg" role="group" aria-label="${L.pTap}">
            <button type="button" class="on" data-act="show" title="${L.show}">${L.sNada}</button>
            <button type="button" data-act="hide" title="${L.hide}">${L.sTodo}</button>
            <button type="button" data-act="random" title="${L.rnd}">${L.sMitad}</button>
            ${D >= 0 ? `<button type="button" class="zap" data-act="dist" title="${L.dist}">${L.sDist}</button>` : ""}
          </div></div>
      </section>
      <div class="cmp-wrap rs-wrap enter"><table class="cmp rs-tbl">
        <thead><tr><th>${rsCol0(R) || L.col}</th>${C.map((c, j) => `<th class="${j === D ? "rs-dist" : ""}" style="--cc:${c.color}"><button type="button" class="col-hide" data-col="${j}" title="${L.colT}"><span class="rs-ci">${c.ic}</span>${esc(c.name)}</button></th>`).join("")}</tr></thead>
        <tbody>${R.grupos.map((g, gi) => `<tr class="rs-g" data-g="${gi}" style="--fc:${g.color}"><th colspan="${R.cols.length + 1}"><span><i></i>${esc(g.n)} <small>${g.filas.length}</small></span></th></tr>` +
          g.filas.map((f, fi) => `<tr class="rs-row${fi % 2 ? " alt" : ""}" data-g="${gi}" style="--fc:${g.color}"><th>${name(f)}</th>${f.c.map((x, j) => cell(x, j, "td", f.et)).join("")}</tr>`).join("")).join("")}</tbody>
      </table></div>
      <div class="rs-cards">${R.grupos.map((g, gi) => `<section class="rs-cg" data-g="${gi}" style="--fc:${g.color}"><h2><i></i>${esc(g.n)} <small>${g.filas.length}</small></h2>${g.filas.map(f => `<article class="rs-card">${name(f)}${f.c.map((x, j) => `<div class="rs-f${j === D ? " rs-fdist" : ""}" style="--cc:${C[j].color}"><span class="rs-lab">${C[j].ic} ${esc(C[j].name)}</span>${cell(x, j, "div", f.et)}</div>`).join("")}</article>`).join("")}</section>`).join("")}</div>
      <div class="rs-foot enter"><button class="btn" type="button" data-back>${L.back(tema.etiqueta)}</button>${nextTemaBtn(tema, "primary next-tema") || ""}</div>`;
    app.querySelectorAll("[data-back]").forEach(b => b.onclick = () => setView({ view: "home" }));
    app.querySelector("[data-tprac]")?.addEventListener("click", () => window.TablaPractica.open({ R, rich, eu: EU_T, cols: C }));
    bindNextTema();
    const cells = () => [...app.querySelectorAll(".tb-c")].filter(c => c.getClientRects().length); // solo lo visible (tabla en escritorio, tarjetas en móvil)
    app.querySelectorAll("[data-act]").forEach(btn => btn.onclick = () => {
      app.querySelectorAll("[data-act]").forEach(b => b.classList.toggle("on", b === btn));
      app.querySelectorAll(".tb-c").forEach(c => c.classList.remove("cov"));
      const cs = cells();
      if (btn.dataset.act === "hide") cs.forEach(c => c.classList.add("cov"));
      if (btn.dataset.act === "random") shuffle(cs).slice(0, Math.ceil(cs.length / 2)).forEach(c => c.classList.add("cov"));
      if (btn.dataset.act === "dist") cs.filter(c => c.dataset.j === String(D)).forEach(c => c.classList.add("cov"));
    });
    app.querySelectorAll("[data-col]").forEach(btn => btn.onclick = () => {
      const col = cells().filter(c => c.dataset.j === btn.dataset.col);
      const all = col.every(c => c.classList.contains("cov"));
      col.forEach(c => c.classList.toggle("cov", !all));
    });
    app.querySelectorAll(".tb-c").forEach(c => c.onclick = () => c.classList.toggle("cov"));
    // d = [título de la diapositiva, cuántas con ese título van antes]: la app intercala diapositivas, así que el número fijo no vale
    const slideOf = d => {
      const sl = window.ESTUDIO.diapos[tema.id]?.slides || [];
      if (typeof d === "number") return d;
      if (typeof d === "string") { const q = norm(d); const i = sl.findIndex(x => norm(x.h || x.title || "").includes(q)); return i < 0 ? null : i; }
      if (!Array.isArray(d)) return null;
      let k = d[1] || 0;
      for (let i = 0; i < sl.length; i++) if ((sl[i].h || sl[i].title) === d[0] && k-- === 0) return i;
      return null;
    };
    app.querySelectorAll(".rs-name").forEach(b => b.onclick = () => { const i = slideOf(JSON.parse(b.dataset.d || "null")); if (i !== null) openSlides(tema, i); });
    app.querySelectorAll(".rs-chip").forEach(ch => ch.onclick = () => {
      only = ch.dataset.g === "all" ? null : ch.dataset.g;
      app.querySelectorAll(".rs-chip").forEach(x => x.classList.toggle("on", x === ch));
      app.querySelectorAll(".rs-tbl tbody tr, .rs-cg").forEach(el => el.hidden = only !== null && el.dataset.g !== only);
    });
  }

  function renderTablasBloque() {
    const tema = temaById(state.temaId);
    const bl = tablaBloques(tema);
    const i = Math.max(0, bl.findIndex(x => x.key === state.tbKey));
    const b = bl[i], next = bl[i + 1];
    const tables = bloqueTables(tema, b);
    app.innerHTML = `
      <button class="back" type="button" data-back>← Tablas del tema ${tema.etiqueta}</button>
      <section class="fam-head tb-hero enter" style="--fc:${b.color}"><span class="kicker">Tablas · Tema ${tema.etiqueta}</span><h1>${esc(b.name)}</h1>
        <span class="muted">Toca una casilla para taparla, o el nombre de una columna para taparla entera, y ve diciéndola en voz alta.</span></section>
      ${tables.map(t => `<section class="tb-sec enter" style="--fc:${b.color}">
        <h2>${esc(t.title)}</h2>${t.nota ? `<p class="muted">${esc(t.nota)}</p>` : ""}
        <div class="tb-tools">
          <button class="btn" type="button" data-act="hide">Tapar todo</button>
          <button class="btn" type="button" data-act="show">Mostrar todo</button>
          <button class="btn" type="button" data-act="random">Tapar la mitad al azar</button>
          ${t.k !== null ? `<button class="btn primary" type="button" data-dif="${t.k}">⚖️ Entrenar diferencias</button>` : ""}
        </div>
        <div class="cmp-wrap tabla-wrap"><table class="cmp">
          <thead><tr><th></th>${t.cols.map((c, j) => `<th><button type="button" class="col-hide" data-col="${j}" title="Tapar o destapar la columna">${esc(c)}</button></th>`).join("")}</tr></thead>
          <tbody>${t.rows.map(r => `<tr><th>${esc(r.name)}</th>${r.cells.map((c, j) => !c ? `<td class="empty">—</td>` : `<td class="tb-c" data-j="${j}"><div class="v">${rich(c, false)}</div><span class="q" aria-hidden="true">?</span></td>`).join("")}</tr>`).join("")}</tbody>
        </table></div>
      </section>`).join("")}
      ${next ? `<div class="cta-row" style="justify-content:flex-end"><button class="btn primary" type="button" data-next>Siguiente bloque: ${esc(next.name)} →</button></div>` : ""}`;
    app.querySelector("[data-back]").onclick = () => setView({ view: "tablas" });
    app.querySelector("[data-next]")?.addEventListener("click", () => setView({ view: "tablasB", tbKey: next.key }));
    app.querySelectorAll("[data-dif]").forEach(btn => btn.onclick = () => startTrainer("dif", [tema], Number(btn.dataset.dif)));
    app.querySelectorAll(".tb-sec").forEach(sec => {
      const cells = [...sec.querySelectorAll(".tb-c")];
      sec.querySelectorAll("[data-act]").forEach(btn => btn.onclick = () => {
        cells.forEach(c => c.classList.remove("cov"));
        if (btn.dataset.act === "hide") cells.forEach(c => c.classList.add("cov"));
        if (btn.dataset.act === "random") shuffle(cells).slice(0, Math.ceil(cells.length / 2)).forEach(c => c.classList.add("cov"));
      });
      sec.querySelectorAll("[data-col]").forEach(btn => btn.onclick = () => {
        const col = cells.filter(c => c.dataset.j === btn.dataset.col);
        const all = col.every(c => c.classList.contains("cov"));
        col.forEach(c => c.classList.toggle("cov", !all));
      });
      cells.forEach(c => c.onclick = () => c.classList.toggle("cov"));
    });
  }

  const TRAINERS = [
    { id: "tto", ico: "💊", name: "Tratamientos", sub: "Enfermedad → fármacos y al revés", tone: "mint", solid: "#22966c" },
    { id: "estrella", ico: "🔎", name: "Datos estrella", sub: "El dato que te da el diagnóstico", tone: "yellow", solid: "#c98a0c" },
    { id: "quien", ico: "👤", name: "Quién y dónde", sub: "Edad, sexo, zona, geografía", tone: "coral", solid: "#d9485f" },
    { id: "dif", ico: "⚖️", name: "Diferencias", sub: "Parecidas cara a cara", tone: "lilac", solid: "#7a5fd3" }
  ];
  const enfsOf = scope => scope.flatMap(t => (ejesOf(t)?.enf || []).map(e => ({ ...e, tema: t })));
  const optName = e => e.nombre;
  // Opciones: la correcta + 3 del mismo grupo si puede (si no, del tema) con distinto valor
  function distract(pool, right, val, n = 3) {
    const v0 = val(right);
    const ok = x => x !== right && val(x) && plain(val(x)) !== plain(v0);
    const same = shuffle(pool.filter(x => ok(x) && x.grupo && x.grupo === right.grupo && x.tema === right.tema));
    const near = shuffle(pool.filter(x => ok(x) && x.tema === right.tema && !same.includes(x)));
    const far = shuffle(pool.filter(x => ok(x) && x.tema !== right.tema));
    const out = [];
    for (const x of [...same, ...near, ...far]) { if (out.length >= n) break; if (!out.some(o => plain(val(o)) === plain(val(x)))) out.push(x); }
    return out;
  }
  // Fármacos: «Inhibidores de la calcineurina (tacrolimus, pimecrolimus)» → clave «inhibidores de la calcineurina»
  const fold = t => plain(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const drugKey = d => fold(String(d).replace(/\(.*?\)/g, "")).trim();
  function trainerItems(kind, scope, tablaIdx = null) {
    const enfs = enfsOf(scope);
    const items = [];
    if (kind === "tto") {
      enfs.filter(e => e.tto).forEach(e => items.push({ key: `tto:${e.tema.id}:${e.nombre}`, ask: `¿Qué tratamiento lleva <b>${esc(e.nombre)}</b>?`, right: e, val: x => x.tto, show: x => rich(x.tto, false), pool: enfs }));
      const drugs = new Map();
      enfs.forEach(e => (e.farmacos || []).forEach(d => { const k = drugKey(d); if (!drugs.has(k)) drugs.set(k, { label: d.replace(/\s*\(.*?\)/g, ""), enfs: [] }); drugs.get(k).enfs.push(e); }));
      for (const [k, d] of drugs) d.enfs.forEach(e => items.push({ key: `drug:${k}:${e.nombre}`, ask: `¿En cuál de estas se usa <b>${esc(d.label)}</b>?`, right: e, val: optName, show: x => esc(x.nombre), pool: enfs.filter(x => !d.enfs.includes(x)), all: d.enfs, explain: `${esc(d.label)} se usa en: ${d.enfs.map(x => `<b>${esc(x.nombre)}</b>`).join(", ")}.` }));
    }
    if (kind === "estrella") enfs.forEach(e => (e.estrella || []).forEach((dato, j) => items.push({ key: `est:${e.tema.id}:${e.nombre}:${j}`, ask: `${rich(dato, false)}<span class="tr-arrow">→ ¿qué enfermedad?</span>`, right: e, val: optName, show: x => esc(x.nombre), pool: enfs })));
    if (kind === "quien") enfs.filter(e => e.quien || e.donde || e.geo).forEach(e => {
      const perfil = x => [x.quien, x.donde, x.geo].filter(Boolean).join(" · ");
      items.push({ key: `qn:${e.tema.id}:${e.nombre}`, ask: `<span class="tr-profile">${rich(perfil(e), false)}</span><span class="tr-arrow">→ ¿qué enfermedad encaja?</span>`, right: e, val: optName, show: x => esc(x.nombre), pool: enfs.filter(x => perfil(x)) });
      items.push({ key: `qr:${e.tema.id}:${e.nombre}`, ask: `¿Quién y dónde: <b>${esc(e.nombre)}</b>?`, right: e, val: perfil, show: x => rich(perfil(x), false), pool: enfs.filter(x => perfil(x)) });
    });
    if (kind === "dif") scope.forEach(t => (ejesOf(t)?.tablas || []).forEach((tb, ti) => {
      if (tablaIdx !== null && (scope.length > 1 || ti !== tablaIdx)) return;
      const rows = tb.filas.map(r => ({ nombre: r.nombre, grupo: tb.titulo, tema: t, celdas: r.celdas }));
      tb.cols.forEach((col, j) => rows.forEach(r => {
        if (!r.celdas[j] || rows.filter(x => plain(x.celdas[j] || "") === plain(r.celdas[j])).length > 1) return;
        items.push({ key: `dif:${t.id}:${ti}:${r.nombre}:${j}`, ask: `<span class="tr-col">${esc(tb.titulo)} · ${esc(col)}</span>${rich(r.celdas[j], false)}<span class="tr-arrow">→ ¿cuál es?</span>`, right: r, val: optName, show: x => esc(x.nombre), pool: rows });
      }));
    }));
    return items;
  }
  function startTrainer(kind, scope, tablaIdx = null) {
    const st = progress.ejes || {};
    const rank = it => { const p = st[it.key]; if (!p) return 0; if ((p.ko || 0) > (p.ok || 0)) return 1; return 2 + (p.ok || 0) - (p.t || 0) / 1e13; };
    const all = trainerItems(kind, scope, tablaIdx);
    if (!all.length) { toast("Todavía no hay datos para este entrenador en estos temas."); return; }
    const queue = shuffle(all).sort((a, b) => rank(a) - rank(b)).slice(0, 12).map(it => {
      const opts = shuffle([it.right, ...distract(it.pool, it.right, it.val)]);
      return { ...it, opts };
    });
    const back = state.view === "progress" ? "progress" : state.view === "tablasB" ? "tablasB" : "home";
    setView({ view: "trainer", tr: { kind, queue, idx: 0, ok: 0, picked: null, back, scopeIds: scope.map(t => t.id), tablaIdx } });
  }
  function renderTrainer() {
    const tr = state.tr;
    const meta = TRAINERS.find(x => x.id === tr.kind);
    if (tr.idx >= tr.queue.length) {
      app.innerHTML = `
        <section class="tr-card tr-end enter"><span class="tr-ico">${meta.ico}</span><span class="kicker">${meta.name}</span>
          <h2>${tr.ok} de ${tr.queue.length}</h2><p class="muted">${tr.ok === tr.queue.length ? "Perfecto. La próxima vez te saco otras." : "Lo que has fallado te sale antes la próxima vez."}</p>
          <div class="cta-row"><button class="btn primary" type="button" data-again>Otra ronda</button><button class="btn" type="button" data-back>Volver</button></div></section>`;
      app.querySelector("[data-again]").onclick = () => startTrainer(tr.kind, tr.scopeIds.map(temaById), tr.tablaIdx);
      app.querySelector("[data-back]").onclick = () => setView({ view: tr.back });
      return;
    }
    const it = tr.queue[tr.idx];
    const done = tr.picked !== null;
    const isRight = o => o === it.right || (it.all && it.all.includes(o));
    app.innerHTML = `
      <div class="q-top"><button class="back" type="button" data-back style="margin:0">← Salir</button><span class="kicker">${meta.ico} ${meta.name}${tr.scopeIds.length === 1 ? ` · Tema ${temaById(tr.scopeIds[0]).etiqueta}` : ""}</span><span class="q-count">${tr.idx + 1}/${tr.queue.length}</span></div>
      <div class="bar"><i style="--w:${Math.round(tr.idx / tr.queue.length * 100)}%"></i></div>
      <section class="tr-card enter">
        <div class="tr-ask">${it.ask}</div>
        <div class="tr-opts">${it.opts.map((o, k) => `<button type="button" class="tr-opt ${done ? (isRight(o) ? "ok" : k === tr.picked ? "ko" : "dim") : ""}" data-opt="${k}" ${done ? "disabled" : ""}><span class="tr-k">${k + 1}</span><span>${it.show(o)}</span></button>`).join("")}</div>
        ${done ? `<div class="tr-explain ${isRight(it.opts[tr.picked]) ? "ok" : "ko"}">
          <b>${isRight(it.opts[tr.picked]) ? "¡Bien!" : `Era: ${esc(it.right.nombre)}`}</b>
          ${it.explain ? `<p>${it.explain}</p>` : ""}${enfCard(it.right)}
        </div>
        <button class="btn primary wide" type="button" data-next>Siguiente →</button>` : `<p class="hint">Teclado: 1-${it.opts.length}</p>`}
      </section>`;
    app.querySelector("[data-back]").onclick = () => setView({ view: tr.back });
    const pick = k => {
      if (done || !it.opts[k]) return;
      const ok = isRight(it.opts[k]);
      tr.picked = k; if (ok) tr.ok++;
      progress.ejes = progress.ejes || {};
      const p = progress.ejes[it.key] || { ok: 0, ko: 0 };
      progress.ejes[it.key] = { ok: p.ok + (ok ? 1 : 0), ko: p.ko + (ok ? 0 : 1), t: Date.now() };
      const day = todayKey(); progress.daily[day] = (progress.daily[day] || 0) + 1;
      save(); updateDaily(true); renderTrainer();
    };
    const next = () => { tr.idx++; tr.picked = null; window.scrollTo({ top: 0 }); renderTrainer(); };
    app.querySelectorAll("[data-opt]").forEach(b => b.onclick = () => pick(Number(b.dataset.opt)));
    app.querySelector("[data-next]")?.addEventListener("click", next);
    keyHandler = e => {
      if (!done && /^[1-9]$/.test(e.key)) pick(Number(e.key) - 1);
      else if (done && (e.key === "Enter" || e.key === "ArrowRight" || e.key === " ")) { e.preventDefault(); next(); }
    };
  }
  // Ficha resumida de una enfermedad (para la explicación tras responder)
  function enfCard(e) {
    if (!e.tto && !e.quien && !e.estrella && !e.celdas) return "";
    const rows = e.celdas ? [] : [["Tratamiento", e.tto], ["Quién", e.quien], ["Dónde", e.donde], ["Geografía", e.geo], ["Dato estrella", (e.estrella || []).join(" · ")]].filter(([, v]) => v);
    return rows.length ? `<div class="enf-card"><b class="enf-name">${esc(e.nombre)}</b>${rows.map(([k, v]) => `<div class="field"><span class="lab">${k}</span><span>${rich(v, false)}</span></div>`).join("")}</div>` : "";
  }
  // Mapa de fármacos: cada fármaco con todas las enfermedades en que se usa (de todos los temas con datos)
  function renderFarmacos() {
    const enfs = enfsOf(temas);
    const drugs = new Map();
    enfs.forEach(e => (e.farmacos || []).forEach(d => { const k = drugKey(d); if (!drugs.has(k)) drugs.set(k, { label: d, enfs: [] }); drugs.get(k).enfs.push(e); }));
    const list = [...drugs.values()].sort((a, b) => b.enfs.length - a.enfs.length || a.label.localeCompare(b.label, "es"));
    const q = fold(state.drugQ || "");
    const shown = q ? list.filter(d => fold(d.label).includes(q) || d.enfs.some(e => fold(e.nombre).includes(q))) : list;
    app.innerHTML = `
      <button class="back" type="button" data-back>← Vista global</button>
      <section class="fam-head enter"><span class="kicker">💊 Mapa de fármacos</span><h1>¿Dónde se usa cada fármaco?</h1>
        <span class="muted">De los temas que ya tienen tratamientos ordenados (${[...new Set(enfs.map(e => e.tema.etiqueta))].join(", ")}). Busca un fármaco o una enfermedad.</span></section>
      <input class="drug-q" type="search" placeholder="p. ej. calcineurina, rituximab, pénfigo…" value="${esc(state.drugQ || "")}" data-drug-q>
      <div class="drug-list">${shown.map(d => `<div class="drug-row enter"><b>${esc(d.label)}</b><span class="drug-enfs">${d.enfs.map(e => `<span class="gv-chip"><b>${e.tema.etiqueta}</b>${esc(e.nombre)}</span>`).join("")}</span></div>`).join("") || `<p class="muted">Nada con «${esc(state.drugQ)}».</p>`}</div>`;
    app.querySelector("[data-back]").onclick = () => setView({ view: "progress", drugQ: "" });
    const inp = app.querySelector("[data-drug-q]");
    inp.oninput = () => { state.drugQ = inp.value; const pos = inp.selectionStart; renderFarmacos(); const n = app.querySelector("[data-drug-q]"); n.focus(); n.setSelectionRange(pos, pos); };
  }


  // ---------- Tratamientos: cada fármaco con dónde se usa, dónde NO y qué provoca (sale de los apuntes de todos los temas) ----------
  const EU = document.documentElement.lang === "eu";
  const richLite = x => esc(String(x || "")).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>");
  function renderTrat() {
    if (!EU && !window.ESTUDIO_FARMACOS) return renderTratDerma();
    const hits = drugHits();
    const L = EU ? { k: "Tratamenduak", h: "Farmako bakoitza, gai guztietan", p: "Apunteetatik aterata: non erabiltzen den, non EZ den erabili behar eta zer eragin dezakeen. Sakatu gai bat diapositiba ikusteko.", q: "Bilatu farmakoa edo gaixotasuna…", all: "Denak", no: "⛔ «Ez erabili» dutenak", uso: "Non erabiltzen den", nou: "⛔ Ez erabili hemen", causa: "⚠️ Eragin dezake", trap: "Azterketako tranpak: zer EZ den erabili behar", none: "Ezer ez" }
      : { k: "Tratamientos", h: "Cada fármaco, en toda la asignatura", p: "Sacado de los apuntes: dónde se usa, dónde NO hay que usarlo y qué puede provocar. Toca un tema para ver la diapositiva.", q: "Busca un fármaco o una enfermedad…", all: "Todos", no: "⛔ Con «no usar»", uso: "Se usa en", nou: "⛔ No usar en", causa: "⚠️ Lo puede provocar", trap: "Trampas de examen: lo que NO se usa", none: "Nada con" };
    let rows = drugList().map(([name]) => ({ name, list: hits.get(name) || [] })).filter(r => r.list.length);
    const q = fold(state.tratQ || "");
    if (q) rows = rows.filter(r => fold(r.name).includes(q) || r.list.some(h => fold(h.label).includes(q)));
    if (state.tratF === "no") rows = rows.filter(r => r.list.some(h => h.kind === "no"));
    rows.sort((a, b) => b.list.length - a.list.length);
    // una línea por tema: «T14 · Sabañón · Queloides · Hipertrofias»
    const short = l => l.split(" › ").slice(-1)[0];
    const chip = list => {
      const by = new Map();
      for (const h of list) { if (!by.has(h.tema)) by.set(h.tema, []); by.get(h.tema).push(h); }
      const name = h => /^(tratamiento|tratamendua|tto)/i.test(short(h.label)) ? h.label.split(" › ")[0] : short(h.label);
      return [...by].map(([t, hs]) => { const seen = new Set(); hs = hs.filter(h => { const k = fold(name(h)); if (seen.has(k)) return false; seen.add(k); return true; });
        return `<div class="tr-row"><b>T${esc(t.etiqueta)}</b><span>${hs.map(h => `<button type="button" class="tr-link" data-xref="${h.tema.id}:${h.k}" title="${esc(h.label)}">${esc(name(h))}</button>`).join("")}</span></div>`; }).join("");
    };
    const why = h => `<li><button type="button" class="tr-chip no" data-xref="${h.tema.id}:${h.k}"><b>T${esc(h.tema.etiqueta)}</b>${esc(h.label)}</button>${h.snip ? `<span class="tr-snip">${esc(h.snip)}</span>` : ""}</li>`;
    const traps = drugList().flatMap(([name]) => (hits.get(name) || []).filter(h => h.kind === "no").map(h => ({ name, h })));
    app.innerHTML = `
      <button class="back" type="button" data-back>← ${EU ? "Gai guztiak" : "Todos los temas"}</button>
      <section class="fam-head enter"><span class="kicker">💊 ${L.k} · ${esc(SUBJECT)}</span><h1>${L.h}</h1><span class="muted">${L.p}</span></section>
      ${traps.length && !q && state.tratF !== "no" ? `<section class="tr-traps enter"><h3>${L.trap}</h3><ul>${traps.slice(0, 12).map(({ name, h }) => `<li><b>${esc(name)}</b><span>✗</span><button type="button" class="tr-chip no" data-xref="${h.tema.id}:${h.k}"><b>T${esc(h.tema.etiqueta)}</b>${esc(h.label)}</button></li>`).join("")}</ul>${traps.length > 12 ? `<button type="button" class="btn ghost" data-tr-f="no">${EU ? "Denak ikusi" : "Ver todas"} (${traps.length}) →</button>` : ""}</section>` : ""}
      <div class="tr-tools enter"><input class="drug-q" type="search" placeholder="${L.q}" value="${esc(state.tratQ || "")}" data-tr-q>
        <div class="tr-filters"><button type="button" class="${state.tratF ? "" : "on"}" data-tr-f="">${L.all}</button><button type="button" class="${state.tratF === "no" ? "on" : ""}" data-tr-f="no">${L.no}</button></div></div>
      <div class="tr-grid enter">${rows.map(r => {
        const uso = r.list.filter(h => h.kind === "uso"), no = r.list.filter(h => h.kind === "no"), causa = r.list.filter(h => h.kind === "causa");
        const nt = new Set(r.list.map(h => h.tema.id)).size;
        return `<article class="tr-card ${no.length ? "has-no" : ""}">
          <header><h3>${esc(r.name)}</h3><span>${nt} ${EU ? (nt === 1 ? "gai" : "gai") : nt === 1 ? "tema" : "temas"}</span></header>
          ${uso.length ? `<div class="tr-sec"><h4>${L.uso}</h4>${chip(uso)}</div>` : ""}
          ${no.length ? `<div class="tr-sec no"><h4>${L.nou}</h4><ul>${no.map(why).join("")}</ul></div>` : ""}
          ${causa.length ? `<div class="tr-sec causa"><h4>${L.causa}</h4>${chip(causa)}</div>` : ""}
        </article>`;
      }).join("") || `<p class="muted">${L.none} «${esc(state.tratQ || "")}»</p>`}</div>`;
    app.querySelector("[data-back]").onclick = () => setView({ view: "todos" });
    app.querySelectorAll("[data-xref]").forEach(b => b.onclick = () => { const [tid, k] = b.dataset.xref.split(":"); peekSlide(tid, Number(k)); });
    app.querySelectorAll("[data-tr-f]").forEach(b => b.onclick = () => { state.tratF = b.dataset.trF; app.classList.add("quiet"); app.classList.add("quiet"); renderTrat(); window.scrollTo({ top: 0 }); });
    const inp = app.querySelector("[data-tr-q]");
    inp.oninput = () => { state.tratQ = inp.value; const pos = inp.selectionStart; app.classList.add("quiet"); renderTrat(); const n = app.querySelector("[data-tr-q]"); n.focus(); n.setSelectionRange(pos, pos); };
  }

  // ---------- (26/11, Ander: «las tablas están mucho más chulas») Derma: Tratamientos con el aspecto de «Todo el tema en una tabla» ----------
  // Fármacos agrupados por familia; una fila por fármaco con dónde se usa / dónde NO / qué provoca; trampas agrupadas con la frase del apunte
  const TX_FAM = [
    ["Corticoides", "#e8a317", ["Corticoides tópicos", "Corticoides sistémicos", "Corticoides intralesionales"]],
    ["Antibióticos y antisépticos", "#2563c9", ["Doxiciclina / tetraciclinas", "Macrólidos (azitromicina, eritromicina, claritromicina)", "Penicilina", "Bencilpenicilina / penicilina benzatina", "Clindamicina", "Mupirocina / ácido fusídico", "Metronidazol", "Rifampicina", "Cotrimoxazol", "Peróxido de benzoilo"]],
    ["Antivirales y antiparasitarios", "#7a5fd3", ["Aciclovir / valaciclovir / famciclovir", "Antirretrovirales (TAR)", "Permetrina", "Ivermectina"]],
    ["Antifúngicos", "#0f8a7e", ["Terbinafina", "Antifúngicos azólicos", "Griseofulvina"]],
    ["Retinoides", "#e07a10", ["Isotretinoína", "Acitretino / retinoides orales"]],
    ["Inmunosupresores e inmunomoduladores", "#d6455d", ["Metotrexato", "Ciclosporina", "Azatioprina", "Micofenolato", "Ciclofosfamida", "Antipalúdicos (hidroxicloroquina, cloroquina)", "Dapsona (sulfona)", "Colchicina", "Talidomida", "Apremilast", "Inhibidores de JAK", "Inhibidores de la calcineurina tópicos (tacrolimus, pimecrolimus)", "Inmunoglobulinas intravenosas"]],
    ["Biológicos", "#2fa37a", ["Anti-TNF (adalimumab, infliximab, etanercept)", "Anti-IL-17 / anti-IL-23 / anti-IL-12/23", "Dupilumab", "Omalizumab", "Rituximab", "Inmunoterapia anti-PD1 / anti-CTLA-4"]],
    ["Otros tópicos", "#b5578f", ["Ácido salicílico", "Calcipotriol / análogos de la vitamina D", "Imiquimod", "5-fluorouracilo", "Podofilotoxina", "Minoxidil"]],
    ["Otros por boca o inyectados", "#5f7385", ["Antihistamínicos", "Propranolol", "Espironolactona / antiandrógenos", "Finasterida / dutasterida", "Adrenalina"]],
    ["Tratamientos físicos", "#3a8fc4", ["Fototerapia (UVB / PUVA)", "Terapia fotodinámica", "Crioterapia", "Láser"]],
  ];
  // Partes del título que no dicen qué enfermedad es («Tratamiento», «Clínica»…): se nombra la enfermedad de arriba
  const TX_GEN = /^(?:tratamientos?\b|diagn[oó]stico|cl[ií]nica|patogenia|fisiopatolog[ií]a|causas|formas|pron[oó]stico|complicaciones|introducci[oó]n|clasificaci[oó]n|manifestaciones|efectos adversos|t[eé]cnicas|¿|multicausalidad|localizaci[oó]n|f[aá]rmacos implicados|principios del tratamiento|fases|agentes|uva o|(?:dos|tres|cuatro|cinco) )|de un vistazo$/i;
  const TX_ALIAS = { "Relacionadas con el frío": "Lesiones por frío", "Mecánicas": "Lesiones mecánicas", "Miscelánea": "", "Clasificación": "", "Introducción": "", "Diagnóstico en dermatología": "" };
  const txCap = x => x ? x.charAt(0).toUpperCase() + x.slice(1) : x;
  const txClean = x => (x || "").replace(/\s*-?\s*azterketan ziur\s*-?/ig, "").replace(/\s+IMPORTANTE\b.*$/, "").replace(/^\d+\)\s*/, "").replace(/\s+generalidades$/i, "").replace(/^.*→\s*/, "").replace(/\b(células|linfomas?) ([tb])\b/gi, (x, a, b) => `${a} ${b.toUpperCase()}`).replace(/\s+/g, " ").trim();
  function txName(h) {
    let [a, b] = h.label.split(" › ").map(txClean);
    if (b === undefined) { b = a; a = ""; }
    if (b.includes(":")) { const [x, ...y] = b.split(/:\s*/); if (TX_GEN.test(y.join(":"))) b = x; }
    if (a.includes(":")) a = txCap(a.split(/:\s*/).pop());
    if (a in TX_ALIAS) a = TX_ALIAS[a];
    if (TX_GEN.test(b)) return txCap(a || (h.tema.titulo || "").split(/:/)[0]);
    if (/^(acné|urticaria)$/i.test(a) && !fold(b).includes(fold(a).slice(0, 5))) return `${a} ${b.toLowerCase()}`;
    if (a && /^(inducidas|causadas|asociadas)\b/i.test(b)) return `${a} ${b}`;
    return txCap(b);
  }
  // PA1 y PA3 (terapéutica y técnicas) no son una enfermedad: «📘 PA1 · Antibióticos tópicos: acné, hidradenitis»
  const txIsPA = h => /^PA/.test(h.tema.etiqueta) && /^(tratamientos m[eé]dicos|t[eé]cnicas terap[eé]uticas|pa\d)/i.test(h.label);
  const txQuiz = h => /¿[^?]{8,}\?/.test(h.snip) || /casos? cl[ií]nicos?/i.test(h.label) || (/^PA/.test(h.tema.etiqueta) && h.snip.length < 60 && h.snip.split(" · ").every(p => p.length < 30 && !/[:→]/.test(p)));
  function txPA(h, re) {
    let sec = txClean(h.label.split(" › ")[1] || "");
    const lead = (h.snip.match(/^([A-ZÁÉÍÓÚ][a-záéíóúñ]+(?: [a-záéíóúñ]+)?):/) || [])[1];
    if (!sec || /^(otros|principios activos)$/i.test(sec)) sec = lead || "Generalidades";
    const s = h.snip.split(/(?<=\.)\s/)[0], c = s.indexOf(":"), m = s.match(re);
    let ind = "";
    if (c > 0 && m && m.index < c) { ind = s.slice(c + 1).split(/\.|,\s*ya que|\(|;/)[0].trim(); if (ind.length < 3 || ind.length > 60) ind = ""; }
    return { sec: txCap(sec), ind };
  }
  // «No se puede utilizar adrenalina…», «NUNCA tratamientos largos con corticoides sistémicos»: también son «no usar»
  function txKind(h, re) {
    if (h.kind !== "uso") return h.kind;
    const m = h.snip.match(re);
    if (!m) return "uso";
    const before = h.snip.slice(Math.max(0, m.index - 70), m.index);
    return /\bno (?:se )?(?:puede|pueden|debe|deben) (?:usar|utilizar|dar|aplicar|poner|emplear)\s+(?:\S+\s+){0,2}$|\bnunca\b[^.;:·]{0,40}$/i.test(before) ? "no" : "uso";
  }
  // El porqué: solo las frases del apunte donde sale el fármaco (o la combinación), no el párrafo entero
  function txWhy(snip, res) {
    const parts = snip.split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚ¿¡0-9])|\s+·\s+/);
    const keep = parts.filter(x => res.some(re => re.test(x)) || /a la vez|junto con|interacciones/i.test(x));
    return (keep.length ? keep : parts).join(" … ");
  }
  function txData() {
    const hits = drugHits(), byName = new Map(drugList());
    const famOf = new Map(TX_FAM.flatMap(([, , ns], fi) => ns.map(n => [n, fi])));
    const rows = drugList().map(([name, re]) => {
      const list = (hits.get(name) || []).filter(h => !txQuiz(h));
      const r = { name, re, fam: famOf.get(name) ?? TX_FAM.length - 2, uso: [], no: [], causa: [], pa: [], combo: [] };
      const seen = new Set();
      for (const h of list) {
        const pa = txIsPA(h), kind = txKind(h, re);
        const inter = /\binteracciones\b/i.test(h.snip);
        if (inter || (kind === "no" && /a la vez|junto con|combinar/i.test(h.snip))) {
          const partners = inter ? [txClean(h.label.split(" › ")[1] || "")].filter(Boolean) : drugList().filter(([n, x]) => n !== name && x.test(h.snip)).map(([n]) => n);
          if (partners.length) { r.combo.push({ h, partners }); continue; }
        }
        if (pa && kind === "uso") { const p = txPA(h, re), key = "pa" + p.sec + p.ind; if (seen.has(key)) continue; seen.add(key); r.pa.push({ h, ...p }); continue; }
        const nm = pa ? txPA(h, re).sec : txName(h), key = kind + h.tema.id + fold(nm);
        if (seen.has(key)) continue;
        seen.add(key);
        r[kind].push({ h, name: nm });
      }
      return r;
    }).filter(r => r.uso.length + r.no.length + r.causa.length + r.pa.length + r.combo.length);
    // «No poner a la vez que la isotretinoína»: la trampa sale también en la ficha del otro fármaco
    const rowOf = new Map(rows.map(r => [r.name, r]));
    for (const r of rows) for (const c of [...r.combo]) for (const p of c.partners) {
      const o = rowOf.get(p);
      if (o && byName.has(p) && !o.combo.some(x => x.h === c.h)) o.combo.push({ h: c.h, partners: [r.name], back: true });
    }
    return rows;
  }
  function renderTratDerma() {
    const rows = txData();
    const nTemas = r => new Set([...r.uso, ...r.no, ...r.causa, ...r.pa, ...r.combo].map(x => x.h.tema.id)).size;
    const tag = h => `<b class="tx-t">T${esc(h.tema.etiqueta)}</b>`;
    const link = (h, txt) => `<button type="button" class="tr-link" data-xref="${h.tema.id}:${h.k}" title="${esc(h.label)}">${esc(txt)}</button>`;
    // una línea por tema: «T13 Rosácea · Alopecias»
    const byTema = list => {
      const m = new Map();
      for (const e of list) { if (!m.has(e.h.tema)) m.set(e.h.tema, []); m.get(e.h.tema).push(e); }
      return [...m].map(([, es]) => `<div class="tx-l">${tag(es[0].h)}<span>${es.map(e => link(e.h, e.name)).join("")}</span></div>`).join("");
    };
    const paList = list => list.map(e => `<div class="tx-l">${tag(e.h)}<span>${link(e.h, e.sec)}${e.ind ? `<em class="tx-ind">${esc(e.ind)}</em>` : ""}</span></div>`).join("");
    const mark = (snip, re) => esc(snip).replace(new RegExp(`(?:${re.source})[\\wáéíóúñü]*`, re.flags.replace("g", "") + "g"), x => `<mark>${x}</mark>`)
      .replace(/(?<!\p{L})(NUNCA|nunca|No|NO|no|ni|empeora\w*|contraindicad\w*)(?!\p{L})/gu, x => `<b class="tx-neg">${x}</b>`);
    const comboName = c => `🔗 Junto con ${c.partners.map(p => p.replace(/\s*\(.*\)$/, "").toLowerCase()).join(", ")}`;
    const noList = r => [...r.no.map(e => `<div class="tx-l">${tag(e.h)}<span>${link(e.h, e.name)}</span></div>`), ...r.combo.map(c => `<div class="tx-l">${tag(c.h)}<span>${link(c.h, comboName(c))}</span></div>`)].join("");
    // Bloques de color de cada ficha: verde se usa, rojo NO, ámbar provoca, azul tema de tratamientos
    const B = [
      { name: "Se usa en", ic: "✅", color: "#2fa37a", get: r => r.uso.length ? byTema(r.uso) : "" },
      { name: "NO usar", ic: "⛔", color: "#d6455d", get: r => noList(r) },
      { name: "Lo puede provocar", ic: "⚠️", color: "#e8a317", get: r => r.causa.length ? byTema(r.causa) : "" },
      { name: "En el tema de tratamientos", ic: "📘", color: "#3a8fc4", get: r => paList(r.pa) },
    ];
    const sText = r => fold([r.name, TX_FAM[r.fam][0], ...[...r.uso, ...r.no, ...r.causa].map(e => e.name), ...r.pa.map(e => e.sec + " " + e.ind)].join(" "));
    const fams = TX_FAM.map(([n, color], fi) => ({ n, color, fi, rows: rows.filter(r => r.fam === fi) })).filter(f => f.rows.length);
    const traps = rows.filter(r => r.no.length || r.combo.length).sort((a, b) => (b.no.length + b.combo.length) - (a.no.length + a.combo.length));
    const nTrap = traps.reduce((k, r) => k + r.no.length + r.combo.filter(c => !c.back).length, 0);
    // «Inhibidores de la calcineurina tópicos (tacrolimus, pimecrolimus)»: lo de dentro del paréntesis, debajo y en pequeño
    const dName = r => { const m = r.name.match(/^(.*?)\s*\((.*)\)$/); return `<b class="tx-dn">${esc(m ? m[1] : r.name)}</b>${m ? `<small class="tx-sub">${esc(m[2])}</small>` : ""}`; };
    const head = (r, n = true) => `<header class="tx-ch"><div>${dName(r)}</div>${n ? `<span class="tx-n">${nTemas(r)} ${nTemas(r) === 1 ? "tema" : "temas"}</span>` : ""}</header>`;
    // Trampas: una tarjeta por fármaco con todas sus situaciones; el porqué es la frase del apunte
    const reOf = new Map(drugList());
    const trapItems = r => [...r.no.map(e => ({ h: e.h, what: link(e.h, e.name), why: mark(txWhy(e.h.snip, [r.re]), r.re) })), ...r.combo.map(c => ({ h: c.h, what: link(c.h, comboName(c)), why: mark(txWhy(c.h.snip, [r.re, ...c.partners.map(p => reOf.get(p)).filter(Boolean)]), r.re) }))];
    const card = (r, body, cls = "") => `<article class="tx-dc ${cls}" data-tx data-f="${r.fam}" data-s="${esc(sText(r))}" style="--fc:${TX_FAM[r.fam][1]}">${body}</article>`;
    const trapCards = traps.map(r => card(r, head(r, false) + `<div class="tx-trap">${trapItems(r).map(x => `<div class="tx-ti"><div class="tx-l">${tag(x.h)}<span class="tx-what">${x.what}</span></div><p class="tx-why">${x.why}</p></div>`).join("")}</div>`, "tx-dc-trap")).join("");
    const drugCard = r => card(r, head(r) + B.map(b => { const x = b.get(r); return x ? `<div class="tx-b" style="--bc:${b.color}"><span class="tx-bl">${b.ic} ${b.name}</span>${x}</div>` : ""; }).join(""));
    app.innerHTML = `
      <button class="back" type="button" data-back>← Todos los temas</button>
      <section class="rs-hero tx-hero enter">
        <span class="rs-kick">💊 Tratamientos · ${esc(SUBJECT)}</span>
        <h1>Cada fármaco, en toda la asignatura</h1>
        <div class="rs-stats"><span><b>${rows.length}</b> fármacos</span><span><b>${fams.length}</b> familias</span><span><b>${nTrap}</b> trampas de «no usar»</span></div>
        <div class="rs-bar" aria-hidden="true">${fams.map(f => `<i style="--fc:${f.color};flex:${f.rows.length}"></i>`).join("")}</div>
        <p>Sacado de los apuntes: dónde se usa cada fármaco, dónde NO y qué puede provocar. Toca una enfermedad para ver su diapositiva.</p>
      </section>
      <div class="rs-chips enter"><button type="button" class="rs-chip on" data-fam="all">Todos <small>${rows.length}</small></button>${fams.map(f => `<button type="button" class="rs-chip" data-fam="${f.fi}" style="--fc:${f.color}"><i></i>${esc(f.n)} <small>${f.rows.length}</small></button>`).join("")}</div>
      <input class="drug-q tx-q" type="search" placeholder="Busca un fármaco o una enfermedad…" value="${esc(state.tratQ || "")}" data-tr-q>
      ${traps.length ? `<section class="tx-fam tx-traps" data-txsec style="--fc:#d6455d">
        <h2 class="tx-band"><span>⛔</span>Trampas de examen: lo que NO se usa <small>${traps.length}</small></h2>
        <div class="tx-grid">${trapCards}</div>
      </section>` : ""}
      ${fams.map(f => `<section class="tx-fam" data-txsec data-gf="${f.fi}" style="--fc:${f.color}">
        <h2 class="tx-band"><i></i>${esc(f.n)} <small>${f.rows.length}</small></h2>
        <div class="tx-grid">${f.rows.map(drugCard).join("")}</div>
      </section>`).join("")}
      <p class="muted tx-none" hidden>Nada con «<span></span>»</p>
      <div class="rs-foot enter"><button class="btn" type="button" data-back>← Todos los temas</button></div>`;
    app.querySelectorAll("[data-back]").forEach(b => b.onclick = () => setView({ view: "todos" }));
    app.querySelectorAll("[data-xref]").forEach(b => b.onclick = () => { const [tid, k] = b.dataset.xref.split(":"); peekSlide(tid, Number(k)); });
    let only = null;
    const apply = () => {
      const q = fold(state.tratQ || "");
      app.querySelectorAll("[data-tx]").forEach(el => { el.hidden = !((only === null || el.dataset.f === only) && (!q || el.dataset.s.includes(q))); });
      app.querySelectorAll("[data-txsec]").forEach(s => { s.hidden = !s.querySelector("[data-tx]:not([hidden])"); });
      const none = app.querySelector(".tx-none");
      none.hidden = !!app.querySelector("[data-txsec]:not([hidden])");
      none.querySelector("span").textContent = state.tratQ || "";
    };
    app.querySelectorAll("[data-fam]").forEach(ch => ch.onclick = () => {
      only = ch.dataset.fam === "all" ? null : ch.dataset.fam;
      app.querySelectorAll("[data-fam]").forEach(x => x.classList.toggle("on", x === ch));
      apply();
    });
    const inp = app.querySelector("[data-tr-q]");
    inp.oninput = () => { state.tratQ = inp.value; apply(); };
    apply();
  }

  // ---------- Trucos de examen: todas las comparativas «no confundir» de la asignatura en una página ----------
  function trucosList() {
    const P = window.ESTUDIO_PATRONES || {}, out = [];
    for (const t of temas) {
      const C = P[t.id]?.caidos || [];
      for (const p of P[t.id]?.patrones || []) if (p.tipo === "comparar") out.push({ ...p, temas: [t], caido: C.filter(c => c.n === p.tras).map(c => c.ex)[0] || "", caidoQ: C.filter(c => c.n === p.tras).flatMap(c => window.ESTUDIO_CAIDOS_Q?.caidos?.[`${t.id}|${c.n}|${c.re}`] || []) });
    }
    for (const x of window.ESTUDIO_TRUCOS || []) out.push({ ...x, temas: (x.temas || []).map(temaById).filter(Boolean), extra: 1 });
    return out;
  }
  function renderTrucos() {
    const all = trucosList(), q = fold(state.tkQ || "");
    const text = p => [p.h, p.lema, p.igual, ...(p.cols || []), ...(p.filas || []).flatMap(r => [r.k, r.a, r.b, r.c, r.d])].join(" ");
    let list = all.filter(p => (!state.tkT || p.temas.some(t => t.id === state.tkT)) && (!q || fold(text(p)).includes(q)));
    const temasCon = temas.filter(t => all.some(p => p.temas.includes(t)));
    const card = (p, i) => {
      const color = BRANCH_COLORS[temas.indexOf(p.temas[0]) % BRANCH_COLORS.length];
      return `<article class="tk-card" style="--c:${color}">
        <header><div class="tk-tags">${p.temas.map(t => `<span class="tk-tema">${EU ? `${gaiaEU(esc(t.etiqueta))}` : `Tema ${esc(t.etiqueta)}`}</span>`).join("")}${p.extra ? `<span class="tk-tema x">${EU ? "Gaien artean" : "Entre temas"}</span>` : ""}${p.caido ? caidoPill(`${EU ? "Azterketan" : "Ha caído"} · ${esc(p.caido)}`, p.caidoQ, p.temas[0]?.id) : ""}</div>
          <h3>${richLite(p.h)}</h3>${p.lema ? `<p class="tk-lema">${richLite(p.lema)}</p>` : ""}</header>
        <div class="tk-scroll"><table class="tk-table"><thead><tr><th></th>${p.cols.map(c => `<th>${richLite(c)}</th>`).join("")}</tr></thead>
          <tbody>${p.filas.map(r => `<tr class="${r.key ? "key" : ""}"><th>${richLite(r.k)}</th>${p.cols.map((_, j) => `<td>${richLite(r["abcd"[j]] || "—")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
        ${p.igual ? `<p class="tk-igual"><span>${EU ? "Berdina" : "En común"}</span>${richLite(p.igual)}</p>` : ""}
        ${p.extra ? "" : `<button type="button" class="tk-go" data-tk-go="${all.indexOf(p)}">${EU ? "Diapositiban ikusi" : "Ver en las diapositivas"} →</button>`}
      </article>`;
    };
    app.innerHTML = `
      <button class="back" type="button" data-back>← ${EU ? "Gai guztiak" : "Todos los temas"}</button>
      <section class="fam-head enter"><span class="kicker">🎯 ${EU ? "Azterketako trukoak" : "Trucos de examen"} · ${esc(SUBJECT)}</span><h1>${EU ? "Nahasten dena, elkarren ondoan" : "Lo que se confunde, lado a lado"}</h1>
        <span class="muted">${EU ? `${all.length} konparaketa gai guztietakoak. Lerro nabarmendua da gakoa.` : `${all.length} comparativas de todos los temas. La fila resaltada es la clave que decide.`}</span></section>
      <div class="tr-tools enter"><input class="drug-q" type="search" placeholder="${EU ? "Bilatu: penfigoa, abszesua…" : "Busca: pénfigo, abscesos, urticaria…"}" value="${esc(state.tkQ || "")}" data-tk-q>
        <div class="tr-filters tk-temas"><button type="button" class="${state.tkT ? "" : "on"}" data-tk-t="">${EU ? "Denak" : "Todos"}</button>${temasCon.map(t => `<button type="button" class="${state.tkT === t.id ? "on" : ""}" data-tk-t="${t.id}">${esc(t.etiqueta)}</button>`).join("")}</div></div>
      <div class="tk-grid enter">${list.map(card).join("") || `<p class="muted">${EU ? "Ezer ez" : "Nada con"} «${esc(state.tkQ || "")}»</p>`}</div>`;
    app.querySelector("[data-back]").onclick = () => setView({ view: "todos" });
    app.querySelectorAll("[data-tk-t]").forEach(b => b.onclick = () => { state.tkT = b.dataset.tkT; app.classList.add("quiet"); renderTrucos(); });
    app.querySelectorAll("[data-tk-go]").forEach(b => b.onclick = () => {
      const p = all[Number(b.dataset.tkGo)], t = p.temas[0], deck = window.ESTUDIO.diapos[t.id];
      const k = deck ? deck.slides.findIndex(s => s.patron && s.patron.h === p.h) : -1;
      state.temaId = t.id; state.returnTo = "trucos"; openSlides(t, Math.max(0, k));
    });
    const inp = app.querySelector("[data-tk-q]");
    inp.oninput = () => { state.tkQ = inp.value; const pos = inp.selectionStart; app.classList.add("quiet"); renderTrucos(); const n = app.querySelector("[data-tk-q]"); n.focus(); n.setSelectionRange(pos, pos); };
  }

  // Asignaturas del curso de esta página que ya tienen contenido (Vista global y demás); la lista está en cursos.js
  const SUBJECTS = CFG.subjects || (CUR ? CUR.de(CURSO).filter(a => !a.laster) : []);
  // ---------- Agenda de lectura: cuándo y cada cuánto lees cada tema ----------
  // Lecturas enteras = días con el tema en act[día].dk; días abiertos = act[día].tm.
  // Releer recomendado: repaso espaciado sobre las lecturas enteras (1, 2, 3, 4 y 5 días como máximo, a petición de Ander),
  // más corto si fallas las preguntas del tema y nunca después del examen.
  const SPACING = [1, 2, 3, 4, 5];
  let gvSort = "tema";
  // Secciones plegadas de la Vista global: se recuerda cuáles dejas abiertas
  function gvOpen(id, open) {
    let m = {};
    try { m = JSON.parse(localStorage.getItem(KEY("gv-open")) || "{}"); } catch { /* sin almacenamiento */ }
    if (open === undefined) return !!m[id];
    m[id] = open;
    try { localStorage.setItem(KEY("gv-open"), JSON.stringify(m)); } catch { /* sin almacenamiento */ }
  }
  try { gvSort = localStorage.getItem(KEY("gv-sort")) || "tema"; } catch { /* sin almacenamiento */ }
  const keyToDate = k => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
  const dayDiff = (a, b) => Math.round((keyToDate(b) - keyToDate(a)) / DAY);
  const addDays = (k, n) => { const d = keyToDate(k); d.setDate(d.getDate() + n); return todayKey(d); };
  const agoText = n => n === 0 ? "hoy" : n === 1 ? "ayer" : `hace ${n} días`;
  const inText = n => n < 0 ? `atrasado ${-n} ${n === -1 ? "día" : "días"}` : n === 0 ? "hoy" : n === 1 ? "mañana" : `en ${n} días`;
  function readingOf(t) {
    const deck = window.ESTUDIO.diapos[t.id];
    const acts = Object.entries(progress.act || {}).sort(([a], [b]) => a < b ? -1 : 1);
    // (30/11) además de «dk», el día en que se terminó la última lectura y los días en que se cerró una ronda: así la barrita
    // cuadra con lo que dice la tarjeta aunque un dispositivo no haya subido su registro del día
    const r0 = readOf(t);
    const reads = [...new Set([...acts.filter(([, a]) => (a.dk || []).includes(t.id)).map(([k]) => k),
      ...(r0.fin ? [todayKey(new Date(r0.fin))] : []), ...rondasOf(t.id).filter(x => x.f).map(x => x.f)])].sort();
    const opened = acts.filter(([, a]) => (a.tm || []).includes(t.id)).map(([k]) => k);
    const r = readOf(t);
    const n = Math.max(r.n || 0, reads.length);
    const today = todayKey();
    const lastRead = reads.at(-1) || null;
    const lastOpen = opened.at(-1) || (r.t ? todayKey(new Date(r.t)) : null);
    const gaps = list => list.length > 1 ? dayDiff(list[0], list.at(-1)) / (list.length - 1) : null;
    const every = gaps(reads), everyOpen = gaps(opened);
    // Aciertos en las preguntas del tema (si hay suficientes)
    let ok = 0, ko = 0;
    for (const it of itemsOfTema(t)) { const p = progress.items[it.id]; if (p) { ok += p.ok || 0; ko += p.ko || 0; } }
    const acc = ok + ko >= 8 ? ok / (ok + ko) : null;
    let next = null, interval = null;
    if (lastRead) {
      const factor = acc === null ? 1 : acc < .6 ? .6 : acc < .75 ? .8 : 1;
      interval = Math.max(1, Math.round(SPACING[Math.min(n, SPACING.length) - 1] * factor));
      next = addDays(lastRead, interval);
      const ex = daysToExam();
      if (ex !== null && ex >= 1 && dayDiff(today, next) >= ex) next = addDays(today, Math.max(lastRead === today ? 1 : 0, ex - 1));   // leído hoy: no toca releer hoy
    }
    const rs = timeOn() ? rondasVis(t.id) : [];
    const closed = rs.filter(x => x.f);
    const avgRound = closed.length ? closed.reduce((a, x) => a + x.s, 0) / closed.length : null;
    const total = deck?.slides.length || 0;
    const midway = !!deck && !!lastOpen && (!lastRead || lastOpen > lastRead) && (r.last || 0) > 0 && (r.last || 0) < total - 1;
    let status, due = next ? dayDiff(today, next) : null;
    if (!deck) status = { cls: "none", txt: "Sin diapositivas" };
    else if (!lastOpen) status = { cls: "new", txt: "Sin empezar" };
    else if (!lastRead) status = { cls: "mid", txt: `A medias · ${(r.last || 0) + 1}/${total}` };
    else if (due < 0) status = { cls: "late", txt: `Releer · ${inText(due)}` };
    else if (due === 0) status = { cls: "today", txt: "Toca releer hoy" };
    else status = { cls: "ok", txt: `Releer ${inText(due)} · ${fmtDay(next)}` };
    return { t, deck, n, reads, opened, lastRead, lastOpen, every, everyOpen, acc, next, interval, due, rs, avgRound, midway, status, total, sinceOpen: lastOpen ? dayDiff(lastOpen, today) : null };
  }
  // Línea de tiempo de 5 semanas atrás + 2 adelante: ● leído entero · • abierto · ○ toca releer
  function readingStrip(x, from = -34, to = 14) {
    const today = todayKey(), cells = [];
    for (let k = from; k <= to; k++) {
      const key = addDays(today, k);
      const cls = [k === 0 ? "now" : "", k > 0 ? "fut" : "", x.reads.includes(key) ? "read" : x.opened.includes(key) ? "open" : "", (x.due !== null && x.due < 0 ? k === 0 : x.next === key) ? (x.due < 0 ? "next late" : "next") : ""].filter(Boolean).join(" ");
      cells.push(`<i class="${cls}" title="${fmtDay(key)}${x.reads.includes(key) ? " · leído entero" : x.opened.includes(key) ? " · abierto" : ""}${x.next === key ? " · toca releer" : ""}"></i>`);
    }
    return `<div class="rd-strip">${cells.join("")}</div>`;
  }
  // ---------- Lecturas de todas las asignaturas (12/11/2026, Ander: «visión global de todas las asignaturas, no una a una») ----------
  // Cada asignatura deja en este dispositivo un resumen de sus lecturas al abrirla; la Vista global las junta todas.
  const LECT_KEY = store => "estudio-lect-v1:" + store;
  function saveLect(rows) {
    try {
      rows = rows || temas.filter(t => window.ESTUDIO.diapos[t.id]).map(readingOf);
      localStorage.setItem(LECT_KEY(STORE), JSON.stringify({ at: Date.now(), temas: rows.map(x => ({ id: x.t.id, e: x.t.etiqueta, ti: x.t.titulo, total: x.total, n: x.n, reads: x.reads, opened: x.opened.slice(-60), lastRead: x.lastRead, lastOpen: x.lastOpen, next: x.next })) }));
    } catch { /* sin almacenamiento */ }
  }
  function lectOf(sub, liveRows) {
    if (sub.store === STORE) return liveRows;
    let data = null;
    try { data = JSON.parse(localStorage.getItem(LECT_KEY(sub.store)) || "null"); } catch { /* nada guardado */ }
    if (!Array.isArray(data?.temas)) return null;
    const today = todayKey();
    const gaps = list => list.length > 1 ? dayDiff(list[0], list.at(-1)) / (list.length - 1) : null;
    return data.temas.map(r => {
      const reads = r.reads || [], due = r.next ? dayDiff(today, r.next) : null;
      const cls = !r.lastOpen && !r.n ? "new" : !r.lastRead ? "mid" : due < 0 ? "late" : due === 0 ? "today" : "ok";
      return { t: { id: r.id, etiqueta: r.e, titulo: r.ti }, n: r.n || 0, reads, opened: r.opened || [], lastRead: r.lastRead, lastOpen: r.lastOpen, next: r.next, due, every: gaps(reads), sinceOpen: r.lastOpen ? dayDiff(r.lastOpen, today) : null, total: r.total, status: { cls } };
    });
  }
  // ---------- Vista global: panel (12/11/2026, Ander: «un panel bien hecho, más profesional») ----------
  // Fondo neutro, tarjetas blancas con borde fino, un solo acento (el de la app) y verde/ámbar/rojo solo para el estado.
  let glSel = null; // pestaña elegida en «Lecturas por tema» (solo en esta página)
  const SHORT_SUB = { derma: "Derma", orl: "ORL", kardio: "Kardio", neuro: "Neuro", kirugia: "Kirurgia", anatomia: "AP", so: "SO" };
  const shortSub = sub => sub.short || SHORT_SUB[sub.id] || sub.name;
  function summaryTop(o) {
    const today = todayKey();
    const done = doneToday(), goal = progress.goal, days = daysToExam();
    const everything = temas.flatMap(t => itemsOfTema(t));
    const dueAll = everything.filter(it => isDue(it.id)).length;
    const tomorrow = new Date(); tomorrow.setHours(24, 0, 0, 0);
    const dueTomorrow = everything.filter(it => { const d = progress.items[it.id]?.due; return d && d > Date.now() && d < tomorrow.getTime() + DAY; }).length;
    const subs = SUBJECTS.map(sub => ({ sub, rows: lectOf(sub, o.readRows) }));
    const all = subs.flatMap(x => x.rows || []);
    const subOf = x => subs.find(y => (y.rows || []).includes(x))?.sub;
    const readToday = all.filter(x => x.lastRead === today).length;
    const dueRead = all.filter(x => x.due !== null && x.due <= 0).sort((a, b) => a.due - b.due);
    const readGoal = Math.max(1, readToday + Math.min(3, dueRead.length)); // como mucho 3 relecturas por día como objetivo
    const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
    const dd = n => `${n} ${n === 1 ? "día" : "días"}`;
    const status = x => x.due === null ? (x.status.cls === "mid" ? ["mid", "A medias"] : ["none", "—"])
      : x.due < 0 ? ["late", `Atrasado ${dd(-x.due)}`] : x.due === 0 ? ["today", "Hoy"] : ["ok", x.due === 1 ? "Mañana" : `En ${dd(x.due)}`];
    const lastTxt = x => x.lastRead ? (dayDiff(x.lastRead, today) === 0 ? "Hoy" : dayDiff(x.lastRead, today) === 1 ? "Ayer" : `Hace ${dd(dayDiff(x.lastRead, today))}`) : x.lastOpen ? "Solo abierto" : "—";
    const link = (x, sub, cls, inner) => sub.store === STORE
      ? `<button type="button" class="${cls}" data-gv-read="${esc(x.t.id)}" title="${esc(x.t.titulo)}">${inner}</button>`
      : `<a class="${cls}" href="${sub.href}#tema-${encodeURIComponent(x.t.id)}" title="${esc(x.t.titulo)}">${inner}</a>`;

    // --- Cifras clave (todas las asignaturas)
    const totalR = all.reduce((a, x) => a + x.n, 0), readT = all.filter(x => x.n > 0).length;
    const evAll = all.map(x => x.every).filter(v => v !== null), avgAll = evAll.length ? evAll.reduce((a, v) => a + v, 0) / evAll.length : null;
    const lastAny = all.map(x => x.lastRead).filter(Boolean).sort().at(-1);
    const per = Array.from({ length: 14 }, (_, k) => { const key = addDays(today, k - 13); return all.reduce((a, x) => a + (x.reads.includes(key) ? 1 : 0), 0); });
    const pmax = Math.max(1, ...per);
    const spark = `<svg class="pv-spark" viewBox="0 0 140 32" preserveAspectRatio="none" aria-hidden="true">${per.map((n, i) => `<rect x="${i * 10 + 1}" y="${32 - (n ? Math.max(3, n / pmax * 30) : 1.5)}" width="8" height="${n ? Math.max(3, n / pmax * 30) : 1.5}" rx="1.5" class="${i === 13 ? "now" : ""}"/>`).join("")}</svg>`;
    const kpis = `<section class="pv-kpis enter">
        <div class="pv-kpi" style="--k:#6d5dfc"><span class="pv-l"><span class="pv-ki">${ico("book")}</span>Lecturas</span><b class="pv-v">${totalR}</b><span class="pv-s">últimos 14 días</span>${spark}</div>
        <div class="pv-kpi" style="--k:#0e9f8b"><span class="pv-l"><span class="pv-ki">${ico("cards")}</span>Temas leídos</span><b class="pv-v">${readT}<small>/${all.length}</small></b><span class="pv-bar"><i style="width:${all.length ? readT / all.length * 100 : 0}%"></i></span><span class="pv-s">al menos una vez entero</span></div>
        <div class="pv-kpi" style="--k:#2f80ed"><span class="pv-l"><span class="pv-ki">${ico("clock")}</span>Entre lecturas</span><b class="pv-v">${avgAll !== null ? avgAll.toFixed(1).replace(".", ",") : "—"}<small>${avgAll !== null ? " días" : ""}</small></b><span class="pv-s">de media${lastAny ? ` · última ${agoText(dayDiff(lastAny, today))}` : ""}</span></div>
        <div class="pv-kpi ${dueRead.length ? "warn" : ""}" style="--k:#f08c00"><span class="pv-l"><span class="pv-ki">${ico("repeat")}</span>Por releer</span><b class="pv-v">${dueRead.length}</b><span class="pv-s">${dueRead.length ? "hoy o con retraso" : "todo al día"}</span></div>
        <div class="pv-kpi" style="--k:#ef5a3c"><span class="pv-l"><span class="pv-ki">${ico("flame")}</span>Racha</span><b class="pv-v">${o.streakN}<small> ${o.streakN === 1 ? "día" : "días"}</small></b><span class="pv-s">cumpliendo la meta</span></div>
      </section>`;

    // --- Tabla de lecturas por tema de la asignatura elegida
    // 17/11: antes se guardaba una sola pestaña para todas las asignaturas y en Derma salía ORL. Ahora cada página
    // abre con su propia asignatura; la pestaña elegida solo dura mientras sigues en esa asignatura.
    let sel = glSel || STORE;
    if (!subs.some(x => x.sub.store === sel && x.rows)) sel = STORE;
    const tabs = subs.map(({ sub, rows }) => {
      const r = rows ? rows.filter(x => x.n > 0).length : 0;
      return `<button type="button" class="pv-tab ${sub.store === sel ? "on" : ""}" data-gl-sel="${esc(sub.store)}" style="--sc:${sub.color}" ${rows ? "" : `disabled title="Ábrela una vez en este dispositivo para ver sus lecturas"`}><i></i>${esc(shortSub(sub))}<small>${rows ? `${r}/${rows.length}` : "—"}</small></button>`;
    }).join("");
    const cur = subs.find(x => x.sub.store === sel), csub = cur.sub, crows = cur.rows || [];
    const started = crows.filter(x => x.lastOpen || x.n > 0), fresh = crows.filter(x => !x.lastOpen && !x.n);
    const nmax = Math.max(1, ...crows.map(x => x.n));
    const table = `<section class="pv-card pv-main enter" style="--sc:${csub.color}">
        <header class="pv-ch"><h3><span class="pv-hi">${ico("book")}</span>Lecturas por tema</h3><nav class="pv-tabs" aria-label="Asignatura">${tabs}</nav></header>
        ${started.length ? `<div class="pv-th" aria-hidden="true"><span>Tema</span><span>Lecturas</span><span>Media</span><span>Última</span><span>Releer</span></div>
        <div class="pv-rows">${started.map(x => { const [sc, st] = status(x); return link(x, csub, "pv-tr", `
          <span class="pv-t"><b>${esc(x.t.etiqueta)}</b><span>${esc(x.t.titulo)}</span></span>
          <span class="pv-n"><b>${x.n}</b><span class="pv-nb"><i style="width:${x.n / nmax * 100}%"></i></span></span>
          <span class="pv-m">${x.every !== null ? `${Math.round(x.every)} d` : "—"}</span>
          <span class="pv-m">${lastTxt(x)}</span>
          <span class="pv-st ${sc}">${st}</span>`); }).join("")}</div>` : `<p class="pv-empty">Aún no has abierto ningún tema de ${esc(csub.name)}.</p>`}
        ${fresh.length ? `<details class="pv-fresh"><summary>Sin empezar · ${fresh.length}</summary><div>${fresh.map(x => link(x, csub, "pv-chip", `<b>${esc(x.t.etiqueta)}</b>${esc(x.t.titulo)}`)).join("")}</div></details>` : ""}
      </section>`;

    // --- Columna derecha: Hoy, Por releer, Rendimiento
    const bar = (v, max) => `<span class="pv-bar"><i style="width:${Math.min(100, max ? v / max * 100 : 0)}%"></i></span>`;
    const hoy = `<section class="pv-card pv-hoy enter">
        <header class="pv-ch"><h3><span class="pv-hi">${ico("target")}</span>Hoy</h3>${days !== null && days >= 0 ? `<span class="pv-tag">${dd(days)} al examen</span>` : ""}</header>
        <div class="pv-prog"><span>Preguntas</span><b>${done}<small>/${goal}</small></b>${bar(done, goal)}</div>
        <div class="pv-prog"><span>Relecturas</span><b>${readToday}<small>/${readGoal}</small></b>${bar(readToday, readGoal)}</div>
        <div class="pv-set">
          <label>Preguntas al día<select data-goal>${[15, 30, 50, 80, 120].map(g => `<option value="${g}" ${g === goal ? "selected" : ""}>${g}</option>`).join("")}</select></label>
          <label>Examen<input type="date" data-exam-date value="${esc(progress.examDate)}"></label>
        </div>
        <button class="pv-btn" type="button" data-hoy-go>${dueAll ? `Repasar ahora<span>${dueAll}</span>` : "Practicar un tema"}</button>
        <p class="pv-foot">${dueAll ? "Repasos de todos los temas" : "Sin repasos pendientes"} · mañana ${dueTomorrow}${o.datosHoy ? ` · <button type="button" class="pv-a" data-gv-datos>${o.datosHoy} de Mis datos</button>` : ""}</p>
      </section>`;
    const releer = `<section class="pv-card pv-rel enter">
        <header class="pv-ch"><h3><span class="pv-hi">${ico("repeat")}</span>Por releer</h3><span class="pv-tag">${dueRead.length}</span></header>
        ${dueRead.length ? `<div class="pv-list">${dueRead.slice(0, 6).map(x => { const s = subOf(x), [sc, st] = status(x); return s ? link(x, s, "pv-li", `<i style="background:${s.color}"></i><span class="pv-li-t"><b>${esc(x.t.etiqueta)}</b>${esc(x.t.titulo)}</span><span class="pv-st ${sc}">${sc === "late" ? `${-x.due} d` : st}</span>`) : ""; }).join("")}</div>
        ${dueRead.length > 6 ? `<p class="pv-foot">y ${dueRead.length - 6} más en sus asignaturas</p>` : ""}` : `<p class="pv-empty">Todo al día.</p>`}
      </section>`;
    const domP = o.total ? Math.round(o.mastered / o.total * 100) : 0;
    const rend = `<section class="pv-card pv-rend enter">
        <header class="pv-ch"><h3><span class="pv-hi">${ico("chart")}</span>Rendimiento</h3><span class="pv-tag">${esc(shortSub(SUBJECTS.find(s => s.store === STORE) || { name: SUBJECT }))}</span></header>
        <div class="pv-prog"><span>Dominado</span><b>${domP}<small>%</small></b>${bar(domP, 100)}</div>
        <div class="pv-pair">
          <div><span>Aciertos</span><b>${o.acc === null ? "—" : o.acc + "%"}</b><small>${o.ok} bien · ${o.ko} mal</small></div>
          <div><span>Preguntas</span><b>${o.mastered}<small>/${o.total}</small></b><small>dominadas</small></div>
        </div>
        <div class="pv-acts">
          <button type="button" data-g-weak ${o.weakN ? "" : "disabled"}>Puntos débiles<b>${o.weakN}</b></button>
          <button type="button" data-g-conf ${o.confN ? "" : "disabled"}>Confusiones<b>${o.confN}</b></button>
        </div>
        ${o.weakFams.length ? `<div class="pv-list">${o.weakFams.slice(0, 3).map(x => `<button class="pv-li" type="button" data-pg-fam="${x.t.id}|${x.fam.id}"><i class="weak"></i><span class="pv-li-t"><b>${esc(x.t.etiqueta)}</b>${esc(x.fam.nombre)}</span><span class="pv-chev">›</span></button>`).join("")}</div>` : ""}
      </section>`;
    return kpis + `<div class="pv-cols">${table}<aside class="pv-side">${hoy}${releer}${rend}</aside></div>`;
  }
  // ---------- Visión global de la asignatura ----------
  function renderProgress() {
    const now = Date.now();
    const readRows = temas.filter(t => window.ESTUDIO.diapos[t.id]).map(readingOf);
    saveLect(readRows);
    const readMax = Math.max(0, ...readRows.map(x => x.n));
    const readStarted = readRows.filter(x => x.n > 0).length;
    const readTotal = readRows.reduce((a, x) => a + x.n, 0);
    const readLate = readRows.filter(x => x.due !== null && x.due <= 0).length;
    const readStalest = readRows.filter(x => x.sinceOpen !== null).sort((a, b) => b.sinceOpen - a.sinceOpen)[0] || null;
    const urg = x => x.due !== null ? x.due : x.status.cls === "mid" ? -0.5 : x.status.cls === "new" ? 900 : 999;
    const readSorted = gvSort === "urg" ? [...readRows].sort((a, b) => urg(a) - urg(b)) : readRows;
    const plan14 = Array.from({ length: 14 }, (_, k) => {
      const key = addDays(todayKey(), k);
      const items = readRows.filter(x => x.next && (k === 0 ? x.due <= 0 : x.next === key));
      const d = keyToDate(key);
      return { k, label: k === 0 ? "Hoy" : k === 1 ? "Mañana" : d.toLocaleDateString("es-ES", { weekday: "short", day: "numeric", month: "short" }), items, secs: items.reduce((a, x) => a + (x.avgRound || 0), 0) };
    }).filter(d => d.items.length);
    const rows = temas.map(t => {
      const its = itemsOfTema(t);
      let seen = 0, mastered = 0, ok = 0, ko = 0, due = 0;
      for (const it of its) {
        const p = progress.items[it.id];
        if (!p) continue;
        seen++; if (p.l >= 3) mastered++;
        ok += p.ok || 0; ko += p.ko || 0;
        if (p.due && p.due <= now) due++;
      }
      return { t, total: its.length, seen, mastered, learning: seen - mastered, ok, ko, due };
    }).filter(r => r.total);
    const sum = k => rows.reduce((n, r) => n + r[k], 0);
    const total = sum("total"), seen = sum("seen"), mastered = sum("mastered"), ok = sum("ok"), ko = sum("ko"), due = sum("due");
    const answered = Object.values(progress.daily).reduce((n, v) => n + (Number(v) || 0), 0);
    const acc = ok + ko ? Math.round(ok / (ok + ko) * 100) : null;
    const pct = n => total ? Math.round(n / total * 100) : 0;
    const days = daysToExam();
    // Actividad de las últimas 12 semanas (de lunes a domingo)
    const start = new Date(); start.setHours(0, 0, 0, 0);
    start.setDate(start.getDate() - ((start.getDay() + 6) % 7) - 7 * 11);
    const cells = [];
    ["L", "", "X", "", "V", "", "D"].forEach(x => cells.push(`<span class="hm-d">${x}</span>`));
    for (let i = 0; i < 84; i++) {
      const d = new Date(start); d.setDate(start.getDate() + i);
      const key = todayKey(d), q = progress.daily[key] || 0, a = progress.act?.[key] || {};
      // Cuenta también lo leído: 3 diapositivas o 1 ficha ≈ 1 pregunta
      const n = q + Math.round((a.s || 0) / 3) + (a.f || 0);
      const lvl = d > new Date() ? -1 : !n ? 0 : n < progress.goal / 2 ? 1 : n < progress.goal ? 2 : n < progress.goal * 2 ? 3 : 4;
      const parts = [q && `${q} preguntas`, a.s && `${a.s} diapositivas`, a.f && `${a.f} fichas`].filter(Boolean).join(" · ") || "nada";
      cells.push(`<i class="hm l${lvl}" title="${d.toLocaleDateString("es-ES", { weekday: "short", day: "numeric", month: "short" })}: ${parts}"></i>`);
    }
    const months = Array.from({ length: 12 }, (_, w) => { const d = new Date(start); d.setDate(start.getDate() + w * 7); const prev = new Date(d); prev.setDate(d.getDate() - 7); return w === 0 || prev.getMonth() !== d.getMonth() ? d.toLocaleDateString("es-ES", { month: "short" }) : ""; });
    const activeDays = Object.values(progress.daily).filter(v => v > 0).length;
    // Repasos de los próximos 7 días
    const t0 = new Date(); t0.setHours(0, 0, 0, 0);
    const fc = Array.from({ length: 7 }, (_, i) => {
      const a = t0.getTime() + i * DAY, b = a + DAY;
      let n = 0;
      for (const p of Object.values(progress.items)) if (p.due && (i === 0 ? p.due < b : p.due >= a && p.due < b)) n++;
      return { n, label: i === 0 ? "Hoy" : new Date(a).toLocaleDateString("es-ES", { weekday: "short" }).replace(".", "") };
    });
    const fmax = Math.max(1, ...fc.map(f => f.n));
    const exams = progress.exams.slice(-8).reverse();
    const famName = id => { for (const t of temas) { const f = t.familias.find(x => x.id === id); if (f) return f.nombre; } return id; };
    const days14 = Array.from({ length: 21 }, (_, k) => { const d = new Date(); d.setDate(d.getDate() - k); return d; });
    const dayRows = days14.map(d => {
      const key = todayKey(d), a = progress.act?.[key] || {}, q = progress.daily[key] || 0;
      const done = [...(a.dk || []).map(id => {
        const rs = timeOn() ? rondasOf(id).map((x, k) => ({ ...x, k })).filter(x => x.f === key) : [];
        return `📖 Tema ${temaById(id)?.etiqueta || id} entero${rs.length ? ` · ${rs.map(x => `ronda ${x.k + 1} en ${fmtTime(x.s)}`).join(", ")}` : ""}`;
      }), ...(a.fm || []).map(id => `🗂 ${famName(id)}`)];
      const today = todayKey() === key;
      const yest = (() => { const y = new Date(); y.setDate(y.getDate() - 1); return todayKey(y) === key; })();
      return { label: today ? "Hoy" : yest ? "Ayer" : d.toLocaleDateString("es-ES", { weekday: "short", day: "numeric", month: "short" }), q, s: a.s || 0, f: a.f || 0, tm: timeOn() ? daySecs(key) : 0, done };
    }).filter(d => d.q || d.s || d.f || d.tm || d.done.length);
    const allCases = casesN(temas);
    const allPhotos = temas.flatMap(t => itemsOfTema(t)).filter(isPhotoItem).length;
    const gTile = (attr, icon, title, sub, tone, n = null, off = false) => `<button class="tile tone-${tone}" type="button" ${attr} ${off ? "disabled" : ""}>
        <span class="tile-ico" aria-hidden="true">${icon}</span><span class="tile-txt"><b>${title}</b><span>${sub}</span></span>${n ? `<span class="tile-n">${n}</span>` : ""}</button>`;
    const weakFams = temas.flatMap(t => t.familias.map(fam => {
      const its = itemsOfFamily(t, fam);
      return { t, fam, w: its.reduce((n, it) => n + Math.max(0, weakness(it.id)), 0) };
    })).filter(x => x.w > 0).sort((a, b) => b.w - a.w).slice(0, 5);
    // Vista global compacta (25/10): Hoy, 4 cifras, una tabla por tema, fallos y el resto plegado
    const readById = new Map(readRows.map(x => [x.t.id, x]));
    const rereadToday = readRows.filter(x => x.due !== null && x.due <= 0);
    const datosHoy = datosDue(null).length, datosN = datosAll().length;
    const weakN = temas.flatMap(t => itemsOfTema(t)).filter(it => weakness(it.id) > 0).length;
    const confN = Object.keys(progress.confusions || {}).filter(k => k.split("|").every(id => FICHA.has(id))).length;
    const withEjes = temas.filter(ejesOf);
    const streakN = dayStreak();
    const tblRows = gvSort === "urg"
      ? [...rows].sort((a, b) => { const ra = readById.get(a.t.id), rb = readById.get(b.t.id); return (ra ? urg(ra) : 999) - (rb ? urg(rb) : 999) || b.due - a.due; })
      : rows;
    const FOLD_ICO = { dominio: "chart", practicar: "target", lectura: "book", actividad: "cal", datos: "pin" };
    const fold = (id, _e, _c, title, sub, body) => `<details class="pv-fold f-${id}" data-fold="${id}" ${gvOpen(id) ? "open" : ""}><summary><span class="pv-fi">${ico(FOLD_ICO[id] || "chart")}</span><span class="pv-fold-t"><b>${title}</b><small>${sub}</small></span><span class="pv-chev" aria-hidden="true">›</span></summary><div class="pv-fold-body">${body}</div></details>`;
    app.innerHTML = `
      ${temaBar(temaById(state.temaId), true)}
      <section class="pv-head enter">
        <div><h1>Resumen</h1><span class="pv-date">${new Date().toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" })}</span></div>
        <nav class="pv-seg" aria-label="Asignatura">${SUBJECTS.map(sub => `<a href="${sub.href}#global" class="${sub.store === STORE ? "on" : ""}" style="--sc:${sub.color}" title="${esc(sub.name)}" ${sub.store === STORE ? 'aria-current="page"' : ""}><i></i>${esc(shortSub(sub))}</a>`).join("")}</nav>
      </section>
      ${summaryTop({ readRows, mastered, total, acc, ok, ko, streakN, weakN, confN, weakFams, datosHoy })}
      <h2 class="pv-h2 enter">Más</h2>
      <div class="pv-group enter">
      ${fold("dominio", "📊", "#34c759", "Dominio por tema", `${pct(mastered)}% dominado · ${due ? `${due} repasos hoy` : "sin repasos hoy"}`, `
        <div class="pg-head"><span class="kicker">Por temas · pulsa el nombre para abrirlo</span>
          <span class="gv-sort" role="group" aria-label="Ordenar"><button type="button" data-gv-sort="tema" class="${gvSort === "tema" ? "on" : ""}">Por tema</button><button type="button" data-gv-sort="urg" class="${gvSort === "urg" ? "on" : ""}">Lo que toca antes</button></span></div>
        <div class="gt-head" aria-hidden="true"><span>Tema</span><span>Dominado</span><span>Leído</span><span>Releer</span><span>Rep.</span></div>
        <div class="gt-rows">${tblRows.map(r => { const x = readById.get(r.t.id); const p = Math.round(r.mastered / r.total * 100); return `<div class="gt-row ${x ? "st-" + x.status.cls : ""}">
          <button class="pg-name" type="button" data-pg-tema="${r.t.id}" title="${esc(r.t.titulo)}"><b>${r.t.etiqueta}</b><span>${esc(r.t.titulo)}</span></button>
          <span class="gt-dom"><span class="pg-bar"><i class="m" style="width:${r.mastered / r.total * 100}%"></i><i class="s" style="width:${r.learning / r.total * 100}%"></i></span><b>${p}%</b></span>
          <span class="gt-read">${x && x.n ? `📖 ${x.n}×` : "—"}</span>
          ${x && x.deck ? `<button type="button" class="rd-status gt-st" data-gv-read="${r.t.id}" title="${esc(x.status.txt)}">${esc(x.status.cls === "ok" ? `en ${x.due} ${x.due === 1 ? "día" : "días"}` : x.status.cls === "today" ? "hoy" : x.status.cls === "late" ? "atrasado" : x.status.cls === "mid" ? "a medias" : "sin leer")}</button>` : `<span class="gt-read">—</span>`}
          <span class="gt-due ${r.due ? "on" : ""}">${r.due || "—"}</span>
        </div>`; }).join("")}</div>
        <span class="pg-legend small"><i class="m"></i>Dominadas <i class="s"></i>Aprendiendo <i class="n"></i>Sin ver · «Rep.» = repasos pendientes de hoy</span>
      `)}
      ${fold("practicar", "🏁", "#ff9500", "Practicar todo el temario mezclado", "repaso, casos, fotos, examen", `<div class="tiles">
          ${gTile("data-g-review", "⏰", "Repasar todo", due ? "Repasos pendientes" : "Nada pendiente", "amber", due, !due)}
          ${gTile("data-g-cases", "🩺", "Casos de todo", `${allCases} casos`, "mint", null, !allCases)}
          ${gTile("data-g-photos", "📷", "Fotos de todo", allPhotos ? `${allPhotos} fotos` : "Sin fotos aún", "yellow", null, !allPhotos)}
          ${gTile("data-g-exam", "🏁", "Examen global", "40 preguntas", "blue")}
        </div>
        ${withEjes.length ? `<div class="pg-head"><span class="kicker">Entrenadores · temas ${withEjes.map(t => t.etiqueta).join(", ")} mezclados</span><button class="btn ghost" type="button" data-g-drugs>💊 Mapa de fármacos</button></div>
        <div class="tiles">${TRAINERS.map(tr => gTile(`data-g-trainer="${tr.id}"`, tr.ico, tr.name, tr.sub, tr.tone, null, !trainerItems(tr.id, withEjes).length)).join("")}</div>` : ""}`)}
      ${fold("lectura", "📖", "#32ade6", "Plan de lectura", `${readLate ? `${readLate} por releer · ` : ""}próximos 14 días y detalle por tema`, `
        ${plan14.length ? `<div class="gv-plan">${plan14.map(d => `<div class="gv-day ${d.k === 0 ? "today" : ""}"><span class="pg-date">${d.label}</span><span class="gv-day-items">${d.items.map(x => `<button type="button" class="gv-chip ${x.due < 0 ? "late" : ""}" data-gv-read="${x.t.id}"><b>${x.t.etiqueta}</b>${esc(x.t.titulo)}${x.avgRound ? ` · ≈${fmtTime(x.avgRound)}` : ""}</button>`).join("")}</span>${d.secs ? `<span class="gv-day-t">≈${fmtTime(d.secs)}</span>` : ""}</div>`).join("")}</div>` : `<p class="muted">Lee algún tema entero y aquí te iré poniendo cuándo releerlo.</p>`}
        <div class="rd-legend"><span><i class="read"></i>leído entero</span><span><i class="open"></i>abierto</span><span><i class="next"></i>toca releer</span><span><i class="now"></i>hoy</span><span class="rd-span">5 semanas atrás · 2 semanas adelante</span></div>
        <div class="rd-rows">${readSorted.map(x => `<details class="rd-row st-${x.status.cls}">
          <summary>
            <span class="pg-name" title="${esc(x.t.titulo)}"><b>${x.t.etiqueta}</b><span>${esc(x.t.titulo)}</span></span>
            ${readingStrip(x)}
            <span class="rd-status">${esc(x.status.txt)}</span>
            <span class="rd-meta">
              <span class="rd-count" style="--w:${readMax ? x.n / readMax * 100 : 0}%" title="Veces leído entero frente al tema que más has leído">📖 <b>${x.n}</b> ${x.n === 1 ? "vez" : "veces"}</span>
              ${x.lastOpen ? `<span>Última: <b>${agoText(x.sinceOpen)}</b>${x.lastRead && x.lastRead !== x.lastOpen ? ` · entero ${agoText(dayDiff(x.lastRead, todayKey()))}` : ""}</span>` : ""}
              ${x.every !== null ? `<span>Lo lees cada <b>~${Math.round(x.every)} ${Math.round(x.every) === 1 ? "día" : "días"}</b></span>` : x.everyOpen !== null ? `<span>Lo abres cada <b>~${Math.round(x.everyOpen)} ${Math.round(x.everyOpen) === 1 ? "día" : "días"}</b></span>` : ""}
              ${x.avgRound ? `<span>⏱ <b>${fmtTime(x.avgRound)}</b> por ronda</span>` : ""}
            </span>
          </summary>
          <div class="rd-detail">
            ${x.interval ? `<p>Recomendación: releerlo cada <b>${x.interval} ${x.interval === 1 ? "día" : "días"}</b> (lectura ${x.n + 1}${x.acc !== null ? ` · aciertas el ${Math.round(x.acc * 100)}% de sus preguntas` : ""}). Próxima: <b>${fmtDay(x.next)}</b>${x.avgRound ? `, unos ${fmtTime(x.avgRound)}` : ""}.</p>` : x.deck ? `<p>${x.lastOpen ? "Termínalo entero y te digo cuándo releerlo." : "Cuando lo leas entero te digo cada cuánto releerlo."}</p>` : ""}
            ${x.reads.length ? `<p class="rd-dates">Leído entero: ${x.reads.map(fmtDay).join(" · ")}</p>` : ""}
            ${x.rs.length ? `<ol class="rondas">${x.rs.map(rondaLi).join("")}</ol>` : ""}
            ${x.deck ? `<button class="btn ghost" type="button" data-gv-read="${x.t.id}">${x.status.cls === "mid" ? "Seguir leyendo" : "Abrir diapositivas"} →</button>` : ""}
          </div>
        </details>`).join("")}</div>
        <p class="pg-note">Cada vez que lees un tema entero, la siguiente lectura se separa un poco más (1, 2, 3, 4 y como mucho 5 días). Si fallas mucho sus preguntas, se acorta. Con fecha de examen, nunca te lo pone después.</p>`)}
      ${fold("actividad", "📅", "#af52de", "Actividad y lo que has hecho cada día", `${activeDays} ${activeDays === 1 ? "día" : "días"} de estudio · ${answered} respuestas`, `
        <div class="pg-two">
          <div><span class="kicker">Actividad · 12 semanas</span>
            <div class="heat-wrap"><div class="heat-m"><span></span>${months.map(m => `<span>${m}</span>`).join("")}</div><div class="heat">${cells.join("")}</div></div>
            <span class="pg-legend small">Menos <i class="hm l0"></i><i class="hm l1"></i><i class="hm l2"></i><i class="hm l3"></i><i class="hm l4"></i> Más</span></div>
          <div><span class="kicker">Repasos próximos 7 días</span>
            <div class="fc">${fc.map(f => `<div class="fc-col${f.n ? "" : " zero"}"><span class="fc-n">${f.n || "·"}</span><i style="height:${f.n ? Math.max(6, f.n / fmax * 100) : 3}%"></i><span>${f.label}</span></div>`).join("")}</div></div>
        </div>
        ${dayRows.length ? `<div class="pg-days">${dayRows.map(d => `<div class="pg-day">
          <span class="pg-date">${d.label}</span>
          <span class="pg-day-stats">${d.q ? `<span>✅ <b>${d.q}</b> preguntas</span>` : ""}${d.s ? `<span>🖼 <b>${d.s}</b> diapositivas</span>` : ""}${d.tm ? `<span>⏱ <b>${fmtTime(d.tm)}</b> leyendo</span>` : ""}${d.f ? `<span>🗂 <b>${d.f}</b> fichas</span>` : ""}</span>
          <span class="pg-day-done">${d.done.map(x => `<i>${esc(x)}</i>`).join("")}</span>
        </div>`).join("")}</div>` : `<p class="muted">Aquí irá apareciendo lo que estudias cada día.</p>`}`)}
      ${fold("datos", "🧷", "#ff2d55", "Mis datos y exámenes", `${datosN} ${datosN === 1 ? "dato" : "datos"} · ${progress.exams.length} ${progress.exams.length === 1 ? "examen" : "exámenes"}`, (() => {
        const per = temas.map(t => ({ t, n: datosOf(t.id).length, due: datosDue(t.id).length })).filter(x => x.n);
        return `<div class="pg-head"><span class="kicker">Mis datos · lo que has guardado de las diapositivas</span>${datosN ? `<button class="btn ${datosHoy ? "primary" : "ghost"}" type="button" data-gv-datos>${datosHoy ? `Repasar ${datosHoy} de hoy` : "Ver todos"}</button>` : ""}</div>
          ${datosN ? `<div class="gv-day-items">${per.map(x => `<button type="button" class="gv-chip ${x.due ? "late" : ""}" data-gv-datos-t="${x.t.id}"><b>${x.t.etiqueta}</b>${x.n} ${x.n === 1 ? "dato" : "datos"}${x.due ? ` · ${x.due} hoy` : ""}</button>`).join("")}</div>` : `<p class="muted">En las diapositivas, selecciona una frase o un dato y pulsa «🧷 Guardar en Mis datos». Aquí los repasas cuando tú elijas.</p>`}
          <span class="kicker">Exámenes</span>
          ${exams.length ? `<div class="pg-list">${exams.map(e => `<div class="pg-li"><span>${e.sim ? "Simulacro" : e.pasado ? `Examen ${e.pasado === "mix" ? "de otros años" : pasadoById(e.pasado)?.titulo || e.pasado}` : e.tema && temaById(e.tema) ? `Tema ${temaById(e.tema).etiqueta}` : "Global"} · ${e.n} preg.</span><b class="${e.nota >= 5 ? "ok" : "ko"}">${String(e.nota).replace(".", ",")}</b></div>`).join("")}</div>` : `<p class="muted">Todavía no has hecho ningún examen.</p><button class="btn fun-test pg-exam-cta" type="button" data-g-exam2>🏁 Hacer examen global · 40 preguntas</button>`}`;
      })())}
      </div>`;
    bindTemaBar(temaById(state.temaId), true);
    bindCasoDia();
    const T = temaById(state.temaId);
    bindHoy(T);
    app.querySelector("[data-g-review]")?.addEventListener("click", () => startSession(T, null, "review", null, true));
    app.querySelector("[data-g-weak]")?.addEventListener("click", () => startSession(T, null, "weak", null, true));
    app.querySelector("[data-g-conf]")?.addEventListener("click", () => setView({ view: "confusions", confAll: true }));
    app.querySelector("[data-g-drugs]")?.addEventListener("click", () => setView({ view: "farmacos", drugQ: "" }));
    app.querySelectorAll("[data-g-trainer]").forEach(b => b.onclick = () => startTrainer(b.dataset.gTrainer, temas.filter(ejesOf)));
    app.querySelector("[data-g-cases]")?.addEventListener("click", () => openCases(temas, "todos", T, true));
    app.querySelector("[data-g-photos]")?.addEventListener("click", () => startSession(T, null, "photos", null, true));
    app.querySelector("[data-g-exam]")?.addEventListener("click", () => startSession(T, null, "exam", null, true));
    app.querySelector("[data-gv-more]")?.addEventListener("click", () => {
      if (gvSort !== "urg") { gvSort = "urg"; try { localStorage.setItem(KEY("gv-sort"), gvSort); } catch { /* sin almacenamiento */ } render(); }
      app.querySelector(".gv-temas")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    app.querySelectorAll("details[data-fold]").forEach(d => d.addEventListener("toggle", () => gvOpen(d.dataset.fold, d.open)));
    const exam2 = app.querySelector("[data-g-exam2]"); if (exam2) exam2.onclick = () => startSession(T, null, "exam", null, true);
    app.querySelectorAll("[data-gv-datos]").forEach(b => b.addEventListener("click", () => setView({ view: "datos", datosTema: null, datosFrom: "progress", datoAll: false, datoShow: false })));
    app.querySelectorAll("[data-gv-datos-t]").forEach(b => b.onclick = () => setView({ view: "datos", datosTema: b.dataset.gvDatosT, datosFrom: "progress", datoAll: false, datoShow: false }));
    app.querySelectorAll("[data-gv-sort]").forEach(b => b.onclick = () => { gvSort = b.dataset.gvSort; try { localStorage.setItem(KEY("gv-sort"), gvSort); } catch { /* sin almacenamiento */ } render(); });
    app.querySelectorAll("[data-gv-read]").forEach(b => b.onclick = e => {
      e.preventDefault();
      const t = temaById(b.dataset.gvRead);
      try { localStorage.setItem(KEY("tema"), t.id); } catch { /* sin almacenamiento */ }
      state.temaId = t.id;
      openSlides(t);
    });
    app.querySelectorAll("[data-gl-sel]").forEach(b => b.onclick = () => {
      glSel = b.dataset.glSel;
      const y = scrollY; render(); scrollTo(0, y);
    });
    app.querySelectorAll("[data-pg-tema]").forEach(b => b.onclick = () => {
      try { localStorage.setItem(KEY("tema"), b.dataset.pgTema); } catch { /* sin almacenamiento */ }
      setView({ view: "home", temaId: b.dataset.pgTema });
    });
    app.querySelectorAll("[data-pg-fam]").forEach(b => b.onclick = () => {
      const [tid, fid] = b.dataset.pgFam.split("|");
      setView({ view: "family", temaId: tid, famId: fid });
    });
  }

  // ---------- Usuario obligatorio (usuario único + PIN) ----------
  function renderAccount(mode = state.accMode || CFG.accMode || "create", msg = "") {
    const legacy = window.DermaCloud?.profile?.code;
    if (legacy) mode = "create";
    // (20/11/2026, Ander eligió «¿Qué búho eres?») Cada curso es un búho: el elegido se pinta con su color y salta
    const conCurso = mode === "create" && !!PAG;
    const requestedCourse = CUR?.get(new URLSearchParams(location.search).get("primero"))?.curso;
    let accC = CUR?.elegido() ? CUR.miCurso() : requestedCourse === 1 ? 1 : CURSO;
    const cursos = CUR ? Object.entries(CUR.cursos).map(([c, x]) => ({ c: Number(c), ...x, subs: CUR.de(Number(c)) })) : [];
    const subsTxt = x => x.subs.map(a => esc(a.short)).join(" · ");
    const pose = { 4: "leyendo", 5: "celebrando" };
    const titulo = legacy ? "Ponle usuario a tu progreso" : conCurso ? "¿Qué búho eres?" : mode === "create" ? "Crea tu usuario" : "¡Hola de nuevo!";
    const texto = legacy ? "Ya tenías el progreso guardado con un código DERMA-…. Elige un usuario y un PIN y no pierdes nada."
      : conCurso ? "Elige tu curso y crea tu usuario. Tu progreso se guarda en él."
      : mode === "create" ? "Tu progreso se guarda en tu usuario: lo recuperas en el móvil o en cualquier ordenador."
      : "Escribe tu usuario y tu PIN para recuperar tu progreso en este dispositivo.";
    const html = `
      <section class="account hz enter">
        <span class="kicker">${esc(KICK)}</span>
        <h1>${titulo}</h1>
        <p class="muted">${texto}</p>
        ${conCurso ? `<div class="hzc-pick" role="radiogroup" aria-label="Curso">${cursos.map(x => `<button type="button" role="radio" data-cc="${x.c}" aria-checked="${x.c === accC}" class="${x.c === accC ? "on" : ""}" style="--cc:${x.color}">
            <span class="hzc-owl"><img src="${buhoSrc(pose[x.c] || "frente")}" alt="" draggable="false"></span>
            <b>${x.n}</b><small>${subsTxt(x)}</small></button>`).join("")}</div>`
          : `<div class="hzc-solo"><img src="${buhoSrc(mode === "create" ? "celebrando" : "leyendo")}" alt="" draggable="false"></div>`}
        <form class="acc-form hz-form" autocomplete="off">
          <label>Usuario<input name="user" placeholder="p. ej. ander" maxlength="24" autocapitalize="none" autocorrect="off" spellcheck="false" required></label>
          <label>PIN (números)<input name="pin" inputmode="numeric" pattern="[0-9]*" maxlength="12" placeholder="p. ej. 7" required></label>
          ${conCurso ? `<input type="hidden" name="curso" value="${accC}">` : ""}
          <button class="btn primary big" type="submit">${mode === "create" ? "Crear y empezar →" : "Entrar →"}</button>
          <p class="acc-msg ${msg ? "err" : ""}">${esc(msg)}</p>
        </form>
        ${legacy ? "" : `<p class="hz-switch">${mode === "create" ? `¿Ya tienes usuario? <button type="button" data-acc="login">Entra aquí</button>` : `¿Es tu primera vez? <button type="button" data-acc="create">Crea tu usuario</button>`}</p>`}
      </section>`;
    app.innerHTML = html;
    app.querySelectorAll("[data-acc]").forEach(b => b.onclick = () => { state.accMode = b.dataset.acc; renderAccount(b.dataset.acc); });
    const form = app.querySelector("form");
    app.querySelectorAll("[data-cc]").forEach(b => b.onclick = () => {
      accC = Number(b.dataset.cc);
      form.curso.value = accC;
      app.querySelectorAll("[data-cc]").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-checked", x === b); });
    });
    if (!conCurso) form.user.focus();
    form.onsubmit = async e => {
      e.preventDefault();
      const btn = form.querySelector("[type=submit]");
      btn.disabled = true; btn.textContent = "Un momento…";
      try {
        if (mode === "create" && form.curso) CUR.setCurso(Number(form.curso.value));
        if (mode === "create") await DermaCloud.register(form.user.value, form.pin.value);
        else {
          try { localStorage.removeItem("estudio-curso-v1"); } catch { /* sin almacenamiento */ } // el curso lo trae su usuario de la nube
          await DermaCloud.login(form.user.value, form.pin.value);
        }
        paintCloud(DermaCloud.state);
        const firstSubject = CUR?.get(new URLSearchParams(location.search).get("primero"));
        if (firstSubject?.curso === 1 && !CUR.privada(CUR.miCurso()) && DermaCloud.profile.user !== "ari") {
          location.replace(firstSubject.href + location.hash); return;
        }
        if (irAMiCurso()) return; // es de otro curso: a su primera asignatura
        if (CUR?.miHospital && CUR.miHospital() !== HOSP) { location.reload(); return; } // usuario de Basurto: su índice de temas
        toast(`¡Hola, ${DermaCloud.profile.user}! Tu progreso se guarda en tu usuario.`);
        setView({ view: chosen ? "home" : "subjects" });
        if (state.view === "home") maybeTour();
      } catch (err) {
        renderAccount(mode, err.message);
        app.querySelector("form").user.value = form.user.value;
      }
    };
  }

  // Asignatura dada de alta en cursos.js pero aún sin temas: una portada sencilla que lo dice
  function renderLaster() {
    const PE = EU;
    app.innerHTML = `
      <section class="hero enter laster-page">
        <div>
          <span class="kicker">${esc(PE ? CUR?.kicker(CURSO, true) || KICK : KICK)} · ${esc(SUBJECT)}</span>
          <h1>${PE ? "Laster hemen" : "Muy pronto aquí"}</h1>
          <p>${PE ? `${esc(SUBJECT)} irakasgaiaren apunteak prestatzen ari gara. Prest daudenean, hemen izango dituzu diapositibak, testak eta kasu klinikoak.` : `Estamos preparando los apuntes de ${esc(SUBJECT)}. Cuando estén, aquí tendrás las diapositivas, los test y los casos clínicos.`}</p>
          <button class="btn" type="button" data-laster-sub>${PE ? "Beste irakasgai bat aukeratu" : "Elegir otra asignatura"} →</button>
        </div>
        <div class="sh-owl">${BUHO_IMG("leyendo")}</div>
      </section>`;
    app.querySelector("[data-laster-sub]").onclick = () => setView({ view: "subjects" });
  }

  // «¿Qué estudiamos hoy?» por cursos (20/11/2026): de serie el curso de esta página; interruptor 4.º · 5.º para mirar el otro (B1).
  // Las que no son del cuatrimestre en curso van aparte (C1) y las que aún no tienen contenido salen como «Laster».
  const inputCurso = Number(new URLSearchParams(location.search).get("verCurso"));
  let pickCurso = wantSubjects && CUR?.cursos[inputCurso] ? inputCurso : null;
  function renderSubjects() {
    if (CFG.noTemaBar) { state.view = "home"; return render(); }
    const here = CFG.prefix || "derma";
    const stats = sub => {
      try {
        const store = sub.curso === 1 ? CUR.primerStore(sub.id) : sub.store;
        const p = store === STORE ? progress : JSON.parse(localStorage.getItem(store) || "{}");
        if (sub.curso === 1) {
          const answers = Object.values(p).flatMap(session => Object.values(session?.answers || {}));
          return {
            mastered: answers.filter(answer => answer.submitted && answer.score === 1).length,
            due: answers.filter(answer => answer.submitted && answer.score === 0).length
          };
        }
        const items = Object.values(p.items || {});
        return { mastered: items.filter(it => it.l >= 3).length, due: items.filter(it => it.due && it.due <= Date.now()).length };
      } catch { return { mastered: 0, due: 0 }; }
    };
    const c = pickCurso || CURSO;
    const PE = EU && CURSO !== 4; // en 5.º, en euskera (en 4.º se queda como estaba)
    const T = PE ? { h: "Zer ikasiko dugu gaur?", p: "Aukeratu irakasgaia. Bakoitzak bere aurrerapena gordetzen du, eta goitik alda dezakezu nahi duzunean.", dom: "menperatuta", rep: "errepaso", seg: "Jarraitu", go: "Sartu", laster: "Laster", lasterTxt: "Apunteak prestatzen ari gara", curso: "Ikasturtea", otras: "Beste lauhilekoko irakasgaiak" }
      : { h: "¿Qué estudiamos hoy?", p: "Elige asignatura. Cada una guarda su propio progreso y puedes cambiar cuando quieras desde arriba.", dom: "dominadas", rep: "repasos pendientes", seg: "Seguir", go: "Entrar", laster: "Pronto", lasterTxt: "Estamos preparando los apuntes", curso: "Curso", otras: "Asignaturas del otro cuatrimestre" };
    const lista = PAG ? CUR.de(c) : SUBJECTS;
    const card = (sub, i) => {
      if (sub.laster) return `
        <div class="subject-card laster enter" aria-disabled="true" style="--sc:${sub.color};animation-delay:${i * 0.06}s">
          <span class="subject-top"><span class="subject-dot">${sub.dot}</span>
            <span class="subject-text"><b>${esc(sub.name)}</b><span>${esc(sub.sub)}</span></span></span>
          <span class="subject-foot"><span class="subject-stats"><span>${T.lasterTxt}</span></span><span class="subject-go laster-tag">${T.laster}</span></span>
        </div>`;
      const st = stats(sub), ex = proxExamen(sub, PE);
      return `
        <button class="subject-card enter" type="button" data-subject="${sub.id}" style="--sc:${sub.color};animation-delay:${i * 0.06}s">
          <span class="subject-top"><span class="subject-dot">${sub.dot}</span>
            <span class="subject-text"><b>${esc(sub.name)}</b><span>${esc(sub.sub)}</span></span></span>
          ${ex ? `<span class="subject-exam${ex.f.urge ? " urge" : ""}">📅 <b>${esc(nomExamen(ex, PE))}</b> · ${ex.f.cuando} · <em>${ex.f.txt}</em></span>` : ""}
          <span class="subject-foot"><span class="subject-stats"><span><b>${st.mastered}</b> ${T.dom}</span><span class="${st.due ? "due" : ""}"><b>${st.due}</b> ${T.rep}</span></span><span class="subject-go">${sub.id === here ? T.seg : T.go} →</span></span>
        </button>`;
    };
    const enCurso = lista.filter(a => a.activa !== false), otras = lista.filter(a => a.activa === false);
    const seg = PAG && Object.keys(CUR.cursos).length > 1 ? `<div class="curso-seg" role="group" aria-label="${T.curso}">${Object.entries(CUR.cursos).map(([k, x]) => `<button type="button" class="${Number(k) === c ? "on" : ""}" data-pick-curso="${k}" aria-pressed="${Number(k) === c}">${x.n}</button>`).join("")}</div>` : "";
    app.innerHTML = `
      <section class="hero enter subjects-hero">
        <div class="sh-text">
          <span class="kicker">${esc(PAG ? CUR.kicker(c, PE) : KICK)}</span>
          <h1>${T.h}</h1>
          <p>${T.p}</p>
          ${seg}
        </div>
        <div class="sh-owl">${BUHO_IMG("leyendo")}</div>
      </section>
      <div class="subject-grid">${enCurso.map(card).join("")}</div>
      ${otras.length ? `<h2 class="subjects-more">${T.otras}</h2><div class="subject-grid">${otras.map((x, i) => card(x, i + enCurso.length)).join("")}</div>` : ""}`;
    app.querySelectorAll("[data-pick-curso]").forEach(b => b.onclick = () => { pickCurso = Number(b.dataset.pickCurso); renderSubjects(); });
    app.querySelectorAll("[data-subject]").forEach(b => b.onclick = () => {
      const sub = lista.find(x => x.id === b.dataset.subject);
      try { sessionStorage.setItem("estudio-asig", "1"); } catch { /* sin almacenamiento */ }
      if (sub.id === here) { setView({ view: "home" }); maybeTour(); }
      else location.href = sub.href;
    });
  }

  // Lección animada (leccion.js + data/temaN-leccion.js): voz, esquemas y una pregunta por escena; las respuestas cuentan en el repaso
  function leccionCard(tema) {
    const L = window.ESTUDIO.lecciones?.[tema.id];
    if (!L || !window.Leccion) return "";
    const r = progress.lec?.[tema.id] || {};
    const n = L.escenas.length, min = Math.round(L.escenas.reduce((s, e) => s + e.dur, 0) / 60);
    const pct = r.done ? 100 : Math.round((r.e || 0) / n * 100);
    return `<section class="slides-card lx-card-home step-new tone-lec enter">
      <span class="step-ico" aria-hidden="true">${ico("play")}</span>
      <div class="slides-info">
        <span class="kicker">Ver y escuchar</span>
        <h3>Lección animada <span class="lx-new">Nuevo</span></h3>
        <p class="muted">Todo el tema en ${n} escenas cortas (unos ${min} min): voz, esquemas que se mueven y una pregunta al final de cada una.${r.fin ? ` <b class="read-n">🎬 Vista ${r.fin} ${r.fin === 1 ? "vez" : "veces"}</b>` : ""}</p>
        <div class="bar"><i style="--w:${pct}%"></i></div>
      </div>
      <div class="slides-cta">
        <button class="btn primary" type="button" data-leccion>${r.e && !r.done ? `Seguir · escena ${r.e + 1}/${n}` : r.fin ? "Volver a verla" : "Ver la lección"}</button>
      </div>
    </section>`;
  }
  // (12/11/2026) Mapa mental «dibújalo conmigo» y «Cuéntale el tema al búho» (mapa-buho.js + data/<tema>-mapa.js / -buho.js)
  function mapaBuhoCard(tema) {
    const M = window.ESTUDIO_MAPAS?.[tema.id], B = window.ESTUDIO_BUHO?.[tema.id];
    if (!window.MapaBuho || (!M && !B)) return "";
    const pm = progress.mapas?.[tema.id], pb = progress.buho?.[tema.id];
    const nuevo = `<span class="mb-new">${EU_T ? "Berria" : "Nuevo"}</span>`;
    const tiles = [
      M ? stile("data-mapa", MAPA_ICO, `${EU_T ? "Marraztu mapa mentala nirekin" : "Dibuja el mapa mental conmigo"}${nuevo}`,
        EU_T ? `${M.mapas.length} mapa, adarrez adar: kopiatu paperean eta gero gogoratu ezkutatuta` : `${M.mapas.length} mapas, rama a rama: cópialos en papel y luego recuérdalos tapados`, "#6d5dfc",
        pm?.vistos?.length ? { txt: `${pm.vistos.length}/${M.mapas.length} ${EU_T ? "eginda" : "hechos"}`, p: Math.round(pm.vistos.length / M.mapas.length * 100) } : null) : "",
      B ? stile("data-buho", BUHO_IMG("leyendo"), `${EU_T ? "Kontatu gaia hontzari" : "Cuéntale el tema al búho"}${nuevo}`,
        EU_T ? `${B.galderak.length} galdera: erantzun ozenki edo idatzita eta kontrastatu apunteekin` : `${B.galderak.length} preguntas: responde hablando o escribiendo y contrasta con los apuntes`, "#ef9d22",
        pb?.res ? (() => { const v = Object.values(pb.res); const p = Math.round(v.reduce((a, x) => a + x, 0) / B.galderak.length); return { txt: `${p}% ${EU_T ? "kontzeptuak" : "conceptos"}`, p }; })() : null) : ""
    ].join("");
    return `<section class="step-card tone-blue mb-card enter">
        <span class="step-ico" aria-hidden="true">✏️</span>
        <div class="step-info"><span class="kicker">${EU_T ? "Gehigarria · Sortu zuk" : "Extra · Créalo tú"}</span><h3>${EU_T ? "Mapa mentala eta hontza" : "Mapa mental y búho"}</h3>
          <div class="solid-tiles">${tiles}</div>
        </div>
      </section>`;
  }
  // Versión «Al grano» / «Mamia» de los apuntes (grano.js): el tema sin prosa.
  function granoStrip(tema) {
    const G = window.ESTUDIO_GRANO?.[tema.id];
    if (!G || !window.Grano) return "";
    const s = window.Grano.stats(G), pg = progress.grano?.[tema.id];
    const sub = EU_T ? `Hitz-jariorik gabe: ${s.cards} fitxa · ~${s.min} min${s.ex ? ` · ${s.ex} azterketan` : ""}` : `Sin paja: ${s.cards} fichas · ~${s.min} min${s.ex ? ` · ${s.ex} han caído` : ""}`;
    return `<div class="gr-strip"><span class="gr-bolt" aria-hidden="true">⚡</span>
        <div><b>${EU_T ? "Mamia bertsioa" : "Versión al grano"}${pg ? "" : `<em>${EU_T ? "Berria" : "Nuevo"}</em>`}</b><small>${sub}${pg?.n ? ` · ✓ ${pg.n}×` : ""}</small></div>
        <button type="button" data-grano>${EU_T ? "Ireki" : "Abrir"} →</button></div>`;
  }
  function openGrano(tema) {
    const G = window.ESTUDIO_GRANO?.[tema.id];
    if (!G || !window.Grano) return;
    window.Grano.open({
      data: G, titulo: EU ? `${gaiaEU(tema.etiqueta)}` : `Tema ${tema.etiqueta}`, estado: progress.grano?.[tema.id],
      save: d => { (progress.grano ||= {})[tema.id] = d; save(); },
      slide: d => openSlides(tema, d),
      completa: () => openSlides(tema),
      close: () => render()
    });
  }
  function openMapa(tema) {
    const M = window.ESTUDIO_MAPAS?.[tema.id];
    if (!M) return;
    window.MapaBuho.openMapa({
      data: M, titulo: EU ? `${gaiaEU(tema.etiqueta)}` : `Tema ${tema.etiqueta}`, estado: progress.mapas?.[tema.id],
      save: d => { (progress.mapas ||= {})[tema.id] = d; save(); },
      close: () => render()
    });
  }
  function openBuho(tema) {
    const B = window.ESTUDIO_BUHO?.[tema.id];
    if (!B) return;
    window.MapaBuho.openBuho({
      data: B, titulo: EU ? `${gaiaEU(tema.etiqueta)}` : `Tema ${tema.etiqueta}`, estado: progress.buho?.[tema.id],
      save: d => { (progress.buho ||= {})[tema.id] = d; save(); },
      slide: d => openSlides(tema, d),
      close: () => render()
    });
  }
  function openLeccion(tema) {
    const L = window.ESTUDIO.lecciones?.[tema.id];
    if (!L || !window.Leccion) return;
    const all = itemsOfTema(tema);
    window.Leccion.open({
      data: L,
      titulo: `Tema ${tema.etiqueta}`,
      estado: progress.lec?.[tema.id] || null,
      item: id => all.find(it => it.id === id),
      answer: (item, ok) => {
        const it = plan(item, ok ? "mcq-ok" : "mcq-ko");
        if (ok) it.ok += 1; else it.ko += 1;
        it.t = Date.now();
        progress.items[item.id] = it;
        const key = todayKey();
        progress.daily[key] = (progress.daily[key] || 0) + 1;
        save();
      },
      save: st => { progress.lec = progress.lec || {}; progress.lec[tema.id] = { ...st, t: Date.now() }; save(); },
      close: () => render(),
    });
  }

  // Avance de la lección animada (botón «Ver vídeo» de la novedad): escena 4 del tema 1 y, al acabar, votación para el resto de temas.
  // El voto va en progress.votoLeccion { v: "si" | "no", tema, asig, t } y sube a la nube con el resto del progreso.
  function demoLeccion() {
    const tema = temas.find(t => window.ESTUDIO.lecciones?.[t.id]);
    if (!tema || !window.Leccion) return false;
    const otros = temas.filter(t => !window.ESTUDIO.lecciones?.[t.id]);
    const votado = progress.votoLeccion;
    const html = `<span class="kicker">Avance · Lección animada</span><h3>¿La quieres en el resto de temas?</h3>
      <p class="muted">Esto era la escena 4 de 13 del tema ${esc(tema.etiqueta)}. Según los votos, se hacen las de los demás temas.${votado ? " <b>Ya votaste; puedes cambiar tu voto.</b>" : ""}</p>
      <div class="lx-vote" data-vote>
        <button type="button" data-v="si"><em>🙌</em>Sí, la quiero en todos los temas</button>
        <button type="button" data-v="no"><em>🤷</em>No, me apaño sin ella</button>
      </div>
      <div class="lx-endbtns"><button type="button" class="btn ghost" data-again>↺ Verla otra vez</button><button type="button" class="btn ghost" data-full>Ver la lección entera del tema ${esc(tema.etiqueta)}</button></div>`;
    window.Leccion.open({
      data: window.ESTUDIO.lecciones[tema.id],
      titulo: `Tema ${tema.etiqueta}`,
      demo: {
        escena: 3,
        end: {
          html,
          bind: (card, api) => {
            const vote = v => { progress.votoLeccion = { v, asig: SUBJECT, t: Date.now() }; save(); };
            card.querySelector("[data-again]").onclick = api.again;
            card.querySelector("[data-full]").onclick = () => { api.close(); setView({ view: "home", temaId: tema.id }); openLeccion(tema); };
            card.querySelector("[data-v=no]").onclick = () => { vote("no"); card.querySelector("[data-vote]").innerHTML = `<p class="lx-ok">Gracias, apuntado.</p>`; };
            card.querySelector("[data-v=si]").onclick = () => {
              vote("si");
              card.querySelector("[data-vote]").innerHTML = `<p class="lx-ok">🙌 ¡Gracias, apuntado!</p>
                <label class="lx-vote-tema"><span>¿Qué tema te gustaría primero?</span>
                  <select data-tema><option value="">Elige un tema (opcional)</option>${otros.map(t => `<option value="${esc(t.id)}"${votado?.tema === t.id ? " selected" : ""}>Tema ${esc(t.etiqueta)}: ${esc(t.titulo)}</option>`).join("")}</select></label>`;
              card.querySelector("[data-tema]").onchange = ev => { progress.votoLeccion = { ...progress.votoLeccion, tema: ev.target.value || undefined, t: Date.now() }; save(); toast("Apuntado, gracias"); };
            };
          }
        }
      },
      item: () => null,
      close: () => render(),
    });
    return true;
  }
  window.ESTUDIO.demoLeccion = demoLeccion;

  function slidesCard(tema, aqui = null) {
    const deck = window.ESTUDIO.diapos[tema.id];
    if (!deck) return "";
    const total = deck.slides.length;
    const r = readOf(tema);
    const seen = r.t ? Math.min(total, (r.max || 0) + 1) : 0;
    const started = seen > 0;
    // (20/11/2026, Ander) Ya leído entero y a mitad de un repaso: enseñar la diapo del repaso, no «86/86» y «Repasar apuntes»
    const repaso = seen >= total && (r.last || 0) > 0 && (r.last || 0) < total - 1, pos = Math.min((r.last || 0) + 1, total);
    // (20/11/2026, Ander) Leído entero y sin repaso a medias: «Repasar apuntes» abría en la última diapo (donde lo dejaste) y
    // hacía lo mismo que nada; ahora un solo botón empieza la ronda siguiente desde la primera
    const terminado = started && seen >= total && !repaso, nRonda = rondasOf(tema.id).filter(x => x.f).length + 1;
    // (30/11/2026, Ander) La barra, verde si está leído y aún no toca releer; ámbar si toca
    const rdSt = terminado ? readingOf(tema).status.cls : "", progCls = rdSt === "ok" ? " leido" : rdSt === "late" || rdSt === "today" ? " releer" : "";
    return `<section class="slides-card step-new tone-read ${aqui === "slides" ? "is-here" : ""} enter">
      ${aqui === "slides" ? `<span class="here-badge">${EU_T ? "Hemen zaude" : "Estás aquí"}</span>` : ""}
      <span class="step-ico" aria-hidden="true">${ico("book")}</span>
      <div class="slides-info">
        <span class="kicker">${EU_T ? "Irakurri" : "Leer"}</span>
        <h3>${EU_T ? "Apunteak diapositibetan" : "Apuntes en diapositivas"}</h3>
        <p class="muted">${CFG.slidesNote || "Todo el apunte del tema (sin lo azul), con sus fotos y subrayado por colores."} ${total} ${EU_T ? "diapositiba" : "diapositivas"}.${r.n ? ` <b class="read-n">📖 ${EU_T ? `Osorik irakurrita: ${r.n} aldiz` : `Leído entero ${r.n} ${r.n === 1 ? "vez" : "veces"}`}</b>` : ""}${timeOn() && temaSecs(tema.id) ? ` <b class="read-n">⏱ ${fmtTime(temaSecs(tema.id))} ${EU_T ? "irakurtzen" : "leyendo"}</b>` : ""}</p>
        <div class="prog${progCls}"><span class="bar"><i style="--w:${Math.round((repaso ? pos : seen) / total * 100)}%"></i></span>${repaso ? `${EU_T ? "Errepasoa" : "Repaso"} · ${pos} / ${total}` : `${seen} / ${total}`}</div>
        ${timeOn() && rondasVis(tema.id).length ? `<ol class="rondas">${rondasVis(tema.id).map(rondaLi).join("")}</ol>` : ""}
        ${granoStrip(tema)}
      </div>
      <div class="slides-cta">
        <button class="btn primary" type="button" ${terminado ? "data-slides-start" : "data-slides"}>${started ? (repaso ? `${EU_T ? "Errepasoa jarraitu" : "Seguir repaso"} · ${pos}/${total}` : terminado ? (EU_T ? `Errepasoa hasi${nRonda > 1 ? ` · ${nRonda}. ronda` : ""}` : `Empezar repaso${nRonda > 1 ? ` · ronda ${nRonda}` : ""}`) : `${EU_T ? "Jarraitu irakurtzen" : "Seguir leyendo"} · ${Math.min(r.last + 1, total)}/${total}`) : (EU_T ? "Hasi irakurtzen" : "Empezar a leer")}</button>
        ${started && !terminado ? `<button class="btn ghost" type="button" data-slides-start>${EU_T ? "Hasieratik" : "Desde el principio"}</button>` : ""}
      </div>
    </section>`;
  }

  function todayPanel(tema, all, mastered) {
    const done = doneToday();
    const goal = progress.goal;
    const streak = dayStreak();
    const due = all.filter(it => isDue(it.id)).length;
    const weak = all.filter(it => weakness(it.id) > 0).length;
    const days = daysToExam();
    const everything = temas.flatMap(t => itemsOfTema(t));
    const remaining = everything.filter(it => level(it.id) < 3).length;
    const dueAll = everything.filter(it => isDue(it.id)).length;
    const tomorrow = new Date(); tomorrow.setHours(24, 0, 0, 0);
    const dueTomorrow = everything.filter(it => { const d = progress.items[it.id]?.due; return d && d > Date.now() && d < tomorrow.getTime() + DAY; }).length;
    const lastExam = progress.exams.filter(e => e.tema === tema.id).slice(-1)[0];
    const photoCount = all.filter(isPhotoItem).length;
    const caseCount = casesN([tema]);
    const allPhotos = everything.filter(isPhotoItem).length;
    const allCases = casesN(temas);
    const ring = Math.min(100, Math.round(done / goal * 100));
    const left = Math.max(0, goal - done);
    const perDay = days > 0 ? Math.ceil(remaining / days) : null;
    const examLine = days === null ? `<span class="muted">Pon la fecha y te digo cuánto estudiar al día</span>`
      : days < 0 ? `<span class="muted">La fecha ya ha pasado</span>`
      : `<b>${days}</b> ${days === 1 ? "día" : "días"}${perDay ? ` · unas <b>${perDay}</b> preguntas nuevas al día` : ""}`;
    const tile = (attr, icon, title, sub, tone, n = null, off = false) => `<button class="tile tone-${tone}" type="button" ${attr} ${off ? "disabled hidden" : ""}>
        <span class="tile-ico" aria-hidden="true">${icon}</span><span class="tile-txt"><b>${title}</b><span>${sub}</span></span>${n !== null ? `<span class="tile-n">${n}</span>` : ""}</button>`;
    return `
      <section class="dash-hoy enter">
        <div class="ring ${done >= goal ? "met" : ""}" style="--p:${ring}"><b>${done}</b><span>/${goal}</span></div>
        <div class="hoy-main">
          <span class="kicker">Hoy</span>
          <h2>${done >= goal ? "¡Meta de hoy cumplida! 🎉" : `Te faltan <span>${left}</span> preguntas para tu meta`}</h2>
          <div class="hoy-meta">
            <span class="chip-soft">🔥 <b>${streak}</b> ${streak === 1 ? "día" : "días"} de racha</span>
            <label class="chip-soft">🎯 Meta <select data-goal>${[15, 30, 50, 80, 120].map(g => `<option value="${g}" ${g === goal ? "selected" : ""}>${g}</option>`).join("")}</select></label>
            <label class="chip-soft">📅 Examen <input type="date" data-exam-date value="${esc(progress.examDate)}"></label>
          </div>
          <p class="hoy-exam">${examLine}</p>
        </div>
        <div class="hoy-cta">
          <button class="btn ${dueAll ? "fun-test" : "primary"} big" type="button" data-hero>${dueAll ? `Repasar ahora <span class="count-pill">${dueAll}</span>` : "Seguir estudiando →"}</button>
          <span class="muted small">${dueAll ? `Repasos de toda ${esc(SUBJECT)}` : "No tienes repasos pendientes"} · mañana <b>${dueTomorrow}</b></span>
          <button class="btn ghost" type="button" data-progress>📊 Vista global del temario</button>
        </div>
      </section>
      <section class="dash-grid enter">
        <div class="dash-card">
          <div class="dash-head"><span class="kicker">Tema ${tema.etiqueta}</span><span class="dash-stat"><b>${mastered}</b>/${all.length} dominadas</span></div>
          <div class="bar"><i style="--w:${Math.round(mastered / Math.max(all.length, 1) * 100)}%"></i></div>
          <div class="tiles">
            ${tile("data-review", "⏰", "Repaso del día", "Lo que toca hoy", "amber", due)}
            ${tile("data-weak", "🎯", "Puntos débiles", "Lo que más fallas", "coral", weak)}
            ${tile("data-confusions", "🔀", "Mis confusiones", "Lo que mezclas", "lilac", confusionsOf(tema).length)}
            ${tile("data-exam", "📝", "Modo examen", lastExam ? `Última nota: ${String(lastExam.nota).replace(".", ",")}` : "20 preguntas", "blue")}
          </div>
          <button class="btn primary wide" type="button" data-mix>${(() => {
            const today0 = new Date().setHours(0, 0, 0, 0);
            const rd = progress.rounds?.[tema.id] || { r: 1, done: all.filter(it => (progress.items[it.id]?.t || 0) >= today0).map(it => it.id) };
            const done = rd ? all.filter(it => rd.done.includes(it.id)).length : 0;
            return done && done < all.length ? `Seguir la ronda${rd.r > 1 ? ` ${rd.r}` : ""} · faltan ${all.length - done} de ${all.length} →` : `Estudiar todo el tema · ${all.length} preguntas →`;
          })()}</button>
        </div>
        <div class="dash-card">
          <div class="dash-head"><span class="kicker">Tema ${tema.etiqueta} · imágenes y casos</span></div>
          <div class="tiles">
            ${tile("data-cases", "🩺", "Casos clínicos", caseCount ? `${caseCount} casos` : "Sin casos aún", "mint", null, !caseCount)}
            ${tile("data-photos", "📷", "Test de fotos", photoCount ? `${photoCount} fotos` : "Sin fotos aún", "yellow", null, !photoCount)}
            ${tile("data-flash", "⚡", "Fotos rápidas", "Mira y destapa", "yellow", null, !photoCount)}
          </div>
          <button class="btn ghost wide" type="button" data-progress-2>📊 Casos, fotos y examen de todo el temario → Vista global</button>
        </div>
      </section>
      ${all.length ? `<p class="hint cover-note">Las ${all.length} preguntas cubren ${CFG.coverNote || "todo el apunte del tema, sin el texto azul"}.</p>` : ""}`;
  }

  function renderFamily() {
    const tema = temaById(state.temaId);
    const fam = famById(tema, state.famId);
    const fc = COLORS[fam.color];
    const learned = progress.learned[fam.id];
    const hasFichas = fam.fichas.length > 0;
    const map = !hasFichas ? "" : fam.mapa ? `<div class="map">${fam.mapa.map(row => `
        <div class="map-row"><span class="eje">${esc(row.eje)}</span>
          <span class="formas">${row.formas.map(id => {
            const idx = fam.fichas.findIndex(f => f.id === id);
            return `<button class="pill" type="button" style="--fc:${fc}" data-go-ficha="${idx}">${esc(fam.fichas[idx].nombre)}</button>`;
          }).join("")}</span></div>`).join("")}</div>`
      : `<div class="map"><div class="map-row"><span class="eje">Fichas</span><span class="formas">${fam.fichas.map((f, idx) =>
          `<button class="pill" type="button" style="--fc:${fc}" data-go-ficha="${idx}">${esc(f.nombre)}</button>`).join("")}</span></div></div>`;
    const datos = fam.datos?.length ? `<div class="comun"><span class="kicker" style="margin-top:6px">${hasFichas ? "Además, del apunte" : "Lo que dice el apunte"}</span>${fam.datos.map(([q, a]) => `<div><b>${esc(q)}</b>${rich(a, false)}</div>`).join("")}</div>` : "";
    app.innerHTML = `
      <button class="back" type="button" data-home>← Tema ${tema.etiqueta}</button>
      <section class="fam-head enter" style="--fc:${fc}">
        <span class="chip">${hasFichas ? `${fam.fichas.length} fichas · ` : ""}${itemsOfFamily(tema, fam).length} preguntas · ${famPercent(tema, fam)}% dominado</span>
        <h1>${esc(fam.nombre)}</h1>
        <span class="muted"><em>${esc(fam.agente)}</em></span>
      </section>
      <section class="logic enter" style="animation-delay:.06s">
        <div class="speak-row"><span class="kicker">La lógica de la familia</span>${speakButton()}</div>
        <p class="logic-text" style="margin:6px 0 0">${rich(fam.logica)}</p>
        ${map}
        ${fam.examen ? `<div class="note exam"><b>Examen.</b> ${esc(fam.examen)}</div>` : ""}
        ${datos}
        ${fam.kasuak?.length ? `<div class="comun kasuak"><span class="kicker" style="margin-top:6px">${esc(KASU_N)} (${fam.kasuak.length})</span>${fam.kasuak.map(k => `<details class="kasu"><summary><b>${esc(k.titulo)}</b></summary>${histHtml(k)}${kasuFotos(k, tema, src => `src="${src}"`)}<ol>${k.galderak.map(([q, a]) => `<li><b>${esc(q)}</b>${rich(a, false)}</li>`).join("")}</ol></details>`).join("")}</div>` : ""}
        ${fam.fotosQ?.length ? `<div class="comun fotosq"><span class="kicker" style="margin-top:6px">Fotos que hay que reconocer</span>${fam.fotosQ.map(([n, q, ans]) => `<div class="fq"><img src="${tema.img(n)}" alt="" data-zoom loading="lazy"><span><b>${esc(q)}</b>${rich(ans, false)}</span></div>`).join("")}</div>` : ""}
      </section>
      <div class="cta-row">
        ${hasFichas ? `<button class="btn ${learned ? "" : "primary"}" type="button" data-fichas>Ver las fichas →</button>` : ""}
        ${fam.fichas.length > 1 ? `<button class="btn fun-compare" type="button" data-compare>Tabla comparativa</button>` : ""}
        <button class="btn ${learned || !hasFichas ? "primary" : "fun-test"}" type="button" data-study>${learned || !hasFichas ? "Estudiar" : "Saltar al test"}</button>
      </div>`;
    app.querySelector("[data-home]").onclick = () => setView({ view: "home" });
    app.querySelector("[data-fichas]")?.addEventListener("click", () => setView({ view: "ficha", fi: 0, fichasCounted: null }));
    app.querySelector("[data-compare]")?.addEventListener("click", () => setView({ view: "compare", compareHidden: null, compareScroll: 0, compare: { fichas: fam.fichas.map(f => f.id), title: fam.nombre, back: "family" } }));
    app.querySelector("[data-study]").onclick = () => { markLearned(fam); startSession(tema, fam); };
    app.querySelectorAll("[data-go-ficha]").forEach(b => b.onclick = () => setView({ view: "ficha", fi: Number(b.dataset.goFicha) }));
    bindSpeak(app, () => [
      { el: app.querySelector(".logic-text"), text: `${fam.nombre}. ${fam.logica}` },
      ...(fam.examen ? [{ el: app.querySelector(".note.exam"), text: `Para el examen: ${fam.examen}` }] : []),
      ...[...app.querySelectorAll(".comun:not(.fotosq):not(.kasuak) > div")].map((el, k) => ({ el, text: `${fam.datos[k][0]} ${fam.datos[k][1]}` }))
    ], true);
  }

  function markLearned(fam) { progress.learned[fam.id] = true; save(); }

  function fieldsHtml(f) {
    return Object.keys(LABELS).filter(k => f[k]).map(k =>
      `<div class="field"><span class="lab">${LABELS[k]}</span><span>${rich(f[k])}</span></div>`).join("");
  }

  function renderFicha() {
    const tema = temaById(state.temaId);
    const fam = famById(tema, state.famId);
    const fc = COLORS[fam.color];
    const i = state.fi;
    const f = fam.fichas[i];
    const last = i === fam.fichas.length - 1;
    const photos = verFotos(f).map(n => `<img src="${tema.img(n)}" alt="${esc(f.nombre)}" data-zoom loading="lazy">`).join("");
    if (state.fichaSeen !== `${fam.id}:${i}`) {
      state.fichaSeen = `${fam.id}:${i}`; logAct("f"); logAct("tm", tema.id);
      progress.fread = progress.fread || {};
      if (last && state.fichasCounted !== fam.id) {
        state.fichasCounted = fam.id;
        progress.fread[fam.id] = (progress.fread[fam.id] || 0) + 1;
        logAct("fm", fam.id);
      }
      save();
    }
    app.innerHTML = `
      <div class="deck-top" style="--fc:${fc}">
        <button class="back" type="button" data-fam style="margin:0">← ${esc(fam.nombre)}</button>
        <div class="dots">${fam.fichas.map((_, k) => `<i class="${k === i ? "on" : ""}"></i>`).join("")}</div>
      </div>
      <article class="ficha enter" style="--fc:${fc}">
        <div class="speak-row"><span class="chip">Ficha ${i + 1} de ${fam.fichas.length}${progress.fread?.[fam.id] ? ` · leídas ${progress.fread[fam.id]} ${progress.fread[fam.id] === 1 ? "vez" : "veces"}` : ""}</span>${speakButton()}</div>
        <h2>${esc(f.nombre)}</h2>
        <div class="ficha-body ${photos ? "has-photo" : ""}">
          <div class="fields">${fieldsHtml(f)}</div>
          ${photos ? `<div class="photos">${photos}</div>` : ""}
        </div>
        ${f.logica ? `<div class="note why"><b>Lógica.</b> ${rich(f.logica, false)}</div>` : ""}
        ${f.examen ? `<div class="note exam"><b>Examen.</b> ${esc(f.examen)}</div>` : ""}
        ${pacBoton(tema, f)}
      </article>
      <div class="nav-row">
        <button class="btn" type="button" data-prev ${i === 0 ? "disabled" : ""}>← Anterior</button>
        ${last ? `<button class="btn primary" type="button" data-start>Empezar a practicar</button>`
               : `<button class="btn primary" type="button" data-next>Siguiente →</button>`}
      </div>
      <p class="hint">Teclado: ← →</p>`;
    const go = d => { const n = i + d; if (n >= 0 && n < fam.fichas.length) setView({ fi: n }); };
    app.querySelector("[data-fam]").onclick = () => setView({ view: "family" });
    app.querySelector("[data-prev]").onclick = () => go(-1);
    app.querySelector("[data-next]")?.addEventListener("click", () => go(1));
    app.querySelector("[data-start]")?.addEventListener("click", () => { markLearned(fam); startSession(tema, fam); });
    app.querySelector("[data-paciente]")?.addEventListener("click", () => setView({ view: "paciente", pacFrom: "ficha" }));
    bindZoom();
    const fieldKeys = Object.keys(LABELS).filter(k => f[k]);
    bindSpeak(app, () => [
      { el: app.querySelector(".ficha h2"), text: f.nombre },
      ...[...app.querySelectorAll(".ficha .field")].map((el, k) => ({ el, text: `${LABELS[fieldKeys[k]]}. ${f[fieldKeys[k]]}` })),
      ...(f.logica ? [{ el: app.querySelector(".note.why"), text: `La lógica: ${f.logica}` }] : []),
      ...(f.examen ? [{ el: app.querySelector(".note.exam"), text: `Para el examen: ${f.examen}` }] : [])
    ], true);
    keyHandler = e => {
      if (e.key === " ") { e.preventDefault(); app.querySelector("[data-speak]")?.click(); }
      if (e.key === "ArrowRight") last ? (markLearned(fam), startSession(tema, fam)) : go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
  }

  // ---------- Paciente ilustrado (data/…-paciente.js): el paciente típico dibujado, con tarjetas por área unidas a su cuerpo ----------
  const PAC_AREA = { ep: ["Quién", "c"], et: ["Causa", "a"], kl: ["Clínica", "c"], pr: ["Pruebas", "d"], tt: ["Tratamiento", "t"], ko: ["Gravedad", "g"], tr: ["Trampa", "g"] };
  const pacienteDe = (tema, f) => window.ESTUDIO.pacientes?.[tema.id]?.[f.id];
  const pacBoton = (tema, f) => pacienteDe(tema, f) ? `<button class="pac-abrir" type="button" data-paciente><span>🧑‍⚕️</span><b>Ver al paciente ilustrado</b><small>La enfermedad dibujada sobre su paciente típico, para recordarla de un vistazo</small></button>` : "";
  // Lesiones y objetos sobre la figura: [tipo, x, y, …] en las coordenadas del dibujo
  function pacLesion([t, x, y, a = 6, b = a]) {
    if (t === "habon") return `<ellipse class="pz-habon" cx="${x}" cy="${y}" rx="${a}" ry="${b}"/>`;
    if (t === "ampolla") return `<g class="pz-ampolla"><circle cx="${x}" cy="${y}" r="${a}"/><circle class="pz-brillo" cx="${x - a * .35}" cy="${y - a * .35}" r="${a * .3}"/></g>`;
    if (t === "costra") return `<circle class="pz-costra" cx="${x}" cy="${y}" r="${a}"/>`;
    if (t === "pastilla") return `<g class="pz-pastilla" transform="translate(${x} ${y}) rotate(-30)"><rect x="-9" y="-4" width="18" height="8" rx="4"/><path d="M0-4v8"/></g>`;
    if (t === "gota") return `<path class="pz-gota" d="M${x} ${y}c-3 5-5 8-5 11a5 5 0 0 0 10 0c0-3-2-6-5-11z"/>`;
    if (t === "granulo") return `<g class="pz-granulo">${[[-3, 0], [2, -2], [3, 3], [-1, 4]].map(([dx, dy]) => `<circle cx="${x + dx}" cy="${y + dy}" r="2.6"/>`).join("")}</g>`;
    if (t === "foco") return `<ellipse class="pz-foco" cx="${x}" cy="${y}" rx="${a}" ry="${b}"/>`;
    if (t === "boca-caida") return `<path class="pz-trazo" d="M${x} ${y}q-6 1-9 6"/>`;
    return "";
  }
  function pacFigura(P) {
    const F = P.figura || {}, viejo = F.edad === "anciano";
    // ilustración hecha aparte: los pines van en píxeles de la imagen
    if (F.img) return `
      <svg class="pac-svg pac-ilus" viewBox="0 0 ${F.w} ${F.h}" role="img" aria-label="${esc(P.titulo)}" style="--pr:${F.w / 34}px">
        <image href="${F.img}" width="${F.w}" height="${F.h}"/>
        ${pacPins(P, F.w / 34)}
      </svg>`;
    if (F.tipo === "cabeza") return `
      <svg class="pac-svg" viewBox="0 0 240 300" role="img" aria-label="${esc(P.titulo)}">
        <path class="pz-piel" d="M120 30C170 28 212 60 214 115c2 45-14 75-24 95l2 80h-84l2-52c-15-2-30-6-38-12-8-6-10-14-9-22-5-2-9-6-7-12-4-3-3-8 0-12-6-4-8-10-4-14l-2-6c-8-4-14-10-12-14l12-14c0-14-2-28 2-40 8-38 32-60 68-62z"/>
        ${viejo ? `<path class="pz-pelo" d="M150 37C188 45 212 76 214 116C215 140 210 160 204 176C199 150 188 122 177 102C168 84 160 62 150 37Z"/>` : ""}
        <path class="pz-trazo" d="M62 98q10-6 22-2"/><path class="pz-ojo" d="M64 110q8-6 16 0q-8 5-16 0z"/>
        ${viejo ? `<path class="pz-trazo" d="M84 120q6 4 10 0M60 150q10 4 18 2"/>` : ""}
        <path class="pz-oreja" d="M148 105c20-7 30 10 26 30-3 17-12 27-22 25-6-2-4-10 0-14 8-6 8-22 0-26z"/>
        <ellipse class="pz-canal" cx="156" cy="138" rx="4.5" ry="6"/>
        ${(P.lesiones || []).map(pacLesion).join("")}
        ${pacPins(P)}
      </svg>`;
    const mujer = F.sexo === "m";
    return `
      <svg class="pac-svg" viewBox="0 0 200 440" role="img" aria-label="${esc(P.titulo)}">
        <g class="pz-miembro">
          <path d="M60 100Q46 140 42 200"/><path d="M140 100Q154 140 158 200"/>
          <path d="M84 238L80 410"/><path d="M116 238L120 410"/>
        </g>
        <g class="pz-miembro-in">
          <path d="M60 100Q46 140 42 200"/><path d="M140 100Q154 140 158 200"/>
          <path d="M84 238L80 410"/><path d="M116 238L120 410"/>
        </g>
        <circle class="pz-piel" cx="42" cy="208" r="9"/><circle class="pz-piel" cx="158" cy="208" r="9"/>
        <ellipse class="pz-piel" cx="76" cy="420" rx="14" ry="7"/><ellipse class="pz-piel" cx="124" cy="420" rx="14" ry="7"/>
        <path class="pz-piel" d="M58 96Q100 84 142 96L136 150Q131 182 134 214H66Q69 182 64 150Z"/>
        <path class="pz-ropa" d="M66 204H134L138 252H104L100 238L96 252H62Z"/>
        <rect class="pz-piel" x="90" y="70" width="20" height="20" rx="4"/>
        <ellipse class="pz-piel" cx="100" cy="46" rx="26" ry="30"/>
        <ellipse class="pz-piel" cx="74" cy="48" rx="4" ry="7"/><ellipse class="pz-piel" cx="126" cy="48" rx="4" ry="7"/>
        ${viejo ? `<path class="pz-pelo" d="M75 40Q74 24 82 18Q78 30 80 44ZM125 40Q126 24 118 18Q122 30 120 44Z"/>` : mujer ? `<path class="pz-pelo" d="M74 46Q72 14 100 14Q128 14 126 46Q120 26 100 26Q80 26 74 46Z"/>` : `<path class="pz-pelo" d="M76 36Q80 16 100 16Q120 16 124 36Q112 26 100 26Q88 26 76 36Z"/>`}
        <circle class="pz-ojo" cx="90" cy="46" r="2.2"/><circle class="pz-ojo" cx="110" cy="46" r="2.2"/>
        ${viejo ? `<g class="pz-gafas"><circle cx="90" cy="46" r="7"/><circle cx="110" cy="46" r="7"/><path d="M97 46h6"/></g><path class="pz-trazo" d="M84 30q16-4 32 0"/>` : ""}
        <path class="pz-trazo" d="M92 62q8 5 16 0"/>
        ${(P.lesiones || []).map(pacLesion).join("")}
        ${pacPins(P)}
      </svg>`;
  }
  function pacPins(P, r = 8) {
    return P.tarjetas.map((c, i) => c.pin ? `<g class="pac-pin mk-${PAC_AREA[c.area][1]}" data-pin="${i}"><circle cx="${c.pin[0]}" cy="${c.pin[1]}" r="${r}"/><text x="${c.pin[0]}" y="${c.pin[1] + r * .45}" style="font-size:${r * 1.25}px">${i + 1}</text></g>` : "").join("");
  }
  function pacTarjeta(tema, c, i) {
    const [label, tone] = PAC_AREA[c.area];
    const foto = c.foto ? (() => {
      const [n, zx, zy, rx, ry, nota] = c.foto;
      return `<figure class="pac-foto"><img src="${tema.img(n)}" alt="" data-zoom loading="lazy">
        ${zx != null ? `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="${zx}" cy="${zy}" rx="${rx}" ry="${ry}"/></svg>
        ${nota ? `<span class="pac-zona" style="left:${zx}%;top:${Math.min(90, zy + ry + 5)}%">${esc(nota)}</span>` : ""}` : ""}</figure>`;
    })() : "";
    const pills = c.pastillas?.length ? `<div class="pac-pills">${c.pastillas.map(p => `<span class="pac-pill${p.startsWith("★") ? " top" : ""}">💊 ${esc(p.replace(/^★\s*/, ""))}</span>`).join("")}</div>` : "";
    return `<article class="pac-card tone-${tone}" data-card="${i}">
      <header><b class="pac-n">${i + 1}</b><span class="pac-area">${label}</span><h3>${esc(c.titulo)}</h3></header>
      ${foto}
      <div class="pac-body"><p>${rich(c.texto, false)}</p>${pills}</div>
      <button class="pac-tapa" type="button" data-tapa="${i}">¿Qué iba aquí? <span>Toca para verlo</span></button>
    </article>`;
  }
  function renderPaciente() {
    const tema = temaById(state.temaId), fam = famById(tema, state.famId), f = fam.fichas[state.fi], P = pacienteDe(tema, f);
    const volver = () => setView({ view: state.pacFrom || "ficha" });
    if (!P) return volver();
    const fc = COLORS[fam.color];
    const izq = [], der = [];
    P.tarjetas.forEach((c, i) => ((c.lado || (i % 2 ? "der" : "izq")) === "der" ? der : izq).push(pacTarjeta(tema, c, i)));
    logAct("tm", tema.id);
    app.innerHTML = `
      <div class="deck-top" style="--fc:${fc}"><button class="back" type="button" data-volver style="margin:0">← ${esc(f.nombre)}</button></div>
      <section class="pac enter" style="--fc:${fc}">
        <div class="pac-head">
          <span class="kicker">Paciente ilustrado</span>
          <h2>${esc(P.titulo || f.nombre)}</h2>
          ${P.frase ? `<p class="pac-frase">${rich(P.frase, false)}</p>` : ""}
          <div class="pac-tools">
            <button class="btn fun-test" type="button" data-tapar>🙈 Taparlo todo y recordar</button>
            <button class="btn ghost" type="button" data-ver hidden>👁 Verlo todo</button>
            <span class="pac-cuenta" hidden></span>
          </div>
        </div>
        <div class="pac-stage">
          <div class="pac-col">${izq.join("")}</div>
          <div class="pac-fig">${pacFigura(P)}${P.edad ? `<span class="pac-edad">${esc(P.edad)}</span>` : ""}</div>
          <div class="pac-col">${der.join("")}</div>
          <svg class="pac-lineas" aria-hidden="true"></svg>
        </div>
      </section>`;
    const stage = app.querySelector(".pac-stage"), lineas = stage.querySelector(".pac-lineas");
    const cuenta = app.querySelector(".pac-cuenta"), total = P.tarjetas.length;
    const recuento = () => { const n = app.querySelectorAll(".pac-card.tapada").length; cuenta.textContent = n ? `Te quedan ${n} de ${total}` : `¡Las ${total} repasadas!`; };
    const tapar = on => {
      app.querySelectorAll(".pac-card").forEach(el => el.classList.toggle("tapada", on));
      app.querySelector("[data-ver]").hidden = !on; cuenta.hidden = !on;
      app.querySelector("[data-tapar]").textContent = on ? "🔁 Volver a tapar" : "🙈 Taparlo todo y recordar";
      if (on) recuento();
      dibujar();
    };
    app.querySelector("[data-volver]").onclick = volver;
    app.querySelector("[data-tapar]").onclick = () => tapar(true);
    app.querySelector("[data-ver]").onclick = () => tapar(false);
    app.querySelectorAll("[data-tapa]").forEach(b => b.onclick = () => { b.closest(".pac-card").classList.remove("tapada"); recuento(); dibujar(); });
    // Tocar un número del dibujo lleva a su tarjeta (y la destapa)
    app.querySelectorAll("[data-pin]").forEach(g => g.onclick = () => {
      const el = app.querySelector(`[data-card="${g.dataset.pin}"]`);
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.add("pac-flash"); setTimeout(() => el.classList.remove("pac-flash"), 900);
    });
    // Líneas de cada tarjeta a su punto del cuerpo (solo con las tarjetas a los lados)
    function dibujar() {
      if (!stage.isConnected) return;
      const s = stage.getBoundingClientRect();
      lineas.setAttribute("viewBox", `0 0 ${s.width} ${s.height}`);
      if (getComputedStyle(lineas).display === "none") return;
      lineas.innerHTML = [...app.querySelectorAll("[data-pin]")].map(g => {
        const card = app.querySelector(`[data-card="${g.dataset.pin}"]`), cr = card.getBoundingClientRect(), pr = g.querySelector("circle").getBoundingClientRect();
        const px = pr.left + pr.width / 2 - s.left, py = pr.top + pr.height / 2 - s.top;
        const izqda = cr.left + cr.width / 2 < px + s.left;
        const cx = (izqda ? cr.right : cr.left) - s.left, cy = cr.top + 22 - s.top, m = (cx + px) / 2;
        return `<path class="mk-${PAC_AREA[P.tarjetas[g.dataset.pin].area][1]}" d="M${cx} ${cy}C${m} ${cy} ${m} ${py} ${px} ${py}"/>`;
      }).join("");
    }
    requestAnimationFrame(dibujar);
    app.querySelectorAll(".pac-foto img").forEach(img => img.complete || img.addEventListener("load", dibujar, { once: true }));
    const ro = new ResizeObserver(() => stage.isConnected ? dibujar() : ro.disconnect());
    ro.observe(stage);
    // la figura se queda fija al bajar: las líneas se rehacen con el scroll
    let raf = 0;
    const alScroll = () => { if (!stage.isConnected) return removeEventListener("scroll", alScroll); cancelAnimationFrame(raf); raf = requestAnimationFrame(dibujar); };
    addEventListener("scroll", alScroll, { passive: true });
    bindZoom();
    keyHandler = e => { if (e.key === "Escape" || e.key === "ArrowLeft") volver(); };
  }

  // ---------- Apuntes en diapositivas ----------
  const markerCache = {};
  // Palabras sueltas que el banco marca en su frase pero que solas, en la diapo, no dicen nada («handia», «siempre», «azterketan», «muestra»)
  const MARK_STOP = new Set(("siempre dos tres nada posible única rara múltiples localización extensión iii ii iv todo todos todas qué forma después general menos tiempo detrás familia normal " +
    "centro pregunta izquierda derecha nunca entero control eje muestra imagen lesión tamaño origen color clínica clínico clínicas diagnóstico tratamiento mecanismo " +
    "klinika klinikoa klinikoki diagnostikoa tratamendua sintomak handia handiak txikia txikiak ondo ezin kendu aurretik aurreko denbora osoa zuzenean zuzena altua altuak " +
    "baxua tamaina berdina normala non azpian edukia kausa guztiak ariketa tipikoa historia nagusiak nagusia kontuz ona laguntza ezinbestekoa iraupena kokapena " +
    "azterketan azterketa azterketarako medikoa hilabete susmoa ezkerreko eskuineko baieztatzen positibo konbinatuz zalantzatan sospechoso indirecta localizada secundaria").split(" "));
  const TTO_WORD = /corticoid|kortikoid|antipalúd|antibiót|antibiotik|antifúng|antifung|antivir|antibir|retino|metotrex|ciclospor|biológic|biologik|mab\b|nib\b|cirug|kirurg|ebakuntz|crioter|fototer|tratam|tratamend|farmak|fármac/i;
  function markerFor(tema) {
    if (markerCache[tema.id]) return markerCache[tema.id];
    const tones = new Map(), votes = {};
    const collect = text => {
      for (const m of String(text ?? "").matchAll(/\[\[([acdtgnp]):(.+?)\]\]/g)) {
        const phrase = m[2].trim(), k = phrase.toLowerCase();
        if (phrase.length < 3 || /^[<>≥≤~±]?\s?\d/.test(phrase) || MARK_STOP.has(k)) continue;
        if (!tones.has(k)) tones.set(k, m[1]);
        (votes[k] = votes[k] || {})[m[1]] = (votes[k][m[1]] || 0) + 1;
      }
    };
    for (const fam of tema.familias) {
      collect(fam.marcas); // términos a colorear que no se enseñan como texto (asignaturas sin fichas)
      collect(fam.logica);
      (fam.datos || []).forEach(d => collect(d[1]));
      for (const f of fam.fichas) Object.keys(LABELS).forEach(k => collect(f[k]));
      (fam.kasuak || []).forEach(k => k.galderak.forEach(g => collect(g[1])));
    }
    // la misma frase marcada con colores distintos: gana el que más se repite («corticoides» 2 × tratamiento, 1 × agente); empate en un fármaco → tratamiento
    for (const [k, v] of Object.entries(votes)) {
      const best = Math.max(...Object.values(v)), top = Object.keys(v).filter(t => v[t] === best);
      if (top.length === 1) tones.set(k, top[0]);
      else if (top.includes("t") && TTO_WORD.test(k)) tones.set(k, "t");
    }
    // Temas con el banco casi sin marcar (ORL): lo que se pregunta también se subraya; el color sale de la pregunta
    const datos = tema.familias.flatMap(fam => fam.datos || []);
    if (datos.length && datos.filter(d => /\[\[/.test(d[1])).length < datos.length * .3) {
      const toneOf = q => /trata|tto|tratamend|terapi|farmak|fármac|ebakuntz|kirurg|cirug/i.test(q) ? "t" : /diagn|proba|prueba|azterket|explor|irudi|imagen|test/i.test(q) ? "d" : /eragile|agente|kausa|causa|etiolog|germen|birus|virus|bakteri/i.test(q) ? "a" : /konplik|complic|arrisk|riesgo|larri|grave|urgen/i.test(q) ? "g" : "c";
      for (const [q, a] of datos) {
        const t = String(a).replace(/\[\[\w:|\]\]/g, "").replace(/\s*\(.*?\)/g, "").replace(/[.;]+\s*$/, "").trim();
        const w = t.split(/\s+/);
        if (t.length < 4 || w.length > 5 || /^[<>≥≤~±]?\s?\d/.test(t) || (w.length === 1 && t.length < 7) || /[,:]/.test(t)) continue;
        if (/^(bai|ez|sí|si|no|biak|ninguna|ninguno|todas|todos|bat ere ez|guztiak|ezer ez)$/i.test(t) || MARK_STOP.has(t.toLowerCase())) continue;
        if (!tones.has(t.toLowerCase())) tones.set(t.toLowerCase(), toneOf(q));
      }
    }
    // Datos clave del tema (datos-clave.js): rodeados a mano, mandan sobre el color que traiga la frase
    for (const f of window.ESTUDIO_DCLAVE?.[tema.id] || []) tones.set(f.toLowerCase(), "p");
    const phrases = [...tones.keys()].sort((a, b) => b.length - a.length).map(p => esc(p).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    // las cifras se buscan sobre el texto ya escapado: «<» y «>» llegan como &lt; y &gt;
    const num = String.raw`(?:(?:&lt;|&gt;|[≥≤~±])\s?)?\d+(?:[.,']\d+)?(?:\s?[–-]\s?\d+(?:[.,']\d+)?)?\s?(?:%|mm|cm|semanas?|meses|mes|años|días|horas|h\b)`;
    const re = new RegExp(`(?<![\\p{L}\\d])(${phrases.join("|") || "(?!x)x"})(?![\\p{L}\\d])|(${num})`, "giu");
    return (markerCache[tema.id] = { re, tones });
  }
  const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const wordIn = (k, s) => new RegExp(`(?<![\\p{L}\\d])${reEsc(k)}(?![\\p{L}\\d])`, "iu").test(s);
  // Diapos casi sin color: también lo que se marca en otros temas de la asignatura y sus formas declinadas
  // («heparinak» → «heparinari», «anastomosia» → «anastomosiaren»). Palabras sueltas, solo las técnicas: largas y en pocas diapos.
  let extraCache = null;
  function extraMarks() {
    if (extraCache) return extraCache;
    const pool = new Map();
    for (const t of window.ESTUDIO.temas) for (const [k, v] of markerFor(t).tones) if (v !== "p" && !pool.has(k)) pool.set(k, v);
    const df = new Map();
    let N = 0;
    for (const d of Object.values(window.ESTUDIO.diapos || {})) for (const s of d.slides) {
      N++;
      const txt = (s.blocks || []).flatMap(b => b.t === "table" ? b.rows.flat() : [b.x || ""]).join(" ").toLowerCase();
      for (const w of new Set(txt.match(/[\p{L}\d-]+/gu) || [])) df.set(w, (df.get(w) || 0) + 1);
    }
    const sorted = [...df.keys()].sort();
    const dfStem = stem => {
      let lo = 0, hi = sorted.length, n = 0;
      while (lo < hi) { const m = (lo + hi) >> 1; if (sorted[m] < stem) lo = m + 1; else hi = m; }
      for (let i = lo; i < sorted.length && sorted[i].startsWith(stem); i++) if (sorted[i].length <= stem.length + 6) n += df.get(sorted[i]);
      return n;
    };
    const SUF = ["arekin", "etatik", "etako", "rentzat", "aren", "etan", "ean", "eko", "ren", "ari", "tik", "rik", "ak", "ek", "ko", "ra", "an", "es", "a", "z", "n", "s", "o", "e"];
    const items = new Map();
    for (const [key, tone] of pool) for (let p of key.split(/\s*\/\s*/)) {
      p = p.replace(/\s*\(.*$/, "").replace(/[.,;:]+$/, "").trim();
      const w = p.split(/\s+/), last = w[w.length - 1];
      if (w.length > 4 || p.length < 5 || last.length < 6 || /mente$/.test(last) || /^(muy|más|oso|gehien|gutxi)$/.test(w[0])) continue;
      if (w.length === 1 && (last.length < 8 || MARK_STOP.has(last))) continue;
      const suf = SUF.find(x => last.endsWith(x) && last.length - x.length >= 5), stem = suf ? last.slice(0, -suf.length) : last;
      if (w.length === 1 && (MARK_STOP.has(stem) || dfStem(stem) > N * .03)) continue;
      const src = w.slice(0, -1).map(x => reEsc(esc(x))).concat(reEsc(esc(stem)) + "\\p{L}{0,6}").join("\\s+");
      if (!items.has(src)) items.set(src, tone);
    }
    const list = [...items].sort((a, b) => b[0].length - a[0].length);
    // (12/11/2026) velocidad: antes era una expresión gigante con todos los términos (≈3 s la primera diapo en un móvil lento).
    // Ahora se miran solo los términos que empiezan por la letra de cada inicio de palabra, en el mismo orden (el más largo primero):
    // el término que se marca y su color son los mismos de antes.
    // prefijo literal de cada término (hasta el primer \s+ o \p{L}): solo se prueba el término si el texto empieza así
    const litPre = src => {
      let o = "";
      for (let i = 0; i < src.length; i++) {
        if (src[i] !== "\\") { o += src[i]; continue; }
        if (/[.*+?^${}()|[\]\\]/.test(src[i + 1] || "")) { o += src[++i]; continue; }
        break;
      }
      return o.toLowerCase();
    };
    const byFirst = new Map();
    for (const it of list) {
      const pre = litPre(it[0]);
      if (!pre) continue;
      if (!byFirst.has(pre[0])) byFirst.set(pre[0], []);
      byFirst.get(pre[0]).push({ it, pre, rx: null });
    }
    const keys = [...byFirst.keys()].map(c => c.replace(/[\\\]^-]/g, "\\$&")).join("");
    const startRe = new RegExp(`(?<![\\p{L}\\d])[${keys || "\\u0000"}]`, "giu");
    const scan = (str, cb) => {
      const low = str.toLowerCase(), same = low.length === str.length;
      let out = "", last = 0, m0;
      startRe.lastIndex = 0;
      while ((m0 = startRe.exec(str))) {
        const p = m0.index, cands = byFirst.get(m0[0].toLowerCase());
        if (!cands) continue;
        let hit = null;
        for (const c of cands) {
          if (same ? !low.startsWith(c.pre, p) : str.slice(p, p + c.pre.length + 4).toLowerCase().indexOf(c.pre) !== 0) continue;
          const rx = c.rx || (c.rx = new RegExp(`(?:${c.it[0]})(?![\\p{L}\\d])`, "iuy"));
          rx.lastIndex = p;
          const mm = rx.exec(str);
          if (mm) { hit = [mm[0], c.it]; break; }
        }
        if (!hit) continue;
        out += str.slice(last, p) + cb(hit[0], hit[1]);
        last = startRe.lastIndex = p + hit[0].length;
      }
      return last ? out + str.slice(last) : str;
    };
    return (extraCache = { scan });
  }
  // Diapo que se está pintando: cada término se marca una vez y no se marca lo que ya dice el título («Dermatitis seborreica» en su diapo)
  let mkSlide = null;
  // sin subrayado en las preguntas de examen copiadas en el apunte: el color chivaría la opción buena
  let noMarks = false;
  // Tabla del apunte. Si es «agrupada» (etiqueta en la 1.ª columna y la fila siguiente la deja vacía para seguir el grupo),
  // no tiene cabecera: las celdas vacías de la izquierda se unen a la de arriba (rowspan) y la última celda de una fila corta ocupa lo que falta.
  function slideTable(b, tema) {
    const rows = b.rows, max = Math.max(...rows.map(r => r.length));
    if (!(rows.length > 2 && rows[0][0] && rows[1][0] === "")) return `<div class="table-wrap${b.nohead ? " kv" : ""}"><table>${rows.map((row, r) => `<tr>${row.map(c => r === 0 && !b.nohead && rows.length > 1 ? `<th>${slideRich(c, tema)}</th>` : `<td>${cellRich(rows.length === 1 ? String(c).replace(/^([^\n*]{2,40}[?:])\n/, "**$1**\n") : c, tema)}</td>`).join("")}</tr>`).join("")}</table></div>`;
    const span = rows.map(r => r.map(() => 1));
    rows.forEach((row, r) => {
      for (let c = 0; r && c < row.length - 1 && row[c] === ""; c++) {
        let up = r - 1;
        while (up > 0 && !span[up][c]) up--;
        if (span[up][c] == null) break;
        span[up][c]++; span[r][c] = 0;
      }
    });
    const labelCol = c => span.some(r => r[c] === 0);
    const cls = (k, last) => [k === 0 ? "grp-h" : "", !last && labelCol(k) ? "grp-l" : ""].filter(Boolean).join(" ");
    return `<div class="table-wrap grp"><table>${rows.map((row, r) => `<tr>${row.map((c, k) => !span[r][k] ? "" : `<td${span[r][k] > 1 ? ` rowspan="${span[r][k]}"` : ""}${k === row.length - 1 && row.length < max ? ` colspan="${max - row.length + 1}"` : ""}${cls(k, k === row.length - 1) ? ` class="${cls(k, k === row.length - 1)}"` : ""}>${cellRich(c, tema)}</td>`).join("")}</tr>`).join("")}</table></div>`;
  }
  // Celda con muchas líneas sueltas: cabecera en negrita y cada frase en su viñeta («Ahoko formak:» con sus tipos debajo)
  function cellRich(c, tema) {
    const L = String(c).split("\n").map(x => x.trim()).filter(Boolean);
    if (L.length < 3) return slideRich(c, tema);
    let out = "", ul = [], sub = false;
    const fl = () => { if (ul.length) { out += `<ul class="cell-ul">${ul.join("")}</ul>`; ul = []; } };
    for (let x of L) {
      // Viñeta escrita a mano («• » / «◦ », de los PDF convertidos): la pone ya la lista, no repetirla
      const m = x.match(/^([•◦])\s*/);
      if (m) { x = x.slice(m[0].length); if (m[1] === "◦") { ul.push(`<li class="cell-sub">${slideRich(x, tema)}</li>`); continue; } sub = false; ul.push(`<li>${slideRich(x, tema)}</li>`); continue; }
      if (/^\*\*[^*]+\*\*:?$/.test(x)) { fl(); sub = false; out += `<div class="cell-h">${slideRich(x.replace(/:$/, ""), tema)}</div>`; continue; }
      if (/:(\*\*)?$/.test(x) && x.length < 60) { ul.push(`<li class="cell-lbl">${slideRich(x, tema)}</li>`); sub = true; continue; }
      if (sub && x.length < 32) { ul.push(`<li class="cell-sub">${slideRich(x.replace(/\.$/, ""), tema)}</li>`); if (/\.$/.test(x)) sub = false; continue; }
      sub = /:(\*\*)?$/.test(x);
      ul.push(`<li>${slideRich(x, tema)}</li>`);
    }
    fl();
    return out;
  }
  function slideRich(text, tema) {
    const { re, tones } = markerFor(tema);
    const S = mkSlide;
    let i = 0;
    // dato clave largo (no cabe en una línea): sin óvalo, que partido en dos se monta sobre la línea de abajo
    const mark = (m, tone) => `<mark class="mk mk-${tone}${tone === "p" && m.replace(/<[^>]+>|&\w+;/g, "").length > 24 ? " long" : ""}" style="--d:${(0.15 + 0.05 * i++).toFixed(2)}s">${m}</mark>`;
    const again = k => S.seen.has(k) || [...S.seen].some(x => x.length > k.length && wordIn(k, x));
    let html = noMarks ? esc(text) : esc(text).replace(re, (m, phrase, number) => {
      const tone = phrase ? tones.get(phrase.toLowerCase()) || "c" : "n";
      if (S) {
        const k = m.toLowerCase();
        if ((phrase && tone !== "p" && wordIn(k, S.title)) || again(k)) return m;
        S.seen.add(k);
      }
      return mark(m, tone);
    });
    if (S?.extra && !noMarks) {
      const X = extraMarks();
      html = html.split(/(<mark[\s\S]*?<\/mark>)/).map((part, j) => j % 2 ? part : X.scan(part, (m, it) => {
        const k = m.toLowerCase();
        if (!it || wordIn(k, S.title) || again(k) || S.seen.has("~" + it[0])) return m;
        S.seen.add(k); S.seen.add("~" + it[0]);
        return mark(m, it[1]);
      })).join("");
    }
    if (CFG.code) html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
    return html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      // «*Iaz:*» = salió en el examen del año pasado; el resto de *texto* va en cursiva
      .replace(/\*Iaz( \([^)*]*\))?:\*/g, (m, extra) => `<span class="slide-iaz">📜 Iaz${extra || ""}</span>`)
      .replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, "$1<em>$2</em>")
      .replace(/^\*([^*\s][^*]*)$/, '<em class="slide-nota">$1</em>')   // «*Nota…» sin cerrar (nota de quien hizo el apunte): en cursiva, sin el asterisco
      // (25/11, Ander) La nota que dice que algo es «pregunta de examen» no va en gris: recuadro destacado
      .replace(/^<em class="slide-nota">([\s\S]*)<\/em>$/, (m, t) => /pregunta de examen|azterketa/i.test(t) ? examenBox(t) : m)
      .replace(/^<strong>\s*PREGUNTA DE EXAMEN\s*<\/strong>\s*:?\s*([\s\S]*)$/i, (m, t) => examenBox(t))
      .replace(/\n/g, "<br>").replace(/[①-⑮]/g, c => `<b class="slide-ref">${c.charCodeAt(0) - 0x245f}</b>`)
      .replace(/^[\s\S]*$/, h => dnInline(h, S));
  }
  // (25/11, Ander) El fármaco, en el propio texto: la sílaba pista subrayada y su diana al lado; al tocarlo, la regla y dónde más sale
  function dnInline(html, S) {
    if (!window.ESTUDIO_TRUCOS_NOMBRE || !/(mab|nib|lisib|degib|limus|cept)\b/i.test(html)) return html;
    const seen = S?.seen || new Set();
    return html.split(/(<[^>]+>)/).map((part, j) => j % 2 ? part : part.replace(/\b[A-Za-zÁÉÍÓÚáéíóúñ]{4,}(?:mab|nib|lisib|degib|limus|cept)\b/g, w => {
      const m = trucoMatches(w)[0];
      if (!m || m.name.length !== w.length) return w;
      if (seen.has("💊" + m.key)) return w;
      seen.add("💊" + m.key);
      return `<button type="button" class="dn" data-dn="${esc(m.key)}">${esc(w).replace(m.e.hl, x => `<u>${x}</u>`)}<span class="dn-d">${esc(m.e.d)}</span></button>`;
    })).join("");
  }
  function examenBox(t) {
    let x = t.replace(/^\s*(pregunta de examen|azterketako galdera)\s*:?\s*/i, "").trim();
    x = x.replace(/^(donde|que|cual|cuando|como|cuanto)\b/i, w => ({ donde: "dónde", que: "qué", cual: "cuál", cuando: "cuándo", como: "cómo", cuanto: "cuánto" })[w.toLowerCase()]);
    x = x.charAt(0).toUpperCase() + x.slice(1);
    if (/^[^<¿]*\?/.test(x)) x = "¿" + x;
    return `<span class="slide-examen"><span class="se-k">📝 ${EU_T ? "Azterketako galdera" : "Pregunta de examen"}</span><span class="se-x">${x}</span></span>`;
  }
  // Títulos que son solo un apartado genérico («Tratamendua», «Diagnostikoa eta tratamendua», «Clínica»…)
  const GENERIC_WORDS = new Set("kontzeptua definizioa sarrera laburpena sailkapena diagnostikoa tratamendua klinika etiologia etiopatogenia epidemiologia konplikazioak sintomak mailak lesioa fisiopatologia pronostikoa eboluzioa patogenia histologia orokortasunak concepto definición introducción clasificación diagnóstico tratamiento clínica etiología etiopatogenia epidemiología complicaciones resumen pronóstico evolución patogenia histología generalidades".split(" ").concat(["ideia nagusia", "diagnostiko diferentziala", "azterketa osagarriak", "idea principal", "diagnóstico diferencial", "pruebas complementarias",
    "adierazpen klinikoak", "arrisku-faktoreak", "arrisku faktoreak", "faktore erizagarriak", "faktore erizagarrriak", "faktore predisponenteak", "kontsulta-arrazoiak", "susmo klinikoa", "susmo klinikoa piztu",
    "kausa arruntak", "kausa garrantzitsuak", "motak", "ezaugarriak", "diagnostiko", "prebentzioa", "proba osagarriak", "anamnesia", "anamnesia orientatua", "esplorazioa", "esplorazio fisikoa", "agoritmo klinikoa", "algoritmo klinikoa",
    "manifestaciones clínicas", "factores de riesgo", "factores desencadenantes", "factores predisponentes", "formas clínicas", "tipos", "características", "anamnesis", "exploración", "exploración física", "prevención", "seguimiento", "jarraipena",
    // «Haurretan», «Tópicos», «Beste batzuk»…: solos tampoco dicen de qué enfermedad es
    "helduetan", "haurretan", "beste batzuk", "bestelakoak", "bestelako sintomak", "tratamendu", "tratamendu medikoa", "tratamendu kirurgikoa", "tratamendu endoskopikoa", "tratamendu farmakologikoa",
    "tratamendu sintomatikoa", "tratamendu etiologikoa", "tratamendu berriak", "tratamenduaren ondoren", "tratamendu-eskema laburra", "ondorio praktikoa", "ondorioak", "ondorioak/efektuak", "funtzioak", "lehentasuna",
    "infekziosoak", "ez-infekziosoak", "birikoak", "bakterianoak", "akutuak", "kronikoak", "jatorriaren arabera", "azterketa", "azterketa fisikoa", "azterketa fisikoan", "zer zaindu", "indikazioak", "kontraindikazioak",
    "helburua", "helburuak", "teknika kirurgikoak", "formas", "formas especiales", "por exceso", "por defecto", "infantil", "superficiales", "profundo", "otra clínica", "otras complicaciones", "otras manifestaciones",
    "criterios diagnósticos", "adolescencia", "adultos", "nacimiento", "tópicos", "tópico", "sistémicos", "indicaciones", "cómo reconocerlo"]));
  const QUALIFIER = /^(n\d|t\d[a-c]?|estad[ií]o [ivx]+[a-c]?|\d+(-\d+)? (años|urte))$/;
  const genericTitle = t => !!t && String(t).toLowerCase().replace(/^[\s.·:-]+/, "").replace(/\s*(garrantzitsua|importante)?\s*[!?¿¡]*\s*$/, "").replace(/[:.]\s*$/, "").trim().split(/\s*(?:,|\beta\b|\by\b|\be\b)\s*/).filter(Boolean).every(w => GENERIC_WORDS.has(w) || QUALIFIER.test(w));
  function niceTitle(raw) {
    // «Gaia: sudurreko tumore onberak» → «Sudurreko tumore onberak»; sin «:» colgando al final
    let t = String(raw).trim().replace(/^[.·:-]+\s*/, "").replace(/\s*:\s*$/, "").replace(/^(gaia|tema)\s*\d*\s*[:.]\s*(\S)/i, (m, a, c) => c.toUpperCase());
    let note = "";
    const m = t.match(/^(.*?\S)\s*(\*.+|\(.+\))$/);
    if (m) { t = m[1]; note = m[2].replace(/^\*\s*|^\(|\)$/g, "").trim(); }
    const fix = s => {
      const letters = s.replace(/[^A-Za-zÁÉÍÓÚÑÜáéíóúñü]/g, "");
      const upper = letters.replace(/[^A-ZÁÉÍÓÚÑÜ]/g, "").length;
      if (!letters || upper / letters.length < 0.7) return s;
      s = s.toLowerCase().replace(/\b(tbc|vih|bcg|pcr|ap|tc|ota|rm|gib|rsa|rsc|eva|cens|snot|ekg|ecg|vph|orl|pa|hta|uva|uvb|be|puva|il|tnf|ige|iga|igg|igm|its|ets|les|dress|sjs|ten|lgv|vhs|vvz|vhh|cmv|veb|hpv|hsv|ana|mf|tep|ltc)\b/g, w => w.toUpperCase());
      s = s.replace(/(^|[^\p{L}])(bowen|merkel|gibert|wood|tzanck|kerion|celso|pautrier|degos|sézary|sezary|kyrle|lewandowsky|lutz|unna-thost|meleney|fournier|ramsay|hunt|breslow|queyrat|zoon|marjolin|gorlin|spitz|kaposi|darier|hansen|lyme|sweet|behçet|schönlein|henoch|wegener|churg|strauss|kawasaki|sneddon|reiter|rothmund|thomson|hutchinson|nikolsky|koebner|auspitz|wickham|gottron|raynaud|stevens|johnson|lyell|duhring|brocq|hailey|unna|fitzpatrick|majocchi|mucha|habermann|jessner|kanof|borrelia|candida|malassezia|pityrosporum|sarcoptes|leishmania|treponema|mycobacterium|staphylococcus|streptococcus|pseudomonas)(?![\p{L}])/giu, (m, a, w) => a + w.charAt(0).toUpperCase() + w.slice(1));
      return s.charAt(0).toUpperCase() + s.slice(1);
    };
    return { title: fix(t), note: fix(note) };
  }
  // Fármacos y tratamientos que salen en varios temas: cada diapo avisa de dónde más se usan («💊 también en…»)
  const DRUGS = [
    ["Corticoides tópicos", /corticoides?\s+(?:\w+\s+){0,3}t[oó]pic|corticoterapia t[oó]pica|corticoides? de (?:muy )?(?:alta|media|baja) potencia|clobetasol|betametasona|hidrocortisona/i],
    ["Corticoides sistémicos", /corticoides?\s+(?:\w+\s+){0,2}(?:sist[eé]mic|orales?|v[ií]a oral|intravenos|iv\b)|corticoterapia sist[eé]mica|\bprednison|\bprednisolon|metilprednisolon|bolos de corticoides|dexametasona/i],
    ["Corticoides intralesionales", /corticoides? intralesional|infiltraci[oó]n(?:es)? (?:de |con )?corticoides?|triamcinolona/i],
    ["Rituximab", /rituximab/i],
    ["Dupilumab", /dupilumab/i],
    ["Omalizumab", /omalizumab/i],
    ["Antipalúdicos (hidroxicloroquina, cloroquina)", /cloroquina|antipal[uú]dic/i],
    ["Metotrexato", /metotrexato|\bMTX\b/i],
    ["Ciclosporina", /ciclosporina/i],
    ["Azatioprina", /azatioprina/i],
    ["Micofenolato", /micofenolato/i],
    ["Dapsona (sulfona)", /dapsona|sulfona/i],
    ["Ciclofosfamida", /ciclofosfamida/i],
    ["Isotretinoína", /isotretino[ií]na/i],
    ["Acitretino / retinoides orales", /acitretin|retinoides? orales?/i],
    ["Doxiciclina / tetraciclinas", /doxiciclina|tetraciclina|minociclina/i],
    ["Macrólidos (azitromicina, eritromicina, claritromicina)", /azitromicina|eritromicina|claritromicina|macr[oó]lido/i],
    ["Penicilina", /penicilina/i],
    ["Cotrimoxazol", /cotrimoxazol|trimetoprim/i],
    ["Rifampicina", /rifampicina/i],
    ["Clindamicina", /clindamicina/i],
    ["Mupirocina / ácido fusídico", /mupirocina|[aá]cido fus[ií]dico/i],
    ["Metronidazol", /metronidazol/i],
    ["Aciclovir / valaciclovir / famciclovir", /aciclovir|famciclovir/i],
    ["Terbinafina", /terbinafina/i],
    ["Antifúngicos azólicos", /itraconazol|fluconazol|ketoconazol|miconazol|clotrimazol|bifonazol|sertaconazol|antif[uú]ngicos azol|\bazoles\b/i],
    ["Griseofulvina", /griseofulvina/i],
    ["Ivermectina", /ivermectina/i],
    ["Permetrina", /permetrina/i],
    ["Inhibidores de la calcineurina tópicos (tacrolimus, pimecrolimus)", /tacrolimus|pimecrolimus|inhibidores? (?:t[oó]picos? )?de (?:la )?calcineurina/i],
    ["Imiquimod", /imiquimod/i],
    ["5-fluorouracilo", /5-?FU\b|fluorouracilo/i],
    ["Podofilotoxina", /podofil/i],
    ["Antihistamínicos", /antihistam[ií]nic|anti-?H1/i],
    ["Adrenalina", /adrenalina/i],
    ["Talidomida", /talidomida/i],
    ["Colchicina", /colchicina/i],
    ["Inmunoglobulinas intravenosas", /inmunoglobulinas? (?:intravenos|iv\b|ev\b)|\bIGIV\b|\bIgIV\b/i],
    ["Anti-TNF (adalimumab, infliximab, etanercept)", /anti-?TNF|adalimumab|infliximab|etanercept|certolizumab/i],
    ["Anti-IL-17 / anti-IL-23 / anti-IL-12/23", /secukinumab|ixekizumab|brodalumab|bimekizumab|ustekinumab|guselkumab|risankizumab|tildrakizumab|anti-?IL-?(?:17|23|12)/i],
    ["Inhibidores de JAK", /\bJAK\b|baricitinib|upadacitinib|abrocitinib|tofacitinib|ruxolitinib/i],
    ["Apremilast", /apremilast/i],
    ["Fototerapia (UVB / PUVA)", /fototerapia|\bPUVA\b|UVB(?:\s|-)?(?:de )?banda estrecha|UVB-?BE/i],
    ["Terapia fotodinámica", /terapia fotodin[aá]mica|\bTFD\b/i],
    ["Crioterapia", /crioterapia/i],
    ["Propranolol", /propranolol/i],
    ["Láser", /l[aá]ser/i],
    ["Ácido salicílico", /[aá]cido salic[ií]lico|queratol[ií]tic/i],
    ["Calcipotriol / análogos de la vitamina D", /calcipotriol|an[aá]logos de (?:la )?vitamina D/i],
    ["Peróxido de benzoilo", /per[oó]xido de benzoilo/i],
    ["Espironolactona / antiandrógenos", /espironolactona|antiandr[oó]gen|acetato de ciproterona/i],
    ["Minoxidil", /minoxidil/i],
    ["Finasterida / dutasterida", /finasterida|dutasterida/i],
    ["Inmunoterapia anti-PD1 / anti-CTLA-4", /nivolumab|pembrolizumab|ipilimumab|cemiplimab|avelumab|anti-?PD-?L?1/i],
    ["Antirretrovirales (TAR)", /antirretrovir|\bTARGA\b|\bTAR\b/i],
    ["Bencilpenicilina / penicilina benzatina", /benzatina/i],
  ];
  const slidePlain = s => (s.blocks || []).map(b => b.t === "table" ? b.rows.flat().join(" ") : b.x || "").join(" ").replace(/\*\*/g, "");
  // Frase del apunte donde sale el fármaco (para decir «también se usa en… para…» sin tener que abrir la diapo)
  function drugSnip(s, re) {
    // El punto entero del apunte donde sale el fármaco, sin recortar; si es muy corto («Metotrexato»), con el punto anterior delante
    const units = (s.blocks || []).flatMap(b => b.t === "table" ? b.rows.map(r => r.filter(Boolean).join(" · ")) : [b.x || ""])
      .map(x => x.replace(/\*\*/g, "").replace(/\s+/g, " ").trim().replace(/\s+([.,;:])/g, "$1").replace(/\.{2,}/g, ".")).filter(Boolean);
    const j = units.findIndex(x => re.test(x));
    if (j < 0) return "";
    return j > 0 && units[j].length < 40 ? `${units[j - 1]} · ${units[j]}` : units[j];
  }

  // Las preguntas de examen y los casos ya tratan de una patología: no cuentan como «otro uso» del fármaco
  const isExamSlide = s => /pregunta|examen|caso cl[ií]nico|kasu/i.test([s.sec, s.h, ...(s.sub || [])].join(" "));
  // Apartados numerados dentro del texto («**2. Kartzinoma adenoide kistikoa:**»): en las diapos partidas (2/7…) son el título de verdad.
  // Si la diapo empieza a mitad de uno, se nombra también el que viene de la anterior.
  const LEAD_RE = /^\*\*\s*\d{1,2}\s*[.)]\s*(?:\*\*\s*)?([(A-ZÁÉÍÓÚÑ][^*:?\n]{2,60}?)\s*(?::\s*\*\*|\*\*\s*:|:|\*\*)/;
  const leadOf = b => { const m = (b?.x || "").match(LEAD_RE); if (!m) return ""; const t = m[1].replace(/[​\s]+/g, " ").replace(/[.\s]+$/, "").trim(); return t.split(" ").length <= 6 && !/,$/.test(t) ? t : ""; };
  function slideLeads(deck, i) {
    const s = deck.slides[i];
    if (!s.part || /galder|galdera/i.test(s.h) || isExamSlide(s)) return "";
    const same = x => x.toLowerCase() === niceTitle(s.h).title.toLowerCase(), bare = x => /^(aukera|opci[oó]n|paso|pausoa|urratsa)$/i.test(x);
    const L = s.blocks.map(leadOf).filter(x => x && !same(x) && !bare(x));
    if (!L.length) return capsLeads(deck, i);
    if (!leadOf(s.blocks[0])) for (let j = i - 1; j >= 0 && deck.slides[j].n === s.n; j--) { const P = deck.slides[j].blocks.map(leadOf).filter(x => x && !bare(x)); if (P.length) { L.unshift(P[P.length - 1]); break; } }
    const u = [...new Set(L)];
    return u.length < L.length && u.length === 1 ? "" : u.slice(0, 3).join(" · ");
  }
  // Rótulo en mayúsculas dentro del texto («**ANTIBIOTERAPIA:**») tras el subapartado del docx («ANALGESIA»): en las partes siguientes manda el rótulo
  const CAPS_RE = /^\*\*\s*([A-ZÁÉÍÓÚÑ][A-ZÁÉÍÓÚÑ0-9 /()-]{3,45}?)\s*:?\s*\*\*\s*:?/;
  const capsOf = b => { const m = (b?.x || "").match(CAPS_RE); return m && /[A-ZÁÉÍÓÚÑ]{6}/.test(m[1]) && !/garrantzi|importante|up ?to|today|azterket|examen|galder|pregunt/i.test(m[1]) ? niceTitle(m[1].trim()).title : ""; };
  function capsLeads(deck, i) {
    const s = deck.slides[i];
    const last = (s.sub || []).slice(-1)[0];
    // 1.ª parte: solo si hay subapartado propio («Analgesia» y luego «**ANTIBIOTERAPIA:**» → los dos)
    if (s.part[0] < 2 && (!last || last.toLowerCase() === s.h.toLowerCase())) return "";
    const own = s.blocks.map(capsOf).filter(Boolean);
    let carry = s.part[0] < 2 && own.length && !capsOf(s.blocks[0]) ? niceTitle(last).title : "";
    if (s.part[0] >= 2 && !capsOf(s.blocks[0])) for (let j = i - 1; j >= 0 && deck.slides[j].n === s.n && deck.slides[j].h === s.h && String(deck.slides[j].sub) === String(s.sub); j--) { const P = deck.slides[j].blocks.map(capsOf).filter(Boolean); if (P.length) { carry = P[P.length - 1]; break; } }
    const T = [...new Set([carry, ...own].filter(Boolean))], sub = niceTitle((s.sub || []).slice(-1)[0] || s.h).title;
    return !T.length || (T.length === 1 && T[0].toLowerCase() === sub.toLowerCase()) ? "" : T.slice(0, 4).join(" · ");
  }
  // ¿El apunte dice que NO se use aquí, o que el fármaco lo PROVOCA? (se mira el texto pegado al fármaco)
  // ORL y demás en euskera: su propia lista (orl/farmacos.js); si no, la de Derma
  const drugList = () => window.ESTUDIO_FARMACOS || DRUGS;
  function drugKind(snip, label, re) {
    const m = snip.match(re);
    if (/esteroide|posesteroide|iatrog/i.test(label)) return "causa";
    if (!m) return "uso";
    const before = snip.slice(Math.max(0, m.index - 60), m.index), after = snip.slice(m.index + m[0].length, m.index + m[0].length + 60);
    const NO_ANTES = /(?:\b(?:no|nunca)\s+(?:hay que\s+|se deben?\s+|deben?\s+)?(?:usar|utilizar|dar|aplicar|poner|emplear|se (?:usan?|utilizan?|dan?|aplican?|recomiendan?))\b[^.;:]{0,25}|\b(?:no|ni|evitar\w*|contraindicad\w*)\s+(?:\w+\s+){0,1}|\bno mejora\w* con\s+)$/i;
    const NO_DESPUES = /^[^.;:]{0,25}\b(?:no (?:es|son) (?:eficaz|eficaces|efectiv\w*|útil\w*)|no (?:sirven?|funciona)|(?:está|están)? ?contraindicad\w*|empeora\w*)/i;
    // euskaraz: «kortikoideak ez dira erabili behar», «kontraindikatuta», «saihestu»
    const EZ_ANTES = /(?:\b(?:kontraindikatu\w*|saihestu|ekidin)\s+(?:\w+\s+){0,1}|\bez\s+(?:\w+\s+){0,1})$/i;
    const EZ_DESPUES = /^[^.;:]{0,30}\b(?:ez (?:da|dira|du|dute) (?:erabili|erabiltzen|eman|ematen|jarri|gomendatzen)|ez (?:da|dira) (?:eraginkor|baliagarri)\w*|kontraindikatu\w*|saihestu|ekidin|okert\w*)/i;
    if (NO_ANTES.test(before) || NO_DESPUES.test(after) || EZ_ANTES.test(before) || EZ_DESPUES.test(after)) return "no";
    if (/\b(?:produc\w*|provoc\w*|induc\w*|desencaden\w*|causad\w*|por (?:el )?(?:uso|abuso)(?: de)?|tras (?:el )?(?:uso|retirada)(?: de)?)\s+(?:\w+\s+){0,3}$/i.test(before) || /^[^.;:]{0,20}\b(?:produc\w*|provoc\w*|induc\w*|desencaden\w*|pueden? (?:dar|causar|empeorar|producir))/i.test(after)) return "causa";
    return "uso";
  }
  let drugIndex = null;
  function drugHits() {
    if (drugIndex) return drugIndex;
    drugIndex = new Map();
    for (const t of temas) {
      const deck = window.ESTUDIO.diapos[t.id];
      if (!deck) continue;
      deck.slides.forEach((s, k) => {
        if (!s.n || isExamSlide(s)) return;
        const txt = slidePlain(s);
        for (const [name, re] of drugList()) {
          if (!re.test(txt)) continue;
          const list = drugIndex.get(name) || [];
          drugIndex.set(name, list);
          if (list.some(h => h.tema === t && h.n === s.n)) continue;
          const ti = niceTitle(s.sub?.length ? s.sub[s.sub.length - 1] : s.h).title;
          const ctx = s.sec ? niceTitle(s.sec).title : "";
          const label = ctx && ctx.toLowerCase() !== ti.toLowerCase() ? `${ctx} › ${ti}` : ti;
          // Mismo apartado en varias diapos: una sola línea
          if (list.some(h => h.tema === t && h.label === label)) continue;
          const snip = drugSnip(s, re);
          if (!snip) continue;
          list.push({ tema: t, n: s.n, k, label, snip, kind: drugKind(snip, label, re) });
        }
      });
    }
    return drugIndex;
  }
  // Fármacos que ya salieron en diapositivas anteriores del mismo tema (para poner primero los nuevos)
  const drugSeen = new Map();
  function drugsBefore(tema, s) {
    const slides = window.ESTUDIO.diapos[tema.id]?.slides || [];
    if (!drugSeen.has(tema.id)) {
      const acc = new Set(), per = new Map();
      for (const x of slides) {
        per.set(x, new Set(acc));
        if (!x.n || isExamSlide(x)) continue;
        const t = slidePlain(x);
        for (const [name, re] of drugList()) if (re.test(t)) acc.add(name);
      }
      drugSeen.set(tema.id, per);
    }
    return drugSeen.get(tema.id).get(s) || new Set();
  }
  // (15/11) Siglas de la diapositiva explicadas abajo (diccionario en siglas.js; solo las que salen en esta diapositiva)
  function siglasBox(tema, s) {
    const D = window.ESTUDIO_SIGLAS?.[EU ? "eu" : "es"];
    if (!D || !s) return "";
    const parts = [s.h, ...(s.sub || []), ...(s.blocks || []).flatMap(b => b.t === "table" ? b.rows.flat() : [b.x || ""])];
    if (s.patron) parts.push(s.patron.h, s.patron.lema || "", ...(s.patron.filas || []).flatMap(r => [r.k, r.v, r.a, r.b, r.c, r.d]));
    for (const b of s.blocks || []) { const t = b.x && window.ESTUDIO_PARRAFOS?.[tema.id + "|" + b.x.replace(/\*\*/g, "").slice(0, 40)]; if (t) parts.push(...t.flat()); }
    const txt = parts.filter(x => typeof x === "string").join(" ").replace(/\*\*|\[\[\w:|\]\]/g, "");
    // (19/11) En euskera: atzizkiak fuera (OTAn → OTA, EKGan → EKG) y significado por asignatura ({ neuro: "…", _: "…" }; null = no mostrar)
    const asig = CFG.prefix || "derma";
    const def = k => {
      const v = D[k];
      if (!v || typeof v !== "object") return v;
      const c = (v.ctx || []).find(([re]) => re.test(txt));
      return c ? c[1] : v[asig] !== undefined ? v[asig] : v._;
    };
    const found = [];
    for (const m of txt.matchAll(/(?<![\wÁÉÍÓÚÑáéíóúñ])([A-Z][A-Za-z0-9]{1,11}?)s?(?![\wÁÉÍÓÚÑáéíóúñ])/g)) {
      let k = m[1];
      if (!def(k) && EU) k = k.replace(/(?<=[A-Z0-9])[a-z]+$/, "");
      if (def(k) && !found.includes(k)) found.push(k);
    }
    if (!found.length) return "";
    return `<div class="slide-siglas"><b>${EU ? "Siglak" : "Siglas"}</b>${found.map(k => `<span><abbr>${esc(k)}</abbr> ${esc(def(k))}</span>`).join("")}</div>`;
  }
  // (25/11, Ander) Anticuerpos e inhibidores: truco del nombre, diana y en qué enfermedades salen (farmaco-trucos.js)
  const trucoLista = () => [...(window.ESTUDIO_TRUCOS_NOMBRE || []), ...(window.ESTUDIO_TRUCOS_RAIZ || [])];
  const capi = x => x.charAt(0).toUpperCase() + x.slice(1).toLowerCase();
  const trucoName = (n, e) => `<b class="tn-n">${esc(capi(n)).replace(e.hl, x => `<u>${x}</u>`)}</b>`;
  // Nombres de la lista que salen en un texto: [{ key, name, e }], cada nombre una vez y con su truco más concreto
  function trucoMatches(txt) {
    const seen = new Set(), out = [];
    for (const e of trucoLista()) for (const m of txt.matchAll(e.re)) {
      const key = m[0].toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key); out.push({ key, name: m[0], e });
    }
    return out;
  }
  let trucoIdx = null;
  function trucoIndex() {
    if (trucoIdx) return trucoIdx;
    trucoIdx = new Map();
    if (!window.ESTUDIO_TRUCOS_NOMBRE) return trucoIdx;
    for (const t of temas) {
      const deck = window.ESTUDIO.diapos[t.id];
      if (!deck) continue;
      deck.slides.forEach((s, k) => {
        if (!s.n || isExamSlide(s)) return;
        const txt = slidePlain(s);
        for (const { key, name, e } of trucoMatches(txt)) {
          if (!trucoIdx.has(key)) trucoIdx.set(key, { key, name, e, hits: [] });
          const d = trucoIdx.get(key);
          const ti = niceTitle(s.sub?.length ? s.sub[s.sub.length - 1] : s.h).title, ctx = s.sec ? niceTitle(s.sec).title : "";
          const label = ctx && ctx.toLowerCase() !== ti.toLowerCase() ? `${ctx} › ${ti}` : ti;
          if (d.hits.some(h => h.tema === t && h.label === label)) continue;
          const re1 = new RegExp(name, "i"), snip = drugSnip(s, re1);
          // «No van: vismodegib ni anti-EGFR» (patrón del melanoma) también es «no usar»
          const at = snip ? snip.search(re1) : -1, antes = at > 0 ? snip.slice(Math.max(0, at - 50), at) : "", lejos = at > 0 ? snip.slice(Math.max(0, at - 160), at) : "";
          const kind = /\b(?:factor(?:es)?(?! de (?:necrosis|crecimiento|transcripci))|causas?|desencadenante\w*|etiolog\w*|faktore\w*|kausa\w*)\b[^.;]*$/i.test(lejos) ? "causa" : /\b(?:no (?:van|valen|sirven|funcionan|se usan|se utilizan|está indicad\w*)|ez (?:dira|da) (?:erabiltzen|baliagarri\w*))\b[^.;]*$/i.test(antes) ? "no" : snip ? drugKind(snip, label, re1) : "uso";
          d.hits.push({ tema: t, n: s.n, sec: s.sec || "", k, label, kind });
        }
      });
    }
    return trucoIdx;
  }
  // «Melanoma › Tratamiento» → «Melanoma»; si no, lo último
  // La enfermedad: lo más concreto del título que no sea un apartado genérico ni un tratamiento («Psoriasis › UVA o UVB-BE» → Psoriasis)
  const NO_ENF = /^(tratamiento|tratamendua|tto|terapia|terap[eé]utica)|\bUV|fototerap|biol[oó]gic|sist[eé]mic|t[oó]pic|intralesional|f[aá]rmac|cirug|l[aá]ser|crioterap|farmako|kirurgi/i;
  const hitName = h => { const p = h.label.split(" › ").map(x => x.split("→").pop().trim()); return [...p].reverse().find(x => !genericTitle(x) && !NO_ENF.test(x)) || p[0]; };
  const temaTag = t => /^\d/.test(t.etiqueta) ? `T${t.etiqueta}` : t.etiqueta;
  function hitChips(hits) {
    const seen = new Set();
    return hits.filter(h => { const k = h.tema.id + "|" + fold(hitName(h)); if (seen.has(k)) return false; seen.add(k); return true; })
      .map(h => `<button type="button" class="tn-link${h.kind === "no" ? " no" : h.kind === "causa" ? " causa" : ""}" data-xref="${h.tema.id}:${h.k}" title="${esc(h.label)}${h.kind === "no" ? (EU ? " · ez erabili" : " · no se usa") : h.kind === "causa" ? (EU ? " · eragin dezake" : " · lo puede provocar") : ""}"><b>${esc(temaTag(h.tema))}</b>${h.kind === "no" ? "⛔ " : h.kind === "causa" ? "⚠️ " : ""}${esc(hitName(h))}</button>`).join("");
  }
  function trucosNombreBox(tema, s) {
    if (!window.ESTUDIO_TRUCOS_NOMBRE || !s) return "";
    const parts = [s.h, ...(s.sub || []), ...(s.blocks || []).flatMap(b => b.t === "table" ? b.rows.flat() : [b.x || ""])];
    if (s.patron) parts.push(s.patron.h, s.patron.lema || "", ...(s.patron.filas || []).flatMap(r => [r.k, r.v, r.a, r.b, r.c, r.d]));
    const txt = parts.filter(x => typeof x === "string").join(" ").replace(/\*\*|\[\[\w:|\]\]/g, "");
    const idx = trucoIndex();
    // La enfermedad de esta diapositiva no se repite en «Sale en»
    const ti = niceTitle(s.sub?.length ? s.sub[s.sub.length - 1] : s.h).title, ctx = s.sec ? niceTitle(s.sec).title : "";
    const aqui = fold(hitName({ label: ctx && ctx.toLowerCase() !== ti.toLowerCase() ? `${ctx} › ${ti}` : ti }));
    // Los del mismo truco (nivolumab y pembrolizumab) en una sola línea
    const byE = new Map();
    for (const m of trucoMatches(txt)) { if (!byE.has(m.e)) byE.set(m.e, []); byE.get(m.e).push(m); }
    const rows = [...byE].map(([e, ms]) => {
      const all = ms.flatMap(m => idx.get(m.key)?.hits || []);
      const others = all.filter(h => !(h.tema === tema && (h.n === s.n || (s.sec && h.sec === s.sec) || fold(hitName(h)) === aqui)));
      const noAqui = all.some(h => h.tema === tema && h.n === s.n && h.kind === "no");
      return `<div class="tn-row${noAqui ? " no" : ""}"><p>${noAqui ? `<span class="tn-no">⛔ ${EU ? "Hemen ez" : "Aquí no"}</span> ` : ""}${ms.map(m => trucoName(m.name, e)).join(", ")} <i>→</i> ${EU ? e.eu : e.es}</p>${others.length ? `<p class="tn-uses"><span>${EU ? "Beste non" : "También en"}</span>${hitChips(others)}</p>` : ""}</div>`;
    });
    return rows.length ? `<div class="slide-trucos-nombre"><b class="tn-k">🧠 ${EU ? "Izena gogoratzeko · itua · non erabiltzen den" : "Para recordar el nombre · diana · dónde se usa"}</b>${rows.join("")}</div>` : "";
  }
  const reglasHtml = () => (window.ESTUDIO_REGLAS_NOMBRE || []).map((r, i) => `<article class="rg-card enter" style="--i:${i}"><span class="rg-n">${i + 1}</span><h3>${esc(r.t)}</h3><p>${EU ? r.eu : r.es}</p><p class="rg-ej">${(r.ej || []).map(x => `<span>${x}</span>`).join("")}</p></article>`).join("");
  // Ventana del fármaco tocado en el texto (delegado: vale en diapositivas, vistas rápidas y donde salga)
  function dnPop(btn) {
    document.querySelector(".dn-pop")?.remove();
    const d = trucoIndex().get(btn.dataset.dn) || (() => { const m = trucoMatches(btn.dataset.dn)[0]; return m && { key: m.key, name: m.name, e: m.e, hits: [] }; })();
    if (!d) return;
    const pop = document.createElement("div");
    pop.className = "dn-pop";
    pop.innerHTML = `<button type="button" class="dn-x" aria-label="Cerrar">×</button>
      <p class="dn-h">${trucoName(d.name, d.e)} <span class="dn-d">${esc(d.e.d)}</span></p>
      ${window.ESTUDIO_NOMBRES?.[d.key] ? `<p class="dn-t nm-g">💡 ${window.ESTUDIO_NOMBRES[d.key].g}</p>` : ""}
      <p class="dn-t">🧠 ${EU ? d.e.eu : d.e.es}</p>
      ${d.hits.length ? `<p class="dn-k">${EU ? "Non ateratzen den" : "Sale en"}</p><p class="tn-uses">${hitChips(d.hits)}</p>` : ""}
      <button type="button" class="dn-reglas">📏 ${EU ? "Izenak irakurtzeko arauak" : "Las reglas para leer cualquier nombre"} →</button>`;
    (document.fullscreenElement || document.body).append(pop);   // en pantalla completa, dentro de lo que se ve
    const r = btn.getBoundingClientRect(), w = Math.min(380, innerWidth - 24);
    pop.style.width = w + "px";
    pop.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.left)) + "px";
    const below = r.bottom + 8 + pop.offsetHeight < innerHeight;
    pop.style.top = (below ? r.bottom + 8 : Math.max(8, r.top - 8 - pop.offsetHeight)) + "px";
    pop.querySelector(".dn-x").onclick = () => pop.remove();
    pop.querySelectorAll("[data-xref]").forEach(b => b.onclick = () => { pop.remove(); const [tid, k] = b.dataset.xref.split(":"); peekSlide(tid, Number(k)); });
    pop.querySelector(".dn-reglas").onclick = () => { pop.remove(); state.fin = false; SlideClock.leave?.(); setPresent(false); if (document.fullscreenElement) document.exitFullscreen?.(); setView({ view: "dianas", dianaQ: "" }); };
  }
  document.addEventListener("click", e => {
    const b = e.target.closest?.(".dn");
    if (b) { e.preventDefault(); e.stopPropagation(); return dnPop(b); }
    if (!e.target.closest?.(".dn-pop")) document.querySelector(".dn-pop")?.remove();
  }, true);
  document.addEventListener("keydown", e => { if (e.key === "Escape") document.querySelector(".dn-pop")?.remove(); });
  addEventListener("scroll", () => document.querySelector(".dn-pop")?.remove(), { passive: true, capture: true });
  // ---------- (25/11, Ander) «Construye el nombre»: te dan la enfermedad y la diana y montas el nombre con sílabas ----------
  // Datos en farmaco-trucos.js (ESTUDIO_NOMBRES). Solo los que salen en los apuntes de esta asignatura (y del tema, si se abre desde un tema).
  function farmNombres(tema) {
    const N = window.ESTUDIO_NOMBRES || {}, idx = trucoIndex();
    return Object.keys(N).filter(k => idx.has(k) && (!tema || idx.get(k).hits.some(h => h.tema === tema && h.kind !== "no")));
  }
  const nmProg = () => (progress.nombres ||= {});
  function startNombres(tema) {
    let keys = farmNombres(tema);
    if (!keys.length) return toast(EU ? "Gai honetan ez dago farmakorik" : "Este tema no tiene fármacos para aprender");
    // Primero los que nunca has hecho o fallaste; con toda la asignatura, 12 por ronda
    const P = nmProg(), peso = k => { const x = P[k]; return !x ? 0 : x.ko > x.ok ? 1 : 2 + x.ok; };
    keys = shuffle(keys).sort((a, b) => peso(a) - peso(b));
    if (!tema) keys = keys.slice(0, 12);
    state.nm = { tema: tema?.id || null, q: keys, i: 0, built: [], res: null, ok: 0, fallos: [], tiles: null };
    state.fin = false;
    setView({ view: "nombres" });
  }
  function nmTiles(key) {
    const N = window.ESTUDIO_NOMBRES, it = N[key], idx = trucoIndex(), mine = idx.get(key)?.e;
    // Trampas: sílabas de otros fármacos (nunca de los de la misma diana, para que no haya dos respuestas buenas)
    const pool = Object.entries(N).filter(([k]) => k !== key && idx.get(k)?.e !== mine).flatMap(([, v]) => v.s).filter(x => !it.s.includes(x));
    const n = it.s.length <= 2 ? 3 : 4;
    return shuffle([...it.s.map((t, i) => ({ t, i })), ...shuffle([...new Set(pool)]).slice(0, n).map(t => ({ t, i: -1 }))]);
  }
  function renderNombres() {
    const S = state.nm, N = window.ESTUDIO_NOMBRES;
    if (!S) return setView({ view: "home" });
    const tema = S.tema && temaById(S.tema);
    const salir = () => { state.nm = null; if (tema) { state.temaId = tema.id; setView({ view: "home", temaId: tema.id }); } else setView({ view: "dianas" }); };
    if (S.i >= S.q.length) {
      const fallos = [...new Set(S.fallos)];
      app.innerHTML = `
        <div class="q-top"><button class="q-close" type="button" data-close aria-label="Cerrar">×</button><div class="bar"><i style="--w:100%"></i></div><span class="mode">🧩</span></div>
        <article class="nm-card nm-end enter">
          <img class="sl-fin-owl" src="${buhoSrc("celebrando")}" alt="" draggable="false">
          <span class="kicker">🧩 ${EU ? "Izena eraiki" : "Construye el nombre"}${tema ? ` · ${esc(tema.etiqueta)}` : ""}</span>
          <h2>${S.ok} / ${new Set(S.q).size} ${EU ? "lehen aldian" : "a la primera"}</h2>
          ${fallos.length ? `<p class="nm-sub">${EU ? "Errepasatzeko" : "Para repasar"}:</p><div class="nm-rep">${fallos.map(k => `<div class="nm-rep-it">${trucoName(k, trucoIndex().get(k).e)}<span>${N[k].g}</span></div>`).join("")}</div>` : `<p class="nm-sub">${EU ? "Denak lehen aldian!" : "¡Todos a la primera!"}</p>`}
          <div class="sl-fin-row">${fallos.length ? `<button class="btn" type="button" data-again>${EU ? "Huts egindakoak berriz" : "Repetir los fallados"}</button>` : ""}<button class="btn primary" type="button" data-out>${EU ? "Amaitu" : "Terminar"} →</button></div>
        </article>`;
      if (!fallos.length) confetti();
      app.querySelector("[data-close]").onclick = salir;
      app.querySelector("[data-out]").onclick = salir;
      app.querySelector("[data-again]")?.addEventListener("click", () => { state.nm = { ...S, q: shuffle(fallos), i: 0, built: [], res: null, ok: 0, fallos: [], tiles: null }; render(); });
      keyHandler = e => { if (e.key === "Enter" || e.key === "ArrowRight") salir(); if (e.key === "Escape") salir(); };
      return;
    }
    const key = S.q[S.i], it = N[key], e = trucoIndex().get(key).e;
    S.tiles ||= nmTiles(key);
    const done = S.res != null;
    const slots = it.s.map((_, j) => { const b = S.built[j]; return `<span class="nm-slot${b ? " on" : ""}${done ? (S.res ? " ok" : " ko") : ""}">${b ? esc(b.t) : ""}</span>`; }).join("");
    app.innerHTML = `
      <div class="q-top">
        <button class="q-close" type="button" data-close aria-label="Cerrar">×</button>
        <div class="bar"><i style="--w:${Math.round(S.i / S.q.length * 100)}%"></i></div>
        <span class="mode">${S.i + 1}/${S.q.length}</span>
      </div>
      <article class="nm-card enter">
        <span class="kicker">🧩 ${EU ? "Izena eraiki" : "Construye el nombre"}${tema ? ` · ${esc(tema.etiqueta)}` : ""}</span>
        <h2 class="nm-pista">${esc(it.p)}</h2>
        <div class="nm-slots" aria-label="${EU ? "Zure erantzuna" : "Tu respuesta"}">${slots}</div>
        ${done ? "" : `<div class="nm-tiles">${S.tiles.map((t, j) => `<button type="button" class="nm-tile" data-tile="${j}" ${S.built.includes(t) ? "disabled" : ""}><small>${j + 1}</small>${esc(t.t)}</button>`).join("")}</div>
        <div class="nm-acts"><button class="btn ghost" type="button" data-undo ${S.built.length ? "" : "disabled"}>⌫ ${EU ? "Ezabatu" : "Borrar"}</button><button class="btn ghost" type="button" data-give>${EU ? "Ez zait ateratzen" : "No me sale"}</button></div>`}
        ${done ? `<div class="feedback ${S.res ? "ok" : "ko"}"><span class="fb-badge">${S.res ? "✓" : "✗"}</span><span class="fb-msg"><b>${S.res ? (EU ? "Hori da!" : "¡Eso es!") : (EU ? "Hau zen:" : "Era:")} ${trucoName(key, e)} <span class="dn-d">${esc(e.d)}</span></b><span class="nm-g">🧠 ${it.g}</span></span>
          <span class="fb-actions"><button class="btn primary" type="button" data-next>${EU ? "Jarraitu" : "Continuar"} →</button></span></div>` : ""}
      </article>`;
    const fin = ok => {
      S.res = ok;
      const P = nmProg(), x = P[key] || { ok: 0, ko: 0 };
      x[ok ? "ok" : "ko"]++; x.t = Date.now(); P[key] = x; save();
      if (ok && !S.fallos.includes(key)) S.ok++;
      if (!ok) { S.fallos.push(key); if (S.q.filter(k => k === key).length < 2) S.q.splice(Math.min(S.q.length, S.i + 3), 0, key); }   // vuelve a salir 3 más adelante
      render();
    };
    const tap = j => {
      const t = S.tiles[j];
      if (!t || S.built.includes(t) || done) return;
      S.built.push(t);
      if (S.built.length === it.s.length) return fin(S.built.map(b => b.t).join("") === it.s.join(""));
      render();
    };
    const next = () => { S.i++; S.built = []; S.res = null; S.tiles = null; render(); };
    app.querySelector("[data-close]").onclick = salir;
    app.querySelectorAll("[data-tile]").forEach(b => b.onclick = () => tap(Number(b.dataset.tile)));
    app.querySelector("[data-undo]")?.addEventListener("click", () => { S.built.pop(); render(); });
    app.querySelector("[data-give]")?.addEventListener("click", () => fin(false));
    app.querySelector("[data-next]")?.addEventListener("click", next);
    app.querySelector("[data-next]")?.focus({ preventScroll: true });
    keyHandler = ev => {
      if (ev.key === "Escape") return salir();
      if (done) { if (ev.key === "Enter" || ev.key === "ArrowRight") { ev.preventDefault(); next(); } return; }
      if (ev.key === "Backspace") { S.built.pop(); return render(); }
      const n = Number(ev.key);
      if (n >= 1 && n <= S.tiles.length) tap(n - 1);
    };
  }
  // Vista con todos: agrupados por diana, con el truco y las enfermedades de toda la asignatura
  // (26/11, Ander) Con los colores de Tratamientos: cabecera degradada, reglas de colores y dianas por familias
  const DN_CAT = [
    { es: "Interleucinas e IgE", eu: "Interleukinak eta IgE", c: "#2fa37a", re: /^IL|IgE/ },
    { es: "TNF", eu: "TNF", c: "#e8a317", re: /TNF/ },
    { es: "Frenos del sistema inmune (inmunoterapia)", eu: "Immunitate‑sistemaren balaztak (immunoterapia)", c: "#d6455d", re: /^(PD|CTLA‑4$)/ },
    { es: "Linfocitos y sus marcadores", eu: "Linfozitoak eta haien markatzaileak", c: "#2563c9", re: /^(CD|CCR|BLyS|CTLA‑4‑Ig|integrina)/ },
    { es: "Pastillas que frenan una pieza", eu: "Pieza bat geldiarazten duten pilulak", c: "#e07a10", re: /BRAF|MEK|JAK|hedgehog|PI3K|BTK|calcineurina|mTOR|cinasa/ },
    { es: "Otras dianas", eu: "Beste itu batzuk", c: "#7a5fd3", re: /./ },
  ];
  const DN_RC = ["#7a5fd3", "#2563c9", "#0f8a7e", "#e07a10", "#d6455d", "#2fa37a", "#b5578f"];
  function renderDianas() {
    const idx = trucoIndex(), q = fold(state.dianaQ || "");
    const groups = new Map();
    for (const d of idx.values()) { if (!groups.has(d.e)) groups.set(d.e, []); groups.get(d.e).push(d); }
    let list = [...groups].map(([e, ds]) => ({ e, ds: ds.sort((a, b) => a.name.localeCompare(b.name, "es")) }));
    const nDianas = list.length;
    if (q) list = list.filter(g => fold((EU ? g.e.eu : g.e.es).replace(/<[^>]+>/g, "")).includes(q) || g.ds.some(d => fold(d.name).includes(q) || d.hits.some(h => fold(h.label).includes(q))));
    list.sort((a, b) => b.ds.reduce((n, d) => n + d.hits.length, 0) - a.ds.reduce((n, d) => n + d.hits.length, 0));
    const cats = DN_CAT.map(c => ({ ...c, gs: [] }));
    for (const g of list) cats.find(c => c.re.test(g.e.d)).gs.push(g);
    const card = g => `<article class="tx-dc dn-card enter"><header class="tx-ch"><b class="dn-d">${esc(g.e.d)}</b><span class="tx-n">${g.ds.length} ${EU ? "farmako" : g.ds.length === 1 ? "fármaco" : "fármacos"}</span></header>
      <p class="dn-hint">🧠 ${EU ? g.e.eu : g.e.es}</p>${g.ds.map(d => `<div class="tn-drug">${trucoName(d.name, g.e)}<span class="tn-uses">${hitChips(d.hits)}</span></div>`).join("")}</article>`;
    app.innerHTML = `
      <button class="back" type="button" data-back>← ${EU ? "Gai guztiak" : "Todos los temas"}</button>
      <section class="rs-hero dn-hero enter">
        <span class="rs-kick">🧬 ${EU ? "Biologikoak eta itua" : "Biológicos y dianas"} · ${esc(SUBJECT)}</span>
        <h1>${EU ? "Antigorputz bakoitza: zeren aurka, trukoa eta non" : "Cada anticuerpo: a qué ataca, cómo acordarte y dónde se usa"}</h1>
        <div class="rs-stats"><span><b>${idx.size}</b> ${EU ? "farmako" : "fármacos"}</span><span><b>${nDianas}</b> ${EU ? "itu" : "dianas"}</span><span><b>7</b> ${EU ? "arau izenak irakurtzeko" : "reglas para leer el nombre"}</span></div>
        <div class="rs-bar" aria-hidden="true">${cats.filter(c => c.gs.length).map(c => `<i style="--fc:${c.c};flex:${c.gs.length}"></i>`).join("")}</div>
        <p>${EU ? "Izenaren zati azpimarratua da pista. Sakatu gai bat diapositiba ikusteko." : "La parte subrayada del nombre es la pista. Toca un tema para ver la diapositiva."}</p>
      </section>
      ${q || !farmNombres().length ? "" : `<button class="nm-start enter" type="button" data-nm-all><span class="nm-start-i">🧩</span><span><b>${EU ? "Izena eraiki" : "Construye el nombre"}</b><small>${EU ? "Gaixotasuna eta itua ikusita, izena silabaka muntatu" : `Te doy la enfermedad y la diana; tú montas el nombre con sílabas · ${farmNombres().length} fármacos`}</small></span><i>→</i></button>`}
      ${q ? "" : `<section class="tx-fam dn-rules" style="--fc:#6a45c9"><h2 class="tx-band"><span>📏</span>${EU ? "Izena zatika irakurri: 7 arau" : "Lee el nombre por trozos: 7 reglas"}</h2><div class="rg-grid">${reglasHtml()}</div></section>`}
      <input class="drug-q tx-q" type="search" placeholder="${EU ? "Bilatu farmakoa, itua edo gaixotasuna…" : "Busca fármaco, diana o enfermedad… (p. ej. PD-1, melanoma)"}" value="${esc(state.dianaQ || "")}" data-diana-q>
      ${cats.filter(c => c.gs.length).map(c => `<section class="tx-fam" style="--fc:${c.c}"><h2 class="tx-band"><i></i>${EU ? c.eu : c.es} <small>${c.gs.reduce((n, g) => n + g.ds.length, 0)}</small></h2><div class="tx-grid">${c.gs.map(card).join("")}</div></section>`).join("") || `<p class="muted">${EU ? "Ezer ez" : "Nada con"} «${esc(state.dianaQ)}».</p>`}`;
    app.querySelectorAll(".dn-rules .rg-card").forEach((c, k) => c.style.setProperty("--rc", DN_RC[k % DN_RC.length]));
    app.querySelector("[data-back]").onclick = () => setView({ view: "home", dianaQ: "" });
    app.querySelector("[data-nm-all]")?.addEventListener("click", () => startNombres(null));
    app.querySelectorAll("[data-xref]").forEach(b => b.onclick = () => { const [tid, k] = b.dataset.xref.split(":"); peekSlide(tid, Number(k)); });
    const inp = app.querySelector("[data-diana-q]");
    inp.oninput = () => { state.dianaQ = inp.value; const pos = inp.selectionStart; renderDianas(); const n = app.querySelector("[data-diana-q]"); n.focus(); n.setSelectionRange(pos, pos); };
  }
  function drugBox(tema, s) {
    if (!NEW_HOME || !s.n || isExamSlide(s)) return "";
    const txt = slidePlain(s), rows = [], before = drugsBefore(tema, s);
    const myTi = niceTitle(s.sub?.length ? s.sub[s.sub.length - 1] : s.h).title, myCtx = s.sec ? niceTitle(s.sec).title : "";
    const myLabel = myCtx && myCtx.toLowerCase() !== myTi.toLowerCase() ? `${myCtx} › ${myTi}` : myTi;
    for (const [name, re] of drugList()) {
      if (!re.test(txt)) continue;
      const others = (drugHits().get(name) || []).filter(h => !(h.tema === tema && (h.n === s.n || h.label === myLabel)));
      if (!others.length) continue;
      const reG = new RegExp(`[\\wáéíóúñ-]*(?:${re.source})[\\wáéíóúñ-]*`, "gi");
      const line = h => `<li><button type="button" class="xref-t" data-xref="${h.tema.id}:${h.k}" title="Ver la diapositiva"><b>T${esc(h.tema.etiqueta)}</b> ${esc(h.label)}</button>${h.snip ? `<span class="drug-snip">${esc(h.snip).replace(reG, m => `<mark>${m}</mark>`)}</span>` : ""}</li>`;
      const no = others.filter(h => h.kind === "no"), causa = others.filter(h => h.kind === "causa"), usos = others.filter(h => h.kind === "uso");
      const first = usos.slice(0, 5).map(line).join(""), rest = usos.slice(5).map(line).join("");
      const visto = before.has(name);
      const body = `${no.length ? `<p class="drug-sub no">⛔ No usar en:</p><ul class="drug-uses warn">${no.map(line).join("")}</ul>` : ""}${causa.length ? `<p class="drug-sub causa">⚠️ Puede provocar o empeorar:</p><ul class="drug-uses warn">${causa.map(line).join("")}</ul>` : ""}${usos.length ? `<p class="drug-sub">✅ También se usa en:</p><ul class="drug-uses">${first}</ul>${rest ? `<details class="drug-more"><summary>Ver ${usos.length - 5} más</summary><ul class="drug-uses">${rest}</ul></details>` : ""}` : ""}`;
      rows.push({ visto, pos: txt.search(re), html: visto
        ? `<details class="drug-row visto"><summary class="drug-head">💊 <b>${esc(name)}</b> · ya salió antes en este tema</summary>${body}</details>`
        : `<div class="drug-row"><p class="drug-head">💊 <b>${esc(name)}</b> · nuevo en este tema</p>${body}</div>` });
    }
    // Primero lo nuevo de esta diapo (en el orden en que sale), después lo ya visto, plegado
    rows.sort((a, b) => a.visto - b.visto || a.pos - b.pos);
    return rows.length ? `<aside class="slide-drugs" aria-label="Fármacos en otros temas">${rows.map(r => r.html).join("")}</aside>` : "";
  }
  // Vista rápida de una diapo de otro tema (no cambia el progreso de lectura de ese tema)
  function peekSlide(temaId, k) {
    const t = temaById(temaId), s = window.ESTUDIO.diapos[temaId]?.slides[k];
    if (!t || !s) return;
    const ti = niceTitle(s.sub?.length ? s.sub[s.sub.length - 1] : s.h).title;
    const out = [slideBodyHTML(t, s, { mkTitle: ti })];
    const pop = document.createElement("div");
    pop.className = "peek-pop";
    pop.innerHTML = `<div class="peek-card" role="dialog" aria-modal="true">
        <button class="q-close" type="button" data-peek-close aria-label="Cerrar">×</button>
        <span class="kicker">Tema ${esc(t.etiqueta)} · ${esc(t.titulo)}${s.sec ? ` · ${esc(niceTitle(s.sec).title)}` : ""}</span>
        <h3>${esc(ti)}</h3>
        <div class="slide-text">${out.join("")}</div>
        ${s.imgs?.length ? `<div class="peek-imgs">${s.imgs.map(src => `<img src="${src}" alt="Imagen del apunte" loading="lazy">`).join("")}</div>` : ""}
      </div>`;
    const close = () => { pop.remove(); document.removeEventListener("keydown", onKey, true); };
    const onKey = e => { e.stopPropagation(); if (e.key === "Escape") close(); };
    pop.onclick = e => { if (e.target === pop || e.target.closest("[data-peek-close]")) close(); };
    document.addEventListener("keydown", onKey, true);
    document.body.appendChild(pop);
  }
  // ---------- Modo estudio (30/11/2026, idea de Ander) ----------
  // En el test, tras cada respuesta sale la diapositiva del apunte donde está esa respuesta, con la línea resaltada.
  // Se enciende con el interruptor «📖 Modo estudio» de la barra del test y se queda recordado. Piloto: Derma.
  const ME_ON = (CFG.prefix || "derma") === "derma";
  const meOn = () => { try { return localStorage.getItem(KEY("modo-estudio")) === "1"; } catch { return false; } };
  const meSet = on => { try { localStorage.setItem(KEY("modo-estudio"), on ? "1" : "0"); } catch { /* sin almacenamiento */ } };
  const ME_STOP = new Set("para como entre sobre desde cuando donde porque tiene tienen puede pueden esta este estos estas esto otra otro otras otros tambien solo mucho muy mas menos todo todos toda todas cual cuales siempre nunca hace hacer forma tipo tipos caso casos edad suele sobre segun ante tras bajo cada ella ellos eta edo baina beste dira dute izan egin behar gabe oso bere hori hura hauek horiek gisa ohikoena zein zer nola noiz".split(" "));
  const meRoots = txt => norm(plain(String(txt || "")).replace(/\[\[\w:|\]\]/g, "")).split(" ").filter(w => w.length >= 4 && !ME_STOP.has(w) && !/^\d+$/.test(w)).map(w => w.slice(0, 6));
  const meBlockText = b => b.t === "table" ? (b.rows || []).flat().join(" ") : [b.x, b.q].filter(Boolean).join(" ");
  function meIndex(deck) {
    if (deck._me) return deck._me;
    const slides = deck.slides.map((s, k) => {
      if (s.cover || !s.blocks?.length) return null;
      const head = new Set(meRoots([s.h, ...(s.sub || []), s.sec].join(" ")));
      const all = new Set([...head, ...s.blocks.flatMap(b => meRoots(meBlockText(b)))]);
      return { k, head, all };
    });
    const df = new Map();
    for (const x of slides) if (x) for (const r of x.all) df.set(r, (df.get(r) || 0) + 1);
    const N = slides.filter(Boolean).length;
    return (deck._me = { slides, idf: r => Math.log((N + 1) / ((df.get(r) || 0) + .5)) });
  }
  // Lo que se busca: la respuesta pesa más que el enunciado; el nombre de la enfermedad o del bloque ayuda a elegir el apartado
  function meQuery(item) {
    const f = item.f || {}, fam = item.fam || {};
    const ans = item.type === "field" ? f[item.field] : item.type === "qa" ? item.a : [f.nombre, f.aspecto].join(" ");
    const q = item.type === "field" ? "" : item.type === "qa" ? item.q : "";
    const names = [item.type === "qa" ? "" : f.nombre, fam.nombre].join(" ");
    const ansR = new Set(meRoots(ans));
    return { ans: ansR, q: new Set(meRoots(q)), names: new Set(meRoots(names)), exp: new Set(meRoots(item.exp || "").filter(r => !ansR.has(r))) };
  }
  // La diapositiva de un mazo que mejor casa con una búsqueda, la línea (bloque) y, si es una tabla, la fila
  function meBest(deck, Q) {
    const { slides, idf } = meIndex(deck);
    let best = null;
    for (const x of slides) {
      if (!x) continue;
      let sc = 0, hitsA = 0;
      for (const r of Q.ans) if (x.all.has(r)) { sc += 3 * idf(r); hitsA++; }
      for (const r of Q.q) if (x.all.has(r) && !Q.ans.has(r)) sc += idf(r);
      for (const r of Q.exp) if (x.all.has(r) && !Q.q.has(r)) sc += idf(r);
      for (const r of Q.names) if (!Q.ans.has(r) && !Q.q.has(r)) sc += (x.head.has(r) ? 2 : x.all.has(r) ? 1 : 0) * idf(r);
      sc /= 1 + Math.log(1 + x.all.size / 60);
      if (hitsA && (!best || sc > best.sc)) best = { k: x.k, sc, hitsA };
    }
    if (!best || best.sc < 3 || (Q.ans.size >= 3 && best.hitsA < 2)) return null;
    const s = deck.slides[best.k];
    const lineSc = txt => { const rs = new Set(meRoots(txt)); let n = 0; for (const r of Q.ans) if (rs.has(r)) n += 2 * idf(r); for (const r of Q.exp) if (rs.has(r)) n += idf(r); return n; };
    let aqui = -1, top = 0;
    s.blocks.forEach((b, k) => { const n = lineSc(meBlockText(b)); if (n > top) { top = n; aqui = k; } });
    if (top < 3) aqui = -1;
    // en una tabla, la fila de la respuesta (no la tabla entera)
    let row = -1;
    const b = s.blocks[aqui];
    if (b?.t === "table" && (b.rows.length > 1 || b.rows[0].length > 1)) {
      let rt = 0;
      b.rows.forEach((r, i) => { if (i === 0 && !b.nohead && b.rows.length > 1) return; const n = lineSc(r.join(" ")); if (n > rt) { rt = n; row = i; } });
      if (rt < 3) row = -1;
    }
    return { k: best.k, sc: best.sc, aqui, row };
  }
  function meSlideFor(item) {
    const tema = item.tema, deck = tema && window.ESTUDIO.diapos?.[tema.id];
    const m = deck && meBest(deck, meQuery(item));
    return m ? { tema, ...m } : null;
  }
  // Lo que marcó el alumno cuando falla: la ficha de la opción falsa dice de qué tema y enfermedad viene
  let meFichas = null;
  const meTemaDe = f => {
    if (!meFichas) { meFichas = new Map(); for (const t of temas) for (const fam of t.familias || []) for (const x of fam.fichas || []) meFichas.set(x, t); }
    return meFichas.get(f);
  };
  function meWrongFor(item, wrong, ok) {
    if (!wrong?.text) return null;
    const o = wrong.ficha;
    const ans = new Set(meRoots(item.type === "field" || item.type === "qa" || !o ? wrong.text : [o.nombre, o.aspecto].join(" ")));
    for (const r of meQuery(item).ans) ans.delete(r);   // lo que comparten no sirve para encontrar lo otro
    if (!ans.size) return null;
    const tema = (o && meTemaDe(o)) || item.tema, deck = tema && window.ESTUDIO.diapos?.[tema.id];
    const m = deck && meBest(deck, { ans, q: new Set(), exp: new Set(), names: new Set(meRoots(o?.nombre || "")) });
    if (!m || m.aqui < 0) return null;
    if (ok && ok.tema.id === tema.id && ok.k === m.k && ok.aqui === m.aqui && ok.row === m.row) return null;
    return { tema, ...m };
  }
  // Versión corta: el rótulo del apartado, la línea (o líneas) marcadas y una de contexto; null si no merece la pena
  function meExcerpt(s, idx) {
    const B = s.blocks;
    if (!idx.length || B.length <= 4) return null;
    const isLab = b => b.t === "h3" || (b.x && plain(b.x).length < 60 && (/:\s*$/.test(plain(b.x)) || /^\*\*[^*]+\*\*:?$/.test(b.x.trim())));
    let a = Math.min(...idx), z = Math.min(B.length - 1, Math.max(...idx) + 1);
    const a0 = a;
    for (let k = a0 - 1; k >= Math.max(0, a0 - 3); k--) if (isLab(B[k])) { a = k; break; }
    if (a === a0 && a0 > 0 && B[a0].t === "li") a = a0 - 1;
    if (z > Math.max(...idx) && (isLab(B[z]) || B[z].lbl || B[z].t === "table")) z--;   // ni un «Piel:» suelto ni una tabla entera de contexto   // «Piel:» suelto al final no dice nada
    if (z - a + 1 >= B.length - 1) return null;
    return [a, z];
  }
  const ME_T = () => EU_T
    ? { tag: "Apunteetan", gaia: "Gaia", more: "Diapositiba osoa ikusi", less: "Erantzuna bakarrik", back: "Erantzunera itzuli", aqui: "Hemen dago erantzuna", mal: "Zuk markatutakoa", big: "Handian ireki", prev: "Aurreko diapositiba", next: "Hurrengo diapositiba", yours: "Zuk markatutakoa hemen dago:", ver: "Ikusi" }
    : { tag: "En el apunte", gaia: "Tema", more: "Ver la diapositiva entera", less: "Ver solo la respuesta", back: "Volver a la respuesta", aqui: "Aquí está la respuesta", mal: "Lo que marcaste", big: "Abrir en grande", prev: "Diapositiva anterior", next: "Diapositiva siguiente", yours: "Lo que marcaste sale aquí:", ver: "Ver" };
  const meTitle = s => niceTitle(s.sub?.length ? s.sub[s.sub.length - 1] : s.h).title;
  function meMount(root, item, wrong) {
    if (!ME_ON || !meOn() || state.session?.exam || !root || root.querySelector(".me-card")) return;
    const ok = meSlideFor(item);
    if (!ok) return;
    const bad = meWrongFor(item, wrong, ok), T = ME_T();
    const ico = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
    const html = `<section class="me-card" style="--me-aqui:'${T.aqui}';--me-mal:'${T.mal}'">
        <header class="me-head">
          <span class="me-tag">${ico("M3 5.5C3 4.7 3.7 4 4.5 4H10a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4.5c-.8 0-1.5-.7-1.5-1.5zM21 5.5c0-.8-.7-1.5-1.5-1.5H14a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h5.5c.8 0 1.5-.7 1.5-1.5z")}<span>${T.tag}</span></span>
          <span class="me-where"></span>
          <span class="me-nav"><button type="button" data-me-go="-1" aria-label="${T.prev}">${ico("m15 6-6 6 6 6")}</button><span class="me-n"></span><button type="button" data-me-go="1" aria-label="${T.next}">${ico("m9 6 6 6-6 6")}</button></span>
          <button class="me-big" type="button" data-me-full title="${T.big}" aria-label="${T.big}">${ico("M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7")}</button>
        </header>
        <div class="me-slide"></div>
        <button class="me-other" type="button" data-me-bad hidden></button>
        <footer class="me-foot"><button class="me-more" type="button" data-me-more><span></span>${ico("m6 9 6 6 6-6")}</button></footer>
      </section>`;
    // debajo del «Bien / Casi» y del botón de seguir: en el móvil el resultado no se va de la pantalla
    const fb = root.querySelector(".feedback"), sp = root.querySelector(".speak-row");
    fb ? fb.insertAdjacentHTML("afterend", html) : sp ? sp.insertAdjacentHTML("beforebegin", html) : root.insertAdjacentHTML("beforeend", html);
    const card = root.querySelector(".me-card"), slide = card.querySelector(".me-slide"), more = card.querySelector("[data-me-more]"), other = card.querySelector("[data-me-bad]");
    const st = { tema: ok.tema, k: ok.k, full: false };
    const at = m => m && m.tema.id === st.tema.id && m.k === st.k;
    const paint = (anim = true) => {
      const deck = window.ESTUDIO.diapos[st.tema.id], s = deck.slides[st.k], ti = meTitle(s), sec = s.sec ? niceTitle(s.sec).title : "";
      const marks = {};
      if (at(bad)) marks[bad.aqui] = bad;
      if (at(ok) && ok.aqui >= 0) marks[ok.aqui] = ok;
      const idx = Object.keys(marks).map(Number), cut = meExcerpt(s, idx), range = cut && !st.full ? cut : null;
      let blocks = s.blocks.map((b, i) => marks[i] ? { ...b, _me: marks[i] === ok ? "ok" : "bad", ...(marks[i].row >= 0 ? { _meRow: marks[i].row } : {}) } : b);
      if (range) blocks = blocks.slice(range[0], range[1] + 1);
      const body = slideBodyHTML(st.tema, { ...s, blocks }, { mkTitle: ti });
      // en la versión corta, las fotos solo si la línea habla de ellas
      const fotos = !range || blocks.some(b => /\bfoto|irudi|imagen|①|②|③|④/i.test(meBlockText(b))) ? (s.imgs || []).slice(0, range ? 2 : 4) : [];
      const imgs = fotos.map(src => `<figure class="slide-fig">${s.tags?.[src] ? `<b class="slide-tag">${s.tags[src].charCodeAt(0) - 0x245f}</b>` : ""}<img src="${src}" alt="${esc(s.caps?.[src] || "Imagen del apunte")}" data-zoom loading="lazy">${s.caps?.[src] ? `<figcaption>${esc(s.caps[src])}</figcaption>` : ""}</figure>`).join("");
      slide.innerHTML = `<h3>${esc(ti)}</h3><div class="me-grid${imgs ? " has-img" : ""}"><div class="slide-text me-body">${range && range[0] > 0 ? `<p class="me-dots">…</p>` : ""}${body}${range && range[1] < s.blocks.length - 1 ? `<p class="me-dots">…</p>` : ""}</div>${imgs ? `<div class="me-imgs">${imgs}</div>` : ""}</div>`;
      card.classList.toggle("me-anim", anim);
      // tabla: solo la fila de la respuesta
      slide.querySelectorAll(".me-tbl").forEach(w => { const tr = w.querySelectorAll("tr")[Number(w.dataset.meRow)]; if (tr) tr.className = `me-row${w.classList.contains("me-bad") ? " me-bad" : ""}`; });
      const okEl = slide.querySelector(".me-aqui:not(.me-bad), tr.me-row:not(.me-bad) > :first-child"), badEl = slide.querySelector(".me-aqui.me-bad, tr.me-row.me-bad > :first-child");
      okEl?.classList.add("me-first"); badEl?.classList.add("me-first-bad");
      slide.querySelectorAll("[data-zoom]").forEach(img => img.onclick = () => { lightbox.querySelector("img").src = img.src; lightbox.hidden = false; });
      card.querySelector(".me-where").innerHTML = `${T.gaia} ${esc(st.tema.etiqueta)}${sec && sec !== ti ? ` <i>›</i> <span class="me-sec">${esc(sec)}</span>` : ""}`;
      card.querySelector(".me-n").textContent = `${st.k + 1}/${deck.slides.length}`;
      card.querySelector('[data-me-go="-1"]').disabled = st.k === 0;
      card.querySelector('[data-me-go="1"]').disabled = st.k === deck.slides.length - 1;
      // botón de abajo: entera ↔ solo la respuesta, o volver a la diapositiva de la respuesta
      const away = !at(ok);
      more.hidden = !away && !cut;
      more.querySelector("span").textContent = away ? T.back : st.full ? T.less : T.more;
      more.classList.toggle("up", away || st.full);
      card.querySelector(".me-foot").hidden = more.hidden;
      // lo que marcaste, si está en otra diapositiva
      other.hidden = !bad || at(bad);
      if (bad && !at(bad)) other.innerHTML = `<b>✗</b><span>${T.yours} <em>${T.gaia} ${esc(bad.tema.etiqueta)} · ${esc(meTitle(window.ESTUDIO.diapos[bad.tema.id].slides[bad.k]))}</em></span><u>${T.ver} →</u>`;
    };
    more.onclick = () => { if (!at(ok)) Object.assign(st, { tema: ok.tema, k: ok.k, full: false }); else st.full = !st.full; paint(!st.full); };
    other.onclick = () => { Object.assign(st, { tema: bad.tema, k: bad.k, full: false }); paint(); };
    card.querySelectorAll("[data-me-go]").forEach(b => b.onclick = () => { st.k += Number(b.dataset.meGo); st.full = false; paint(false); });
    card.querySelector("[data-me-full]").onclick = () => peekSlide(st.tema.id, st.k);
    paint();
  }
  let meItem = null;
  if (ME_ON) document.addEventListener("click", e => {
    const b = e.target.closest("[data-me-tog]");
    if (!b) return;
    const on = !meOn();
    meSet(on);
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on);
    const after = document.getElementById("after");
    if (!on) after?.querySelector(".me-card")?.remove();
    else if (after?.querySelector(".feedback") && meItem) meMount(after, meItem.item, meItem.wrong);
    toast(on ? (EU_T ? "📖 Ikasteko modua: erantzun bakoitzaren ondoren, apunteetako diapositiba." : "📖 Modo estudio: tras cada respuesta verás la diapositiva del apunte.") : (EU_T ? "Ikasteko modua itzalita." : "Modo estudio apagado."));
  });

  const readOf = tema => progress.read?.[tema.id] || { last: 0, max: 0 };

  // Árbol del tema (apartado › subapartado › enfermedad › rótulo) para el mapa desplegable y la tira «dónde estoy»
  function deckTree(deck) {
    if (deck._tree) return deck._tree;
    const root = { t: "", k: 0, kids: [], parent: null }, of = new Array(deck.slides.length).fill(null);
    const ol = new Map((deck.outline || []).map(o => [o.n, o.h]));
    const clean = x => niceTitle(String(x || "").replace(/\*\*/g, "")).title.replace(/[:.\s]+$/, "").trim();
    let lastNode = null;
    deck.slides.forEach((s, k) => {
      if (s.cover || s.patron || !s.n) { of[k] = lastNode; return; }
      const bits = s.n.split("."), labels = [];
      for (let L = 1; L < bits.length; L++) { const h = ol.get(bits.slice(0, L).join(".")) || (L === 1 ? s.sec : ""); if (h) labels.push(h); }
      if (bits.length === 1 && s.sec && clean(s.sec).toLowerCase() !== clean(s.h).toLowerCase()) labels.push(s.sec);
      labels.push(s.h, ...(s.sub || []));
      let node = root;
      for (const raw of labels) {
        const t = clean(raw);
        if (!t || t.toLowerCase() === node.t.toLowerCase()) continue;
        let c = node.kids.find(x => x.t.toLowerCase() === t.toLowerCase());
        if (!c) node.kids.push(c = { t, k, last: k, kids: [], parent: node });
        c.last = k; node = c;
      }
      of[k] = node; lastNode = node;
    });
    return deck._tree = { root, of };
  }
  // Enfermedad que se explica entera en otro tema (ORL: Ludwig solo en el 7): diapo-enlace en lugar de repetirla
  function gotoTarget(s) {
    const t = s.goto && temaById(s.goto.tema), d = t && window.ESTUDIO.diapos[t.id];
    if (!d) return null;
    const want = niceTitle(s.goto.h).title.toLowerCase();
    const same = h => niceTitle(String(h || "")).title.toLowerCase() === want;
    const o = (d.outline || []).find(x => same(x.h));
    const k = o ? o.k : d.slides.findIndex(x => [x.h, ...(x.sub || [])].some(same));
    return { tema: t, k: Math.max(0, k) };
  }
  function gotoHtml(s) {
    const g = gotoTarget(s);
    if (!g) return "";
    const eu = document.documentElement.lang === "eu";
    return `<div class="goto-card">
        <span class="goto-ico" aria-hidden="true">📍</span>
        <div class="goto-txt"><span class="kicker">${eu ? "Ez da errepikatzen" : "No se repite"}</span>
          <b>${eu ? `Osorik ${gaiaEU(esc(g.tema.etiqueta), "n")}` : `Entera en el Tema ${esc(g.tema.etiqueta)}`}</b>
          <span>${esc(g.tema.titulo)}</span>
          <p>${eu ? "Gai guztietan esaten dena hantxe bildu da, behin bakarrik." : "Todo lo que dicen los temas está juntado allí, una sola vez."}</p></div>
        <button class="btn primary" type="button" data-goto>${eu ? "Ireki" : "Abrir"} →</button>
      </div>`;
  }
  const topColor = (root, n) => { while (n?.parent && n.parent !== root) n = n.parent; const gi = root.kids.indexOf(n); return BRANCH_COLORS[(gi < 0 ? 0 : gi) % BRANCH_COLORS.length]; };
  function treeMapHtml(deck, tema, i) {
    const { root, of } = deckTree(deck), here = of[i], path = new Set(), maxRead = readOf(tema).max;
    for (let n = here; n && n.parent; n = n.parent) path.add(n);
    const cls = n => [n === here ? "here" : "", path.has(n) ? "path" : "", n.k <= maxRead ? "seen" : ""].join(" ");
    const tag = n => n === here ? `<em class="tm-here">Estás aquí</em>` : "";
    const node = n => n.kids.length
      ? `<li class="${cls(n)}"><details ${path.has(n) || state.mapAll ? "open" : ""}><summary><span class="tm-t">${esc(n.t)}</span>${tag(n)}<span class="tm-n">${n.kids.length}</span><button type="button" class="tm-go" data-jump="${n.k}" title="Ir a la diapositiva" aria-label="Ir a ${esc(n.t)}">→</button></summary><ul>${n.kids.map(node).join("")}</ul></details></li>`
      : `<li class="${cls(n)}"><button type="button" class="tm-leaf" data-jump="${n.k}"><span class="tm-t">${esc(n.t)}</span>${tag(n)}</button></li>`;
    return `<div class="tm-backdrop" data-index aria-hidden="true"></div>
      <nav class="tree-map" aria-label="Mapa del tema">
        <header class="tm-head">
          <div><span class="kicker">Mapa del tema · Tema ${esc(tema.etiqueta)}</span><h3>${esc(tema.titulo)}</h3><p>Toca una rama para abrirla y → para ir a esa diapositiva. Lo que ya has leído lleva ✓.</p></div>
          <div class="tm-actions"><button type="button" class="btn ghost" data-map-all>${state.mapAll ? "Plegar ramas" : "Abrir todo"}</button><button type="button" class="tm-x" data-index aria-label="Cerrar mapa">×</button></div>
        </header>
        <div class="tm-grid">${root.kids.map((g, gi) => `<ul class="tm-branch" style="--c:${BRANCH_COLORS[gi % BRANCH_COLORS.length]}"><span class="tm-num">${gi + 1}</span>${node(g)}</ul>`).join("")}</div>
      </nav>`;
  }
  // Tira encima de la diapo: el grupo en el que estás y sus hermanas («Lesio erreaktiboak: Fibroma · Granuloma piogenikoa»)
  function whereStrip(deck, tema, i, opts = {}) {
    const { of } = deckTree(deck), maxRead = readOf(tema).max;
    let cur = of[i], grp = cur?.parent;
    while (grp && grp.parent && grp.kids.length < 2) { cur = grp; grp = grp.parent; }
    if (!grp || grp.kids.length < 2 || grp.kids.length > 24) return "";
    const L = [];
    if (grp.parent) for (let n = grp; n.parent && (n.parent.parent || n === grp); n = n.parent) L.unshift(n.t);
    // lo que ya dice la tira no se repite debajo (subtítulo, rótulo pequeño); el título grande no se repite en la tira
    const lab = L.slice(-3).filter(x => !opts.head || norm(x) !== norm(opts.head));
    whereSaid = new Set([...L, cur.t].map(norm));
    return `<nav class="slide-where" aria-label="Dónde estoy" style="--c:${topColor(deckTree(deck).root, cur)}">${lab.length ? `<span class="sw-g">${lab.map(esc).join(" › ")}</span>` : ""}<div class="sw-row">${(() => {
      // muchos hermanos (15 apartados del tema): solo los de alrededor, para que la tira no ocupe media diapo
      const K = grp.kids, at = K.indexOf(cur), W = 3;
      const from = K.length > 16 ? Math.max(0, Math.min(at - W, K.length - 2 * W - 1)) : 0, to = K.length > 16 ? Math.min(K.length, from + 2 * W + 1) : K.length;  // (20/11) en una fila que se desliza caben más
      const more = n => `<span class="sw-more">+${n}</span>`;
      return (from ? more(from) : "") + K.slice(from, to).map(c => `<button type="button" data-jump="${c.k}" class="${c === cur ? "on" : ""} ${c.k <= maxRead ? "seen" : ""}">${esc(c.t)}${c === cur && opts.part ? ` <small>${opts.part[0]}/${opts.part[1]}</small>` : ""}</button>`).join("") + (to < K.length ? more(K.length - to) : "");
    })()}</div>${opts.tail || ""}</nav>`;
  }
  let whereSaid = new Set();

  const BRANCH_COLORS = ["#ef7b88", "#8f7ae0", "#2fae80", "#45a9d1", "#e0a43a", "#d16aa8"];
  function mindmapHtml(deck, tema) {
    const groups = [];
    const entries = deck.outline?.length ? deck.outline : deck.slides.filter(x => x.n).map((x, k) => ({ ...x, k: deck.slides.indexOf(x) }));
    for (const x of entries) {
      const key = x.sec || x.n.split(".")[0];
      let g = groups.find(y => y.key === key);
      if (!g) groups.push(g = { key, top: x.n.split(".")[0], title: x.sec || x.h, k: x.k, items: [] });
      if (!g.items.some(it => it.n === x.n)) g.items.push({ n: x.n, h: x.h, k: x.k, depth: x.n.split(".").length });
    }
    // Temas sin apartados numerados (todo bajo un mismo número): ramas con los subapartados o con los títulos en mayúsculas
    if (groups.length === 1 && groups[0].items.filter(it => it.depth === 2).length >= 2) {
      const g0 = groups[0];
      groups.splice(0, 1, ...g0.items.filter(it => it.depth === 2).map(it => ({ key: it.n, top: it.n, title: it.h, k: it.k,
        items: g0.items.filter(o => o.n.startsWith(it.n + ".")).map(o => ({ ...o, depth: o.depth - 1 })) })));
    } else if (groups.length < 2) {
      const up = [];
      deck.slides.forEach((x, k) => {
        if (x.cover) return;
        for (const b of x.blocks || []) {
          const t = (b.x || "").replace(/\*\*/g, "").trim();
          if ((b.t === "p" || b.t === "li") && t.length >= 4 && t.length < 45 && t === t.toUpperCase() && /\p{Lu}{3}/u.test(t) && !up.some(u => u.title === t))
            up.push({ key: t, top: String(up.length + 1), title: t, k, items: [] });
        }
      });
      if (up.length >= 2) groups.splice(0, groups.length, ...up.slice(0, 14));
    }
    for (const g of groups) {
      if (g.items.length > 13) g.items = g.items.filter(it => it.depth <= 2 || !g.items.some(o => o.depth === 2 && it.n.startsWith(o.n + ".")));
      if (g.items.length > 13) g.items = g.items.filter(it => it.depth <= 2);
    }
    // Mapas más grandes que los de Derma (más de 9 ramas o 34 subapartados): menos subapartados para que se lea de un vistazo
    const kidsN = () => groups.reduce((n, g) => n + g.items.filter(it => it.depth > 1).length, 0);
    const keep = (g, max) => { const kids = g.items.filter(it => it.depth > 1); g.items = [...g.items.filter(it => it.depth <= 1), ...kids.slice(0, max)]; };
    if (groups.length > 9) for (const g of groups) { g.items = g.items.filter(it => it.depth <= 2); keep(g, 2); }
    if (kidsN() > 34) for (const g of groups) g.items = g.items.filter(it => it.depth <= 2);
    if (kidsN() > 34) for (const g of groups) keep(g, Math.max(2, Math.floor(34 / groups.length)));
    const leafCount = groups.reduce((n, g) => n + g.items.length, 0);
    const leafStep = Math.min(0.07, 1.6 / Math.max(leafCount, 1));
    const groupStep = Math.min(0.22, 0.8 / Math.max(groups.length, 1));
    const half = Math.ceil(groups.length / 2);
    let t = 0.45;
    const branch = (g, gi, side) => {
      const color = BRANCH_COLORS[gi % BRANCH_COLORS.length];
      const head = `<button class="mm-node mm-sec" type="button" data-jump="${g.k}" data-id="s${g.top}" data-parent="root" style="--c:${color};--t:${t.toFixed(2)}s"><span>${esc(g.top)}</span>${esc(niceTitle(g.title).title)}</button>`;
      t += groupStep;
      const kids = g.items.filter(it => it.depth > 1).map(it => {
        const parentN = it.n.split(".").slice(0, -1).join(".");
        const parent = it.depth > 2 && g.items.some(o => o.n === parentN) ? `n${parentN}` : `s${g.top}`;
        const node = `<button class="mm-node mm-leaf d${Math.min(it.depth, 3)}" type="button" data-jump="${it.k}" data-id="n${it.n}" data-parent="${parent}" style="--c:${color};--t:${t.toFixed(2)}s"><span>${esc(it.n)}</span>${esc(niceTitle(it.h).title)}</button>`;
        t += leafStep;
        return node;
      }).join("");
      t += leafStep;
      return `<div class="mm-branch ${side}">${head}<div class="mm-kids">${kids}</div></div>`;
    };
    const left = groups.slice(0, half).map((g, i) => branch(g, i, "left")).join("");
    const right = groups.slice(half).map((g, i) => branch(g, i + half, "right")).join("");
    return `<div class="mindmap play" aria-label="Mapa mental del tema">
      <div class="mm-head"><span class="kicker">Mapa del tema · toca una rama para ir</span><button class="tool" type="button" data-replay>Ver otra vez</button></div>
      <div class="mm-grid">
        <svg class="mm-lines" aria-hidden="true"></svg>
        <div class="mm-col mm-left">${left}</div>
        <div class="mm-center"><div class="mm-node mm-root" data-id="root"><small>Tema ${tema.etiqueta}</small>${esc(tema.titulo)}</div></div>
        <div class="mm-col mm-right">${right}</div>
      </div>
    </div>`;
  }

  function drawMindmap(root, animate = false) {
    const map = root.querySelector(".mindmap");
    if (!map) return;
    if (!animate) map.classList.remove("play");
    const grid = map.querySelector(".mm-grid");
    const svg = map.querySelector(".mm-lines");
    const box = grid.getBoundingClientRect();
    const z = box.width / grid.offsetWidth || 1;
    svg.setAttribute("width", grid.offsetWidth);
    svg.setAttribute("height", grid.offsetHeight);
    const byId = id => grid.querySelector(`[data-id="${id}"]`);
    const narrow = matchMedia("(max-width: 860px)").matches;
    let html = "";
    grid.querySelectorAll("[data-parent]").forEach(node => {
      const parent = byId(node.dataset.parent);
      if (!parent) return;
      const a = parent.getBoundingClientRect();
      const b = node.getBoundingClientRect();
      const side = node.closest(".mm-branch")?.classList.contains("left") ? "left" : "right";
      let x1, y1, x2, y2, d;
      if (narrow) {
        x1 = Math.max(a.left, box.left) + 12; y1 = a.bottom;
        x2 = b.left; y2 = b.top + b.height / 2;
        [x1, y1, x2, y2] = [(x1 - box.left) / z, (y1 - box.top) / z, (x2 - box.left) / z, (y2 - box.top) / z];
        if (x2 < x1) x1 = x2 - 10;
        d = `M${x1},${y1} L${x1},${y2 - 8} Q${x1},${y2} ${x1 + 8},${y2} L${x2},${y2}`;
      } else if (b.left >= a.right - 2) { x1 = a.right; y1 = a.top + a.height / 2; x2 = b.left; y2 = b.top + b.height / 2; }
      else if (b.right <= a.left + 2) { x1 = a.left; y1 = a.top + a.height / 2; x2 = b.right; y2 = b.top + b.height / 2; }
      else {
        x1 = side === "left" ? a.right - 14 : a.left + 14; y1 = a.bottom;
        x2 = side === "left" ? b.right : b.left; y2 = b.top + b.height / 2;
        [x1, y1, x2, y2] = [(x1 - box.left) / z, (y1 - box.top) / z, (x2 - box.left) / z, (y2 - box.top) / z];
        d = `M${x1},${y1} C${x1},${y2} ${x1},${y2} ${x2},${y2}`;
      }
      if (!d) {
        [x1, y1, x2, y2] = [(x1 - box.left) / z, (y1 - box.top) / z, (x2 - box.left) / z, (y2 - box.top) / z];
        const mx = (x1 + x2) / 2;
        d = `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
      }
      const color = getComputedStyle(node).getPropertyValue("--c") || "#c9bfae";
      const delay = node.style.getPropertyValue("--t") || "0s";
      html += `<path d="${d}" stroke="${color.trim()}" style="animation-delay:${delay}" class="${node.classList.contains("mm-sec") ? "thick" : ""}"/>`;
    });
    svg.innerHTML = html;
    svg.querySelectorAll("path").forEach(p => { const len = p.getTotalLength(); p.style.strokeDasharray = len; p.style.setProperty("--len", len); });
  }

  function openSlides(tema, index = null) {
    Voice.stop();
    const deck = window.ESTUDIO.diapos[tema.id];
    if (!deck) { toast("Este tema aún no tiene apuntes en diapositivas."); return; }
    const start = index ?? Math.min(readOf(tema).last || 0, deck.slides.length - 1);
    state = { ...state, view: "slides", fin: false, finParty: false, si: start, dir: 1, index: false, slidesCounted: false, slideSeen: null, unveiled: [], cpDone: [], cp: null, cpStep: null, lqDone: [], lqAsked: [] };
    keyHandler = null;
    window.scrollTo({ top: 0 });
    setPresent(true);
    document.documentElement.requestFullscreen?.().catch(() => { /* iPhone: modo sin cabecera */ });
    render();
  }

  const ZOOMS = [60, 70, 80, 90, 100, 110, 120, 135, 150];
  let slideZoom = 100;
  try { slideZoom = Number(localStorage.getItem("derma-diapos-zoom")) || 100; } catch { /* sin almacenamiento */ }
  function setSlideZoom(dir) {
    const idx = Math.max(0, Math.min(ZOOMS.length - 1, ZOOMS.indexOf(slideZoom) + dir));
    slideZoom = ZOOMS[idx === -1 ? 4 : idx];
    try { localStorage.setItem("derma-diapos-zoom", String(slideZoom)); } catch { /* sin almacenamiento */ }
    const slide = app.querySelector(".slide");
    if (slide) slide.style.zoom = slideZoom / 100;
    const label = app.querySelector("[data-zoom-label]");
    if (label) label.textContent = `${slideZoom}%`;
    requestAnimationFrame(() => drawMindmap(app));
  }

  const fotoFicha = new WeakMap();
  function fichaDeFoto(tema) {
    if (fotoFicha.has(tema)) return fotoFicha.get(tema);
    const m = new Map();
    if (tema.img) for (const fm of tema.familias) for (const f of fm.fichas) for (const n of verFotos(f)) {
      const src = tema.img(n), name = f.nombre.replace(/\s*\(.*?\)\s*$/, "");
      if (!m.has(src)) m.set(src, []);
      if (!m.get(src).includes(name)) m.get(src).push(name);
    }
    fotoFicha.set(tema, m);
    return m;
  }

  // Negrita con medida: una frase entera en negrita (más de 8 palabras) pasa a normal; si aun así más de un tercio
  // de la diapositiva va en negrita, solo se quedan las negritas cortas (término o etiqueta «X:»)
  function calmBold(blocks) {
    const words = x => String(x || "").replace(/\*\*/g, "").split(/\s+/).filter(Boolean).length;
    // (20/11/2026) «**4. Galdera?⏎Erantzunaren hasiera**»: la negrita que cruza un salto de línea se parte en dos (si no, salían los ** a la vista)
    const split = x => String(x).replace(/\*\*([^*]+?)\*\*/g, (m, t) => t.includes("\n") ? t.split("\n").map(p => p.trim() ? `**${p.trim()}**` : p).join("\n") : m);
    blocks = blocks.map(b => b.x ? { ...b, x: split(b.x) } : b);
    const unbold = (x, max) => String(x).replace(/\*\*([^*]+?)\*\*(\s*:)?/g, (m, t, colon) => words(t) > max && ((!colon && !/:\s*$/.test(t)) || words(t) > 6) ? t + (colon || "") : m);
    let out = blocks.map(b => b.x && b.t !== "h3" ? { ...b, x: unbold(b.x, 8) } : b);
    const total = out.reduce((n, b) => n + words(b.x), 0);
    const bolded = out.reduce((n, b) => n + [...String(b.x || "").matchAll(/\*\*([^*]+?)\*\*/g)].reduce((k, m) => k + words(m[1]), 0), 0);
    if (total > 30 && bolded / total > .35) out = out.map(b => b.x && b.t !== "h3" ? { ...b, x: unbold(b.x, 3) } : b);
    return out;
  }
  // «**Clínica**», «Tratamiento:», «2 formas» solos en una viñeta: pasan a subtítulo y lo que viene detrás cuelga de ellos
  function labelBlocks(blocks) {
    const plain = x => String(x || "").replace(/\*\*/g, "").trim();
    const words = x => plain(x).split(/\s+/).filter(Boolean).length;
    const kind = b => {
      if (!b || (b.t !== "li" && b.t !== "p") || !b.x || b.lead) return 0;
      const x = b.x.trim(), p = plain(x), core = p.replace(/\s*\(.*?\)/g, "").replace(/\s*:$/, "");
      if (/^\d+\s+(formas?|tipos?|motak?|fases?|grupos?|taldeak?|clases?|klaseak?|variantes?|aldaerak?)\s*:?$/i.test(p)) return 2;
      // título corto («Klinika:», «Del adulto»), no frase («Aldebikoak beti, txikiak eta simetrikoak», «Suele ser un tratamiento combinado:»)
      if (/[.;,?]/.test(core.replace(/^\d+[.-]\s*|\b[A-Z]\.\s/g, "")) || words(core) > 4 || !/^[\p{Lu}\d]/u.test(core)) return 0;
      if (/:$/.test(p)) return 1;
      return /^\*\*[^*]+\*\*$/.test(x) ? 3 : 0;
    };
    // «**Diagnóstico** clínico y…», «Tratamendua: …»: empieza otro apartado, deja de colgar de la etiqueta
    const inline = b => { const m = String(b.x || "").match(/^\*\*([^*]+)\*\*/) || plain(b.x).match(/^([^:]{2,30}):/); return !!m && genericTitle(m[1]); };
    const out = blocks.map(b => ({ ...b }));
    let open = null, ann = 0;
    out.forEach((b, i) => {
      let k = kind(b);
      const nx = out[i + 1];
      // en negrita sin «:»: solo si es un apartado («Clínica») o una de las formas que anuncia «2 formas» («Del adulto»); si no, es una viñeta más («S. viridans»)
      if (k === 3 && !genericTitle(plain(b.x)) && ann !== (b.l || 1)) k = 0;
      if (k && nx && (!kind(nx) || k === 2 || /:$/.test(plain(b.x)))) {
        b.lbl = 1;
        if (b.t !== "li") { open = null; ann = 0; return; }
        const from = b.l || 1;
        let to = from;
        if (k === 2) ann = from;
        else if (ann === from && !genericTitle(plain(b.x))) to = from + 1;
        else ann = 0;
        open = { from, to };
        if (to > 1) b.l = to;
        return;
      }
      if (b.t !== "li") { open = null; ann = 0; return; }
      if (!open) return;
      const L = b.l || 1;
      if (L <= open.from && inline(b)) { open = null; ann = 0; return; }
      b.l = Math.min(4, L <= open.from ? open.to + 1 : L + open.to - open.from);
    });
    return out;
  }
  // Párrafo largo «Laringe igotzaileak (suprahioideoak): genihioideoa, milohioideoa, estilohioideoa, digastrikoa. Hioidea… Milohioideoak…»:
  // la etiqueta pasa a subtítulo, lo que enumera va en una línea con cada nombre subrayado y cada frase en su viñeta
  function listaLarga(blocks, tema) {
    const plain = x => String(x || "").replace(/\*\*/g, "").trim();
    const words = x => plain(x).split(/\s+/).filter(Boolean).length;
    const sentences = t => {
      const out = []; let depth = 0, cur = "";
      for (let i = 0; i < t.length; i++) {
        const c = t[i]; cur += c;
        if (c === "(") depth++;
        else if (c === ")") depth = Math.max(0, depth - 1);
        // «. » corta salvo tras abreviatura («S. aureus», «p. ej.»)
        else if (!depth && (c === ";" || c === ".") && t[i + 1] === " " && (c === ";" || /[\p{Lu}\d¿(*]/u.test(t[i + 2] || "") || /\p{L}{3,}$/u.test(cur.slice(0, -1).split(/\s/).pop()))) { out.push(cur.trim()); cur = ""; }
      }
      if (cur.trim()) out.push(cur.trim());
      // «(120 mmHg inguru).» suelto va con la frase anterior
      for (let k = out.length - 1; k > 0; k--) if (/^\(/.test(out[k])) out.splice(k - 1, 2, out[k - 1] + " " + out[k]);
      return out.map(x => x.replace(/;$/, "")).map(x => (x.match(/\*\*/g) || []).length % 2 ? x.replace(/\*\*/g, "") : x);
    };
    // «Esternotiroideoa, esternoitik … doa. Laringea beherantz …» → un punto por nombre, con el nombre subrayado
    const NO_NOMBRE = /^(normalean|gainera|beraz|adibidez|orokorrean|batzuetan|askotan|gehienetan|horregatik|bestalde|lehenik|ondoren|azkenik|ondorioz|horrela|hortaz|horrek|horiek|hori|honek|hauek|hau|orduan|aldiz|izan|hala|dena|gero|hasieran|amaieran|bigarrenik|hirugarrenik|además|también|aunque|después|primero|entonces|asimismo|luego|así|esto|este|estos|esta|estas|por|sin|tras)$|(mente|enik|ekin|tik|etan|ean)$/i;
    const head = x => {
      const m = plain(x).match(/^(\p{Lu}[\p{L}-]{4,}\p{L}(?:\s+(?:eta|y|edo)\s+\p{L}[\p{L}-]{3,}\p{L})?)(?:,\s*([\s\S]*)|\s*[.:]?\s*$)/u);
      return m && !NO_NOMBRE.test(m[1].split(/\s/)[0]) ? { head: m[1], x: (m[2] || "").trim() } : null;
    };
    const cap = x => x.charAt(0).toUpperCase() + x.slice(1);
    const porNombre = S => {
      const hs = S.map(head).filter(Boolean).map(h => h.head.toLowerCase());
      if (hs.length < 2 || new Set(hs).size < hs.length) return S.map(x => ({ x: cap(x) }));
      const out = [];
      for (const x of S) {
        const h = head(x);
        if (h || !out.length) out.push(h || { x: cap(x) });
        else { const o = out[out.length - 1]; o.x = o.x ? o.x + " " + x : o.head ? x.charAt(0).toLowerCase() + x.slice(1) : x; }
      }
      return out;
    };
    return blocks.flatMap(b => {
      if ((b.t !== "li" && b.t !== "p") || !b.x || b.lbl || b.lead || words(b.x) < 15) return [b];
      if (window.ESTUDIO_CLAVES?.[tema.id + "|" + plain(b.x).slice(0, 40)]) return [b];
      const m = String(b.x).replace(/^\*\*([^*]+?):\*\*/, "**$1**:").match(/^([^:]{3,100}?):\s+([\s\S]+)$/);
      if (!m || /[.*]/.test(plain(m[1]).replace(/\*\*/g, "")) || /^[(\-–•"“]/.test(plain(m[1])) || /\s(eta|edo|y|o|de|del|la|el|en)$/i.test(plain(m[1])) || words(m[1]) > 10) return [b];
      const S = sentences(m[2]);
      const items = cap(S[0]).replace(/[.;]\s*$/, "").split(/\s*,\s*|\s+(?:eta|edo|y)\s+/).map(x => x.trim()).filter(x => x && !/^(etc|…|\.\.\.)\.?$/.test(plain(x))).map(x => (x.match(/\*\*/g) || []).length % 2 ? x.replace(/\*\*/g, "") : x);
      // solo nombres sueltos (≤2 palabras, sin verbos, cifras ni paréntesis): «genihioideoa, milohioideoa…»
      const isEnum = items.length >= 3 && items.every(x => words(x) <= 2 && !/[\d%():]/.test(plain(x)) && !/(^|\s)(da|dira|du|dute|bada|daiteke|es|son|está|hay|bat)(\s|$)/i.test(plain(x)));
      if (!isEnum && (S.length < 3 || words(b.x) < 25)) return [b];
      const L = b.t === "li" ? b.l || 1 : 0;
      return [
        b.t === "li" ? { t: "li", l: L, x: m[1], lbl: 1 } : { t: "p", x: m[1], lbl: 1 },
        ...(isEnum ? [{ t: "li", l: L + 1, enum: items, tone: m[1] }] : []),
        ...porNombre(isEnum ? S.slice(1) : S).map(x => ({ t: "li", l: L + 1, ...x }))
      ].map(x => x.l === 1 ? (delete x.l, x) : x).map(x => b._me ? { ...x, _me: b._me } : x);
    });
  }
  // «¡IMPORTANTE! … son: IL 17, IL 23, TNF-α.» → lo que va tras los dos puntos, en negrita (si es corto y no lleva ya)
  function keyTail(x) {
    const t = String(x || "");
    if (!/^\W*(\*\*)?\W*(importante|garrantzitsu|ojo|kontuz|recuerda|gogoratu)/i.test(t)) return t;
    const k = t.lastIndexOf(":");
    if (k < 0) return t;
    const tail = t.slice(k + 1).replace(/[.\s]+$/, "");
    if (!tail.trim() || tail.includes("**") || tail.split(/\s+/).filter(Boolean).length > 12) return t;
    return `${t.slice(0, k + 1)} **${tail.trim()}**${t.slice(k + 1 + tail.length)}`;
  }

  // «(ha dicho que la secundaria no va a preguntar)», «(ez da galdetuko)» en el título → etiqueta aparte del profe
  const PROFE = /ha dicho|ha comentado|ha explicado|ha preguntado|lo ha dicho|no (lo )?va a preguntar|no entra|no lo pregunta|lo pregunta|cae en el examen|no ha dado|del año pasado|curso pasado|ez da galdetuko|galdetuko|ez du aipatu|esan du|irakasle|ez da sartzen|ez da sartuko|iazko/i;
  function profeNote(note) {
    if (!PROFE.test(note)) return `<span class="slide-note">${esc(note)}</span>`;
    note = note.replace(/^[*\s]+/, "");
    const t = note.replace(/^(el profe(sor)?|la profe(sora)?)\s+/i, "").replace(/^(ha dicho|ha comentado|ha explicado)\s+(que\s+)?/i, "");
    const pre = /^(no )?(lo )?ha (dicho|comentado|explicado)/i.test(note) ? "El profe: " : "";
    return `<span class="slide-note profe" title="Comentario del profe en clase">🎙 ${pre}${esc(pre ? t.charAt(0).toLowerCase() + t.slice(1) : t.charAt(0).toUpperCase() + t.slice(1))}</span>`;
  }

  // (17/11) Pantalla de fin de tema, después de la última diapositiva (Ander): «has terminado», la tabla del tema y el siguiente tema
  function renderSlidesFin(tema, deck) {
    const total = deck.slides.length, R = resumenOf(tema), n = readOf(tema).n || 0;
    const T = EU_T ? { k: `${gaiaEU(tema.etiqueta)} · amaiera`, h: "Gaia bukatu duzu!", n: x => `${x}. aldiz irakurrita`, tb: "Errepasatu gai osoa taula batean", tbs: R ? RL().finSub : "", done: "Amaitu eta praktikatu", prev: "← Azken diapositiba" }
                 : { k: `Tema ${tema.etiqueta} · fin`, h: "¡Has terminado el tema!", n: x => `Leído ${x} ${x === 1 ? "vez" : "veces"}`, tb: "Repasa todo el tema en una tabla", tbs: R ? RL().finSub : "", done: "Terminar y practicar", prev: "← Última diapositiva" };
    app.innerHTML = `
      <div class="q-top">
        <button class="q-close" type="button" data-close aria-label="Cerrar">×</button>
        <div class="bar"><i style="--w:100%"></i></div>
        <span class="mode">✓</span>
        ${SlideClock.enter(tema.id)}
        <button class="tool" type="button" data-full aria-label="Pantalla completa">${fullLabel(document.body.classList.contains("present"))}</button>
      </div>
      <article class="slide sl-fin from-right">
        ${finOwl()}
        <span class="kicker">${esc(T.k)}</span>
        <h2>${T.h}</h2>
        <p class="sl-fin-sub">${esc(tema.titulo)}${n ? ` · ${T.n(n)}` : ""}</p>
        <div class="sl-fin-acts">
          ${hoyCard("fin")}
          ${farmNombres(tema).length ? `<button class="rs-btn sl-fin-tb nm-fin" type="button" data-nm-tema><span class="rs-ico" aria-hidden="true">🧩</span><span class="rs-btxt"><b>${EU ? "Ikasi gai honetako farmakoen izenak" : "Apréndete los nombres de los fármacos"}</b><span>${farmNombres(tema).length} ${EU ? "farmako · gaixotasunetik izenera, silabaka" : "fármacos · de la enfermedad al nombre, por sílabas"}</span></span><i aria-hidden="true">→</i></button>` : ""}
          ${R ? `<button class="rs-btn sl-fin-tb" type="button" data-resumen><span class="rs-ico" aria-hidden="true">🗺️</span><span class="rs-btxt"><b>${T.tb}</b><span>${T.tbs}</span></span><i aria-hidden="true">→</i></button>` : ""}
          <div class="sl-fin-row"><button class="btn" type="button" data-done>${T.done}</button>${nextTemaBtn(tema, "primary next-tema")}</div>
        </div>
      </article>
      <div class="nav-row"><button class="btn" type="button" data-prev>${T.prev}</button></div>`;
    const back = () => { state.fin = false; state.si = total - 1; state.dir = -1; keyHandler = null; render(); };
    app.querySelector("[data-close]").onclick = () => { const r = state.returnTo; state.fin = false; state.backTo = null; state.returnTo = null; setView({ view: r || "home" }); };
    app.querySelector("[data-full]").onclick = togglePresent;
    app.querySelector("[data-prev]").onclick = back;
    app.querySelector("[data-resumen]")?.addEventListener("click", () => { state.fin = false; setView({ view: "resumen" }); });
    app.querySelector("[data-nm-tema]")?.addEventListener("click", () => { SlideClock.leave(); setPresent(false); if (document.fullscreenElement) document.exitFullscreen?.(); startNombres(tema); });
    app.querySelector("[data-hoy]")?.addEventListener("click", () => { state.fin = false; SlideClock.leave(); setPresent(false); if (document.fullscreenElement) document.exitFullscreen?.(); startHoy("fin"); });
    app.querySelector("[data-done]").onclick = () => { state.fin = false; toast(EU_T ? "Gaiaren apunteak irakurrita!" : "¡Apuntes del tema leídos!"); setView({ view: "home" }); };
    bindNextTema();
    if (!state.finParty) { state.finParty = true; confetti(); }
    keyHandler = e => { if (e.key === "ArrowLeft") back(); if (e.key === "ArrowRight") app.querySelector("[data-next-tema]")?.click(); if (e.key === "Escape") app.querySelector("[data-close]").click(); };
  }

  // Cuerpo de una diapositiva (visor y tarjeta del Modo estudio): tablas, recuadros, casos, enumeraciones…
  function slideBodyHTML(tema, s, { isCover = false, mkTitle = "" } = {}) {
    const blocks = [];
    let list = [];
    const flush = () => { if (list.length) { blocks.push(`<ul>${list.join("")}</ul>`); list = []; } };
    const isIndexLine = b => b.t === "table" || (b.x && b.x.replace(/\*\*/g, "").length < 70 && niceTitle(b.x.replace(/\*\*/g, "")).title !== b.x.replace(/\*\*/g, ""));
    noMarks = /pregunta|galder|examen|azterket/i.test([s.h, ...(s.sub || [])].join(" ")) && (s.blocks.some(b => /\?\s*:?\**\s*$/.test(b.x || "")) || s.blocks.filter(b => /^\s*[a-eA-E]\)\s/.test(b.x || "")).length >= 3);
    {
      const txt = s.blocks.flatMap(b => b.t === "table" ? b.rows.flat() : [b.x || ""]).map(x => esc(String(x).replace(/\*\*/g, "")));
      const { re, tones } = markerFor(tema);
      const tot = txt.reduce((a, x) => a + x.length, 0), hit = txt.reduce((a, x) => a + [...x.matchAll(re)].reduce((n, m) => n + (m[1] && tones.get(m[1].toLowerCase()) === "p" ? 0 : m[0].length), 0), 0);
      // con menos del 10 % en color (sin contar los datos clave rodeados: Kardio, Kirurgia…) entra el subrayado extra
      mkSlide = { seen: new Set(), title: mkTitle.replace(/\*\*/g, ""), extra: !isCover && tot >= 120 && hit < tot * .1 };
    }
    const one = b => {
      // «l»: nivel dentro de una clasificación (2 = cuelga del punto anterior)
      // párrafo largo con resumen (claves-diapos.js): primero las claves, el texto entero desplegable debajo
      const pkey = b.x && tema.id + "|" + b.x.replace(/\*\*/g, "").slice(0, 40);
      const ptab = pkey && window.ESTUDIO_PARRAFOS?.[pkey];
      if (ptab) {
        // (15/11) párrafo largo pasado a tabla: los mismos datos, fila a fila; el texto original queda desplegable
        flush();
        const seen0 = new Set(mkSlide.seen);
        const rows = ptab.map(([k, v, key]) => `<div class="pt-row ${key ? "key" : ""}"><span class="pt-k">${esc(k)}</span><span class="pt-v">${slideRich(v, tema)}</span><span class="pt-ps"></span></div>`).join(""), seen1 = mkSlide.seen;
        mkSlide.seen = seen0;
        blocks.push(`<div class="pt-rows slide-ptab">${rows}</div>
          <details class="slide-full slide-orig"><summary>${EU ? "Jatorrizko testua" : "Ver el texto original"}</summary><p>${slideRich(b.x, tema)}</p></details>`);
        seen1.forEach(x => mkSlide.seen.add(x));
        return;
      }
      const cl = b.x && window.ESTUDIO_CLAVES?.[pkey];
      if (cl) {
        flush();
        // el párrafo entero se lee aparte: lleva su propio subrayado aunque las claves ya lo hayan marcado
        const seen0 = new Set(mkSlide.seen), claves = cl.map(c => `<li>${slideRich(c, tema)}</li>`).join(""), seen1 = mkSlide.seen;
        mkSlide.seen = seen0;
        blocks.push(`<div class="slide-claves"><span class="kicker">En claves</span><ul>${claves}</ul></div>
          <details class="slide-full"${activo ? " open" : ""}><summary>Leer el párrafo entero</summary><p>${slideRich(b.x, tema)}</p></details>`);
        seen1.forEach(x => mkSlide.seen.add(x));
        return;
      }
      if (b.enum) {
        // cada nombre de la enumeración subrayado (si el banco no lo marca ya), con el color de lo que dice la etiqueta
        const tone = /trata|tto|tratamend|terapi|farmak|fármac/i.test(b.tone) ? "t" : /diagn|proba|prueba|azterket/i.test(b.tone) ? "d" : /klinik|clínic|sintom|síntom|zeinu|signo/i.test(b.tone) ? "c" : "a";
        list.push(`<li class="enum${b.l > 1 ? ` li${b.l}` : ""}">${b.enum.map(x => { const h = slideRich(x, tema); return noMarks || h.includes("<mark") ? h : `<mark class="mk mk-${tone}">${h}</mark>`; }).join(`<span class="enum-sep"> · </span>`)}</li>`);
        return;
      }
      // «**1. Arnasbidea da lehentasuna**» … «4. Infekzioa…»: todos los puntos numerados con el mismo estilo
      const numM = (b.t === "p" || b.lbl) && !b.enum && !b.head && String(b.x || "").replace(/\*\*/g, "").trim().match(/^(\d{1,2})[.)]\s+(\S.{2,95}?)\s*:?$/);
      if (numM && !/[.;]$/.test(numM[2])) { flush(); blocks.push(`<p class="slide-num"><b>${numM[1]}</b><span>${esc(numM[2])}</span></p>`); return; }
      if (b.lbl) {
        const x = slideRich(b.x.trim().replace(/\*\*:\*\*$/, "").replace(/\s*:(\*\*)?$/, "$1"), tema);
        if (b.t === "li") { list.push(`<li class="lbl${b.l > 1 ? ` li${b.l}` : ""}">${x}</li>`); return; }
        flush(); blocks.push(`<p class="slide-lbl">${x}</p>`); return;
      }
      if (b.head) {
        const names = b.head.split(/\s+(?:eta|y|edo)\s+/).map(x => noMarks ? esc(x) : `<mark class="mk mk-a">${esc(x)}</mark>`).join(`<span class="enum-sep"> · </span>`);
        list.push(`<li${b.l > 1 ? ` class="li${b.l}"` : ""}>${names}${b.x ? `: ${slideRich(b.x, tema)}` : ""}</li>`);
        return;
      }
      if (b.t === "li") { list.push(`<li${b.l > 1 ? ` class="li${b.l}"` : ""}>${slideRich(b.x, tema)}</li>`); return; }
      flush();
      if (b.t === "code") { blocks.push(`<pre class="slide-code"><code>${esc(b.x)}</code></pre>`); return; }
      if (b.t === "note") { blocks.push(`<p class="slide-warn">${slideRich(keyTail(b.x), tema)}</p>`); return; }
      if (b.t === "h3") { blocks.push(`<h3 class="slide-h3">${esc(b.x)}</h3>`); return; }
      if (b.t === "caso" || (b.t === "table" && b.rows.length === 1 && b.rows[0].length === 1 && /kasu kliniko|caso cl[ií]nico/i.test(s.h || ""))) {
        // (12/11/2026) el caso clínico como ficha de paciente, no como recuadro amarillo
        const eu = document.documentElement.lang === "eu";
        const tx = b.t === "caso" ? b.x : b.rows[0][0];
        blocks.push(`<div class="slide-case"><span class="case-tag"><svg class="svgi" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>${b.lab ? esc(b.lab) : eu ? "Pazientea" : "Paciente"}</span>${String(tx).split("\n").map(x => `<p>${slideRich(x, tema)}</p>`).join("")}</div>`);
      } else if (b.t === "kq") {
        const eu = document.documentElement.lang === "eu";
        blocks.push(`<div class="slide-kq"><p class="kq-q"><span>?</span>${slideRich(b.q, tema)}</p><details class="slide-ans"><summary>${eu ? "Erantzuna ikusi" : "Ver respuesta"}</summary>${b.x.split("\n").map(x => `<p>${slideRich(x, tema)}</p>`).join("")}</details></div>`);
      } else if (b.t === "table" && b.rows.length === 1 && b.rows[0].length === 1) {
        // recuadro del apunte (tabla de una celda). (12/11/2026) Ander: el bloque amarillo «queda feísimo» →
        // una línea en negrita = subtítulo; varias líneas = tarjeta blanca con lista y subtítulos.
        const lines = String(b.rows[0][0]).split("\n").map(x => x.trim()).filter(Boolean);
        const bare = x => x.replace(/\*\*/g, "").trim();
        const isHead = x => bare(x).length < 70 && (/^\*\*[^*]+\*\*:?$/.test(x) || /:$/.test(bare(x)));
        if (lines.length === 1 && /^\*\*[^*]+\*\*$/.test(lines[0])) {
          blocks.push(`<h3 class="slide-h3">${esc(bare(lines[0]))}</h3>`);
        } else if (lines.length >= 3) {
          let html = "", items = [];
          const fl = () => { if (items.length) { html += `<ul>${items.map(x => `<li>${slideRich(x, tema)}</li>`).join("")}</ul>`; items = []; } };
          for (const x of lines) { if (isHead(x)) { fl(); html += `<p class="box-h">${slideRich(x, tema)}</p>`; } else items.push(x); }
          fl();
          blocks.push(`<div class="slide-box2">${html}</div>`);
        } else {
          blocks.push(`<div class="slide-box2">${lines.map(x => `<p>${slideRich(keyTail(x), tema)}</p>`).join("")}</div>`);
        }
      } else if (b.t === "table") {
        if (b.cap) blocks.push(`<p class="table-cap">${esc(b.cap)}</p>`);
        if (b.nota) blocks.push(`<p class="table-nota">${slideRich(b.nota, tema)}</p>`);
        blocks.push(slideTable(b, tema));
        if (b.orig) blocks.push(`<details class="tabla-orig"><summary>Ver la imagen original</summary><img src="${b.orig}" alt="${esc(b.cap || "Tabla del apunte")}" data-zoom loading="lazy"></details>`);
      } else if (b.t === "ans") {
        flush();
        blocks.push(`<details class="slide-ans"><summary>Ver respuesta</summary>${b.x.split("\n").map(x => `<p>${slideRich(x, tema)}</p>`).join("")}</details>`);
      } else {
        blocks.push(`<p${b.lead ? ` class="slide-lead"` : ""}>${slideRich(b.x, tema)}</p>`);
      }
        };
    for (const b of listaLarga(labelBlocks(calmBold(isCover ? s.blocks.filter(b => !isIndexLine(b)) : s.blocks)), tema)) {
      const bl0 = blocks.length, li0 = list.length;
      one(b);
      if (!b._me) continue;
      // (30/11) Modo estudio: la línea donde está la respuesta (o lo que marcó el alumno, en rojo), resaltada
      const cls = b._me === "bad" ? "me-aqui me-bad" : "me-aqui", from = bl0 + (li0 && !list.length ? 1 : 0);
      if (b._meRow != null) { for (let k = from; k < blocks.length; k++) blocks[k] = `<div class="me-tbl${b._me === "bad" ? " me-bad" : ""}" data-me-row="${b._meRow}">${blocks[k]}</div>`; continue; }
      for (let k = li0; k < list.length; k++) list[k] = list[k].replace(/^<li(?: class="([^"]*)")?/, (m, c) => `<li class="${c ? c + " " : ""}${cls}"`);
      for (let k = from; k < blocks.length; k++) blocks[k] = `<div class="${cls}">${blocks[k]}</div>`;
    }
    flush();
    noMarks = false;
    mkSlide = null;
    return blocks.join("");
  }
  function renderSlides() {
    const tema = temaById(state.temaId);
    const deck = window.ESTUDIO.diapos[tema.id];
    if (state.cp) return renderCheckpoint(tema, deck);
    if (state.fin) return renderSlidesFin(tema, deck);
    const total = deck.slides.length;
    const i = Math.max(0, Math.min(state.si, total - 1));
    // (23/11/2026, Ander) «Sin paja»: el mismo apunte con menos palabras (data/temaN-corto.js), bloque a bloque
    const conCorto = temaCorto(tema), s = conCorto && sinPaja ? cortoSlide(tema, deck.slides[i]) : deck.slides[i];
    progress.read = progress.read || {};
    const prev = readOf(tema);
    let n = prev.n || 0;
    if (state.slideSeen !== i) { logAct("s"); logAct("tm", tema.id); state.slideSeen = i; }
    SlideClock.enter(tema.id);
    // (23/11/2026, Ander) Cada lectura empieza de cero: «ini» es cuándo empezó la lectura en curso (al volver a abrir el tema
    // después de haberlo terminado) y «fin», cuándo se terminó la última. Las píldoras «Ha caído» solo salen hechas en la lectura en curso.
    let ini = prev.ini || 0, fin = prev.fin || 0;
    if (!state.slidesCounted && (!ini || fin >= ini)) {
      const r0 = !ini && timeOn() ? openRonda(tema.id) : null;   // la primera vez, la ronda que ya estaba en marcha sigue siendo esta lectura
      ini = r0?.i ? keyToDate(r0.i).getTime() : Date.now();
    }
    if (i === total - 1 && !state.slidesCounted && total > 1) {
      n += 1; state.slidesCounted = true; logAct("dk", tema.id); fin = Date.now();
      const secs = timeOn() ? SlideClock.finish() : 0;
      toast(`📖 Tema ${tema.etiqueta} leído entero · ${n} ${n === 1 ? "vez" : "veces"}${secs ? ` · ronda en ${fmtTime(secs)}` : ""}`);
    }
    progress.read[tema.id] = { last: i, max: Math.max(prev.max || 0, i), t: Date.now(), n, ini, ...(fin ? { fin } : {}) };
    save();
    const isCover = !!s.cover;
    // s.sub: subapartados sin número del apunte («Urticarias inducibles» › «A frigore»): el último es el título
    let { title, note } = isCover || (!s.n && (!s.h || s.h === "Portada")) ? { title: `Tema ${tema.etiqueta}: ${tema.titulo}`, note: "" } : niceTitle(s.sub?.length ? s.sub[s.sub.length - 1] : s.h);
    const sec = s.sec ? niceTitle(s.sec).title : "";
    // Apartados padre (p. ej. 5.10 «Larva migrans cutánea» encima de 5.10.1 «Etiología»), para saber de qué se habla
    const parents = [];
    if (s.n && deck.outline) {
      const bits = s.n.split(".");
      for (let L = 2; L < bits.length; L++) {
        const o = deck.outline.find(x => x.n === bits.slice(0, L).join("."));
        if (o) parents.push(niceTitle(o.h).title);
      }
    }
    if (s.sub?.length) parents.push(niceTitle(s.h).title, ...s.sub.slice(0, -1).map(x => niceTitle(x).title));
    // Subapartado (3.1 «Kontsulta-arrazoiak», 5.1 «Etiología»): el título grande es la enfermedad o apartado; el subapartado va debajo
    let isSub = !isCover && !!s.n && s.n.includes(".") && !!sec && sec !== title && !/^(gaia|tema|atala)\b|ikasi behar/i.test(s.sec);
    // «Sarrera › Parotida»: si el apartado es genérico y el título no, manda el título
    if (isSub && genericTitle(sec) && !genericTitle(title)) isSub = false;
    // Apartado grande que se repite muchas diapositivas seguidas («Infekzioak» ×37): arriba lo concreto, el apartado queda en la línea de arriba
    if (isSub && !genericTitle(title)) isSub = false;
    // «Psoriasis en placas › Diagnóstico»: con título genérico manda el apartado concreto más cercano, no el capítulo
    const near = genericTitle(title) && [...parents].reverse().find(x => x && !genericTitle(x));
    if (!isCover && near) isSub = true;
    let head = near || (isSub ? sec : title);
    // «Tratamendua», «Kontzeptua»… solos no dicen nada: el título grande es la enfermedad o apartado más cercano
    if (!isCover && genericTitle(head)) {
      const ctx = [...parents].reverse().concat(sec, tema.titulo).find(x => x && x !== title && !genericTitle(x));
      if (ctx) { head = ctx; isSub = true; }
    }
    // «Epistaxia: Kontzeptua eta Etiopatogenia» encima de «Taponamendu motak»: sobra lo genérico tras los dos puntos
    if (isSub) head = head.replace(/^(.+?)\s*:\s*(.+)$/, (m, a, b) => genericTitle(b) ? a : m);
    // Diapo partida (4/7) que ya va de otra cosa: «**4. Adenokartzinoma:**» manda sobre el título del apartado, que queda encima
    const leads = !isCover && slideLeads(deck, i);
    // con rótulos genéricos («Diagnostikoa · Tratamendua») la enfermedad sigue arriba y ellos van debajo
    if (leads && leads.split(" · ").every(genericTitle)) { head = niceTitle(s.h).title; parents.length = 0; isSub = true; title = leads; }
    else if (leads) { parents.length = 0; parents.push(niceTitle(s.h).title); head = leads; isSub = false; }
    const blocks = [slideBodyHTML(tema, s, { isCover, mkTitle: [head, title].join(" · ") })];
    // Capa de repaso (patrones-diapos.js): patrón de una enfermedad o «no confundir»
    const patronHtml = !s.patron ? "" : (() => {
      const p = s.patron;
      mkSlide = { seen: new Set(), title: p.h };
      const rich = x => slideRich(x, tema);
      const T = document.documentElement.lang === "eu"
        ? { patron: "Patroia", cmp: "Ez nahastu", igual: "Hau ez zaizu bereizteko balio:", imp: "Garrantzitsua" }
        : { patron: "El patrón", cmp: "No confundir", igual: "No te sirve para distinguirlas:", imp: "Importante" };
      const pills = r => `${r.imp ? `<span class="pt-pill imp">${T.imp}</span>` : ""}${r.ex ? caidoPill(esc(r.ex), window.ESTUDIO_CAIDOS_Q?.filas?.[`${tema.id}|${p.tras}|${r.k}`]) : ""}`;
      const body = p.tipo === "comparar"
        ? `<div class="pt-cmp ${p.cols.length > 2 ? "wide" : ""}"><table><thead><tr><th></th>${p.cols.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${p.filas.map(r => `<tr class="${r.key ? "key" : ""}"><th scope="row">${esc(r.k)}${r.ex ? `<br>${pills(r)}` : ""}</th>${["a", "b", "c", "d"].slice(0, p.cols.length).map(c => `<td>${rich(r[c] || "—")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
           ${p.igual ? `<p class="pt-igual"><b>${T.igual}</b> ${rich(p.igual)}</p>` : ""}`
        : `<div class="pt-rows">${p.filas.map(r => `<div class="pt-row ${r.key ? "key" : ""}"><span class="pt-k">${esc(r.k)}</span><span class="pt-v">${rich(r.v)}</span><span class="pt-ps">${pills(r)}</span></div>`).join("")}</div>`;
      mkSlide = null;
      return `<div class="speak-row"><span class="kicker pt-kick">${p.tipo === "comparar" ? T.cmp : T.patron} · ${esc(p.sec)}</span>${speakButton()}</div>
        <h2>${esc(p.h)}</h2>${p.lema ? `<p class="pt-lema">${rich(p.lema)}</p>` : ""}${body}`;
    })();
    // Pie de foto opcional por imagen (caps: { "media/…jpg": "texto" }) para saber qué es cada foto
    // Número de foto (①, ②…) cuando el texto la cita: «En la foto ② se ve…»
    const tag = src => s.tags?.[src] ? `<b class="slide-tag">${s.tags[src].charCodeAt(0) - 0x245f}</b>` : "";
    // Sin pie propio: el nombre de la ficha que usa esa foto (si es de una sola ficha y no repite el título)
    const auto = src => { if (s.caps?.[src]) return ""; const l = fichaDeFoto(tema).get(src); return l?.length === 1 && norm(l[0]) !== norm(title) ? l[0] : ""; };
    const imgs = s.imgs.map(src => s.caps?.[src] || s.tags?.[src] || auto(src)
      ? `<figure class="slide-fig">${tag(src)}<img src="${src}" alt="${esc(s.caps?.[src] || auto(src) || "Foto " + (s.tags[src].charCodeAt(0) - 0x245f))}" data-zoom loading="lazy">${s.caps?.[src] ? `<figcaption>${esc(s.caps[src])}</figcaption>` : auto(src) ? `<figcaption class="cap-auto">${esc(auto(src))}</figcaption>` : ""}</figure>`
      : `<figure class="slide-fig"><img src="${src}" alt="Imagen del apunte" data-zoom loading="lazy"></figure>`).join("");
    // Una o dos imágenes y poco texto: si son esquemas grandes (≥ 800 px de ancho) se pone a lo ancho, debajo del texto
    const words = s.blocks.reduce((n, b) => n + String(b.t === "table" ? b.rows.flat().join(" ") : b.x || "").split(/\s+/).filter(Boolean).length, 0);
    // (12/11/2026) Ander: nada de foto enorme debajo del texto; la foto siempre a la derecha
    const canWide = false && !isCover && s.imgs.length && s.imgs.length <= 2 && words <= 45 && !s.blocks.some(b => b.t === "table" && (b.rows.length > 1 || b.rows[0].length > 1));
    // tabla de 3+ columnas con mucho texto: a todo lo ancho y las fotos debajo, en fila (al lado quedaban columnas de dos palabras)
    const tblWide = s.blocks.some(b => b.t === "table" && Math.max(...b.rows.map(r => r.length)) >= 3 && b.rows.flat().join(" ").length > 350);
    // (17/11) Ander: diapositivas de varias fotos, una al lado de otra y no en una columna larga que obliga a bajar
    const fotoGrid = isCover || tblWide || s.imgs.length < 2 ? "" : words <= 30 ? `fg-big fg-n${Math.min(s.imgs.length, 9)}${words ? "" : " fg-solo"}` : s.imgs.length >= 3 ? "fg-2" : "";
    const last = i === total - 1;
    // Al acabar un apartado (en lectura normal): 2-3 preguntas del banco de lo que se acaba de leer
    const bankG = !activo && !isCover ? groupEndingAt(deck, i) : null;
    const bank = bankG ? bankFor(tema, deck, bankG) : null;
    // el nombre de lo que se pregunta, no el del apartado (los apartados cortos van juntos: «Garrantzizko lau ideia» + «Aho-nebusa»)
    const bankName = bank ? [...new Set(bank.filter(it => !it.id.startsWith("pasado:")).map(it => it.f.nombre.replace(/\s*\(.*?\)\s*$/, "")))].slice(0, 3).join(", ") : bankG && ((bankG.titles || [bankG.title]).filter(t => !/^(diagn|trat|cl[ií]nic|klinika|etiolog|epidemiol|concept|kontzept|definic|pron[oó]st|complic|konplik|patogen|histolog|sarrera|introduc)/i.test(t)).slice(0, 3).join(", ") || niceTitle(s.h).title);
    const sections = [];
    deck.slides.forEach((x, k) => { if (!sections.length || sections[sections.length - 1].n !== x.n) sections.push({ n: x.n, h: x.h, k, sec: x.sec }); });
    const indexHtml = state.index ? treeMapHtml(deck, tema, i) : "";
    whereSaid = new Set();
    const whereHtml = s.patron || isCover ? "" : whereStrip(deck, tema, i, { head, part: s.part, tail: `<span class="sw-tail">${s.caido ? caidoPill(`${document.documentElement.lang === "eu" ? "Azterketan" : "Ha caído"} · ${esc(s.caido)}`, s.caidoQ) : ""}${speakButton()}</span>` });
    // subtítulo sin lo que ya dice la tira («3.3 Tratamendua › Tratamenduaren ondoren» con la tira «Tratamendua › [Tratamenduaren ondoren]»)
    const subPath = !isSub ? [] : (path => { const h = path.indexOf(head); return h >= 0 ? path.slice(h + 1) : path.filter(x => x !== head); })([...parents, title]).filter(x => !whereHtml || !whereSaid.has(norm(x)));
    app.innerHTML = `
      <div class="q-top">
        <button class="q-close" type="button" data-close aria-label="Cerrar">×</button>
        <div class="bar"><i style="--w:${Math.round((i + 1) / total * 100)}%"></i></div>
        <span class="mode">${i + 1}/${total}</span>
        ${SlideClock.enter(tema.id)}
        ${activo && !isCover ? `<span class="cz-count" data-cz-count></span>` : ""}
        <span class="zoom-ctl" role="group" aria-label="Tamaño"><button type="button" data-zoom-step="-1" aria-label="Reducir">−</button><span data-zoom-label>${slideZoom}%</span><button type="button" data-zoom-step="1" aria-label="Ampliar">+</button></span>
        <button class="tool" type="button" data-index>${state.index ? "Cerrar mapa" : "🗺️ Mapa"}</button>
        ${conCorto ? `<button class="tool lect-preg sin-paja${sinPaja ? " on" : ""}" type="button" data-sinpaja aria-pressed="${sinPaja}" title="${EU ? "Apunte bera, hitz gutxiagorekin" : "El mismo apunte con menos palabras: sin relleno"}"><span class="long">✂️ ${EU ? `Lastorik gabe: ${sinPaja ? "bai" : "ez"}` : `Sin paja: ${sinPaja ? "sí" : "no"}`}</span><span class="short">✂️</span></button>` : ""}
        <button class="tool lect-preg${lectPreg ? " on" : ""}" type="button" data-lectpreg aria-pressed="${lectPreg}" title="${EU ? "Apartatu bakoitzaren amaieran, 2 galdera" : "Al acabar cada apartado, 2 preguntas"}"><span class="long">🧠 ${EU ? `Galderak: ${lectPreg ? "bai" : "ez"}` : `Preguntas: ${lectPreg ? "sí" : "no"}`}</span><span class="short">🧠</span></button>
        <button class="tool" type="button" data-full aria-label="Pantalla completa">${fullLabel(document.body.classList.contains("present"))}</button>
      </div>
      ${indexHtml}
      <article class="slide ${isCover ? "cover" : ""} ${state.dir < 0 ? "from-left" : "from-right"}" style="zoom:${slideZoom / 100}">
        ${state.backTo && state.backTo.temaId !== tema.id ? `<button class="back-chip" type="button" data-back>← ${document.documentElement.lang === "eu" ? `Itzuli ${esc(temaById(state.backTo.temaId).etiqueta)}. gaira` : `Volver al Tema ${esc(temaById(state.backTo.temaId).etiqueta)}`}</button>` : ""}
        ${whereHtml}
        ${s.patron ? patronHtml : `${whereHtml ? "" : `<div class="speak-row">
          <span class="kicker">${isSub ? (sec && head !== sec ? esc(sec) : `Tema ${esc(tema.etiqueta)}`) : esc(sec || "Apuntes")}${s.n && !isSub ? ` · ${esc(s.n)}` : ""}${s.part ? ` · ${s.part[0]}/${s.part[1]}` : ""}${s.caido ? caidoPill(`${document.documentElement.lang === "eu" ? "Azterketan" : "Ha caído"} · ${esc(s.caido)}`, s.caidoQ) : ""}</span>
          ${speakButton()}
        </div>`}
        ${isSub || whereHtml ? "" : parents.length ? `<div class="slide-parents">${parents.map(esc).join(" › ")} ›</div>` : ""}
        <h2>${esc(head)}</h2>
        ${subPath.length ? `<div class="slide-sub">${s.n ? `<span>${esc(s.n)}</span>` : ""}${subPath.map(esc).join(" › ")}</div>` : ""}
        ${note ? profeNote(note) : ""}
        ${isCover ? `${mindmapHtml(deck, tema)}<div class="slide-text cover-notes">${blocks.join("")}</div>` : `
        <div class="slide-body ${imgs ? "has-img" : ""} ${canWide ? "can-wide" : ""} ${imgs && tblWide ? "tbl-wide" : ""} ${imgs ? fotoGrid : ""}">
          <div class="slide-text">${blocks.join("") || ""}${s.goto ? gotoHtml(s) : ""}</div>
          ${imgs ? `<div class="slide-imgs">${imgs}</div>` : ""}
        </div>
        `}`}
        ${siglasBox(tema, s)}
      </article>
      ${bank && !lectPreg ? `<div class="slide-bank enter"><span>✍️ ¿Lo tienes? <b>${bank.length} preguntas</b> del banco sobre «${esc(bankName)}»</span><button class="btn" type="button" data-bank>Probar ahora</button></div>` : ""}
      <div class="nav-row">
        <button class="btn" type="button" data-prev ${i === 0 ? "disabled" : ""}>← Anterior</button>
        <button class="btn primary" type="button" data-next>${last ? (EU_T ? "Amaitu →" : "Terminar →") : "Siguiente →"}</button>
      </div>

      <p class="hint">Teclado: ← → · espacio para escuchar · selecciona una frase para guardarla en 🧷 Mis datos</p>`;
    const go = d => {
      const n = i + d;
      if (d === 1 && lectPreg && !activo && bank && !(state.lqDone ||= []).includes(bankG.start)) {
        state.lqDone.push(bankG.start);
        // (21/11) Ander: «me ha repetido una pregunta que ya he hecho». Fuera las ya preguntadas en esta lectura y las contestadas
        // en las últimas 20 h (ejercicios o una lectura anterior); si no queda ninguna nueva, se sigue leyendo sin parar.
        const asked = new Set(state.lqAsked ||= []), since = Date.now() - 20 * 36e5;
        const fresh = bankFor(tema, deck, bankG, it => asked.has(it.id) || (it.q && asked.has(norm(it.q))) || (progress.items[it.id]?.t || 0) > since);
        if (fresh?.length) {
          const two = fresh.slice(0, 2);
          two.forEach(it => state.lqAsked.push(it.id, ...(it.q ? [norm(it.q)] : [])));
          Voice.stop(); keyHandler = null; window.scrollTo({ top: 0 });
          return startLectura(tema, two, n, total);
        }
      }
      if (d === 1 && activo && n < total) {
        const g = groupEndingAt(deck, i);
        if (g && !(state.cpDone || []).includes(g.start)) { Voice.stop(); state.cp = g; state.cpStep = null; keyHandler = null; window.scrollTo({ top: 0 }); render(); return; }
      }
      if (n >= 0 && n < total) { Voice.stop(); state.si = n; state.dir = d; keyHandler = null; window.scrollTo({ top: 0 }); render(); }
      else if (n === total) { Voice.stop(); state.fin = true; keyHandler = null; window.scrollTo({ top: 0 }); render(); }
    };
    app.querySelector("[data-close]").onclick = () => { const r = state.returnTo; state.backTo = null; state.returnTo = null; setView({ view: r || "home" }); };
    app.querySelector("[data-goto]")?.addEventListener("click", () => { const g = gotoTarget(s); if (!g) return; const back = { temaId: tema.id, si: i }; state.temaId = g.tema.id; openSlides(g.tema, g.k); state.backTo = back; render(); });
    app.querySelector("[data-back]")?.addEventListener("click", () => { const b = state.backTo; state.backTo = null; state.temaId = b.temaId; openSlides(temaById(b.temaId), b.si); });
    app.querySelectorAll("[data-index]").forEach(b => b.onclick = () => { state.index = !state.index; render(); });
    app.querySelector("[data-sinpaja]")?.addEventListener("click", () => {
      sinPaja = !sinPaja;
      try { localStorage.setItem(KEY("sinpaja"), sinPaja ? "1" : "0"); } catch { /* sin almacenamiento */ }
      toast(sinPaja ? (EU ? "✂️ Lastorik gabe: hitz gutxiago, datu berak" : "✂️ Sin paja: las mismas ideas en menos palabras") : (EU ? "Apunte osoa" : "Apunte completo"));
      render();
    });
    app.querySelector("[data-lectpreg]")?.addEventListener("click", () => {
      lectPreg = !lectPreg;
      try { localStorage.setItem(KEY("lectpreg"), lectPreg ? "1" : "0"); } catch { /* sin almacenamiento */ }
      toast(EU ? (lectPreg ? "🧠 Apartatu bakoitzaren amaieran, 2 galdera" : "Galderarik gabe irakurtzen") : (lectPreg ? "🧠 Al acabar cada apartado, 2 preguntas" : "Lectura sin preguntas"));
      render();
    });
    app.querySelector("[data-map-all]")?.addEventListener("click", () => { state.mapAll = !state.mapAll; render(); });
    { const tm = app.querySelector(".tree-map"), h = tm?.querySelector("li.here"); if (h && !state.mapAll) { const d = h.getBoundingClientRect().top - tm.getBoundingClientRect().top; if (d > tm.clientHeight * .6) tm.scrollTop = d - tm.clientHeight / 2; } }
    app.querySelector("[data-full]").onclick = togglePresent;
    app.querySelectorAll("[data-zoom-step]").forEach(b => b.onclick = () => setSlideZoom(Number(b.dataset.zoomStep)));
    app.querySelector("[data-replay]")?.addEventListener("click", () => {
      const mm = app.querySelector(".mindmap");
      mm.classList.remove("play"); void mm.offsetWidth; mm.classList.add("play");
      mindmapStart = Date.now();
      drawMindmap(app, true);
    });
    if (isCover) {
      mindmapStart = Date.now();
      requestAnimationFrame(() => drawMindmap(app, true));
      setTimeout(redrawMindmap, 500);
    }
    app.querySelectorAll("[data-jump]").forEach(b => b.onclick = () => { state.index = false; go(Number(b.dataset.jump) - i); });
    // (20/11/2026, Ander) la tira de apartados va en una fila: el apartado en el que estás, centrado a la vista
    { const row = app.querySelector(".sw-row"), on = row?.querySelector(".on");
      if (row && on) row.scrollLeft = on.offsetLeft - row.offsetLeft - (row.clientWidth - on.offsetWidth) / 2;
      const fade = () => row && row.classList.toggle("sw-l", row.scrollLeft > 4) | row.classList.toggle("sw-r", row.scrollLeft + row.clientWidth < row.scrollWidth - 4);
      row?.addEventListener("scroll", fade, { passive: true }); fade(); }
    app.querySelectorAll("[data-xref]").forEach(b => b.onclick = () => { const [tid, k] = b.dataset.xref.split(":"); peekSlide(tid, Number(k)); });
    app.querySelector("[data-prev]").onclick = () => go(-1);
    app.querySelector("[data-next]")?.addEventListener("click", () => go(1));
    app.querySelector("[data-resumen]")?.addEventListener("click", () => setView({ view: "resumen" }));
    app.querySelector("[data-bank]")?.addEventListener("click", () => {
      state.si = Math.min(i + 1, total - 1); state.dir = 1;
      startSession(tema, null, "study", bank, false, "mcq");
      if (state.view === "question") state.session.from = "slides";
    });
    bindNextTema();
    app.querySelector("[data-done]")?.addEventListener("click", () => { toast("¡Apuntes del tema leídos!"); confetti(); setView({ view: "home" }); });
    bindZoom();
    // en el móvil la tira va en una línea que se desliza: el apartado actual, centrado
    { const sw = app.querySelector(".slide-where"), on = sw?.querySelector(".on"); if (on && sw.scrollWidth > sw.clientWidth) sw.scrollLeft = on.offsetLeft - sw.offsetLeft - (sw.clientWidth - on.offsetWidth) / 2; }
    const wideImgs = [...app.querySelectorAll(".slide-body.can-wide .slide-imgs img")];
    const wide = () => {
      if (wideImgs.every(img => img.complete && img.naturalWidth >= 800 && img.naturalWidth >= img.naturalHeight * .9)) app.querySelector(".slide-body.can-wide")?.classList.add("img-wide");
    };
    wideImgs.forEach(img => { img.loading = "eager"; if (img.complete) wide(); else img.addEventListener("load", wide, { once: true }); });
    decorateSlide(tema, deck, i);
    const activeKey = bindActive(tema, deck, i);
    if (app.querySelector("[data-activo]")) app.querySelector("[data-activo]").onclick = () => { activo = !activo; try { localStorage.setItem(KEY("activo"), activo ? "1" : "0"); } catch { /* sin almacenamiento */ } toast(activo ? "🧠 Modo activo: lo importante sale tapado" : "Modo lectura"); render(); };
    bindSpeak(app, () => [
      { el: app.querySelector(".slide h2"), text: isSub ? `${head}. ${title}` : title },
      ...[...app.querySelectorAll(".slide-text > p, .slide-text li, .slide-text tr")].map(el => ({ el, text: el.innerText }))
    ], true);
    const card = app.querySelector(".slide");
    let x0 = null;
    card.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    card.addEventListener("touchend", e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
    });
    keyHandler = e => {
      if (activeKey(e)) { e.preventDefault(); return; }
      if (state.index && e.key === "Escape") { state.index = false; render(); return; }
      if (e.key === "m" || e.key === "M") { state.index = !state.index; render(); return; }
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === " ") { e.preventDefault(); app.querySelector("[data-speak]")?.click(); }
      if (e.key === "f" || e.key === "F") togglePresent();
      if (e.key === "+" || e.key === "=") setSlideZoom(1);
      if (e.key === "-") setSlideZoom(-1);
    };
  }

  const fullLabel = on => `<span class="long">${on ? "Salir de pantalla completa" : "Pantalla completa"}</span><span class="short">${on ? "⤡" : "⤢"}</span>`;
  // (24/11/2026) Ander: ocultar el cursor tras 1 s sin moverlo en pantalla completa para no tener que apartarlo al borde del Dock
  let cursorTimer = 0, lastCursorX = null, lastCursorY = null, lastKeyAt = 0;
  const cursorAutoActive = () => document.body.classList.contains("present") || !!document.fullscreenElement;
  function syncCursorIdle(arm = true, keepHidden = false) {
    clearTimeout(cursorTimer);
    const root = document.documentElement;
    if (!arm || !cursorAutoActive()) { root.classList.remove("cursor-idle"); return; }
    if (keepHidden && root.classList.contains("cursor-idle")) return;
    root.classList.remove("cursor-idle");
    cursorTimer = setTimeout(() => { if (cursorAutoActive()) root.classList.add("cursor-idle"); }, 1000);
  }
  document.addEventListener("keydown", () => { lastKeyAt = performance.now(); }, { passive: true, capture: true });
  document.addEventListener("pointermove", e => {
    if (e.pointerType === "touch") return;
    const prevX = lastCursorX, prevY = lastCursorY;
    lastCursorX = e.clientX;
    lastCursorY = e.clientY;
    if (!cursorAutoActive() || prevX === null) return;
    if (e.movementX === 0 && e.movementY === 0) return;
    const minMove = performance.now() - lastKeyAt < 250 ? 5 : 3;
    if (Math.abs(e.clientX - prevX) < minMove && Math.abs(e.clientY - prevY) < minMove) return;
    syncCursorIdle(true);
  }, { passive: true });
  document.addEventListener("pointerdown", e => {
    if (e.pointerType === "touch") return;
    lastCursorX = e.clientX;
    lastCursorY = e.clientY;
    if (cursorAutoActive()) syncCursorIdle(true);
  }, { passive: true });
  addEventListener("blur", () => syncCursorIdle(false));

  function setPresent(on) {
    document.body.classList.toggle("present", on);
    const btn = app.querySelector("[data-full]");
    if (btn) btn.innerHTML = fullLabel(on);
    syncCursorIdle(on, true);
  }
  function togglePresent() {
    const on = !document.body.classList.contains("present");
    setPresent(on);
    if (on) document.documentElement.requestFullscreen?.().catch(() => { /* iPhone: solo modo sin cabecera */ });
    else if (document.fullscreenElement) document.exitFullscreen?.();
  }
  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement) setPresent(false);
    else syncCursorIdle(true, true);
    if (state.view === "slides") setTimeout(() => redrawMindmap(), 120);
  });
  const redrawMindmap = () => drawMindmap(app, !!app.querySelector(".mindmap.play") && Date.now() - mindmapStart < 1500);
  let mindmapStart = 0;
  let resizeTimer = 0;
  addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { if (state.view === "slides") redrawMindmap(); }, 150); });

  // ---------- Modo activo de las diapositivas ----------
  // Tapa lo importante (subrayado, cifras, negritas, celdas de tablas y tus datos), enseña primero la foto
  // y al acabar cada apartado pide un resumen y 2-3 preguntas sacadas del propio texto que no se repiten.
  // progress.tapar / progress.sq = { clave: { ok, ko, l: último (1 bien · 0 mal), t } } · progress.resumen = { clave: { p, t } }
  let activo = false;
  // (21/11/2026) Ander: preguntas al leer. Al pasar de un apartado al siguiente, 2 preguntas test del banco sobre lo que acabas
  // de leer, dentro de las diapositivas (cuentan como práctica normal). Interruptor 🧠 arriba; encendido por defecto.
  // «Sin paja» (23/11/2026): window.ESTUDIO_CORTO["temaId|40 primeros caracteres del bloque sin **"] = texto corto ("" = se quita)
  let sinPaja = false;
  try { sinPaja = localStorage.getItem(KEY("sinpaja")) === "1"; } catch { /* sin almacenamiento */ }
  const cortoKey = (tema, x) => tema.id + "|" + String(x || "").replace(/\*\*/g, "").trim().slice(0, 40);
  const temaCorto = tema => { const C = window.ESTUDIO_CORTO; if (!C) return false; const p = tema.id + "|"; for (const k in C) if (k.startsWith(p)) return true; return false; };
  function cortoSlide(tema, s) {
    const C = window.ESTUDIO_CORTO;
    if (!s.blocks?.some(b => b.x && cortoKey(tema, b.x) in C)) return s;
    const blocks = s.blocks.flatMap(b => { const k = b.x && cortoKey(tema, b.x); return !k || !(k in C) ? [b] : C[k] ? [{ ...b, x: C[k] }] : []; });
    return { ...s, blocks };
  }
  let lectPreg = true;
  try { lectPreg = localStorage.getItem(KEY("lectpreg")) !== "0"; } catch { /* sin almacenamiento */ }
  function startLectura(tema, items, n, total) {
    startSession(tema, null, "study", items, false, "mcq");
    const s = state.view === "question" && state.session;
    if (!s) return;
    s.queue = s.queue.map(it => ({ ...it, mode: "mcq" }));
    items.forEach(it => s.requeued.add(it.id));   // sin repetirla aquí: lo fallado vuelve en el repaso
    s.from = "slides";
    s.lectura = { si: Math.min(n, total - 1), fin: n >= total };
    render();
  }
  // (15/11) Modo activo retirado por Ander: siempre apagado
  const hashStr = x => { let h = 7; for (const c of String(x)) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); };
  const known = r => !!r && (r.ok || 0) >= 2 && r.l === 1;
  const plainTxt = x => String(x || "").replace(/\*\*/g, "").replace(/[①-⑮]/g, "").replace(/\s+/g, " ").trim();
  const slideKey = (tema, s) => `${tema.id}|${s.n || "0"}|${s.part?.[0] || 1}`;
  const slideTitle = s => niceTitle(s.sub?.length ? s.sub[s.sub.length - 1] : s.h).title;
  function recordTry(store, key, ok) {
    progress[store] = progress[store] || {};
    const r = progress[store][key] || { ok: 0, ko: 0 };
    progress[store][key] = { ok: (r.ok || 0) + (ok ? 1 : 0), ko: (r.ko || 0) + (ok ? 0 : 1), l: ok ? 1 : 0, t: Date.now() };
    SlideClock.tally(ok);
    save();
  }
  const pctOf = c => c && c.ok + c.ko ? Math.round(c.ok / (c.ok + c.ko) * 100) : null;
  const rondaLi = (r, k) => `<li class="${r.f ? "" : "open"}"><b>Ronda ${k + 1}</b> · ${fmtTime(r.s)} · ${r.f ? (r.f === r.i ? fmtDay(r.i) : `${fmtDay(r.i)} – ${fmtDay(r.f)}`) : `desde ${fmtDay(r.i)}, en curso`}${pctOf(r.cz) !== null ? ` · 🧠 recuerdas el ${pctOf(r.cz)}%` : ""}</li>`;

  // Lo que se puede tapar en una diapositiva (sin anidar: si uno está dentro de otro, vale el de fuera)
  function czCandidates(root) {
    const els = [...root.querySelectorAll(".slide-text mark.mk, .slide-text strong, .slide-text td:not(:first-child), .slide-text .mk-u, .slide-text .kw-auto")]
      .filter(el => { const t = el.textContent.trim(); return t.length >= 2 && t.length <= 70 && !el.closest(".slide-ans"); });
    return els.filter(el => !els.some(o => o !== el && o.contains(el)));
  }
  // Tus datos guardados se ven subrayados en lila en su diapositiva
  function markDatos(root, tema) {
    const text = root.querySelector(".slide-text");
    if (!text) return;
    for (const d of datosOf(tema.id)) {
      const needle = d.a.trim();
      if (needle.length < 2) continue;
      const walker = document.createTreeWalker(text, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        if (node.parentElement.closest(".mk-u")) continue;
        const at = node.data.indexOf(needle);
        if (at < 0) continue;
        const range = document.createRange();
        range.setStart(node, at); range.setEnd(node, at + needle.length);
        const span = document.createElement("span");
        span.className = "mk-u"; span.title = "Lo tienes en Mis datos";
        range.surroundContents(span);
        break;
      }
    }
  }
  // En las líneas sin nada subrayado también se tapa algo: lo que va tras «:» o la palabra más larga que no esté en el título
  const STOP = new Set(["tambien", "ademas", "cuando", "aunque", "porque", "durante", "entre", "puede", "pueden", "siempre", "general", "generalmente", "normalmente", "importante", "ejemplo", "mientras", "despues", "mediante", "tienen", "dentro", "frecuente"]);
  function wrapText(el, needle, cls) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const at = node.data.indexOf(needle);
      if (at < 0) continue;
      const range = document.createRange();
      range.setStart(node, at); range.setEnd(node, at + needle.length);
      const span = document.createElement("span");
      span.className = cls;
      range.surroundContents(span);
      return span;
    }
    return null;
  }
  function autoTargets(box, title) {
    const titleWords = new Set(norm(title).split(" "));
    for (const el of box.querySelectorAll(".slide-text > ul > li, .slide-text > p:not(.slide-warn)")) {
      if (el.querySelector("mark.mk, strong, .mk-u")) continue;
      const text = el.textContent.trim();
      const colon = text.match(/^[^:]{2,60}:\s*(.{2,60}?)\s*\.?$/);
      if (colon && !titleWords.has(norm(colon[1]))) { wrapText(el, colon[1], "kw-auto"); continue; }
      const words = (text.match(/[\p{L}][\p{L}-]{5,}/gu) || []).filter(w => !titleWords.has(norm(w)) && !STOP.has(norm(w)));
      if (words.length) wrapText(el, words.sort((a, b) => b.length - a.length)[0], "kw-auto");
    }
  }
  function decorateSlide(tema, deck, i) {
    const s = deck.slides[i];
    const box = app.querySelector(".slide");
    if (!box) return;
    markDatos(box, tema);
    if (!activo || !s.n) return;
    autoTargets(box, slideTitle(s));
    const base = slideKey(tema, s);
    const roundNo = rondasOf(tema.id).length;
    const tries = progress.tapar || {};
    const pool = czCandidates(box).map(el => ({ el, key: `${base}|${norm(el.textContent)}`, user: el.classList.contains("mk-u") }))
      .filter(c => !known(tries[c.key]));
    const score = c => (c.user ? 100 : 0) + (tries[c.key]?.l === 0 ? 50 : 0) + (c.el.classList.contains("kw-auto") ? 0 : 20) + hashStr(`${c.key}|${roundNo}|${todayKey()}`) % 40;
    pool.sort((a, b) => score(b) - score(a)).slice(0, 6).forEach(c => {
      c.el.classList.add("cz"); c.el.dataset.cz = c.key; c.el.tabIndex = 0;
      c.el.title = "Tócalo para destapar";
    });
    // Foto primero: el texto se tapa hasta que pienses qué ves
    const fotoKey = `${base}|foto`;
    const txt = box.querySelector(".slide-text");
    if (s.imgs.length && txt && txt.textContent.trim() && !(state.unveiled || []).includes(i) && !known(tries[fotoKey])) {
      txt.classList.add("veiled");
      // El título suele ser la respuesta («En nidos»): también se tapa hasta ver el texto
      const h2 = box.querySelector("h2");
      if (h2) { h2.dataset.title = h2.textContent; h2.textContent = "¿Qué es?"; h2.classList.add("title-veiled"); }
      box.querySelector(".slide-note")?.classList.add("hidden-note");
      txt.insertAdjacentHTML("afterbegin", `<div class="veil"><b>📷 Primero la foto</b><span>¿Qué es o qué patrón ves? Piénsalo (o dilo en voz alta) y luego mira el texto.</span><button class="btn primary" type="button" data-unveil>Ver el texto ↵</button></div>`);
    }
    const count = box.querySelectorAll(".cz").length;
    const chip = app.querySelector("[data-cz-count]");
    if (chip) { chip.innerHTML = `🧠 ${count}<span class="long"> ${count === 1 ? "tapado" : "tapados"}</span>`; chip.title = `${count} cosas tapadas en esta diapositiva`; }
  }
  function bindActive(tema, deck, i) {
    const s = deck.slides[i];
    const grader = (el, key, store = "tapar") => {
      if (el.querySelector(".cz-g") || el.dataset.graded) return;
      el.insertAdjacentHTML(el.matches(".slide-text") ? "afterbegin" : "beforeend", `<span class="cz-g" contenteditable="false"><button type="button" data-g="1" title="Lo sabía (1)">✓</button><button type="button" data-g="0" title="No lo sabía (2)">✗</button></span>`);
      el.querySelectorAll(".cz-g button").forEach(b => b.onclick = e => {
        e.stopPropagation();
        const ok = b.dataset.g === "1";
        recordTry(store, key, ok);
        el.dataset.graded = "1";
        el.classList.add(ok ? "cz-ok" : "cz-ko");
        el.querySelector(".cz-g")?.remove();
        lastShown = null;
      });
      lastShown = el;
    };
    let lastShown = null;
    const reveal = el => { el.classList.add("shown"); grader(el, el.dataset.cz); };
    app.querySelectorAll(".cz").forEach(el => el.addEventListener("click", e => { if (el.classList.contains("shown")) return; e.preventDefault(); reveal(el); }));
    const unveil = () => {
      const txt = app.querySelector(".slide-text.veiled");
      if (!txt) return false;
      state.unveiled = [...(state.unveiled || []), i];
      txt.classList.remove("veiled");
      txt.querySelector(".veil")?.remove();
      const h2 = app.querySelector(".slide h2.title-veiled");
      if (h2) { h2.textContent = h2.dataset.title; h2.classList.remove("title-veiled"); }
      app.querySelector(".slide .hidden-note")?.classList.remove("hidden-note");
      txt.insertAdjacentHTML("afterbegin", `<p class="veil-ask">¿Habías acertado lo que era? <span class="cz-g"><button type="button" data-g="1">✓ Sí</button><button type="button" data-g="0">✗ No</button></span></p>`);
      txt.querySelectorAll(".veil-ask button").forEach(b => b.onclick = () => { recordTry("tapar", `${slideKey(tema, s)}|foto`, b.dataset.g === "1"); txt.querySelector(".veil-ask")?.remove(); });
      return true;
    };
    app.querySelector("[data-unveil]")?.addEventListener("click", unveil);
    return e => {
      if (!activo) return false;
      if (e.key === "Enter") {
        if (unveil()) return true;
        const next = app.querySelector(".cz:not(.shown)");
        if (next) { reveal(next); next.scrollIntoView({ block: "nearest" }); return true; }
      }
      if ((e.key === "1" || e.key === "2") && lastShown) { lastShown.querySelector(`.cz-g [data-g="${e.key === "1" ? 1 : 0}"]`)?.click(); return true; }
      return false;
    };
  }

  // Apartados para los repasos: por número de dos niveles (5.2), juntando los de menos de 3 diapositivas
  const groupCache = new WeakMap();
  function groupsOf(deck) {
    if (groupCache.has(deck)) return groupCache.get(deck);
    const key = s => s.n.split(".").slice(0, 2).join(".");
    const raw = [];
    deck.slides.forEach((s, k) => {
      if (!s.n) return;
      const g = raw[raw.length - 1];
      if (g && g.key === key(s)) g.end = k; else raw.push({ key: key(s), start: k, end: k });
    });
    // Los apartados largos (más de 10 diapositivas) se parten por subtítulos en bloques de 4 a 8
    const split = [];
    for (const g of raw) {
      if (g.end - g.start + 1 <= 10) { split.push(g); continue; }
      let cur = null;
      for (let k = g.start; k <= g.end; k++) {
        const h = slideTitle(deck.slides[k]);
        const size = cur ? cur.end - cur.start + 1 : 0;
        if (cur && (h === cur.lastH || size < 4) && size < 8) { cur.end = k; cur.lastH = h; if (!cur.titles.includes(h)) cur.titles.push(h); cur.title = cur.titles.slice(0, 3).join(", ") + (cur.titles.length > 3 ? "…" : ""); continue; }
        cur = { key: `${g.key}@${k}`, start: k, end: k, lastH: h, title: h, titles: [h] };
        split.push(cur);
      }
    }
    const out = [];
    for (const g of split) {
      const prev = out[out.length - 1];
      if (prev && prev.end - prev.start + 1 < 3) { prev.end = g.end; prev.key += "+" + g.key; } else out.push({ ...g });
    }
    for (const g of out) {
      if (g.title) continue;
      const first = g.key.split("+")[0];
      const o = deck.outline?.find(x => x.n === first);
      g.title = niceTitle(o ? o.h : deck.slides[g.start].h).title;
    }
    groupCache.set(deck, out);
    return out;
  }
  // Preguntas del banco que tratan de lo leído en el apartado: fichas cuyo nombre sale en sus diapositivas
  // (26/11/2026) Ander: «a veces son muy fáciles». Al leer: 1) primero las de examen que han caído en ese apartado (caidoQ de
  // las diapositivas) y las trampa; 2) fuera las que ya has acertado 2 veces; 3) fuera las que se delatan solas (dos opciones,
  // la buena mucho más larga que las demás, o la buena repite palabras del enunciado y ninguna falsa lo hace).
  const lqDominada = it => (progress.items[it.id]?.ok || 0) >= 2;
  function lqCantada(it) {
    if (it.pair || it.type === "photo") return true;
    let o;
    try { o = optionsFor(it); } catch { return false; }
    if (!o || o.length < 3) return true;
    const right = o.find(x => x.ok), wrongs = o.filter(x => !x.ok);
    if (!right || !wrongs.length) return true;
    // falsas sacadas de otras enfermedades u otros apartados (erisipela en una pregunta de audiometría): se descartan solas
    if (it.type === "field" && wrongs.some(x => x.ficha && !it.fam.fichas.includes(x.ficha))) return true;
    const L = x => plain(x.text).length, mx = Math.max(...wrongs.map(L));
    if (L(right) > 25 && L(right) > 1.45 * mx) return true;
    const qw = new Set(norm(it.q || "").split(" ").filter(w => w.length >= 5).map(w => w.slice(0, 6)));
    const shared = x => norm(x.text).split(" ").filter(w => w.length >= 5 && qw.has(w.slice(0, 6))).length;
    return shared(right) >= 2 && wrongs.every(x => !shared(x));
  }
  const lqExamen = (deck, g, avoid) => [...new Set(deck.slides.slice(g.start, g.end + 1).flatMap(x => x.caidoQ || []))]
    .map(pasadoItem).filter(it => it && !it.fuera && !avoid?.(it) && !lqDominada(it));
  function bankFor(tema, deck, g, avoid = null) {
    const exQ = lqExamen(deck, g, avoid);
    // Sin fichas (CFG.noFichas): cada pregunta sabe de qué apartado sale (5.º elemento de datos)
    if (CFG.noFichas) {
      const ns = new Set(deck.slides.slice(g.start, g.end + 1).map(x => x.n));
      const seed = todayKey() + g.start;
      const pool = exQ.concat(itemsOfTema(tema).filter(it => it.type === "qa" && ns.has(it.sn) && !avoid?.(it) && !lqDominada(it) && !lqCantada(it))
        .sort((a, b) => (b.trampa ? 1 : 0) - (a.trampa ? 1 : 0) || level(a.id) - level(b.id) || hashStr(a.id + seed) - hashStr(b.id + seed)));
      return pool.length >= (avoid ? 1 : 2) ? pool.slice(0, 3) : null;
    }
    let text = " ";
    for (let k = g.start; k <= g.end; k++) { const x = deck.slides[k]; text += norm([x.h, ...(x.sub || []), ...x.blocks.map(b => b.x || (b.rows || []).flat().join(" "))].join(" ")) + " "; }
    const name = f => norm(String(f.nombre || "").replace(/\s*\(.*?\)/g, ""));
    const hit = n => n.length >= 5 && text.includes(` ${n} `);
    // (21/11/2026) Primero lo de la enfermedad que estás leyendo (su familia = el título del bloque) y lo que coincide con los títulos
    // del apartado (Etiologia, Ekokardiograma…); que una enfermedad solo salga nombrada en el texto pesa menos.
    const secs = new Set(), heads = new Set();
    for (let k = g.start; k <= g.end; k++) { const x = deck.slides[k]; secs.add(norm(x.sec || "")); for (const t of [x.h, ...(x.sub || [])]) norm(t || "").split(" ").forEach(w => w.length >= 5 && heads.add(w.slice(0, 6))); }
    // por raíz (6 letras): «Eskuineko balbulopatiak» = «ESKUIN BALBULOPATIAK», «trikuspidea» = «trikuspideoa»
    const raiz = x => norm(x).split(" ").filter(w => w.length >= 4).map(w => w.slice(0, 6));
    const secR = [...secs].map(x => new Set(raiz(x)));
    // 2: el título del bloque entero está en su nombre («Gutxiegitasun mitrala» ⊂ «Gutxiegitasun mitralaren etiologia»); 1: su nombre cabe en el título («Gutxiegitasunak»)
    const secFit = it => Math.max(0, ...[it.fam.nombre, it.f?.nombre].map(n => { const r = n ? raiz(n) : []; if (!r.length) return 0; const R = new Set(r); return secR.some(S => S.size && [...S].every(w => R.has(w))) ? 2 : secR.some(S => r.every(w => S.has(w))) ? 1 : 0; }));
    const ofSec = it => secFit(it) > 0;
    // (26/11) también las de dato y trampa del apartado cuyo enunciado habla de lo leído (2+ palabras del texto), aunque no nombren la ficha;
    // fuera «¿Qué es?» por nombre (identify): acabas de leer el título y se acierta sin pensar
    const txtR = new Set(text.split(" ").filter(w => w.length >= 5).map(w => w.slice(0, 6)));
    const enTexto = it => norm(it.q).split(" ").filter(w => w.length >= 5 && txtR.has(w.slice(0, 6))).length >= 2;
    const items = itemsOfTema(tema).filter(it => it.type !== "photo" && it.type !== "case" && it.type !== "identify" && !it.kasu && (it.type === "qa" ? it.fam.fichas.some(f => hit(name(f)) && ` ${norm(it.q)} `.includes(` ${name(f)} `)) || ofSec(it) && (heads.size && norm(it.q).split(" ").some(w => w.length >= 5 && heads.has(w.slice(0, 6))) || !it.n && enTexto(it)) : hit(name(it.f)) || ofSec(it)));
    const keep = items.filter(it => !avoid?.(it) && !lqDominada(it) && !lqCantada(it));
    if (keep.length + exQ.length < (avoid ? 1 : 2)) return null;
    items.splice(0, items.length, ...keep);
    const seed = todayKey() + g.start;
    const score = it => (it.trampa ? 8 : it.type === "qa" ? 5 : 0) + secFit(it) * 2 + (it.f?.nombre ? norm(it.f.nombre).split(" ").filter(w => w.length >= 5 && heads.has(w.slice(0, 6))).length * 2 : 0) + (it.type !== "qa" && hit(name(it.f)) ? 1 : 0);
    const pick = [...items].sort((a, b) => score(b) - score(a) || level(a.id) - level(b.id) || hashStr(a.id + seed) - hashStr(b.id + seed));
    const out = exQ.slice(0, 2);
    for (const it of pick) { if (out.length >= 3) break; if (out.filter(x => x.f.nombre === it.f.nombre).length < 2) out.push(it); }
    return out;
  }
  const groupEndingAt = (deck, i) => groupsOf(deck).find(g => g.end === i && g.end - g.start + 1 >= 3) || null;

  // Términos de la diapositiva (subrayados y negritas) a partir del texto del apunte
  const termCache = {};
  function termsIn(text, tema) {
    const box = document.createElement("div");
    box.innerHTML = slideRich(text, tema);
    return [...box.querySelectorAll("mark.mk, strong")].map(el => el.textContent.trim()).filter(t => t.length >= 2 && t.length <= 60);
  }
  function termPool(tema, deck) {
    if (termCache[tema.id]) return termCache[tema.id];
    const pool = { num: new Set(), term: new Set() };
    for (const s of deck.slides) for (const b of s.blocks) if (b.x) for (const t of termsIn(b.x, tema)) pool[/^\W*\d/.test(t) ? "num" : "term"].add(t);
    return (termCache[tema.id] = { num: [...pool.num], term: [...pool.term] });
  }
  const pickSome = (list, n, seed) => [...list].sort((a, b) => hashStr(a + seed) - hashStr(b + seed)).slice(0, n);
  function cpQuestions(tema, deck, g) {
    const pool = termPool(tema, deck);
    const qs = [];
    const photoTitles = [...new Set(deck.slides.filter(s => s.n && s.imgs.length).map(slideTitle))];
    for (let k = g.start; k <= g.end; k++) {
      const s = deck.slides[k], title = slideTitle(s);
      for (const b of s.blocks) {
        if (b.t === "table" && b.rows.length > 2 && b.rows[0].length > 1 && !b.lista) {  // lista: columnas = grupos, sin filas que preguntar
          for (let r = 1; r < b.rows.length; r++) for (let c = 1; c < b.rows[r].length; c++) {
            const ans = plainTxt(b.rows[r][c]);
            if (!ans || ans.length > 90) continue;
            const others = [...new Set(b.rows.slice(1).map(row => plainTxt(row[c])).filter(x => x && norm(x) !== norm(ans)))];
            if (others.length < 2) continue;
            qs.push({ type: "tabla", title, q: `${plainTxt(b.rows[r][0])} → ${plainTxt(b.rows[0][c])}`, ans, wrong: pickSome(others, 3, ans) });
          }
        } else if (b.x && b.t !== "ans") {
          const sentence = plainTxt(b.x);
          if (sentence.length < 25 || sentence.length > 320) continue;
          for (const term of termsIn(b.x, tema)) {
            const at = sentence.toLowerCase().indexOf(term.toLowerCase());
            if (at < 0) continue;
            const kind = /^\W*\d/.test(term) ? "num" : "term";
            const wrong = pickSome(pool[kind].filter(x => norm(x) !== norm(term) && !norm(sentence).includes(norm(x))), 3, term);
            if (wrong.length < 2) continue;
            qs.push({ type: kind === "num" ? "cifra" : "hueco", title, q: `${sentence.slice(0, at)}_____${sentence.slice(at + term.length)}`, ans: term, wrong });
          }
        }
      }
      if (s.imgs.length && photoTitles.length >= 3) {
        qs.push({ type: "foto", title, img: s.imgs[0], q: "¿De qué apartado es esta foto?", ans: title, wrong: pickSome(photoTitles.filter(x => x !== title), 3, s.imgs[0]) });
      }
    }
    const tries = progress.sq || {};
    for (const x of qs) x.key = `${tema.id}|q|${norm(x.q).slice(0, 90)}|${norm(x.ans)}`;
    // Primero las nunca vistas, luego las falladas y luego las más antiguas; nunca las que ya dominas
    const rank = x => { const r = tries[x.key]; return !r ? 0 : r.l === 0 ? 1 : 2 + (r.t || 0) / 1e13; };
    const fresh = qs.filter(x => !known(tries[x.key])).sort((a, b) => rank(a) - rank(b) || hashStr(a.key + todayKey()) - hashStr(b.key + todayKey()));
    const out = [], perType = {};
    for (const x of fresh) {
      if (out.some(y => y.key === x.key) || (perType[x.type] || 0) >= 2) continue;
      out.push(x); perType[x.type] = (perType[x.type] || 0) + 1;
      if (out.length === 3) break;
    }
    return out;
  }
  // Palabras clave del apartado para corregir el resumen
  function cpKeywords(tema, deck, g) {
    const count = new Map();
    for (let k = g.start; k <= g.end; k++) for (const b of deck.slides[k].blocks) if (b.x) for (const t of termsIn(b.x, tema)) {
      if (/^\W*\d/.test(t) || t.length > 32 || t.split(/\s+/).length > 4 || /^(de|del|la|el|los|las|en|y|con|por|para|un|una)\s/i.test(t)) continue;
      const n = norm(t);
      count.set(n, { t, c: (count.get(n)?.c || 0) + 1 });
    }
    for (const d of datosOf(tema.id)) if (d.k >= g.start && d.k <= g.end) count.set(norm(d.a), { t: d.a, c: 99 });
    return [...count.values()].sort((a, b) => b.c - a.c).slice(0, 12).map(x => x.t);
  }
  // Vale con la raíz de la mayoría de las palabras (agresivo ≈ agresividad, patrones ≈ patrón)
  function kwFound(kw, text) {
    const words = norm(kw).split(" ").filter(w => w.length >= 4 && !STOP.has(w));
    const t = norm(text);
    if (!words.length) return t.includes(norm(kw));
    const hits = words.filter(w => t.includes(w.slice(0, Math.min(w.length, Math.max(4, w.length - 3))))).length;
    return hits / words.length >= .6;
  }

  function renderCheckpoint(tema, deck) {
    const g = state.cp;
    const cp = state.cpStep || { step: "sum" };
    const done = () => {
      state.cpDone = [...(state.cpDone || []), g.start];
      state.cp = null; state.cpStep = null;
      state.si = Math.min(g.end + 1, deck.slides.length - 1); state.dir = 1;
      render();
    };
    let body = "";
    if (cp.step === "sum") {
      body = `<h2>Resúmelo tú</h2>
        <p class="muted">Sin mirar: escribe o dicta en una o dos frases lo que recuerdas de <b>${esc(g.title)}</b>. Luego te digo qué palabras clave te has dejado.</p>
        <textarea class="cp-text" data-sum rows="4" placeholder="Lo importante de este apartado es…">${esc(cp.text || "")}</textarea>
        <div data-sum-out>${cp.out || ""}</div>
        <div class="cp-actions">
          ${window.SpeechRecognition || window.webkitSpeechRecognition ? `<button class="btn ghost" type="button" data-mic>🎤 Dictar</button>` : ""}
          <button class="btn ghost" type="button" data-skip>Saltar</button>
          <button class="btn primary" type="button" data-check>${cp.out ? "Siguiente →" : "Comprobar"}</button>
        </div>`;
    } else {
      const q = cp.qs[cp.k];
      const opts = [q.ans, ...q.wrong].sort((a, b) => hashStr(a + q.key) - hashStr(b + q.key));
      body = `<h2>Pregunta ${cp.k + 1} de ${cp.qs.length}</h2>
        ${q.type === "foto" ? "" : `<p class="cp-from">De «${esc(q.title)}»</p>`}
        ${q.img ? `<img class="cp-img" src="${q.img}" alt="Foto del apunte" data-zoom>` : ""}
        <p class="cp-q">${esc(q.q).replace("_____", `<span class="cp-blank">${cp.picked != null ? esc(q.ans) : "_____"}</span>`)}</p>
        <div class="opts">${opts.map((o, k) => `<button class="opt static ${cp.picked == null ? "" : o === q.ans ? "ok" : k === cp.picked ? "ko" : "dim"}" type="button" data-o="${k}" ${cp.picked == null ? "" : "disabled"}><span class="k">${k + 1}</span><span>${esc(o)}</span></button>`).join("")}</div>
        ${cp.picked != null ? `<div class="cp-actions"><button class="btn primary" type="button" data-nextq>${cp.k + 1 < cp.qs.length ? "Siguiente pregunta →" : "Seguir con las diapositivas →"}</button></div>` : ""}`;
      cp.opts = opts;
    }
    app.innerHTML = `
      <div class="q-top">
        <button class="q-close" type="button" data-close aria-label="Cerrar">×</button>
        <div class="bar"><i style="--w:${Math.round((g.end + 1) / deck.slides.length * 100)}%"></i></div>
        <span class="mode">Repaso del apartado</span>
        <button class="tool" type="button" data-skip-all>Saltar repaso</button>
      </div>
      <article class="slide cp-card enter">
        <span class="kicker">🧠 Modo activo · ${esc(g.title)}</span>
        ${body}
      </article>`;
    app.querySelector("[data-close]").onclick = () => setView({ view: "home" });
    app.querySelector("[data-skip-all]").onclick = done;
    bindZoom();
    const goQuestions = () => {
      const qs = cpQuestions(tema, deck, g);
      if (!qs.length) return done();
      state.cpStep = { step: "q", qs, k: 0, picked: null };
      render();
    };
    if (cp.step === "sum") {
      const ta = app.querySelector("[data-sum]");
      ta.focus();
      ta.oninput = () => { cp.text = ta.value; state.cpStep = cp; };
      app.querySelector("[data-skip]").onclick = goQuestions;
      app.querySelector("[data-check]").onclick = () => {
        if (cp.out) return goQuestions();
        const kws = cpKeywords(tema, deck, g);
        const text = ta.value;
        if (!text.trim()) { ta.focus(); toast("Escribe algo antes de comprobar (o pulsa Saltar)."); return; }
        const found = kws.filter(k => kwFound(k, text)), missing = kws.filter(k => !found.includes(k));
        const p = kws.length ? Math.round(found.length / kws.length * 100) : 100;
        progress.resumen = progress.resumen || {};
        progress.resumen[`${tema.id}|${g.key}`] = { p, t: Date.now() };
        save();
        cp.text = text;
        cp.out = `<div class="cp-out"><b>${p}% de las palabras clave</b>${found.length ? `<div class="cp-kws">${found.map(k => `<span class="ok">✓ ${esc(k)}</span>`).join("")}</div>` : ""}${missing.length ? `<p class="muted">Te has dejado:</p><div class="cp-kws">${missing.map(k => `<span class="ko">${esc(k)}</span>`).join("")}</div>` : ""}</div>`;
        state.cpStep = cp;
        render();
      };
      const mic = app.querySelector("[data-mic]");
      if (mic) mic.onclick = () => {
        const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
        const rec = new Rec();
        rec.lang = "es-ES"; rec.interimResults = false;
        mic.textContent = "🎤 Escuchando…"; mic.disabled = true;
        rec.onresult = e => { ta.value = `${ta.value ? ta.value + " " : ""}${[...e.results].map(r => r[0].transcript).join(" ")}`; cp.text = ta.value; };
        rec.onend = () => { mic.textContent = "🎤 Dictar"; mic.disabled = false; };
        rec.onerror = () => toast("No se ha podido usar el micrófono.");
        rec.start();
      };
      keyHandler = e => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) app.querySelector("[data-check]").click(); };
    } else {
      const q = cp.qs[cp.k];
      const choose = k => {
        if (cp.picked != null) return;
        cp.picked = k;
        progress.sq = progress.sq || {};
        recordTry("sq", q.key, cp.opts[k] === q.ans);
        render();
      };
      app.querySelectorAll("[data-o]").forEach(b => b.onclick = () => choose(Number(b.dataset.o)));
      const nextQ = () => { if (cp.k + 1 < cp.qs.length) { state.cpStep = { ...cp, k: cp.k + 1, picked: null }; render(); } else done(); };
      app.querySelector("[data-nextq]")?.addEventListener("click", nextQ);
      keyHandler = e => {
        const k = Number(e.key) - 1;
        if (cp.picked == null && k >= 0 && k < cp.opts.length) choose(k);
        else if (cp.picked != null && (e.key === "Enter" || e.key === "ArrowRight")) nextQ();
      };
    }
  }

  // ---------- Mis datos: frases que guardas de las diapositivas, con repaso tipo Anki ----------
  // progress.datos = { id: { id, tema, k: diapositiva, h: título, q, a, c: creado, due, iv: días, n, ok, ko, t, del } }
  const DATO_IVS = [[0, "Otra vez", "10 min"], [1, "1 día", ""], [2, "2 días", ""], [3, "3 días", ""], [7, "1 semana", ""], [30, "1 mes", ""]];
  const datosAll = () => Object.values(progress.datos || {}).filter(d => d && !d.del);
  const datosOf = id => datosAll().filter(d => d.tema === id);
  const datosDue = id => datosAll().filter(d => (!id || d.tema === id) && d.due <= Date.now());
  let datoDialog = null;
  function openDatoDialog(sel, ctx, tema, k, title) {
    if (!datoDialog) {
      datoDialog = document.createElement("dialog");
      datoDialog.className = "cloud-dialog dato-dialog";
      document.body.append(datoDialog);
    }
    const q = ctx && ctx !== sel && ctx.includes(sel) ? ctx.replace(sel, "_____") : `${title}: _____`;
    datoDialog.innerHTML = `<form method="dialog" class="dato-form">
      <button class="q-close dialog-x" type="button" data-x aria-label="Cerrar">×</button>
      <span class="kicker">🧷 Nuevo dato · Tema ${esc(tema.etiqueta)} · ${esc(title)}</span>
      <label>Pregunta<textarea name="q" rows="3">${esc(q)}</textarea></label>
      <label>Respuesta<textarea name="a" rows="2">${esc(sel)}</textarea></label>
      <span class="lab">Primer repaso</span>
      <div class="iv-chips">${[[1, "Mañana"], [2, "2 días"], [3, "3 días"], [7, "1 semana"]].map(([d, l], j) => `<label><input type="radio" name="iv" value="${d}" ${j === 0 ? "checked" : ""}><span>${l}</span></label>`).join("")}</div>
      <div class="cp-actions"><button class="btn ghost" type="button" data-x>Cancelar</button><button class="btn primary" type="submit">Guardar en Mis datos</button></div>
    </form>`;
    datoDialog.querySelectorAll("[data-x]").forEach(b => b.onclick = () => datoDialog.close());
    datoDialog.querySelector("form").onsubmit = e => {
      e.preventDefault();
      const f = e.target;
      const a = f.a.value.trim(), qq = f.q.value.trim();
      if (!a || !qq) { toast("Pon pregunta y respuesta."); return; }
      const iv = Number(f.iv.value) || 1;
      const id = "d" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      progress.datos = progress.datos || {};
      progress.datos[id] = { id, tema: tema.id, k, h: title, q: qq, a, c: Date.now(), due: Date.now() + iv * DAY, iv, n: 0, ok: 0, ko: 0, t: Date.now() };
      save();
      datoDialog.close();
      getSelection()?.removeAllRanges();
      toast(`🧷 Guardado en Mis datos · repaso ${iv === 1 ? "mañana" : `en ${iv} días`}`);
      if (state.view === "slides") render();
    };
    datoDialog.showModal();
    datoDialog.querySelector("textarea[name=a]").focus();
  }
  // Al seleccionar texto en una diapositiva aparece «Guardar dato»
  const selBtn = document.createElement("button");
  selBtn.type = "button"; selBtn.className = "sel-save"; selBtn.hidden = true;
  selBtn.textContent = "🧷 Guardar en Mis datos";
  document.body.append(selBtn);
  let selInfo = null;
  function checkSelection() {
    const sel = getSelection();
    const txt = sel?.toString().replace(/\s+/g, " ").trim() || "";
    const node = sel?.rangeCount ? sel.getRangeAt(0).commonAncestorContainer : null;
    const el = node && (node.nodeType === 1 ? node : node.parentElement);
    if (state.view !== "slides" || txt.length < 2 || txt.length > 300 || !el?.closest(".slide .slide-text, .slide h2")) { selBtn.hidden = true; selInfo = null; return; }
    const block = el.closest("li, p, td, th, h2") || el;
    const tema = temaById(state.temaId), deck = window.ESTUDIO.diapos[tema.id], k = Math.max(0, Math.min(state.si, deck.slides.length - 1));
    selInfo = { txt, ctx: block.textContent.replace(/[✓✗]/g, "").replace(/\s+/g, " ").trim(), tema, k, title: slideTitle(deck.slides[k]) };
    const r = sel.getRangeAt(0).getBoundingClientRect();
    selBtn.hidden = false;
    selBtn.style.left = `${Math.max(8, Math.min(innerWidth - selBtn.offsetWidth - 8, r.left + r.width / 2 - selBtn.offsetWidth / 2))}px`;
    selBtn.style.top = `${r.bottom + 10 + selBtn.offsetHeight > innerHeight ? r.top - selBtn.offsetHeight - 10 : r.bottom + 10}px`;
  }
  let selTimer = 0;
  document.addEventListener("selectionchange", () => { clearTimeout(selTimer); selTimer = setTimeout(checkSelection, 250); });
  selBtn.addEventListener("pointerdown", e => e.preventDefault());
  selBtn.onclick = () => { if (selInfo) openDatoDialog(selInfo.txt, selInfo.ctx, selInfo.tema, selInfo.k, selInfo.title); selBtn.hidden = true; };

  function datosCard(tema) {
    const all = datosOf(tema.id), due = datosDue(tema.id).length;
    if (!all.length) return `<section class="datos-card datos-empty enter"><span class="datos-ico" aria-hidden="true">${ico("pin")}</span>
      <p><b>${EU_T ? "Nire datuak · 0 gordeta." : "Mis datos · ninguno guardado."}</b> ${EU_T ? "Diapositibetan, hautatu esaldi edo datu bat eta sakatu «🧷 Guardar en Mis datos». Nahi duzunean galdetuko dizut." : `En las diapositivas, selecciona una frase o dato (p. ej. «${CFG.datoEjemplo || "Behçet → HLA-B51"}») y pulsa «Guardar en Mis datos». Te lo preguntaré cuando tú digas.`}</p></section>`;
    return `<section class="datos-card enter">
      <span class="datos-ico" aria-hidden="true">🧷</span>
      <div><span class="kicker">Mis datos del tema</span>
        <h3>${all.length ? `${all.length} ${all.length === 1 ? "dato guardado" : "datos guardados"}` : "Guarda los datos que quieras recordar"}</h3>
        <p class="muted">${all.length ? (due ? `<b>${due}</b> para repasar hoy.` : "Nada pendiente hoy.") : "En las diapositivas, selecciona una frase o dato (p. ej. «" + (CFG.datoEjemplo || "Behçet → HLA-B51") + "») y pulsa «Guardar en Mis datos». Te lo preguntaré cuando tú digas."}</p></div>
      ${all.length ? `<button class="btn ${due ? "primary" : "ghost"}" type="button" data-datos="${tema.id}">${due ? `Repasar ${due}` : "Ver mis datos"}</button>` : ""}
    </section>`;
  }

  function renderDatos() {
    const id = state.datosTema || null;
    const tema = id ? temaById(id) : null;
    const list = datosAll().filter(d => !id || d.tema === id);
    const queue = state.datoAll ? (state.datoQueue || []).map(x => progress.datos[x]).filter(d => d && !d.del) : datosDue(id).sort((a, b) => a.due - b.due);
    const d = queue[0];
    const head = `<div class="q-top">
        <button class="q-close" type="button" data-close aria-label="Cerrar">×</button>
        <div class="bar"><i style="--w:${list.length ? Math.round((list.length - queue.length) / list.length * 100) : 100}%"></i></div>
        <span class="mode">🧷 Mis datos${tema ? ` · Tema ${esc(tema.etiqueta)}` : ""}</span>
      </div>`;
    if (!d) {
      const next = list.filter(x => x.due > Date.now()).sort((a, b) => a.due - b.due)[0];
      const byTema = temas.map(t => ({ t, ds: list.filter(x => x.tema === t.id) })).filter(x => x.ds.length);
      app.innerHTML = `${head}
        <section class="hero enter"><span class="kicker">Mis datos</span><h1>${list.length ? "Nada pendiente 🎉" : "Aún no hay datos"}</h1>
        <p>${list.length ? `Próximo repaso: <b>${next ? new Date(next.due).toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "short" }) : "—"}</b>.` : "Selecciona una frase en las diapositivas y pulsa «Guardar en Mis datos»."}</p></section>
        ${list.length ? `<div class="cp-actions"><button class="btn primary" type="button" data-all>Repasarlos todos igualmente</button></div>` : ""}
        ${byTema.map(x => `<section class="pg-card enter"><span class="kicker">Tema ${esc(x.t.etiqueta)} · ${esc(x.t.titulo)}</span>
          <div class="dato-list">${x.ds.sort((a, b) => a.due - b.due).map(dd => `<div class="dato-li"><span><b>${esc(dd.q)}</b><small>${esc(dd.a)}</small></span><small class="dato-due">${dd.due <= Date.now() ? "hoy" : new Date(dd.due).toLocaleDateString("es-ES", { day: "numeric", month: "short" })}</small><button class="tool" type="button" data-del="${dd.id}" title="Borrar">🗑</button></div>`).join("")}</div></section>`).join("")}`;
      app.querySelector("[data-close]").onclick = () => setView({ view: state.datosFrom || "home" });
      app.querySelector("[data-all]")?.addEventListener("click", () => { state.datoAll = true; state.datoQueue = list.sort((a, b) => a.due - b.due).map(x => x.id); state.datoShow = false; render(); });
      app.querySelectorAll("[data-del]").forEach(b => b.onclick = () => {
        if (!confirm("¿Borrar este dato?")) return;
        progress.datos[b.dataset.del] = { ...progress.datos[b.dataset.del], del: true, t: Date.now() };
        save(); render();
      });
      return;
    }
    const t = temaById(d.tema);
    const shown = !!state.datoShow;
    app.innerHTML = `${head}
      <article class="q-card dato-card enter">
        <span class="kicker">Tema ${esc(t?.etiqueta || "")} · ${esc(d.h || "")}</span>
        <h2 class="dato-q">${esc(d.q).replace(/_{3,}/g, `<span class="cp-blank">${shown ? esc(d.a) : "_____"}</span>`)}</h2>
        ${shown ? `<div class="answer"><span class="lab">Respuesta</span><strong>${esc(d.a)}</strong></div>
          <p class="muted dato-help">¿Cuándo quieres volver a verlo?</p>
          <div class="dato-ivs">${DATO_IVS.map(([days, label, sub], j) => `<button class="btn ${j === 0 ? "again" : ""}" type="button" data-iv="${days}"><span class="k">${j + 1}</span>${label}${sub ? ` <small>${sub}</small>` : ""}</button>`).join("")}</div>`
        : `<div class="cp-actions"><button class="btn primary" type="button" data-show>Mostrar respuesta ␣</button></div>`}
        <div class="dato-links"><button class="tool" type="button" data-goslide>📖 Ver la diapositiva</button><button class="tool" type="button" data-edit>✏️ Editar</button><button class="tool" type="button" data-del="${d.id}">🗑 Borrar</button><span class="muted">${queue.length} por repasar</span></div>
      </article>`;
    app.querySelector("[data-close]").onclick = () => { state.datoAll = false; setView({ view: state.datosFrom || "home" }); };
    const grade = days => {
      const now = Date.now();
      Object.assign(d, { n: (d.n || 0) + 1, ok: (d.ok || 0) + (days ? 1 : 0), ko: (d.ko || 0) + (days ? 0 : 1), iv: days, due: days ? now + days * DAY : now + 10 * MIN, t: now });
      if (state.datoAll) state.datoQueue = (state.datoQueue || []).filter(x => x !== d.id);
      state.datoShow = false;
      save(); render();
    };
    app.querySelector("[data-show]")?.addEventListener("click", () => { state.datoShow = true; render(); });
    app.querySelectorAll("[data-iv]").forEach(b => b.onclick = () => grade(Number(b.dataset.iv)));
    app.querySelector("[data-goslide]").onclick = () => { state.datoAll = false; const tt = temaById(d.tema); state.temaId = tt.id; openSlides(tt, d.k); };
    app.querySelector("[data-edit]").onclick = () => {
      const q = prompt("Pregunta:", d.q); if (q === null) return;
      const a = prompt("Respuesta:", d.a); if (a === null) return;
      Object.assign(d, { q: q.trim() || d.q, a: a.trim() || d.a, t: Date.now() });
      save(); render();
    };
    app.querySelector("[data-del]").onclick = () => {
      if (!confirm("¿Borrar este dato?")) return;
      Object.assign(d, { del: true, t: Date.now() });
      if (state.datoAll) state.datoQueue = (state.datoQueue || []).filter(x => x !== d.id);
      state.datoShow = false;
      save(); render();
    };
    keyHandler = e => {
      if (!shown && (e.key === " " || e.key === "Enter")) { e.preventDefault(); state.datoShow = true; render(); return; }
      const j = Number(e.key) - 1;
      if (shown && j >= 0 && j < DATO_IVS.length) grade(DATO_IVS[j][0]);
    };
  }

  // ---------- Casos clínicos: historia con los datos clave rodeados por tipo → test por áreas (diagnóstico, causa, pruebas, tratamiento) ----------
  // Casos = kasuak de cada bloque. Los datos que pintar vienen de data/…-casos.js (registerCasos, casos reescritos) o de data/…-asistidos.js
  // (registerAsistidos: p = [[texto literal de la historia, por qué, apoya, { i: motivo }, tipo?]], k = clave, q = pregunta de diagnóstico).
  // Progreso por caso en progress.ca: vuelve días después, mezclado con otros.
  const ASIST = window.ESTUDIO.asistidos || {};
  const caPlain = x => String(x || "").replace(/\[\[\w:(.+?)\]\]/g, "$1").replace(/\*\*/g, "");
  function casosOf(tema) {
    const A = ASIST[tema.id] || {};
    return tema.familias.flatMap(fam => (fam.kasuak || []).map((k, ci) => ({ id: `${fam.id}:k${ci}`, k, ci, fam, tema, A: A[`${fam.id}:k${ci}`] || null })));
  }
  let KASU_A = null;
  function kasuA(k) {
    if (!KASU_A) {
      KASU_A = new WeakMap();
      for (const c of temas.flatMap(casosOf)) if (c.A) KASU_A.set(c.k, c.A);
    }
    return KASU_A.get(k);
  }
  // Color de rotulador de cada pista: paciente (edad, antecedentes), pruebas (analítica, biopsia…) o clínica (lo demás). p[4] lo fuerza.
  const CA_PA0 = /^\s*(\S+\s+)?(niñ|bebé|recién|var[oó]n|mujer|chic[oa]\b|paciente|ancian|adolescente|lactante|jaioberri|gizon|emakume|neska|mutil|haur|ume|gaixo)/i;
  const CA_PR = /biops|anal[ií]ti|\bKOH\b|\bPCR\b|mantoux|\bIFD\b|VDRL|\bANCA|\banti-|positiv|negativ|serolog|radiograf|\bRM\b|\bTAC\b|\bTC\b|ecograf|cultiv|frotis|histolog|\bCD\d|CK ?20|creatinina|hematuria|proteinuria|diascop|con un (cristal|porta)|dermatoscop|microscop|luz de wood|triglic|\bLDL\b|amilasa|lipasa|cortisol|eosinofilia|c[eé]lulas|linfocitos|reordenamiento|\bIgA\b|\bIgE\b|HLA|audiometr|audiogram|timpanogram|kultibo|positibo|negatibo|analitika|probak?\b|erresonantzia|eskaner|ekografia|endoskopi|laringoskopi|nasofibro|fibroskop|weber|rinne|potentzial|\btest(?!ikulu)|proba|calórica|kaloriko|\bTSH\b|leukozit|hemograma|bakterio|zelul/i;
  const CA_PA = /\d+ (años|urte)|\d+ hilabeteko (neska|mutil|haur|ume|seme|alaba)|pakete-urte|\burteko\b|fumador|bebedor|erretzaile|edale|VIH|trasplantad|diabet|antecedente|aurrekari|su (padre|madre)|aita|\bama\b|familia|embaraz|haurdun|toma |tomaba|empezó con|tratamiento|tratamendu|fototipo|de (brasil|senegal|la india)|japon|turc|acuario|piscina|tatuaje|piercing|tabaco|tabako|lan(bide|egin)|trabaj|profes|músic|kantari|irakasle|abeslari|igerilari|herpes|gripe|hotzer|katarro|catarro|tras un|ondoren|aurretik|duela|patólogo|agricultor|pescador|jardinero/i;
  const caCat = p => p[4] || (CA_PA0.test(p[0]) ? "pa" : CA_PR.test(p[0]) ? "pr" : CA_PA.test(p[0]) ? "pa" : "cl");
  const CA_CATS = EU ? { pa: "Pazientea", cl: "Klinika", pr: "Probak" } : { pa: "Paciente", cl: "Clínica", pr: "Pruebas" };
  const caRec = id => progress.ca?.[id] || null;
  const caDue = c => { const r = caRec(c.id); return !!r && (r.due || 0) <= Date.now(); };
  // Pregunta de diagnóstico: la indicada o la primera que pregunta qué es
  const caDx = c => c.A?.q ?? Math.max(0, c.k.galderak.findIndex(g => /diagn|zein da (kausa|gaixotasuna)|¿qu[eé] (es|tiene|le pasa)|sospech|kausa\?|zer du/i.test(g[0])));
  // Dónde cae cada pista en la historia (párrafo y caracteres), sin distinguir mayúsculas
  function caSpans(c) {
    const paras = [].concat(c.k.historia).map(caPlain);
    return c.A.p.map(([x], pi) => {
      for (let j = 0; j < paras.length; j++) {
        const at = paras[j].toLowerCase().indexOf(String(x).toLowerCase());
        if (at >= 0) return { pi, j, a: at, b: at + x.length };
      }
      console.warn("Pista que no está en la historia:", c.id, x);
      return null;
    }).filter(Boolean);
  }
  const CA_AREA = EU
    ? { dx: "Diagnostikoa", et: "Etiologia", ep: "Epidemiologia", kl: "Klinika", pr: "Probak", tt: "Tratamendua", ko: "Konplikazioak" }
    : { dx: "Diagnóstico", et: "Etiología", ep: "Epidemiología", kl: "Clínica", pr: "Pruebas", tt: "Tratamiento", ko: "Complicaciones" };
  // Primero los que tocan repasar, luego los nuevos y luego el resto (los menos recientes antes); nunca el mismo caso dos veces seguidas
  function startCasos(list, from) {
    const all = list.flatMap(casosOf);
    if (!all.length) { toast("Aún no hay casos clínicos aquí."); return; }
    const last = state.ca?.cases?.[state.ca.idx]?.id;
    const due = shuffle(all.filter(caDue)).sort((a, b) => (caRec(a.id).due || 0) - (caRec(b.id).due || 0));
    const fresh = shuffle(all.filter(c => !caRec(c.id)));
    const rest = shuffle(all.filter(c => caRec(c.id) && !caDue(c))).sort((a, b) => (caRec(a.id).t || 0) - (caRec(b.id).t || 0));
    let cases = [...due, ...fresh, ...rest];
    if (cases.length > 1 && cases[0].id === last) cases.push(cases.shift());
    Voice.stop();
    setView({ view: "asistido", ca: { cases: cases.slice(0, 5), idx: 0, from, ...caFresh() } });
  }
  const caFresh = () => ({ step: "test", qi: 0, picked: null, res: [] });
  function caOrder(c, qi) {
    const g = c.k.galderak[qi];
    return [g[1], ...g[2]].map((t, n) => ({ t, n })).sort((a, b) => hashStr(a.t + c.id + qi) - hashStr(b.t + c.id + qi));
  }
  // Historia con todos los datos clave rodeados con el color de su tipo
  function caHistoria(c, spans) {
    return [].concat(c.k.historia).map(caPlain).map((p, j) => {
      let html = "", k = 0;
      for (const x of spans.filter(x => x.j === j).sort((a, b) => a.a - b.a)) {
        if (x.a < k) continue;
        html += `${esc(p.slice(k, x.a))}<span class="ca-chip ca-${caCat(c.A.p[x.pi])} on">${esc(p.slice(x.a, x.b))}</span>`;
        k = x.b;
      }
      return `<p>${html}${esc(p.slice(k))}</p>`;
    }).join("");
  }
  function caFinish(c, s) {
    progress.ca = progress.ca || {};
    const r = caRec(c.id) || { l: 0 };
    const ok = s.res.filter(x => x.ok).length;
    const good = s.res[caDx(c)]?.ok !== false && ok >= Math.ceil(s.res.length * 2 / 3);
    const l = good ? Math.min((r.l || 0) + 1, 4) : 0, wait = [1, 3, 7, 21, 60][l];
    progress.ca[c.id] = { l, due: Date.now() + wait * DAY, t: Date.now(), ok: good, n: (r.n || 0) + 1 };
    save();
    return { good, wait, l };
  }
  function renderAsistido() {
    const S = state.ca, s = S, c = S.cases[S.idx], G = c.k.galderak;
    const top = `<div class="q-top">
        <button class="q-close" type="button" data-ca-close aria-label="Cerrar">×</button>
        <div class="bar"><i style="--w:${Math.round(((S.idx + (s.step === "fin" ? 1 : (s.qi + .5) / (G.length + 1))) / S.cases.length) * 100)}%"></i></div>
        <span class="mode">${esc(KASU_1)} · ${S.idx + 1}/${S.cases.length}</span>
      </div>`;
    const fotos = kasuFotos(c.k, c.tema, src => `class="q-photo" ${qimg(src)}`);
    // solo el tema: el nombre del bloque delataría el diagnóstico
    const head = `<span class="kicker">🩺 Tema ${esc(c.tema.etiqueta)} · ${esc(c.tema.titulo)}</span>
      <h2 class="ca-title">${esc(c.k.titulo.replace(/^(Kasu (berria|praktikoa)|\d+\. kasua|Kasua|Iazko kasua|Caso)( [\d.]+| \(irakaslea\)| nuevo)?\s*·\s*/i, ""))}</h2>`;
    const cats = c.A ? Object.keys(CA_CATS).filter(k => c.A.p.some(p => caCat(p) === k)) : [];
    const legend = cats.length ? `<div class="ca-legend">${cats.map(k => `<span class="ca-chip ca-${k} on">${CA_CATS[k]}</span>`).join("")}</div>` : "";
    let body;
    if (s.step === "test") {
      const g = G[s.qi], opts = caOrder(c, s.qi), picked = s.picked, area = CA_AREA[g[3]];
      // Como en el test normal: antes de responder, solo el núcleo y sin rotulador, para que la buena no se delate
      const shown = new Map(optionsFor({ type: "qa", a: g[1], wrong: g[2] }).map(o => [o.raw, o.text]));
      let after = "";
      if (picked != null) {
        const ok = opts[picked].n === 0;
        const killer = !ok && c.A ? c.A.p.find(p => p[3] && p[3][opts[picked].n] != null && s.qi === caDx(c)) : null;
        const exp = window.ESTUDIO.exp?.[kqId(c.fam, c.ci, c.k, s.qi)];
        after = `<div class="answer ${ok ? "ok" : "ko"}"><span class="lab">${ok ? "¡Bien!" : "Era"}</span>${rich(g[1])}</div>
          ${killer ? `<div class="ca-killer">🔎 Te lo decía este dato: <mark class="ca-mk ca-${caCat(killer)}">${esc(killer[0])}</mark> → ${esc(killer[3][opts[picked].n])}</div>` : ""}
          ${exp ? `<div class="answer"><span class="lab">Por qué</span>${rich(exp)}</div>` : ""}
          <div class="cp-actions"><button class="btn primary" type="button" data-ca-next>${s.qi + 1 < G.length ? "Siguiente pregunta →" : "Ver la clave del caso →"}</button></div>`;
      }
      body = `${head}
        <details class="kasu-box ca-box" ${s.closed ? "" : "open"}><summary>${EU ? "Historia klinikoa" : "Historia clínica"}</summary>${legend}${histHtml(c.k)}${fotos ? `<div class="ca-fotos">${fotos}</div>` : ""}</details>
        <p class="ca-qn">Pregunta ${s.qi + 1} de ${G.length}${area ? ` · <b>${esc(area)}</b>` : ""}</p>
        <p class="cp-q">${esc(g[0])}</p>
        <div class="opts">${opts.map((o, k) => `<button class="opt static ${picked == null ? "" : o.n === 0 ? "ok" : k === picked ? "ko" : "dim"}" type="button" data-ca-o="${k}" ${picked == null ? "" : "disabled"}><span class="k">${k + 1}</span><span>${picked == null ? esc(shown.get(o.t) ?? plain(o.t)) : rich(o.t)}</span></button>`).join("")}</div>
        ${after}`;
    } else {
      const ok = s.res.filter(x => x.ok).length, r = s.result;
      const when = r.wait <= 1 ? "mañana" : `dentro de ${r.wait} días`;
      body = `${head}
        <div class="ca-sum">
          <p class="ca-score"><b>${ok}/${s.res.length}</b> preguntas</p>
          ${c.A?.k ? `<div class="ca-clave"><span class="kicker">La clave del caso</span><p>${rich(c.A.k)}</p></div>` : ""}
          ${c.A?.p?.length ? `${legend}<ol class="ca-pistas">${c.A.p.map(p => `<li><mark class="ca-mk ca-${caCat(p)}">${esc(p[0])}</mark> ${esc(p[1])}</li>`).join("")}</ol>` : ""}
          <p class="muted">${r.good ? `Vuelve ${when}, mezclado con otros casos.` : `Lo repites ${when}.`}</p>
        </div>
        <div class="cp-actions">
          <button class="btn ghost" type="button" data-ca-save>☆ Guardar para recordar</button>
          <button class="btn primary" type="button" data-ca-go>${S.idx + 1 < S.cases.length ? "Siguiente caso →" : "Terminar"}</button>
        </div>`;
    }
    // la entrada animada solo al cambiar de caso o de pregunta
    const stepKey = `${S.idx}-${s.step}-${s.qi}`, enter = S.shown !== stepKey;
    S.shown = stepKey;
    app.innerHTML = `${top}<article class="slide ca-card${enter ? " enter" : ""}">${body}</article>`;
    const re = () => { const y = scrollY; render(); scrollTo(0, y); };
    const back = () => setView({ view: S.from === "todos" ? "todos" : "home", ca: null });
    app.querySelector("[data-ca-close]").onclick = back;
    app.querySelector(".ca-box")?.addEventListener("toggle", e => { s.closed = !e.target.open; });
    app.querySelectorAll("[data-ca-o]").forEach(b => b.onclick = () => {
      if (s.picked != null) return;
      s.picked = +b.dataset.caO;
      const ok = caOrder(c, s.qi)[s.picked].n === 0;
      s.res[s.qi] = { ok };
      const key = todayKey();
      progress.daily[key] = (progress.daily[key] || 0) + 1;
      if (!ok) markSaved(kqId(c.fam, c.ci, c.k, s.qi), "fallo");
      save();
      re();
    });
    app.querySelector("[data-ca-next]")?.addEventListener("click", () => {
      if (s.qi + 1 < G.length) { s.qi += 1; s.picked = null; }
      else { s.step = "fin"; s.result = caFinish(c, s); if (s.result.good) confetti(); }
      window.scrollTo({ top: 0 }); render();
    });
    app.querySelector("[data-ca-save]")?.addEventListener("click", e => { markSaved(kqId(c.fam, c.ci, c.k, caDx(c)), "yo"); save(); e.target.textContent = "⭐ Guardado en Para recordar"; e.target.disabled = true; });
    app.querySelector("[data-ca-go]")?.addEventListener("click", () => {
      if (S.idx + 1 < S.cases.length) { Object.assign(S, caFresh(), { idx: S.idx + 1 }); window.scrollTo({ top: 0 }); render(); }
      else { toast("¡Casos hechos! Volverán dentro de unos días, mezclados."); back(); }
    });
    keyHandler = e => {
      if (s.step === "test" && s.picked == null && /^[1-4]$/.test(e.key)) app.querySelector(`[data-ca-o="${+e.key - 1}"]`)?.click();
      else if (e.key === "Enter") (app.querySelector("[data-ca-next]") || app.querySelector("[data-ca-go]"))?.click();
    };
  }

  // ---------- Confusiones y tablas comparativas ----------
  const FICHA = new Map();
  for (const t of temas) for (const fam of t.familias) for (const f of fam.fichas) FICHA.set(f.id, { f, fam, tema: t });
  function recordConfusion(item, picked) {
    const other = picked?.ficha;
    if (!other || !item.f?.id || other.id === item.f.id || !FICHA.has(other.id)) return;
    progress.confusions = progress.confusions || {};
    const key = [item.f.id, other.id].sort().join("|");
    const c = progress.confusions[key] || { n: 0 };
    progress.confusions[key] = { n: c.n + 1, t: Date.now() };
  }
  function confusionsOf(tema) {
    return Object.entries(progress.confusions || {})
      .map(([key, c]) => ({ key, ...c, ids: key.split("|") }))
      .filter(c => c.ids.every(id => FICHA.has(id)) && c.ids.some(id => FICHA.get(id).tema === tema))
      .sort((a, b) => b.n - a.n || b.t - a.t);
  }
  const sharedFields = list => Object.keys(LABELS).filter(k => list.filter(f => f[k]).length >= 2);

  function renderConfusions() {
    const tema = temaById(state.temaId);
    const allT = !!state.confAll;
    const list = allT ? [...new Map(temas.flatMap(confusionsOf).map(c => [c.key, c])).values()].sort((a, b) => b.n - a.n || b.t - a.t) : confusionsOf(tema);
    app.innerHTML = `
      <button class="back" type="button" data-home>← ${allT ? "Vista global" : `Tema ${tema.etiqueta}`}</button>
      <section class="fam-head enter"><span class="kicker">${allT ? "Todos los temas" : `Tema ${tema.etiqueta}`}</span><h1>Mis confusiones</h1>
        <span class="muted">Parejas de enfermedades que has mezclado al responder, de más a menos veces.</span></section>
      ${list.length ? `<div class="conf-list">${list.map(c => {
        const [a, b] = c.ids.map(id => FICHA.get(id));
        return `<div class="conf-row enter">
          <div class="conf-pair"><b>${esc(a.f.nombre)}</b><span class="conf-x">⇄</span><b>${esc(b.f.nombre)}</b></div>
          <span class="count-pill">${c.n} ${c.n === 1 ? "vez" : "veces"}</span>
          <div class="conf-actions"><button class="btn" type="button" data-cmp="${c.key}">Comparar</button><button class="btn primary" type="button" data-pr="${c.key}">Practicar</button></div>
        </div>`;
      }).join("")}</div>` : `<div class="soon"><b>Aún no hay confusiones${allT ? "" : " en este tema"}.</b> Aparecen cuando, al responder, eliges otra enfermedad en lugar de la correcta.</div>`}`;
    app.querySelector("[data-home]").onclick = () => setView(allT ? { view: "progress", confAll: false } : { view: "home" });
    app.querySelectorAll("[data-cmp]").forEach(b => b.onclick = () => {
      const ids = b.dataset.cmp.split("|");
      setView({ view: "compare", compareHidden: null, compareScroll: 0, compare: { fichas: ids, title: "¿Qué las diferencia?", back: "confusions", pair: true } });
    });
    app.querySelectorAll("[data-pr]").forEach(b => b.onclick = () => startPair(b.dataset.pr.split("|")));
  }

  function startPair(ids) {
    const [A, B] = ids.map(id => FICHA.get(id));
    const pair = [A.f, B.f];
    const items = [];
    for (const X of [A, B]) {
      for (const k of sharedFields(pair)) {
        if (plain(A.f[k]) !== plain(B.f[k])) items.push({ id: `${X.f.id}:${k}`, type: "field", field: k, f: X.f, fam: X.fam, tema: X.tema, pair, mode: "mcq" });
      }
      items.push({ id: `${X.f.id}:id`, type: "identify", f: X.f, fam: X.fam, tema: X.tema, pair, mode: "mcq" });
      if (X.tema.fotosTest !== false) for (const n of X.f.fotos || []) if (fotoUnica(X.tema, n)) items.push({ id: `${X.f.id}:foto${n}`, type: "photo", n, f: X.f, fam: X.fam, tema: X.tema, pair, mode: "mcq" });
    }
    const queue = shuffle(items).slice(0, 14);
    state = { ...state, view: "question", session: { fam: null, tema: A.tema, mode: "custom", queue, idx: 0, ok: 0, total: 0, combo: 0, requeued: new Set(), answers: [] } };
    keyHandler = null;
    window.scrollTo({ top: 0 });
    render();
  }

  function renderCompare() {
    const cfg = state.compare;
    const rows = cfg.fichas.map(id => FICHA.get(id)).filter(Boolean);
    const list = rows.map(r => r.f);
    const fields = sharedFields(list);
    const hidden = state.compareHidden || (state.compareHidden = new Set());
    const cell = (f, k) => {
      const id = `${f.id}:${k}`;
      if (!f[k]) return `<td class="empty">—</td>`;
      return hidden.has(id) ? `<td class="hid" data-cell="${id}"><span>?</span></td>` : `<td data-cell="${id}" class="static">${rich(f[k], false)}</td>`;
    };
    const table = cfg.pair
      ? `<table class="cmp"><thead><tr><th></th>${list.map(f => `<th>${esc(f.nombre)}</th>`).join("")}</tr></thead>
          <tbody>${fields.map(k => `<tr class="${list.every(f => f[k]) && plain(list[0][k]) !== plain(list[1][k]) ? "diff" : ""}"><th>${LABELS[k]}</th>${list.map(f => cell(f, k)).join("")}</tr>`).join("")}</tbody></table>`
      : `<table class="cmp"><thead><tr><th></th>${fields.map(k => `<th>${LABELS[k]}</th>`).join("")}</tr></thead>
          <tbody>${list.map(f => `<tr><th>${esc(f.nombre)}</th>${fields.map(k => cell(f, k)).join("")}</tr>`).join("")}</tbody></table>`;
    const photos = cfg.pair ? `<div class="cmp-photos">${rows.map(r => verFotos(r.f).slice(0, 2).map(n => `<figure><img src="${r.tema.img(n)}" alt="" data-zoom><figcaption>${esc(r.f.nombre)}</figcaption></figure>`).join("")).join("")}</div>` : "";
    app.innerHTML = `
      <button class="back" type="button" data-back>← Volver</button>
      <section class="fam-head enter"><span class="kicker">${cfg.pair ? "Comparar pareja" : "Tabla comparativa"}</span><h1>${esc(cfg.title)}</h1>
        <span class="muted">Toca una casilla para taparla o destaparla. Tapa todo y ve rellenando de memoria.</span></section>
      <div class="cmp-tools">
        <button class="btn" type="button" data-all="show">Mostrar todo</button>
        <button class="btn" type="button" data-all="hide">Tapar todo</button>
        <button class="btn" type="button" data-all="random">Tapar la mitad al azar</button>
        ${cfg.pair ? `<button class="btn primary" type="button" data-practice-pair>Practicar esta pareja</button>` : ""}
      </div>
      ${photos}
      <div class="cmp-wrap enter">${table}</div>`;
    app.querySelector("[data-back]").onclick = () => setView({ view: cfg.back || "home", compareHidden: null });
    app.querySelector("[data-practice-pair]")?.addEventListener("click", () => startPair(cfg.fichas));
    const allCells = list.flatMap(f => fields.filter(k => f[k]).map(k => `${f.id}:${k}`));
    app.querySelectorAll("[data-all]").forEach(b => b.onclick = () => {
      hidden.clear();
      if (b.dataset.all === "hide") allCells.forEach(c => hidden.add(c));
      if (b.dataset.all === "random") shuffle(allCells).slice(0, Math.ceil(allCells.length / 2)).forEach(c => hidden.add(c));
      renderCompare();
    });
    const wrap = app.querySelector(".cmp-wrap");
    if (state.compareScroll) wrap.scrollLeft = state.compareScroll;
    app.querySelectorAll("[data-cell]").forEach(td => td.onclick = () => {
      const id = td.dataset.cell;
      if (hidden.has(id)) hidden.delete(id); else hidden.add(id);
      state.compareScroll = wrap.scrollLeft;
      renderCompare();
    });
    bindZoom();
  }

  // ---------- Sesión ----------
  // Casos clínicos mezclados con las demás, pero cada caso entero de seguido (sus preguntas en orden) donde salía la primera
  function juntarCasos(list) {
    const enCaso = new Set();
    // (la repetición de un fallo va suelta, después del caso)
    const deCaso = it => it.kasu && !it.repe;
    return list.flatMap(it => !deCaso(it) ? [it] : enCaso.has(it.kasu) ? [] : (enCaso.add(it.kasu), list.filter(q => deCaso(q) && q.kasu === it.kasu).sort((a, b) => a.kq - b.kq)));
  }
  const byLevel = it => ({ ...it, mode: !it.opts && level(it.id) >= 2 ? "write" : "mcq" });
  const CASE_FIELDS = [["quien", "Paciente"], ["contexto", "Contexto"], ["via", "Antecedente"], ["evolucion", "Evolución"], ["donde", "Localización"], ["aspecto", "Exploración"], ["ganglios", "Ganglios"]];
  const GENERIC = new Set(["tuberculosis", "cutanea", "infeccion", "infecciones", "enfermedad", "sindrome", "forma", "tinea", "sifilis", "herpes", "micosis", "verrugas", "candidiasis", "simple", "virus", "lepra", "superficial", "profunda"]);
  function vignetteOf(f) {
    const words = norm(`${f.nombre} ${(f.alias || []).join(" ")}`).split(" ").filter(w => w.length > 4 && !GENERIC.has(w));
    return CASE_FIELDS.filter(([k]) => f[k]).map(([k, lab]) => [lab, plain(f[k])]).filter(([, txt]) => !words.some(w => norm(txt).includes(w)));
  }
  const realCasesOf = tema => tema.familias.flatMap(fam => (fam.kasuak || []).map((k, ci) => ({ k, ci, fam, tema })));
  function casesOf(tema) {
    if (tema.fotosTest === false) return realCasesOf(tema);
    return tema.familias.flatMap(fam => fam.fichas.filter(f => f.aspecto).map(f => ({ f, fam, tema, v: vignetteOf(f) })))
      .filter(c => c.v.length >= 2 && c.v.some(([lab]) => lab === "Exploración")).concat(realCasesOf(tema));
  }
  const scopeTemas = (tema, all) => all ? temasSel() : [tema];
  // Casos clínicos: los del profe y los escritos (pintados, por áreas); si un tema no tiene, los generados desde las fichas
  const casesN = list => list.reduce((n, t) => n + (realCasesOf(t).length || casesOf(t).length), 0);
  function openCases(list, from, tema, everything) {
    if (list.some(t => realCasesOf(t).length)) startCasos(list.filter(t => realCasesOf(t).length), from);
    else startSession(tema, null, "cases", null, everything);
  }
  // Examen: no repetir lo que salió en exámenes recientes (se guarda en este dispositivo)
  const EXAM_SEEN = KEY("examSeen");
  function examSeen() { try { return new Set(JSON.parse(localStorage.getItem(EXAM_SEEN) || "[]")); } catch (e) { return new Set(); } }
  function rememberExam(ids) {
    try {
      const old = JSON.parse(localStorage.getItem(EXAM_SEEN) || "[]").filter(x => !ids.includes(x));
      localStorage.setItem(EXAM_SEEN, JSON.stringify(old.concat(ids).slice(-1200)));
    } catch (e) {}
  }
  // Sin más de 2 preguntas seguidas del mismo tema (si quedan de otros temas)
  function spreadTemas(list, max = 2, prev = []) {
    const rest = list.slice(), out = prev.slice();
    while (rest.length) {
      const last = out[out.length - 1]?.tema;
      const run = out.length >= max && out.slice(-max).every(x => x.tema === last) ? last : null;
      let i = run ? rest.findIndex(x => x.tema !== run) : 0;
      out.push(rest.splice(i < 0 ? 0 : i, 1)[0]);
    }
    return out.slice(prev.length);
  }
  // Casos menos dominados primero
  const caseScore = c => itemsOfFamily(c.tema, c.fam).filter(it => it.kasu === c.k).reduce((n, it) => n + level(it.id), 0);
  // Antes de empezar: elegir test, escribir o mezcla (según lo que sepas). Fotos, casos y examen van siempre en test.
  let fmtDialog = null;
  function askFormat(go) {
    if (CFG.forceFmt) return go(CFG.forceFmt);
    if (!fmtDialog) {
      fmtDialog = document.createElement("dialog");
      fmtDialog.className = "cloud-dialog fmt-dialog";
      document.body.append(fmtDialog);
    }
    let last = "mix";
    try { last = localStorage.getItem("fmtPref") || "mix"; } catch (e) {}
    const OPTS = [["mcq", "A–E", "Test", "Eliges entre opciones parecidas (A–E)."], ["write", "✎", "Escribir", "Escribes tú la respuesta y te corriges."], ["mix", "⇄", "Mezcla", "Test hasta que aciertas dos veces; luego escribes."]];
    fmtDialog.innerHTML = `<button class="q-close dialog-x" type="button" data-x aria-label="Cerrar">×</button>
      <h2>¿Cómo quieres responder?</h2>
      <div class="fmt-opts">${OPTS.map(([v, ico, t, d]) => `<button type="button" class="fmt-opt${v === last ? " on" : ""}" data-fmt="${v}"><span class="fmt-ico">${ico}</span><b>${t}</b><small>${d}</small></button>`).join("")}</div>`;
    fmtDialog.querySelector("[data-x]").onclick = () => fmtDialog.close();
    fmtDialog.querySelectorAll("[data-fmt]").forEach(b => b.onclick = () => {
      try { localStorage.setItem("fmtPref", b.dataset.fmt); } catch (e) {}
      fmtDialog.close();
      go(b.dataset.fmt);
    });
    fmtDialog.showModal();
    fmtDialog.querySelector(".fmt-opt.on")?.focus();
  }
  function startSession(tema, fam, mode = "study", custom = null, everything = false, fmt) {
    // (27/11/2026, Ander) fmt "test" = «Tests sin fin»: todo en test (también casos), sin diálogo de formato ni ejercicios de une/huecos/tablas
    const soloTest = fmt === "test";
    if (soloTest) fmt = "mcq";
    // Preguntas de exámenes de otros años para la práctica sin fin: en un solo tema, solo las de ese tema
    const pasU = () => everything ? pasadosUnicos() : pasadosUnicos().filter(it => !it.fuera && it.tema?.id === tema.id);
    if (!fmt && !["photos", "flash", "cases", "exam", "trampas", "dificil", "pasados", "hoy", "desarrollo"].includes(mode)) {
      // El diálogo de formato responde más tarde: guarda la categoría de «Práctica sin fin» para entonces
      const cat = endlessCat;
      askFormat(f => { endlessCat = cat; startSession(tema, fam, mode, custom, everything, f); endlessCat = null; });
      return;
    }
    Voice.stop();
    const hoyT = mode === "hoy" ? leidosHoy(hoyDiaSes).sel : null;
    const all = (fam ? itemsOfFamily(tema, fam) : hoyT ? hoyT.flatMap(itemsOfTema) : scopeTemas(tema, everything).flatMap(itemsOfTema))
      .concat(CFG.chungosEnTest && !fam && !hoyT && !["photos", "flash", "cases", "dificil", "pasados", "desarrollo"].includes(mode)
        // En el examen (pantalla de simulacro) no cabe el «marca las verdaderas»: ahí solo las de una respuesta
        ? chungoItems(scopeTemas(tema, everything)).filter(it => mode !== "exam" || !it.multi) : []);
    let queue;
    if (mode === "hoy") {
      // Lo leído hoy: hasta 10 por tema (40 como mucho), repartidas por turnos; primero lo que no has hecho hoy y lo menos sabido.
      // También entran las preguntas de examen de otros años de esos temas.
      const ids = new Set(hoyT.map(t => t.id)), today0 = new Date().setHours(0, 0, 0, 0);
      const pool = all.filter(it => !it.kasu).concat(pasadosUnicos().filter(it => !it.fuera && ids.has(it.tema?.id)));
      const rank = it => ((progress.items[it.id]?.t || 0) >= today0 ? 10 : 0) + (isDue(it.id) ? -1 : level(it.id));
      queue = porTurnos(shuffle(pool), rank).slice(0, hoyN(hoyT)).map(it => ({ ...it, mode: "mcq" }));
      if (!queue.length) { toast(EU ? "Gaur irakurritako gaiek ez dute galderarik oraindik." : "Los temas leídos hoy aún no tienen preguntas."); return; }
    } else if (mode === "photos" || mode === "flash") {
      const photos = shuffle(all.filter(isPhotoItem)).sort((a, b) => level(a.id) - level(b.id) + (isDue(b.id) - isDue(a.id)) * 3);
      queue = shuffle(photos.slice(0, mode === "flash" ? 20 : 15)).map(it => ({ ...it, mode: mode === "flash" ? "flash" : "mcq" }));
      if (!queue.length) { toast("Este tema no tiene fotos clínicas para repasar."); return; }
    } else if (mode === "cases") {
      const scope = scopeTemas(tema, everything);
      const real = shuffle(scope.flatMap(realCasesOf)).sort((a, b) => caseScore(a) - caseScore(b)).slice(0, 2);
      const realQueue = real.flatMap(c => itemsOfFamily(c.tema, c.fam).filter(it => it.kasu === c.k).map(it => ({ ...it, mode: "mcq" })));
      const pool = shuffle(scope.flatMap(casesOf).filter(c => !c.k)).slice(0, real.length ? 3 : 6);
      queue = realQueue.concat(pool.flatMap(c => {
        const q = [{ id: `${c.f.id}:caso`, type: "case", f: c.f, fam: c.fam, tema: c.tema, v: c.v, mode: "mcq" }];
        const field = c.f.tto ? "tto" : c.f.dx ? "dx" : null;
        if (field) q.push({ id: `${c.f.id}:${field}`, type: "field", field, f: c.f, fam: c.fam, tema: c.tema, mode: "mcq", followup: true });
        return q;
      }));
      if (!queue.length) { toast("Este tema no tiene casos clínicos (no hay enfermedades con cuadro clínico)."); return; }
    } else if (mode === "trampas") {
      // Preguntas a pillar: «señala la falsa», excepciones y lo que se confunde; primero las menos sabidas
      const tr = all.filter(it => it.trampa);
      if (!tr.length) { toast("Este tema aún no tiene preguntas trampa."); return; }
      const pick = shuffle(tr).sort((a, b) => level(a.id) - level(b.id)).slice(0, 20);
      queue = (everything ? spreadTemas(shuffle(pick)) : shuffle(pick)).map(it => ({ ...it, mode: "mcq" }));
    } else if (mode === "desarrollo") {
      // 10 por ronda, primero las menos sabidas y repartidas por temas
      queue = porTurnos(shuffle(desaItems(scopeTemas(tema, everything))), it => level(it.id)).slice(0, 10).map(it => ({ ...it, mode: "write" }));
      if (!queue.length) { toast(EU ? "Gai honek oraindik ez du galdera laburrik." : "Este tema aún no tiene preguntas de desarrollo."); return; }
    } else if (mode === "dificil") {
      // Modo difícil: solo trampas, casos y preguntas de examen (reales de otros años y «tipo examen»), 30 por ronda
      queue = (hayChungos() ? chungosRonda(tema, everything) : dificilPool(all, tema, everything).slice(0, 30)).map(it => ({ ...it, mode: "mcq" }));
      if (!queue.length) { toast("Este tema aún no tiene preguntas difíciles."); return; }
    } else if (mode === "pasados") {
      // Las de exámenes de otros años de este tema, tal cual salieron (opciones y orden), de la más reciente a la más antigua
      queue = pasadosTema(tema).map(it => ({ ...it, mode: "mcq" }));
      if (!queue.length) { toast(EU_T ? "Gai honek ez du beste urteetako azterketa-galderarik." : "Este tema no tiene preguntas de exámenes de otros años."); return; }
      // (26/11/2026, Ander) Como el examen: se va y se vuelve entre preguntas, en blanco y marcar; se corrige al entregar.
      const qs = queue.map(it => ({ it, sec: 0, opts: optionsFor(it), pick: null, flag: false })).filter(q => !SIN_TEST.has(q.it.id));
      const titulo = EU_T ? `Beste urteetako azterketak · ${gaiaEU(tema.etiqueta)}` : `Exámenes de otros años · Tema ${tema.etiqueta}`;
      state.sim = { qs, cases: [], cur: 0, t0: Date.now(), pasTema: tema.id, titulo, from: "home" };
      keyHandler = null;
      setView({ view: "sim" });
      window.scrollTo({ top: 0 });
      return;
    } else if (custom) {
      queue = shuffle(custom).map(byLevel);
    } else if (mode === "exam") {
      // Primero lo que no ha salido en exámenes recientes; con todos los temas, reparto por turnos (1 de cada tema, luego 2…)
      const seen = examSeen(), fresh = it => seen.has(it.id) ? 0 : 1, N = everything ? 40 : 20;
      let pick = [];
      if (everything) {
        const byTema = new Map();
        for (const it of shuffle(all)) { if (!byTema.has(it.tema)) byTema.set(it.tema, []); byTema.get(it.tema).push(it); }
        for (const l of byTema.values()) l.sort((a, b) => fresh(b) - fresh(a));
        const order = shuffle([...byTema.keys()]);
        while (pick.length < N && order.some(t => byTema.get(t).length)) {
          for (const t of order) { if (pick.length >= N) break; const it = byTema.get(t).shift(); if (it) pick.push(it); }
        }
      } else pick = shuffle(all).sort((a, b) => fresh(b) - fresh(a)).slice(0, N);
      rememberExam(pick.map(it => it.id));
      queue = (everything ? spreadTemas(shuffle(pick)) : shuffle(pick)).map(it => ({ ...it, mode: "mcq" }));
      // (26/11/2026, Ander) «En examen sigue sin dejar ir para atrás»: como el simulacro y los exámenes de otros años,
      // se va y se vuelve entre preguntas, se puede dejar en blanco y marcar, y no se corrige hasta entregar (4 fallos = −1).
      const qs = queue.map(it => ({ it, sec: 0, opts: optionsFor(it), pick: null, flag: false })).filter(q => !SIN_TEST.has(q.it.id));
      const titulo = everything ? (EU_T ? `Azterketa orokorra · ${SUBJECT} osoa` : `Examen global · toda ${SUBJECT}`) : (EU_T ? `Azterketa · ${gaiaEU(tema.etiqueta)}` : `Examen · Tema ${tema.etiqueta}`);
      state.sim = { qs, cases: [], cur: 0, t0: Date.now(), exam: everything ? "all" : tema.id, titulo, from: state.view && state.view !== "question" ? state.view : "home" };
      keyHandler = null;
      setView({ view: "sim" });
      window.scrollTo({ top: 0 });
      return;
    } else if (mode === "review") {
      queue = all.filter(it => isDue(it.id)).sort((a, b) => progress.items[a.id].due - progress.items[b.id].due).slice(0, 30);
      queue = shuffle(queue).map(it => ({ ...it, mode: level(it.id) >= 2 ? "write" : "mcq" }));
    } else if (mode === "all") {
      // Ronda completa del tema: solo las que faltan en esta ronda (si sales y vuelves, sigue donde lo dejaste)
      progress.rounds = progress.rounds || {};
      const today0 = new Date().setHours(0, 0, 0, 0);
      // Primera ronda: cuenta como hechas las que ya respondiste hoy de este tema
      let round = progress.rounds[tema.id] || { r: 1, done: all.filter(it => (progress.items[it.id]?.t || 0) >= today0).map(it => it.id) };
      let left = all.filter(it => !round.done.includes(it.id));
      if (!left.length) {
        round = { r: (round.r || 1) + 1, done: [] };
        left = all;
        toast(`🔁 Ronda ${round.r - 1} completada. Empiezas la ronda ${round.r}.`);
      }
      progress.rounds[tema.id] = round;
      // Primero las que tocan repaso, luego de menos a más sabidas
      const rank = it => (isDue(it.id) ? -1 : level(it.id));
      queue = shuffle(left).sort((a, b) => rank(a) - rank(b)).map(it => it.kasu ? { ...it, mode: "mcq" } : isDue(it.id) || level(it.id) >= 3 ? { ...it, mode: "write" } : byLevel(it));
      queue = juntarCasos(queue);
    } else if (mode === "endless") {
      // Práctica sin fin: todas las preguntas de la asignatura (o solo las de un tipo).
      // (02/12/2026, Ander) Antes iban primero las que tocaban repaso, y como lo respondido ayer toca repaso hoy, cada día
      // empezaba por las mismas y casi nunca llegaba a las no vistas. Ahora: primero las que no has visto nunca, con una de
      // repaso cada 5 (las que tocan y las menos sabidas); acabadas las nuevas, de menos a más sabidas. Los repasos de verdad, en su botón.
      const rank = it => level(it.id) * 2 + (isDue(it.id) ? 0 : 1);
      const nuevasPrimero = g => {
        const nuevas = g.filter(it => !progress.items[it.id]), vistas = g.filter(it => progress.items[it.id]).sort((a, b) => rank(a) - rank(b)), out = [];
        while (nuevas.length) { out.push(...nuevas.splice(0, 4)); if (vistas.length) out.push(vistas.shift()); }
        return out.concat(vistas);
      };
      // También entran las preguntas de exámenes de otros años (sin repetir el mismo enunciado de dos años)
      const pool = all.concat(pasU());
      queue = shuffle(endlessCat ? pool.filter(it => catOf(it) === endlessCat) : pool);
      // Con toda la asignatura: va pasando de tema en tema por igual; dentro de cada tema, el mismo orden
      queue = everything ? porTurnos(queue, rank, nuevasPrimero) : nuevasPrimero(queue);
      queue = juntarCasos(queue.map(it => it.opts || it.kasu ? { ...it, mode: "mcq" } : isDue(it.id) || level(it.id) >= 3 ? { ...it, mode: "write" } : byLevel(it)));
    } else if (mode === "weak") {
      queue = shuffle(all.filter(it => weakness(it.id) > 0).sort((a, b) => weakness(b.id) - weakness(a.id)).slice(0, 15)).map(byLevel);
    } else {
      const due = shuffle(all.filter(it => isDue(it.id)));
      const learning = shuffle(all.filter(it => level(it.id) < 3)).sort((a, b) => level(a.id) - level(b.id));
      let pick = [...due.slice(0, 4), ...learning].slice(0, SESSION_SIZE);
      if (pick.length < SESSION_SIZE) pick = pick.concat(due.slice(4, 4 + SESSION_SIZE - pick.length));
      if (!pick.length) {
        pick = shuffle(all).slice(0, SESSION_SIZE);
        queue = pick.map(it => ({ ...it, mode: "write" }));
      } else {
        queue = shuffle(pick).map(it => isDue(it.id) ? { ...it, mode: "write" } : byLevel(it));
      }
    }
    if (fmt === "mcq" || fmt === "write") queue = queue.map(it => it.type === "case" || it.followup || it.opts || it.desarrollo ? it : { ...it, mode: fmt });
    if ((mode === "all" || mode === "endless") && !custom && !soloTest) queue = conEjercicios(queue, scopeTemas(tema, everything), fmt === "write");
    if (!queue.length) { toast(mode === "review" ? `Ahora no tienes repasos pendientes${everything ? "" : " en este tema"}.` : "Todavía no hay fallos que repasar aquí."); return; }
    const roundTotal = mode === "all" ? all.length : 0;
    const roundBase = mode === "all" ? all.length - queue.length : 0;
    state = { ...state, view: "question", session: { fam, tema, mode, fmt, soloTest, everything, exam: mode === "exam", queue, idx: 0, ok: 0, total: 0, combo: 0, requeued: new Set(), answers: [], roundTotal, roundBase } };
    if (mode === "endless") {
      // Racha: tras acertar una normal salen preguntas trampa y de examen hasta el primer fallo (primero las de la categoría elegida y las menos sabidas)
      const inCat = it => (endlessCat && catOf(it) === endlessCat ? 0 : 1);
      Object.assign(state.session, { from: everything ? "sinfin" : "home", trampaPool: rachaPool(shuffle(all.filter(it => it.trampa).concat(pasU())), inCat, it => (progress.items[it.id] ? 1 + level(it.id) : 0)) });
    } else if (mode === "all") {
      // La misma racha en la práctica del tema: tras acertar una normal, trampas, casos y preguntas de examen del tema (también las de otros años) hasta el primer fallo
      state.session.trampaPool = dificilPool(all, tema, everything);
    }
    keyHandler = null;
    window.scrollTo({ top: 0 });
    render();
  }

  // ---------- Ejercicio de tablas «No confundir» (12/11/2026, Ander) ----------
  // (20/11/2026, Ander) Ya no es novedad ni va antes que el resto: es un tipo de ejercicio más, con la misma
  // frecuencia que «verdadero o falso», «une» y «huecos» (ver conEjercicios).
  // Cada tabla hecha queda en progress.tablasEj[id] = { t, n, err, qok, qn, fails }: primero salen las nunca hechas y las falladas.
  function tablasOrden(temasScope) {
    if (!window.TablaEj) return [];
    const tabs = temasScope.flatMap(t => TablaEj.tablesOf(t.id).map(x => ({ ...x, tema: t })));
    const D = progress.tablasEj || {};
    const score = x => { const d = D[x.id]; return !d ? 0 : (d.err || d.qok < d.qn ? 1 : 2) + d.t / 1e13; };
    return shuffle(tabs).sort((a, b) => score(a) - score(b));
  }
  // ---------- (13/11/2026) Ejercicios nuevos en la práctica: ¿cuál es falsa/verdadera?, une y rellena los huecos ----------
  // Salen de las fichas (no hay que escribir nada por tema) y van mezclados con las preguntas, uno cada 6 más o menos.
  // No cuentan en la ronda ni en el repaso espaciado: suman a la meta diaria, a la racha y al búho.
  const EJ_FIELDS = ["que", "origen", "patogenia", "quien", "frecuencia", "donde", "aspecto", "clave", "dx", "tto", "evolucion", "histo", "cifras", "agente", "funcion", "exploracion", "irudia", "cuando", "utilidad", "deficit", "prevencion"];
  let EJ_T0 = null;
  const ejT = () => EJ_T0 ||= EU_T ? {
    falsa: "Zein da GEZURRA?", egia: "Zein da EGIA?", lotu: "Lotu", lotuQ: "Lotu bakoitza bere datuarekin", bete: "Bete hutsuneak", beteQ: "Osatu esaldia",
    zuzendu: "Zuzendu", jarraitu: "Jarraitu", ok: ["Ondo!", "Hori da!", "Zuzena!"], ko: "Ia-ia. Hurrengoan!", deNor: n => `Hau «${n}»-ri dagokio.`,
    huts: n => `Ukitu hitz bat hutsunea betetzeko${n > 1 ? " (ordenan)" : ""}. Hutsune bat ukituz gero, hustu egiten da.`, akats: n => `${n} akats`, chip: { falsa: "Egia ala gezurra", lotu: "Lotu", bete: "Hutsuneak" }
  } : {
    falsa: "¿Cuál es FALSA?", egia: "¿Cuál es VERDADERA?", lotu: "Une", lotuQ: "Une cada una con su dato", bete: "Rellena los huecos", beteQ: "Completa la frase",
    zuzendu: "Corregir", jarraitu: "Continuar", ok: ["¡Bien!", "¡Eso es!", "¡Correcto!"], ko: "Casi. ¡A la próxima!", deNor: n => `Esto es de «${n}».`,
    huts: n => `Toca una palabra para rellenar el hueco${n > 1 ? " (en orden)" : ""}. Si tocas un hueco, se vacía.`, akats: n => `${n} fallo${n === 1 ? "" : "s"}`, chip: { falsa: "Verdadero o falso", lotu: "Une", bete: "Huecos" }
  };
  const ejStems = t => new Set(norm(plain(t)).split(" ").filter(w => w.length > 4).map(w => w.slice(0, 6)));
  const ejParecido = (a, b) => { const A = ejStems(a), B = ejStems(b); if (!A.size || !B.size) return 0; let n = 0; for (const x of A) if (B.has(x)) n++; return n / Math.min(A.size, B.size); };
  // Primera frase de un campo (sin partir una marca [[…]]), recortada si es muy larga
  function ejFrase(t, max = 190) {
    const s = String(t || "").trim();
    let cut = s.length, depth = 0, par = 0;
    for (let i = 0; i < s.length; i++) {
      if (s.startsWith("[[", i)) depth++; else if (s.startsWith("]]", i)) depth = Math.max(0, depth - 1);
      else if (s[i] === "(") par++; else if (s[i] === ")") par = Math.max(0, par - 1);
      // fin de frase: «.» o «;» fuera de marcas y paréntesis, no tras un número («3. belaunaldia»)
      else if (!depth && !par && /[.;]/.test(s[i]) && !/\d/.test(s[i - 1]) && /\s/.test(s[i + 1] || "") && i > 25) { cut = i; break; }
    }
    let f = s.slice(0, cut).trim();
    if (plain(f).length > max) { const p = plain(f); f = p.slice(0, p.lastIndexOf(" ", max)) + "…"; }
    return f;
  }
  const ejCampos = f => EJ_FIELDS.filter(k => typeof f[k] === "string" && !sinCampo(f, k) && plain(f[k]).length >= 18);
  function ejVF(tema, fam, f) {
    const pool = (fam.fichas.length >= 3 ? fam.fichas : tema.familias.flatMap(x => x.fichas)).filter(g => g !== f && fichaKind(g) === fichaKind(f));
    const mine = shuffle(ejCampos(f));
    const verdadera = Math.random() < .35;
    if (verdadera) {
      for (const field of mine) {
        const otros = shuffle(pool.filter(g => g[field] && !sinCampo(g, field) && ejParecido(g[field], f[field]) < .3)).slice(0, FALSAS);
        if (otros.length >= 3) return { kind: "falsa", egia: true, f, fam, tema, opts: shuffle([{ ok: true, field, t: ejFrase(f[field]) }, ...otros.map(g => ({ field, t: ejFrase(g[field]), de: g.nombre }))]) };
      }
      return null;
    }
    if (mine.length < 4) return null;
    for (const field of mine) {
      const g = shuffle(pool.filter(g => g[field] && !sinCampo(g, field) && ejParecido(g[field], f[field]) < .3))[0];
      if (!g) continue;
      const verdad = mine.filter(k => k !== field).slice(0, mine.length > FALSAS ? FALSAS : 3).map(k => ({ field: k, t: ejFrase(f[k]) }));
      return { kind: "falsa", egia: false, f, fam, tema, opts: shuffle([...verdad, { ok: true, field, t: ejFrase(g[field]), de: g.nombre }]) };
    }
    return null;
  }
  function ejLotu(tema, fam) {
    // Con fichas de la misma familia si hay 4 con ese dato; si no, del mismo tema y del mismo tipo (enfermedad con enfermedad…)
    for (const field of shuffle(["tto", "agente", "clave", "dx", "que", "origen", "aspecto", "quien", "donde"])) {
      const kind = fichaKind(fam.fichas[0]);
      const enFam = fam.fichas.filter(f => f[field] && !sinCampo(f, field));
      const fichas = enFam.length >= 4 ? fam.fichas : tema.familias.flatMap(x => x.fichas).filter(f => fichaKind(f) === kind);
      const con = shuffle(fichas.filter(f => f[field] && !sinCampo(f, field) && plain(f[field]).length >= 12 && !norm(plain(f[field])).includes(norm(f.nombre.replace(/\s*\(.*?\)/g, "")))));
      const pick = [];
      for (const f of con) if (pick.every(p => ejParecido(p[field], f[field]) < .3)) { pick.push(f); if (pick.length === 4) break; }
      if (pick.length === 4) return { kind: "lotu", field, fam: enFam.length >= 4 ? fam : { ...fam, nombre: EU_T ? `${gaiaEU(tema.etiqueta)}` : `Tema ${tema.etiqueta}` }, tema, f: pick[0], pares: pick.map(f => ({ n: f.nombre, t: plain(ejFrase(f[field], 120)) })) };
    }
    return null;
  }
  function ejBete(tema, f, fam, marcas) {
    for (const field of shuffle(ejCampos(f))) {
      const txt = ejFrase(f[field], 260);
      const ms = [...txt.matchAll(/\[\[([acdtgnp]):(.+?)\]\]/g)].filter(m => m[2].length <= 40 && m[2].length >= 2);
      if (!ms.length || plain(txt).length < 35) continue;
      const huecos = shuffle(ms).slice(0, ms.length >= 2 && plain(txt).length > 80 ? 2 : 1).sort((a, b) => a.index - b.index);
      const resp = huecos.map(m => m[2]);
      const malas = [], cada = huecos.length > 1 ? 2 : 3;
      for (const m of huecos) {
        let n = 0;
        for (const x of shuffle(marcas[m[1]] || [])) {
          if (n >= cada) break;
          if (norm(plain(txt)).includes(norm(x)) || resp.concat(malas).some(y => norm(y) === norm(x) || norm(y).includes(norm(x)) || norm(x).includes(norm(y)))) continue;
          malas.push(x); n++;
        }
      }
      if (malas.length < 2) continue;
      return { kind: "bete", field, f, fam, tema, txt, huecos: huecos.map(m => m[0]), resp, banco: shuffle([...resp, ...malas]) };
    }
    return null;
  }
  // Mete los ejercicios en la cola: el primero tras 3 preguntas y luego uno cada 6, rotando los tipos
  // (falsa, une, huecos y tablas, todos con la misma frecuencia). Escribiendo solo van las tablas, al mismo ritmo que un tipo.
  function conEjercicios(queue, temasScope, soloTablas = false) {
    if (queue.length < 4) return queue;
    const fichas = temasScope.flatMap(t => t.familias.flatMap(fam => fam.fichas.map(f => ({ t, fam, f }))));
    const tabs = tablasOrden(temasScope);
    let kt = 0;
    const tiposBase = [...(fichas.length && !soloTablas ? ["falsa", "lotu", "bete"] : []), ...(tabs.length ? ["tabla"] : [])];
    if (!tiposBase.length) return queue;
    const paso = soloTablas ? 28 : 7;
    const marcas = {};
    for (const t of temasScope) for (const fam of t.familias) for (const f of fam.fichas) for (const k of EJ_FIELDS) if (typeof f[k] === "string")
      for (const m of f[k].matchAll(/\[\[([acdtgnp]):(.+?)\]\]/g)) if (m[2].length <= 40) (marcas[m[1]] ||= new Set()).add(m[2]);
    for (const k in marcas) marcas[k] = [...marcas[k]];
    const tipos = shuffle(tiposBase), out = queue.slice(), usados = new Set();
    let n = 0, guard = 0;
    for (let at = 3; at <= out.length && n < 40 && guard < 400; guard++) {
      const tipo = tipos[n % tipos.length];
      if (tipo === "tabla") {
        if (kt < tabs.length) { const x = tabs[kt++]; out.splice(at, 0, { id: `tabla:${x.id}`, type: "tabla", tabla: x, tema: x.tema, novedad: false, mode: "tabla" }); at += paso; }
        n++; continue;
      }
      const c = fichas[Math.floor(Math.random() * fichas.length)];
      const ej = tipo === "falsa" ? ejVF(c.t, c.fam, c.f) : tipo === "lotu" ? ejLotu(c.t, c.fam) : ejBete(c.t, c.f, c.fam, marcas);
      const key = ej && `${tipo}:${tipo === "lotu" ? c.fam.id : c.f.id}`;
      if (!ej || usados.has(key)) { if (guard % 25 === 24) n++; continue; }
      usados.add(key);
      out.splice(at, 0, { ...ej, id: `ejer:${key}:${n}`, type: "ejer", mode: "ejer" });
      n++; at += paso;
    }
    return out;
  }
  // (28/11/2026, Ander) Une, verdadero o falso y huecos guardan su resultado (antes solo sumaban a la meta del día y no se podía medir
  // cuánto se aciertan): progress.ejer["tipo:ficha o bloque:campo"] = { ok, ko, t } (+ err: fallos al unir).
  function gradeEjer(good, item, errores) {
    if (item?.kind) {
      const k = `${item.kind}:${item.kind === "lotu" ? item.fam?.id : item.f?.id}${item.field ? ":" + item.field : ""}`;
      const p = (progress.ejer ||= {})[k] || { ok: 0, ko: 0 };
      progress.ejer[k] = { ok: p.ok + (good ? 1 : 0), ko: p.ko + (good ? 0 : 1), t: Date.now(), ...(errores != null ? { err: (p.err || 0) + errores } : {}) };
    }
    const s = state.session;
    s.total += 1; if (good) s.ok += 1;
    s.combo = good ? s.combo + 1 : 0;
    s.best = Math.max(s.best || 0, s.combo);
    owlReact(s, good);
    const key = todayKey();
    progress.daily[key] = (progress.daily[key] || 0) + 1;
    save();
    updateDaily(true);
    if (progress.daily[key] === progress.goal) { toast(EU_T ? `Eguneko helburua beteta! ${progress.goal} galdera gaur.` : `¡Meta diaria cumplida! ${progress.goal} preguntas hoy.`); confetti(); }
  }
  function ejFeedback(good, extra = "") {
    const after = document.getElementById("after");
    after.innerHTML = `${extra}<div class="feedback ${good ? "ok" : "ko"}"><span class="fb-badge">${good ? "✓" : "✗"}</span><span class="fb-msg"><b>${good ? pick(ejT().ok) : ejT().ko}</b></span>
      <span class="fb-actions"><button class="btn primary" type="button" data-next>${ejT().jarraitu} ↵</button></span></div>`;
    after.querySelector("[data-next]").onclick = next;
    after.querySelector("[data-next]").focus({ preventScroll: true });
    after.scrollIntoView({ behavior: "smooth", block: "nearest" });
    keyHandler = e => { if (e.key === "Enter" || e.key === "ArrowRight") { e.preventDefault(); next(); } };
  }
  function renderEjer(item) {
    const s = state.session;
    const fc = COLORS[item.fam.color];
    const pct = s.mode === "endless" ? Math.round(s.idx % 20 / 20 * 100) : Math.round(s.idx / s.queue.length * 100);
    const titulo = item.kind === "falsa" ? (item.egia ? ejT().egia : ejT().falsa) : item.kind === "lotu" ? ejT().lotuQ : ejT().beteQ;
    const sobre = item.kind === "lotu" ? `${esc(item.fam.nombre)} · ${esc(LABELS[item.field] || "")}` : `${esc(item.f.nombre)}${item.kind === "bete" ? ` · ${esc(LABELS[item.field] || "")}` : ""}`;
    app.innerHTML = `
      <div class="q-top" style="--fc:${fc}">
        <button class="q-close" type="button" data-quit aria-label="Salir">×</button>
        <div class="bar"><i style="--w:${pct}%"></i></div>
        <span class="q-count">${s.mode === "endless" ? `${s.idx + 1} · ✓ ${s.ok}` : esc(item.tema.etiqueta)}</span>
        <span class="mode ej">${ejT().chip[item.kind]}</span>
        <div class="q-owl" data-owl aria-hidden="true"></div>
      </div>
      <section class="q-card enter hero ej-card ej-k-${item.kind}" style="--fc:${fc}">
        <div class="q-hero"><span class="kicker q-kicker">${sobre}</span><h2 class="q-question">${titulo}</h2></div>
        <div id="zone"></div>
      </section>`;
    app.querySelector("[data-quit]").onclick = () => setView({ view: s.fam ? "family" : s.from || "home" });
    owlPose("leyendo");
    const zone = document.getElementById("zone");
    if (item.kind === "falsa") {
      zone.innerHTML = `<div class="opts tq">${item.opts.map((o, k) => `<button class="opt static" type="button" data-k="${k}"><span class="k k${k}">${LETRAS[k]}</span><span><b>${esc(LABELS[o.field] || "")}:</b> ${esc(plain(o.t))}</span></button>`).join("")}</div><div id="after"></div>`;
      const bs = [...zone.querySelectorAll(".opt")];
      const choose = k => {
        if (bs[k].disabled) return;
        const good = !!item.opts[k].ok;
        bs.forEach((b, j) => { b.disabled = true; const o = item.opts[j];
          if (o.ok) { b.classList.add("ok"); b.querySelector(".k").textContent = "✓"; } else if (j === k) { b.classList.add("ko"); b.querySelector(".k").textContent = "✗"; }
          if (o.de) b.insertAdjacentHTML("beforeend", `<small class="ej-de">${esc(ejT().deNor(o.de))}</small>`); });
        if (good) sparks(bs[k]);
        gradeEjer(good, item); ejFeedback(good);
      };
      bs.forEach((b, k) => b.onclick = () => choose(k));
      keyHandler = e => { const n = Number(e.key) - 1, l = LETRAS.indexOf(e.key.toUpperCase()), k = n >= 0 ? n : l; if (k >= 0 && k < 4) choose(k); };
    } else if (item.kind === "lotu") {
      const izq = shuffle(item.pares.map((p, i) => ({ ...p, i }))), der = shuffle(item.pares.map((p, i) => ({ ...p, i })));
      zone.innerHTML = `<div class="ej-lotu"><div class="ej-col">${izq.map(p => `<button type="button" class="ej-l" data-i="${p.i}">${esc(p.n)}</button>`).join("")}</div>
        <div class="ej-col">${der.map(p => `<button type="button" class="ej-r" data-i="${p.i}">${esc(p.t)}</button>`).join("")}</div></div><p class="hint ej-hint"></p><div id="after"></div>`;
      let sel = null, errores = 0, hechos = 0, buenas = 0;
      const hint = zone.querySelector(".ej-hint");
      const pinta = () => { zone.querySelectorAll(".ej-l,.ej-r").forEach(b => b.classList.toggle("sel", b === sel)); };
      zone.querySelectorAll(".ej-l,.ej-r").forEach(b => b.onclick = () => {
        if (b.disabled) return;
        if (!sel || sel.className.split(" ")[0] === b.className.split(" ")[0]) { sel = b; return pinta(); }
        const a = sel; sel = null;
        if (a.dataset.i === b.dataset.i) {
          hechos++;
          [a, b].forEach(x => { x.disabled = true; x.classList.remove("sel"); x.classList.add("done", `c${buenas + 1}`); }); buenas++;
        } else {
          // (21/11) Ander: ver la buena sin tener que acabar a ciegas. Al fallar, se une sola la pareja correcta de lo que tocaste primero,
          // con su color como las demás (nada de rojo ni ✗ en una pareja que está bien: confunde)
          errores++; hint.textContent = ejT().akats(errores);
          b.classList.add("bad"); setTimeout(() => b.classList.remove("bad"), 450);
          const otro = zone.querySelector(`.${a.classList.contains("ej-l") ? "ej-r" : "ej-l"}[data-i="${a.dataset.i}"]`);
          hechos++;
          [a, otro].forEach(x => { x.disabled = true; x.classList.remove("sel"); x.classList.add("done", `c${buenas + 1}`); }); buenas++;
        }
        if (hechos === 4) {
          // Al acabar, cada respuesta al lado de su pareja
          const colR = zone.querySelectorAll(".ej-col")[1];
          zone.querySelectorAll(".ej-l").forEach(l => colR.append(zone.querySelector(`.ej-r[data-i="${l.dataset.i}"]`)));
          // Acabado = todo bien unido: siempre en verde. Los fallos solo cuentan por dentro (la pregunta vuelve en el repaso)
          const good = errores === 0; if (good) sparks(b); gradeEjer(good, item, errores); ejFeedback(true);
        }
        pinta();
      });
      keyHandler = null;
    } else {
      const partes = []; let rest = item.txt;
      item.huecos.forEach((h, k) => { const at = rest.indexOf(h); partes.push(rich(rest.slice(0, at), false), `<button type="button" class="ej-slot" data-s="${k}">&nbsp;</button>`); rest = rest.slice(at + h.length); });
      partes.push(rich(rest, false));
      zone.innerHTML = `<p class="ej-frase">${partes.join("")}</p><div class="ej-banco">${item.banco.map((w, k) => `<button type="button" class="ej-chip" data-w="${k}">${esc(w)}</button>`).join("")}</div>
        <p class="hint">${ejT().huts(item.huecos.length)}</p><div class="ej-go"><button class="btn primary" type="button" data-check disabled>${ejT().zuzendu}</button></div><div id="after"></div>`;
      const slots = [...zone.querySelectorAll(".ej-slot")], chips = [...zone.querySelectorAll(".ej-chip")], fill = slots.map(() => null);
      const check = zone.querySelector("[data-check]");
      const pinta = () => { slots.forEach((sl, k) => { sl.textContent = fill[k] == null ? " " : item.banco[fill[k]]; sl.classList.toggle("full", fill[k] != null); });
        chips.forEach((c, k) => c.disabled = fill.includes(k)); check.disabled = fill.includes(null); };
      chips.forEach((c, k) => c.onclick = () => { const at = fill.indexOf(null); if (at >= 0) { fill[at] = k; pinta(); } });
      slots.forEach((sl, k) => sl.onclick = () => { if (!sl.dataset.lock) { fill[k] = null; pinta(); } });
      check.onclick = () => {
        let good = true;
        slots.forEach((sl, k) => { const ok = norm(item.banco[fill[k]]) === norm(item.resp[k]); good &&= ok; sl.dataset.lock = 1; sl.classList.add(ok ? "ok" : "ko"); if (!ok) sl.insertAdjacentHTML("afterend", `<span class="ej-sol">${esc(item.resp[k])}</span>`); });
        chips.forEach(c => c.disabled = true); check.remove();
        if (good) sparks(slots[slots.length - 1]);
        gradeEjer(good, item); ejFeedback(good);
      };
      keyHandler = e => { if (e.key === "Enter" && !check.disabled && check.isConnected) { e.preventDefault(); check.click(); } };
    }
  }
  function renderTablaItem(item) {
    const s = state.session;
    const pct = s.mode === "endless" ? Math.round(s.idx % 20 / 20 * 100) : Math.round(s.idx / s.queue.length * 100);
    app.innerHTML = `
      <div class="q-top">
        <button class="q-close" type="button" data-quit aria-label="Salir">×</button>
        <div class="bar"><i style="--w:${pct}%"></i></div>
        <span class="q-count">${EU_T ? "Taula" : "Tabla"} · ${esc(item.tema.etiqueta)}</span>
      </div>
      <div class="tej-wrap" id="tejRoot"></div>`;
    app.querySelector("[data-quit]").onclick = () => setView({ view: s.fam ? "family" : s.from || "home" });
    keyHandler = null;
    TablaEj.mount(document.getElementById("tejRoot"), {
      tabla: item.tabla, novedad: item.novedad,
      onDone: r => {
        progress.tablasEj ||= {};
        const prev = progress.tablasEj[item.tabla.id] || {};
        progress.tablasEj[item.tabla.id] = { t: Date.now(), n: (prev.n || 0) + 1, err: r.errors, qok: r.quizOk, qn: r.quizN, ...(r.fails.length ? { fails: r.fails.slice(0, 8) } : {}) };
        if (item.novedad || !progress.novTablas) progress.novTablas = { t: Date.now(), asig: SUBJECT, ...(r.voto ? { voto: r.voto } : {}) };
        save();
        next();
      }
    });
  }

  // Encabezado de la pregunta: la familia, salvo que chive la respuesta (p. ej. «Liquen plano» en un «¿Qué es?»
  // o «Sarcoidosis» en un caso cuya respuesta es «Una sarcoidosis»); entonces solo el número de tema
  function famKicker(item, answer) {
    const { fam, tema } = item;
    if (item.opts) return fam.nombre;
    const ans = " " + norm(answer || "") + " ";
    const leak = norm(fam.nombre).split(" ").some(w => w.length >= 5 && ans.includes(" " + (w.length > 6 ? w.slice(0, -2) : w)));
    return leak ? (EU_T ? gaiaEU(tema.etiqueta) : `Tema ${tema.etiqueta}`) : fam.nombre;
  }
  // Posición en la ronda del tema: las ya hechas (sin contar repeticiones de fallos ni las de la racha que no son del tema) + la actual
  const roundPos = (s, item) => {
    const done = progress.rounds?.[s.tema.id]?.done || [];
    return Math.min(done.length + (done.includes(item.id) || item.id.startsWith("pasado:") ? 0 : 1), s.roundTotal);
  };
  function renderQuestion() {
    const s = state.session;
    s.t0 ||= Date.now();
    const item = s.queue[s.idx];
    if (item.type === "tabla") return renderTablaItem(item);
    if (item.type === "ejer") return renderEjer(item);
    const { f, fam, tema } = item;
    const fc = COLORS[fam.color];
    const pct = s.mode === "endless" ? Math.round(s.idx % 20 / 20 * 100) : Math.round(s.idx / s.queue.length * 100);
    let prompt = "";
    const photoF = item.opts ? null : item.type === "qa" && !item.n && !item.kasu ? qaPhoto(item) : item.type === "field" && VISUAL_FIELDS.has(item.field) ? null : f;
    const sideList = photoF ? verFotos(photoF) : [];
    const photoNum = sideList[Math.floor(Math.random() * sideList.length)];
    const sidePhoto = photoNum ? `<img class="q-side-photo" ${qimg(tema.img(photoNum))} alt="Foto clínica de la ficha" data-zoom>` : "";
    if (item.type === "field" && item.followup) {
      prompt = `<span class="kicker">Caso clínico · continuación</span><h2>${esc(f.nombre)}</h2><p class="q-clue"><strong>${item.field === "tto" ? "¿Qué tratamiento pondrías?" : "¿Cómo lo confirmarías?"}</strong></p>`;
    } else if (item.type === "field") {
      prompt = `<div class="q-head ${sidePhoto ? "has-photo" : ""}"><div><span class="kicker q-kicker">${esc(fam.nombre)}</span><h2>${esc(f.nombre)}</h2><p class="q-clue"><strong>${qCampo(f, item.field)}</strong></p></div>${sidePhoto}</div>`;
    } else if (item.type === "identify") {
      prompt = `<div class="q-head ${sidePhoto ? "has-photo" : ""}"><div><span class="kicker q-kicker">${esc(famKicker(item, f.nombre))} · ${EU_T ? "Zer da?" : "¿Qué es?"}</span><p class="q-clue static">${rich(clueOf(fam, f), false)}</p></div>${sidePhoto}</div>`;
    } else if (item.type === "qa" && item.kasu) {
      const k = item.kasu;
      prompt = `<span class="kicker">${esc(KASU_1)} · ${esc(k.titulo)} · ${item.kq + 1}/${k.galderak.length}</span>
        <details class="kasu-box" open><summary>${EU ? "Historia klinikoa" : "Historia clínica"}</summary>${histHtml(k)}${kasuFotos(k, tema, src => `class="q-photo" ${qimg(src)}`)}</details>
        <h2 class="q-question">${esc(item.q)}</h2>`;
    } else if (item.type === "qa" && item.n) {
      prompt = `<span class="kicker q-kicker">${esc(famKicker(item, item.a))} · Foto</span><h2 class="q-question">${esc(item.q)}</h2><img class="q-photo" ${qimg(tema.img(item.n))} alt="Foto" data-zoom>`;
    } else if (item.type === "qa") {
      prompt = `<div class="q-head ${sidePhoto ? "has-photo" : ""}"><div><span class="kicker q-kicker">${item.caso ? (CFG.casoTag || "🩺 Caso clínico · ") : ""}${esc(famKicker(item, item.a))}${item.fuera ? (EU ? " · apunteetatik kanpo" : " · fuera de tus apuntes") : ""}${item.nof ? (EU ? " · kopia ez ofiziala" : " · copia no oficial") : ""}</span><h2 class="q-question">${item.chungo ? chungoQ(item.q) : esc(item.q)}</h2>${item.aviso && !state.session?.idx ? `<p class="q-aviso" style="margin:12px 0 0;padding:9px 13px;border-radius:12px;background:rgba(255,255,255,.18);color:#fff;font-size:.9rem;line-height:1.45">ⓘ ${esc(item.aviso)}</p>` : ""}</div>${sidePhoto}</div>${item.pimg ? `<img class="q-photo q-ekg" ${qimg(item.pimg)} alt="${EU ? "Galderaren irudia" : "Imagen de la pregunta"}" data-zoom>` : ""}`;
    } else if (item.type === "case") {
      prompt = `<span class="kicker">Caso clínico · Tema ${tema.etiqueta}</span>
        <div class="q-head ${sidePhoto ? "has-photo" : ""}"><div class="case-text">${item.v.map(([lab, txt]) => `<p><b>${esc(lab)}.</b> ${esc(txt)}</p>`).join("")}</div>${sidePhoto}</div>
        <p class="q-clue"><strong>¿Cuál es el diagnóstico más probable?</strong></p>`;
    } else if (item.followup) {
      prompt = "";
    } else {
      prompt = EU_T ? `<span class="kicker q-kicker">Irudia</span><h2>Zer da?</h2><img class="q-photo" ${qimg(tema.img(item.n))} alt="Irudia" data-zoom>`
        : `<span class="kicker q-kicker">Foto clínica</span><h2>¿Qué es?</h2><img class="q-photo" ${qimg(tema.img(item.n))} alt="Foto clínica" data-zoom>`;
    }
    const mode = (s.mode === "pasados" && item.anos ? `<span class="combo racha">📜 ${esc(item.anos.map(pasadoCorto).join(" · "))}</span>` : item.racha || s.mode === "dificil" ? `<span class="combo racha">${item.chungo ? (EU_T ? "🧠 Datu zaila" : "🧠 Dato chungo") : item.opts ? "📜 Examen real" : item.examen ? "📝 Tipo examen" : "🪤 Trampa"}</span>` : s.combo >= 3 ? `<span class="combo">×${s.combo}</span>` : "") + (s.exam
      ? `<span class="mode exam">${EU_T ? "Azterketa" : "Examen"} · ${s.idx + 1}/${s.queue.length}</span>`
      : item.desarrollo ? `<span class="mode write">✍️ ${DESA_T.fam}</span>` : item.mode === "write" ? `<span class="mode write">✎ Escribe</span>` : `<span class="mode"${item.multi ? "" : " data-abcd"}>${item.multi ? (EU_T ? "☑ Batzuk" : "☑ Varias") : item.opts?.length === 5 ? "A · B · C · D · E" : "A · B · C · D"}</span>`);
    app.innerHTML = `
      <div class="q-top" style="--fc:${fc}">
        <button class="q-close" type="button" data-quit aria-label="Salir">×</button>
        <div class="bar"><i style="--w:${pct}%"></i></div>
        <span class="q-count">${s.mode === "endless" ? `${s.idx + 1} · ✓ ${s.ok}` : s.mode === "all" && s.roundTotal ? `${roundPos(s, item)}/${s.roundTotal}${item.racha && (item.id.startsWith("pasado:") || (progress.rounds?.[s.tema.id]?.done || []).includes(item.id)) ? " · 🪤 extra" : ""}` : `${s.idx + 1}/${s.queue.length}`}</span>
        ${mode}
        ${ME_ON && !s.exam ? `<button class="me-tog${meOn() ? " on" : ""}" type="button" data-me-tog aria-pressed="${meOn()}" title="${EU_T ? "Erantzun ondoren, apunteetako diapositiba" : "Tras responder, la diapositiva del apunte"}">📖 <span>${EU_T ? "Ikasteko modua" : "Modo estudio"}</span></button>` : ""}
        <div class="q-owl" data-owl aria-hidden="true"></div>
      </div>
      <section class="q-card enter ${prompt ? "hero" : ""}" style="--fc:${fc}">
        ${prompt ? `<div class="q-hero">${prompt}</div>` : ""}
        <div id="zone"></div>
        ${NEW_HOME && saveIdOf(item) ? `<div class="q-save-row"><button class="q-save" type="button" data-save></button></div>` : ""}
      </section>`;
    const saveBtn = app.querySelector("[data-save]");
    if (saveBtn) {
      const sid = saveIdOf(item);
      const paint = () => { const on = isSaved(sid); saveBtn.classList.toggle("on", on); saveBtn.textContent = on ? "⭐ Guardada en Para recordar" : "☆ Guardar para recordar"; };
      paint();
      saveBtn.onclick = () => { if (isSaved(sid)) unsave(sid); else markSaved(sid, "yo"); save(); paint(); };
    }
    app.querySelector("[data-quit]").onclick = () => {
      if (s.exam && s.idx > 0 && !confirm("¿Salir del examen? No se guardará la nota.")) return;
      setView({ view: s.fam ? "family" : s.from || "home" });
    };
    bindZoom();
    owlPose("leyendo");
    if (item.mode === "flash") renderFlash(item);
    else if (item.mode === "mcq") renderOptions(item);
    else renderWrite(item);
  }

  function renderFlash(item) {
    const zone = document.getElementById("zone");
    const f = item.f;
    zone.innerHTML = `<div class="cta-row" style="justify-content:center"><button class="btn primary" type="button" data-reveal>Mostrar respuesta ↵</button></div><div id="after"></div>`;
    const reveal = () => {
      zone.querySelector(".cta-row").remove();
      const facts = item.type === "qa" ? [] : ["aspecto", "clave", "contexto", "quien"].filter(k => f[k]).slice(0, 2);
      const after = document.getElementById("after");
      after.innerHTML = `<div class="answer"><span class="lab">${esc(item.fam.nombre)}</span>${item.type === "qa" ? `<div class="flash-fact">${rich(item.a)}</div>` : `<strong class="flash-name">${esc(f.nombre)}</strong>`}
          ${facts.map(k => `<div class="flash-fact"><span class="lab">${LABELS[k]}</span>${rich(f[k])}</div>`).join("")}</div>
        ${gradeBtns(item, "Dudé")}`;
      const decide = g => { grade(item, `write-${g}`); next(); };
      after.querySelectorAll("[data-g]").forEach(b => b.onclick = () => decide(b.dataset.g));
      keyHandler = e => { const m = { 1: "no", 2: "mid", 3: "yes" }; if (m[e.key]) decide(m[e.key]); };
    };
    zone.querySelector("[data-reveal]").onclick = reveal;
    keyHandler = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); reveal(); } };
  }

  const isTextItem = item => item.type === "field" || item.type === "qa";
  const answerRaw = item => item.type === "field" ? item.f[item.field] : item.type === "qa" ? item.a : item.f.nombre;
  const answerLabel = item => item.type === "field" ? `${LABELS[item.field]} · ${esc(item.f.nombre)}` : item.opts ? (EU_T ? "Erantzuna" : "Respuesta") : item.desarrollo ? (EU_T ? "Eredu-erantzuna" : "Respuesta modelo") : item.type === "qa" ? (EU_T ? "Apunteetako erantzuna" : "Respuesta del apunte") : (EU_T ? "Hau da" : "Es");

  function renderOptions(item) {
    const zone = document.getElementById("zone");
    if (item.multi) return renderMulti(item, zone);
    const opts = optionsFor(item);
    // Sin falsas que valgan (todas se delataban), se pide escrita en vez de en test
    if (SIN_TEST.has(item.id)) return renderWrite(item);
    zone.innerHTML = `<div class="opts tq">${opts.map((o, k) =>
      `<button class="opt static" type="button" data-k="${k}"><span class="k k${k}">${LETRAS[k] || k + 1}</span><span>${optTxt(o.text)}</span></button>`).join("")}</div>
      <div id="after"></div><p class="hint">${EU_T ? "Teklatua" : "Teclado"}: ${LETRAS[0]}–${LETRAS[opts.length - 1]} ${EU_T ? "edo" : "o"} 1–${opts.length}</p>`;
    { const ab = document.querySelector("[data-abcd]"); if (ab) ab.textContent = LETRAS.slice(0, opts.length).split("").join(" · "); }
    const buttons = [...zone.querySelectorAll(".opt")];
    const choose = k => {
      if (buttons[k].disabled) return;
      const ok = opts[k].ok;
      if (state.session.exam) {
        buttons.forEach((b, j) => { b.disabled = true; b.classList.add(j === k ? "picked" : "dim"); });
        if (!ok) recordConfusion(item, opts[k]);
        grade(item, ok ? "mcq-ok" : "mcq-ko", opts[k].raw || opts[k].text);
        keyHandler = null;
        setTimeout(next, 380);
        return;
      }
      // Sin subrayados en las opciones (ni antes ni después): solo en el «Por qué».
      // Las que no son ni la buena ni la tuya se recogen en una línea.
      buttons.forEach((b, j) => {
        b.disabled = true;
        if (opts[j].ok) { b.classList.add("ok"); b.querySelector(".k").textContent = "✓"; }
        else if (j === k) { b.classList.add("ko"); b.querySelector(".k").textContent = "✗"; }
        else b.classList.add("fold");
      });
      if (ok) sparks(buttons[k]);
      if (!ok) recordConfusion(item, opts[k]);
      grade(item, ok ? "mcq-ok" : "mcq-ko", opts[k].raw || opts[k].text);
      showFeedback(item, ok, ok ? null : opts[k]);
    };
    buttons.forEach((b, k) => b.onclick = () => choose(k));
    keyHandler = e => { const n = Number(e.key) - 1, l = LETRAS.indexOf(e.key.toUpperCase()), k = n >= 0 ? n : l; if (k >= 0 && k < opts.length) choose(k); };
  }

  // (28/11/2026, Ander) Respuesta múltiple: marcas las verdaderas (puede ser ninguna) y corriges; vale solo si aciertas el conjunto.
  // Al corregir: ✓ verdadera marcada · «te faltó» verdadera sin marcar · ✗ falsa marcada (con su porqué).
  function renderMulti(item, zone) {
    const M = item.multi, sel = new Set();
    zone.innerHTML = `<div class="opts tq multi">${M.map(([t], k) =>
      `<button class="opt static" type="button" data-k="${k}" aria-pressed="false"><span class="k k${k}">${LETRAS[k]}</span><span>${optTxt(t)}</span></button>`).join("")}</div>
      <div class="multi-go"><button class="btn primary" type="button" data-corrige>${EU_T ? "Zuzendu" : "Corregir"} ↵</button><small>${EU_T ? "Markatu egiazkoak (bat ere ez, batzuk edo denak)" : "Marca las verdaderas (ninguna, algunas o todas)"}</small></div>
      <div id="after"></div><p class="hint">${EU_T ? "Teklatua" : "Teclado"}: ${LETRAS[0]}–${LETRAS[M.length - 1]} ${EU_T ? "markatzeko" : "para marcar"} · Enter ${EU_T ? "zuzentzeko" : "para corregir"}</p>`;
    const buttons = [...zone.querySelectorAll(".opt")];
    const toggle = k => { if (buttons[k].disabled) return; sel.has(k) ? sel.delete(k) : sel.add(k); buttons[k].classList.toggle("sel", sel.has(k)); buttons[k].setAttribute("aria-pressed", sel.has(k)); };
    const corrige = () => {
      const ok = M.every(([, v], k) => !!v === sel.has(k));
      const picked = [...sel].sort().map(k => LETRAS[k]).join("+") || (EU_T ? "bat ere ez" : "ninguna");
      zone.querySelector(".multi-go").remove();
      grade(item, ok ? "mcq-ok" : "mcq-ko", picked);
      if (state.session.exam) { buttons.forEach(b => b.disabled = true); keyHandler = null; setTimeout(next, 380); return; }
      buttons.forEach((b, k) => {
        const v = !!M[k][1], s = sel.has(k);
        b.disabled = true; b.classList.remove("sel");
        b.classList.add(...(v ? (s ? ["ok"] : ["ok", "falta"]) : s ? ["ko"] : ["fold"]));
        b.querySelector(".k").textContent = v ? (s ? "✓" : "!") : s ? "✗" : LETRAS[k];
        const nota = v && !s ? (EU_T ? "Egia zen, eta ez zenuen markatu." : "Era verdadera y no la marcaste.")
          : !v && s ? (M[k][2] || (EU_T ? "Gezurra da" : "Es falsa")) : "";
        if (nota) b.insertAdjacentHTML("afterend", `<div class="opt-no"><b>${v ? (EU_T ? "Falta" : "Te faltó") : (EU_T ? "Gezurra" : "Es falsa")}</b>${rich(nota, false)}</div>`);
      });
      if (ok) sparks(buttons[0]);
      showFeedback(item, ok, null);
    };
    buttons.forEach((b, k) => b.onclick = () => toggle(k));
    zone.querySelector("[data-corrige]").onclick = corrige;
    keyHandler = e => {
      if (e.key === "Enter") { e.preventDefault(); return corrige(); }
      const n = Number(e.key) - 1, l = LETRAS.indexOf(e.key.toUpperCase()), k = n >= 0 ? n : l;
      if (k >= 0 && k < M.length) toggle(k);
    };
  }

  // ---- Test: piezas del diseño de 11/2026 ----
  const LETRAS = "ABCDE";
  const EU_T = EU; // etiquetas del test en euskera (solo si la asignatura está en euskera: SO va en castellano aunque tenga kasuLabel)
  // Opción: la parte antes de «:» en negrita (igual en todas, así no delata nada)
  const optTxt = t => { const x = esc(plain(t)), m = x.match(/^([^:.;,=]{4,32}):\s([\s\S]+)$/); return m ? `<b>${m[1]}:</b> ${m[2]}` : x; }; // solo etiquetas cortas («Tratamiento:»), nunca media frase
  // «Por qué» con forma: «Tema: a, b, c» → título + fichas; sin forma → párrafo
  function whyHTML(e) {
    const raw = String(e).trim().replace(/\.$/, ""), IN = "(?![^\\[]*\\]\\])"; // no cortar dentro de [[x:…]]
    let head = "", tail = raw;
    const c = raw.search(new RegExp(":\\s+" + IN));
    if (c > 0 && plain(raw.slice(0, c)).length <= 60) { head = plain(raw.slice(0, c)).replace(/\*\*/g, ""); tail = raw.slice(c).replace(/^:\s+/, ""); }
    let items = tail.split(new RegExp("(?:;\\s+|(?<=[a-zà-úñ0-9)]{3})\\.\\s+)" + IN));
    items = items.flatMap(it => { const p = it.split(new RegExp(",\\s+" + IN)); return p.length > 1 && p.every(x => plain(x).length <= 38) ? p : [it]; })
      .map(x => x.trim().replace(/\.$/, "")).filter(Boolean)
      .map(x => x.replace(/^(\[\[\w:)?(\S)/, (_, a, b) => (a || "") + b.toUpperCase()));
    // Píldoras cortas sin partir de línea («IL-/17»); las largas sí pueden partir
    const rw = x => rich(x, false).replace(/<mark class="mk([^"]*)"([^>]*)>([^<]*)<\/mark>/g, (m, c, a, t) => t.length <= 24 ? `<mark class="mk nb${c}"${a}>${t}</mark>` : m);
    const body = items.length > 1 ? `<ul>${items.map((x, k) => `<li style="animation-delay:${(.12 + k * .08).toFixed(2)}s"><span>${rw(x)}</span></li>`).join("")}</ul>`
      : `<p>${rw(items[0] || "")}.</p>`;
    return `<div class="whybox"><div class="wh"><i>💡</i>${EU_T ? "Zergatik" : "Por qué"}</div><div class="wb">${head ? `<h4><span>${esc(head)}</span></h4>` : ""}${body}</div></div>`;
  }
  // Chispas cortas a los lados de la tarjeta al acertar (sin tapar el texto)
  function sparks(el) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = el.closest(".q-card")?.getBoundingClientRect(), r = el.getBoundingClientRect();
    if (!card) return;
    const COLS = ["#1f9d6b", "#57c99c", "#f6cf4a", "#45a9d1", "#8f7ae0", "#ef7b88"];
    for (const side of [-1, 1]) for (let n = 0; n < 9; n++) {
      const d = document.createElement("i"), a = (Math.random() - .5) * 1.4, v = 40 + Math.random() * 50;
      d.className = "spark";
      d.style.cssText = `left:${side < 0 ? card.left + 6 : card.right - 6}px;top:${r.top + r.height / 2}px;background:${COLS[n % COLS.length]};--x:${side * Math.cos(a) * v}px;--y:${Math.sin(a) * v - 10}px`;
      document.body.append(d); setTimeout(() => d.remove(), 650);
    }
  }
  // Por qué está mal cada falsa (data/mal/temaN.js → window.ESTUDIO.mal[id][texto de la falsa])
  const malOf = (item, raw) => raw && (window.ESTUDIO.mal || {})[item.id]?.[raw];
  function showFeedback(item, ok, wrong) {
    for (const img of document.querySelectorAll("img[data-orig]")) img.src = img.dataset.orig;
    const after = document.getElementById("after");
    const full = isTextItem(item) && item.exp && document.querySelector("#zone .opts") ? ""
      : isTextItem(item)
      ? `<div class="answer"><span class="lab">${answerLabel(item)}</span>${rich(answerRaw(item))}</div>`
      : `<div class="answer"><span class="lab">Es</span><strong>${esc(item.f.nombre)}</strong>${item.f.clave ? `<div style="margin-top:6px">${rich(item.f.clave)}</div>` : ""}</div>`;
    const wrongNote = wrong && !isTextItem(item)
      ? `<div class="yours">Tu respuesta, «${esc(wrong.text)}», ${wrong.ficha?.aspecto ? `se ve así: ${esc(plain(wrong.ficha.aspecto))}` : "es otra ficha."}</div>` : "";
    // En los casos clínicos, al corregir cualquier pregunta se dice también qué enfermedad era el caso
    const dxK = item.kasu ? item.kasu.galderak.findIndex(g => /diagn[oó]stic|sospech|¿qu[eé] (es|tiene|le pasa|vasculitis|enfermedad|cuadro)\b|¿de qu[eé] se trata/i.test(g[0])) : -1;
    const dxNote = dxK >= 0 && dxK !== item.kq ? `<div class="answer"><span class="lab">El caso era</span>${rich(item.kasu.galderak[dxK][1])}</div>` : "";
    const expNote = item.exp ? whyHTML(item.exp) : "";
    const mal = wrong && malOf(item, wrong.raw || wrong.text);
    // «Por qué no la tuya» va pegado debajo de la opción que elegiste
    const koBtn = mal && document.querySelector("#zone .opts .opt.ko");
    if (koBtn) koBtn.insertAdjacentHTML("afterend", `<div class="opt-no"><b>${EU_T ? "Zurea ez" : "Por qué no la tuya"}</b>${rich(mal, false)}</div>`);
    const malNote = mal && !koBtn ? `<div class="answer exp mal"><span class="lab">Por qué no «${esc(plain(wrong.raw || wrong.text))}»</span>${rich(mal)}</div>` : "";
    const racha = state.session?.combo || 0;
    after.innerHTML = `${dxNote}${full}${expNote}${malNote}${wrongNote}
      <div class="feedback ${ok ? "ok" : "ko"}"><span class="fb-badge">${ok ? "✓" : "✗"}</span><span class="fb-msg"><b>${ok ? pick(EU_T ? ["Ondo!", "Hori da!", "Zuzena!"] : ["¡Bien!", "¡Eso es!", "¡Correcto!"]) : EU_T ? "Ia-ia. Berriz aterako da." : "Casi. Volverá a salir."}</b>${ok && racha >= 2 ? `<small>🔥 ${racha} ${EU_T ? "jarraian" : "seguidas"}</small>` : ""}</span>
      <span class="fb-actions">${speakButton(EU_T ? "▶ Azalpena" : "▶ Explicación")}<button class="btn primary" type="button" data-next>${EU_T ? "Jarraitu" : "Continuar"} ↵</button></span></div>`;
    bindExplain(after, item, !ok);
    meItem = { item, wrong }; meMount(after, item, wrong);
    after.querySelector("[data-next]").onclick = next;
    after.querySelector("[data-next]").focus({ preventScroll: true });
    after.scrollIntoView({ behavior: "smooth", block: "nearest" });
    keyHandler = e => { if (e.key === "Enter" || e.key === "ArrowRight") { e.preventDefault(); next(); } };
  }
  const pick = a => a[Math.floor(Math.random() * a.length)];

  function bindExplain(root, item, autoplay) {
    const { f } = item;
    const answer = item.type === "field" ? `${LABELS[item.field]} de ${f.nombre}: ${f[item.field]}`
      : item.type === "qa" ? `${item.q} ${item.a}` : `Es ${f.nombre}. ${f.clave || f.aspecto || ""}`;
    bindSpeak(root, () => [
      ...(item.exp && !item.opts ? [{ el: root.querySelector(".whybox") || root.querySelector(".answer.exp"), text: `${item.q} ${item.a}. ${plain(item.exp)}` }] : [{ el: root.querySelector(".answer"), text: answer }]),
      ...(f.logica ? [{ text: `La lógica: ${f.logica}` }] : [])
    ], autoplay);
  }

  function renderWrite(item) {
    const zone = document.getElementById("zone");
    const isName = !isTextItem(item);
    const dictaOk = !isName && CFG.dictado && !!SRec;
    zone.innerHTML = `
      ${isName ? `<input class="write-box" style="min-height:56px" id="w" autocomplete="off" placeholder="Escribe el nombre…">`
               : `<textarea class="write-box${item.desarrollo ? " desa-box" : ""}" id="w" placeholder="${item.desarrollo ? (EU_T ? `Erantzun azterketan bezala, zure hitzekin${dictaOk ? ": idatzi edo sakatu 🎤 eta hitz egin" : ""}.` : `Responde como en el examen, con tus palabras${dictaOk ? ": escribe o pulsa 🎤 y habla" : ""}.`) : EU_T ? "Idatzi gogoratzen duzuna. Ez da hitzez hitz izan behar." : "Escribe lo que recuerdes. No hace falta que sea literal."}"></textarea>`}
      <div class="cta-row" style="margin-top:12px">${dictaOk ? `<button class="btn ghost dicta-btn" type="button" data-dicta>${EU_T ? "🎤 Hitz egin" : "🎤 Hablar"}</button>` : ""}<button class="btn primary" type="button" data-check>${EU_T ? "Zuzendu" : "Comprobar"}</button>
      <button class="btn ghost" type="button" data-idk>${EU_T ? "Ez dut gogoratzen" : "No me acuerdo"}</button></div>
      <div id="after"></div><p class="hint">${isName ? "Enter" : "⌘/Ctrl + Enter"} ${EU_T ? "zuzentzeko" : "para comprobar"}</p>`;
    const input = zone.querySelector("#w");
    setTimeout(() => input.focus({ preventScroll: true }), 50);
    if (dictaOk) Dicta.bind(zone.querySelector("[data-dicta]"), input);
    const check = () => { Dicta.stop(); revealWrite(item, input.value.trim()); };
    zone.querySelector("[data-check]").onclick = check;
    zone.querySelector("[data-idk]").onclick = () => { Dicta.stop(); revealWrite(item, ""); };
    keyHandler = e => {
      if (e.key === "Enter" && (isName || e.metaKey || e.ctrlKey)) { e.preventDefault(); check(); }
    };
  }

  function revealWrite(item, answer) {
    const zone = document.getElementById("zone");
    zone.querySelector(".cta-row").remove();
    zone.querySelector(":scope > .hint")?.remove();
    zone.querySelector("#w").disabled = true;
    const user = norm(answer);
    let keysHtml = "";
    let suggestion = null;
    if (isTextItem(item)) {
      const keys = keysOf(answerRaw(item));
      const hits = keys.map(k => {
        const words = norm(k).split(" ").filter(w => w.length >= 4);
        const need = words.length ? words : [norm(k)];
        const found = need.filter(w => user.includes(w.slice(0, Math.max(4, w.length - 2)))).length;
        return found >= Math.ceil(need.length / 2);
      });
      const n = hits.filter(Boolean).length;
      if (keys.length) keysHtml = `${item.desarrollo ? `<p class="hint desa-n">${EU_T ? `Esan dituzun gako-ideiak: <b>${n} / ${keys.length}</b>` : `Ideas clave que has dicho: <b>${n} de ${keys.length}</b>`}</p>` : ""}<div class="keys">${keys.map((k, j) => `<span class="${hits[j] ? "hit" : ""}">${esc(k)}</span>`).join("")}</div>`;
      // En desarrollo no hace falta decirlo todo: con 3 de cada 4 ideas, bien; con alguna, a medias
      suggestion = !answer ? "no" : item.desarrollo ? (n >= Math.ceil(keys.length * 0.75) ? "yes" : n >= Math.ceil(keys.length / 3) ? "mid" : "no")
        : n === keys.length && keys.length ? "yes" : n ? "mid" : null;
    } else {
      const names = [item.f.nombre, ...(item.f.alias || [])].map(norm);
      const hit = user && names.some(n => n.includes(user) && user.length >= 5 || user.includes(n.split(" ").filter(w => w.length > 3).slice(-1)[0] || n));
      suggestion = !answer ? "no" : hit ? "yes" : null;
    }
    const after = document.getElementById("after");
    after.innerHTML = `
      <div class="answer"><span class="lab">${answerLabel(item)}</span>
        ${isTextItem(item) ? rich(answerRaw(item)) : `<strong>${esc(item.f.nombre)}</strong>`}
        ${keysHtml}
      </div>
      ${item.exp ? whyHTML(item.exp) : ""}
      ${answer ? `<div class="yours">${EU_T ? "Zuk" : "Tú"}: «${esc(answer)}»</div>` : ""}
      <div class="speak-row"><p class="hint">${EU_T ? `Nola joan zaizu? ${suggestion ? "Iradokizun bat markatu dizut; zuk erabaki." : ""}` : `¿Cómo te ha ido? ${suggestion ? "Te marco una sugerencia; decide tú." : ""}`}</p>${speakButton(EU_T ? "▶ Azalpena" : "▶ Explicación")}</div>
      ${gradeBtns(item)}`;
    if (suggestion) after.querySelector(`[data-g="${suggestion}"]`).style.outline = "3px solid var(--teal)";
    bindExplain(after, item, false);
    meItem = { item }; meMount(after, item);
    const decide = g => { grade(item, `write-${g}`, answer || "—"); next(); };
    after.querySelectorAll("[data-g]").forEach(b => b.onclick = () => decide(b.dataset.g));
    after.scrollIntoView({ behavior: "smooth", block: "nearest" });
    keyHandler = e => { const map = { 1: "no", 2: "mid", 3: "yes" }; if (map[e.key]) decide(map[e.key]); };
  }

  // (13/11/2026) Búho del test: lee la pregunta, al rato te mira y parpadea; celebra al acertar, se rasca la cabeza al fallar
  // y en las rachas (3, 5, 10…) levanta un cartel con el número. En el examen no reacciona, para no chivar la respuesta
  let owlTimer = 0;
  function owlPose(p, sign = "") {
    const el = document.querySelector("[data-owl]");
    if (!el) return;
    clearTimeout(owlTimer);
    el.className = `q-owl is-${p}`;
    el.innerHTML = BUHO_IMG(p, p === "frente") + (sign ? `<b class="q-owl-sign">${esc(sign)}</b>` : "");
    if (p === "leyendo") owlTimer = setTimeout(() => owlPose("frente"), 6000);
  }
  function owlReact(s, good) {
    if (s.exam) return;
    const hito = good && (s.combo === 3 || (s.combo >= 5 && s.combo % 5 === 0));
    // (25/11) En Navidad: carbón al fallar y regalo en las rachas
    const nav = window.BUHO_NAVIDAD;
    owlPose(hito ? (nav ? "regalo" : "cartel") : good ? "celebrando" : nav ? "carbon" : "pensando", hito ? `×${s.combo}` : "");
  }
  function grade(item, result, picked = null) {
    const s = state.session;
    // Nivel de cada pregunta antes de la ronda (para «+N dominadas en esta ronda» en la pantalla final)
    s.lv0 ||= {};
    if (!(item.id in s.lv0)) s.lv0[item.id] = level(item.id);
    const it = s.exam ? { l: 0, s: 0, ok: 0, ko: 0, ...(progress.items[item.id] || {}) } : plan(item, result);
    const now = Date.now();
    const good = result === "mcq-ok" || result === "write-yes";
    if (good) it.ok += 1; else if (result !== "write-mid") it.ko += 1;
    // (28/11/2026, Ander) Qué falsa elige la gente en las de 5 opciones (datos chungos y exámenes reales): it.fa[texto] = veces
    // (it.e ya es la facilidad del repaso). Sirve para quedarse con las falsas que más engañan.
    if (result === "mcq-ko" && picked && (item.chungo || item.opts)) { it.fa = it.fa || {}; const k = String(picked).slice(0, 80); it.fa[k] = (it.fa[k] || 0) + 1; }
    it.t = now;
    progress.items[item.id] = it;
    if (s.mode === "all" && s.tema) {
      progress.rounds = progress.rounds || {};
      const round = progress.rounds[s.tema.id] = progress.rounds[s.tema.id] || { r: 1, done: [] };
      if (!item.id.startsWith("pasado:") && !round.done.includes(item.id)) round.done.push(item.id);
    }
    const key = todayKey();
    progress.daily[key] = (progress.daily[key] || 0) + 1;
    s.total += 1;
    if (good) s.ok += 1;
    s.combo = good ? s.combo + 1 : 0;
    s.best = Math.max(s.best || 0, s.combo);
    owlReact(s, good);
    s.t1 = now;
    if (s.trampaPool) {
      // En la práctica del tema, cada racha dura como mucho 3 y solo con preguntas que aún faltan en la ronda (o de otros años no vistas hoy);
      // si no, el contador se quedaba parado (p. ej. en 94/518) con trampas ya hechas, que además volvían al recargar
      const enRonda = s.mode === "all" && s.tema;
      if (!item.racha) s.rachaLen = 0;
      const sigueCaso = item.kasu && s.queue[s.idx + 1]?.kasu === item.kasu;
      if (good && !sigueCaso && !s.queue[s.idx + 1]?.racha && !(enRonda && (s.rachaLen || 0) >= 3)) {
        // Cada trampa sale una sola vez por sesión: agotada la lista, siguen las preguntas normales (antes se reciclaban y salían siempre las mismas)
        const used = s.rachaUsed || (s.rachaUsed = new Set());
        const done = enRonda ? progress.rounds?.[s.tema.id]?.done || [] : [];
        const today0 = new Date().setHours(0, 0, 0, 0);
        // En «Tests sin fin», tampoco una que ya ha salido en esta sesión (las falladas vuelven por s.requeued, no por la racha)
        const hechas = s.mode === "endless" ? new Set((s.answers || []).map(a => a.item.id)) : null;
        const nueva = t => hechas ? !hechas.has(t.id) : !enRonda || (t.id.startsWith("pasado:") ? (progress.items[t.id]?.t || 0) < today0 : !done.includes(t.id));
        const tr = s.trampaPool.find(t => t.id !== item.id && !used.has(t.id) && nueva(t) && !s.queue.slice(s.idx + 1, s.idx + 6).some(q => q.id === t.id));
        if (tr) {
          used.add(tr.id);
          s.rachaLen = (s.rachaLen || 0) + 1;
          s.trampaPool.splice(s.trampaPool.indexOf(tr), 1);
          // si también estaba más adelante en la cola, sale ahora y no se repite
          const later = s.queue.findIndex((q, k) => k > s.idx && q.id === tr.id);
          if (later > 0) s.queue.splice(later, 1);
          s.queue.splice(s.idx + 1, 0, { ...tr, mode: "mcq", racha: true });
          if (!item.racha && !s.rachaAviso) { s.rachaAviso = true; toast(enRonda ? "🔥 Bien: ahora vienen unas trampas y preguntas de examen" : "🔥 Bien: ahora vienen trampas y preguntas de examen hasta que falles"); }
        }
      }
      if (item.racha && good) s.rachaN = (s.rachaN || 0) + 1;
      if (item.racha && !good) toast(s.rachaN ? `🪤 Te pilló. Has aguantado ${s.rachaN} trampa${s.rachaN === 1 ? "" : "s"}` : "🪤 Te pilló a la primera");
      if (!good) s.rachaN = 0;
    }
    (s.answers ||= []).push({ item, good, picked, result });
    if (NEW_HOME) {
      const sid = saveIdOf(item);
      if (sid && !good && result !== "write-mid") markSaved(sid, "fallo");
      // En «Para recordar», un fallo que ya aciertas sale de la lista (lo guardado a mano se queda)
      if (sid && good && s.mode === "recordar" && progress.saved?.[sid]?.src === "fallo") unsave(sid);
    }
    save();
    updateDaily(true);
    if (progress.daily[key] === progress.goal) { toast(EU_T ? `Eguneko helburua beteta! ${progress.goal} galdera gaur.` : `¡Meta diaria cumplida! ${progress.goal} preguntas hoy.`); confetti(); }
    if (!good && !s.exam && !s.requeued.has(item.id)) {
      s.requeued.add(item.id);
      // si es de un caso, después de terminar el caso
      let end = s.idx;
      while (item.kasu && s.queue[end + 1]?.kasu === item.kasu && !s.queue[end + 1].repe) end++;
      const at = Math.min(end + 4, s.queue.length);
      s.queue.splice(at, 0, { ...item, racha: false, repe: true, mode: s.fmt === "write" && !item.opts || item.desarrollo ? "write" : "mcq" });
      // Con todos los temas, que la repetición no deje 3 seguidas del mismo tema
      if (s.everything) {
        const head = s.queue.slice(0, s.idx + 1), end = s.idx + 1 + 60;
        let tail = juntarCasos(spreadTemas(s.queue.slice(s.idx + 1, end), 2, head.slice(-2)));
        // el caso que estás haciendo sigue justo a continuación
        const sigue = q => item.kasu && !q.repe && q.kasu === item.kasu && q.kq > item.kq;
        if (item.kasu) tail = [...tail.filter(sigue), ...tail.filter(q => !sigue(q))];
        s.queue = head.concat(tail, s.queue.slice(end));
      }
    }
  }

  function next() {
    const s = state.session;
    Voice.stop();
    Dicta.stop();
    s.idx += 1;
    keyHandler = null;
    // (12/11/2026) Ander: encuesta de dificultad retirada; las respuestas guardadas siguen en progress.encuesta.
    if (s.idx >= s.queue.length && s.lectura) {   // preguntas al leer: de vuelta a la diapositiva siguiente, sin pantalla de resultado
      state = { ...state, view: "slides", si: s.lectura.si, dir: 1, fin: s.lectura.fin, session: null };
      window.scrollTo({ top: 0 });
      return render();
    }
    if (s.idx >= s.queue.length) {
      state.view = "result";
      if (s.exam && !s.saved) {
        s.saved = true;
        s.nota = Math.round(s.ok / s.total * 100) / 10;
        s.notaPen = Math.round(Math.max(0, s.ok - (s.total - s.ok) / 4) / s.total * 100) / 10;
        progress.exams.push({ d: todayKey(), tema: s.everything ? null : s.tema.id, nota: s.nota, n: s.total, ts: Date.now(), ...(s.pasado ? { pasado: s.pasado } : {}) });
        save();
      }
    }
    window.scrollTo({ top: 0 });
    render();
  }

  // ---------- Encuesta de dificultad ----------
  // Una sola vez por asignatura, cuando ya lleva 10 preguntas respondidas en total (nunca en un examen). «Ahora no» la aplaza
  // a otra sesión (como mucho 3 veces). La respuesta va en progress.encuesta y sube a la nube con el resto del progreso.
  const ENC_TRAS = 10, ENC_MAX_AHORA_NO = 3;
  const encuestaToca = () => !progress.encuesta?.dif && (progress.encuesta?.skip || 0) < ENC_MAX_AHORA_NO;
  let encDialog = null;
  function askEncuesta() {
    if (!encDialog) {
      encDialog = document.createElement("dialog");
      encDialog.className = "cloud-dialog enc-dialog";
      document.body.append(encDialog);
    }
    const DIF = ["Muy fáciles", "Fáciles", "Justas", "Difíciles", "Muy difíciles"];
    const MAS = [["mas", "Sí, más difíciles"], ["igual", "No, así están bien"], ["menos", "Las haría más fáciles"]];
    const ans = { dif: 0, mas: "" };
    encDialog.innerHTML = `<button class="q-close dialog-x" type="button" data-x aria-label="Cerrar">×</button>
      <span class="kicker">Encuesta rápida · 15 segundos</span>
      <h2>¿Qué tal la dificultad de las preguntas?</h2>
      <p class="muted">Nos ayuda a ajustar las preguntas de ${esc(SUBJECT)}. Solo te lo preguntamos una vez.</p>
      <div class="enc-q"><b>1. ¿Qué te parece su dificultad?</b>
        <div class="enc-scale">${DIF.map((t, k) => `<button type="button" data-dif="${k + 1}"><span>${k + 1}</span><small>${t}</small></button>`).join("")}</div></div>
      <div class="enc-q"><b>2. ¿Las harías más difíciles?</b>
        <div class="enc-opts">${MAS.map(([v, t]) => `<button type="button" data-mas="${v}">${t}</button>`).join("")}</div></div>
      <label class="enc-q"><b>3. ¿Algo que mejorarías? <small>(opcional)</small></b>
        <textarea rows="3" maxlength="600" placeholder="Lo que quieras contarnos…"></textarea></label>
      <div class="enc-act"><button class="btn primary" type="button" data-send disabled>Enviar</button><button class="btn ghost" type="button" data-later>Ahora no</button></div>`;
    const send = encDialog.querySelector("[data-send]");
    const ready = () => { send.disabled = !(ans.dif && ans.mas); };
    encDialog.querySelectorAll("[data-dif]").forEach(b => b.onclick = () => {
      ans.dif = +b.dataset.dif;
      encDialog.querySelectorAll("[data-dif]").forEach(x => x.classList.toggle("on", x === b));
      ready();
    });
    encDialog.querySelectorAll("[data-mas]").forEach(b => b.onclick = () => {
      ans.mas = b.dataset.mas;
      encDialog.querySelectorAll("[data-mas]").forEach(x => x.classList.toggle("on", x === b));
      ready();
    });
    const later = () => {
      progress.encuesta = { skip: (progress.encuesta?.skip || 0) + 1, t: Date.now() };
      save();
      encDialog.close();
    };
    encDialog.querySelector("[data-later]").onclick = later;
    encDialog.querySelector("[data-x]").onclick = later;
    encDialog.oncancel = e => { e.preventDefault(); later(); };
    send.onclick = () => {
      const txt = encDialog.querySelector("textarea").value.trim().slice(0, 600);
      progress.encuesta = { dif: ans.dif, mas: ans.mas, ...(txt ? { txt } : {}), asig: SUBJECT, n: Object.keys(progress.items).length, t: Date.now() };
      save();
      encDialog.innerHTML = `<h2>¡Gracias! 🙌</h2><p class="muted">Tu respuesta nos ayuda a mejorar las preguntas.</p><div class="enc-act"><button class="btn primary" type="button" data-ok>Seguir estudiando</button></div>`;
      encDialog.querySelector("[data-ok]").onclick = () => encDialog.close();
      encDialog.oncancel = null;
    };
    encDialog.showModal();
  }

  const MODE_NAMES = { all: "Todo el tema", study: "Repaso mixto", review: "Repaso del día", weak: "Puntos débiles", exam: "Examen", custom: "Práctica de fallos", photos: "Test de fotos", flash: "Fotos rápidas", cases: "Casos clínicos", endless: "Práctica variada", pasado: "Examen de otros años", trampas: "Preguntas trampa", dificil: "Modo difícil", hoy: "Lo leído hoy" };
  function renderExamResult(s, tema) {
    const nota = String(s.nota).replace(".", ",");
    const fails = s.answers.filter(a => !a.good);
    const prev = (s.pasado ? progress.exams.filter(e => e.pasado === s.pasado) : progress.exams.filter(e => e.tema === tema.id)).slice(-6, -1);
    const pasado = s.pasado && (s.pasado === "mix" ? { titulo: EU_T ? "Beste urteetakoak nahastuta" : "Mezcla de exámenes de otros años" } : pasadoById(s.pasado));
    app.innerHTML = `
      <section class="result enter">
        <span class="kicker">${pasado ? esc(pasado.titulo) : s.everything ? (EU_T ? `Azterketa orokorra · ${SUBJECT} osoa` : `Examen global · toda ${SUBJECT}`) : (EU_T ? `Azterketa · ${gaiaEU(tema.etiqueta)}` : `Examen · Tema ${tema.etiqueta}`)}</span>
        <div class="big nota ${s.nota >= 5 ? "pass" : "fail"}" style="margin:10px 0 6px">${nota}</div>
        <h2>${EU_T ? (s.nota >= 9 ? "Bikain!" : s.nota >= 7 ? "Oso ondo!" : s.nota >= 5 ? "Gaindituta. Errepasatu hutsak." : "Oraindik ez. Errepasatu hutsak eta saiatu berriro.") : s.nota >= 9 ? "¡Sobresaliente!" : s.nota >= 7 ? "¡Notable!" : s.nota >= 5 ? "Aprobado. Repasa los fallos." : "Todavía no. Repasa los fallos y vuelve a intentarlo."}</h2>
        <p class="muted">${EU_T ? `${s.total}tik ${s.ok} zuzen` : `${s.ok} de ${s.total} correctas`}${pasado ? ` · ${EU_T ? "zigorrarekin (4 huts = −1)" : "con penalización (4 fallos restan 1)"}: <b>${String(s.notaPen).replace(".", ",")}</b>` : ""}${prev.length ? ` · ${EU_T ? "aurrekoak" : "anteriores"}: ${prev.map(e => String(e.nota).replace(".", ",")).join(" · ")}` : ""}</p>
        <div class="cta-row" style="justify-content:center">
          ${fails.length ? `<button class="btn primary" type="button" data-practice>${EU_T ? `Landu ${fails.length} hutsak` : `Practicar los ${fails.length} fallos`}</button>` : ""}
          <button class="btn ${fails.length ? "" : "primary"}" type="button" data-again>${EU_T ? (s.pasado ? "Beste bat aukeratu" : "Beste azterketa bat") : s.pasado ? "Elegir otro examen" : "Otro examen"}</button>
          <button class="btn ghost" type="button" data-home>${EU_T ? (s.pasado ? "Gai guztietara itzuli" : "Gaira itzuli") : s.pasado ? "Volver a Todos los temas" : "Volver al tema"}</button>
          ${s.pasado || s.everything ? "" : nextTemaBtn(tema, "ghost")}
        </div>
      </section>
      ${fails.length ? `<section class="fails enter"><span class="kicker">${EU_T ? "Zure hutsak" : "Tus fallos"}</span>${fails.map(a => `
        <div class="fail">
          <b>${esc(questionText(a.item))}</b>${a.item.pimg ? `<img class="q-photo q-ekg fail-ekg" src="${esc(a.item.pimg)}" alt="" data-zoom loading="lazy">` : ""}
          <div class="static"><span class="lab">${EU_T ? "Zuzena" : "Correcta"}</span> ${isTextItem(a.item) ? rich(answerRaw(a.item), false) : esc(a.item.f.nombre)}</div>
          <div class="yours static">${EU_T ? "Zure erantzuna" : "Tu respuesta"}: ${a.picked ? (isTextItem(a.item) ? rich(a.picked, false) : esc(a.picked)) : "—"}</div>
          ${a.item.exp ? `<div class="static"><span class="lab">${EU_T ? "Zergatik" : "Por qué"}</span> ${rich(a.item.exp, false)}</div>` : ""}
          ${malOf(a.item, a.picked) ? `<div class="static"><span class="lab">${EU_T ? "Zergatik ez zurea" : "Por qué no la tuya"}</span> ${rich(malOf(a.item, a.picked), false)}</div>` : ""}
        </div>`).join("")}</section>` : ""}`;
    app.querySelector("[data-practice]")?.addEventListener("click", () => startSession(tema, null, "custom", fails.map(a => a.item), false, s.fmt));
    app.querySelector("[data-again]").onclick = () => s.pasado === "mir" ? startPasado(tema, "mir") : s.pasado ? setView({ view: "pasados" }) : startSession(tema, null, "exam", null, s.everything);
    app.querySelector("[data-home]").onclick = () => setView({ view: s.pasado ? "todos" : "home" });
    bindNextTema();
    if (s.nota >= 8) confetti();
  }
  // ---------- Simulacro de examen (15/11/2026, Ander) · rehecho el 26/11/2026 ----------
  // No se corrige hasta entregar; se puede dejar en blanco, marcar y saltar. Test: cada 4 fallos restan 1, en blanco no resta.
  // (26/11, Ander) Nuevo formato (por ahora en Derma, SIM_NEW): 60 test + 5 casos clínicos. Nota = 75 % test + 25 % casos.
  // (27/11, Ander) Los casos son como en el examen real: un enunciado largo y 3-4 preguntas tipo test ENCADENADAS (5 opciones).
  //   La 1.ª es el diagnóstico; las siguientes (prueba, tratamiento, complicación…) solo se aciertan con el diagnóstico bueno,
  //   y sus opciones falsas son lo que tocaría con los diagnósticos falsos de la 1.ª: quien falla el diagnóstico cae en «lo suyo».
  //   Se puntúan como el test (cada 4 fallos restan 1). Casos: data/sim-casos.js (normal) y data/modo-ander.js (MODO ANDER).
  // Dos dificultades: normal (preguntas del temario) y MODO ANDER (data/modo-ander.js: estilo MIR, escrito a mano, fotos de fuera).
  const ANDER = window.ESTUDIO.ander || null;
  const SIM_CASOS = window.ESTUDIO.simCasos || [];
  const SIM_NEW = !!ANDER;
  const SIM_N = 60, SIM_K = SIM_NEW ? 5 : 4, SIM_W = SIM_NEW ? 0.75 : 0.8;
  const SIM_PCT = [Math.round(SIM_W * 100), Math.round((1 - SIM_W) * 100)];
  const SIM_T = EU_T ? {
    tile: "Azterketa simulakroa", tileSub: n => `60 galdera zail + ${SIM_K} kasu kliniko${SIM_NEW ? " (galdera kateatuak)" : ""} · 4 huts = −1, zuriz utzi daiteke${n != null ? ` · azkena: ${n}` : ""}`,
    kick: "Azterketa simulakroa", test: "Testa", casos: "Kasu klinikoak", q: "Galdera", blank: "Zuriz utzi", flag: "Markatu", unflag: "Markatuta", prev: "Aurrekoa", next: "Hurrengoa",
    send: "Entregatu", answered: "erantzunda", conf: (b, f) => `Entregatu azterketa?${b ? `\n${b} galdera zuriz daude.` : ""}${f ? `\n${f} markatuta dituzu.` : ""}`,
    quit: "Azterketatik irten? Ez da notarik gordeko.", notaTest: "Testaren nota", notaCas: "Kasuen nota", final: `% ${SIM_PCT[0]} testa + % ${SIM_PCT[1]} kasuak · 4 hutsek 1 kentzen dute · zuriak ez du kentzen`,
    ok: "zuzen", ko: "huts", bl: "zuriz", rev: n => `Errepasatu banan-banan (${n})`, prac: n => `Landu ${n} hutsak`, again: "Beste simulakro bat", back: "Gai guztietara itzuli",
    revK: "Errepasoa", fail: "Huts egina", empty: "Zuriz utzia", right: "Zuzena", yours: "Zure erantzuna", correct: "Erantzun zuzena", toRes: "Notara itzuli", time: "Denbora",
    grid: "Galdera guztiak: sakatu bat ikusteko", rule: "4 hutsek 1 kentzen dute · zuriak ez du kentzen", qs: "galdera", weight: "pisua", h: x => x >= 9 ? "Bikain!" : x >= 7 ? "Oso ondo!" : x >= 5 ? "Gaindituta. Errepasatu hutsak." : "Oraindik ez. Errepasatu hutsak eta saiatu berriz.",
    none: "Ez dago nahikoa galdera zail simulakro baterako.",
    dxRule: "Kasu bakoitzeko galderak kateatuta daude: diagnostikoan huts eginez gero, hurrengoetan ere huts egingo duzu seguruenik",
    chain: d => `Diagnostikoan «${d}» markatu zenuen: galdera hau horren araberakoa zen.`, chainK: "Kateatuta"
  } : {
    tile: "Simulacro de examen", tileSub: n => `60 preguntas difíciles + ${SIM_K} casos clínicos${SIM_NEW ? " (preguntas encadenadas)" : ""} · 4 fallos restan 1, puedes dejar en blanco${n != null ? ` · último: ${n}` : ""}`,
    kick: "Simulacro de examen", test: "Test", casos: "Casos clínicos", q: "Pregunta", blank: "Dejar en blanco", flag: "Marcar", unflag: "Marcada", prev: "Anterior", next: "Siguiente",
    send: "Entregar", answered: "respondidas", conf: (b, f) => `¿Entregar el examen?${b ? `\nTienes ${b} en blanco.` : ""}${f ? `\nTienes ${f} marcadas para revisar.` : ""}`,
    quit: "¿Salir del simulacro? No se guardará la nota.", notaTest: "Nota del test", notaCas: "Nota de los casos", final: `${SIM_PCT[0]} % test + ${SIM_PCT[1]} % casos · cada 4 fallos restan 1 · en blanco no resta`,
    ok: "bien", ko: "mal", bl: "en blanco", rev: n => `Repasar uno por uno (${n})`, prac: n => `Practicar los ${n} fallos`, again: "Otro simulacro", back: "Volver a Todos los temas",
    revK: "Repaso", fail: "Fallada", empty: "En blanco", right: "Bien", yours: "Tu respuesta", correct: "Respuesta correcta", toRes: "Volver a la nota", time: "Tiempo",
    grid: "Todas las preguntas: toca una para verla", rule: "Cada 4 fallos restan 1 · en blanco no resta", qs: "preguntas", weight: "de la nota", h: x => x >= 9 ? "¡Sobresaliente!" : x >= 7 ? "¡Notable!" : x >= 5 ? "Aprobado. Repasa los fallos." : "Todavía no. Repasa los fallos y vuelve a intentarlo.",
    none: "No hay preguntas difíciles suficientes para un simulacro.",
    dxRule: "Las preguntas de cada caso van encadenadas, como en el examen: si fallas el diagnóstico, lo normal es fallar también las siguientes",
    chain: d => `En el diagnóstico marcaste «${d}»: esta pregunta dependía de él.`, chainK: "Encadenada"
  };
  const simNum = x => String(Math.round(x * 100) / 100).replace(".", ",");
  const simClock = ms => { const s = Math.max(0, Math.floor(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
  const simAns = q => q.pick != null;

  // ---- Elegir modo ----
  function renderSimPick() {
    const nA = ANDER ? ANDER.test.length : 0, kA = ANDER ? ANDER.casos.length : 0, R = anderRondas();
    const ronda = R.hechas >= R.total ? (EU ? `✅ ${R.total}/${R.total} txanda eginda` : `✅ ${R.total} de ${R.total} rondas hechas`) : (EU ? `${R.hechas + 1}. txanda · ${R.total}etik` : `Ronda ${R.hechas + 1} de ${R.total}`);
    app.innerHTML = `
      <div class="sim-top"><button class="q-close" type="button" data-back aria-label="${EU ? "Itzuli" : "Volver"}">×</button><span class="sim-kick">🏁 ${SIM_T.kick}</span></div>
      <section class="sim-pick enter">
        <h2>${EU ? "Zein zailtasun?" : "¿Qué dificultad?"}</h2>
        <p class="sim-pick-sub">${EU ? `60 test + ${SIM_K} kasu kliniko, kasu bakoitzean 3-4 test galdera kateatu. Nota: % ${SIM_PCT[0]} testa, % ${SIM_PCT[1]} kasuak.` : `60 de test + ${SIM_K} casos clínicos de 3-4 preguntas tipo test encadenadas. Nota: ${SIM_PCT[0]} % test, ${SIM_PCT[1]} % casos.`}<br>${esc(SIM_T.dxRule)}.</p>
        <div class="sim-modes">
          <button type="button" class="sim-mode normal" data-mode="normal"><span class="sm-ic">📝</span><b>${EU ? "Normala" : "Normal"}</b><span>${EU ? "Gaiaren galdera zailak eta azterketakoak, apunteetako kasuekin." : "Preguntas difíciles y de examen de todo el temario, con los casos de tus apuntes."}</span></button>
          <button type="button" class="sim-mode ander" data-mode="ander"><span class="sm-ic">🧠</span><b>MODO ANDER</b><span>${EU ? `MIR estiloa, eskuz idatzia: ${nA} galdera eta ${kA} kasu buruari eragiteko. Argazkiak apunteetakoak ez direnak, edo argazkirik gabe.` : `Estilo MIR, escrito a mano: ${nA} preguntas y ${kA} casos para darle al coco. Fotos que no son las del apunte, o sin foto.`}</span><em class="sm-ronda">${ronda}</em></button>
        </div>
      </section>`;
    app.querySelector("[data-back]").onclick = () => setView({ view: "todos" });
    app.querySelectorAll("[data-mode]").forEach(b => b.onclick = () => startSim(b.dataset.mode));
  }

  // Preguntas de un caso encadenado: p = [[pregunta, [[texto, porqué] × 5], explicación]]; la buena va primero en el fichero
  //   y aquí se baraja. La 1.ª es el diagnóstico (dx) y de ella dependen las demás.
  function simChainQs(c, ci) {
    const P = c.p;
    return P.map(([q, opts, exp], j) => {
      const O = opts.map(o => Array.isArray(o) ? o : [o, ""]);
      const it = { id: `${c.id}:p${j}`, type: "qa", kc: true, q, a: O[0][0], wrong: O.slice(1).map(o => o[0]), why: Object.fromEntries(O.map(o => [o[0], o[1]])), exp: exp || "", kq: j, nq: P.length, kasu: c.k, tema: c.tema, sim: true };
      return { it, sec: 1, ci, dx: j === 0, pick: null, flag: false, opts: shuffle(O.map((o, k) => ({ text: o[0], raw: o[0], ok: k === 0 }))) };
    });
  }
  function simPickCases(cands, fresh) {
    const cases = [], usedT = new Set();
    for (const c of cands.sort((a, b) => fresh(a) - fresh(b))) { if (cases.length >= SIM_K) break; if (usedT.has(c.tema.id)) continue; usedT.add(c.tema.id); cases.push(c); }
    return cases;
  }

  // MODO ANDER: id estable por enunciado (si se reordena el fichero, lo hecho sigue contando)
  const anderId = t => { if (t[4]) return t[4]; let h = 5381; for (const ch of t[1]) h = (h * 33 + ch.charCodeAt(0)) >>> 0; return `ander:${t[0]}:${h.toString(36)}`; };
  // Cada opción es [texto, porqué]; la buena va la primera en el fichero y el simulacro baraja
  function anderPool() {
    return ANDER.test.map(t => {
      const tema = temaById(t[0]) || temas[0], O = t[2].map(o => Array.isArray(o) ? o : [o, ""]);
      return { id: anderId(t), type: "qa", ander: true, q: t[1], a: O[0][0], wrong: O.slice(1).map(o => o[0]), why: Object.fromEntries(O.map(o => [o[0], o[1]])), exp: t[3], tema, f: { nombre: tema.titulo }, fam: { nombre: `MODO ANDER · ${tema.titulo}` } };
    });
  }
  function anderRondas() {
    const total = ANDER ? Math.min(Math.floor(ANDER.test.length / SIM_N), Math.floor(ANDER.casos.length / SIM_K)) : 0;
    return { total, hechas: Math.min(total, progress.anderSim?.n || 0) };
  }
  function anderMark(S) {
    const m = progress.anderSim ||= { t: [], k: [], n: 0 };
    m.t = [...new Set([...(m.t || []), ...S.qs.filter(q => !q.sec).map(q => q.it.id)])];
    m.k = [...new Set([...(m.k || []), ...S.cases.map(c => c.id)])];
    m.n = (m.n || 0) + 1;
  }
  // Fin de las rondas: no hay otra; un botón deja el aviso en el buzón de Ander
  // ===== Casa de Hontza (26/11/2026, Ander): monedas por la nota del simulacro → abrir pisos y amueblar el árbol =====
  // Monedas: MODO ANDER = nota × 20; simulacro normal = nota × 5, solo el mejor de cada día. Salen de progress.exams
  //   (ya se sincroniza), así que cuentan también los simulacros hechos antes de que existiera la casa.
  // progress.casa.o = { idPiso|idMueble: fecha } (unión entre dispositivos). Gastado = suma de precios de lo comprado.
  // Arte (/metodo/casa/): arbol.webp (árbol en corte, 2:3, hecho con ChatGPT) y un PNG por mueble.
  //   Pisos: r = rectángulo en % de la imagen [x, y, ancho, alto]. Muebles: x = izquierda %, y = suelo %, w = ancho %, z = capa.
  const CASA_PISOS = [
    { id: "salon", n: "Salón", p: 0, r: [12, 53.4, 73, 17.6] },
    { id: "estudio", n: "Estudio", p: 100, r: [18, 35.5, 66, 16] },
    { id: "dormitorio", n: "Dormitorio", p: 150, r: [22, 14.5, 59, 19.5] },
    { id: "bodega", n: "Bodega", p: 200, r: [22, 76, 56, 21] },
  ];
  const CASA = [
    { f: "salon", id: "alfombra", n: "Alfombra", p: 30, x: 35, y: 71.2, w: 25, z: 1 },
    { f: "salon", id: "arbolnav", n: "Árbol de Navidad", p: 70, x: 28.5, y: 69.6, w: 10, z: 2 },
    { f: "salon", id: "sillon", n: "Sillón orejero", p: 60, x: 37, y: 69.9, w: 13, z: 3 },
    { f: "salon", id: "gramofono", n: "Gramófono", p: 75, x: 20, y: 70.3, w: 8, z: 3 },
    { f: "salon", id: "mesita", n: "Mesita con té", p: 45, x: 49.3, y: 70.3, w: 11, z: 4 },
    { f: "estudio", id: "estanteria", n: "Estantería", p: 80, x: 19, y: 50.7, w: 12, z: 2 },
    { f: "estudio", id: "escritorio", n: "Escritorio", p: 70, x: 32, y: 50.9, w: 16, z: 3 },
    { f: "estudio", id: "microscopio", n: "Microscopio", p: 90, x: 50, y: 50.7, w: 7.5, z: 3 },
    { f: "estudio", id: "esqueleto", n: "Esqueleto", p: 120, x: 60, y: 50.7, w: 8.5, z: 3 },
    { f: "dormitorio", id: "cama", n: "Cama", p: 100, x: 30.5, y: 33, w: 14.5, z: 3 },
    { f: "dormitorio", id: "baul", n: "Baúl", p: 50, x: 55.5, y: 32.9, w: 9, z: 3 },
    { f: "dormitorio", id: "perchero", n: "Bata y fonendo", p: 60, x: 64, y: 32.7, w: 6.5, z: 3 },
    { f: "dormitorio", id: "telescopio", n: "Telescopio", p: 110, x: 45.5, y: 32.8, w: 9.5, z: 3 },
    { f: "bodega", id: "barriles", n: "Barriles", p: 50, x: 24, y: 95, w: 14, z: 3 },
    { f: "bodega", id: "tarros", n: "Miel y mermelada", p: 60, x: 39, y: 94.6, w: 13, z: 3 },
    { f: "bodega", id: "manzanas", n: "Cajas de manzanas", p: 40, x: 53, y: 95, w: 12, z: 3 },
    { f: "bodega", id: "trineo", n: "Trineo", p: 90, x: 61, y: 95.4, w: 13, z: 3 },
  ];
  const CASA_OWL = { x: 60.5, y: 70.9, w: 11 };
  const CASA_IMG = id => `/metodo/casa/${id}.png`;
  // (26/11, Ander: «que al principio la casa sea pobretona y se pueda mejorar», «customizable», «el exterior más currado»)
  // Arreglos por piso: sin ellos el piso está sucio (telarañas y polvo), a oscuras y con las ventanas tapiadas
  const CASA_ARREGLOS = [
    { f: "salon", id: "salon-limpio", n: "Quitar telarañas y polvo", i: "🧹", p: 15 },
    { f: "salon", id: "salon-ventanas", n: "Desatrancar las ventanas", i: "🪟", p: 25 },
    { f: "salon", id: "salon-luz", n: "Encender los farolillos", i: "🏮", p: 30 },
    { f: "salon", id: "chimenea", n: "Encender la chimenea", i: "🔥", p: 50 },
    { f: "salon", id: "salon-pintura", n: "Pintar las paredes", i: "🎨", p: 40 },
    { f: "estudio", id: "estudio-limpio", n: "Quitar telarañas y polvo", i: "🧹", p: 20 },
    { f: "estudio", id: "estudio-ventanas", n: "Desatrancar las ventanas", i: "🪟", p: 30 },
    { f: "estudio", id: "estudio-luz", n: "Encender los farolillos", i: "🏮", p: 35 },
    { f: "estudio", id: "estudio-pintura", n: "Pintar las paredes", i: "🎨", p: 45 },
    { f: "dormitorio", id: "dormitorio-limpio", n: "Quitar telarañas y polvo", i: "🧹", p: 25 },
    { f: "dormitorio", id: "dormitorio-ventanas", n: "Desatrancar las ventanas", i: "🪟", p: 35 },
    { f: "dormitorio", id: "dormitorio-luz", n: "Encender el farolillo", i: "🏮", p: 40 },
    { f: "dormitorio", id: "dormitorio-pintura", n: "Pintar las paredes", i: "🎨", p: 50 },
    { f: "bodega", id: "bodega-limpio", n: "Quitar telarañas y polvo", i: "🧹", p: 20 },
    { f: "bodega", id: "bodega-luz", n: "Encender el farolillo", i: "🏮", p: 35 },
    { f: "bodega", id: "bodega-pintura", n: "Pintar las paredes", i: "🎨", p: 45 },
  ];
  // Fuera del árbol: dibujados con código (pixel art), cada uno en su sitio de la nieve
  const CASA_FUERA = [
    { id: "guirnalda", n: "Guirnalda de luces en el tejado", i: "💡", p: 60 },
    { id: "muneco", n: "Muñeco de nieve", i: "⛄", p: 50 },
    { id: "comedero", n: "Comedero de pájaros", i: "🐦", p: 40 },
    { id: "farolas", n: "Camino de farolillos", i: "🏮", p: 55 },
    { id: "buzon", n: "Buzón (levanta la bandera si te llega para algo)", i: "📮", p: 30 },
    { id: "cartel", n: "Cartel con nombre (lo escribes tú)", i: "🪧", p: 35 },
  ];
  // Ventanas de cada piso en la imagen ancha: x, y, ancho, alto (alto 0 = redonda de radio «ancho»)
  const CASA_VENTANAS = {
    dormitorio: [[790, 360, 45, 60], [1500, 440, 42, 60], [1147, 340, 46, 0]],
    estudio: [[735, 600, 46, 66], [970, 645, 46, 60], [1265, 645, 50, 60]],
    salon: [[715, 890, 42, 70], [1098, 898, 60, 78]],
  };
  const CASA_PAREDES = { natural: null, crema: "#ffe9b0", menta: "#7fe0b5", cielo: "#8cc6ff", lavanda: "#bfa2ff", rosa: "#ff9cc4", granate: "#b3364f", bosque: "#3f8f5a" };
  const CASA_TONOS = { original: null, rojo: 0, naranja: 26, amarillo: 48, verde: 118, turquesa: 175, azul: 215, morado: 272, rosa: 326 };
  const CASA_TINTE = { sillon: [55, 175], alfombra: [328, 32], cama: [328, 30] }; // gama de color de la tela que se cambia
  const CASA_LUCECITAS = { colores: ["255,80,80", "255,220,90", "110,200,255", "140,255,140"], calidas: ["255,205,120", "255,165,80"], azules: ["120,190,255", "210,235,255"], rosas: ["255,120,175", "255,205,230"] };
  const CASA_BUFANDAS = { roja: "#d33c3c", azul: "#3c6fd3", verde: "#2f9e5a", morada: "#8a4fd6", amarilla: "#e8b923", rosa: "#ff7fb0" };
  const casaC = k => progress.casa?.c?.[k]?.[0];
  const casaPon = (k, v) => { ((progress.casa ||= {}).c ||= {})[k] = [v, Date.now()]; save(); };
  // (26/11, Ander: tiempo y estaciones, más interacción, más personalizable y animales en la nieve)
  const CASA_HONTZA = [{ id: "armario", n: "Armario de Hontza: trajes de Olentzero y Papá Noel", i: "🧥", p: 45 }];
  const CASA_FAROLAS = { calida: "255,200,110", blanca: "235,240,255", azul: "130,190,255", rosa: "255,140,190", verde: "150,255,170" };
  const CASA_TIEMPOS = { auto: "🔄 Según el día", despejado: "✨ Despejado", nieve: "🌨️ Nevando", ventisca: "🌬️ Ventisca", niebla: "🌫️ Niebla" };
  const CASA_ESTACIONES = { auto: "🔄 La de hoy", otono: "🍂 Otoño", navidad: "🎄 Navidad", invierno: "❄️ Invierno", primavera: "🌸 Primavera", verano: "☀️ Verano" };
  const CASA_ROPA = { auto: "🔄 La del día", normal: "🦉 Normal", navidad: "🧺 Olentzero", papanoel: "🎅 Papá Noel" };
  const casaElige = (k, L) => { const v = casaC(k); return v && v !== "auto" && L[v] ? v : null; };
  const casaEstacionReal = () => { const d = new Date(), m = d.getMonth(), n = d.getDate(); return (m === 10 && n >= 26) || m === 11 || (m === 0 && n <= 6) ? "navidad" : m <= 1 ? "invierno" : m <= 4 ? "primavera" : m <= 7 ? "verano" : "otono"; };
  const casaEstacion = () => casaElige("estacion", CASA_ESTACIONES) || casaEstacionReal();
  const casaTiempo = () => { // con «según el día», cambia cada 3 horas
    const v = casaElige("tiempo", CASA_TIEMPOS); if (v) return v;
    const e = casaEstacion(), b = Math.floor(Date.now() / 108e5), r = ((b * 9301 + 49297) % 233280) / 233280;
    const L = e === "verano" ? ["despejado", "despejado", "despejado", "niebla"] : e === "primavera" ? ["despejado", "despejado", "niebla", "nieve"] : ["nieve", "nieve", "despejado", "ventisca", "niebla", "nieve"];
    return L[Math.floor(r * L.length)];
  };
  const casaRopa = () => { const v = casaTiene().armario && casaElige("ropa", CASA_ROPA); return v ? (v === "normal" ? "" : v) : window.BUHO_TRAJE || ""; };
  const casaBuhoSrc = p => { const r = casaRopa(); return r ? `/metodo/buho/${r}/buho-${p}.png` : `/metodo/buho/buho-${p}.png`; };
  const CASA_BUHO = (p, blink) => `<span class="px-owl-wrap"><img class="px-owl-img" src="${casaBuhoSrc(p)}" alt="" draggable="false">${blink === "duerme" ? (casaRopa() ? "" : `<img class="px-owl-img px-cerrados" src="/metodo/buho/buho-parpadeo.png" alt="" draggable="false">`) : blink && !casaRopa() ? `<img class="px-owl-img px-blink" src="/metodo/buho/buho-parpadeo.png" alt="" draggable="false">` : ""}</span>`;
  // Sonidos hechos con el navegador (sin ficheros); apagados de serie, se encienden con el botón 🔇
  const casaSon = (() => {
    let ac = null, on = false, vientoG = null, vientoF = null;
    try { on = localStorage.getItem("casa-sonido") === "1"; } catch {}
    const A = () => { if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ac = new C(); } if (ac.state === "suspended") ac.resume(); return ac; };
    let ruidoB = null;
    const ruido = a => { if (!ruidoB) { ruidoB = a.createBuffer(1, a.sampleRate * 2, a.sampleRate); const d = ruidoB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } return ruidoB; };
    const tono = (f0, f1, dur, vol = .12, tipo = "sine", t0 = 0, vib = 0) => {
      const a = on && A(); if (!a) return;
      const t = a.currentTime + t0, o = a.createOscillator(), g = a.createGain(); o.type = tipo;
      o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
      if (vib) { const l = a.createOscillator(), lg = a.createGain(); l.frequency.value = 5.5; lg.gain.value = vib; l.connect(lg).connect(o.frequency); l.start(t); l.stop(t + dur); }
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(.08, dur / 4)); g.gain.exponentialRampToValueAtTime(.0005, t + dur);
      o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + .05);
    };
    const golpe = (dur, frec, vol = .2, tipo = "lowpass", t0 = 0) => {
      const a = on && A(); if (!a) return;
      const t = a.currentTime + t0, s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
      s.buffer = ruido(a); f.type = tipo; f.frequency.value = frec; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0005, t + dur);
      s.connect(f).connect(g).connect(a.destination); s.start(t, Math.random()); s.stop(t + dur + .02);
    };
    return {
      get on() { return on; },
      pon(v) { on = v; try { localStorage.setItem("casa-sonido", v ? "1" : "0"); } catch {} if (v) { A(); this.campana(); } else this.calla(); },
      despierta() { if (on) A(); },
      uhu() { tono(410, 370, .32, .1); tono(400, 340, .55, .1, "sine", .42); },
      aullido() { tono(330, 640, .7, .07, "sine", 0, 9); tono(640, 430, 1.5, .07, "sine", .7, 12); },
      pio() { tono(2700, 3500, .07, .05); tono(3300, 2500, .09, .05, "sine", .11); tono(3000, 3600, .06, .04, "sine", .26); },
      plof() { golpe(.25, 700, .25); },
      chispa() { for (let i = 0; i < 5; i++) golpe(.04, 3000 + Math.random() * 3000, .12, "highpass", i * .05 + Math.random() * .04); },
      clic() { tono(900, 600, .06, .06, "square"); },
      campana() { tono(1320, 1318, .7, .07, "triangle"); tono(1760, 1758, .9, .05, "triangle", .12); },
      cascabel() { tono(2110, 2090, .22, .045, "triangle"); tono(3180, 3130, .3, .025); },
      tick(viento, fuego) { // viento de fondo y algún chasquido del fuego
        if (!on || !ac) return;
        if (!vientoG) { const s = ac.createBufferSource(); s.buffer = ruido(ac); s.loop = true; vientoF = ac.createBiquadFilter(); vientoF.type = "lowpass"; vientoG = ac.createGain(); vientoG.gain.value = 0; s.connect(vientoF).connect(vientoG).connect(ac.destination); s.start(); }
        const v = Math.max(0, Math.min(2, Math.abs(viento)));
        vientoG.gain.setTargetAtTime(.012 + v * .03, ac.currentTime, .3); vientoF.frequency.setTargetAtTime(250 + v * 500, ac.currentTime, .3);
        if (fuego && Math.random() < .04) golpe(.03, 2500 + Math.random() * 2500, .05 + Math.random() * .06, "highpass");
      },
      calla() { if (vientoG && ac) { vientoG.gain.setTargetAtTime(0, ac.currentTime, .1); } },
    };
  })();
  // Muebles de tela con otro color: se repinta la tela píxel a píxel (la madera no cambia)
  const casaTinteCache = {};
  function casaSrc(id) {
    const tono = CASA_TINTE[id] ? CASA_TONOS[casaC(id)] : null;
    if (tono == null) return CASA_IMG(id);
    const key = `${id}:${tono}`;
    if (casaTinteCache[key]) return casaTinteCache[key];
    const im = new Image();
    im.onload = () => {
      const c = document.createElement("canvas"); c.width = im.naturalWidth; c.height = im.naturalHeight;
      const x = c.getContext("2d"); x.drawImage(im, 0, 0);
      const d = x.getImageData(0, 0, c.width, c.height), p = d.data, [h0, h1] = CASA_TINTE[id], mid = h0 < h1 ? (h0 + h1) / 2 : ((h0 + h1 + 360) / 2) % 360;
      for (let i = 0; i < p.length; i += 4) {
        if (!p[i + 3]) continue;
        const r = p[i] / 255, g = p[i + 1] / 255, b = p[i + 2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, dd = mx - mn;
        if (dd < .08) continue;
        const s = dd / (1 - Math.abs(2 * l - 1)); if (s < .22) continue;
        let h = mx === r ? ((g - b) / dd) % 6 : mx === g ? (b - r) / dd + 2 : (r - g) / dd + 4; h = (h * 60 + 360) % 360;
        if (h0 < h1 ? h < h0 || h > h1 : h < h0 && h > h1) continue;
        let off = h - mid; if (off > 180) off -= 360; if (off < -180) off += 360;
        const nh = (tono + off * .4 + 360) % 360, C = (1 - Math.abs(2 * l - 1)) * s, X = C * (1 - Math.abs((nh / 60) % 2 - 1)), m = l - C / 2;
        const [R, G, B] = nh < 60 ? [C, X, 0] : nh < 120 ? [X, C, 0] : nh < 180 ? [0, C, X] : nh < 240 ? [0, X, C] : nh < 300 ? [X, 0, C] : [C, 0, X];
        p[i] = (R + m) * 255; p[i + 1] = (G + m) * 255; p[i + 2] = (B + m) * 255;
      }
      x.putImageData(d, 0, 0);
      casaTinteCache[key] = c.toDataURL();
      document.querySelectorAll(`img[data-tinte="${id}"]`).forEach(e => { e.src = casaTinteCache[key]; });
    };
    im.src = CASA_IMG(id);
    return CASA_IMG(id);
  }
  // Moneda de oro (26/11, Ander: «las monedas de oro y más chulas»)
  const MONEDA = `<svg class="moneda" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="17" r="14.5" fill="#8a5200"/><circle cx="16" cy="15.5" r="14.5" fill="#e9a400"/><circle cx="14.6" cy="14" r="12.4" fill="#ffc928"/><circle cx="12.5" cy="11.5" r="7" fill="#ffe27a" opacity=".55"/><circle cx="16" cy="15.5" r="10.6" fill="none" stroke="#c58400" stroke-width="1.6"/><circle cx="16" cy="15.5" r="9.4" fill="none" stroke="#fff3a8" stroke-width=".9" opacity=".7"/><path d="M16 8.6l2.1 4.4 4.8.6-3.5 3.3.9 4.8-4.3-2.3-4.3 2.3.9-4.8-3.5-3.3 4.8-.6z" fill="#e39a00" stroke="#a86a00" stroke-width=".8" stroke-linejoin="round"/><ellipse cx="10.5" cy="8.6" rx="4.2" ry="2" fill="#fff" opacity=".6" transform="rotate(-35 10.5 8.6)"/></svg>`;
  // (26/11, Ander: «monedas podrán ganar cada día que entran y haciendo ejercicios normales también»). Desde que sale la casa, no hacia atrás:
  // +20 por cada día que entras, +1 por pregunta respondida (hasta 100 al día) y los exámenes normales (de tema, globales, de otros años) como el simulacro normal
  const CASA_DESDE = "2026-11-26", CASA_DIA = 20, CASA_PREG_MAX = 100;
  const casaGanadas = () => {
    let m = 0; const dia = {};
    for (const e of progress.exams || []) {
      if (e.sim && e.ander) { if (!e.pasado) m += Math.round((e.nota || 0) * 20); continue; }
      if ((!e.sim || e.pasado) && !(e.d >= CASA_DESDE)) continue;
      dia[e.d] = Math.max(dia[e.d] || 0, e.nota || 0);
    }
    for (const v of Object.values(dia)) m += Math.round(v * 5);
    m += Object.keys(progress.casa?.d || {}).filter(d => d >= CASA_DESDE).length * CASA_DIA;
    for (const [d, n] of Object.entries(progress.daily || {})) if (d >= CASA_DESDE) m += Math.min(CASA_PREG_MAX, Number(n) || 0);
    return m;
  };
  const casaEntra = () => { // la moneda de entrar hoy (solo con usuario: se guarda en su nube)
    if (!hasUser() || progress.casa?.d?.[todayKey()]) return;
    ((progress.casa ||= {}).d ||= {})[todayKey()] = 1; save();
    document.querySelectorAll("[data-casa-n]").forEach(b => { b.textContent = casaMonedas(); });
  };
  const casaTiene = () => progress.casa?.o || {};
  const casaAbierto = id => !CASA_PISOS.find(f => f.id === id)?.p || !!casaTiene()[id];
  const casaSiguientePiso = () => CASA_PISOS.find(f => !casaAbierto(f.id));
  const casaGastado = () => [...CASA_PISOS, ...CASA, ...CASA_ARREGLOS, ...CASA_FUERA, ...CASA_HONTZA].filter(o => o.p && casaTiene()[o.id]).reduce((a, o) => a + o.p, 0);
  const casaMonedas = () => Math.max(0, casaGanadas() - casaGastado());
  const casaPremio = e => e?.sim && !e.pasado ? Math.round((e.nota || 0) * (e.ander ? 20 : 5)) : 0;
  // Pisos para andar: suelo (y, en % de la imagen), por dónde se puede andar (x de la izquierda de Hontza) y sitios donde para.
  //   Conexiones: escalera del salón (izquierda) al estudio, escalerilla del estudio al dormitorio y del salón a la bodega.
  const CASA_ANDA = {
    salon: { y: 70.9, x: [13, 62], sitios: [{ x: 62, p: "frente", e: ["🔥", "🧣"] }, { x: 41, p: "leyendo", m: "sillon", e: ["📖", "☕"] }, { x: 31, p: "celebrando", m: "arbolnav", e: ["🎄", "⭐", "🎁"] }, { x: 24, p: "celebrando", m: "gramofono", e: ["🎵", "🎶"] }, { x: 51, p: "pensando", m: "mesita", e: ["🍵", "🍪"] }] },
    estudio: { y: 50.9, x: [20, 64], sitios: [{ x: 35, p: "leyendo", m: "escritorio", e: ["✏️", "📝", "💡"] }, { x: 21, p: "pensando", m: "estanteria", e: ["📚", "📗"] }, { x: 47, p: "pensando", m: "microscopio", e: ["🔬", "🦠"] }, { x: 56, p: "pensando", m: "esqueleto", e: ["🦴", "💀"] }, { x: 52, p: "frente" }] },
    dormitorio: { y: 33, x: [30, 64], sitios: [{ x: 46, p: "pensando", m: "telescopio", e: ["✨", "🌟", "🪐"] }, { x: 34, p: "frente", m: "cama", e: ["🥱"] }, { x: 52, p: "pensando", m: "baul", e: ["🗝️", "💰"] }, { x: 58, p: "celebrando", m: "perchero", e: ["🩺"] }] },
    bodega: { y: 95.2, x: [24, 70], sitios: [{ x: 40, p: "celebrando", m: "tarros", e: ["🍯", "😋"] }, { x: 28, p: "frente", m: "barriles", e: ["🛢️"] }, { x: 50, p: "celebrando", m: "manzanas", e: ["🍎", "🍏"] }, { x: 60, p: "celebrando", m: "trineo", e: ["🛷", "❄️"] }] },
  };
  const CASA_LADOS = { salon: { estudio: [[12.5, 70.9], [25, 50.9]], bodega: [[71, 70.9], [71, 95.2]] }, estudio: { salon: [[25, 50.9], [12.5, 70.9]], dormitorio: [[70.5, 50.9], [70.5, 33]] }, dormitorio: { estudio: [[70.5, 33], [70.5, 50.9]] }, bodega: { salon: [[71, 95.2], [71, 70.9]] } };
  const CASA_FRASES = ["¿Quién vivirá en la cabaña del fondo? 👀", "Esta noche hay luz en la cabaña…", "¡Hoy toca repasar!", "¿Un MODO ANDER? 🧠", "Me encanta mi casa", "Afuera hace un frío…", "¿Sabías que el Breslow se mide en mm?", "Uhu, uhu 🦉", "¡Ánimo con el examen!", "Una ronda más y me compro algo"];
  let casaPos = { f: "salon", x: 61 }, casaWalk = 0;
  // Día y noche con la hora real (26/11, Ander: «día y noche… también atardecer»). Bilbao en invierno: amanece ~8:20, anochece ~17:40
  const CASA_FASES = { amanecer: "🌅 Amanecer", dia: "☀️ Día", atardecer: "🌇 Atardecer", noche: "🌙 Noche" };
  const casaFaseReal = () => { const d = new Date(), h = d.getHours() + d.getMinutes() / 60; return h < 7.5 || h >= 19 ? "noche" : h < 9.5 ? "amanecer" : h < 16.5 ? "dia" : "atardecer"; };
  const casaFase = () => state.casaFase || casaFaseReal();
  const casaDuerme = () => casaFase() === "noche" && casaTiene().cama && casaAbierto("dormitorio");
  function casaDice(owl, frase) {
    const casa = owl.closest(".casa-full"), b = casa.querySelector(".casa-bocadillo");
    cancelAnimationFrame(b.seguimiento);
    b.textContent = frase;
    owl.classList.add("habla");
    const camara = casa.querySelector(".casa-cam");
    const fin = performance.now() + Math.max(2600, frase.length * 70);
    const coloca = () => {
      if (!owl.isConnected) return;
      if (performance.now() >= fin) {
        owl.classList.remove("habla"); b.textContent = ""; return;
      }
      const r = owl.querySelector(".casa-owl-in").getBoundingClientRect(), centro = r.left + r.width / 2;
      const bajo = r.top < b.offsetHeight + 65;
      const top = bajo ? r.bottom + 9 : r.top - b.offsetHeight - 9;
      const controles = camara.getBoundingClientRect();
      const juntoACamara = controles.width && top < controles.bottom && top + b.offsetHeight > controles.top;
      const derecha = juntoACamara ? controles.left : casa.clientWidth;
      const x = Math.max(8, Math.min(centro - b.offsetWidth / 2, derecha - b.offsetWidth - 8));
      b.style.left = x + "px";
      b.style.top = top + "px";
      b.style.setProperty("--punta", Math.max(14, Math.min(centro - x, b.offsetWidth - 14)) + "px");
      b.classList.toggle("debajo", bajo);
      b.seguimiento = requestAnimationFrame(coloca);
    };
    coloca();
  }
  function casaHontza(room, owl, irA) {
    // Hontza da vueltas por los pisos abiertos: anda, sube y baja escaleras y se para en los muebles que tenga
    const yo = ++casaWalk, red = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const vivo = () => yo === casaWalk && owl.isConnected;
    const pon = (x, y) => { owl.style.left = `${x}%`; owl.style.bottom = `${100 - y}%`; };
    const pose = (p, blink) => { owl.querySelector(".casa-owl-in").innerHTML = CASA_BUHO(p, blink) + (blink === "duerme" ? `<span class="casa-zzz" aria-hidden="true"><i>z</i><i>z</i><i>Z</i></span>` : ""); };
    const espera = ms => new Promise(r => setTimeout(r, ms));
    const mueve = (x0, y0, x1, y1, sube) => new Promise(r => {
      const d = Math.hypot(x1 - x0, (y1 - y0) * 1.5), ms = red ? 0 : Math.max(250, d * (sube ? 120 : 75));
      owl.classList.toggle("izq", x1 < x0 - .1); owl.classList.add(sube ? "sube" : "anda");
      const a = owl.animate([{ left: `${x0}%`, bottom: `${100 - y0}%` }, { left: `${x1}%`, bottom: `${100 - y1}%` }], { duration: ms, easing: "linear", fill: "forwards" });
      a.onfinish = () => { pon(x1, y1); a.cancel(); owl.classList.remove("anda", "sube"); r(); };
    });
    const ruta = (de, a) => { // pisos en fila: bodega – salón – estudio – dormitorio
      const L = ["bodega", "salon", "estudio", "dormitorio"], i = L.indexOf(de), j = L.indexOf(a), out = [];
      for (let k = i; k !== j; k += j > i ? 1 : -1) out.push([L[k], L[k + (j > i ? 1 : -1)]]);
      return out;
    };
    const emo = (txt, toque = 0) => {
      const casa = owl.closest(".casa-full"), r = owl.getBoundingClientRect();
      const e = document.createElement("span");
      e.className = toque ? "casa-mimo" : "casa-emo";
      e.setAttribute("aria-hidden", "true");
      if (toque) e.dataset.toque = toque;
      else e.textContent = txt;
      const lado = (toque % 2 === 0 ? -1 : 1);
      const x = r.left + r.width / 2 + lado * (r.width * .38 + 5);
      e.style.left = Math.max(24, Math.min(casa.clientWidth - 24, x)) + "px";
      e.style.top = (r.top + r.height * .33) + "px";
      e.style.setProperty("--deriva", lado * 14 + "px");
      casa.append(e); setTimeout(() => e.remove(), toque ? 1150 : 1500);
    };
    const hace = async (s, ms) => { // se queda un rato en el sitio, soltando emojis
      const fin = Date.now() + ms;
      while (vivo() && Date.now() < fin && !owl.classList.contains("duerme")) { if (s.e && !red) emo(s.e[Math.floor(Math.random() * s.e.length)]); await espera(1700 + Math.random() * 900); }
    };
    const vete = async (f, x, p) => {
      for (const [de, a] of ruta(casaPos.f, f)) {
        const [[xa, ya], [xb, yb]] = CASA_LADOS[de][a];
        await mueve(casaPos.x, CASA_ANDA[de].y, xa, ya); if (!vivo()) return;
        await mueve(xa, ya, xb, yb, true); if (!vivo()) return;
        casaPos = { f: a, x: xb };
      }
      await mueve(casaPos.x, CASA_ANDA[f].y, x, CASA_ANDA[f].y); if (!vivo()) return;
      casaPos = { f, x }; owl.classList.remove("izq"); pose(p, p === "frente");
    };
    // si iba andando (otra orden a medio camino), sigue desde donde está, sin saltos
    const vivas = owl.getAnimations().filter(an => an.playState === "running");
    if (vivas.length && room.offsetWidth) {
      const cs = getComputedStyle(owl), x = parseFloat(cs.left) / room.offsetWidth * 100, y = 100 - parseFloat(cs.bottom) / room.offsetHeight * 100;
      vivas.forEach(an => an.cancel()); owl.classList.remove("anda", "sube");
      const f = Object.keys(CASA_ANDA).filter(casaAbierto).sort((a, b) => Math.abs(CASA_ANDA[a].y - y) - Math.abs(CASA_ANDA[b].y - y))[0] || "salon";
      casaPos = { f, x: Math.min(CASA_ANDA[f].x[1] + 9, Math.max(CASA_ANDA[f].x[0] - 1, x)) };
    }
    pon(casaPos.x, CASA_ANDA[casaPos.f].y);
    owl.classList.remove("sorbito", "saluda", "entreabre");
    delete owl.dataset.libro;
    if (irA) owl.classList.remove("duerme", "feliz", "baila");
    let toques = 0, tToque = 0;
    let charla = 0; // cada toque nuevo manda: lo que quedaba del anterior ya no lo deshace
    owl.onclick = async () => {
      if (["baila", "saluda", "sorbito"].some(c => owl.classList.contains(c))) return;
      let yoC = 0; const mio = () => yoC === charla && vivo();
      if (owl.classList.contains("duerme")) { yoC = ++charla; // primer toque: abre un ojo; el segundo lo despierta
        if (!owl.classList.contains("entreabre")) {
          owl.classList.add("entreabre");
          return;
        }
        owl.classList.remove("entreabre");
        casaDice(owl, ["¡Uhu! Estaba soñando con el Breslow…", "Zzz… ¿ya es de día?", "Déjame dormir, que mañana hay examen 😴"][Math.floor(Math.random() * 3)]);
        owl.classList.remove("duerme"); pose("frente");
        await espera(2600); if (!mio()) return; if (casaDuerme()) { owl.classList.add("duerme"); pose("frente", "duerme"); }
        return;
      }
      // mimos: cada toque suelta un corazón; tres seguidos y se pone a bailar
      toques = Date.now() - tToque < 1600 ? toques + 1 : 1; tToque = Date.now();
      emo("", toques);
      if (toques === 2) return; // el segundo toque solo da otro corazón
      yoC = ++charla;
      if (toques >= 3) {
        toques = 0; casaDice(owl, ["¡Uhu! ¡Me encantan los mimos!", "¡Jijiji, cosquillas!", "¿Bailamos? 🎵"][Math.floor(Math.random() * 3)]);
        owl.classList.remove("feliz"); owl.classList.add("baila"); pose("celebrando"); casaSon.uhu(); if (!red) { emo("🎵"); setTimeout(() => vivo() && emo("🎶"), 700); }
        await espera(2600); owl.classList.remove("baila"); if (!mio()) return; pose("frente", true);
        return;
      }
      const sucio = CASA_PISOS.some(f => casaAbierto(f.id) && !casaTiene()[`${f.id}-limpio`]), L = sucio && Math.random() < .6 ? ["Esto está lleno de telarañas… 🕸️", "¿Me ayudas a arreglar la casa?", !casaTiene().chimenea ? "Qué frío sin la chimenea 🥶" : "Con otro simulacro compramos una escoba 🧹", "Con otro simulacro compramos una escoba 🧹"] : CASA_FRASES;
      casaDice(owl, L[Math.floor(Math.random() * L.length)]);
      owl.classList.add("feliz"); pose("celebrando");
      await espera(2400); if (!mio()) return; owl.classList.remove("feliz"); pose("frente", true);
    };
    (async () => {
      const sim = casaC("ultimoSim");
      if (!irA && sim && sim > (casaC("simSaludado") || 0)) {
        casaPon("simSaludado", sim);
        owl.classList.add("saluda"); pose("leyendo");
        await espera(700); if (!vivo()) return;
        pose("frente"); owl.dataset.libro = "marcado";
        await espera(450); if (!vivo()) return;
        pose("celebrando"); owl.dataset.libro = "cerrado";
        const ala = owl.querySelector(".px-owl-img").cloneNode();
        ala.classList.add("casa-ala"); owl.querySelector(".px-owl-wrap").append(ala);
        casaDice(owl, "¡Ya estás de vuelta! Te he guardado la página.");
        await espera(1100); if (!vivo()) return;
        owl.classList.remove("saluda"); delete owl.dataset.libro; pose("frente", true);
      }
      if (irA?.te) {
        await vete(irA.f, irA.x, "frente"); if (!vivo()) return;
        owl.classList.add("sorbito");
        await espera(2150); if (!vivo()) return;
        owl.classList.remove("sorbito"); pose("frente", true);
      } else if (irA) { await vete(irA.f, irA.x, "celebrando"); if (!vivo()) return; owl.classList.add("feliz"); await espera(1800); owl.classList.remove("feliz"); }
      while (vivo()) {
        // de noche, a la cama (si la tiene)
        if (casaDuerme()) {
          if (owl.classList.contains("habla")) { await espera(500); continue; }
          if (!owl.classList.contains("duerme")) { pose("frente", false); await vete("dormitorio", 33, "frente"); if (!vivo()) return; owl.classList.add("duerme"); pose("frente", "duerme"); }
          await espera(1500); continue;
        }
        if (owl.classList.contains("duerme")) { owl.classList.remove("duerme", "entreabre"); pose("frente", true); }
        await espera(red ? 8000 : 1500 + Math.random() * 2000); if (!vivo() || owl.classList.contains("habla")) continue;
        const pisos = CASA_PISOS.filter(f => casaAbierto(f.id)).map(f => f.id);
        const f = Math.random() < .55 ? casaPos.f : pisos[Math.floor(Math.random() * pisos.length)];
        const sitios = CASA_ANDA[f].sitios.filter(s => !s.m || casaTiene()[s.m]);
        const s = Math.random() < .25 || !sitios.length ? { x: CASA_ANDA[f].x[0] + Math.random() * (CASA_ANDA[f].x[1] - CASA_ANDA[f].x[0]), p: "frente" } : sitios[Math.floor(Math.random() * sitios.length)];
        if (f === casaPos.f && Math.abs(s.x - casaPos.x) < 2) continue;
        if (red) { casaPos = { f, x: s.x }; pon(s.x, CASA_ANDA[f].y); pose(s.p, s.p === "frente"); continue; }
        pose("frente", false);
        await vete(f, s.x, s.p); if (!vivo()) return;
        await hace(s, s.e ? 4500 + Math.random() * 4000 : 2500 + Math.random() * 2500);
      }
    })();
  }
  function casaNieve(cv, room) {
    // Lo que cae por toda la pantalla menos dentro del árbol (el hueco de las habitaciones), según el tiempo y la estación:
    // nieve (más o menos), ventisca con bruma, niebla baja, hojas en otoño y pétalos en primavera
    const ctx = cv.getContext("2d"), red = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, R = null, raf = 0, tiempo = casaTiempo(), estacion = casaEstacion(), tT = 0;
    const fit = () => { const r = cv.getBoundingClientRect(); W = cv.width = Math.round(r.width); H = cv.height = Math.round(r.height); };
    fit();
    const dentro = (px, py) => { // en % de la imagen: el tronco con las habitaciones
      const x = (px - R.x) / R.w, y = (py - R.y) / R.h;
      if (x < 0 || x > 1 || y < 0 || y > 1) return false;
      return y > .74 ? true : x > .12 && x < .88 && y > (Math.abs(x - .5) < .3 ? .05 : .15);
    };
    const hueco = () => { // tapa el hueco de las habitaciones (para la bruma y la niebla)
      const P = [[.12, .15], [.2, .05], [.8, .05], [.88, .15], [.88, .74], [1, .74], [1, 1], [0, 1], [0, .74], [.12, .74]];
      ctx.save(); ctx.globalCompositeOperation = "destination-out"; ctx.filter = `blur(${Math.round(R.w * .02)}px)`; ctx.beginPath();
      P.forEach(([x, y], i) => i ? ctx.lineTo(R.x + x * R.w, R.y + y * R.h) : ctx.moveTo(R.x + x * R.w, R.y + y * R.h)); ctx.closePath(); ctx.fill(); ctx.restore();
    };
    const HOJAS = ["#d9622b", "#e8a33a", "#b8402a", "#c98a2e"], PETALOS = ["#ffc4dc", "#ffffff", "#ffd9ea"];
    const nuevo = top => ({ x: Math.random(), y: top ? -.02 : Math.random(), v: .0006 + Math.random() * .0012, s: Math.random() < .25 ? 3 : 2, d: Math.random() * 6, h: Math.random() < .5 });
    const P = Array.from({ length: 420 }, () => nuevo(false)); // ventisca (380) + hojas o pétalos
    const N = { despejado: 0, nieve: 140, ventisca: 380, niebla: 40 };
    const paso = t => {
      if (!cv.isConnected) return cancelAnimationFrame(raf);
      if (cv.width !== Math.round(cv.getBoundingClientRect().width) || cv.height !== Math.round(cv.getBoundingClientRect().height)) fit();
      if (t - tT > 1000) { tT = t; tiempo = casaTiempo(); estacion = casaEstacion(); }
      { const q = room.getBoundingClientRect(), r = cv.getBoundingClientRect(); R = { x: q.left - r.left, y: q.top - r.top, w: q.width, h: q.height }; }
      ctx.clearRect(0, 0, W, H);
      // bruma de ventisca y bancos de niebla (por debajo de lo que cae)
      if (tiempo === "ventisca" || tiempo === "niebla") {
        if (tiempo === "ventisca") { ctx.fillStyle = "rgba(225,232,250,.16)"; ctx.fillRect(0, 0, W, H); }
        for (let i = 0; i < 6; i++) {
          const y = H * (tiempo === "niebla" ? .5 + i * .085 : .2 + i * .13), x = ((t / (tiempo === "niebla" ? 60 : 9) * (1 + i * .3) + i * 271) % (W * 1.6)) - W * .3, rx = W * .45, ry = H * .07;
          const g = ctx.createRadialGradient(x, y, 0, x, y, rx); g.addColorStop(0, `rgba(230,236,250,${tiempo === "niebla" ? .34 : .14})`); g.addColorStop(1, "rgba(230,236,250,0)");
          ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.translate(-x, -y); ctx.fillStyle = g; ctx.fillRect(x - rx, y - rx, 2 * rx, 2 * rx); ctx.restore();
        }
        hueco();
      }
      const n = N[tiempo] ?? 140, hojas = estacion === "otono" ? 18 : estacion === "primavera" ? 16 : 0;
      const viento = casaViento * .0016 + (tiempo === "ventisca" ? .006 : 0);
      for (let i = 0; i < n + hojas; i++) {
        const p = P[i], hoja = i >= n;
        p.x += viento * (p.s === 3 ? 1.4 : 1) * (hoja ? .8 : 1); if (p.x > 1.02) p.x -= 1.04; if (p.x < -.02) p.x += 1.04;
        p.y += p.v * (H > W ? .7 : 1) * (hoja ? .7 : tiempo === "ventisca" ? 1.6 : 1);
        if (p.y > 1.02) Object.assign(p, nuevo(true));
        const sway = hoja ? Math.sin(t / 500 + p.d) * .012 : Math.sin(t / 900 + p.d) * .004;
        const q = hoja ? p.s + 2 : p.s, px = Math.round((p.x + sway) * W / q) * q, py = Math.round(p.y * H / q) * q;
        if (dentro(px, py)) continue;
        if (hoja) { // hoja o pétalo que gira: a ratos se ve de canto
          const c = (estacion === "otono" ? HOJAS : PETALOS)[i % (estacion === "otono" ? 4 : 3)], g = Math.abs(Math.sin(t / 300 + p.d));
          ctx.fillStyle = c; ctx.fillRect(px, py, q, Math.max(1, Math.round(q * g))); if (p.h) ctx.fillRect(px + q, py + q * g / 2, q, Math.max(1, Math.round(q * g / 2)));
        } else { ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.fillRect(px, py, p.s, p.s); }
      }
      if (!red) raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
  }
  // ---------- Casa de Hontza: el motor (26/11, Ander: «tipo simulador, que las cosas se muevan») ----------
  // El arte es la imagen; lo que se mueve se pinta aquí, en coordenadas de la imagen apaisada (2304 × 1536).
  // Núcleo = la casa original (1024 × 1536) en x 640…1664.
  const CASA_W = 2304, CASA_H = 1536, CASA_X0 = 640, CASA_CW = 1024;
  let casaViento = 0, casaChispas = null; // casaChispas = { f, t0 }: brillo al arreglar un piso
  const CASA_LUCES = [ // x, y, radio, piso (null = fuera), tipo
    [1302, 340, 90, "dormitorio", "farol"], [934, 636, 80, "estudio", "farol"], [1334, 632, 80, "estudio", "farol"],
    [1006, 900, 85, "salon", "farol"], [1322, 1280, 85, "bodega", "farol"],
    [1520, 470, 60, "dormitorio", "ventana"], [755, 640, 60, "estudio", "ventana"], [730, 920, 60, "salon", "ventana"], [1290, 675, 55, "estudio", "ventana"], [1130, 930, 60, "salon", "ventana"],
    [335, 1015, 120, null, "farol"], [1967, 683, 55, null, "farol"], [2068, 620, 60, null, "ventana"],
  ];
  const CASA_ESTRELLAS = [[210, 12], [2190, 136], [960, 82], [2112, 72], [258, 160], [2200, 244], [1754, 200], [320, 200], [2092, 200], [1872, 354], [2024, 30], [632, 170], [350, 14], [122, 200], [242, 118], [1840, 72], [152, 156], [2258, 280], [192, 314], [410, 82], [2254, 54], [2250, 120], [400, 120], [1840, 264], [1778, 276], [1918, 232], [2040, 148], [252, 46], [62, 28], [1862, 30], [2022, 200], [1720, 20], [560, 150], [2002, 68], [38, 286], [2158, 86], [124, 80], [1754, 114], [1926, 162], [160, 86], [102, 46], [612, 230], [286, 128], [1980, 254], [2246, 160], [88, 200], [420, 280], [1728, 296], [280, 320], [46, 176]];
  // Sprites de píxeles hechos a mano: «#» = color principal, «o» = segundo color
  const CASA_PAJARO = [["#...#", ".#.#.", "..#.."], [".....", "#####", "..#.."]];
  const CASA_CORAZON = [".#.#.", "#####", ".###.", "..#.."];
  const CASA_CORAZON_G = [".##.##.", "#w#####", "#ww####", "#######", ".#####.", "..###..", "...#..."];
  const CASA_MISTERIO = [".....b.b#", "...##bbb#", "..#######", ".####oo##", "#####oo##", "#########", "#########", ".#######."];
  const CASA_CONEJO = [["....o#..", "....##..", "..####..", ".######.", "#######.", ".#..#..."], ["....o#..", "....##..", "..####..", ".######.", "#######.", "..##.##."]];
  const CASA_CIELO = {
    dia: { m: "screen", c: [[0, "110,175,255,.62"], [.3, "150,205,255,.5"], [.55, "190,215,245,.38"], [1, "210,220,240,.3"]] },
    atardecer: { m: "screen", c: [[0, "110,40,130,.4"], [.13, "255,90,90,.55"], [.25, "255,150,60,.68"], [.42, "255,130,80,.4"], [1, "255,120,100,.26"]] },
    amanecer: { m: "screen", c: [[0, "90,100,190,.25"], [.18, "255,160,170,.42"], [.3, "255,200,160,.38"], [1, "255,215,190,.16"]] },
  };
  function casaLuz(cv, fase) {
    const d = Math.min(1.5, devicePixelRatio || 1), W = cv.width = Math.round(cv.offsetWidth * d / 4), H = cv.height = Math.round(cv.offsetHeight * d / 4), ctx = cv.getContext("2d"), C = CASA_CIELO[fase];
    ctx.clearRect(0, 0, W, H); cv.style.mixBlendMode = C ? C.m : "normal";
    if (!C) return;
    const g = ctx.createLinearGradient(0, 0, 0, H); C.c.forEach(([o, c]) => g.addColorStop(o, `rgba(${c})`));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // hueco: dentro del árbol no se tiñe (las habitaciones tienen su propia luz)
    const anchoMundo = cv.parentElement.clientWidth * W / cv.offsetWidth;
    ctx.translate((W - anchoMundo) / 2, 0);
    const kx = anchoMundo / CASA_W, ky = H / CASA_H, x0 = (CASA_X0 + .11 * CASA_CW) * kx, x1 = (CASA_X0 + .89 * CASA_CW) * kx;
    if (fase === "atardecer" || fase === "amanecer") {
      const puesta = fase === "atardecer";
      const x = (puesta ? 2000 : 280) * kx, y = 330 * ky, radio = (puesta ? 760 : 650) * kx;
      const halo = ctx.createRadialGradient(x, y, 0, x, y, radio);
      halo.addColorStop(0, puesta ? "rgba(255,137,55,.72)" : "rgba(255,175,150,.48)");
      halo.addColorStop(1, puesta ? "rgba(255,137,55,0)" : "rgba(255,175,150,0)");
      ctx.fillStyle = halo; ctx.fillRect(x - radio, y - radio, 2 * radio, 2 * radio);
    }
    ctx.globalCompositeOperation = "destination-out"; ctx.filter = `blur(${Math.round(18 * kx * 4)}px)`; ctx.fillStyle = "#000";
    ctx.beginPath(); ctx.moveTo(x0, .17 * CASA_H * ky); ctx.lineTo((CASA_X0 + .3 * CASA_CW) * kx, .06 * CASA_H * ky); ctx.lineTo((CASA_X0 + .7 * CASA_CW) * kx, .06 * CASA_H * ky); ctx.lineTo(x1, .17 * CASA_H * ky); ctx.lineTo(x1, .985 * CASA_H * ky); ctx.lineTo(x0, .985 * CASA_H * ky); ctx.closePath(); ctx.fill();
    ctx.filter = "none"; ctx.globalCompositeOperation = "source-over";
  }
  // Animales pintados con formas a baja resolución y pixelados después (sombreado, contorno de color, brillo en los ojos),
  // para que estén a la altura del búho (26/11, Ander: «el zorro lo podemos currar más, el búho está más currado»)
  const CASA_BICHO_T = { reno: [50, 52, 4.2], lobo: [50, 34, 3.9], zorro: [44, 30, 3.9] }; // ancho, alto (px del sprite), tamaño de cada px en la imagen
  const casaBichoCache = {};
  function casaBicho(tipo, pose, fr, fase, nariz) {
    const key = `${tipo}|${pose}|${fr}|${fase}|${nariz}`; if (casaBichoCache[key]) return casaBichoCache[key];
    const [W, H] = CASA_BICHO_T[tipo], cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    const g = cv.getContext("2d"), info = {};
    const E = (x, y, rx, ry, c, rot = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, 7); g.fill(); };
    const Ln = (pts, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = "round"; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
    const Q = (x0, y0, cx, cy, x1, y1, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = "round"; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1); g.stroke(); };
    const T = (pts, c) => { g.fillStyle = c; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); };
    const rot = ([x, y], a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
    const ph = fr / 4, anda = pose === "anda";
    // pata: de la cadera al suelo, balanceándose al andar (diagonales a la vez)
    const pata = (hx, hy, fy, off, w, c, pie, piePct = .25) => {
      const sw = anda ? Math.sin((ph + off) * Math.PI * 2) * 2.6 : 0, lift = anda ? Math.max(0, Math.cos((ph + off) * Math.PI * 2)) * 1.6 : 0;
      const fx = hx + sw, fyy = fy - lift, kx = hx + sw * .4 + (anda ? 0 : 0), ky = hy + (fyy - hy) * .55;
      Ln([[hx, hy], [kx, ky], [fx, fyy]], w, c);
      if (pie) Ln([[kx + (fx - kx) * (1 - piePct * 2), ky + (fyy - ky) * (1 - piePct * 2)], [fx, fyy]], w, pie);
    };
    const cabeza = (N, v, ang, dib) => { const [dx, dy] = rot(v, ang), Hc = [N[0] + dx, N[1] + dy]; g.save(); g.translate(Hc[0], Hc[1]); g.rotate(ang); dib(); g.restore(); return Hc; };
    const punto = (Hc, ang, l) => { const [x, y] = rot(l, ang); return [Hc[0] + x, Hc[1] + y]; };
    if (tipo === "reno") {
      const ang = pose === "come" ? 1.1 : pose === "alerta" ? -.25 : 0, B = "#8a5a3a", D = "#5e3c26", C = "#e9dcc0";
      pata(13, 37, 50, .5, 2.4, "#4a2e1c", "#22150d"); pata(29, 37, 50, 0, 2.4, "#4a2e1c", "#22150d");
      E(8, 31, 3.4, 3.8, C); E(22, 33, 13.5, 7.6, B); E(22, 38, 9, 2.6, "#c9ad84"); E(10, 31.5, 3, 3.6, C);
      pata(16, 38, 50, 0, 2.6, D, "#22150d"); pata(32, 38, 50, .5, 2.6, D, "#22150d");
      const N = [30, 29], Hc0 = rot([7, -11], ang), Hc = [N[0] + Hc0[0], N[1] + Hc0[1]];
      Ln([N, Hc], 7, B); Ln([[N[0] + 1.5, N[1] + 3], [Hc[0] + 1.2, Hc[1] + 2.5]], 3.6, C);
      cabeza(N, [7, -11], ang, () => {
        g.strokeStyle = "#e3cfa6"; g.lineWidth = 1.4; g.lineCap = "round";
        [[-1, -3, -7, -10, -3, -16], [1.5, -3, -3, -11, 2, -16]].forEach(([a, b2, c2, d, e, f]) => { g.beginPath(); g.moveTo(a, b2); g.quadraticCurveTo(c2, d, e, f); g.stroke(); });
        [[-4.6, -8, -1.5, -11], [-5.6, -12, -9, -14.5], [-1.4, -8, 2, -10.5], [-0.6, -12.5, 3.5, -14]].forEach(([a, b2, c2, d]) => { g.beginPath(); g.moveTo(a, b2); g.lineTo(c2, d); g.stroke(); });
        E(-3.2, -2.6, 2.8, 1.3, "#6e4630", -.6); E(0, 0, 4.7, 3.7, B); E(4.2, 1.4, 3.3, 2.4, "#9a6a48"); E(5, 2.3, 2.4, 1.3, "#c9a888");
      });
      info.nariz = punto(Hc, ang, [7.4, 1.2]); info.ojo = punto(Hc, ang, [1.3, -0.8]); info.ang = ang; info.Hc = Hc;
    } else if (tipo === "lobo") {
      const ang = pose === "aulla" ? -1.2 : pose === "come" ? .7 : 0, G = "#8d93a6", O = "#6a7084", L = "#d4d8e2";
      Q(13, 17, 4, 19, 4, 28, 4.6, "#7d8396"); E(4.2, 27.5, 2.2, 2.6, "#4b5060");
      pata(14, 21, 32, .5, 2.4, O, "#555b6d"); pata(30, 21, 32, 0, 2.4, O, "#555b6d");
      E(22, 19, 12.5, 6.6, G); E(20, 15, 9, 3, O); E(23, 23.6, 8, 2, "#c4c9d4"); E(31, 21, 4.2, 4.6, L);
      pata(17, 22, 32, 0, 2.7, G, L); pata(33, 22, 32, .5, 2.7, G, L);
      const N = [31, 15]; Ln([N, punto(N, ang, [4, -4])], 6, G);
      const Hc = cabeza(N, [5, -5], ang, () => {
        T([[-2.6, -2], [-1.6, -7.4], [0.6, -2.4]], O); T([[0, -2.4], [1.6, -7.4], [2.7, -1.8]], O); T([[-1.6, -2.4], [-1.3, -5.6], [-.2, -2.6]], "#3f4456");
        E(0, 0, 4.3, 3.7, G); E(1.4, 1.7, 3.1, 1.8, L);
        T([[2, -1.4], [8.4, .4], [8.4, 2.2], [2, 2.8]], "#c4c9d4"); T([[2, -1.4], [8.4, .4], [5, -.9]], G);
        if (pose === "aulla") T([[6, 1.4], [9, 2.6], [6.2, 2.6]], "#3a1f24");
      });
      info.nariz = punto(Hc, ang, [8.4, 1]); info.ojo = punto(Hc, ang, [2, -.7]); info.ojoC = "#f0b030";
    } else {
      const ang = pose === "salta" ? .5 : pose === "come" ? .6 : 0, Or = "#e0752e", Os = "#c25a20", Cr = "#f6f1e8", K = "#24140c";
      Q(13, 17, 4, 20, 3, 11, 6.4, "#d9692a"); Q(13, 17, 6, 18.5, 4.5, 13, 3, "#ee8d44"); E(3, 10.4, 3, 3.2, Cr);
      pata(15, 20, 28, .5, 2, Os, K, .32); pata(26, 20, 28, 0, 2, Os, K, .32);
      E(21, 18, 9.6, 5.2, Or); E(22, 21.6, 6, 1.8, Cr); E(19, 14.6, 6, 1.8, "#c9612a");
      pata(17, 21, 28, 0, 2.2, Or, K, .32); pata(28, 21, 28, .5, 2.2, Or, K, .32);
      const N = [28, 15]; Ln([N, punto(N, ang, [4, -4])], 5, Or); E(29.5, 17.5, 2.6, 2.8, Cr);
      const Hc = cabeza(N, [4, -4], ang, () => {
        T([[-2.9, -1.6], [-2.2, -7.6], [0.2, -2.6]], Or); T([[-0.3, -2.6], [1.5, -7.6], [2.5, -1.6]], Or);
        T([[-2.2, -2.2], [-2, -5.4], [-.6, -2.6]], "#5a240c"); E(-2.2, -7, .9, 1, K); E(1.5, -7, .9, 1, K);
        E(0, 0, 4.1, 3.4, Or); T([[1.2, -1.4], [7.6, .7], [1.4, 2]], Or); T([[-.5, 1], [7.2, 1.1], [1.4, 3.4], [-1.5, 2.8]], Cr);
      });
      info.nariz = punto(Hc, ang, [7.7, .7]); info.ojo = punto(Hc, ang, [2, -.9]);
    }
    // luz de arriba y sombra abajo, solo sobre lo pintado
    g.globalCompositeOperation = "source-atop";
    const lg = g.createLinearGradient(0, 0, 0, H); lg.addColorStop(0, "rgba(255,250,235,.22)"); lg.addColorStop(.5, "rgba(255,255,255,0)"); lg.addColorStop(1, "rgba(20,10,40,.3)");
    g.fillStyle = lg; g.fillRect(0, 0, W, H); g.globalCompositeOperation = "source-over";
    // pixelar: alfa a 0/1, colores en escalones y contorno del color de la pieza, oscurecido
    const d = g.getImageData(0, 0, W, H), a = d.data, op = new Uint8Array(W * H);
    for (let i = 0; i < W * H; i++) { if (a[i * 4 + 3] < 120) { a[i * 4 + 3] = 0; continue; } a[i * 4 + 3] = 255; op[i] = 1; for (let c = 0; c < 3; c++) a[i * 4 + c] = Math.min(255, Math.round(a[i * 4 + c] / 18) * 18); }
    const out = new Uint8ClampedArray(a);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x; if (op[i]) continue;
      const n = [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]].find(([u, v]) => u >= 0 && v >= 0 && u < W && v < H && op[v * W + u]);
      if (n) { const j = (n[1] * W + n[0]) * 4; out[i * 4] = a[j] * .32; out[i * 4 + 1] = a[j + 1] * .28; out[i * 4 + 2] = a[j + 2] * .3; out[i * 4 + 3] = 255; }
    }
    // ojo con brillo y nariz (roja para los renos en Navidad)
    const put = ([x, y], c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; const i = (y * W + x) * 4, n = parseInt(c.slice(1), 16); out[i] = n >> 16; out[i + 1] = (n >> 8) & 255; out[i + 2] = n & 255; out[i + 3] = 255; };
    if (info.ojoC) { put(info.ojo, info.ojoC); put([info.ojo[0] + 1, info.ojo[1]], "#1a1210"); } else { put(info.ojo, "#14100c"); put([info.ojo[0] + 1, info.ojo[1]], "#14100c"); }
    put([info.ojo[0], info.ojo[1] - 1], "#ffffff");
    put(info.nariz, nariz || "#1a1210"); put([info.nariz[0] - 1, info.nariz[1]], nariz || "#1a1210");
    // de noche, más oscuro y azulado (como el resto de fuera)
    const [m, k] = { noche: [[28, 36, 80], .4], atardecer: [[90, 45, 80], .2], amanecer: [[110, 80, 130], .12], dia: [[0, 0, 0], 0] }[fase] || [[0, 0, 0], 0];
    if (k) for (let i = 0; i < out.length; i += 4) if (out[i + 3]) for (let c = 0; c < 3; c++) out[i + c] = out[i + c] * (1 - k) + m[c] * k;
    if (info.ojoC) put(info.ojo, info.ojoC);
    if (nariz) put(info.nariz, nariz);
    g.clearRect(0, 0, W, H); g.putImageData(new ImageData(out, W, H), 0, 0);
    return (casaBichoCache[key] = { cv, W, H, info });
  }
  function casaVida(cv, mundo) {
    let ctx = cv.getContext("2d");
    const red = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let k = 1, raf = 0, last = performance.now();
    const fit = () => { const d = Math.min(1.5, devicePixelRatio || 1); cv.width = Math.round(mundo.offsetWidth * d); k = cv.width / CASA_W; cv.height = Math.round(CASA_H * k); };
    fit();
    const R = Math.random, humo = [], chispas = [], aves = [], abierto = f => !f || casaAbierto(f);
    const luz = mundo.querySelector(".casa-luz"); let faseVista = null, previaVista = null, luzMedida = "", tiene = casaTiene(), tTiene = 0;
    let cabana = null, nCabana = 6 + R() * 8, fugaz = null, nFugaz = 6 + R() * 10, nAves = 4 + R() * 8, conejo = null, nConejo = 10 + R() * 12, nHumo = 0, nHumo2 = 0, rafaga = 0, nRafaga = 8;
    const px = (x, y, s, c) => { ctx.fillStyle = c; const q = Math.max(1, Math.round(s * k)); ctx.fillRect(Math.round(x * k / q) * q, Math.round(y * k / q) * q, q, q); };
    const sprite = (rows, x, y, s, c1, c2, flip) => rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch === ".") return; px(x + (flip ? r.length - 1 - i : i) * s, y + j * s, s, ch === "#" ? c1 : c2); }));
    const glow = (x, y, r, c, a) => { const g = ctx.createRadialGradient(x * k, y * k, 0, x * k, y * k, r * k); g.addColorStop(0, `rgba(${c},${a})`); g.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = g; ctx.fillRect((x - r) * k, (y - r) * k, 2 * r * k, 2 * r * k); };
    // ---- La casa pobretona y el exterior (26/11) ----
    const dib = (rows, x, y, s, pal) => rows.forEach((r, j) => [...r].forEach((ch, i) => { const c = pal[ch]; if (c) px(x + i * s, y + j * s, s, c); }));
    const rectP = f => { const [x, y, w, h] = CASA_PISOS.find(p => p.id === f).r; return [CASA_X0 + x / 100 * CASA_CW, y / 100 * CASA_H, w / 100 * CASA_CW, h / 100 * CASA_H]; };
    const motas = {};
    const tono = {}; // colores de fuera oscurecidos según la hora
    const sombra = (hex, fase) => {
      const key = hex + fase; if (tono[key]) return tono[key];
      const [m, a] = { noche: [[28, 36, 80], .4], atardecer: [[90, 45, 80], .2], amanecer: [[110, 80, 130], .12], dia: [[0, 0, 0], 0] }[fase];
      const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map((v, i) => Math.round(v * (1 - a) + m[i] * a));
      return (tono[key] = `rgb(${c})`);
    };
    const tela = (x, y, size, sx, sy) => { // telaraña en una esquina
      ctx.strokeStyle = "rgba(228,230,242,.55)"; ctx.lineWidth = Math.max(1, 2 * k);
      const pts = [0, .25, .5, .75, 1].map(a => [Math.cos(a * Math.PI / 2), Math.sin(a * Math.PI / 2)]);
      ctx.beginPath();
      pts.forEach(([c, s]) => { ctx.moveTo(x * k, y * k); ctx.lineTo((x + sx * c * size) * k, (y + sy * s * size) * k); });
      [.35, .65, .95].forEach(r => pts.forEach(([c, s], i) => { const X = (x + sx * c * size * r) * k, Y = (y + sy * s * size * r) * k; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }));
      ctx.stroke();
    };
    const tabla = (cx, cy, len, ang) => { // tablón clavado
      ctx.save(); ctx.translate(cx * k, cy * k); ctx.rotate(ang);
      ctx.fillStyle = "#4a2a12"; ctx.fillRect(-len / 2 * k, -8 * k, len * k, 16 * k);
      ctx.fillStyle = "#7a4a22"; ctx.fillRect((-len / 2 + 2) * k, -6 * k, (len - 4) * k, 12 * k);
      ctx.fillStyle = "#c9c4bb"; [-len / 2 + 7, len / 2 - 9].forEach(xx => ctx.fillRect(xx * k, -2 * k, 4 * k, 4 * k));
      ctx.restore();
    };
    // Lo quieto (oscuridad difuminada, telarañas, tablones, hollín) se pinta una vez en otra capa; cada cuadro solo se copia
    let est = null, estKey = "";
    function pobreEstatico() {
      est ||= document.createElement("canvas"); est.width = cv.width; est.height = cv.height;
      const real = ctx; ctx = est.getContext("2d");
      for (const P of CASA_PISOS) {
        const f = P.id; if (!casaAbierto(f)) continue;
        const [X, Y, W, H] = rectP(f);
        if (!tiene[`${f}-luz`]) {
          ctx.filter = `blur(${Math.round(16 * k)}px)`; ctx.fillStyle = "rgba(10,6,22,.55)"; ctx.fillRect((X + 10) * k, (Y + 8) * k, (W - 20) * k, (H - 10) * k); ctx.filter = "none";
          ctx.fillStyle = "rgba(28,18,16,.75)"; CASA_LUCES.forEach(([x, y, , ff, tipo]) => { if (ff === f && tipo === "farol") ctx.fillRect((x - 9) * k, (y - 14) * k, 18 * k, 28 * k); });
        }
        if (!tiene[`${f}-limpio`]) { tela(X + 8, Y + 6, 95, 1, 1); tela(X + W - 8, Y + 6, 80, -1, 1); }
        if (!tiene[`${f}-ventanas`]) (CASA_VENTANAS[f] || []).forEach(([x, y, w, h]) => {
          ctx.fillStyle = "rgba(24,16,30,.88)";
          if (h) { ctx.fillRect((x + 3) * k, (y + 3) * k, (w - 6) * k, (h - 6) * k); tabla(x + w / 2, y + h / 2, Math.hypot(w, h) + 8, Math.atan2(h, w)); tabla(x + w / 2, y + h / 2 + 4, w + 14, -.12); }
          else { ctx.beginPath(); ctx.arc(x * k, y * k, w * k, 0, 7); ctx.fill(); tabla(x, y - 12, w * 2.3, .1); tabla(x, y + 16, w * 2.2, -.08); }
        });
      }
      if (!tiene.chimenea) {
        const g = ctx.createLinearGradient(0, 946 * k, 0, 1024 * k); g.addColorStop(0, "#120c0c"); g.addColorStop(1, "#2b201c");
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(1368 * k, 1024 * k); ctx.lineTo(1368 * k, 970 * k); ctx.ellipse(1414 * k, 971 * k, 46 * k, 25 * k, 0, Math.PI, 0); ctx.lineTo(1460 * k, 1024 * k); ctx.closePath(); ctx.fill();
        dib(["....aaaaaa....", "..aaaabbaaaa..", ".aaabbbbbbaaa."], 1384, 1006, 5, { a: "#6e6660", b: "#4b3a30" });
      }
      ctx = real;
    }
    function pobre(t, dt) { // suciedad, oscuridad, ventanas tapiadas y chimenea apagada
      ctx.globalCompositeOperation = "source-over";
      const key = `${cv.width}|${CASA_PISOS.map(f => casaAbierto(f.id) ? 1 : 0)}|${Object.keys(tiene).sort()}`;
      if (key !== estKey) { estKey = key; pobreEstatico(); }
      ctx.drawImage(est, 0, 0);
      for (const P of CASA_PISOS) {
        const f = P.id; if (!casaAbierto(f) || tiene[`${f}-limpio`]) continue;
        const [X, Y, W, H] = rectP(f);
        if (f === "salon") { const yy = Y + 70 + Math.sin(t * .8) * 26; ctx.fillStyle = "rgba(228,230,242,.5)"; ctx.fillRect((X + 60) * k, (Y + 30) * k, Math.max(1, 1.5 * k), (yy - Y - 30) * k); dib(["k.k", ".k.", "k.k"], X + 56, yy, 3, { k: "#15101a" }); }
        const M = motas[f] || (motas[f] = Array.from({ length: 14 }, () => ({ x: Math.random(), y: Math.random(), v: .01 + Math.random() * .02, d: Math.random() * 6 })));
        ctx.globalCompositeOperation = "lighter";
        M.forEach(m => { m.y -= m.v * dt; if (m.y < 0) m.y = 1; const a = .18 + .14 * Math.sin(t * 1.3 + m.d); px(X + (m.x + Math.sin(t * .4 + m.d) * .02) * W, Y + m.y * H, 3, `rgba(255,236,200,${a})`); });
        ctx.globalCompositeOperation = "source-over";
      }
      if (!tiene.chimenea) [[1404, 1008], [1428, 1012], [1416, 1004]].forEach(([x, y], i) => { const a = Math.max(0, Math.sin(t * 1.6 + i * 2)); if (a > .2) px(x, y, 4, `rgba(255,${90 + 60 * a | 0},40,${a})`); });
    }
    // Sprites de fuera
    const MUNECO = ["....kkkkk.....", "....kkkkk.....", "...kkkkkkk....", "...wwwwwww....", "..wwkwwwkww...", "..wwwwooo.w...", "..swwwwwwws...", "...rrrrrrrr...", "..wwwwwrrwww..", "b.wwwwwrrwww.b", ".bwwwwwwkwwwb.", "..wwwwwwwwww..", "..swwwwkwwws..", ".wwwwwwwwwwww.", "wwwwwwwwwwwwww", "wwwwwwwkwwwwww", "wwwwwwwwwwwwww", "swwwwwwwwwwwws", ".swwwwwwwwwws.", "..ssssssssss.."];
    const BUZON = [".rrrrr..", "rRRRRRr.", "rRkkkRr.", "rRRRRRr.", "rrrrrrr.", "...bb...", "...bb...", "...bb...", "...bb...", "..bbbb.."];
    const CARTEL = ["wwww.wwwwwww.wwwwww.wwww", "bbbbbbbbbbbbbbbbbbbbbbbb", "bBBBBBBBBBBBBBBBBBBBBBBb", "bBBBBBBBBBBBBBBBBBBBBBBb", "bBBBBBBBBBBBBBBBBBBBBBBb", "bBBBBBBBBBBBBBBBBBBBBBBb", "bBBBBBBBBBBBBBBBBBBBBBBb", "bbbbbbbbbbbbbbbbbbbbbbbb", "..dd................dd..", "..dd................dd..", "..dd................dd..", "..dd................dd.."];
    const COMEDERO = ["...wwwww...", "..wrrrrrw..", ".rrrrrrrrr.", "rrrrrrrrrrr", ".b.......b.", ".b..yyy..b.", ".bbbbbbbbb."];
    const PAJARITO = [["..bb.", ".bbbo", "brrb.", ".bb.."], ["..bb.", ".bbbo", "brrb.", "b.b.."]];
    const FAROLA = [".kkk.", "kyyyk", "kyyyk", ".kkk.", "..b..", "..b..", "..b..", "..b..", "..b..", "..b..", "..b..", "..b..", ".bbb."];
    const TEJADO = [[785, 330], [860, 285], [940, 235], [1020, 180], [1100, 128], [1160, 108], [1220, 122], [1300, 165], [1380, 215], [1440, 250]];
    const FAROLAS = [[1930, 1190], [2050, 1250], [2170, 1215]];
    let posados = 0, nPosados = 4, buzonArriba = false, tBuzon = 0;
    function fuera(t, fase, L) {
      const S = c => sombra(c, fase);
      ctx.globalCompositeOperation = "source-over";
      if (tiene.muneco) {
        const B = CASA_BUFANDAS[casaC("bufanda")] || CASA_BUFANDAS.roja;
        const e = performance.now() / 1000 - munecoT, mx = e < .9 ? Math.sin(e * 28) * 7 * (1 - e / .9) : 0;
        dib(MUNECO, 332 + mx, 935, 9, { k: S("#1b1b22"), w: S("#f4f6ff"), s: S("#c3cbe6"), o: S("#f08a24"), r: S(B), b: S("#6b4423") });
        if (casaViento > .35) { px(332 + 10 * 9, 935 + 8 * 9, 9, S(B)); px(332 + 11 * 9, 935 + 9 * 9, 9, S(B)); }
      }
      if (tiene.cartel) {
        dib(CARTEL, 436, 1446, 7, { w: S("#f4f6ff"), b: S("#4a2a12"), B: S("#8a5a2b"), d: S("#4a2a12") });
        ctx.fillStyle = S("#2b170a"); ctx.font = `900 ${Math.round(34 * k)}px ui-monospace, Menlo, monospace`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        const nom = (casaC("cartel") || "HONTZA").slice(0, 12);
        ctx.font = `900 ${Math.round(Math.min(34, 150 / (nom.length * .62)) * k)}px ui-monospace, Menlo, monospace`;
        ctx.fillText(nom, 520 * k, 1479 * k);
      }
      if (tiene.buzon) {
        if (t - tBuzon > 1) { tBuzon = t; const quedan = [...CASA_ARREGLOS.filter(o => casaAbierto(o.f)), ...CASA_FUERA, ...CASA_HONTZA, ...CASA.filter(o => casaAbierto(o.f)), ...CASA_PISOS.filter(o => o.p)].filter(o => !tiene[o.id]); buzonArriba = quedan.some(o => o.p <= casaMonedas()); }
        dib(BUZON, 1830, 1440, 8, { r: S("#9e2026"), R: S("#d8403f"), k: S("#4a0c10"), b: S("#6b4423") });
        const sb = S("#3a2a1c"), fl = S("#ffcf33");
        if (buzonArriba) { for (let j = 0; j < 4; j++) px(1830 + 7 * 8, 1440 - 8 + j * 8, 8, sb); px(1830 + 8 * 8, 1440 - 8, 8, fl); px(1830 + 8 * 8, 1440, 8, fl); }
        else { for (let i = 7; i < 10; i++) px(1830 + i * 8, 1440 + 3 * 8, 8, sb); px(1830 + 10 * 8, 1440 + 3 * 8, 8, fl); }
      }
      if (tiene.comedero) {
        ctx.fillStyle = S("#3b2a20"); ctx.fillRect(1672 * k, 330 * k, Math.max(1, 2 * k), 72 * k);
        dib(COMEDERO, 1634, 400, 7, { w: S("#f4f6ff"), r: S("#a0522d"), b: S("#7a4a22"), y: S("#e0b24a") });
        nPosados -= 1 / 60; if (nPosados < 0) { posados = Math.floor(Math.random() * 3); nPosados = 6 + Math.random() * 10; }
        for (let i = 0; i < posados; i++) { const hop = Math.sin(t * 3 + i * 2) > .85 ? 4 : 0; dib(PAJARITO[(t * 2 + i | 0) % 7 ? 0 : 1], 1640 + i * 32, 428 - hop, 5, { b: S("#6b4a3a"), r: S("#d9472b"), o: S("#f0a030") }); }
      }
      const fc = CASA_FAROLAS[casaC("farolas")] || CASA_FAROLAS.calida;
      if (tiene.farolas) FAROLAS.forEach(([x, y]) => dib(FAROLA, x - 15, y - 78, 6, { k: S("#2a2a33"), y: farolasOn ? `rgb(${fc})` : S("#55504a"), b: S("#3b2a20") }));
      if (tiene.guirnalda) {
        const pal = CASA_LUCECITAS[casaC("guirnalda")] || CASA_LUCECITAS.colores, bombillas = [];
        ctx.strokeStyle = S("#2b2118"); ctx.lineWidth = Math.max(1, 2 * k); ctx.beginPath();
        for (let i = 0; i < TEJADO.length - 1; i++) {
          const [x0, y0] = TEJADO[i], [x1, y1] = TEJADO[i + 1], n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 34));
          for (let j = 0; j <= n; j++) { const u = j / n, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u + Math.sin(Math.PI * u) * 14; i || j ? ctx.lineTo(x * k, y * k) : ctx.moveTo(x * k, y * k); if (j < n) bombillas.push([x, y + 6]); }
        }
        ctx.stroke();
        ctx.globalCompositeOperation = "lighter";
        bombillas.forEach(([x, y], i) => { const c = pal[i % pal.length], a = .55 + .45 * Math.sin(t * 2.4 + i * 1.3); px(x - 4, y - 4, 8, `rgba(${c},${.85 * a + .15})`); glow(x, y, 26, c, .55 * a * L); });
        ctx.globalCompositeOperation = "source-over";
      }
      if (tiene.farolas && farolasOn) { ctx.globalCompositeOperation = "lighter"; FAROLAS.forEach(([x, y], i) => glow(x, y - 66, 95, fc, (.4 + .06 * Math.sin(t * 7 + i)) * L)); ctx.globalCompositeOperation = "source-over"; }
    }
    // ---- Animales en la nieve, estaciones y toques (26/11, Ander: «renos, lobos… paseándose por ahí») ----
    const papaNoel = new Image();
    papaNoel.src = "/metodo/casa/papa-noel.png";
    const ESTRELLA = ["....y....", "...yyy...", "yyyyyyyyy", ".yyyyyyy.", "..yyyyy..", ".yyy.yyy.", "yy.....yy"];
    const MARIPOSA = [["o.o", "oko", ".k."], [".o.", ".k.", ".k."]];
    const CARRILES = [{ x0: 1610, x1: 2400, y: 1085, s: 8, fuera: 1 }, { x0: -120, x1: 560, y: 1125, s: 8, fuera: 0 }, { x0: 1850, x1: 2160, y: 742, s: 3, lejos: true }];
    const FLORES = Array.from({ length: 26 }, (_, i) => { const u = ((i * 0.618) % 1), v = ((i * 0.377) % 1), izq = i % 2; return [izq ? 20 + u * 520 : 1640 + u * 640, 1010 + v * 190, ["#ff9cc4", "#ffffff", "#bfa2ff", "#ffd84a"][i % 4]]; });
    const bichos = [], copos = [], destellos = [], mariposas = [], luciernagas = Array.from({ length: 22 }, (_, i) => ({ x: i % 2 ? 40 + R() * 500 : 1640 + R() * 640, y: 900 + R() * 300, d: R() * 6 }));
    let nReno = 2 + R() * 5, nLobo = 3 + R() * 8, nZorro = 6 + R() * 10, trineo = null, nTrineo = 8 + R() * 12, fuegoMas = 0, munecoT = -9, farolasOn = true, nUhu = 12 + R() * 20, tiempo = casaTiempo(), estacion = casaEstacion();
    function suelta(tipo) {
      if (bichos.length > 6) return;
      const c = tipo === "reno" && R() < .3 ? CARRILES[2] : CARRILES[R() < .55 ? 0 : 1], n = tipo === "reno" ? 1 + (R() * 3 | 0) : tipo === "lobo" ? 1 + (R() * 2 | 0) : 1;
      const dir = c.lejos ? (R() < .5 ? 1 : -1) : c.fuera ? -1 : 1, x0 = c.lejos ? (dir > 0 ? c.x0 : c.x1) : dir > 0 ? c.x0 - 40 : c.x1 + 40;
      const meta = c.lejos ? (dir > 0 ? c.x1 : c.x0) : c.fuera ? c.x0 + 40 + R() * 380 : c.x1 - 60 - R() * 380;
      for (let i = 0; i < n; i++) bichos.push({ tipo, c, x: x0 - dir * i * (tipo === "reno" ? 120 : 100) * c.s / 6, dir, meta: meta - dir * i * 90 * c.s / 6, fase: "va", t: 0, f: R() * 2, dy: 0, v: { reno: 42, lobo: 66, zorro: 82 }[tipo] * c.s / 6, huye: 1 });
    }
    const caja = b => { const [w, h, P] = CASA_BICHO_T[b.tipo], e = P * b.c.s / 8; return [b.x, b.c.y - h * e + b.dy, w * e, h * e]; };
    function bicho(b, dt, t, fase) {
      const S = c => sombra(c, fase);
      if (b.fase === "hace") {
        b.t -= dt;
        if (b.tipo === "zorro") { const u = 1 - b.t / 1.1; b.dy = -Math.sin(Math.min(1, u) * Math.PI) * 70; b.x += b.dir * 40 * dt; if (b.t <= 0) puff(b.x + 8 * b.c.s, b.c.y, 14); }
        if (b.t <= 0) { b.fase = "vuelve"; b.dy = 0; if (!b.c.lejos) b.dir = -b.dir; }
      } else {
        b.x += b.dir * b.v * b.huye * dt; b.f += dt * b.v * b.huye / 9;
        if (b.huye > 1) b.dy = -Math.abs(Math.sin(b.f * 1.6)) * 18;
        if (b.fase === "va" && (b.dir > 0 ? b.x >= b.meta : b.x <= b.meta)) {
          if (b.c.lejos) b.fase = "fin";
          else { b.fase = "hace"; b.t = b.tipo === "reno" ? 5 + R() * 5 : b.tipo === "lobo" ? (N > .4 ? 2.8 : 1.5) : 1.1; if (b.tipo === "lobo" && N > .4) { b.aulla = true; casaSon.aullido(); } }
        }
      }
      const fuera = b.c.lejos ? (b.fase === "fin" || b.x < b.c.x0 - 30 || b.x > b.c.x1 + 30) : (b.x < b.c.x0 - 200 || b.x > b.c.x1 + 200) && b.fase === "vuelve";
      if (fuera) return false;
      const quieto = b.fase === "hace";
      if (b.fase === "vuelve") b.aulla = false;
      const pose = quieto ? (b.tipo === "reno" ? "come" : b.tipo === "lobo" ? (b.aulla ? "aulla" : "anda") : "salta") : "anda";
      const sp = casaBicho(b.tipo, pose, quieto ? 0 : (b.f | 0) % 4, fase, b.tipo === "reno" && estacion === "navidad" ? "#ff3b30" : "");
      const e = CASA_BICHO_T[b.tipo][2] * b.c.s / 8, w = sp.W * e, h = sp.H * e, X = b.x, Y = b.c.y - h + b.dy, flip = b.dir < 0;
      const a = b.c.lejos ? Math.max(0, Math.min(1, (b.x - b.c.x0 + 30) / 60, (b.c.x1 + 30 - b.x) / 60)) : 1;
      ctx.globalAlpha = a;
      ctx.fillStyle = `rgba(30,40,90,${.22 * Math.max(.3, 1 + b.dy / 80)})`; ctx.beginPath(); ctx.ellipse((X + w / 2) * k, (b.c.y - e) * k, w * .4 * k, 1.6 * e * k, 0, 0, 7); ctx.fill();
      ctx.save(); ctx.imageSmoothingEnabled = false; ctx.translate((X + w / 2) * k, (Y + h / 2) * k);
      if (b.tipo === "zorro" && quieto) ctx.rotate((flip ? 1 : -1) * Math.cos(Math.min(1, 1 - b.t / 1.1) * Math.PI) * .55);
      if (flip) ctx.scale(-1, 1);
      ctx.drawImage(sp.cv, -w / 2 * k, -h / 2 * k, w * k, h * k); ctx.restore(); ctx.globalAlpha = 1;
      const enX = ([u, v]) => [X + (flip ? sp.W - u : u) * e, Y + v * e];
      if (N > .3 && (b.tipo === "lobo" || (b.tipo === "reno" && estacion === "navidad"))) { ctx.globalCompositeOperation = "lighter"; const [gx, gy] = enX(b.tipo === "lobo" ? sp.info.ojo : sp.info.nariz); glow(gx, gy, b.tipo === "lobo" ? 5 * e : 7 * e, b.tipo === "lobo" ? "255,190,60" : "255,60,50", (b.tipo === "lobo" ? .5 : .65) * N * a); ctx.globalCompositeOperation = "source-over"; }
      return true;
    }
    const puff = (x, y, n = 18) => { for (let i = 0; i < n; i++) copos.push({ x: x + (R() - .5) * 30, y: y - R() * 10, vx: (R() - .5) * 160, vy: -60 - R() * 150, v: 0, m: .7 + R() * .5 }); };
    let N = 0;
    // Toques en el escenario: devuelve lo que dice Hontza (o true si solo pasa algo), o null si no hay nada ahí
    function toca(x, y) {
      for (let i = bichos.length; i--;) {
        const b = bichos[i], [bx, by, bw, bh] = caja(b);
        if (x < bx - 20 || x > bx + bw + 20 || y < by - 20 || y > by + bh + 20) continue;
        if (b.tipo === "reno") { b.fase = "vuelve"; b.huye = 3.2; if (!b.c.lejos) b.dir = b.c.fuera ? 1 : -1; puff(b.x + 40, b.c.y, 10); return estacion === "navidad" ? "¡Uy, se ha asustado! ¿Sería un reno de Papá Noel? 🦌" : "¡Shhh, que se asustan los renos! 🦌"; }
        if (b.tipo === "lobo") { b.fase = "hace"; b.t = 2.8; b.aulla = true; casaSon.aullido(); return "¡Auuuuu! 🐺 Menos mal que vivo en un árbol"; }
        b.fase = "hace"; b.t = 1.1; return "¡El zorro busca ratones bajo la nieve! 🦊";
      }
      if (trineo) {
        const haciaDelante = (x - trineo.x) * Math.sign(trineo.vx);
        if (haciaDelante > -94 && haciaDelante < 312 && y > trineo.y - 92 && y < trineo.y + 40) {
          if (!trineo.impulso) {
            trineo.impulso = performance.now(); trineo.vx *= 1.6; casaSon.cascabel();
          }
          return casaRopa() === "navidad" ? "¡Kaixo, Olentzero! 🎁" : "¡Jo, jo, jo! ¡Es Papá Noel! 🎅";
        }
      }
      if (tiene.chimenea && Math.abs(x - 1414) < 75 && y > 915 && y < 1035) { fuegoMas = 1.6; casaSon.chispa(); for (let i = 0; i < 30; i++) chispas.push({ x: 1395 + R() * 50, y: 1000, vx: (R() - .5) * 120, vy: -100 - R() * 140, v: 0, m: .6 + R() * .8 }); return ["¡Qué calorcito! 🔥", "Otro tronco al fuego 🪵", "Aquí se estudia de lujo"][R() * 3 | 0]; }
      if (tiene.comedero && x > 1615 && x < 1725 && y > 370 && y < 460) { posados = 3; nPosados = 9; casaSon.pio(); return "¡Pío pío! Les he puesto alpiste 🐦"; }
      if (tiene.farolas && FAROLAS.some(([fx, fy]) => Math.abs(x - fx) < 35 && y > fy - 100 && y < fy + 5)) { farolasOn = !farolasOn; casaSon.clic(); return true; }
      if (tiene.muneco && x > 320 && x < 470 && y > 925 && y < 1120) { munecoT = performance.now() / 1000; puff(395, 1000, 16); casaSon.plof(); return ["¡Brrr! Le has hecho cosquillas ⛄", "Cuidado, que se le cae la nariz 🥕", "Mañana le hago un hermano"][R() * 3 | 0]; }
      // dentro del árbol, las habitaciones (eso es la cámara)
      if (x > CASA_X0 + .11 * CASA_CW && x < CASA_X0 + .89 * CASA_CW && y > .17 * CASA_H && y < .985 * CASA_H) return null;
      if (y < 620 && (x < CASA_X0 + 40 || x > CASA_X0 + CASA_CW - 40) && N > .3) { destellos.push({ x, y, v: 0 }); casaSon.campana(); if (!fugaz) fugaz = { x, y, vx: x < CASA_W / 2 ? 900 : -900, vy: 380, v: 0 }; return true; }
      if (y < 620 && (x < CASA_X0 + 40 || x > CASA_X0 + CASA_CW - 40)) { for (let i = 0; i < 3; i++) aves.push({ x: x - i * 40, y: y + i * 20, vx: x < CASA_W / 2 ? -170 : 170, f: R() * 6 }); return true; }
      puff(x, y, 14); casaSon.plof(); return true;
    }
    function temporada(t, dt, fase) {
      const S = c => sombra(c, fase);
      if (estacion === "primavera") FLORES.forEach(([x, y, c]) => { px(x, y + 8, 4, S("#4f8f3a")); dib([".c.", "cyc", ".c."], x - 4, y - 4, 4, { c: S(c), y: S("#ffcf33") }); });
      if ((estacion === "primavera" || estacion === "verano") && N < .5 && tiempo !== "ventisca") {
        if (mariposas.length < 4 && R() < dt * .5) mariposas.push({ x: R() < .5 ? 60 + R() * 450 : 1660 + R() * 560, y: 900 + R() * 220, d: R() * 6, c: ["#ffd84a", "#8cc6ff", "#ff9cc4", "#ffffff"][R() * 4 | 0], v: 0 });
        for (let i = mariposas.length; i--;) { const m = mariposas[i]; m.v += dt; m.x += Math.sin(t * .7 + m.d) * 40 * dt; m.y += Math.cos(t * 1.1 + m.d) * 30 * dt; if (m.v > 14) { mariposas.splice(i, 1); continue; } dib(MARIPOSA[(t * 8 + m.d | 0) % 2], m.x, m.y, 4, { o: S(m.c), k: S("#2a2030") }); }
      }
      if (estacion === "verano" && N > .4) { ctx.globalCompositeOperation = "lighter"; luciernagas.forEach((l, i) => { const a = Math.max(0, Math.sin(t * 1.3 + l.d * 3)) ** 3; if (a < .05) return; const x = l.x + Math.sin(t * .5 + l.d) * 30, y = l.y + Math.cos(t * .4 + l.d) * 20; px(x, y, 4, `rgba(220,255,120,${a})`); glow(x, y, 26, "200,255,90", .5 * a); }); ctx.globalCompositeOperation = "source-over"; }
      if (estacion === "navidad") {
        ctx.globalCompositeOperation = "lighter"; glow(1152, 40, 70 + 8 * Math.sin(t * 2), "255,220,110", .35 + .25 * L0); ctx.globalCompositeOperation = "source-over";
        dib(ESTRELLA, 1152 - 22, 22, 5, { y: "#ffd84a" }); px(1152 - 2, 32, 4, "#fff6c8");
        nTrineo -= dt;
        if (!trineo && nTrineo < 0 && N > .3 && !red) { const izq = R() < .5; trineo = { x: izq ? -320 : CASA_W + 60, y: 170 + R() * 160, vx: izq ? 230 : -230 }; nTrineo = 35 + R() * 40; }
        if (trineo) {
          trineo.x += trineo.vx * dt; trineo.y += Math.sin(t * 1.5) * 10 * dt;
          ctx.save();
          ctx.translate(trineo.x * k, trineo.y * k);
          ctx.scale(Math.sign(trineo.vx) * k, k);
          ctx.imageSmoothingEnabled = false;
          for (let i = 0; i < 9; i++) {
            const fase = (t * 1.3 + i / 9) % 1;
            ctx.fillStyle = `rgba(255,224,136,${1 - fase})`;
            ctx.fillRect(-72 - fase * 134, 24 + Math.sin(i * 4 + t) * 6, 4, 4);
          }
          ctx.strokeStyle = "#c9954e"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(60, -8); ctx.quadraticCurveTo(144, 22, 264, -11); ctx.stroke();
          for (let i = 0; i < 2; i++) {
            const reno = casaBicho("reno", "anda", (Math.floor(t * 8) + i * 2) % 4, "dia", i ? "#ff3b30" : "");
            const x = 88 + i * 102, y = -62 + Math.sin(t * 5 + i * 2) * 4;
            ctx.drawImage(reno.cv, x, y, 111, 116);
            ctx.strokeStyle = "#d84736"; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.moveTo(x + 66, y + 52); ctx.lineTo(x + 81, y + 62); ctx.stroke();
            ctx.fillStyle = "#ffcf53"; ctx.fillRect(x + 75, y + 60, 5, 6);
          }
          if (papaNoel.complete && papaNoel.naturalWidth) {
            ctx.save(); ctx.translate(-90, -85); ctx.scale(174 / 240, 116 / 160);
            const ms = performance.now() - (trineo.impulso || 0);
            if (trineo.impulso && ms < 1700) {
              // El farol forma parte del sprite: separamos sus píxeles y lo colgamos de su anilla.
              ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 240, 160); ctx.rect(194, 85, 27, 35);
              ctx.clip("evenodd"); ctx.drawImage(papaNoel, 0, 0, 240, 160); ctx.restore();
              ctx.translate(207, 85); ctx.rotate(.85 * Math.sin(ms / 145) * Math.exp(-ms / 530));
              ctx.drawImage(papaNoel, 194, 85, 27, 35, -13, 0, 27, 35);
            } else ctx.drawImage(papaNoel, 0, 0, 240, 160);
            ctx.restore();
          }
          ctx.restore();
          if (trineo.x < -400 || trineo.x > CASA_W + 400) trineo = null;
        }
      }
    }
    let L0 = 0;
    const paso = now => {
      if (!cv.isConnected) { casaSon.calla(); return cancelAnimationFrame(raf); }
      const dt = Math.min(.05, (now - last) / 1000), t = now / 1000; last = now;
      if (Math.abs(cv.width - Math.round(mundo.offsetWidth * Math.min(1.5, devicePixelRatio || 1))) > 2) fit();
      // viento: brisa que sube y baja, con alguna racha
      nRafaga -= dt; if (nRafaga < 0) { rafaga = 1; nRafaga = 9 + R() * 14; }
      rafaga = Math.max(0, rafaga - dt * .35);
      casaViento = Math.sin(t * .23) * .35 + Math.sin(t * .71) * .15 + rafaga * 1.6 + (tiempo === "ventisca" ? 1.3 : 0);
      const fase = casaFase(), L = { noche: 1, atardecer: .85, amanecer: .7, dia: .35 }[fase];
      N = { noche: 1, atardecer: .45, amanecer: .3, dia: 0 }[fase]; L0 = L;
      const cl = { despejado: 1, nieve: .55, ventisca: .25, niebla: .4 }[tiempo] ?? 1; // cuánto cielo se ve
      const medida = [luz.offsetWidth, luz.offsetHeight, mundo.clientWidth].join("/");
      const previa = !!state.casaFase;
      if (fase !== faseVista || previa !== previaVista || medida !== luzMedida) {
        faseVista = fase; previaVista = previa; luzMedida = medida;
        casaLuz(luz, fase);
        const casa = mundo.closest(".casa-full");
        casa.dataset.fase = fase;
        casa.querySelector("[data-casa-fase]").textContent = CASA_FASES[fase] + (previa ? " · vista previa" : "");
      }
      if (now - tTiene > 1000) { tTiene = now; tiene = casaTiene(); tiempo = casaTiempo(); estacion = casaEstacion(); }
      casaSon.tick(casaViento, tiene.chimenea && casaFase() !== "dia");
      ctx.clearRect(0, 0, cv.width, cv.height);
      pobre(t, dt);
      ctx.globalCompositeOperation = "lighter";
      // sol: de día donde la luna; al atardecer y al amanecer, resplandor en el horizonte
      if (fase === "dia") { glow(1567, 78, 330, "255,245,210", .5 * cl); glow(1567, 78, 110, "255,255,235", .75 * cl); }
      // aurora tenue arriba
      for (let b = 0; b < 3 && N > .4 && tiempo === "despejado"; b++) {
        ctx.beginPath();
        for (let x = 0; x <= CASA_W; x += 48) { const y = 120 + b * 38 + Math.sin(x / 260 + t * .25 + b) * 34 + Math.sin(x / 90 - t * .4) * 8; x ? ctx.lineTo(x * k, y * k) : ctx.moveTo(0, y * k); }
        ctx.strokeStyle = `rgba(${b === 1 ? "120,255,200" : "90,220,255"},${(.05 + .03 * Math.sin(t * .5 + b)) * N})`; ctx.lineWidth = (26 - b * 6) * k; ctx.stroke();
      }
      // luna y estrellas
      if (N) glow(1567, 78, 130 + Math.sin(t * .8) * 8, "255,240,190", .22 * N);
      CASA_ESTRELLAS.forEach(([x, y], i) => {
        const a = N * cl * Math.max(0, Math.sin(t * (.7 + (i % 5) * .23) + i * 1.7)) ** 6;
        if (a < .05) return;
        const c = `rgba(255,255,240,${a})`;
        px(x, y - 8, 4, c); px(x, y + 8, 4, c); px(x - 8, y, 4, c); px(x + 8, y, 4, c); glow(x + 2, y + 2, 22, "255,255,230", a * .5);
      });
      // estrella fugaz por los lados del árbol
      nFugaz -= dt;
      if (!fugaz && nFugaz < 0 && N > .4) { const izq = R() < .5; fugaz = { x: izq ? 60 + R() * 300 : 1720 + R() * 300, y: 30 + R() * 120, vx: izq ? 900 : -900, vy: 380, v: 0 }; nFugaz = 14 + R() * 20; }
      if (fugaz) {
        fugaz.v += dt; fugaz.x += fugaz.vx * dt; fugaz.y += fugaz.vy * dt;
        for (let i = 0; i < 14; i++) px(fugaz.x - fugaz.vx * i * .012, fugaz.y - fugaz.vy * i * .012, 5, `rgba(255,250,220,${(1 - i / 14) * (1 - fugaz.v / .9)})`);
        if (fugaz.v > .9) fugaz = null;
      }
      // la cabaña del fondo (Ander 26/11: ahí vive alguien… ¿la futura novia de Hontza?): a ratos se enciende rosa y sale un corazón
      nCabana -= dt;
      if (!red && nCabana < 0 && N > .3) { cabana = 0; nCabana = 18 + R() * 22; }
      if (cabana != null) {
        cabana += dt; const a = Math.sin(Math.min(1, cabana / 5) * Math.PI);
        if (fase === "noche") {
          ctx.save(); ctx.globalAlpha = Math.min(1, cabana * 2, (5 - cabana) * 2);
          ctx.fillStyle = "#ffe3a1"; ctx.fillRect(2034 * k, 633 * k, 13 * k, 2 * k);
          glow(2040, 635, 20, "255,185,85", .55);
          ctx.restore();
        }
        glow(2068, 622, 130, "255,120,170", .5 * a);
        glow(2087, 623, 36, "255,170,210", .9 * a);
        // las ventanas se ponen rosas y alguien se asoma un momento… ¿quién vivirá ahí?
        ctx.save(); ctx.globalCompositeOperation = "source-over"; ctx.beginPath(); ctx.rect(2077 * k, 619 * k, 9 * k, 9 * k); ctx.rect(2089 * k, 619 * k, 9 * k, 9 * k); ctx.clip();
        ctx.fillStyle = `rgba(255,150,200,${.9 * a})`; ctx.fillRect(2076 * k, 618 * k, 24 * k, 12 * k);
        if (fase === "noche" && cabana > 2 && cabana < 4.4) {
          const sombraX = (2071 + (cabana - 2) * 13) * k;
          ctx.fillStyle = "#483341"; ctx.beginPath(); ctx.arc(sombraX, 625 * k, 4 * k, 0, 2 * Math.PI); ctx.fill();
          ctx.fillRect(sombraX - 4 * k, 627 * k, 8 * k, 7 * k);
        }
        const asoma = cabana < 1.4 ? 0 : cabana < 2 ? (cabana - 1.4) / .6 : cabana < 3.6 ? 1 : cabana < 4 ? 1 - (cabana - 3.6) / .4 : 0;
        ctx.restore();
        if (asoma > 0) { // asoma media cabeza por la esquina derecha: un ojo, el lazo… y se esconde
          ctx.save(); ctx.globalCompositeOperation = "source-over"; ctx.beginPath(); ctx.rect(2108 * k, 580 * k, 50 * k, 60 * k); ctx.clip();
          const fx = 2090 + asoma * 12, fy = 617 + Math.sin(cabana * 3) * .6;
          [[-1.5, 0], [1.5, 0], [0, -1.5]].forEach(([dx, dy]) => dib(CASA_MISTERIO, fx + dx, fy + dy, 2, { "#": "#ff8fc0", b: "#ff8fc0", o: "#ff8fc0" }));
          dib(CASA_MISTERIO, fx, fy, 2, { "#": "#1c0f2a", b: "#ff3f8e", o: "#ffe6a0" });
          ctx.restore();
        }
        if (cabana > 1.2 && cabana < 4.5) { ctx.save(); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = Math.min(1, 4.5 - cabana); dib(CASA_CORAZON_G, 2077, 588 - (cabana - 1.2) * 26, 3, { "#": "#ff5c9d", w: "#ffd1e4", _: "#7a1d45" }); ctx.restore(); }
        if (cabana > 5) cabana = null;
      }
      // luces: farolillos que titilan y ventanas que respiran
      CASA_LUCES.forEach(([x, y, r, f, tipo], i) => {
        if (!abierto(f)) return;
        if (f && (!tiene[`${f}-luz`] || (tipo === "ventana" && !tiene[`${f}-ventanas`]))) return; // a oscuras o tapiada
        const n = tipo === "farol" ? .75 + .15 * Math.sin(t * 9 + i) + .1 * Math.sin(t * 23 + i * 3) : .8 + .2 * Math.sin(t * .9 + i);
        glow(x, y, r * (tipo === "farol" ? 1 : 1.2), "255,190,90", (tipo === "farol" ? .42 : .22) * n * L);
      });
      // muebles con vida: luces del árbol de Navidad y el flexo del escritorio
      const M = id => CASA.find(o => o.id === id), pc = (x, y) => [CASA_X0 + x / 100 * CASA_CW, y / 100 * CASA_H];
      if (tiene.arbolnav) {
        const o = M("arbolnav"), cols = ["255,80,80", "255,220,90", "110,200,255", "140,255,140"];
        for (let i = 0; i < 9; i++) {
          const fy = .15 + (i % 3) * .3 + (i / 9) * .1, fx = (((i * 37) % 10) / 10 - .5) * fy;
          const [x, y] = pc(o.x + o.w * (.5 + fx * .8), o.y - 9.5 + fy * 7);
          glow(x, y, 14, cols[i % 4], .55 * (.5 + .5 * Math.sin(t * 2.2 + i * 2.1)));
        }
      }
      if (tiene.escritorio && casaAbierto("estudio")) { const o = M("escritorio"), [x, y] = pc(o.x + o.w * .22, o.y - 8.2); glow(x, y, 75, "255,215,120", .4 * (.9 + .1 * Math.sin(t * 3))); }
      // fuego de la chimenea: brillo y chispas
      fuegoMas = Math.max(0, fuegoMas - dt * .8);
      const fl = (.75 + .15 * Math.sin(t * 13) + .1 * Math.sin(t * 31)) * (1 + fuegoMas * .5);
      if (tiene.chimenea) { glow(1420, 990, 150 * fl, "255,140,40", .38 * fl); glow(1420, 1000, 60, "255,220,120", .35 * fl); }
      if (!red && tiene.chimenea && R() < dt * (9 + fuegoMas * 30)) chispas.push({ x: 1395 + R() * 50, y: 1000, vx: (R() - .5) * 30, vy: -60 - R() * 70, v: 0, m: .7 + R() * .7 });
      for (let i = chispas.length; i--;) { const c = chispas[i]; c.v += dt; c.x += (c.vx + Math.sin(t * 7 + i) * 18) * dt; c.y += c.vy * dt; if (c.v > c.m || c.y < 905) { chispas.splice(i, 1); continue; } px(c.x, c.y, 4, `rgba(255,${180 + R() * 60 | 0},70,${1 - c.v / c.m})`); }
      ctx.globalCompositeOperation = "source-over";
      // humo: chimenea de la casa y la cabaña lejana
      nHumo -= dt; nHumo2 -= dt;
      if (!red && nHumo < 0 && tiene.chimenea) { humo.push({ x: 1495 + (R() - .5) * 14, y: 128, s: 10, v: 0, m: 3.2 + R(), g: 1 }); nHumo = .22; }
      if (!red && nHumo2 < 0) { humo.push({ x: 2072, y: 560, s: 5, v: 0, m: 2.6, g: .55 }); nHumo2 = .45; }
      for (let i = humo.length; i--;) {
        const h = humo[i]; h.v += dt;
        if (h.v > h.m) { humo.splice(i, 1); continue; }
        h.y -= 42 * h.g * dt; h.x += (12 + casaViento * 55) * h.g * dt + Math.sin(t * 2 + i) * 6 * dt; h.s += 5 * h.g * dt;
        const a = .5 * Math.min(1, h.v * 3) * (1 - h.v / h.m), q = Math.round(h.s / 6) * 6 || 6;
        ctx.fillStyle = `rgba(225,228,240,${a})`; ctx.fillRect(Math.round((h.x - q / 2) * k), Math.round((h.y - q / 2) * k), Math.ceil(q * k), Math.ceil(q * k));
      }
      // vapor del té en la mesita
      if (tiene.mesita) {
        const o = M("mesita");
        if (!red && R() < dt * 3) { const [x, y] = pc(o.x + o.w * (R() < .5 ? .3 : .72), o.y - 4.6); humo.push({ x, y, s: 4, v: 0, m: 1.6, g: .35 }); }
      }
      // pájaros que cruzan el cielo
      nAves -= dt;
      if (!red && nAves < 0) { const n = 2 + (R() * 3 | 0), izq = R() < .5, y = 170 + R() * 170; for (let i = 0; i < n; i++) aves.push({ x: izq ? -40 - i * 70 : CASA_W + 40 + i * 70, y: y + (i % 2) * 34 + i * 6, vx: izq ? 150 : -150, f: R() * 6 }); nAves = 14 + R() * 18; }
      for (let i = aves.length; i--;) { const a = aves[i]; a.x += a.vx * dt; a.f += dt * 7; a.y += Math.sin(a.f * .4) * 8 * dt; if (a.x < -400 || a.x > CASA_W + 400) { aves.splice(i, 1); continue; } sprite(CASA_PAJARO[(a.f | 0) % 2], a.x, a.y, 5, "#1d1f3d", "#1d1f3d"); }
      // un conejo que cruza la nieve por un lado del árbol
      nConejo -= dt;
      if (!red && !conejo && nConejo < 0) { const izq = R() < .5; conejo = { izq, x: izq ? -60 : CASA_W + 60, fin: izq ? 520 : 1780, s: 0, para: 0, vuelta: false }; nConejo = 25 + R() * 25; }
      if (conejo) {
        const c = conejo, dir = (c.izq ? 1 : -1) * (c.vuelta ? -1 : 1);
        if (c.para > 0) c.para -= dt; else { c.s += dt * 2.6; c.x += dir * 95 * dt; }
        const salto = c.para > 0 ? 0 : Math.abs(Math.sin(c.s * Math.PI)) * 26;
        if (!c.vuelta && (c.izq ? c.x > c.fin : c.x < c.fin)) { c.vuelta = true; c.para = 2.5; }
        sprite(CASA_CONEJO[salto > 4 ? 1 : 0], c.x, 1440 - salto, 6, "#f4f6ff", "#f2a7b8", dir < 0);
        if (c.vuelta && (c.x < -80 || c.x > CASA_W + 80)) conejo = null;
      }
      fuera(t, fase, L);
      temporada(t, dt, fase);
      // animales: renos de día, lobos al anochecer y de noche, el zorro a cualquier hora
      nReno -= dt; nLobo -= dt; nZorro -= dt;
      if (!red && nReno < 0) { if (N < .6) suelta("reno"); nReno = 22 + R() * 25; }
      if (!red && nLobo < 0) { if (N > .4) suelta("lobo"); nLobo = 28 + R() * 30; }
      if (!red && nZorro < 0) { suelta("zorro"); nZorro = 30 + R() * 30; }
      for (let i = bichos.length; i--;) if (!bicho(bichos[i], dt, t, fase)) bichos.splice(i, 1);
      // nieve que salta al tocar y destellos en el cielo
      for (let i = copos.length; i--;) { const c = copos[i]; c.v += dt; c.vy += 420 * dt; c.x += c.vx * dt; c.y += c.vy * dt; if (c.v > c.m) { copos.splice(i, 1); continue; } px(c.x, c.y, 5, `rgba(255,255,255,${1 - c.v / c.m})`); }
      ctx.globalCompositeOperation = "lighter";
      for (let i = destellos.length; i--;) { const d = destellos[i]; d.v += dt; if (d.v > 1.2) { destellos.splice(i, 1); continue; } const a = Math.sin(d.v / 1.2 * Math.PI), r = 8 + d.v * 20; [[0, -r], [0, r], [-r, 0], [r, 0]].forEach(([u, w]) => px(d.x + u, d.y + w, 5, `rgba(255,250,220,${a})`)); glow(d.x, d.y, 50, "255,250,210", .6 * a); }
      ctx.globalCompositeOperation = "source-over";
      // un «uhu» de vez en cuando por la noche
      nUhu -= dt; if (nUhu < 0) { if (N > .6) casaSon.uhu(); nUhu = 25 + R() * 30; }
      if (casaChispas) { // destellos al arreglar algo
        const e = (now - casaChispas.t0) / 1000;
        if (e > 1.6) casaChispas = null;
        else { const [X, Y, W, H] = casaChispas.f === "fuera" ? [200, 200, 1900, 1300] : rectP(casaChispas.f); ctx.globalCompositeOperation = "lighter"; for (let i = 0; i < 40; i++) { const u = (i * 0.618) % 1, v = (i * 0.377 + e * .25) % 1, a = Math.max(0, Math.sin((e * 2.2 + i * .37) * Math.PI)) * (1 - e / 1.6); px(X + u * W, Y + H - v * H, 6, `rgba(255,240,170,${a})`); px(X + u * W - 6, Y + H - v * H, 3, `rgba(255,255,255,${a})`); } ctx.globalCompositeOperation = "source-over"; }
      }
      if (red) setTimeout(() => { if (cv.isConnected) raf = requestAnimationFrame(paso); }, 1000);
      else raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
    return { toca };
  }
  // Cámara: vista de todo el árbol o de un piso
  const CASA_PISO_Y = [["dormitorio", 14.5, 34.5], ["estudio", 35.5, 52], ["salon", 53, 72], ["bodega", 74, 98]];
  function casaCamara(mundo, f) {
    const vw = mundo.parentElement.clientWidth, vh = mundo.parentElement.clientHeight, MW = mundo.offsetWidth, MH = mundo.offsetHeight;
    let s = 1, tx = (vw - MW) / 2, ty = (vh - MH) / 2;
    const P = f && CASA_PISOS.find(p => p.id === f);
    if (P) {
      const [x, y, w, h] = P.r, rx = (CASA_X0 + x / 100 * CASA_CW) / CASA_W * MW, rw = w / 100 * CASA_CW / CASA_W * MW, rh = h / 100 * MH * 1.2, ry = y / 100 * MH - h / 100 * MH * .1;
      const arriba = 64, abajo = 84;
      s = Math.max(1, Math.min(vw * .96 / rw, (vh - arriba - abajo) / rh, 3.2));
      tx = vw / 2 - (rx + rw / 2) * s; ty = arriba + (vh - arriba - abajo) / 2 - (ry + rh / 2) * s;
    }
    if (P) {
      tx = MW * s < vw ? (vw - MW * s) / 2 : Math.min(0, Math.max(vw - MW * s, tx));
      ty = Math.min(0, Math.max(vh - MH * s, ty));
    }
    mundo.style.transform = `translate(${tx}px, ${ty}px) scale(${s})`;
    mundo.closest(".casa-full")?.classList.toggle("cerca", !!P);
  }
  // Coordenadas del arte panorámico. Cada máscara evita los huecos, los pilares y el mobiliario fijo.
  const CASA_PANOS = {
    salon: { zona: [265, 242, 98, 43], contorno: "M265 253L273 241H353L363 253V285H265Z", huecos: '<rect x="301" y="246" width="26" height="29" rx="7"/><rect x="273" y="239" width="13" height="20"/>', corte: 277, acento: 330, receta: ["crema","salvia"] },
    estudio: { zona: [231, 167, 145, 40], contorno: "M231 180L244 168H249V206H231ZM256 166H374V206H256Z", huecos: '<rect x="268" y="178" width="17" height="21" rx="5"/><rect x="348" y="178" width="18" height="21" rx="5"/><rect x="257" y="167" width="10" height="19"/><rect x="365" y="167" width="10" height="19"/>', corte: 199, acento: 322, receta: ["petróleo","roble"] },
    dormitorio: { zona: [265, 73, 115, 54], contorno: "M266 111L311 72H327L377 110V126H266Z", huecos: '<circle cx="320" cy="93" r="18"/><rect x="356" y="82" width="13" height="21"/>', corte: 118, acento: 342, receta: ["lavanda","marfil"] },
    bodega: { zona: [253, 345, 130, 43], contorno: "M254 374Q255 351 270 345H365Q377 349 382 362V389H254Z", huecos: '<rect x="361" y="346" width="13" height="23"/>', corte: 380, acento: 330, receta: ["cal","pizarra"] },
  };
  const CASA_COLORES = { ...CASA_PAREDES, salvia:"#91a888", petróleo:"#28626a", roble:"#d8aa72", marfil:"#f2e6c9", cal:"#dacfc0", pizarra:"#708393", terracota:"#b96c51" };
  function casaAcabado(f) {
    return { pared: casaC(`pared-${f}`) || "natural", zocalo:"natural", acento:"natural", estrellas:false, ...casaC(`acabado-${f}`) };
  }
  function casaPanos(borrador) {
    return Object.entries(CASA_PANOS).filter(([f]) => casaAbierto(f)).map(([f,p]) => {
      const a = borrador?.planta === f ? borrador : casaAcabado(f);
      const [x,y,w,h] = p.zona;
      const tinta = (parte, desde, arriba, ancho, alto) => CASA_COLORES[a[parte]] ? `<rect x="${desde}" y="${arriba}" width="${ancho}" height="${alto}" fill="${CASA_COLORES[a[parte]]}" opacity=".69"/>` : "";
      const color = tinta("pared",x,y-2,w,h+5) + tinta("acento",p.acento,y-2,x+w-p.acento,h+5) + tinta("zocalo",x,p.corte,w,y+h+3-p.corte);
      const estrellas = f === "dormitorio" && a.estrellas ? [[280,111],[291,100],[348,109],[351,115],[371,115]].map(([sx,sy]) => `<path class="pintura-estrella" transform="translate(${sx} ${sy})" d="M0 -2L.6 -.5 2 0 .6 .5 0 2 -.6 .5 -2 0 -.6 -.5Z"/>`).join("") : "";
      return `<defs><mask id="pano-${f}" maskUnits="userSpaceOnUse" x="0" y="0" width="640" height="427"><path fill="white" d="${p.contorno}"/><g fill="black">${p.huecos}</g></mask></defs><g mask="url(#pano-${f})">${color}${color && f === "bodega" ? '<rect x="253" y="345" width="131" height="45" fill="url(#juntas-cal)"/>' : ""}${a.zocalo !== "natural" ? `<path d="M${x} ${p.corte}h${w}" stroke="#785d43" stroke-width="1"/>` : ""}${color && f === "salon" && casaTiene().chimenea ? '<ellipse cx="361" cy="273" rx="37" ry="33" fill="url(#luz-pintura)"/>' : ""}${color && f === "estudio" && casaTiene().escritorio && casaTiene()["estudio-luz"] ? '<ellipse cx="285" cy="185" rx="23" ry="18" fill="url(#luz-pintura)"/>' : ""}${estrellas}</g>`;
    }).join("");
  }
  const CASA_DEFS_PINTURA = '<defs><radialGradient id="luz-pintura"><stop stop-color="#ffd783" stop-opacity=".85"/><stop offset="1" stop-color="#ffc267" stop-opacity="0"/></radialGradient><pattern id="juntas-cal" width="14" height="8" patternUnits="userSpaceOnUse"><path d="M0 0h14M0 4h14M3 0v4m7 0v4" fill="none" stroke="#4f4742" stroke-width=".65" opacity=".46"/></pattern></defs>';
  addEventListener("resize", () => {
    const mundo = app.querySelector(".casa-mundo");
    if (mundo) casaCamara(mundo, state.casaCam);
  });
  function renderCasa() {
    const tiene = casaTiene(), monedas = casaMonedas(); let nuevo = state.casaNuevo;
    const sig = casaSiguientePiso();
    const pisos = CASA_PISOS.filter(f => !casaAbierto(f.id) || f.id === nuevo).map(f => {
      const [x, y, w, h] = f.r, es = f === sig;
      const posicion = `left:${x}%;top:${y}%;width:${w}%;height:${h}%`;
      if (f.id === nuevo) return `<div class="casa-lock abriendo" style="${posicion}" aria-hidden="true"></div>`;
      const nombre = esc(f.n);
      const placa = es
        ? `<button type="button" class="casa-abre ${monedas >= f.p ? "puede" : ""}" data-compra="${f.id}" aria-label="Abrir ${nombre} por ${f.p} monedas"><i aria-hidden="true">🏮</i> Abrir ${nombre} · ${MONEDA} ${f.p}</button>`
        : `<span class="casa-placa" aria-label="${nombre} cerrado">${nombre}</span>`;
      return `<div class="casa-lock ${es ? "sig" : ""}" style="${posicion}">${placa}</div>`;
    }).join("");
    const puestos = CASA.filter(o => tiene[o.id] && casaAbierto(o.f));
    if (!casaAbierto(casaPos.f)) casaPos = { f: "salon", x: 61 };
    // Tienda en cuatro pestañas: arreglos (la casa empieza pobretona), muebles, fuera y decorar
    const item = (o, icono, abierto = true) => {
      const ya = tiene[o.id], puede = abierto && !ya && monedas >= o.p;
      return `<button class="casa-item ${ya ? "ya" : puede ? "puede" : "no"}" type="button" ${ya || !abierto ? "disabled" : `data-compra="${o.id}"`}>
        <span class="ci-img">${icono}</span>
        <b>${esc(o.n)}</b>
        <span class="ci-p">${ya ? (CASA.includes(o) ? "✓ En casa" : CASA_PISOS.includes(o) ? "✓ Abierto" : "✓ Hecho") : `${MONEDA} ${o.p}`}</span>
      </button>`;
    };
    const cerrado = f => f === sig ? `<small>🔒 ábrelo primero (${MONEDA} ${f.p})</small>` : `<small>🔒 Abre primero: ${esc(sig.n)}</small>`;
    const tab = state.casaTab || "arreglos";
    const pArreglos = CASA_PISOS.map(f => {
      const abierto = casaAbierto(f.id), its = CASA_ARREGLOS.filter(o => o.f === f.id), hechos = its.filter(o => tiene[o.id]).length;
      return `<div class="casa-grupo ${abierto ? "" : "cerrado"}"><h3>${esc(f.n)} ${abierto ? `<small>${hechos}/${its.length} arreglado</small>` : cerrado(f)}</h3>${abierto ? "" : `<div class="casa-tienda">${item(f, "🔑", f === sig)}</div>`}<div class="casa-tienda">${its.map(o => item(o, `<i class="ci-emo">${o.i}</i>`, abierto)).join("")}</div></div>`;
    }).join("");
    const pMuebles = CASA_PISOS.map(f => {
      const abierto = casaAbierto(f.id);
      return `<div class="casa-grupo ${abierto ? "" : "cerrado"}"><h3>${esc(f.n)}${abierto ? "" : ` ${cerrado(f)}`}</h3><div class="casa-tienda">${CASA.filter(o => o.f === f.id).map(o => item(o, `<img src="${CASA_IMG(o.id)}" alt="" draggable="false" loading="lazy">`, abierto)).join("")}</div></div>`;
    }).join("");
    const pFuera = `<div class="casa-grupo"><h3>Alrededor del árbol</h3><div class="casa-tienda">${CASA_FUERA.map(o => item(o, `<i class="ci-emo">${o.i}</i>`)).join("")}</div></div>`;
    const muestras = (key, opciones, color, nombre) => `<div class="casa-deco"><b>${esc(nombre)}</b><div class="casa-sws">${Object.keys(opciones).map(v => `<button type="button" class="casa-sw ${(casaC(key) || Object.keys(opciones)[0]) === v ? "on" : ""}" data-deco="${key}" data-v="${v}" style="--c:${color(v)}" title="${esc(v)}" aria-label="${esc(v)}"></button>`).join("")}</div></div>`;
    const deco = [
      ...CASA_PISOS.filter(f => tiene[`${f.id}-pintura`] && casaAbierto(f.id)).map(f => `<button type="button" class="casa-chip" data-pintar="${f.id}">🎨 Pintar · ${esc(f.n)}</button>`),
      ...Object.keys(CASA_TINTE).filter(id => tiene[id]).map(id => muestras(id, CASA_TONOS, v => CASA_TONOS[v] == null ? "conic-gradient(#e44,#fd4,#4d4,#4af,#a4f,#e44)" : `hsl(${CASA_TONOS[v]} 62% 50%)`, CASA.find(o => o.id === id).n)),
      tiene.muneco ? muestras("bufanda", CASA_BUFANDAS, v => CASA_BUFANDAS[v], "Bufanda del muñeco") : "",
      tiene.guirnalda ? muestras("guirnalda", CASA_LUCECITAS, v => `linear-gradient(90deg,${CASA_LUCECITAS[v].map(c => `rgb(${c})`).join(",")})`, "Luces de la guirnalda") : "",
    ].join("");
    const CHIP_C = { auto: "#8a63d2", despejado: "#f2a516", nieve: "#3d9be0", ventisca: "#5c74a8", niebla: "#8c95a8", otono: "#e0702a", navidad: "#d33c3c", invierno: "#2f86d6", primavera: "#f0609a", verano: "#eab308", normal: "#e0752e", papanoel: "#c8282f" };
    const chips = (key, opciones, nombre) => `<div class="casa-deco"><b>${esc(nombre)}</b><div class="casa-chips">${Object.entries(opciones).map(([v, n]) => `<button type="button" class="casa-chip ${(casaC(key) || "auto") === v ? "on" : ""}" data-deco="${key}" data-v="${v}" style="--c:${key === "ropa" && v === "navidad" ? "#3d5a3a" : CHIP_C[v] || "#8a63d2"}">${esc(n)}</button>`).join("")}</div></div>`;
    const ambiente = `<div class="casa-grupo"><h3>🌦️ Ambiente <em class="casa-gratis">gratis</em></h3>
      ${chips("tiempo", CASA_TIEMPOS, `Tiempo · ahora: ${CASA_TIEMPOS[casaTiempo()].replace(/^\S+ /, "")}`)}
      ${chips("estacion", CASA_ESTACIONES, "Estación")}</div>`;
    const hontza = `<div class="casa-grupo"><h3>🦉 Hontza</h3>${tiene.armario ? chips("ropa", CASA_ROPA, "Ropa de Hontza") : `<div class="casa-tienda">${CASA_HONTZA.map(o => item(o, `<i class="ci-emo">${o.i}</i>`)).join("")}</div>`}</div>`;
    const extras = [
      tiene.cartel ? `<div class="casa-deco"><b>Nombre del cartel</b><form class="casa-nombre" data-cartel><input type="text" maxlength="12" value="${esc(casaC("cartel") || "HONTZA")}" aria-label="Nombre del cartel" autocomplete="off"><button type="submit" class="btn">Poner</button></form></div>` : "",
      tiene.farolas ? muestras("farolas", CASA_FAROLAS, v => `rgb(${CASA_FAROLAS[v]})`, "Luz de las farolas") : "",
    ].join("");
    const pDecorar = ambiente + hontza + (deco || extras ? `<div class="casa-grupo"><h3>🎨 Colores y detalles</h3>${deco}${extras}</div>` : `<p class="casa-vacio">Más colores: compra <b>«Pintar las paredes»</b> en algún piso, o el sillón, la alfombra, la cama, el muñeco, la guirnalda, el cartel o las farolas.</p>`);
    const TABS = { arreglos: "🔨 Arreglos", muebles: "🛋️ Muebles", fuera: "🌲 Fuera", decorar: "🎨 Decorar" };
    const grupos = `<div class="casa-tabs" role="tablist">${Object.entries(TABS).map(([id, n]) => `<button type="button" role="tab" aria-selected="${tab === id}" class="${tab === id ? "on" : ""}" data-casa-tab="${id}">${n}</button>`).join("")}</div>
      ${{ arreglos: pArreglos, muebles: pMuebles, fuera: pFuera, decorar: pDecorar }[tab]}`;
    app.innerHTML = `
      <section class="casa-full" aria-label="La casa de Hontza">
        <div class="casa-mundo">
        <img class="casa-ancho" src="/metodo/casa/arbol-ancho.webp" alt="" aria-hidden="true" draggable="false">
        <svg class="casa-panos" viewBox="0 0 640 427" preserveAspectRatio="none" aria-hidden="true">${CASA_DEFS_PINTURA}<g data-panos>${casaPanos()}</g></svg>
        <div class="casa-room">
          ${puestos.map(o => `<img class="casa-o ${nuevo === o.id ? "drop" : ""}" src="${casaSrc(o.id)}" data-tinte="${o.id}" alt="${esc(o.n)}" draggable="false" style="left:${o.x}%;bottom:${100 - o.y}%;width:${o.w}%;z-index:${o.z || 3}">`).join("")}
          ${tiene.mesita ? '<button type="button" class="casa-taza" aria-label="Tomar el té con Hontza"><i></i><i></i></button>' : ""}
          <button class="casa-owl ${tiene.chimenea ? "" : "con-frio"}" data-traje="${casaRopa() || "normal"}" type="button" aria-label="Hontza" style="width:${CASA_OWL.w}%"><span class="casa-owl-in">${CASA_BUHO("frente", true)}</span></button>
          ${pisos}
        </div>
        <canvas class="casa-luz" aria-hidden="true"></canvas>
        <canvas class="casa-fx" aria-hidden="true"></canvas>
        <button class="casa-cabana" type="button" aria-label="La cabaña del fondo"></button>
        </div>
        <form class="casa-pintor" aria-label="Probar pintura" hidden></form>
        <canvas class="casa-nieve" aria-hidden="true"></canvas>
        <div class="casa-bocadillo" role="status"></div>
        <p class="casa-pista">Toca un piso para acercarte</p>
        <nav class="casa-cam" aria-label="Cámara">
          <button type="button" data-cam="1" aria-label="Piso de arriba">▲</button>
          <button type="button" data-cam-todo>⤢ Todo el árbol</button>
          <button type="button" data-cam="-1" aria-label="Piso de abajo">▼</button>
        </nav>
        <header class="casa-top">
          <button class="casa-x" type="button" data-casa-back aria-label="Salir de la casa">←</button>
          <h2>La casa de Hontza</h2>
          <button class="casa-fase casa-pantalla" type="button" data-casa-pantalla aria-label="Pantalla completa" title="Pantalla completa" ${app.requestFullscreen && document.fullscreenEnabled ? "" : "hidden"}>⛶</button>
          <button class="casa-son" type="button" data-casa-son aria-label="Sonido" title="Sonido">${casaSon.on ? "🔊" : "🔇"}</button>
          <button class="casa-fase" type="button" data-casa-fase title="Cambia con la hora de verdad. Tócalo para ver las otras">${CASA_FASES[casaFase()]}</button>
          <span class="casa-m" title="Tus monedas">${MONEDA}<b>${monedas}</b></span>
        </header>
        <button class="casa-shop" type="button" data-casa-tienda>🛒 Tienda</button>
        <div class="casa-sheet ${state.casaTienda ? "open" : ""}" data-tab="${tab}" role="dialog" aria-label="Tienda de la casa">
          <div class="casa-sheet-h"><b>🛒 Tienda</b><span class="casa-m">${MONEDA}<b>${monedas}</b></span><button type="button" class="casa-x" data-casa-cierra aria-label="Cerrar">×</button></div>
          <p class="casa-gana"><b>Monedas:</b> ${CASA_DIA} ${MONEDA} por <b>entrar cada día</b>; 1 por <b>pregunta respondida</b> (hasta ${CASA_PREG_MAX} al día); en <b>MODO ANDER</b>, tu nota × 20 (un 7 = 140 ${MONEDA}); en el <b>simulacro normal</b> y los <b>exámenes</b>, tu nota × 5, con el mejor de cada día.</p>
          ${grupos}
          <p class="casa-prox">Próximamente… quizá alguien con quien compartir el árbol 🥚</p>
        </div>
      </section>`;
    document.body.classList.add("casa-on");
    const room = app.querySelector(".casa-room"), mundo = app.querySelector(".casa-mundo"), owl = app.querySelector(".casa-owl");
    const panorama = mundo.querySelector(".casa-ancho");
    const respaldo = () => {
      if (panorama.dataset.respaldo) {
        panorama.hidden = true;
        mundo.classList.add("casa-fondo-interior");
        return;
      }
      panorama.dataset.respaldo = "1";
      panorama.src = "/metodo/casa/panorama-respaldo.jpg";
      mundo.style.setProperty("--panorama", 'url("/metodo/casa/panorama-respaldo.jpg")');
    };
    panorama.addEventListener("error", respaldo);
    if (panorama.complete && !panorama.naturalWidth) respaldo();
    mundo.classList.add("quieto"); casaCamara(mundo, state.casaCam); void mundo.offsetWidth; mundo.classList.remove("quieto");
    const vida = casaVida(app.querySelector(".casa-fx"), mundo);
    casaNieve(app.querySelector(".casa-nieve"), room);
    // Cámara: tocar un piso acerca la vista y Hontza va hacia allí
    const ORDEN = ["bodega", "salon", "estudio", "dormitorio"];
    const flechas = app.querySelectorAll("[data-cam]");
    const actualizaFlechas = f => flechas.forEach(b => {
      b.disabled = !ORDEN[ORDEN.indexOf(f || "salon") + Number(b.dataset.cam)];
    });
    actualizaFlechas(state.casaCam);
    const mira = f => {
      actualizaFlechas(f);
      state.casaCam = f; casaCamara(mundo, f);
      if (f && casaAbierto(f) && casaPos.f !== f) { const [a, b] = CASA_ANDA[f].x; casaHontza(room, owl, { f, x: (a + b) / 2 }); }
    };
    const taza = room.querySelector(".casa-taza");
    if (taza) taza.onclick = () => {
      actualizaFlechas("salon"); state.casaCam = "salon"; casaCamara(mundo, "salon");
      casaHontza(room, owl, { f: "salon", x: 46, te: true });
    };
    room.addEventListener("click", e => {
      if (e.target.closest("button")) return;
      const q = room.getBoundingClientRect(), y = (e.clientY - q.top) / q.height * 100;
      const p = CASA_PISO_Y.find(([, a, b]) => y >= a && y <= b);
      if (p && p[0] !== state.casaCam) mira(p[0]);
    });
    app.querySelectorAll("[data-cam]").forEach(b => b.onclick = () => { const i = ORDEN.indexOf(state.casaCam || "salon") + +b.dataset.cam; if (ORDEN[i]) mira(ORDEN[i]); });
    app.querySelector("[data-cam-todo]").onclick = () => mira(null);
    const pantalla = app.querySelector("[data-casa-pantalla]");
    const actualizaPantalla = () => pantalla.setAttribute("aria-pressed", String(document.fullscreenElement === app));
    actualizaPantalla();
    app.onfullscreenchange = actualizaPantalla;
    pantalla.onclick = () => (document.fullscreenElement === app ? document.exitFullscreen() : app.requestFullscreen()).catch(() => toast("El navegador no permite cambiar la pantalla completa aquí."));
    app.querySelector("[data-casa-fase]").onclick = e => { // vista previa de las cuatro horas; la quinta vez vuelve a la de verdad
      const L = ["noche", "amanecer", "dia", "atardecer"], sig = L[(L.indexOf(casaFase()) + 1) % 4];
      state.casaFase = sig === casaFaseReal() ? null : sig;
      e.currentTarget.textContent = CASA_FASES[casaFase()] + (state.casaFase ? " · vista previa" : "");
    };
    // Toques en el escenario (animales, chimenea, muñeco, farolas, comedero, buzón, cielo…); dentro de las habitaciones sigue siendo la cámara
    mundo.addEventListener("click", e => {
      if (e.target.closest("button")) return;
      casaSon.despierta();
      const r = mundo.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * CASA_W, y = (e.clientY - r.top) / r.height * CASA_H;
      const dentro = x > CASA_X0 + .11 * CASA_CW && x < CASA_X0 + .89 * CASA_CW && y > .17 * CASA_H && y < .985 * CASA_H;
      if (casaTiene().buzon && x > 1815 && x < 1910 && y > 1420 && y < 1530) { e.stopPropagation(); casaSon.clic(); state.casaTab = "arreglos"; state.casaTienda = true; renderCasa(); return; }
      const dice = vida.toca(x, y);
      if (dice == null) return;
      if (!dentro) e.stopPropagation();
      if (typeof dice === "string") casaDice(owl, dice);
    }, true);
    app.querySelector("[data-casa-son]").onclick = e => { casaSon.pon(!casaSon.on); e.currentTarget.textContent = casaSon.on ? "🔊" : "🔇"; };
    app.querySelector("[data-cartel]")?.addEventListener("submit", e => { e.preventDefault(); const v = e.currentTarget.querySelector("input").value.trim().toUpperCase().slice(0, 12); casaPon("cartel", v || "HONTZA"); casaSon.campana(); state.casaTienda = false; renderCasa(); });
    app.querySelector(".casa-cabana").onclick = () => {
      casaDice(owl, ["Ahí vive alguien… algún día iré a saludar 🙈", "¿Has visto esa luz rosa? 👀", "Dicen que en la cabaña también estudian…"][Math.floor(Math.random() * 3)]);
    };
    const recien = nuevo && CASA.find(o => o.id === nuevo), arreglo = nuevo && CASA_ARREGLOS.find(o => o.id === nuevo);
    if (arreglo && !CASA_ANDA[nuevo]) state.casaNuevo = nuevo = arreglo.f; // Hontza va a ver el arreglo
    casaHontza(room, app.querySelector(".casa-owl"), recien ? { f: recien.f, x: Math.min(CASA_ANDA[recien.f].x[1], Math.max(CASA_ANDA[recien.f].x[0], recien.x + recien.w / 2 - CASA_OWL.w / 2 + (recien.x > 50 ? -8 : 8))) } : nuevo && CASA_ANDA[nuevo] ? { f: nuevo, x: (CASA_ANDA[nuevo].x[0] + CASA_ANDA[nuevo].x[1]) / 2 } : null);
    state.casaNuevo = null;
    const sheet = app.querySelector(".casa-sheet");
    const editor = app.querySelector(".casa-pintor"), panos = mundo.querySelector("[data-panos]");
    const botonTienda = app.querySelector("[data-casa-tienda]");
    function muestraTienda(abierta) {
      state.casaTienda = abierta;
      sheet.inert = !abierta;
      sheet.classList.toggle("open", abierta);
      botonTienda.setAttribute("aria-expanded", String(abierta));
    }
    muestraTienda(!!state.casaTienda);
    if (state.casaTienda) sheet.querySelector("[data-casa-tab='" + tab + "']")?.focus({preventScroll:true});
    const opciones = valor => Object.keys(CASA_COLORES).map(k => `<option value="${k}" ${k === valor ? "selected" : ""}>${k[0].toUpperCase() + k.slice(1)}</option>`).join("");
    app.querySelectorAll("[data-pintar]").forEach(abrir => abrir.onclick = () => {
      const planta = abrir.dataset.pintar, previo = state.casaFase, camAnterior = state.casaCam;
      const original = casaAcabado(planta);
      const borrador = { ...original, planta };
      let mancha = CASA_COLORES[borrador.pared];
      const nombre = CASA_PISOS.find(p => p.id === planta).n;
      editor.innerHTML = `<strong>Pintar · ${nombre}</strong><div class="pintor-colores">${[["pared","Pared"],["zocalo","Zócalo"],["acento","Paño de acento"]].map(([key,label]) => `<label>${label}<select name="${key}">${opciones(borrador[key])}</select></label>`).join("")}</div>
        <div class="pintor-luz"><button type="button" data-receta>Paleta de la planta</button><button type="button" data-luz="dia">☀ Día</button><button type="button" data-luz="noche">☾ Noche</button></div>
        ${planta === "dormitorio" ? `<label><input type="checkbox" name="estrellas" ${borrador.estrellas ? "checked" : ""}> Estrellas pintadas</label>` : ""}
        <div class="pintor-fin"><button type="button" data-cancelar>Cancelar</button><button type="submit">Pintar</button></div>`;
      const casa = mundo.closest(".casa-full");
      casa.classList.add("pintando"); muestraTienda(false); mundo.inert = true;
      editor.hidden = false; mira(planta); editor.querySelector("select").focus({preventScroll:true});
      function muestra(parte) {
        panos.innerHTML = casaPanos(borrador);
        if (parte && CASA_COLORES[borrador[parte]]) {
          const p = CASA_PANOS[planta], [x,y,w,h] = p.zona;
          const desde = parte === "acento" ? p.acento : x;
          const alto = parte === "zocalo" ? p.corte + 2 : y + h * .65;
          const trazo = document.createElementNS("http://www.w3.org/2000/svg","path");
          trazo.setAttribute("d", `M${desde} ${alto}q${w / 4} -1 ${x+w-desde} 0`);
          trazo.setAttribute("class","casa-pincelada");
          trazo.setAttribute("stroke", CASA_COLORES[borrador[parte]]);
          panos.querySelector(`g[mask="url(#pano-${planta})"]`).append(trazo);
        }
        editor.querySelectorAll("[data-luz]").forEach(b => b.setAttribute("aria-pressed", String(casaFase() === b.dataset.luz)));
        for (const sel of editor.querySelectorAll("select")) sel.style.borderBottomColor = CASA_COLORES[sel.value] || "#996a43";
      }
      editor.onchange = e => {
        const campo = e.target;
        borrador[campo.name] = campo.type === "checkbox" ? campo.checked : campo.value;
        if (campo.type !== "checkbox") mancha = CASA_COLORES[campo.value];
        muestra(campo.type === "checkbox" ? null : campo.name);
      };
      editor.querySelector("[data-receta]").onclick = () => {
        [borrador.pared,borrador.zocalo] = CASA_PANOS[planta].receta;
        for (const key of ["pared","zocalo"]) editor.elements[key].value = borrador[key];
        mancha = CASA_COLORES[borrador.pared]; muestra();
      };
      editor.querySelectorAll("[data-luz]").forEach(b => b.onclick = () => { state.casaFase = b.dataset.luz; muestra(); });
      function cerrar(aplicar) {
        state.casaFase = previo; casa.classList.remove("pintando"); editor.hidden = true; mundo.inert = false;
        if (aplicar) {
          const { pared,zocalo,acento,estrellas } = borrador;
          if (Object.keys(original).some(k => original[k] !== borrador[k])) {
            casaPon(`acabado-${planta}`, { pared,zocalo,acento,estrellas });
            owl.querySelector(".casa-mancha")?.remove();
            const gota = document.createElement("i"); gota.className = "casa-mancha";
            gota.style.backgroundColor = mancha || CASA_COLORES[zocalo] || "#ad783e";
            gota.setAttribute("aria-hidden","true"); owl.append(gota); setTimeout(() => gota.remove(), 7500);
          }
          casaSon.clic(); app.querySelector("[data-casa-tienda]").focus({preventScroll:true});
        } else {
          mira(camAnterior); muestraTienda(true); abrir.focus({preventScroll:true});
        }
        panos.innerHTML = casaPanos();
      }
      editor.onkeydown = e => { if (e.key === "Escape") { e.preventDefault(); cerrar(false); } };
      editor.querySelector("[data-cancelar]").onclick = () => cerrar(false);
      editor.onsubmit = e => { e.preventDefault(); cerrar(true); };
      muestra();
    });

    botonTienda.onclick = () => {
      muestraTienda(true);
      sheet.querySelector("[data-casa-cierra]").focus({preventScroll:true});
    };
    app.querySelectorAll("[data-casa-tab]").forEach(b => b.onclick = () => { state.casaTab = b.dataset.casaTab; state.casaTienda = true; renderCasa(); app.querySelector(".casa-sheet")?.scrollTo(0, 0); });
    app.querySelectorAll("[data-deco]").forEach(b => b.onclick = () => { casaPon(b.dataset.deco, b.dataset.v); state.casaTienda = true; const y = app.querySelector(".casa-sheet").scrollTop; renderCasa(); app.querySelector(".casa-sheet").scrollTop = y; });
    const cerrarTienda = () => { muestraTienda(false); botonTienda.focus({preventScroll:true}); };
    sheet.querySelector("[data-casa-cierra]").onclick = cerrarTienda;
    mundo.closest(".casa-full").onkeydown = e => { if (e.key === "Escape" && state.casaTienda && !e.defaultPrevented) { e.preventDefault(); cerrarTienda(); } };
    app.querySelector("[data-casa-back]").onclick = () => { setView({ view: ["casa", "sim", "simrev"].includes(state.casaFrom) ? "todos" : state.casaFrom || "todos", casaNuevo: null, casaTienda: false, casaCam: null, casaFase: null }); };
    app.querySelectorAll("[data-compra]").forEach(b => b.onclick = () => {
      const o = [...CASA_PISOS, ...CASA, ...CASA_ARREGLOS, ...CASA_FUERA, ...CASA_HONTZA].find(x => x.id === b.dataset.compra);
      if (!o || casaTiene()[o.id] || (o.f && !casaAbierto(o.f))) return;
      if (CASA_PISOS.includes(o) && o !== casaSiguientePiso()) return;
      const faltan = o.p - casaMonedas();
      if (faltan > 0) {
        b.classList.remove("nope"); void b.offsetWidth; b.classList.add("nope");
        toast(faltan === 1 ? "Te falta 1 moneda" : `Te faltan ${faltan} monedas`);
        return;
      }
      ((progress.casa ||= {}).o ||= {})[o.id] = Date.now();
      save();
      state.casaNuevo = o.id; state.casaTienda = false; state.casaCam = o.f || o.id;
      if (CASA_HONTZA.includes(o)) { state.casaTienda = true; state.casaCam = null; state.casaTab = "decorar"; casaPon("ropa", "papanoel"); }
      if (CASA_ARREGLOS.includes(o) || CASA_FUERA.includes(o)) { casaChispas = { f: o.f || "fuera", t0: performance.now() }; if (CASA_FUERA.includes(o)) state.casaCam = null; }
      casaSon.campana();
      renderCasa();
      if (CASA_PISOS.includes(o) || o.id === "chimenea" || CASA_FUERA.includes(o)) confetti();
    });
  }
  function renderSimFin() {
    const R = anderRondas(), m = progress.anderSim || {};
    const hechos = (progress.exams || []).filter(e => e.ander && e.sim).slice(-R.total).map(e => e.nota);
    const notas = Array.from({ length: R.total }, (_, i) => hechos[i - (R.total - hechos.length)] ?? null);
    const mejor = hechos.length ? Math.max(...hechos) : null, fmtN = n => String(Math.round(n * 10) / 10).replace(".", ",");
    const fecha = m.avisado ? new Date(m.avisado).toLocaleDateString(EU ? "eu" : "es", { day: "numeric", month: "long" }) : "";
    app.innerHTML = `
      <div class="sim-top ander"><button class="q-close" type="button" data-back aria-label="${EU ? "Itzuli" : "Volver"}">×</button><span class="sim-kick"><span class="sk-ic">🧠</span>MODO ANDER</span></div>
      <section class="sim-fin enter">
        <div class="sf-owl">${BUHO_IMG("celebrando")}</div>
        <span class="sf-kick">MODO ANDER · ${EU ? "osatuta" : "completado"}</span>
        <h2>${EU ? `${R.total} txandak eginda!` : `¡Has hecho las ${R.total} rondas!`}</h2>
        <div class="sf-rondas">${notas.map((n, i) => `<div class="sf-r${n != null && n >= 5 ? " ok" : ""}"><span>${EU ? `${i + 1}. txanda` : `Ronda ${i + 1}`}</span><b>${n == null ? "✓" : fmtN(n)}</b></div>`).join("")}</div>
        <p class="sf-sum">${EU ? `${ANDER.test.length} galdera eta ${ANDER.casos.length} kasu, bat ere errepikatu gabe.` : `${ANDER.test.length} preguntas y ${ANDER.casos.length} casos, sin repetir ni una.`}${mejor != null ? (EU ? ` Zure notarik onena: <b>${fmtN(mejor)}</b>.` : ` Tu mejor nota: <b>${fmtN(mejor)}</b>.`) : ""}</p>
        <div class="sf-box">
          ${m.avisado ? `<p class="sf-ok">✓ ${EU ? `Anderri abisatuta (${fecha}). Txanda berriak daudenean, hemen agertuko dira.` : `Ander ya está avisado (${fecha}). Cuando haya rondas nuevas, aparecerán aquí.`}</p>` : `<p>${EU ? "Ez da beste txandarik geratzen. Abisatu Anderri eta gehiago prestatuko ditu:" : "No queda otra ronda. Avisa a Ander y preparará más:"}</p><button class="btn sf-btn" type="button" data-avisa><span>📣</span><span>${EU ? "Abisatu Anderri" : "Avisa a Ander"}</span></button>${hasUser() ? "" : `<p class="sf-login">${esc(SUG.login)}</p>`}`}
        </div>
        <button class="btn ghost" type="button" data-back>${EU ? "Itzuli" : "Volver"}</button>
      </section>`;
    app.querySelectorAll("[data-back]").forEach(b => b.onclick = () => setView({ view: "simpick" }));
    app.querySelector("[data-avisa]")?.addEventListener("click", () => {
      if (!hasUser()) { toast(SUG.login); return; }
      const t = Date.now();
      progress.sugerencias = [...(progress.sugerencias || []), { t, tipo: "pide", txt: `MODO ANDER (${SUBJECT}): he terminado las ${R.total} rondas del simulacro. ¡Quiero más preguntas y casos!`, asig: SUBJECT, tema: "" }].slice(-50);
      (progress.anderSim ||= { t: [], k: [], n: 0 }).avisado = t;
      save(); toast(EU ? "Abisua bidalita!" : "¡Aviso enviado!"); render();
    });
  }

  function startSim(mode) {
    if (typeof mode !== "string") mode = "normal";
    const seen = examSeen(), fresh = it => seen.has(it.id) ? 1 : 0;
    let test, cases;
    if (mode === "ander") {
      // MODO ANDER: el banco escrito a mano; la buena va la primera en el fichero y aquí se baraja
      // Rondas: cada una son 60 preguntas y 5 casos que no han salido antes; al acabarlas, no hay más (se avisa a Ander)
      const R = anderRondas(), m = progress.anderSim || {};
      if ((m.n || 0) >= R.total) { setView({ view: "simfin" }); window.scrollTo({ top: 0 }); return; }
      const doneT = new Set(m.t || []), doneK = new Set(m.k || []);
      test = spreadTemas(shuffle(anderPool().filter(it => !doneT.has(it.id))).slice(0, SIM_N));
      const cands = shuffle(ANDER.casos.map(k => ({ id: `ander:${k.id}`, k: { ...k, fotos: [] }, p: k.p, ander: true, foto: k.foto, tema: temaById(k.tema) || temas[0] })).filter(c => !doneK.has(c.id)));
      cases = simPickCases(cands, fresh);
    } else {
      // Test: trampas, «caso» cortos y de examen de todos los temas (y en Derma, los exámenes de otros años), repartidos por temas
      const dup = new Set();
      const pool = temasSel().flatMap(itemsOfTema).filter(it => it.type === "qa" && it.trampa && !it.n && !it.kasu && (it.wrong || []).length >= 2)
        .concat(pasadosUnicos().filter(pasadoSel)).filter(it => { const k = norm(it.q).slice(0, 60); if (dup.has(k)) return false; dup.add(k); return true; });
      test = spreadTemas(shuffle(porTurnos(shuffle(pool), fresh).slice(0, SIM_N)));
      // Casos: de temas distintos, primero los que no han salido en simulacros. Derma: los encadenados de data/sim-casos.js
      //   (id = el del caso del apunte del que salen, cuyas fotos usa; la historia es la del fichero o, si no trae, la del apunte)
      const all = temasSel().flatMap(casosOf), sel = new Set(temasSel().map(t => t.id));
      const cands = SIM_NEW
        ? shuffle(SIM_CASOS.filter(k => sel.has(k.tema)).map(k => { const ap = all.find(c => c.id === k.id); return { id: k.id, k: { titulo: k.titulo, historia: k.historia || ap?.k.historia || [], fotos: ap?.k.fotos || [] }, p: k.p, tema: temaById(k.tema) || temas[0] }; }))
        : shuffle(all.filter(c => c.k.galderak.length >= 2 && c.k.galderak.every(g => (g[2] || []).length >= 2)));
      cases = simPickCases(cands, fresh);
    }
    if (test.length < 20) { toast(SIM_T.none); return; }
    const qs = test.map(it => ({ it, sec: 0 }));
    for (const q of qs) { q.opts = q.it.ander ? shuffle([{ text: q.it.a, raw: q.it.a, ok: true }, ...q.it.wrong.map(w => ({ text: w, raw: w, ok: false }))]) : optionsFor(q.it); q.pick = null; q.flag = false; }
    if (SIM_NEW) cases.forEach((c, ci) => qs.push(...simChainQs(c, ci)));
    else cases.forEach((c, ci) => itemsOfFamily(c.tema, c.fam).filter(it => it.kasu === c.k).sort((a, b) => a.kq - b.kq).forEach(it => qs.push({ it, sec: 1, ci, opts: optionsFor(it), pick: null, flag: false })));
    rememberExam([...test.map(it => it.id), ...cases.map(c => c.id)]);
    state.sim = { qs, cases, cur: 0, t0: Date.now(), mode };
    setView({ view: "sim" });
    window.scrollTo({ top: 0 });
  }
  // (28/11/2026) Larraitz: «Azterketatan ez deu izten galdera guztiak egiten». El examen del tema mezcla preguntas con
  // enunciado (q) y fichas (¿qué es?, foto, apartado, caso) que no lo traen: al llegar a una de esas la pantalla fallaba,
  // no se podía pasar de la anterior y se quedaban en blanco. Ahora cada tipo sale con su enunciado y su foto.
  function simPregHtml(q, it) {
    const tema = it.tema, h2 = t => `<h2 class="q-question${t.length > 260 ? " q-largo" : ""}">${esc(t)}</h2>`;
    const foto = n => n == null ? "" : `<img class="q-photo q-ekg" ${qimg(tema.img(n))} alt="${EU_T ? "Argazkia" : "Foto"}" data-zoom>`;
    // (02/12/2026, Ander: «¿Qué pides siempre? No da nada de contexto») En el examen del tema y el global, las preguntas de un caso
    // clínico salían sueltas, sin la historia, y las de cada enfermedad sin decir de cuál (en la práctica va en la cabecera).
    // Ahora el caso lleva su historia (sin colorear las pistas) y la pregunta, su enfermedad (o el tema, si el nombre chivaría la respuesta).
    const ctx = !q.sec && it.kasu
      ? `<details class="kasu-box sim-kasu" open><summary>${esc(KASU_1)} · ${EU ? "Historia klinikoa" : "Historia clínica"}</summary>${[].concat(it.kasu.historia || []).map(p => `<p>${esc(caPlain(p))}</p>`).join("")}${kasuFotos(it.kasu, tema, src => `class="q-photo" ${qimg(src)}`)}</details>`
      : it.type === "qa" && !it.opts && !it.ander && !it.anos && it.fam?.nombre && it.f ? `<p class="sim-ctx">${esc(famKicker(it, it.a))}</p>`
      : it.type === "field" && it.fam?.nombre ? `<p class="sim-ctx">${esc(famKicker(it, plain(it.f[it.field])))}</p>` : "";
    if (it.q != null && !(it.type === "qa" && it.n)) return ctx + h2(it.q) + simFotosPregunta(it);
    if (it.type === "qa") return ctx + h2(it.q) + foto(it.n);
    // La foto de la ficha, como en la práctica (sin ella en los apartados que se ven en la foto); la misma al ir y volver
    if (q.simFoto === undefined) {
      const l = it.f && !(it.type === "field" && VISUAL_FIELDS.has(it.field)) ? verFotos(it.f) : [];
      q.simFoto = l.length ? l[Math.floor(Math.random() * l.length)] : null;
    }
    if (it.type === "field") return ctx + h2(`${it.f.nombre} · ${qCampo(it.f, it.field)}`) + foto(q.simFoto);
    if (it.type === "identify") return h2(EU_T ? "Zer da?" : "¿Qué es?") + `<p class="q-clue static">${rich(clueOf(it.fam, it.f), false)}</p>` + foto(q.simFoto);
    if (it.type === "case") return `<div class="case-text">${it.v.map(([lab, txt]) => `<p><b>${esc(lab)}.</b> ${esc(txt)}</p>`).join("")}</div>`
      + h2(EU_T ? "Zein da diagnostiko probableena?" : "¿Cuál es el diagnóstico más probable?") + foto(q.simFoto);
    return h2(EU_T ? "Zer da?" : "¿Qué es?") + foto(it.n);
  }
  const simFotosPregunta = it => (it.fotosPregunta || (it.pimg ? [it.pimg] : []))
    .map((src, i) => `<img class="q-photo q-ekg" ${qimg(src)} alt="${EU ? "Galderaren irudia" : "Imagen de la pregunta"} ${i + 1}" data-zoom>`).join("");
  const simFotoHtml = c => c.foto ? `<figure class="kasu-fig"><img class="q-photo" src="${esc(c.foto.src)}" alt="" data-zoom loading="lazy" referrerpolicy="no-referrer"><figcaption>${esc(c.foto.credito)}</figcaption></figure>` : "";
  const simCaseHtml = (c, open = true) => `<details class="kasu-box sim-kasu" ${open ? "open" : ""}><summary>${esc(KASU_1)} ${c.n} · ${EU ? "Historia klinikoa" : "Historia clínica"}</summary>${[].concat(c.k.historia).map(p => `<p>${esc(caPlain(p))}</p>`).join("")}${c.ander ? simFotoHtml(c) : kasuFotos(c.k, c.tema, src => `class="q-photo" ${qimg(src)}`)}</details>`;
  const simQNum = (q, it) => `${it.kq + 1}/${it.nq || it.kasu.galderak.length}`;
  function simGrid(S, cls, onIdx) {
    const cell = (q, k) => `<button type="button" class="sim-c ${cls(q, k)}" data-si="${k}">${k + 1}</button>`;
    const test = S.qs.map((q, k) => q.sec ? "" : cell(q, k)).join("");
    const cas = S.cases.map((c, ci) => `<div class="sim-gc"><span>${esc(KASU_1)} ${ci + 1}</span>${S.qs.map((q, k) => q.sec && q.ci === ci ? cell(q, k) : "").join("")}</div>`).join("");
    return `<div class="sim-grid"><div class="sim-gt"><span>${SIM_T.test}</span><div>${test}</div></div>${cas ? `<div class="sim-gt"><span>${SIM_T.casos}</span><div class="sim-gcs">${cas}</div></div>` : ""}</div>`;
  }
  function renderSim() {
    const S = state.sim;
    if (!S) return setView({ view: "todos" });
    const q = S.qs[S.cur], it = q.it, total = S.qs.length;
    const nAns = S.qs.filter(simAns).length;
    const c = q.sec ? { ...S.cases[q.ci], n: q.ci + 1 } : null;
    const kick = S.pasado || S.pasTema ? `📜 ${esc(S.titulo)}` : S.exam ? esc(S.titulo) : S.mode === "ander" ? `<span class="sk-ic">🧠</span>MODO ANDER` : SIM_T.kick;
    app.innerHTML = `
      <div class="sim-top${S.mode === "ander" ? " ander" : ""}">
        <button class="q-close" type="button" data-quit aria-label="Salir">×</button>
        <span class="sim-kick">${kick}</span>
        <span class="sim-clock" data-simclock>⏱ ${simClock(Date.now() - S.t0)}</span>
        <span class="sim-cnt" data-simcnt>${nAns}/${total} ${SIM_T.answered}</span>
        <button class="btn primary sim-send" type="button" data-simsend>${SIM_T.send}</button>
      </div>
      <details class="sim-gwrap" data-gwrap ${S.gOpen ?? innerWidth > 700 ? "open" : ""}><summary>${EU_T ? "Galdera guztiak" : "Todas las preguntas"}${S.qs.some(x => x.flag) ? ` · ⚑ ${S.qs.filter(x => x.flag).length}` : ""}</summary>${simGrid(S, (x, k) => `${k === S.cur ? "on" : ""} ${simAns(x) ? "ans" : ""} ${x.flag ? "flag" : ""}`)}</details>
      <section class="q-card sim-card enter">
        <span class="kicker">${q.sec ? `${esc(KASU_1)} ${c.n} · ${SIM_T.q} ${simQNum(q, it)}` : `${SIM_T.q} ${S.pasado && it.num != null ? esc(it.num) : S.cur + 1}`} · ${S.cur + 1}/${total}${S.pasado && S.pasado === "mix" ? ` · ${esc(pasadoConCentro(it.f?.nombre || ""))}` : ""}${S.pasTema && it.anos ? ` · 📜 ${esc(it.anos.map(pasadoConCentro).join(", "))}` : ""}${it.fuera ? (EU ? " · apunteetatik kanpo" : " · fuera de tus apuntes") : ""}</span>
        ${c ? simCaseHtml(c) : ""}
        ${simPregHtml(q, it)}
        <div class="opts tq">${q.opts.map((o, k) => `<button class="opt static ${q.pick === k ? "sel" : ""}" type="button" data-k="${k}"><span class="k k${k}">${LETRAS[k] || k + 1}</span><span>${optTxt(o.text)}</span></button>`).join("")}</div>
        ${q.it.kc && q.dx ? `<p class="sim-dxnote">🔗 ${esc(SIM_T.dxRule)}.</p>` : ""}
        <div class="sim-acts">
          <button class="btn ghost" type="button" data-prev ${S.cur ? "" : "disabled"}>← ${SIM_T.prev}</button>
          <button class="btn ghost sim-blank" type="button" data-blank ${simAns(q) ? "" : "disabled"}>${SIM_T.blank}</button>
          <button class="btn ghost sim-flag ${q.flag ? "on" : ""}" type="button" data-flag>⚑ ${q.flag ? SIM_T.unflag : SIM_T.flag}</button>
          ${S.cur < total - 1 ? `<button class="btn primary" type="button" data-next>${SIM_T.next} →</button>` : `<button class="btn primary" type="button" data-simsend>${SIM_T.send}</button>`}
        </div>
      </section>`;
    const go = k => { S.cur = Math.max(0, Math.min(total - 1, k)); render(); document.querySelector(".sim-card")?.scrollIntoView({ block: "start", behavior: "instant" }); };
    const paint = () => {
      app.querySelectorAll(".sim-card .opt").forEach((b, k) => b.classList.toggle("sel", q.pick === k));
      app.querySelector("[data-blank]").disabled = !simAns(q);
      app.querySelector(`.sim-c[data-si="${S.cur}"]`)?.classList.toggle("ans", simAns(q));
      app.querySelector("[data-simcnt]").textContent = `${S.qs.filter(simAns).length}/${total} ${SIM_T.answered}`;
    };
    const choose = k => { q.pick = q.pick === k ? null : k; paint(); };
    app.querySelectorAll(".sim-card .opt").forEach((b, k) => b.onclick = () => choose(k));
    app.querySelector("[data-blank]").onclick = () => { q.pick = null; paint(); };
    app.querySelector("[data-flag]").onclick = () => { q.flag = !q.flag; render(); };
    app.querySelector("[data-prev]").onclick = () => go(S.cur - 1);
    app.querySelector("[data-next]")?.addEventListener("click", () => go(S.cur + 1));
    app.querySelectorAll(".sim-c").forEach(b => b.onclick = () => { if (innerWidth <= 700) S.gOpen = false; go(Number(b.dataset.si)); });
    app.querySelector("[data-gwrap]").ontoggle = e => { S.gOpen = e.target.open; };
    app.querySelectorAll("[data-simsend]").forEach(b => b.onclick = () => {
      const bl = S.qs.filter(x => !simAns(x)).length, fl = S.qs.filter(x => x.flag).length;
      if (confirm(SIM_T.conf(bl, fl))) simEntregar();
    });
    app.querySelector("[data-quit]").onclick = () => { if (!S.qs.some(simAns) || confirm(SIM_T.quit)) { const v = S.from || "todos"; state.sim = null; setView({ view: v }); } };
    bindZoom();
    clearInterval(window.__simTick);
    window.__simTick = setInterval(() => { const el = document.querySelector("[data-simclock]"); if (!el || !state.sim || state.sim.res) return clearInterval(window.__simTick); el.textContent = `⏱ ${simClock(Date.now() - state.sim.t0)}`; }, 1000);
    keyHandler = e => {
      if (/^(TEXTAREA|INPUT)$/.test(e.target?.tagName || "")) return;   // escribiendo: las teclas son del texto
      if (e.key === "ArrowRight") return go(S.cur + 1);
      if (e.key === "ArrowLeft") return go(S.cur - 1);
      const n = Number(e.key) - 1, l = LETRAS.indexOf(e.key.toUpperCase()), k = n >= 0 ? n : l;
      if (k >= 0 && k < q.opts.length) choose(k);
    };
  }
  const simEntregar = () => simFinish();
  function simFinish() {
    const S = state.sim, now = S.t1 || Date.now();
    // Resultado de cada pregunta (los casos encadenados se puntúan igual que el test: cada 4 fallos −1)
    for (const q of S.qs) q.res = q.pick == null ? "bl" : q.opts[q.pick].ok ? "ok" : "ko";
    const part = sec => {
      const l = S.qs.filter(q => q.sec === sec), ok = l.filter(q => q.res === "ok").length, bl = l.filter(q => q.res === "bl").length, ko = l.length - ok - bl;
      return { n: l.length, ok, ko, bl, nota: l.length ? Math.max(0, ok - ko / 4) / l.length * 10 : null };
    };
    const t = part(0), c = part(1);
    const nota = Math.round((c.n ? SIM_W * t.nota + (1 - SIM_W) * c.nota : t.nota) * 100) / 100;
    for (const q of S.qs) {
      if (q.res === "bl" || q.it.kc || q.it.ander) continue;   // los casos encadenados y el MODO ANDER no tocan el progreso de las fichas
      const p = { l: 0, s: 0, ok: 0, ko: 0, ...(progress.items[q.it.id] || {}) };
      p[q.res] += 1; p.t = now; progress.items[q.it.id] = p;
      if (q.res === "ko") recordConfusion(q.it, q.opts[q.pick]);
    }
    const key = todayKey();
    progress.daily[key] = (progress.daily[key] || 0) + S.qs.filter(q => q.res !== "bl").length;
    if (!S.pasTema) progress.exams.push(S.exam ? { d: key, tema: S.exam === "all" ? null : S.exam, nota: Math.round(nota * 10) / 10, n: S.qs.length, ts: now } : S.pasado ? { d: key, tema: null, nota: Math.round(nota * 10) / 10, n: S.qs.length, ts: now, pasado: S.pasado } : { d: key, tema: null, nota: Math.round(nota * 10) / 10, n: S.qs.length, ts: now, sim: 1, ...(S.mode === "ander" ? { ander: 1 } : {}) });
    if (!S.pasTema && !S.exam && !S.pasado) ((progress.casa ||= {}).c ||= {}).ultimoSim = [now, now];
    if (S.mode === "ander" && !S.pasado) anderMark(S);
    save();
    S.res = { t, c, nota, ms: now - S.t0 };
    clearInterval(window.__simTick);
    setView({ view: "simres" });
    window.scrollTo({ top: 0 });
    if (nota >= 8) confetti();
  }
  function renderSimRes() {
    const S = state.sim;
    if (!S?.res) return setView({ view: "todos" });
    const { t, c, nota, ms } = S.res;
    const wrong = S.qs.map((q, k) => q.res !== "ok" ? k : -1).filter(k => k >= 0);
    const fails = S.qs.filter(q => q.res === "ko" && !q.it.kc && !q.it.ander);
    const part = (lab, p, w) => {
      const pc = x => p.n ? (x / p.n * 100).toFixed(2) : 0;
      return `<div class="sr-part">
        <div class="sr-ph"><b>${lab}</b><span>${p.n} ${SIM_T.qs} · ${w} % ${SIM_T.weight}</span></div>
        <div class="sr-pn ${p.nota >= 5 ? "is-ok" : "is-ko"}">${simNum(p.nota)}<small>/10</small></div>
        <div class="sr-bar"><i class="b-ok" style="width:${pc(p.ok)}%"></i><i class="b-ko" style="width:${pc(p.ko)}%"></i></div>
        <div class="sr-leg"><span class="sr-ok">✓ ${p.ok} ${SIM_T.ok}</span><span class="sr-ko">✗ ${p.ko} ${SIM_T.ko}</span><span class="sr-bl">○ ${p.bl} ${SIM_T.bl}</span></div>
      </div>`;
    };
    // Casa de Hontza: monedas que da este simulacro (en el normal, solo lo que mejora el mejor del día)
    let casaHtml = "";
    if (window.ESTUDIO?.ander && !S.pasado && !S.exam && !S.pasTema) {
      const ex = progress.exams || [], yo = ex[ex.length - 1];
      const antes = ex.slice(0, -1).filter(e => e.sim && !e.ander && !e.pasado && e.d === yo?.d).reduce((m, e) => Math.max(m, e.nota || 0), 0);
      const gana = !yo?.sim ? 0 : yo.ander ? casaPremio(yo) : Math.max(0, Math.round((yo.nota || 0) * 5) - Math.round(antes * 5));
      casaHtml = `<button class="sr-casa" type="button" data-casa>${BUHO_IMG("celebrando")}<span>${gana ? `<b>+${gana} ${MONEDA}</b> para la casa de Hontza` : !yo?.ander && antes > 0 ? "Hoy ya tenías una nota mejor: sin monedas nuevas" : "Esta vez no hay monedas"} · tienes ${casaMonedas()} ${MONEDA} →</span></button>`;
    }
    app.innerHTML = `
      <section class="sim-res enter">
        <div class="sr-head"><span>${S.pasado || S.exam || S.pasTema ? `🏁 ${esc(S.titulo)}` : S.mode === "ander" ? `<span class="sk-ic">🧠</span>MODO ANDER` : `🏁 ${SIM_T.kick}`} · ${esc(SUBJECT)}</span><span>⏱ ${simClock(ms)}</span></div>
        <div class="sr-hero">
          <div class="sr-ring ${nota >= 5 ? "is-ok" : "is-ko"}" style="--v:${Math.max(0, Math.min(10, nota)) * 10}%"><div><b>${simNum(nota)}</b><small>/10</small></div></div>
          <div class="sr-msg"><h2>${SIM_T.h(nota)}</h2><p>${SIM_T.rule}</p></div>
        </div>
        <div class="sr-parts">${part(SIM_T.test, t, c.n ? SIM_PCT[0] : 100)}${c.n ? part(SIM_T.casos, c, SIM_PCT[1]) : ""}</div>
        ${casaHtml}
        <div class="sr-acts">
          ${wrong.length ? `<button class="btn primary big" type="button" data-rev>${SIM_T.rev(wrong.length)} →</button>` : ""}
          <div class="sr-sec">
            ${fails.length ? `<button class="btn" type="button" data-practice>${SIM_T.prac(fails.length)}</button>` : ""}
            <button class="btn" type="button" data-again>${S.exam ? (EU_T ? "Beste azterketa bat" : "Otro examen") : S.pasado || S.pasTema ? (EU ? "Berriz egin" : "Repetirlo") : SIM_T.again}</button>
            <button class="btn ghost" type="button" data-home>${S.from === "pasados" ? (EU ? "Azterketen zerrendara" : "Volver a los exámenes") : S.from === "home" ? (EU_T ? "Gaira itzuli" : "Volver al tema") : S.from === "progress" ? (EU_T ? "Ikuspegi orokorrera itzuli" : "Volver a la vista global") : SIM_T.back}</button>
          </div>
        </div>
      </section>
      <section class="sim-resgrid enter"><span class="kicker">${SIM_T.grid}</span>${simGrid(S, q => `r-${q.res}`)}</section>`;
    const T = temaById(state.temaId);
    app.querySelector("[data-rev]")?.addEventListener("click", () => setView({ view: "simrev", simRev: { list: wrong, pos: 0 } }));
    app.querySelector("[data-casa]")?.addEventListener("click", () => setView({ view: "casa", casaFrom: "simres", casaNuevo: null }));
    app.querySelector("[data-practice]")?.addEventListener("click", () => { startSession(S.exam && S.exam !== "all" ? temaById(S.exam) : S.pasTema ? temaById(S.pasTema) : T, null, "custom", fails.map(q => q.it), false, "mcq"); if (state.view === "question") state.session.from = S.from === "home" ? "home" : "todos"; });
    app.querySelector("[data-again]").onclick = () => S.pasTema ? startSession(temaById(S.pasTema), null, "pasados") : S.exam ? startSession(S.exam === "all" ? T : temaById(S.exam), null, "exam", null, S.exam === "all") : S.pasado ? startPasado(T, S.pasado) : startSim(S.mode);
    app.querySelector("[data-home]").onclick = () => setView({ view: S.from || "todos" });
    app.querySelectorAll(".sim-c").forEach(b => b.onclick = () => setView({ view: "simrev", simRev: { list: S.qs.map((_, k) => k), pos: Number(b.dataset.si) } }));
  }
  function renderSimRev() {
    const S = state.sim, R = state.simRev;
    if (!S?.res || !R) return setView({ view: "todos" });
    const k = R.list[R.pos], q = S.qs[k], it = q.it;
    const c = q.sec ? { ...S.cases[q.ci], n: q.ci + 1 } : null;
    const yours = q.pick != null ? q.opts[q.pick] : null;
    // Caso encadenado: si fallaste el diagnóstico, se dice cuál marcaste (las siguientes dependían de él)
    const dxQ = q.sec && !q.dx && it.kc ? S.qs.find(x => x.sec && x.ci === q.ci && x.dx) : null;
    const chain = dxQ && dxQ.res === "ko" && q.res !== "ok" ? `<p class="sim-chain">🔗 ${esc(SIM_T.chain(plain(dxQ.opts[dxQ.pick].text)))}</p>` : "";
    const mal = yours && !yours.ok && malOf(it, yours.raw || yours.text);
    const tag = q.res === "ok" ? `<span class="sim-tag ok">✓ ${SIM_T.right}</span>` : q.res === "ko" ? `<span class="sim-tag ko">✗ ${SIM_T.fail}</span>` : `<span class="sim-tag bl">○ ${SIM_T.empty}</span>`;
    app.innerHTML = `
      <div class="sim-top">
        <button class="q-close" type="button" data-back aria-label="${SIM_T.toRes}">×</button>
        <span class="sim-kick">${SIM_T.revK} · ${R.pos + 1}/${R.list.length}</span>
        <span class="sim-cnt">${SIM_T.q} ${k + 1}</span>
      </div>
      <section class="q-card sim-card enter">
        <span class="kicker">${tag} ${q.sec ? `${esc(KASU_1)} ${c.n} · ${SIM_T.q} ${simQNum(q, it)}` : esc(famKicker(it, it.a))}</span>
        ${c ? simCaseHtml(c, false) : ""}
        ${simPregHtml(q, it)}
        ${chain}<div class="opts tq${it.why ? " sim-why" : ""}">${q.opts.map((o, j) => `<button class="opt static ${o.ok ? "ok" : j === q.pick ? "ko" : it.why ? "" : "fold"}" type="button" disabled><span class="k k${j}">${o.ok ? "✓" : j === q.pick ? "✗" : LETRAS[j]}</span><span>${optTxt(o.text)}</span></button>${it.why ? (it.why[o.raw] ? `<div class="opt-why ${o.ok ? "ok" : "ko"}"><b>${o.ok ? (EU_T ? "Zergatik bai" : "Por qué es la buena") : j === q.pick ? (EU_T ? "Zurea ez" : "Por qué no la tuya") : (EU_T ? "Zergatik ez" : "Por qué no")}</b>${rich(it.why[o.raw], false)}</div>` : "") : j === q.pick && mal ? `<div class="opt-no"><b>${EU_T ? "Zurea ez" : "Por qué no la tuya"}</b>${rich(mal, false)}</div>` : ""}`).join("")}</div>
        ${it.exp ? whyHTML(it.exp) : `<div class="answer"><span class="lab">${SIM_T.correct}</span>${rich(it.a ?? q.opts.find(o => o.ok)?.text ?? "", false)}</div>`}
        <div class="sim-acts">
          <button class="btn ghost" type="button" data-prev ${R.pos ? "" : "disabled"}>← ${SIM_T.prev}</button>
          <button class="btn ghost" type="button" data-back>${SIM_T.toRes}</button>
          ${R.pos < R.list.length - 1 ? `<button class="btn primary" type="button" data-next>${SIM_T.next} →</button>` : ""}
        </div>
      </section>`;
    const go = p => { R.pos = Math.max(0, Math.min(R.list.length - 1, p)); render(); window.scrollTo({ top: 0 }); };
    app.querySelector("[data-prev]").onclick = () => go(R.pos - 1);
    app.querySelector("[data-next]")?.addEventListener("click", () => go(R.pos + 1));
    app.querySelectorAll("[data-back]").forEach(b => b.onclick = () => { setView({ view: "simres" }); window.scrollTo({ top: 0 }); });
    bindZoom();
    keyHandler = e => { if (e.key === "ArrowRight" || e.key === "Enter") go(R.pos + 1); else if (e.key === "ArrowLeft") go(R.pos - 1); };
  }

  const MODE_NAMES_EU = { all: "Gai osoa", study: "Errepaso mistoa", review: "Eguneko errepasoa", weak: "Puntu ahulak", custom: "Hutsen praktika", photos: "Argazki testa", flash: "Argazki azkarrak", cases: "Kasu klinikoak", endless: "Askotariko praktika", trampas: "Galdera tranpak", dificil: "Modu zaila", hoy: "Gaur irakurritakoa" };
  function questionText(item) {
    if (item.type === "field") return `${item.f.nombre} · ${qCampo(item.f, item.field)}`;
    if (item.type === "qa") return item.q;
    if (item.type === "identify") return `${EU_T ? "Zer da?" : "¿Qué es?"} ${plain(clueOf(item.fam, item.f))}`;
    if (item.type === "case") return `${EU_T ? "Kasu klinikoa" : "Caso clínico"}: ${item.v.map(([, t]) => t).join(" ").slice(0, 140)}…`;
    return EU_T ? "Argazkia: zer da?" : "Foto: ¿qué es?";
  }

  function renderResult() {
    const s = state.session;
    const tema = temaById(state.temaId);
    if (s.exam) return renderExamResult(s, tema);
    const items = s.fam ? itemsOfFamily(tema, s.fam) : itemsOfTema(tema);
    const counts = [0, 0, 0, 0];
    items.forEach(it => counts[level(it.id)]++);
    const ratio = s.total ? s.ok / s.total : 0, pct = Math.round(ratio * 100);
    const T = EU_T;
    const msg = ratio >= .85 ? (T ? "Oso ondo!" : "¡Muy bien!") : ratio >= .6 ? (T ? "Ondo zoaz!" : "Vas cogiendo el hilo") : (T ? "Segi horrela!" : "Sigue así");
    const sub = ratio >= .85 ? "" : T ? "Huts egindakoak berriz aterako dira, menderatu arte. " : "Las falladas vuelven a salir hasta que las domines. ";
    const ds = dayStreak();
    const today = T ? `Gaur ${doneToday()}/${progress.goal} galdera${ds ? ` · ${ds} eguneko bolada` : ""}.` : `Hoy llevas ${doneToday()} de ${progress.goal} preguntas${ds ? ` · racha de ${ds} ${ds === 1 ? "día" : "días"}` : ""}.`;
    const mins = s.t0 && s.t1 ? Math.round((s.t1 - s.t0) / 60000) : null;
    const chips = [
      `<span class="rs-chip"><i class="g">✓</i>${s.ok} ${T ? "zuzen" : "bien"}</span>`,
      `<span class="rs-chip"><i class="r">✗</i>${s.total - s.ok} ${T ? "oker" : "mal"}</span>`,
      (s.best || 0) >= 2 ? `<span class="rs-chip"><i class="f">🔥</i>${s.best} ${T ? "jarraian (onena)" : "seguidas (tu mejor racha)"}</span>` : "",
      mins !== null ? `<span class="rs-chip"><i class="t">⏱</i>${mins < 1 ? "<1" : mins} min</span>` : ""].join("");
    // Estado del tema: barra apilada + cuántas pasaron a dominadas en esta ronda
    const LV = T ? ["ikasteko", "testean", "idazteko", "menderatuta"] : ["por aprender", "en test", "a escribir", "dominadas"];
    const LVC = ["#c9d2da", "#e0a100", "#7a5ce0", "#1f9d6b"];
    const nItems = Math.max(1, items.length);
    const gained = Object.keys(s.lv0 || {}).filter(id => s.lv0[id] < 3 && level(id) === 3).length;
    // Falladas (al menos una vez en la ronda, «a medias» incluido), en el orden en que salieron
    const byId = new Map();
    for (const a of s.answers || []) {
      const e = byId.get(a.item.id);
      if (!e) { if (!a.good) byId.set(a.item.id, { item: a.item, picked: a.picked, write: /^write/.test(a.result || ""), fixed: false }); }
      else if (a.good) e.fixed = true;
    }
    const fails = [...byId.values()];
    const right = it => isTextItem(it) ? plain(answerRaw(it)) : it.f.nombre;
    const failRow = (a, k) => `
      <div class="rs-fail ${a.fixed ? "fixed" : ""}">
        <span class="num">${k + 1}</span>
        <div class="q">${a.item.kasu?.titulo ? `<small class="kz">${esc(KASU_1)} · ${esc(plain(a.item.kasu.titulo))}</small>` : ""}${esc(plain(questionText(a.item)))}${a.fixed ? ` <span class="tag">✓ ${T ? "Gero asmatu duzu" : "Luego la acertaste"}</span>` : ""}</div>
        <button class="go" type="button" data-rep="${k}">↻ ${T ? "Errepasatu" : "Repasar"}</button>
        <div class="ans"><span class="pill ok">✓ ${esc(right(a.item))}</span>${a.picked ? a.write ? `<span class="pill you">${T ? "Zuk" : "Tú"}: «${esc(plain(a.picked))}»</span>` : `<span class="pill ko">${esc(plain(a.picked))}</span>` : ""}</div>
        ${a.item.exp ? `<details><summary>💡 ${T ? "Zergatik" : "Por qué"}</summary><div class="why">${rich(a.item.exp, false)}</div></details>` : ""}
      </div>`;
    const home = s.from === "recordar" ? (T ? "Gogoratzekoetara itzuli" : "Volver a Para recordar") : s.from === "slides" ? (T ? "Diapositibekin jarraitu" : "Seguir con las diapositivas") : s.from ? (T ? "Gai guztietara itzuli" : "Volver a Todos los temas") : (T ? "Gaira itzuli" : "Volver al tema");
    app.innerHTML = `
      <section class="result2 enter">
        <div class="rs-hero">
          <span class="rs-kick">${esc(s.fam ? s.fam.nombre : `${s.hoyDia ? (T ? "Atzo irakurritakoa" : "Lo leído ayer") : s.soloTest && s.mode === "endless" ? (T ? "Test amaigabeak" : "Tests sin fin") : (T && MODE_NAMES_EU[s.mode]) || MODE_NAMES[s.mode]} · ${s.hoyTemas ? (T ? `${s.hoyTemas.length} gai` : `${s.hoyTemas.length} ${s.hoyTemas.length === 1 ? "tema" : "temas"}`) : s.everything ? (T ? `${SUBJECT} osoa` : `toda ${SUBJECT}`) : T ? `${gaiaEU(tema.etiqueta)}` : `Tema ${tema.etiqueta}`}`)}</span>
          <div class="rs-top">
            <div class="rs-ring" style="--p:${pct}"><div><b>${pct}%</b><small>${s.ok} / ${s.total}</small></div></div>
            <div><h2>${msg}</h2><p>${sub}${today}</p></div>
          </div>
          <div class="rs-chips">${chips}</div>
        </div>
        <div class="rs-body">
          <h3 class="rs-h">${s.fam ? (T ? "Blokearen egoera" : "Estado del bloque") : (T ? "Gaiaren egoera" : "Estado del tema")}</h3>
          <div class="rs-bar">${counts.map((c, k) => c ? `<span style="width:${(c / nItems * 100).toFixed(2)}%;background:${LVC[k]}"></span>` : "").join("")}</div>
          <div class="rs-legend">${counts.map((c, k) => `<span><i style="background:${LVC[k]}"></i><b>${c}</b>${LV[k]}${k === 3 && gained ? ` <em>+${gained} ${T ? "txanda honetan" : "en esta ronda"}</em>` : ""}</span>`).join("")}</div>
          ${fails.length ? `<div class="rs-sep"></div>
          <div class="rs-listhead"><h3 class="rs-h">${T ? "Huts egindakoak" : "Las que has fallado"} <span class="n">${fails.length}</span></h3>
            ${fails.length > 1 ? `<button class="btn rs-red" type="button" data-rep-all>↻ ${T ? "Errepasatu guztiak orain" : "Repasarlas todas ahora"}</button>` : ""}</div>
          ${fails.map(failRow).join("")}` : ""}
          <div class="cta-row" style="justify-content:center;margin-top:24px">
            <button class="btn primary" type="button" data-again>${T ? "Beste txanda" : "Otra ronda"} ↵</button>
            ${s.fam ? `<button class="btn" type="button" data-fichas>${T ? "Fitxak errepasatu" : "Repasar fichas"}</button>` : ""}
            ${s.everything || s.fam || s.from === "recordar" ? "" : nextTemaBtn(tema, "ghost")}
            <button class="btn ghost" type="button" data-home>${home}</button>
          </div>
        </div>
      </section>`;
    const again = s.again || (() => startSession(tema, s.fam, s.mode === "custom" ? "study" : s.mode, null, s.everything, s.fmt));
    app.querySelector("[data-again]").onclick = again;
    app.querySelector("[data-fichas]")?.addEventListener("click", () => setView({ view: "ficha", famId: s.fam.id, fi: 0, fichasCounted: null }));
    app.querySelector("[data-home]").onclick = () => setView({ view: s.from || "home" });
    app.querySelectorAll("[data-rep]").forEach(b => b.onclick = () => startSession(tema, null, "custom", [fails[+b.dataset.rep].item], false, s.fmt));
    app.querySelector("[data-rep-all]")?.addEventListener("click", () => startSession(tema, null, "custom", fails.map(a => a.item), false, s.fmt));
    bindNextTema();
    keyHandler = e => { if (e.key === "Enter" && !e.target.closest?.("button,summary")) again(); };
    if (ratio >= .8) confetti();
  }

  // ---------- Detalles ----------
  function updateDaily(bump) {
    const el = document.getElementById("streak");
    const done = doneToday(), met = done >= progress.goal;
    el.innerHTML = `<span aria-hidden="true">${met ? "✓" : "🎯"}</span><span><b>${done}</b>/${progress.goal}</span><span class="hdr-lbl">${EU ? "gaur" : "hoy"}</span>`;
    el.title = met ? "Meta de hoy cumplida" : `Llevas ${done} de ${progress.goal} preguntas hoy`;
    el.style.setProperty("--p", `${Math.min(100, Math.round(done / Math.max(1, progress.goal) * 100))}%`);
    el.classList.toggle("met", met);
    if (bump) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }
    const fire = document.getElementById("dayStreak");
    if (fire) {
      const n = dayStreak();
      fire.innerHTML = `<span aria-hidden="true">🔥</span> <b>${n}</b> <span class="hdr-lbl">${EU ? "egun" : n === 1 ? "día" : "días"}</span>`;
      fire.classList.toggle("cold", n === 0);
    }
  }
  // ---------- Nube ----------
  const CLOUD_LABELS = { local: "Guardar en la nube", pending: "Nube · pendiente", syncing: "Nube · guardando…", saved: "Nube · guardado", offline: "Nube · sin conexión", error: "Nube · error" };
  function paintCloud(st) {
    const btn = document.getElementById("cloudBtn");
    if (!btn) return;
    const u = window.DermaCloud?.profile?.user;
    if (u) {
      btn.innerHTML = `<span class="av" aria-hidden="true">${esc(u.slice(0, 1).toUpperCase())}</span><span class="sr-only">${esc(u)}</span>`;
      btn.title = `${u} · ${{ saved: "guardado en la nube", error: "error al guardar", offline: "sin conexión", syncing: "guardando…", pending: "guardando…" }[st] || "tu usuario"}`;
    } else { btn.textContent = CLOUD_LABELS[st] || CLOUD_LABELS.local; btn.title = ""; }
    btn.classList.toggle("has-user", !!u);
    btn.dataset.state = st;
  }
  const cloudDialog = document.getElementById("cloudDialog");
  function openCloud() {
    if (CFG.standalone) { location.assign("/aurrerapena"); return; }
    if (!DermaCloud.profile?.user) { setView({ view: "account" }); return; }
    renderCloud(DermaCloud.profile ? "connected" : "home");
    if (!cloudDialog.open) cloudDialog.showModal();
  }
  function renderCloud(view, data = {}) {
    const p = DermaCloud.profile;
    const box = cloudDialog.querySelector(".cloud-body");
    const msg = data.msg ? `<p class="cloud-msg ${data.err ? "err" : ""}">${esc(data.msg)}</p>` : "";
    if (view === "home") {
      box.innerHTML = `<h2>Guarda tu progreso</h2>
        <p class="muted">Sin correo ni contraseña: te doy un <b>usuario</b> y una <b>clave</b>. Con los dos recuperas tu progreso en el móvil o en otro ordenador. Si ya creaste un perfil en la app anterior, sirve el mismo.</p>
        <div class="cta-row"><button class="btn primary" type="button" data-create>Crear mi perfil</button><button class="btn" type="button" data-have>Ya tengo usuario</button></div>${msg}`;
      box.querySelector("[data-create]").onclick = async e => {
        e.target.disabled = true;
        try { await DermaCloud.create(); renderCloud("created"); }
        catch (err) { renderCloud("home", { msg: err.message, err: true }); }
      };
      box.querySelector("[data-have]").onclick = () => renderCloud("connect");
    } else if (view === "connect") {
      box.innerHTML = `<h2>Conectar mi perfil</h2>
        <form class="cloud-form">
          <label class="small-label">Usuario <input name="code" autocomplete="username" placeholder="DERMA-…" required></label>
          <label class="small-label">Clave de recuperación <input name="secret" autocomplete="current-password" required></label>
          <div class="cta-row"><button class="btn primary" type="submit">Conectar</button><button class="btn ghost" type="button" data-back>Volver</button></div>
        </form>${msg}`;
      const form = box.querySelector("form");
      form.onsubmit = async e => {
        e.preventDefault();
        form.querySelector("[type=submit]").disabled = true;
        try { await DermaCloud.connect(form.code.value, form.secret.value); renderCloud("connected", { msg: "Perfil conectado: tu progreso se ha juntado con el de este dispositivo." }); }
        catch (err) { renderCloud("connect", { msg: err.message, err: true }); }
      };
      box.querySelector("[data-back]").onclick = () => renderCloud("home");
    } else if (view === "created") {
      box.innerHTML = `<h2>¡Perfil creado!</h2>
        <p class="muted"><b>Guarda estos dos datos</b> (por ejemplo, en Notas o en una captura). Sin ellos no se puede recuperar el progreso.</p>
        ${credentials(p, true)}
        <div class="cta-row"><button class="btn primary" type="button" data-copy>Copiar los dos</button><button class="btn" type="button" data-close>Hecho</button></div>${msg}`;
      bindCredentials(box, p);
    } else if (p?.user) {
      box.innerHTML = `<h2>Tu usuario</h2>
        <p class="muted">Tu progreso se guarda solo después de cada respuesta. En otro dispositivo, entra con tu usuario y tu PIN.</p>
        <div class="creds"><label class="small-label">Usuario <input readonly value="${esc(p.user)}"></label>
          <label class="small-label">PIN <input readonly type="password" value="${esc(p.pin)}" data-secret></label>
          <button class="btn ghost" type="button" data-show>Mostrar PIN</button></div>
        ${PAG ? `<div class="mi-curso"><span class="small-label">Mi curso</span><div class="mc-seg">${Object.entries(CUR.cursos).map(([c, x]) => `<button type="button" class="${Number(c) === CUR.miCurso() ? "on" : ""}" data-curso="${c}">${x.n}</button>`).join("")}</div>
          <p class="hint">Al abrir la app entras en tu curso. El otro lo puedes mirar desde «¿Qué estudiamos hoy?».</p></div>` : ""}
        <p class="cloud-msg ${DermaCloud.state === "error" ? "err" : ""}">${esc(DermaCloud.state === "error" ? DermaCloud.error : CLOUD_LABELS[DermaCloud.state])}</p>
        <div class="cta-row"><button class="btn primary" type="button" data-sync>Sincronizar ahora</button>
        <button class="btn ghost" type="button" data-out>Cerrar sesión en este dispositivo</button></div>${msg}`;
      box.querySelector("[data-show]").onclick = e => { box.querySelector("[data-secret]").type = "text"; e.target.remove(); };
      box.querySelectorAll("[data-curso]").forEach(b => b.onclick = () => {
        const c = Number(b.dataset.curso);
        if (c === CUR.miCurso()) return;
        CUR.setCurso(c);
        const ini = c !== CURSO && CUR.inicio(c);
        renderCloud("connected", { msg: ini ? `Ahora eres de ${CUR.cursos[c].n}. La próxima vez que abras la app entrarás en ${ini.short}.` : `Ahora eres de ${CUR.cursos[c].n}.` });
        if (ini) { const go = document.createElement("button"); go.type = "button"; go.className = "btn"; go.textContent = `Ir a ${CUR.cursos[c].n} →`; go.onclick = () => { try { sessionStorage.setItem("estudio-asig", "1"); } catch { /* nada */ } location.href = ini.href; }; box.querySelector(".mi-curso").append(go); }
      });
      box.querySelector("[data-sync]").onclick = async () => { await DermaCloud.sync(); renderCloud("connected"); };
      box.querySelector("[data-out]").onclick = () => {
        if (!confirm("Se cerrará la sesión en este dispositivo. Tu progreso sigue guardado en tu usuario. ¿Seguir?")) return;
        DermaCloud.disconnect();
        try { ["derma-fichas-v1", "orl-fichas-v1", "kardio-fichas-v1", STORE, "estudio-curso-v1"].forEach(k => localStorage.removeItem(k)); sessionStorage.removeItem("estudio-asig"); } catch { /* sin almacenamiento */ }
        cloudDialog.close();
        location.reload();
      };
    } else {
      box.innerHTML = `<h2>Tu progreso en la nube</h2>
        <p class="muted">Se guarda solo después de cada respuesta. En otro dispositivo, entra en «Guardar en la nube» → «Ya tengo usuario».</p>
        ${credentials(p, false)}
        <p class="cloud-msg ${DermaCloud.state === "error" ? "err" : ""}">${esc(DermaCloud.state === "error" ? DermaCloud.error : CLOUD_LABELS[DermaCloud.state])}</p>
        <div class="cta-row"><button class="btn primary" type="button" data-sync>Sincronizar ahora</button><button class="btn" type="button" data-copy>Copiar usuario y clave</button>
        <button class="btn ghost" type="button" data-out>Desconectar este dispositivo</button></div>${msg}`;
      bindCredentials(box, p);
      box.querySelector("[data-sync]").onclick = async () => { await DermaCloud.sync(); renderCloud("connected"); };
      box.querySelector("[data-out]").onclick = () => {
        if (!confirm("Este dispositivo dejará de guardar en la nube. Tu progreso en la nube no se borra. ¿Seguir?")) return;
        DermaCloud.disconnect();
        renderCloud("home", { msg: "Desconectado. El progreso sigue guardado en este dispositivo." });
      };
    }
  }
  function credentials(p, visible) {
    return `<div class="creds">
      <label class="small-label">Usuario <input readonly value="${esc(p.code)}"></label>
      <label class="small-label">Clave <input readonly type="${visible ? "text" : "password"}" value="${esc(p.secret)}" data-secret></label>
      ${visible ? "" : `<button class="btn ghost" type="button" data-show>Mostrar clave</button>`}
    </div>`;
  }
  function bindCredentials(box, p) {
    box.querySelector("[data-copy]")?.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(`Usuario: ${p.code}\nClave: ${p.secret}`); toast("Copiados. Guárdalos en un sitio seguro."); }
      catch { toast("No se pudo copiar: selecciónalos a mano."); }
    });
    box.querySelector("[data-show]")?.addEventListener("click", e => { box.querySelector("[data-secret]").type = "text"; e.target.remove(); });
    box.querySelector("[data-close]")?.addEventListener("click", () => cloudDialog.close());
  }
  cloudDialog.querySelector("[data-dialog-close]").onclick = () => cloudDialog.close();
  cloudDialog.addEventListener("close", () => { if (state.view === "home") render(); });
  document.getElementById("cloudBtn").onclick = openCloud;

  let toastTimer = null;
  function toast(msg) {
    let el = document.getElementById("toast");
    if (!el) { el = document.createElement("div"); el.id = "toast"; el.className = "toast"; el.setAttribute("role", "status"); }
    const destino = document.fullscreenElement || document.body;
    if (el.parentNode !== destino) destino.appendChild(el);
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
  }
  // (25/11) Al terminar un tema en Navidad: Papá Noel se ríe con «Hou hou hou!» (Olentzero celebra con «Eguberri on!»)
  function finOwl() {
    if (!window.BUHO_NAVIDAD) return `<img class="sl-fin-owl" src="${buhoSrc("celebrando")}" alt="" draggable="false">`;
    const pn = window.BUHO_TRAJE === "papanoel";
    return `<div class="sl-fin-nav"><img class="sl-fin-owl" src="${buhoSrc(pn ? "jojojo" : "celebrando")}" alt="" draggable="false"><b class="nav-bocadillo">${pn ? "Hou hou hou!" : "Eguberri on!"}</b></div>`;
  }
  // (25/11) Hontza con chocolate y churros arriba de la portada del tema, en Navidad
  function navHola() {
    if (CFG.buhoAlternativo || !window.BUHO_NAVIDAD) return "";
    const pn = window.BUHO_TRAJE === "papanoel";
    const h = EU ? (pn ? "Txokolatea prest, ekin diezaiogun!" : "Txokolatea eta txurroak prest!") : "¡Chocolate con churros listo!";
    const t = EU ? (pn ? "Gaurko galderak zain daude. Hou hou hou!" : "Olentzerok ikatza ekarriko ez dizun, egin gaurko galderak.") : (pn ? "Las preguntas de hoy te esperan. ¡Hou hou hou!" : "Para que el Olentzero no te traiga carbón, haz las preguntas de hoy.");
    return `<section class="nav-hola enter"><img src="${buhoSrc("chocolate")}" alt="" draggable="false"><div><b>${h}</b><span>${t}</span></div></section>`;
  }
  function confetti() {
    if (window.BUHO_NAVIDAD && window.nieveNavidad) return nieveNavidad();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const colors = Object.values(COLORS);
    for (let i = 0; i < 60; i++) {
      const c = document.createElement("i");
      c.className = "confetti";
      c.style.left = `${Math.random() * 100}vw`;
      c.style.background = colors[i % colors.length];
      c.style.animationDuration = `${1.6 + Math.random() * 1.6}s`;
      c.style.animationDelay = `${Math.random() * .4}s`;
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 3800);
    }
  }
  const lightbox = document.getElementById("lightbox");
  function bindZoom() {
    app.querySelectorAll("[data-zoom]").forEach(img => img.onclick = () => {
      lightbox.querySelector("img").src = img.src;
      lightbox.hidden = false;
    });
  }
  lightbox.onclick = () => { lightbox.hidden = true; };

  document.addEventListener("keydown", e => {
    if (!lightbox.hidden && e.key === "Escape") { lightbox.hidden = true; return; }
    const typing = /INPUT|TEXTAREA/.test(document.activeElement?.tagName) && !document.activeElement.disabled;
    if (typing && !(e.key === "Enter")) return;
    if (keyHandler) keyHandler(e);
  });
  document.querySelector("[data-go=home]")?.addEventListener("click", () => setView({ view: "home" }));

  const autoBtn = document.getElementById("voiceAuto");
  const rateBtn = document.getElementById("voiceRate");
  const paintVoice = () => {
    autoBtn.classList.toggle("on", Voice.auto);
    autoBtn.setAttribute("aria-pressed", Voice.auto ? "true" : "false");
    autoBtn.textContent = Voice.auto ? "Sí" : "No";
    rateBtn.textContent = `${String(Voice.rate).replace(".", ",")}×`;
  };
  const voiceSel = document.getElementById("voicePick");
  if (Voice.available) {
    autoBtn.onclick = () => { Voice.toggleAuto(); paintVoice(); };
    rateBtn.onclick = () => { Voice.cycleRate(); paintVoice(); };
    voiceSel.onchange = () => Voice.setVoice(voiceSel.value);
    Voice.onVoices = () => {
      voiceSel.innerHTML = Voice.voices().map(v => `<option value="${esc(v.name)}" ${v.name === Voice.voiceName ? "selected" : ""}>${esc(v.name.replace(/\s*\(.*\)/, ""))} · ${v.lang.slice(3)}</option>`).join("");
    };
    paintVoice();
  } else {
    autoBtn.hidden = true;
    rateBtn.hidden = true;
    voiceSel.hidden = true;
  }

  const themeBtn = document.getElementById("themeBtn");
  const THEMES = ["light", "dark", "auto"];
  const THEME_LABEL = { auto: "🌓 Auto", dark: "🌙 Oscuro", light: "☀️ Claro" };
  let theme = "light";
  try { theme = localStorage.getItem("derma-theme") || "light"; } catch { /* sin almacenamiento */ }
  const paintTheme = () => {
    if (theme === "auto") delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = theme;
    themeBtn.textContent = THEME_LABEL[theme];
    const dark = theme === "dark" || (theme === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#11181f" : "#168078");
  };
  themeBtn.onclick = () => {
    theme = THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length];
    try { localStorage.setItem("derma-theme", theme); } catch { /* sin almacenamiento */ }
    paintTheme();
    if (state.view === "slides") setTimeout(() => drawMindmap(app), 50);
  };
  paintTheme();

  // ---------- Búho guía (primera visita) ----------
  // (13/11/2026) Búho pixel art de Ander (metodo/buho/)
  const BUHO_IMG = (p, blink) => `<span class="px-owl-wrap"><img class="px-owl-img" src="${buhoSrc(p)}" alt="" draggable="false">${blink && !CFG.buhoAlternativo && !window.BUHO_NAVIDAD ? `<img class="px-owl-img px-blink" src="/metodo/buho/buho-parpadeo.png" alt="" draggable="false">` : ""}</span>`;
  const OWL = BUHO_IMG("frente", true);
  // Guía (16/11/2026): foco que se desliza por la app, Hontza vuela a cada sitio y explica en dos líneas
  const TG = EU ? { skip: "Utzi", back: "Atzera", next: "Hurrengoa", go: "Goazen!", end: "Ekin!", aria: "Aplikazioaren gida" }
               : { skip: "Saltar", back: "Atrás", next: "Siguiente", go: "¡Vamos!", end: "¡A estudiar!", aria: "Guía de la app" };
  const PILL_EX = `<span class="pt-pill ex">📝 ${EU ? "Azterketan" : "Ha caído"}</span>`;
  const TOUR = EU ? [
    { p: "frente", k: "Gida azkarra", h: "Kaixo! Hontza naiz", t: "Minutu batean erakutsiko dizut aplikazioa. Erabili <b class=\"nw\">←&nbsp;→</b> geziak edo botoiak." },
    { s: ".subjects", p: "frente", k: "Irakasgaiak", h: "Aldatu irakasgaiz", t: "Bakoitzak <mark class=\"mk mk-d\">bere aurrerapena</mark> gordetzen du, erabiltzaile berarekin." },
    { s: ".tema-bar", p: "leyendo", k: "Gaiak", h: "Aukeratu gaia", t: "Marratxoa betetzen doa menderatzen duzunarekin. <mark class=\"mk mk-a\">∑ Gai guztiak</mark> atalak dena nahasten du, eta azterketa simulakroa ere badu." },
    { s: ".hero-tema", p: "frente", k: "Zure gaia", h: "Zenbat menderatzen duzu", t: "Zirkulua igotzen doa <mark class=\"mk mk-d\">hainbat aldiz asmatzen</mark> dituzun galderekin." },
    { s: ".cvh", p: "cartel", k: "Kasuak", h: "Azterketan erortzen diren kasuak", t: "Ahotsez kontatuta, <mark class=\"mk mk-c\">pistak koloretan</mark>, eta gero azterketako galderak." },
    { s: ".lx-card-home", p: "leyendo", k: "Ikusi", h: "Ikasgai animatua", t: "Gaia eszena laburretan, ahotsarekin eta <mark class=\"mk mk-t\">mugitzen diren eskemekin</mark>." },
    { s: ".slides-card.tone-read", p: "leyendo", k: "Irakurri", h: "Apunteak diapositibetan", t: `Argazkiekin eta koloretako azpimarrekin. ${PILL_EX} ikusten duzunean, sakatu: azterketako galdera hori egingo duzu.` },
    { s: ".step-card.tone-lilac", p: "pensando", k: "Taulak", h: "Gai osoa taula batean", t: "Gaixotasun bakoitza errenkada batean, bereizten duenarekin. Estali gelaxkak eta <mark class=\"mk mk-c\">bete buruz</mark>." },
    { s: ".step-card.tone-mint", p: "leyendo", k: "Fitxak", h: "Gaixotasun bakoitzaren funtsa", t: "Blokez bloke, bere <mark class=\"mk mk-d\">logikarekin</mark> eta argazkiarekin." },
    { s: ".step-card.tone-amber", p: "pensando", k: "Galderak", h: "Entrenatu", t: "Testa, notadun azterketa, argazkiak eta kasuak. <mark class=\"mk mk-g\">Huts egiten duzuna</mark> lehenago itzultzen da." },
    { s: ".mb-card", p: "pensando", k: "Gehigarria", h: "Mapa mentala eta hontza", t: "Marraztu mapa adarrez adar, eta gero <mark class=\"mk mk-c\">kontatu niri gaia</mark>: zer falta zaizun esango dizut." },
    { s: ".datos-card", p: "leyendo", k: "Nire datuak", h: "Zure zerrenda propioa", t: "Hautatu esaldi bat apunteetan, eta <mark class=\"mk mk-a\">zuk aukeratzen duzun egunean</mark> galdetuko dizut." },
    { s: ".gv-btn", p: "frente", k: "Ikuspegi orokorra", h: "Zure eguna begirada batean", t: "Eguneko errepasoa, puntu ahulak, bolada eta azterketaren data." },
    { s: "#dayStreak", u: "#streak", p: "celebrando", k: "Helburua eta bolada", h: "🎯 Gaur · 🔥 egun jarraian", t: "Pastilla betetzen doa <mark class=\"mk mk-a\">eguneko helburura</mark> iritsi arte." },
    { s: ".nv-hdr", p: "frente", k: "Berriak", h: "Aplikazioko berritasunak", t: "Hemen agertzen da gauza berri bakoitza. Eta <b>Iradokizunak</b> atalean eska iezadazu falta dena." },
    { s: "#cloudBtn", p: "frente", k: "Zure erabiltzailea", h: "Zure aurrerapena, hodeian", t: "Sartu zure erabiltzaile eta PINarekin beste gailu batean, eta <mark class=\"mk mk-d\">utzi zenuen tokitik</mark> jarraituko duzu." },
    { p: "celebrando", k: "Prest!", h: "Ekin ikasteari!", t: "Berriro ikusi nahi banauzu: zure abatarra, goian eskuinean, eta gero <b>🦉</b>." }
  ] : [
    { p: "frente", k: "Guía rápida", h: "¡Hola! Soy Hontza", t: "Te enseño la app en un minuto. Usa las flechas <b class=\"nw\">←&nbsp;→</b> o los botones." },
    { s: ".subjects", p: "frente", k: "Asignaturas", h: "Cambia de asignatura", t: "Cada una guarda <mark class=\"mk mk-d\">su propio progreso</mark>, con el mismo usuario." },
    { s: ".tema-bar", p: "leyendo", k: "Temas", h: "Elige el tema", t: "La rayita se llena con lo que dominas. <mark class=\"mk mk-a\">∑ Todos los temas</mark> los mezcla y tiene el simulacro de examen." },
    { s: ".hero-tema", p: "frente", k: "Tu tema", h: "Cuánto lo dominas", t: "El círculo sube con las preguntas que <mark class=\"mk mk-d\">aciertas varias veces</mark>." },
    { s: ".cvh", p: "cartel", k: "Casos", h: "Casos que caen", t: "Narrados en voz alta, con <mark class=\"mk mk-c\">las pistas por colores</mark> y después preguntas de examen." },
    { s: ".lx-card-home", p: "leyendo", k: "Ver", h: "Lección animada", t: "El tema en escenas cortas, con voz y <mark class=\"mk mk-t\">esquemas que se mueven</mark>." },
    { s: ".slides-card.tone-read", p: "leyendo", k: "Leer", h: "Los apuntes en diapositivas", t: `Con fotos y subrayado por colores. Donde veas ${PILL_EX}, púlsalo y haces esa pregunta del examen.` },
    { s: ".step-card.tone-lilac", p: "pensando", k: "Tablas", h: "Todo el tema en una tabla", t: "Cada enfermedad en una fila, con lo que la distingue. Tapa casillas y <mark class=\"mk mk-c\">rellénalas de memoria</mark>." },
    { s: ".step-card.tone-mint", p: "leyendo", k: "Fichas", h: "Lo esencial de cada enfermedad", t: "Bloque a bloque, con su <mark class=\"mk mk-d\">lógica</mark> y su foto." },
    { s: ".step-card.tone-amber", p: "pensando", k: "Preguntas", h: "Entrénate", t: "Test, examen con nota, fotos y casos. <mark class=\"mk mk-g\">Lo que fallas</mark> vuelve antes." },
    { s: ".mb-card", p: "pensando", k: "Extra", h: "Mapa mental y búho", t: "Dibuja el mapa rama a rama y luego <mark class=\"mk mk-c\">cuéntame el tema</mark>: te digo qué te falta." },
    { s: ".datos-card", p: "leyendo", k: "Mis datos", h: "Tu propia lista", t: `Selecciona una frase en los apuntes (p. ej. «${esc(CFG.datoEjemplo || "Behçet → HLA-B51")}») y te la pregunto <mark class="mk mk-a">el día que elijas</mark>.` },
    { s: ".gv-btn", p: "frente", k: "Vista global", h: "Tu día de un vistazo", t: "El repaso del día, tus puntos débiles, la racha y la fecha del examen." },
    { s: "#dayStreak", u: "#streak", p: "celebrando", k: "Meta y racha", h: "🎯 Hoy · 🔥 días seguidos", t: "La pastilla se llena hasta tu <mark class=\"mk mk-a\">meta diaria</mark>." },
    { s: ".nv-hdr", p: "frente", k: "Novedades", h: "Lo nuevo de la app", t: "Aquí sale cada cosa nueva. Y en <b>Sugerencias</b> me pides lo que eches en falta." },
    { s: "#cloudBtn", p: "frente", k: "Tu usuario", h: "Tu progreso, en la nube", t: "Entra con tu usuario y PIN en otro dispositivo y sigues <mark class=\"mk mk-d\">donde lo dejaste</mark>." },
    { p: "celebrando", k: "¡Listo!", h: "¡A estudiar!", t: "Para volver a verme: tu avatar, arriba a la derecha, y luego <b>🦉</b>." }
  ];
  let tour = null;
  const tourVisible = sel => { const el = sel && document.querySelector(sel); return el && el.offsetParent !== null && el.getBoundingClientRect().width > 0 ? el : null; };
  function endTour() {
    if (!tour) return;
    const t = tour; tour = null;
    t.el.classList.add("out"); setTimeout(() => t.el.remove(), 320);
    window.removeEventListener("keydown", t.key, true); window.removeEventListener("resize", t.place); window.removeEventListener("scroll", t.place, true);
    try { localStorage.setItem("estudio-tour-v2", "1"); } catch { /* sin almacenamiento */ }
  }
  function tourPlace() {
    if (!tour) return;
    const vw = innerWidth, vh = innerHeight, spot = tour.el.querySelector(".tg-spot"), unit = tour.el.querySelector(".tg-unit");
    const w = Math.min(410, vw - 24), h = unit.offsetHeight;
    unit.style.width = `${w}px`;
    const t = tour.target;
    if (!t) {
      Object.assign(spot.style, { left: `${vw / 2}px`, top: `${vh / 2}px`, width: "0px", height: "0px" });
      Object.assign(unit.style, { left: `${(vw - w) / 2}px`, top: `${Math.max(12, (vh - h) / 2)}px` });
      return;
    }
    let r = t.getBoundingClientRect();
    const u = tour.extra?.getBoundingClientRect();  // dos piezas juntas (🎯 hoy + 🔥 racha)
    if (u) r = { left: Math.min(r.left, u.left), top: Math.min(r.top, u.top), right: Math.max(r.right, u.right), bottom: Math.max(r.bottom, u.bottom) };
    const pad = 8;
    const s = { l: Math.max(4, r.left - pad), t: Math.max(4, r.top - pad), r: Math.min(vw - 4, r.right + pad), b: Math.min(vh - 4, r.bottom + pad) };
    Object.assign(spot.style, { left: `${s.l}px`, top: `${s.t}px`, width: `${Math.max(0, s.r - s.l)}px`, height: `${Math.max(0, s.b - s.t)}px` });
    let top = s.b + 14 + h < vh ? s.b + 14 : s.t - 14 - h > 0 ? s.t - 14 - h : vh - h - 14;
    const left = vw < 640 ? 12 : Math.min(Math.max(12, s.l), vw - w - 12);
    Object.assign(unit.style, { left: `${left}px`, top: `${Math.max(12, top)}px` });
  }
  function tourStep(i, dir = 1) {
    while (i > 0 && i < TOUR.length && TOUR[i].s && !tourVisible(TOUR[i].s)) i += dir;
    if (i < 0) i = 0;
    if (i >= TOUR.length) return endTour();
    if (!tour) {
      const el = document.createElement("div");
      el.className = "tg";
      el.innerHTML = `<div class="tg-spot"></div><div class="tg-unit"><div class="tg-owl" data-owl></div><div class="tg-card" role="dialog" aria-label="${TG.aria}" data-card></div></div>`;
      document.body.appendChild(el);
      tour = { el, i: 0, target: null, place: () => tourPlace() };
      tour.key = e => {
        if (e.key === "Tab") return;
        e.stopImmediatePropagation();
        if (e.key === "Escape") { e.preventDefault(); endTour(); }
        else if (e.key === "ArrowRight" || e.key === "Enter") { e.preventDefault(); tourStep(tour.i + 1, 1); }
        else if (e.key === "ArrowLeft") { e.preventDefault(); tourStep(tour.i - 1, -1); }
      };
      window.addEventListener("keydown", tour.key, true);
      window.addEventListener("resize", tour.place);
      window.addEventListener("scroll", tour.place, true);
      el.addEventListener("click", e => {
        if (e.target.closest("[data-tg-skip]")) return endTour();
        if (e.target.closest("[data-tg-next]")) return tourStep(tour.i + 1, 1);
        if (e.target.closest("[data-tg-back]")) return tourStep(tour.i - 1, -1);
      });
    }
    const S = TOUR[i], last = i === TOUR.length - 1, moved = tour.i !== i;
    tour.i = i;
    tour.target = S.s ? tourVisible(S.s) : null;
    tour.extra = S.u ? tourVisible(S.u) : null;
    const owl = tour.el.querySelector("[data-owl]");
    owl.innerHTML = BUHO_IMG(S.p, S.p === "frente");
    if (moved) { owl.classList.remove("fly"); void owl.offsetWidth; owl.classList.add("fly"); }
    tour.el.querySelector("[data-card]").innerHTML = `<div class="tg-k"><span>${S.k}</span><small>${i + 1}/${TOUR.length}</small></div>
      <h3>${S.h}</h3><p>${S.t}</p>
      <div class="tg-bar"><i style="width:${((i + 1) / TOUR.length * 100).toFixed(1)}%"></i></div>
      <div class="tg-nav">${last ? "" : `<button type="button" class="tg-skip" data-tg-skip>${TG.skip}</button>`}
        ${i > 0 ? `<button type="button" class="tg-back" data-tg-back aria-label="${TG.back}">←</button>` : ""}
        <button type="button" class="tg-next" data-tg-next>${i === 0 ? TG.go : last ? TG.end : `${TG.next} →`}</button></div>`;
    tour.el.classList.toggle("free", !tour.target);
    if (tour.target) {
      const tall = tour.target.offsetHeight > innerHeight * 0.55;
      tour.target.scrollIntoView({ behavior: "smooth", block: tall ? "start" : "center" });
      [0, 200, 450, 700].forEach(ms => setTimeout(tourPlace, ms));
    } else tourPlace();
    tour.el.querySelector("[data-tg-next]").focus({ preventScroll: true });
  }
  function startTour() { if (state.view !== "home") setView({ view: "home" }); setTimeout(() => tourStep(0), 120); }
  function maybeTour() {
    if (CFG.noTour || !temas.length) return; // asignatura «Laster»: no hay nada que enseñar
    let seen = false;
    try { seen = localStorage.getItem("estudio-tour-v2") === "1"; } catch { seen = true; }
    if (!seen && state.view === "home") setTimeout(startTour, 500);
  }
  // #guia (botón de una novedad o enlace directo): abre la guía
  const openGuiaHash = () => { if (location.hash !== "#guia") return; history.replaceState(null, "", location.pathname + location.search); setTimeout(startTour, 600); };
  setTimeout(openGuiaHash, 0);
  window.addEventListener("hashchange", openGuiaHash);
  const guideBtn = document.createElement("button");
  guideBtn.className = "tool icon-btn"; guideBtn.type = "button"; guideBtn.textContent = "🦉"; guideBtn.title = "Ver la guía de la app"; guideBtn.setAttribute("aria-label", "Guía");
  guideBtn.onclick = startTour;

  // ---------- Buzón: sugerencias, peticiones y fallos (van en el progreso del usuario, que se sincroniza con la nube) ----------
  const SUG = EU ? {
    kick: "Postontzia", h: "Zer falta zaio aplikazioari?",
    lead: "Ideia bat, nahi duzun gai bat, zerbait gaizki dabilela… Aplikazioa egiten duenari iristen zaio zuzenean, eta mezu guztiak irakurtzen dira.",
    tipos: { idea: ["💡", "Ideia", "Adib.: taulak inprimatu ahal izatea", "Zerbait hobetzeko"], pide: ["🙋", "Eskaera", "Adib.: Kirurgiako 26. gaia igo, edo kasu kliniko gehiago", "Gai bat, galdera gehiago…"], fallo: ["🐞", "Akatsa", "Adib.: 8. gaian, 12. diapositibako argazkia ez da kargatzen", "Zerbait ez dabil ondo"] },
    send: "Bidali", sent: "Jasota, eskerrik asko!", mine: "Zure mezuak", empty: "Idatzi zerbait lehenik.", login: "Bidaltzeko, sartu zure erabiltzailearekin (goian, «Gorde hodeian»).", btn: "Iradokizunak"
  } : {
    kick: "Buzón", h: "¿Qué le falta a la app?",
    lead: "Una idea, un tema que quieres, algo que falla… Llega directo a quien hace la app, y se leen todos los mensajes.",
    tipos: { idea: ["💡", "Idea", "Ej.: que las tablas se puedan imprimir", "Algo para mejorar"], pide: ["🙋", "Pedir algo", "Ej.: sube el tema que falta de Kirurgia, o más casos clínicos", "Un tema, más preguntas…"], fallo: ["🐞", "Algo falla", "Ej.: en el tema 8, la foto de la diapositiva 12 no carga", "Algo no va bien"] },
    send: "Enviar", sent: "¡Recibido, gracias!", mine: "Tus mensajes", empty: "Escribe algo primero.", login: "Para enviarla, entra con tu usuario (arriba, «Guardar en la nube»).", btn: "Sugerencias"
  };
  function openSugerencias() {
    let dlg = document.getElementById("sugDialog");
    if (!dlg) { dlg = document.createElement("dialog"); dlg.id = "sugDialog"; dlg.className = "cloud-dialog sug-dialog"; dlg.setAttribute("aria-label", SUG.h); document.body.appendChild(dlg); }
    let tipo = "idea";
    const fecha = t => new Date(t).toLocaleDateString(EU ? "eu" : "es", { day: "numeric", month: "short" });
    const paint = () => {
      const mine = (progress.sugerencias || []).slice().sort((a, b) => b.t - a.t);
      const ICO = { idea: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1.1 2V16h5v-.2c.1-.8.5-1.5 1.1-2A6 6 0 0 0 12 3z"/>', pide: '<path d="M12 5v14M5 12h14"/>', fallo: '<path d="M8 8a4 4 0 1 1 8 0v1H8z"/><rect x="7" y="9" width="10" height="10" rx="5"/><path d="M12 9v10M4 13h3M17 13h3M5 8l2.5 2M19 8l-2.5 2M5 19l2.5-2M19 19l-2.5-2"/>' };
      const svg = k => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k] || ICO.idea}</svg>`;
      const POSE = { idea: "leyendo", pide: "frente", fallo: "pensando" };
      dlg.innerHTML = `<header class="sug-head"><button class="sug-x" type="button" data-x aria-label="${EU ? "Itxi" : "Cerrar"}">×</button>
          <div><span class="sug-kick">${SUG.kick}</span><h2>${SUG.h}</h2><p>${SUG.lead}</p></div>
          <span class="sug-owl" data-owl>${BUHO_IMG(POSE[tipo])}</span></header>
        <div class="sug-body sug-${tipo}" data-body>
          <div class="sug-tipos" role="radiogroup">${Object.entries(SUG.tipos).map(([k, [, l, , d]]) => `<button type="button" role="radio" aria-checked="${k === tipo}" class="sug-tipo sug-${k}" data-tipo="${k}"><i>${svg(k)}</i><b>${l}</b><small>${d}</small></button>`).join("")}</div>
          <label class="sug-note"><textarea class="sug-txt" rows="5" maxlength="1500" placeholder="${esc(SUG.tipos[tipo][2])}"></textarea><span class="sug-bar"><i data-bar></i></span></label>
          <div class="sug-act"><span class="sug-n">0 / 1500</span><button class="sug-send" type="button" data-send ${hasUser() ? "" : "disabled"}>${SUG.send}<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12 20 4l-4 16-4-7z"/><path d="m12 13 8-9"/></svg></button></div>
          ${hasUser() ? "" : `<p class="sug-login">${SUG.login}</p>`}
          ${mine.length ? `<div class="sug-mine"><h3>${SUG.mine}</h3><ul>${mine.slice(0, 8).map(s => `<li class="sug-${esc(s.tipo)}"><span class="sug-chip">${svg(s.tipo)}${fecha(s.t)}</span><span>${esc(s.txt)}</span></li>`).join("")}</ul></div>` : ""}
        </div>`;
      const ta = dlg.querySelector(".sug-txt"), n = dlg.querySelector(".sug-n");
      const bar = dlg.querySelector("[data-bar]");
      ta.oninput = () => { n.textContent = `${ta.value.length} / 1500`; bar.style.width = `${Math.min(100, ta.value.length / 15)}%`; };
      dlg.querySelectorAll("[data-tipo]").forEach(b => b.onclick = () => {
        tipo = b.dataset.tipo;
        dlg.querySelectorAll("[data-tipo]").forEach(x => x.setAttribute("aria-checked", String(x === b)));
        dlg.querySelector("[data-body]").className = `sug-body sug-${tipo}`;
        dlg.querySelector("[data-owl]").innerHTML = BUHO_IMG(POSE[tipo]);
        ta.placeholder = SUG.tipos[tipo][2]; ta.focus();
      });
      dlg.querySelector("[data-x]").onclick = () => dlg.close();
      dlg.querySelector("[data-send]").onclick = () => {
        const txt = ta.value.trim();
        if (!txt) { toast(SUG.empty); ta.focus(); return; }
        progress.sugerencias = [...(progress.sugerencias || []), { t: Date.now(), tipo, txt: txt.slice(0, 1500), asig: SUBJECT, tema: state.temaId || "" }].slice(-50);
        save();
        dlg.close();
        toast(SUG.sent);
      };
      setTimeout(() => ta.focus(), 50);
    };
    paint();
    if (!dlg.open) dlg.showModal();
  }
  const sugBtn = document.createElement("button");
  sugBtn.className = "tool sug-btn"; sugBtn.type = "button"; sugBtn.title = SUG.h;
  sugBtn.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1.1 2V16h5v-.2c.1-.8.5-1.5 1.1-2A6 6 0 0 0 12 3z"/></svg><span class="sug-btn-txt">${SUG.btn}</span>`;
  sugBtn.onclick = openSugerencias;
  window.ESTUDIO.openSugerencias = () => { openSugerencias(); return true; };

  // ---------- Cabecera derecha: 🔥 racha · 🎯 hoy · 🦉 · ⚙ ajustes · avatar ----------
  const topRight = document.querySelector(".top-right");
  if (topRight) {
    const fireEl = document.createElement("span");
    fireEl.className = "hdr-pill hdr-fire"; fireEl.id = "dayStreak"; fireEl.title = "Días seguidos cumpliendo la meta";
    const dailyEl = document.getElementById("streak");
    dailyEl.classList.add("hdr-pill", "hdr-goal");
    const setWrap = document.createElement("span");
    setWrap.className = "set-wrap";
    setWrap.innerHTML = `<button class="tool icon-btn" id="setBtn" type="button" title="Ajustes" aria-label="Ajustes" aria-haspopup="true" aria-expanded="false"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.3 4.3c.4-1.7 2.9-1.7 3.4 0a1.7 1.7 0 0 0 2.6 1.1c1.5-.9 3.3.8 2.4 2.4a1.7 1.7 0 0 0 1 2.5c1.8.5 1.8 3 0 3.5a1.7 1.7 0 0 0-1 2.6c.9 1.5-.9 3.3-2.4 2.4a1.7 1.7 0 0 0-2.6 1c-.5 1.8-3 1.8-3.4 0a1.7 1.7 0 0 0-2.6-1c-1.5.9-3.3-.9-2.4-2.4a1.7 1.7 0 0 0-1-2.6c-1.8-.4-1.8-3 0-3.4a1.7 1.7 0 0 0 1-2.6c-.9-1.6.9-3.3 2.4-2.4a1.7 1.7 0 0 0 2.6-1.1z"/><circle cx="12" cy="12" r="3"/></svg></button>
      <div class="set-pop" role="dialog" aria-label="Ajustes" hidden>
        <div class="set-row set-cloud"><span data-cloud-name>${CFG.standalone ? "EnbrioAtlaseko kontua" : EU ? "Hodeia" : "Nube"}</span><button class="tool" type="button" data-cloud-open>${EU ? "Ireki" : "Abrir"}</button></div>
        <div class="set-row"><span>Tema</span><span class="set-slot" data-slot="theme"></span></div>
        <div class="set-row" data-voice><span>Leer fichas solas</span><span class="set-slot" data-slot="auto"></span></div>
        <div class="set-row" data-voice><span>Voz</span><span class="set-slot" data-slot="voice"></span></div>
        <div class="set-row set-guide"><span>Guía de la app</span><button class="tool" type="button" data-guide>🦉 Verla</button></div>
        <div class="set-row set-guide"><span>${SUG.btn}</span><button class="tool" type="button" data-sug>💡 ${EU ? "Idatzi" : "Escribir"}</button></div>
      </div>`;
    const pop = setWrap.querySelector(".set-pop"), setBtn = setWrap.querySelector("#setBtn");
    pop.querySelector("[data-slot=theme]").append(themeBtn);
    pop.querySelector("[data-slot=auto]").append(autoBtn);
    pop.querySelector("[data-slot=voice]").append(voiceSel, rateBtn);
    autoBtn.classList.add("switch");
    pop.querySelector("[data-guide]").onclick = () => { closePop(); startTour(); };
    pop.querySelector("[data-sug]").onclick = () => { closePop(); openSugerencias(); };
    pop.querySelector("[data-cloud-open]").onclick = () => { closePop(); openCloud(); };
    pop.querySelectorAll("[data-voice]").forEach(r => { r.hidden = !Voice.available; });
    const closePop = () => { pop.hidden = true; setBtn.setAttribute("aria-expanded", "false"); };
    // Desde el 12/11 el menú se abre desde el avatar (nube, ajustes, guía e iradokizunak juntos)
    const cloudEl = document.getElementById("cloudBtn");
    setBtn.hidden = true;
    setBtn.onclick = cloudEl.onclick = e => {
      e.stopPropagation();
      if (!pop.hidden) return closePop();
      const u = window.DermaCloud?.profile?.user;
      pop.querySelector("[data-cloud-name]").textContent = CFG.standalone ? "EnbrioAtlaseko kontua" : u ? `${u} · ${cloudEl.title.split(" · ")[1] || (EU ? "hodeian" : "en la nube")}` : (EU ? "Hodeia" : "Nube");
      const r = cloudEl.getBoundingClientRect();
      pop.style.top = `${Math.round(r.bottom + 8)}px`;
      pop.style.right = `${Math.max(8, Math.round(innerWidth - r.right))}px`;
      pop.hidden = false; setBtn.setAttribute("aria-expanded", "true");
    };
    document.addEventListener("click", e => { if (!pop.hidden && !setWrap.contains(e.target)) closePop(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !pop.hidden) closePop(); });
    addEventListener("scroll", () => { if (!pop.hidden) closePop(); }, { passive: true });
    const todayEl = document.createElement("span");
    todayEl.className = "hdr-today";
    todayEl.append(dailyEl, fireEl);
    setWrap.append(cloudEl);
    // (13/11/2026) Iradokizunak vuelve a la cabecera, dentro de la cápsula de herramientas
    // La casa y su saldo viven en Derma. Desde las demás asignaturas se abre la misma casa.
    if (!CFG.standalone) topRight.append(sugBtn);
    const casaAqui = !!window.ESTUDIO?.ander;
    if (casaAqui || (PAG && !CFG.standalone)) {
      const casaBtn = document.createElement(casaAqui ? "button" : "a");
      const casaNombre = EU ? "Hontzaren etxea" : "La casa de Hontza";
      casaBtn.className = "tool casa-hdr";
      casaBtn.setAttribute("aria-label", casaNombre);
      casaBtn.innerHTML = `<svg class="casa-hdr-ico" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11.2 12 4l9 7.2"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5.2h4V20"/><path d="M16.5 6.3V3.8h2v4.1"/></svg>`;
      if (casaAqui) {
        casaBtn.type = "button";
        casaBtn.title = casaNombre;
        casaBtn.insertAdjacentHTML("beforeend", `<span class="casa-hdr-m">${MONEDA}<b data-casa-n>${casaMonedas()}</b></span>`);
        casaBtn.onclick = () => {
          if (state.view === "casa") return;
          setView({ view: "casa", casaFrom: state.view, casaNuevo: null });
          if (app.querySelector(".casa-full") && navigator.userActivation?.isActive && !document.fullscreenElement && document.fullscreenEnabled) app.requestFullscreen().catch(() => {});
        };
      } else {
        casaBtn.href = "/metodo/?casa=1";
        casaBtn.target = "_blank";
        casaBtn.rel = "noopener";
        casaBtn.title = `${casaNombre} · ${EU ? "Beste fitxa batean" : "Se abre en otra pestaña"}`;
      }
      topRight.append(casaBtn);
      if (casaAqui) {
        casaEntra(); setTimeout(casaEntra, 4000); // al entrar (y otra vez cuando ya ha llegado el usuario de la nube)
        if (/[?&]casa=1/.test(location.search)) { // desde el vídeo de la casa en otra asignatura: en cuanto no haya pantalla de usuario ni diálogos
          let n = 0; const t = setInterval(() => { if (++n > 60) return clearInterval(t); if (!document.querySelector("section.account, dialog[open]") && hasUser()) { clearInterval(t); casaBtn.click(); } }, 400);
        }
      }
    }
    topRight.append(todayEl, setWrap);
  }
  const progBtn = document.createElement("button");
  progBtn.className = "gv-btn"; progBtn.type = "button"; progBtn.title = "Vista global: lecturas, agenda y progreso de la asignatura";
  progBtn.innerHTML = `${ico("chart")}<span class="gv-btn-txt">${EU ? "Ikuspegi orokorra" : "Vista global"}</span>`;
  progBtn.onclick = () => setView({ view: "progress" });
  document.querySelector(".brand")?.after(progBtn);
  // Enlaces extra de la asignatura (p. ej. el simulador 3D de ORL)
  for (const x of [...(CFG.extraNav || [])].reverse()) {
    const a = document.createElement("a");
    a.className = "gv-btn gv-3d"; a.href = x.href; a.title = x.title || x.label; a.setAttribute("aria-label", x.label);
    a.innerHTML = `${/3d/i.test(x.label) ? ico("cube") : `<span aria-hidden="true">${x.ico || "↗"}</span>`}<span class="gv-btn-txt">${x.label}</span>`;
    progBtn.after(a);
  }
  // La barra de temas se pega justo debajo de la cabecera, mida lo que mida (en el móvil son dos filas)
  const topBar = document.querySelector(".top");
  if (topBar && window.ResizeObserver) new ResizeObserver(() => document.documentElement.style.setProperty("--top-h", `${topBar.offsetHeight}px`)).observe(topBar);
  // (16/11/2026) Cabecera en una sola fila: se pliegan textos a iconos, de uno en uno, solo mientras no quepa
  if (topBar) {
    const FIT = ["fit1", "fit2", "fit3", "fit4", "fit5"];
    const fitTop = () => {
      topBar.classList.remove(...FIT);
      if (innerWidth < 1000) return;
      const over = () => topBar.scrollWidth > topBar.clientWidth + 1 || topBar.lastElementChild.getBoundingClientRect().right > topBar.getBoundingClientRect().right - parseFloat(getComputedStyle(topBar).paddingRight) + 1;
      for (let k = 0; k < FIT.length && over(); k++) FIT.slice(0, k + 1).forEach(c => topBar.classList.add(c));
    };
    let fitRaf = 0;
    const fitLater = () => { cancelAnimationFrame(fitRaf); fitRaf = requestAnimationFrame(fitTop); };
    addEventListener("resize", fitLater);
    document.fonts?.ready.then(fitLater);
    new MutationObserver(fitLater).observe(topBar.querySelector(".top-right") || topBar, { childList: true, subtree: true, characterData: true });
    fitLater();
  }
  document.querySelectorAll(".subjects a").forEach(a => a.addEventListener("click", () => { try { sessionStorage.setItem("estudio-asig", "1"); } catch { /* sin almacenamiento */ } }));
  document.querySelector(".brand")?.addEventListener("dblclick", () => setView({ view: "subjects" }));

  updateDaily(false);
  render();
  maybeTour();
  // #asistidos (botón del aviso de novedad): abre directamente los casos asistidos de todos los temas
  const openAsistHash = () => {
    if (location.hash !== "#asistidos" || !hasUser()) return;
    try { sessionStorage.setItem("estudio-asig", "1"); } catch { /* sin almacenamiento */ }
    history.replaceState(null, "", location.pathname + location.search);
    startCasos(temas, "todos");
  };
  openAsistHash();
  window.addEventListener("hashchange", openAsistHash);
  // #dificil (botón del aviso de novedad): Modo difícil de todos los temas
  const openDificilHash = () => {
    if (location.hash !== "#dificil" || !hasUser()) return;
    try { sessionStorage.setItem("estudio-asig", "1"); } catch { /* sin almacenamiento */ }
    history.replaceState(null, "", location.pathname + location.search);
    startSession(temaById(state.temaId) || temas[0], null, "dificil", null, true);
    if (state.view === "question") state.session.from = "todos";
  };
  openDificilHash();
  window.addEventListener("hashchange", openDificilHash);
  // #leccion-demo (botón «Ver vídeo» de la novedad, si la novedad no pudo abrirlo directamente)
  const openLecDemoHash = () => {
    if (location.hash !== "#leccion-demo") return;
    if (window.ESTUDIO.extrasListos === false) return addEventListener("estudio-extras", openLecDemoHash, { once: true });  // la lección aún viene de camino
    history.replaceState(null, "", location.pathname + location.search);
    demoLeccion();
  };
  openLecDemoHash();
  window.addEventListener("hashchange", openLecDemoHash);
  // #tema-<id> (botón de una novedad): abre la portada de ese tema
  const openTemaHash = () => {
    const t = location.hash.startsWith("#tema-") && temaById(location.hash.slice(6));
    if (!t) return;
    if (!CFG.standalone) history.replaceState(null, "", location.pathname + location.search);
    try { localStorage.setItem(KEY("tema"), t.id); } catch { /* sin almacenamiento */ }
    setView({ view: "home", temaId: t.id });
  };
  openTemaHash();
  window.addEventListener("hashchange", openTemaHash);
  // #sugerencias (botón de la novedad): abre el buzón
  const openSugHash = () => {
    if (location.hash !== "#sugerencias") return;
    history.replaceState(null, "", location.pathname + location.search);
    openSugerencias();
  };
  openSugHash();
  window.addEventListener("hashchange", openSugHash);
  if (window.DermaCloud) {
    DermaCloud.init({
      snapshot: () => progress,
      merge: mergeRemote,
      onStatus: st => { paintCloud(st); if (st === "error" && state.view !== "question") toast("No se pudo guardar en la nube; se reintentará."); }
    });
  } else if (!CFG.standalone) {
    document.getElementById("cloudBtn").hidden = true;
  }
  // (17/11/2026) extras cargados por detrás (cargarExtras en estudio-core.js): repintar la portada para que salgan
  // la lección animada, el mapa y el búho, la versión al grano y el caso del día. Fuera de la portada no se toca nada.
  addEventListener("estudio-extras", () => {
    if (state.view !== "home" || document.querySelector("dialog[open], body > .tp-ov, body > .cv, body > .cvhub-ov, body > .cd-ov, body > .lx, body > .gr, [class^=bl-]") || document.documentElement.classList.contains("lx-open")) return;
    const y = scrollY;
    render();
    scrollTo(0, y);
  });
  // (12/11/2026) velocidad: el coloreado de términos de toda la asignatura se prepara en un rato libre al abrir,
  // no al pasar la primera diapositiva (mismos datos: todos los temas ya están cargados)
  (window.requestIdleCallback || (f => setTimeout(f, 1500)))(() => { try { extraMarks(); } catch { /* se hará al pintar */ } }, { timeout: 5000 });
  // resumen de lecturas para la Vista global de las demás asignaturas
  (window.requestIdleCallback || (f => setTimeout(f, 2500)))(() => saveLect(), { timeout: 8000 });
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") saveLect(); });
})();
