(() => {
  const subject = {
    id: "med1-anatomia",
    curso: 1,
    name: "Giza Anatomia I",
    short: "Anatomia I",
    sub: "Enbriologia · 22 gai · irudiak eta aurreko azterketak",
    href: "/med1-anatomia/index.html",
    dot: "A",
    color: "#206879",
    lang: "eu",
    store: "med1-anatomia-fichas-v1",
    examenes: [
      { fecha: "2026-12-14", t: "ordinaria" },
      { fecha: "2027-01-19", t: "extra" },
    ],
  };

  // The study engine uses this catalog for its course progress and exam views.
  window.CURSOS = {
    pagina: subject,
    cursos: { 1: { n: "1.º" } },
    de: curso => curso === 1 ? [subject] : [],
    get: id => id === subject.id ? subject : null,
    kicker: () => "Medikuntza · 1. maila",
    miCurso: () => subject.curso,
    primerStore: () => subject.store,
    examenes: course => course?.examenes ?? [],
    config: (id, extra) => ({
      subject: subject.name,
      prefix: id,
      store: subject.store,
      kasuLabel: ["Kasu klinikoa", "Kasu klinikoak"],
      ...extra,
    }),
  };
})();
