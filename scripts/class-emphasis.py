"""Generate reviewed visual prompts. The full classes stay on the local device."""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "content" / "azterketa"

# Visual cross-references, not assertions that the exact slide was projected.
# Last field checks that the anchor is present at the cited block. An explanation
# can continue in the adjacent blocks of the same lesson.
# No exclusion is assigned on the basis of "this supplementary image" alone.
ROWS = """
01.16|1|32:51|contrast|Koroa erradiatua eta gune peluzidoa|Jarraitu espermatozoidearen bideari kanpotik barrura. Koroaren ondoren gune peluzidoa zeharkatu behar du.|akrosoma
01.12|1|19:10|focus|Bigarren mailako obozitoa|Kokatu obulazioaren aurreko geldialdia. Bigarren meiosiko metafasean dagoen zelula bilatu.|metafase
02.02|2|26:20|contrast|Zitotrofoblastoa eta sintzitiotrofoblastoa|Irakasleak barruko geruzaren izena galdetzen du. Bereizi zitotrofoblastoko zelulak kanpoko geruza multinukleatutik.|zitotrofoblast
02.03|2|27:34|focus|Biloxka primarioaren ardatza|Hasi erdigunetik eta jarraitu kanpoalderantz. Zitotrofoblastoaren inguruan sintzitiotrofoblastoa dago.|trofoblast
03.12|3|47:36|contrast|Biloxka sekundarioa eta tertziarioa|Bilatu odol-hodiak erdiguneko mesodermoan. Hodiak agertzeak biloxka tertziarioa bereizten laguntzen du.|odol
03.19|3|35:03|contrast|Notokorda eta ildo primitiboa|Bi ebakiak alderatu. Notokordak maila kraniala adierazten du eta ildo primitiboak kaudalagoa.|notokord|ildo
04.03|5|25:05|focus|Finkapen-pedikulua eta alantoidea|Bilatu mutur kaudaleko luzakina finkapen-pedikuluan. Lotu alantoidearen urrutiko zatia gero sortuko den zilborrestearekin.|alantoide
04.01|5|28:11|contrast|Zeharkako ebakia eta ebaki sagitala|Orientatu ebakia egiturak izendatu aurretik. Zeharkakoan bi alboak ikusten dira eta sagitalean mutur kraniala eta kaudala.|ebaki|mozketa|albo
05.08|5|35:04|focus|Begiaren eta belarriaren kokapena|Alderatu garapeneko uneak. Begia eta belarria agertzen direnean oraindik ez daude azken kokapenean.|belarri
05.01|5|33:01|contrast|Somitak eta faringe-arkuak|Irakasleak 28 eguneko enbrioiaren kanpoko bi ezaugarri nagusiak azpimarratzen ditu. Bereizi bizkarreko somitak buru azpiko arkuetatik.|somit
06.03|6|11:22|contrast|Biloxken barruko eta kanpoko odola|Amaren odola biloxken arteko espaziora iristen da. Bereizi espazio hori fetuaren kapilarretatik.|amaren
06.05|6|13:48|focus|Karenaren hesia|Alderatu hasierako lau geruzak eta geroko hesi mehea. Kokatu sintzitiotrofoblastoa eta fetuaren kapilarreko endotelioa.|geruza|endotelio|sintzitio
06.09|6|26:28|contrast|Kotiledoiak eta korion-hodiak|Bereizi karenaren bi aurpegiak. Amaren aldean bilatu kotiledoiak eta fetuaren aldean zilborrestea eta hodiak.|kotile|zilbor|amar
07.07|7|25:55|focus|Nerbio frenikoak|Irakasleak bi aldeetan erakusten du ikusten zaila den ibilbidea. Jarraitu nerbioei tolestura pleuroperikardikoen barrutik.|freniko
07.02|7|39:13|contrast|Diafragmaren osagaiak|Bereizi zeharkako trenkada, mintz pleuroperitonealak eta hestegorriaren mesenterioa. Bilatu muskulu-zuntzak periferian.|diafragma|trenkada|mintz|septum
08.07|8|29:38|focus|Lehen bi faringe-arkuetako kartilagoak|Lotu arkuak errai-kranioarekin. Irakasleak azpimarratzen du gandor neuraleko zelulak arkuetara migratzen direla.|gandor
08.05|8|43:37|contrast|Nukleo mamitsua eta eraztun fibrosoa|Bereizi erdiko nukleoa eta kanpoko eraztuna. Lotu lehena notokordarekin eta bigarrena esklerotomarekin.|notokord|nukleo|eraztun
09.04|9|23:30|contrast|Eremu primaxiala eta abaxiala|Somitaren alboko muga da erreferentzia. Erdialderantz dago eremu primaxiala eta alborantz abaxiala.|primaxial
09.01|9|37:44|contrast|Nerbio espinalaren bi adarrak|Jarraitu atzeko adarreko zuntz motorrei bizkarreko muskulu sakonetaraino. Bereizi aurreko adarraren ibilbidea.|atzeko adar
10.04|10|25:36|focus|Bihotz-lakioa albotik|Kokatu atal bulbarra aurrean eta eskuinean. Jarraitu atal bentrikularretik goiko eta atzeko atal aurikularrera.|bulbar
10.09|10|28:27|contrast|Bulboaren hurbileko zatia eta atal bentrikularra|Bulboaren hurbileko zatiak hasierako eskuineko bentrikulua ematen du. Bilatu ezkerrekoaren jatorria ondoko atal bentrikularrean.|bulbar
11.08|11|04:00|focus|Kuxin endokardikoak|Bilatu endokardioaren goraguneak aurikulen eta bentrikuluen arteko erretenean. Kuxin eta burukotxo izenak erabiltzen dira klasean.|kuxin
11.13|11|08:00|contrast|Septum primum eta septum secundum|Klaseko irudi batean izenak alderantziz daudela ohartarazi du. Kokatu zulo obala septum secundumean eta ostium secunduma septum primumean.|alderantziz
12.05|13|32:40|contrast|Enbor zeliakoa eta arteria mesenterikoak|Jarraitu aortaren aurreko hiru adarrei ordenan. Lotu aurreko, erdiko eta atzeko hestearekin, hurrenez hurren.|mesenteriko
12.07|13|28:00|contrast|Nerbio laringeo atzekariak|Alderatu bi ibilbideak. Eskuinekoak subklabioa inguratzen du eta ezkerrekoa aortaren makoaren azpitik itzultzen da.|subklabi
13.05|14|16:11|focus|Ezkerreko zain brakiozefalikoa|Jarraitu aurreko bi zain kardinalen arteko komunikazioari. Hortik sortzen da ezkerreko zain brakiozefalikoa.|brakiozefaliko
13.06|14|34:32|focus|Zulo obala fetuaren zirkulazioan|Jarraitu odolaren bideari eskuineko aurikulatik ezkerrera. Geziak zeharkatzen duen irekidura izendatu.|zulo obal
14.32|15|22:05|focus|Epiploi handia eta zeharkako kolona|Bilatu atzeko mesogastrioaren luzapena zeharkako kolonaren eta heste meharreko lakioen aurrean. Non fusionatzen da haren atzeko orria?|epiploi
14.27|15|33:30|contrast|Epiploi txikiko bi lotailuak|Bi lotailuak bereiztea eskatzen du. Jarraitu gibeletik urdailera doan lotailu gastrohepatikoari eta duodenora doan duodenohepatikoari.|duodenohepatiko
14.21|16|14:39|focus|Heste-lakioaren adarrak eta goiko arteria mesenterikoa|Kokatu goiko arteria mesenterikoa biraketaren ardatzean. Bereizi lakioaren adar zefalikoa eta kaudala, eta jarraitu bakoitzari biratu ondoren.|adar
15.03|17|14:57|focus|Ureter-kimua eta hodi mesonefrikoa|Bilatu hodi mesonefrikotik ateratzen den luzakina. Jarraitu kimua blastema metanefrikorantz.|ureter
15.09|17|24:38|contrast|Nefrona eta hodi biltzailea|Bereizi elkartzen diren bi zatiak. Lotu nefronaren epitelioa blastema metanefrikoarekin eta hodi biltzailea ureter-kimuarekin.|metanefri|biltzaile|ureter
16.06|18|01:22|contrast|Gandor genitala eta gernu-sistemaren eremua|Orientatu ebakia erdiko lerroarekiko. Gandor genitala medialago dago eta gernu-sistemaren egiturak alboan.|gandor
16.05|18|17:08|contrast|Hasierako sexu-kordoiak eta kortex-kordoiak|Obarioan lehenengo kordoiak muinean endekatzen dira. Bilatu bigarren belaunaldia gainazaleko epitelioaren azpian.|kortex
16.07|18|04:34|contrast|Hodi elkartuak eta fusionatuak|Zenbatu argiak. Elkartzean oraindik bi ikusten dira. Tarteko trenkada desagertzean argi bakarra gelditzen da.|fusionat
17.03|19|34:42|contrast|Faringe-poltsa eta faringe-arraildura|Irakasleak aurretik erakutsitako irudia berreskuratzen du. Bilatu poltsa faringearen barrualdetik eta arraildura kanpoaldetik.|arraildura
17.04|19|14:53|contrast|Meckelen kartilagoa eta baraila|Bereizi kartilagoa eta inguruko mesenkima. Klasean azpimarratzen dute baraila inguruko mesenkimaren hezurtzetik datorrela.|baraila
18.05|20|05:11|focus|Zulo itsua eta hodi tiroglosoa|Irakasleak tiroidearen hasikina non sortzen den galdetzen du. Hasi mihiaren gorputzaren eta sustraiaren arteko mugan eta jarraitu hodiari beherantz.|tirogloso
18.02|20|09:15|contrast|Sudur-luzapen mediala eta laterala|Bi ertzak identifikatzeko hartu sudur-hobitxoa erreferentziatzat. Alderatu erdiko lerrotik bakoitzera dagoen distantzia.|sudur
SAB|20|17:59|focus|Aho-sabaiko gandorren kokapena|Alderatu ondoz ondoko ebakiak. Hasieran mihiaren alboetan dauden gandorrak horizontal bihurtzen dira mihiaren gainean.|horizontal
19.03|21|32:00|focus|Ildo mugatzailea|Kokatu bi alboetako ildoak. Bakoitzak hegal-plaka dortsala eta oinalde-plaka bentrala bereizten ditu.|mugatzaile
19.06|21|35:27|contrast|Orno-muinaren aurreko eta atzeko adarrak|Sustraiak ez badira ikusten, bilatu ildo sakonena alde bentrala aurkitzeko. Gero izendatu alde horretako adarrak.|sakon
20.06|24|06:45|focus|Alboko bentrikuluak|Irakasleak egitura bera bi ikuspegitan erakusten du. Bilatu hemisferio bakoitzeko barrunbea eta bereizi erdiko III. bentrikulutik.|alboko bentrikulu
20.10|23|22:53|contrast|Infundibulua eta Rathkeren poltsa|Bi luzapenak elkarrengana hazten dira. Goitik dator infundibulua eta estomodeoaren sabaitik gora hipofisi-poltsa.|infundibulu
21.01|25|04:05|contrast|Endolinfa-hodia eta endolinfa-zakua|Jarraitu luzakinari muturreraino. Zati estua hodia da eta zabalgunea zakua.|endolinfa
21.07|25|09:07|contrast|Koklea-hodia eta bi arrapalak|Koklea-hodiaren hirukia hartu erreferentziatzat. Gainean bestibulu-arrapala dago eta azpian tinpano-arrapala.|arrapala|koklea
22.04|26|12:48|contrast|Pigmentu-geruza eta erretinaren barneko geruza|Alderatu handitutako bi eremuak. Ikusmen-koparen bi geruzak hurbiltzean haien arteko espazioa desagertzen da.|pigmentu
22.02|26|42:20|contrast|Arteria hialoidea eta erretinaren erdiko arteria|Konparatu hasierako eta azken ebakiak. Jarraitu arteriari ikusmen-pedikuluan eta eman dagokion izen osoa fasearen arabera.|arteria
"""


def load(path):
    return json.loads(path.read_text(encoding="utf-8"))


def build():
    source = load(ROOT / "Anatomia I - EnbrioAtlas - 26 transkripzioak.json")
    blocks = {(r["session"], r["time"]): r for r in source if r["session"] != 12}
    panels = {f["code"]: f["topic"] for f in load(DATA.parent / "exam-image-order.json")["figures"]}
    panels.update(SAB=18, MASK=15)
    topics = [{"topic": n, "items": []} for n in range(1, 23)]
    for line in ROWS.strip().splitlines():
        code, session, time, kind, label, why, check = line.split("|", 6)
        block = blocks[int(session), time]
        topic = panels[code]
        assert topic == block["topic"], code
        assert re.search(check, block["text"], re.I), code
        assert kind in ("focus", "contrast")
        items = topics[topic - 1]["items"]
        assert not any(i["code"] == code for i in items)
        items.append(dict(code=code, label=label, kind=kind, session=int(session), time=time, why=why))
    assert all(1 <= len(t["items"]) <= 3 for t in topics)
    return topics


if __name__ == "__main__":
    result = build()
    output = ",\n".join(json.dumps(t, ensure_ascii=False) for t in result)
    (DATA / "class-emphasis.json").write_text("[\n" + output + "\n]\n", encoding="utf-8")
    print(len(result), "topics,", sum(len(t["items"]) for t in result), "prompts")
