"""Rebuild topic-level counts locally. Input transcripts never go to public/."""

import json
import re
import unicodedata
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "content" / "azterketa"

# Word starts allow Basque case endings. Separate related structures when
# a lecturer may use the contrast to distinguish nearby arrows.
TERMS = {
    1: [
        ("Obozitoa", "obozit"),
        ("Gune peluzidoa", "peluzid"),
        ("Morula", "morula"),
        ("Blastozistoa", "blastozist"),
        ("Enbrioblastoa", "enbrioblast"),
        ("Trofoblastoa", "trofoblast"),
        ("Anpulua", "anpulu"),
    ],
    2: [
        ("Epiblastoa", "epiblast"),
        ("Hipoblastoa", "hipoblast"),
        ("Amnioa", "amnio"),
        ("Bitelo-zakua", "bitelo"),
        ("Zitotrofoblastoa", "zitotrofoblast"),
        ("Sintzitiotrofoblastoa", "sintzitiotrofoblast"),
        ("Koriona", "korion"),
    ],
    3: [
        ("Lerro primitiboa", "lerro primitib"),
        ("Notokorda", "notokord"),
        ("Epiblastoa", "epiblast"),
        ("Mintz orofaringeoa", "orofaringeo"),
        ("Biloxkak", "bilo[sx]k"),
        ("Koriona", "korion"),
    ],
    4: [
        ("Tolespena", "toles"),
        ("Somitak", "somit[ae]"),
        ("Hodi neurala", "hodi neural"),
        ("Bitelo-zakua", "bitelo"),
        ("Hodi onfalomesenterikoa", "hodi onfalomesenter|onfalomesenteriko hodi"),
        ("Alantoidea", "alantoid"),
        ("Aurreko hestea", "aurreko heste"),
        ("Atzeko hestea", "atzeko heste"),
    ],
    5: [
        ("Somitak", "somit[ae]"),
        ("Luzera zefalokaudala", "zefalo ?kaudal"),
        ("Pisua", "pisu"),
        ("Zilborra", "zilbor"),
        ("Hernia", "hernia"),
    ],
    6: [
        ("Koriona", "korion"),
        ("Dezidua", "dezidu"),
        ("Biloxkak", "bilo[sx]k"),
        ("Kotiledoiak", "kotiledoi"),
        ("Zilborrestea", "zilborreste|zilbor(?:reko)? heste"),
        ("Zilbor-eraztuna", "zilbor(?:reko)? eraztun"),
        ("Finkapen-pedikulua", "finkapen pedikul"),
        ("Alantoidea", "alantoid"),
    ],
    7: [
        ("Diafragma", "diafragma"),
        ("Septum transversum", "transversum"),
        ("Erreten perikardioperitonealak", "perikardioperitoneal"),
        ("Mintz pleuroperitonealak", "pleuroperitoneal"),
        ("Tolestura pleuroperikardikoak", "pleuroperikard"),
        ("Nerbio frenikoa", "frenik"),
    ],
    8: [
        ("Esklerotoma", "esklerotom"),
        ("Kondrokranioa", "kondrokranio"),
        ("Neurokranioa", "neurokranio"),
        ("Gandor neurala", "gandor neural"),
        ("Notokorda", "notokord"),
        ("Fontanelak", "fontanel"),
        ("Kartilagoa", "kartilago"),
    ],
    9: [
        ("Faringe-arkuak", "faringe(?:aren)? arku"),
        ("Somitomeroak", "somitomero"),
        ("Somitak", "somit[ae]"),
        ("Eremu primaxiala", "primaxial"),
        ("Eremu abaxiala", "abaxial"),
        ("Nerbio espinalak", "nerbio espinal"),
        ("Nerbio troklearra", "troklear"),
    ],
    10: [
        ("Eremu kardiogenikoa", "kardiogenik"),
        ("Bihotz-hodia", "bihotz hodi"),
        ("Endokardioa", "endokard"),
        ("Miokardioa", "miokard"),
        ("Bihotz-lakioa", "lakio"),
        ("Atal bulbarra", "bulbar"),
        ("Zain-sinua", "zain sinu"),
    ],
    11: [
        ("Septum primum", "septum primum"),
        ("Septum secundum", "septum secundum"),
        ("Zulo obala", "zulo obal"),
        ("Bentrikuluarteko trenkada", "bentrikulu ?arteko trenkad"),
        ("Arteria-konoa", "kono"),
        ("Arteria-enborra", "arteria enbor"),
        ("Birika-enborra", "birika enbor"),
        ("Aorta", "aorta"),
    ],
    12: [
        ("Aortaren makoa", "mako"),
        ("Enbor brakiozefalikoa", "brakiozefalik"),
        ("Arteria subklabioa", "subklabi"),
        ("Karotida", "karotid"),
        ("Nerbio laringeoa", "laringeo"),
        ("Arteria mesenterikoak", "mesenterik"),
    ],
    13: [
        ("Zain kardinalak", "kardinal"),
        ("Kaba zainak", "kaba"),
        ("Porta zaina", "porta(?:ren|ri|tik|ra|n|ko)?\\b"),
        ("Hodi benosoa", "hodi benoso"),
        ("Zilbor-zaina", "zilbor(?:reko)? zain"),
        ("Zulo obala", "zulo obal"),
    ],
    14: [
        ("Mesogastrioa", "mesogastrio"),
        ("Epiploiak", "epiploi"),
        ("Lotailu gastroesplenikoa", "gastroesplen"),
        ("Lotailu esplenoerrenala", "espleno[er]+enal"),
        ("Lotailu duodenohepatikoa", "duodenohepat"),
        ("Poltsa omentala", "poltsa omental"),
        ("Winslowen hiatoa", "winslow"),
        ("Area", "area(?:ren|ri|n|k|rekin)?\\b|pankrea"),
    ],
    15: [
        ("Pronefrosa", "pronefr"),
        ("Mesonefrosa", "mesonefros"),
        ("Hodi mesonefrikoa", "hodi mesonefr"),
        ("Metanefrosa", "metanefr"),
        ("Ureterra", "ureter"),
        ("Kloaka", "kloaka"),
        ("Maskuriaren trigonoa", "trigono"),
    ],
    16: [
        ("Hodi paramesonefrikoak", "paramesonefr"),
        ("Hodi mesonefrikoak", "mesonefr"),
        ("Kloaka", "kloaka"),
        ("Tolespenak", "tolespen"),
        ("Barrabila", "barrabil"),
        ("Obarioa", "obario"),
        ("Bagina", "bagina"),
    ],
    17: [
        ("Faringe-arkuak", "arku"),
        ("Faringe-poltsak", "polts"),
        ("Faringe-arraildurak", "arraildur"),
        ("Paratiroideak", "paratiroid"),
        ("Timoa", "timo"),
        ("Ingudea", "ingude"),
    ],
    18: [
        ("Aho-sabaia", "aho ?sabai"),
        ("Aho-sabaiko gandorrak", "gandor(?! neural)"),
        ("Sudur-trenkada", "sudur trenkad"),
        ("Mihia", "mihi"),
        ("Filtruma", "filtrum"),
        ("Hortzak", "hortz"),
    ],
    19: [
        ("Gandor neurala", "gandor neural"),
        ("Gai grisa", "gai gris"),
        ("Atzeko adarrak", "atzeko adar"),
        ("Aurreko adarrak", "aurreko adar"),
        ("Hegal-plaka", "hegal"),
        ("Oinalde-plaka", "oinalde(?:ko)? plaka"),
        ("Piamaterra", "piamater"),
        ("Filum terminale", "filum"),
    ],
    20: [
        ("IV. bentrikulua", "laugarren bentrikul|iv bentrikul"),
        ("Mesentzefaloa", "mesentzefalo"),
        ("Dientzefaloa", "dientzefalo"),
        ("Telentzefaloa", "telentzefalo"),
        ("Metentzefaloa", "metentzefalo"),
        ("Mielentzefaloa", "mielentzefalo"),
        ("Talamoa", "talamo"),
        ("Hipofisia", "(?:adeno|neuro)?hipofis"),
    ],
    21: [
        ("Koklea", "koklea"),
        ("Utrikulua", "utrikulu"),
        ("Sakulua", "sakulu"),
        ("Tinpanoa", "tinpano"),
        ("Cortiren organoa", "[ck]ortiren"),
        ("Hodi erdizirkularrak", "erdizirkular"),
        ("Endolinfa", "endolinfa"),
    ],
    22: [
        ("Erretina", "erretina"),
        ("Kristalinoa", "kristalino"),
        ("Arteria hialoidea", "hialoide"),
        ("Ildo koroidea", "ildo koroide"),
        ("Ikusmen-pedikulua", "pedikulu"),
        ("Ikusmen-kopa", "ikusmen kopa"),
        ("Erretinaren erdiko arteria", "erretina(?:ren|ko) erdiko arteria"),
    ],
}


def normalize(text):
    plain = unicodedata.normalize("NFKD", text.casefold())
    return re.sub(r"[^a-z0-9]+", " ", "".join(c for c in plain if not unicodedata.combining(c)))


def key(row):
    return row["session"], row["time"]


def build():
    rows = json.loads((ROOT / "Anatomia I - EnbrioAtlas - 26 transkripzioak.json").read_text(encoding="utf-8"))
    clues = json.loads((DATA / "class-clues.json").read_text(encoding="utf-8"))
    topics = json.loads((DATA / "class-topics.json").read_text(encoding="utf-8"))
    exams = json.loads((DATA.parent / "exam-analysis.json").read_text(encoding="utf-8"))
    partials = json.loads((DATA / "partials.json").read_text(encoding="utf-8"))
    stems = json.loads((DATA.parent / "exam-stems.json").read_text(encoding="utf-8"))
    assert list(TERMS) == list(range(1, len(topics) + 1)) and len(topics) == 22
    result = []
    for topic, terms in TERMS.items():
        # K12 overlaps with K11. Count each segment at most once per concept.
        blocks = {key(r): normalize(r["text"]) for r in rows if r["topic"] == topic and r["session"] != 12}
        approved = {}
        for r in clues:
            if r["topic"] == topic and r["session"] != 12:
                assert key(r) in blocks
                codes = approved.setdefault(key(r), set())
                if r["code"]:
                    codes.add(r["code"])
        signals = []
        for label, pattern in terms:
            rx = re.compile(r"\b(?:" + pattern + ")")
            hits = {k for k, text in blocks.items() if rx.search(text)}
            if not hits:
                continue
            linked = sorted(hits.intersection(approved))
            bins = Counter((i, int(t.split(":")[0]) // 2) for i, t in hits)
            session, slot = min(bins, key=lambda k: (-bins[k], k))
            tests = [q["id"] for q in exams[topic-1]["questions"]
                     if rx.search(normalize(q["text"] + " " + stems.get(q["id"], "")))]
            parts = [f"{i}-{j}" for i, paper in enumerate(partials) for j, q in enumerate(paper["items"])
                     if q["topic"] == topic and rx.search(normalize(q["question"]))]
            signals.append({
                "label": label,
                "peak": [session, slot * 2, bins[(session, slot)]],
                "tests": tests,
                "parts": parts,
                "hits": len(hits),
                "sessions": sorted({k[0] for k in hits}),
                "moments": [f"{i}/{time}" for i, time in linked],
                "codes": sorted({code for k in linked for code in approved[k]}),
            })
        signals.sort(key=lambda s: -s["hits"])
        assert 4 <= len(signals) <= 8
        result.append({"topic": topic, "blocks": len(blocks), "signals": signals})
    return result


if __name__ == "__main__":
    data = build()
    lines = [json.dumps(t, ensure_ascii=False, separators=(",", ":")) for t in data]
    (DATA / "class-signals.json").write_text("[\n" + ",\n".join(lines) + "\n]\n", encoding="utf-8")
