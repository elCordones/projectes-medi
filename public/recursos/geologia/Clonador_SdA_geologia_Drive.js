/**
 * Script generat automàticament amb scripts/generar-clonador-drive.mjs
 * SdA: La Terra Viva: Com es crea i es modela el relleu
 *
 * COM EXECUTAR:
 * 1. Obre https://script.new i enganxa aquest codi complet.
 * 2. Ajusta CONFIG (NOM_ESCOLA, CURS, CARPETA_DESTI_ID opcional).
 * 3. Executa la funció 'crearEstructuraProjecte_geologia' i accepta els permisos de Drive/Docs/Sheets.
 */

function crearEstructuraProjecte_geologia() {
  executarClonadorSdA(DADES_SDA);
}

const DADES_SDA = {
  "slug": "geologia",
  "icona": "🌋",
  "nomCarpeta": "SdA 1 - Geologia: La Terra Viva (5è i 6è)",
  "titol": "La Terra Viva: Com es crea i es modela el relleu",
  "cursEtapa": "Cicle Superior (5è i 6è de Primària)",
  "tipusProducte": "slides",
  "urlPortal": "https://elcordones.github.io/projectes-medi/geologia/",
  "paleta": {
    "primari": "#C2410C",
    "secundari": "#0284C7",
    "destacat": "#B45309",
    "suau": "#FFF7ED"
  },
  "resumOrganitzacio": "5 equips cooperatius fixes de 5 alumnes seguint la Regla del 4 + 1 (Blocs 1–3: Dinàmica Interna; Blocs 4–5: Dinàmica Externa). L'Alumne 5 assumeix sempre la recerca ecosocial, riscos naturals i sostenibilitat. A la Sessió 5 es fan 5 Taules Mixtes d'Ambaixadors (tots els 1 junts, tots els 2, etc.) per construir el Mapa Conceptual Global.",
  "plaOffline": "Tota la SdA es pot continuar en paper: els equips llegeixen els dossiers DUA impresos, redacten les idees clau a la llibreta de Medi, fan el Mapa Conceptual en full A4/A3 (amb retallables DUA si cal) i assagen l'exposició oral directament a l'aula.",
  "recursosOffline": [
    "SdA_Geologia_Oficial.docx (Programació oficial completa en 12 seccions)",
    "presentacio_projecte_geologia.html (Presentació interactiva PDI · Sessió 1)",
    "sessio_5_mapa_conceptual.html (Bastida A4 + Retallables DUA + Solucionari PDI)"
  ],
  "programacioSeccions": [
    {
      "titol": "1. Dades identificatives",
      "punts": [
        "Títol: La Terra Viva: Com es crea i es modela el relleu.",
        "Etapa i curs: Cicle Superior de Primària (5è i 6è, bianual).",
        "Àrea principal: Coneixement del Medi Natural, Social i Cultural.",
        "Temporització: 8 sessions de 90 minuts (1r trimestre).",
        "Metodologia: Model Puzle (Jigsaw) en 5 equips base de 5 alumnes (Regla 4 + 1) + Taules Mixtes a la S5.",
        "Producte final: Presentació cooperativa de 7 diapositives (Google Slides), Congrés Geològic oral i Mapa Conceptual integrador."
      ]
    },
    {
      "titol": "2. Descripció i Gran Repte",
      "text": "A partir de fenòmens geològics reals del món i del patrimoni català (Garrotxa, Castellfollit de la Roca, Mont-rebei, Montserrat, Dolines de Goleró i Delta de l'Ebre), l'alumnat investiga com es crea i es modela el relleu, quins riscos naturals implica i com protegir-lo de manera sostenible."
    },
    {
      "titol": "3. Competències específiques i transversals",
      "punts": [
        "Competències específiques de Medi: C1, C2, C3, C5 i C6 (Decret 175/2022 i Decret 480/2024).",
        "Competències transversals: Ciutadana, Personal/Social/Aprendre a aprendre (CPSAA) i Digital."
      ]
    },
    {
      "titol": "4. Objectius i criteris d'avaluació",
      "text": "Comprendre la dinàmica interna (plaques, volcans, terratrèmols) i externa (vent, gel, aigua, carst), comunicar el coneixement científic amb paraules pròpies i valorar la prevenció de riscos i la geoconservació (Geoparcs UNESCO)."
    },
    {
      "titol": "5. Sabers curriculars",
      "punts": [
        "Cultura científica: capes de la Terra, plaques litosfèriques, vulcanisme, sismologia, meteorització, erosió, transport i sedimentació.",
        "Tecnologia i digitalització: recerca guiada en fonts fiables, síntesi digital a Google Slides, citació de fonts i coavaluació amb CoRubrics.",
        "Societats i territoris: patrimoni geològic de Catalunya, prevenció de riscos naturals i desenvolupament sostenible."
      ]
    },
    {
      "titol": "6. Metodologia Puzle (4 + 1)",
      "text": "Durant S1–S4 i S6–S8 l'alumnat treballa en 5 equips base (especialistes d'un bloc). A la S5 s'agrupen en 5 taules mixtes d'ambaixadors (tots els 1 junts, tots els 2, etc.) per compartir el bloc propi i completar el mapa conceptual de la Geosfera."
    },
    {
      "titol": "7. Seqüència didàctica en 8 sessions (Model 5E)",
      "text": "S1 Enganxa · S2 Explora · S3 Explica · S4 Elabora 1 · S5 Elabora 2 (Puzle Taules Mixtes) · S6 Avalua 1 · S7 Avalua 2 (Congrés Oral) · S8 Avalua 3 (Quizizz i Retorn 360°)."
    },
    {
      "titol": "8. Vectors pedagògics i DUA (9–10)",
      "text": "Aplica els 6 vectors de l'educació bàsica i suports universals DUA (dossier per pestanyes en lectura fàcil, bastida de 7 diapositives, retallables manipulatius a la S5, temps equilibrat de paraula i avaluació formativa)."
    },
    {
      "titol": "11. Avaluació competencial triangular 360°",
      "punts": [
        "50 % Docent (rúbrica oficial + observació + Mapa Conceptual).",
        "20 % Coavaluació entre iguals de l'exposició (S7, ítems 1–3 de CoRubrics).",
        "15 % Coavaluació interna d'equip (S8, ítems 1–4 de CoRubrics).",
        "15 % Autoavaluació (S8) + concurs cooperatiu Quizizz/Kahoot."
      ]
    },
    {
      "titol": "12. Matriu d'investigació (25 peces)",
      "text": "Vegeu el detall complet dels 5 blocs × 5 subtemes (25 peces) a la carpeta 03_Dossiers_DUA_Alumnat."
    }
  ],
  "sessions": [
    {
      "codi": "S1",
      "fase": "Enganxa",
      "titol": "Llançament del repte «La Terra en Moviment» i formació d'equips",
      "objectiu": "Activar la curiositat científica amb imatges d'impacte, explicitar idees prèvies i constituir els 5 Equips Base (Regla 4 + 1).",
      "durada": "90 min",
      "consignaSubstitut": "Seieu en 5 equips de 5 alumnes, repartiu els rols (1–4 geologia física, 5 ecosocial), obriu la plantilla de Slides i apunteu els noms a la graella.",
      "passos": [
        "Presentació visual del repte a la PDI (la Garrotxa, l'Himàlaia, San Andrés, Mont-rebei) — 20 min.",
        "Pluja d'idees i diagnòstic inicial («Què en sé?») — 15 min.",
        "Constitució dels 5 Equips Base de 5 alumnes i assignació dels rols 4 + 1 — 25 min.",
        "Obertura de la presentació compartida a Google Slides i tancament amb l'objectiu del projecte — 30 min."
      ],
      "dua": [
        "Suports visuals i preguntes guia projectades a la PDI.",
        "Distribució heterogènia dels equips amb rols equilibrats."
      ],
      "materials": [
        "presentacio_projecte_geologia.html",
        "Taules d'assignació d'equips (carpeta 03)",
        "Plantilla Google Slides (carpeta 04)"
      ]
    },
    {
      "codi": "S2",
      "fase": "Explora",
      "titol": "Investigació guiada i lectura comprensiva del Dossier DUA",
      "objectiu": "Cercar i comprendre informació fiable al Dossier DUA per respondre la pregunta clau individual amb paraules pròpies.",
      "durada": "90 min",
      "consignaSubstitut": "Obriu el dossier del vostre bloc (carpeta 03 o paper), llegiu només el vostre subtema i responeu la pregunta clau a la llibreta amb paraules pròpies.",
      "passos": [
        "Recordatori del repte i instruccions de lectura activa (subratllar idees clau) — 10 min.",
        "Lectura individual del subtema propi al Dossier DUA i contrast amb webs en català si escau — 45 min.",
        "Redacció de l'esborrany de 3–4 idees i resposta a la pregunta clau a la llibreta — 25 min.",
        "Posada en comú ràpida dins l'equip base — 10 min."
      ],
      "dua": [
        "Dossiers DUA separats per equip i estructura clara amb preguntes guia.",
        "Opció d'impressió en paper o lectura en pantalla."
      ],
      "materials": [
        "Dossiers DUA (carpeta 03)",
        "Llibreta de Medi"
      ]
    },
    {
      "codi": "S3",
      "fase": "Explica",
      "titol": "Redacció de la diapositiva individual a Google Slides (Text primer)",
      "objectiu": "Traslladar la síntesi pròpia a la diapositiva individual (2–6) amb 3–4 idees clares i revisió d'amic crític.",
      "durada": "90 min",
      "consignaSubstitut": "Regla «text primer, disseny després»: escriviu 3–4 punts clars amb paraules pròpies a la vostra diapositiva de Slides i feu revisió en parella. Encara no poseu fotos.",
      "passos": [
        "Modelatge breu a la PDI d'una bona síntesi (sense copiar i enganxar) — 10 min.",
        "Redacció individual a la diapositiva assignada (diapositives 2 a 6) — 45 min.",
        "Revisió per parelles («amic crític»): s'entén? Respon la pregunta clau? — 20 min.",
        "Millores finals del text abans de passar a les imatges — 15 min."
      ],
      "dua": [
        "Plantilla preestructurada amb caixes de text separades.",
        "Límit visual de 3–4 punts per reduir sobrecàrrega."
      ],
      "materials": [
        "Presentacions Google Slides dels 5 equips (carpeta 04)"
      ]
    },
    {
      "codi": "S4",
      "fase": "Elabora 1",
      "titol": "Acabat visual, conclusió d'equip i preguntes Quizizz",
      "objectiu": "Afegir imatges o esquemes amb font citada, redactar la Diapositiva 7 de conclusions i crear 2–3 preguntes test per al concurs final.",
      "durada": "90 min",
      "consignaSubstitut": "Afegiu una imatge o esquema amb peu de foto i font a la vostra diapositiva, consensueu la Diapositiva 7 en equip i escriviu 2–3 preguntes test (1 certa i 2 falses).",
      "passos": [
        "Cerca d'imatges/esquemes reals amb peu explicatiu i citació de font — 35 min.",
        "Acord i redacció col·lectiva de la Diapositiva 7 (conclusió de l'equip) — 25 min.",
        "Elaboració de 2–3 preguntes tipus test per al Gran Quizizz de la S8 — 20 min.",
        "Comprovació ràpida d'equip abans del Puzle de la S5 — 10 min."
      ],
      "dua": [
        "Banc de fonts fiables i exemple clar de peu de foto.",
        "Plantilla de pregunta amb 1 resposta certa i 2 distractors."
      ],
      "materials": [
        "Presentacions Google Slides dels 5 equips"
      ]
    },
    {
      "codi": "S5",
      "fase": "Elabora 2",
      "titol": "Puzle d'Ambaixadors (Taules Mixtes) i Mapa Conceptual integrador",
      "objectiu": "Compartir el coneixement entre els 5 blocs i construir el Mapa Conceptual Global de la Geosfera (Dinàmica Interna i Externa).",
      "durada": "90 min",
      "consignaSubstitut": "Agrupeu-vos en 5 Taules Mixtes per número (tots els 1 junts, tots els 2...). Cada ambaixador explica breument el seu bloc i completeu el Mapa Conceptual de la Geosfera.",
      "passos": [
        "Reorganització a les 5 Taules Mixtes d'Ambaixadors (1–5) — 10 min.",
        "Ronda d'explicació cooperativa (Blocs 1–3 Interna; Blocs 4–5 Externa) — 35 min.",
        "Construcció del Mapa Conceptual integrador (fitxa A4/A3 o retallables DUA) — 35 min.",
        "Posada en comú / verificació guiada amb el solucionari PDI — 10 min."
      ],
      "dua": [
        "Retallables manipulatius DUA i solucionari modelat Novak (sessio_5_mapa_conceptual.html)."
      ],
      "materials": [
        "sessio_5_mapa_conceptual.html (imprès o PDI)",
        "Retallables DUA, tisores i cola"
      ]
    },
    {
      "codi": "S6",
      "fase": "Avalua 1",
      "titol": "Retorn als equips base, Checklist i assaig general",
      "objectiu": "Revisar la qualitat de la presentació amb la Checklist i assajar l'exposició oral controlant el temps (~1'30'' per alumne, màx. 8 min/equip).",
      "durada": "90 min",
      "consignaSubstitut": "Torneu als equips base, reviseu la presentació amb la Checklist i assageu l'exposició oral amb cronòmetre (1'30'' per persona) en parelles d'equips.",
      "passos": [
        "Retorn als equips base i revisió amb la Checklist d'èxit — 20 min.",
        "Preparació de les notes de l'orador (paraules clau, sense llegir la pantalla) — 20 min.",
        "Assaig creuat per parelles d'equips amb cronòmetre i feedback amable — 35 min.",
        "Ajustos finals abans del Congrés de la S7 — 15 min."
      ],
      "dua": [
        "Checklist visual i opció de targetes amb paraules clau per a la parla."
      ],
      "materials": [
        "Presentacions Google Slides",
        "Cronòmetre i Checklist"
      ]
    },
    {
      "codi": "S7",
      "fase": "Avalua 2",
      "titol": "Congrés Geològic escolar i coavaluació amb CoRubrics",
      "objectiu": "Exposar oralment els 5 blocs davant del grup-classe mentre el públic omple el Passaport de l'Oient Actiu i valora amb CoRubrics (ítems 1–3).",
      "durada": "90 min",
      "consignaSubstitut": "Els 5 equips exposen (màx. 8 min cadascun). El públic escolta amb el Passaport de l'Oient Actiu i valora els ítems 1–3 de CoRubrics (l'ítem 4 es deixa en blanc!).",
      "passos": [
        "Obertura del Congrés i recordatori de les normes de públic respectuós — 5 min.",
        "Exposicions dels 5 equips (5 × ~10–12 min incloent canvi i torn de preguntes) — 60 min.",
        "Registre al Passaport de l'Oient Actiu i coavaluació CoRubrics (ítems 1–3) — 20 min.",
        "Aplaudiment final i tancament — 5 min."
      ],
      "dua": [
        "Passaport estructurat per guiar l'atenció del públic.",
        "Formulari simplificat DUA de 4 nivells."
      ],
      "materials": [
        "Passaport de l'Oient Actiu (carpeta 05)",
        "Rúbrica CoRubrics (carpeta 05)"
      ]
    },
    {
      "codi": "S8",
      "fase": "Avalua 3",
      "titol": "Gran Quizizz geològic, coavaluació d'equip i retorn 360°",
      "objectiu": "Avaluar la comprensió global amb el concurs col·laboratiu, completar la coavaluació interna/autoavaluació (ítem 4 inclòs) i fer el tancament metacognitiu.",
      "durada": "90 min",
      "consignaSubstitut": "Juguem el Gran Quizizz de classe amb les preguntes dels equips, omplim la coavaluació d'equip i autoavaluació a CoRubrics (ara amb l'ítem 4) i comentem què hem après.",
      "passos": [
        "Gran concurs col·laboratiu Quizizz / Kahoot — 25 min.",
        "Coavaluació interna d'equip i autoavaluació a CoRubrics (ítems 1–4) — 25 min.",
        "Lectura guiada del retorn 360° i reflexió final metacognitiva — 30 min.",
        "Celebració i arxiu de materials — 10 min."
      ],
      "dua": [
        "Preguntes del concurs llegides en veu alta i temps generós per respondre.",
        "Frases guia per a la reflexió d'autoavaluació."
      ],
      "materials": [
        "Rúbrica CoRubrics (carpeta 05)",
        "Preguntes Quizizz dels equips"
      ]
    }
  ],
  "grups": [
    {
      "id": 1,
      "icona": "🌍",
      "titol": "Equip 1 · Tectònica de Plaques i Moviment dels Continents",
      "lema": "«Per què la Terra es mou lentament sota els nostres peus?»",
      "elements": [
        {
          "etiqueta": "1. Capes i plaques",
          "nomComplet": "Subtema 1.1 · Les capes de la Terra i la Tectònica de Plaques",
          "preguntaClau": "Què fa que les plaques tectòniques es moguin si nosaltres no ho notem sota els peus?",
          "punts": [
            "Escorça (continental i oceànica), mantell calent i viscós, i nucli de ferro i níquel (>5.000 °C).",
            "La litosfera està trencada en plaques que suren i es mouen pels corrents de convecció (2–10 cm/any)."
          ]
        },
        {
          "etiqueta": "2. Límits convergents",
          "nomComplet": "Subtema 1.2 · Quan les plaques xoquen: Himàlaia i Andes",
          "preguntaClau": "Com és possible que dalt dels cims de l'Himàlaia s'hagin trobat fòssils marins?",
          "punts": [
            "Obducció (xoc continental): forma l'Himàlaia i l'Everest (8.848 m) aixecant antics fons marins.",
            "Subducció (oceànica sota continental): forma fosses i serralades volcàniques com els Andes."
          ]
        },
        {
          "etiqueta": "3. Límits divergents",
          "nomComplet": "Subtema 1.3 · Quan la Terra s'obre: Dorsals i Islàndia",
          "preguntaClau": "Per què Islàndia s'eixampla uns 2 centímetres cada any?",
          "punts": [
            "Dorsals oceàniques com la Mesoatlàntica: el magma puja i crea escorça nova.",
            "Islàndia emergeix sobre la dorsal; el 1963 va néixer l'illa volcànica de Surtsey."
          ]
        },
        {
          "etiqueta": "4. Plecs a Catalunya",
          "nomComplet": "Subtema 1.4 · Les roques que s'arruguen: Plecs a Catalunya",
          "preguntaClau": "Com pot una roca dura doblegar-se com si fos de plastilina?",
          "punts": [
            "Anticlinal (forma d'A) i sinclinal (forma d'U) formats per compressió lenta a gran pressió.",
            "Exemples a Catalunya: Vall de Cardós (Pallars Sobirà) i anticlinal de Bellmunt (Osona)."
          ]
        },
        {
          "etiqueta": "5. Ecosocial (4+1)",
          "nomComplet": "Subtema 1.5 · La vida a les zones de col·lisió",
          "preguntaClau": "Quins reptes tenen les poblacions que viuen en zones on les plaques continuen xocant?",
          "punts": [
            "Riscos d'allaus, esllavissades i sismes pirinencs; adaptació de teulades i carreteres.",
            "Les muntanyes actuen com a reserves vitals d'aigua dolça i els boscos frenen allaus."
          ]
        }
      ],
      "curiositats": [
        "Fa 250 milions d'anys tots els continents estaven units en el supercontinent Pangea.",
        "L'Everest continua creixent uns 5 mil·límetres cada any.",
        "A Thingvellir (Islàndia) pots posar un peu a Amèrica i l'altre a Europa."
      ]
    },
    {
      "id": 2,
      "icona": "🌋",
      "titol": "Equip 2 · El Vulcanisme i les Erupcions",
      "lema": "«Quan la calor interna surt a la superfície»",
      "elements": [
        {
          "etiqueta": "1. Anatomia del volcà",
          "nomComplet": "Subtema 2.1 · Què és un volcà i com funciona una erupció?",
          "preguntaClau": "Quina força fa que el magma pugi cap amunt i surti a la superfície?",
          "punts": [
            "Magma (interior) vs. lava (superfície); cambra magmàtica, xemeneia, cràter i con.",
            "Materials: colades de lava, piroclasts (cendra, lapil·li, bombes) i gasos."
          ]
        },
        {
          "etiqueta": "2. La Garrotxa",
          "nomComplet": "Subtema 2.2 · Els volcans de la Garrotxa (Catalunya)",
          "preguntaClau": "Per què a la Garrotxa hi ha volcans si Catalunya no és un límit de plaques?",
          "punts": [
            "Més de 40 cons volcànics: Croscat (~11.000 anys), Santa Margarida i Montsacopa.",
            "L'escorça s'hi va aprimar i esquerdar amb la formació del Mediterrani."
          ]
        },
        {
          "etiqueta": "3. Cinturó de Foc",
          "nomComplet": "Subtema 2.3 · El Cinturó de Foc del Pacífic",
          "preguntaClau": "Per què viure a prop del Cinturó de Foc és tan perillós?",
          "punts": [
            "Conté més del 75 % dels volcans actius del planeta (subducció al Pacífic).",
            "Erupció efusiva (lava fluida, Hawaii) vs. explosiva (viscosa i gasosa, Soputan a Indonèsia)."
          ]
        },
        {
          "etiqueta": "4. Columnes de basalt",
          "nomComplet": "Subtema 2.4 · Castellfollit de la Roca i Canàries",
          "preguntaClau": "Com es van formar les columnes hexagonals de Castellfollit de la Roca?",
          "punts": [
            "Disjunció columnar: la lava basàltica es contrau en refredar-se lentament i forma prismes.",
            "Castellfollit s'alça sobre 50 m de basalt; Timanfanya (Lanzarote) mostra paisatge volcànic recent."
          ]
        },
        {
          "etiqueta": "5. Ecosocial (4+1)",
          "nomComplet": "Subtema 2.5 · Viure amb volcans",
          "preguntaClau": "Per què la gent viu al peu dels volcans tot i el perill d'erupció?",
          "punts": [
            "Riscos: lava, cendres, gasos i lahars.",
            "Beneficis: sòls hiperfèrtils, energia geotèrmica i geoconservació (Parc Natural de la Garrotxa, 1982)."
          ]
        }
      ],
      "curiositats": [
        "La Fageda d'en Jordà creix damunt de la colada de lava del volcà del Croscat.",
        "El so de l'erupció del Krakatoa (1883) es va sentir a gairebé 5.000 km.",
        "A Islàndia escalfen voreres amb energia geotèrmica perquè no hi hagi gel."
      ]
    },
    {
      "id": 3,
      "icona": "⚡",
      "titol": "Equip 3 · Els Terratrèmols i les Falles",
      "lema": "«L'energia acumulada que fa tremolar el sòl»",
      "elements": [
        {
          "etiqueta": "1. Anatomia del sisme",
          "nomComplet": "Subtema 3.1 · Com s'origina un terratrèmol?",
          "preguntaClau": "Quina diferència hi ha entre l'hipocentre i l'epicentre d'un terratrèmol?",
          "punts": [
            "Hipocentre: punt subterrani de ruptura; epicentre: punt a la superfície just a sobre.",
            "Ones P (ràpides), S (només sòlids) i superficials (les més destructives)."
          ]
        },
        {
          "etiqueta": "2. San Andrés",
          "nomComplet": "Subtema 3.2 · La Falla de San Andrés i els límits transformants",
          "preguntaClau": "Per què la Falla de San Andrés pot provocar un gran terratrèmol?",
          "punts": [
            "Lliscament lateral en sentits oposats al llarg de 1.200 km a Califòrnia.",
            "Hi ha trams bloquejats des de fa més de 150 anys acumulant energia («Big One»)."
          ]
        },
        {
          "etiqueta": "3. Sismògrafs i escales",
          "nomComplet": "Subtema 3.3 · Com es mesuren els sismes?",
          "preguntaClau": "Per què la mateixa magnitud Richter pot causar danys molt diferents?",
          "punts": [
            "El sismògraf registra el sismograma i 3 estacions permeten triangular l'epicentre.",
            "Richter/Moment (energia alliberada) vs. Mercalli (danys visibles, I–XII)."
          ]
        },
        {
          "etiqueta": "4. Japó i tsunamis",
          "nomComplet": "Subtema 3.4 · Terratrèmols al món i tsunamis: el Japó",
          "preguntaClau": "Com viatja un tsunami ràpid per l'oceà sense notar-se en alta mar?",
          "punts": [
            "El Japó és sobre 4 plaques (>1.500 sismes perceptibles/any).",
            "Un sisme submarí desplaça l'aigua; l'onada creix en arribar a la costa (ex. Tohoku 2011)."
          ]
        },
        {
          "etiqueta": "5. Ecosocial (4+1)",
          "nomComplet": "Subtema 3.5 · Construcció sismoresistent i Catalunya",
          "preguntaClau": "Com podem preparar ciutats i escoles per reduir danys d'un sisme?",
          "punts": [
            "Amortidors de base, estructures flexibles i protocol escolar: ajupir-se, cobrir-se i agafar-se.",
            "A Catalunya hi ha sismicitat moderada (sismes de 1427–1428 a Olot); vigilància de l'ICGC."
          ]
        }
      ],
      "curiositats": [
        "Els animals sovint noten les ones P segons abans que les persones.",
        "La ciutat de Los Angeles s'acosta lentament cap a San Francisco.",
        "L'ICGC té més de 20 sismògrafs actius repartits per Catalunya."
      ]
    },
    {
      "id": 4,
      "icona": "🏜️",
      "titol": "Equip 4 · Vent, Temperatura, Gel i Deserts",
      "lema": "«Els escultors invisibles del paisatge»",
      "elements": [
        {
          "etiqueta": "1. Meteorització",
          "nomComplet": "Subtema 4.1 · Com es trenquen les roques sense moure's",
          "preguntaClau": "Per què el gel a l'alta muntanya pot partir blocs de roca sòlida?",
          "punts": [
            "Termoclàstia (canvis de temperatura), gelivació (aigua congelada +9 % volum) i bioclàstia.",
            "Meteorització química: oxidació i dissolució de sals/guix."
          ]
        },
        {
          "etiqueta": "2. El Sàhara",
          "nomComplet": "Subtema 4.2 · L'erosió eòlica i el Sàhara",
          "preguntaClau": "Per què als deserts hi ha zones de dunes i zones empedrades?",
          "punts": [
            "Deflació (aixeca pols/sorra) i abrasió eòlica (poleix la roca).",
            "Erg (mars de dunes) vs. Reg (desert pedregós, >70 % del Sàhara)."
          ]
        },
        {
          "etiqueta": "3. Arches Park",
          "nomComplet": "Subtema 4.3 · Escultures del vent: Arches National Park",
          "preguntaClau": "Com pot el vent buidar el centre d'una roca sense que l'arc s'enfonsi?",
          "punts": [
            "Més de 2.000 arcs naturals formats per esquerdes, aigua, gel i vent.",
            "La forma de volta distribueix el pes cap als costats."
          ]
        },
        {
          "etiqueta": "4. Glaceres Pirineus",
          "nomComplet": "Subtema 4.4 · Les antigues glaceres dels Pirineus",
          "preguntaClau": "Com sabem que els Pirineus estaven coberts de gel fa milers d'anys?",
          "punts": [
            "Valls en forma d'U (vs. V fluvial), circs glacials (estanys d'Aigüestortes) i morrenes.",
            "Durant l'última Edat de Gel (~20.000 anys) baixaven rius de gel pel Pirineu."
          ]
        },
        {
          "etiqueta": "5. Ecosocial (4+1)",
          "nomComplet": "Subtema 4.5 · La desertificació i la pèrdua de sòl",
          "preguntaClau": "Quina diferència hi ha entre un desert natural i la desertificació?",
          "punts": [
            "Causes: incendis, desforestació, sobrepasturatge i sequeres climàtiques.",
            "Solucions: reforestació autòctona, marges de pedra seca i coberta vegetal."
          ]
        }
      ],
      "curiositats": [
        "La pols del Sàhara arriba a Catalunya com a pluja de fang.",
        "La natura triga entre 100 i 400 anys a crear només 1 cm de sòl fèrtil.",
        "La glacera de la Garona tenia més de 40 km de llargada."
      ]
    },
    {
      "id": 5,
      "icona": "💧",
      "titol": "Equip 5 · L'Aigua, Canyons i Relleus Càrstics",
      "lema": "«La gota constant que modela les muntanyes i la costa»",
      "elements": [
        {
          "etiqueta": "1. Congost Mont-rebei",
          "nomComplet": "Subtema 5.1 · El poder dels rius: Congost de Mont-rebei",
          "preguntaClau": "Com ha foradat el riu la muntanya de Mont-rebei?",
          "punts": [
            "Erosió (curs alt), transport i sedimentació (curs baix).",
            "El Noguera Ribagorçana ha tallat el Montsec amb parets de >500 m durant milions d'anys."
          ]
        },
        {
          "etiqueta": "2. Dolines de Goleró",
          "nomComplet": "Subtema 5.2 · Aigua subterrània i relleu càrstic",
          "preguntaClau": "Com pot l'aigua de pluja foradar coves i dolines?",
          "punts": [
            "L'aigua amb CO2 dissol la pedra calcària creant coves, estalactites i estalagmites.",
            "Una dolina es forma quan s'enfonsa el sostre d'una cavitat subterrània."
          ]
        },
        {
          "etiqueta": "3. Montserrat i granit",
          "nomComplet": "Subtema 5.3 · Montserrat i el granit",
          "preguntaClau": "Per què Montserrat té agulles tan singulars?",
          "punts": [
            "Montserrat està fet de conglomerats (còdols units per ciment calcari) esculpits per aigua i gel.",
            "El granit es descompon en sauló i forma boles (tors) a la Costa Brava o Montseny."
          ]
        },
        {
          "etiqueta": "4. Delta de l'Ebre",
          "nomComplet": "Subtema 5.4 · La sedimentació a la costa: Delta de l'Ebre",
          "preguntaClau": "Per què diem que un delta és un paisatge «viu»?",
          "punts": [
            "Més de 320 km² de sorres i llims dipositats per l'Ebre (arrossars, llacunes i fletxes).",
            "És en equilibri entre els sediments del riu i les onades del mar."
          ]
        },
        {
          "etiqueta": "5. Ecosocial (4+1)",
          "nomComplet": "Subtema 5.5 · Rieres, deltes fràgils i Geoparcs",
          "preguntaClau": "Com podem conviure amb els rius i deltes sense trencar el seu equilibri?",
          "punts": [
            "Respectar zones inundables de rieres; els pantans retenen >95 % dels sediments de l'Ebre.",
            "Protecció del patrimoni als Geoparcs UNESCO: Orígens i Catalunya Central."
          ]
        }
      ],
      "curiositats": [
        "Una estalactita triga uns 100 anys a créixer 1 o 2 centímetres.",
        "Al Delta de l'Ebre viuen més de 300 espècies d'aus protegides.",
        "Al Geoparc Orígens hi ha petjades i ossos de dinosaures."
      ]
    }
  ],
  "rubricaRows": [
    [
      "Aspecte avaluat",
      "Expert",
      "Avançat",
      "Aprèn",
      "Novell",
      "Pes"
    ],
    [
      "Puntuació",
      "4",
      "3",
      "2",
      "1",
      ""
    ],
    [
      "1. Explicació del tema",
      "Ho explica molt clar, amb paraules pròpies i fa entendre bé el tema.",
      "Ho explica força bé i s'entén, tot i que falta algun detall.",
      "L'explicació és una mica curta o confusa en algun moment.",
      "Costa entendre què explica o sembla copiat sense haver-ho entès.",
      "30%"
    ],
    [
      "2. Diapositiva i imatges",
      "Diapositiva molt neta, amb poc text i fotos o esquemes que ajuden molt.",
      "Diapositiva ordenada i amb bones imatges, però amb una mica massa text.",
      "Hi ha massa text, costa de llegir o les imatges ajuden poc.",
      "Diapositiva desordenada, incompleta o sense imatges útils.",
      "20%"
    ],
    [
      "3. Veu, mirada i expressió oral",
      "Parla fort i clar, mira el públic i explica sense llegir la pantalla.",
      "Parla clar i mira el públic, però de vegades llegeix la pantalla.",
      "Parla una mica fluix o llegeix gairebé tot el text de la pantalla.",
      "Parla molt fluix o només llegeix sense mirar la classe.",
      "25%"
    ],
    [
      "4. Treball en equip (Només propi grup i autoavaluació)",
      "Ha fet la seva feina a temps, ha ajudat molt i ha escoltat l'equip.",
      "Ha complert la seva part i ha col·laborat bé amb el grup.",
      "Ha treballat una mica a la seva o ha ajudat poc l'equip.",
      "No ha acabat la seva part o no ha col·laborat amb el grup.",
      "25%"
    ]
  ]
};

/**
 * ==============================================================================
 * MOTOR MESTRE CLONADOR DE SdA A GOOGLE DRIVE (MODE CENTRE AUTÒNOM)
 * Portal de Coneixement del Medi · SdA Hub
 * Autor: David Cordones (2026) · Llicència: AGPL v3
 * ==============================================================================
 *
 * Aquest motor reutilitzable genera a Google Drive (preferiblement dins d'una
 * Unitat Compartida del claustre) un paquet 100 % autosuficient per a cada SdA,
 * sense dependre d'enllaços externs ni del portal web públic.
 *
 * Estructura estàndard creada:
 * ├── 00_LLEGEIX-ME_Guia_Urgencia_Mestre_Substitut (còpia a l'arrel)
 * ├── 01_Programacio_Oficial_SdA
 * ├── 02_Guia_Docent_Sessions_S1-S8
 * ├── 03_Dossiers_DUA_Alumnat
 * ├── 04_Plantilles_Equips
 * ├── 05_Avaluacio_CoRubrics_i_Passaport
 * └── 06_Kit_Substitucio_i_Offline
 */

const CONFIG = {
  // Personalitza aquests camps abans d'executar l'script a https://script.new
  NOM_ESCOLA: "[NOM DE L'ESCOLA]",
  CURS: "2026-2027",
  // Opcional: enganxa l'ID de la carpeta "Projectes Medi" dins la Unitat Compartida.
  // Si es deixa buit (""), es crearà a l'arrel de El meu Drive.
  CARPETA_DESTI_ID: "",
  // false = paquet 100 % independent del portal web (recomanat per al Drive del centre).
  INCLOURE_ENLLAC_PORTAL: false
};

/**
 * Punt d'entrada principal. Rep l'objecte `dadesSdA` compilat pel generador.
 */
function executarClonadorSdA(dadesSdA) {
  const paleta = dadesSdA.paleta || {
    primari: "#0F766E",
    secundari: "#0284C7",
    destacat: "#B45309",
    suau: "#F0FDFA"
  };

  const prefixEscola = CONFIG.NOM_ESCOLA && CONFIG.NOM_ESCOLA.trim()
    ? CONFIG.NOM_ESCOLA.trim()
    : "ESCOLA";
  const nomCarpetaArrel = `${dadesSdA.icona || "📁"} [${prefixEscola}] ${dadesSdA.nomCarpeta}`;

  Logger.log("Iniciant clonació autònoma de la SdA: " + nomCarpetaArrel);

  const carpetaPare = obtenirCarpetaDesti_(CONFIG.CARPETA_DESTI_ID);
  const carpetaPrincipal = obtenirOCrearSubcarpeta_(carpetaPare, nomCarpetaArrel);

  const subcarpetes = [
    "01_Programacio_Oficial_SdA",
    "02_Guia_Docent_Sessions_S1-S8",
    "03_Dossiers_DUA_Alumnat",
    "04_Plantilles_Equips",
    "05_Avaluacio_CoRubrics_i_Passaport",
    "06_Kit_Substitucio_i_Offline"
  ];

  const carpetes = {};
  subcarpetes.forEach(nom => {
    carpetes[nom] = obtenirOCrearSubcarpeta_(carpetaPrincipal, nom);
  });

  // 0. Guia d'urgència per al mestre substitut (a 06_ i còpia a l'arrel)
  crearGuiaSubstitut_(dadesSdA, carpetes["06_Kit_Substitucio_i_Offline"], carpetaPrincipal, paleta);

  // 1. Programació oficial resumida/completa en 12 seccions
  crearProgramacioOficial_(dadesSdA, carpetes["01_Programacio_Oficial_SdA"], paleta);

  // 2. Guia docent detallada de les 8 sessions (S1–S8) sense dependre de la web
  crearGuiaSessionsS1S8_(dadesSdA, carpetes["02_Guia_Docent_Sessions_S1-S8"], paleta);

  // 3. Taules d'assignació + Dossier DUA complet + 5 dossiers individuals
  crearDossiersDUA_(dadesSdA, carpetes["03_Dossiers_DUA_Alumnat"], paleta);

  // 4. Plantilles dels equips (slides, guio_teatral o doc)
  crearPlantillesEquips_(dadesSdA, carpetes["04_Plantilles_Equips"], paleta);

  // 5. Rúbrica CoRubrics (Sheets) + Passaport imprimible (Docs)
  crearRubricaCoRubrics_(dadesSdA, carpetes["05_Avaluacio_CoRubrics_i_Passaport"]);
  crearPassaport_(dadesSdA, carpetes["05_Avaluacio_CoRubrics_i_Passaport"], paleta);

  // 6. Nota d'ús offline / recursos HTML locals
  crearNotaOffline_(dadesSdA, carpetes["06_Kit_Substitucio_i_Offline"], paleta);

  Logger.log("Procés completat amb èxit!");
  Logger.log("Enllaç a la carpeta: " + carpetaPrincipal.getUrl());
}

/* --------------------------------------------------------------------------
 * HELPERS DE GOOGLE DRIVE (Idempotents i compatibles amb Unitats Compartides)
 * -------------------------------------------------------------------------- */

function obtenirCarpetaDesti_(carpetaId) {
  const idNet = (carpetaId || "").trim();
  if (idNet) {
    try {
      return DriveApp.getFolderById(idNet);
    } catch (e) {
      Logger.log("AVÍS: No s'ha pogut obrir CARPETA_DESTI_ID (" + idNet + "). S'utilitzarà l'arrel de Drive. Error: " + e.message);
    }
  }
  return DriveApp.getRootFolder();
}

function obtenirOCrearSubcarpeta_(carpetaPare, nom) {
  const existents = carpetaPare.getFoldersByName(nom);
  if (existents.hasNext()) return existents.next();
  return carpetaPare.createFolder(nom);
}

function fitxerJaExisteix_(carpeta, nom) {
  return carpeta.getFilesByName(nom).hasNext();
}

function moureFitxerACarpeta_(fitxerId, carpetaDesti) {
  DriveApp.getFileById(fitxerId).moveTo(carpetaDesti);
}

function configurarMarges_(body) {
  body.setMarginTop(42).setMarginBottom(42).setMarginLeft(48).setMarginRight(48);
}

function aplicarEstilTaula_(taula, colorCapcalera, colorAltern) {
  for (let r = 0; r < taula.getNumRows(); r++) {
    const row = taula.getRow(r);
    for (let c = 0; c < row.getNumCells(); c++) {
      const cell = row.getCell(c);
      cell.setPaddingTop(5).setPaddingBottom(5).setPaddingLeft(7).setPaddingRight(7);
      if (r === 0) {
        cell.setBackgroundColor(colorCapcalera);
        cell.editAsText().setForegroundColor("#FFFFFF").setBold(true).setFontSize(9.5);
      } else {
        if (colorAltern && r === taula.getNumRows() - 1) {
          cell.setBackgroundColor(colorAltern);
        }
        cell.editAsText().setForegroundColor("#1C1917").setFontSize(9);
      }
    }
  }
}

/* --------------------------------------------------------------------------
 * 0. GUIA D'URGÈNCIA PER AL MESTRE SUBSTITUT
 * -------------------------------------------------------------------------- */

function crearGuiaSubstitut_(dades, carpetaKit, carpetaArrel, paleta) {
  const nomDoc = "00_LLEGEIX-ME_Guia_Urgencia_Mestre_Substitut";
  if (fitxerJaExisteix_(carpetaKit, nomDoc)) return;

  const doc = DocumentApp.create(nomDoc);
  const body = doc.getBody();
  configurarMarges_(body);

  body.appendParagraph("GUIA RÀPIDA DE SUBSTITUCIÓ I RELLEU DOCENT")
    .setHeading(DocumentApp.ParagraphHeading.TITLE)
    .editAsText().setForegroundColor(paleta.primari).setBold(true);

  body.appendParagraph(`${dades.titol} · ${dades.cursEtapa} · Curs ${CONFIG.CURS}`)
    .setHeading(DocumentApp.ParagraphHeading.SUBTITLE);

  body.appendParagraph("Aquesta carpeta conté tot el material necessari per desenvolupar la Situació d'Aprenentatge de manera autònoma, sense necessitat de recursos externs.")
    .editAsText().setItalic(true);

  body.appendParagraph("1. Organització de l'aula i Regla 4 + 1")
    .setHeading(DocumentApp.ParagraphHeading.HEADING1)
    .editAsText().setForegroundColor(paleta.secundari);

  body.appendParagraph(dades.resumOrganitzacio || "L'alumnat treballa en 5 equips cooperatius fixes de 5 alumnes seguint la Regla del 4 + 1.");

  if (dades.grups && dades.grups.length > 0) {
    dades.grups.forEach(g => {
      body.appendListItem(`${g.icona || "•"} ${g.titol}`);
    });
  }

  body.appendParagraph("2. Ruta ràpida segons la sessió d'avui")
    .setHeading(DocumentApp.ParagraphHeading.HEADING1)
    .editAsText().setForegroundColor(paleta.secundari);

  const filesSessions = [["Sessió", "Fase 5E", "Consigna immediata per a l'alumnat"]];
  (dades.sessions || []).forEach(s => {
    filesSessions.push([s.codi, s.fase, s.consignaSubstitut || s.resum || ""]);
  });
  if (filesSessions.length > 1) {
    const t = body.appendTable(filesSessions);
    t.setColumnWidth(0, 58);
    t.setColumnWidth(1, 82);
    aplicarEstilTaula_(t, paleta.primari, null);
  }

  body.appendParagraph("3. On trobar cada material dins aquesta carpeta")
    .setHeading(DocumentApp.ParagraphHeading.HEADING1)
    .editAsText().setForegroundColor(paleta.secundari);

  body.appendListItem("01_Programacio_Oficial_SdA: Programació oficial en 12 seccions (Decret 175/2022 i Decret 480/2024).");
  body.appendListItem("02_Guia_Docent_Sessions_S1-S8: Desenvolupament complet pas a pas de les 8 sessions.");
  body.appendListItem("03_Dossiers_DUA_Alumnat: Taules d'assignació d'equips, dossier mestre i dossiers individuals.");
  body.appendListItem("04_Plantilles_Equips: Plantilles editables de treball per a cadascun dels 5 equips.");
  body.appendListItem("05_Avaluacio_CoRubrics_i_Passaport: Rúbrica CoRubrics (Google Sheets) i Passaport imprimible.");
  body.appendListItem("06_Kit_Substitucio_i_Offline: Aquesta guia i indicacions per treballar sense connexió.");

  body.appendParagraph("4. Si falla internet o els dispositius")
    .setHeading(DocumentApp.ParagraphHeading.HEADING1)
    .editAsText().setForegroundColor(paleta.secundari);
  body.appendParagraph(dades.plaOffline || "Tot el projecte es pot seguir en paper: lectura dels dossiers impresos i redacció dels esborranys a la llibreta.");

  if (CONFIG.INCLOURE_ENLLAC_PORTAL && dades.urlPortal) {
    body.appendParagraph("Enllaç opcional de consulta docent: " + dades.urlPortal);
  }

  doc.saveAndClose();
  moureFitxerACarpeta_(doc.getId(), carpetaKit);

  if (!fitxerJaExisteix_(carpetaArrel, nomDoc)) {
    DriveApp.getFileById(doc.getId()).makeCopy(nomDoc, carpetaArrel);
  }
}

/* --------------------------------------------------------------------------
 * 1. PROGRAMACIÓ OFICIAL (12 SECCIONS)
 * -------------------------------------------------------------------------- */

function crearProgramacioOficial_(dades, carpeta, paleta) {
  const nomDoc = `Programacio_Oficial_SdA_${dades.slug}`;
  if (fitxerJaExisteix_(carpeta, nomDoc)) return;

  const doc = DocumentApp.create(nomDoc);
  const body = doc.getBody();
  configurarMarges_(body);

  body.appendParagraph(dades.titol)
    .setHeading(DocumentApp.ParagraphHeading.TITLE)
    .editAsText().setForegroundColor(paleta.primari).setBold(true);
  body.appendParagraph(`Programació Didàctica Oficial (Decret 175/2022 i Decret 480/2024) · ${CONFIG.NOM_ESCOLA} · Curs ${CONFIG.CURS}`)
    .setHeading(DocumentApp.ParagraphHeading.SUBTITLE);

  const seccions = dades.programacioSeccions || [];
  if (seccions.length > 0) {
    seccions.forEach(sec => {
      body.appendParagraph(sec.titol)
        .setHeading(DocumentApp.ParagraphHeading.HEADING1)
        .editAsText().setForegroundColor(paleta.secundari);
      if (sec.text) body.appendParagraph(sec.text);
      if (sec.punts && sec.punts.length > 0) {
        sec.punts.forEach(p => body.appendListItem(p));
      }
    });
  } else {
    body.appendParagraph(dades.resumCurricular || "Afegeix aquí la programació oficial de 12 seccions o puja el fitxer SdA_*_Oficial.docx a aquesta carpeta.");
  }

  if (CONFIG.INCLOURE_ENLLAC_PORTAL && dades.urlPortal) {
    body.appendParagraph("Versió web de referència: " + dades.urlPortal);
  }

  doc.saveAndClose();
  moureFitxerACarpeta_(doc.getId(), carpeta);
}

/* --------------------------------------------------------------------------
 * 2. GUIA DOCENT DETALLADA DE LES 8 SESSIONS (S1–S8)
 * -------------------------------------------------------------------------- */

function crearGuiaSessionsS1S8_(dades, carpeta, paleta) {
  const nomDoc = `Guia_Docent_Sessions_S1-S8_${dades.slug}`;
  if (fitxerJaExisteix_(carpeta, nomDoc)) return;

  const doc = DocumentApp.create(nomDoc);
  const body = doc.getBody();
  configurarMarges_(body);

  body.appendParagraph(`GUIA DOCENT DE SESSIONS (S1–S8): ${dades.titol}`)
    .setHeading(DocumentApp.ParagraphHeading.TITLE)
    .editAsText().setForegroundColor(paleta.primari).setBold(true);

  body.appendParagraph("Seqüència didàctica completa en 8 sessions (Model 5E) per consultar sense dependre de cap web externa.")
    .editAsText().setItalic(true);

  (dades.sessions || []).forEach((s, idx) => {
    if (idx > 0) body.appendPageBreak();
    body.appendParagraph(`${s.codi} · ${s.titol} (${s.fase})`)
      .setHeading(DocumentApp.ParagraphHeading.HEADING1)
      .editAsText().setForegroundColor(paleta.secundari).setBold(true);

    if (s.objectiu) {
      body.appendParagraph("Objectiu de la sessió: " + s.objectiu).editAsText().setBold(true);
    }
    if (s.durada) {
      body.appendParagraph("Durada estimada: " + s.durada);
    }
    if (s.passos && s.passos.length > 0) {
      body.appendParagraph("Desenvolupament pas a pas:")
        .setHeading(DocumentApp.ParagraphHeading.HEADING2)
        .editAsText().setForegroundColor(paleta.primari);
      s.passos.forEach(p => body.appendListItem(p));
    } else if (s.resum) {
      body.appendParagraph(s.resum);
    }
    if (s.dua && s.dua.length > 0) {
      body.appendParagraph("Suports DUA / Atenció a la diversitat:")
        .setHeading(DocumentApp.ParagraphHeading.HEADING2)
        .editAsText().setForegroundColor(paleta.destacat);
      s.dua.forEach(d => body.appendListItem(d));
    }
    if (s.materials && s.materials.length > 0) {
      body.appendParagraph("Materials necessaris: " + s.materials.join(" · "));
    }
  });

  doc.saveAndClose();
  moureFitxerACarpeta_(doc.getId(), carpeta);
}

/* --------------------------------------------------------------------------
 * 3. DOSSIERS DUA I TAULES D'ASSIGNACIÓ D'EQUIPS
 * -------------------------------------------------------------------------- */

function crearDossiersDUA_(dades, carpeta, paleta) {
  const grups = dades.grups || [];
  if (grups.length === 0) return;

  // 3a. Taules d'assignació
  const nomTaules = "00_Taules_Assignacio_Equips_i_Preguntes_Clau";
  if (!fitxerJaExisteix_(carpeta, nomTaules)) {
    const docT = DocumentApp.create(nomTaules);
    const bodyT = docT.getBody();
    configurarMarges_(bodyT);
    bodyT.appendParagraph("TAULES D'ASSIGNACIÓ D'EQUIPS I PREGUNTES CLAU")
      .setHeading(DocumentApp.ParagraphHeading.TITLE)
      .editAsText().setForegroundColor(paleta.primari).setBold(true);
    bodyT.appendParagraph("Ompliu la columna central amb els noms de l'alumnat a la Sessió 1 (Regla 4 + 1).");

    grups.forEach(g => {
      bodyT.appendParagraph(`${g.icona || ""} ${g.titol}`.trim())
        .setHeading(DocumentApp.ParagraphHeading.HEADING2)
        .editAsText().setForegroundColor(paleta.secundari).setBold(true);
      const files = [["Rol / Subtema", "Nom de l'Alumne/a", "Pregunta Clau d'Investigació"]];
      (g.elements || []).forEach(el => {
        files.push([el.etiqueta, "", el.preguntaClau || ""]);
      });
      const t = bodyT.appendTable(files);
      t.setColumnWidth(0, 155);
      t.setColumnWidth(1, 115);
      aplicarEstilTaula_(t, paleta.primari, paleta.suau);
    });
    docT.saveAndClose();
    moureFitxerACarpeta_(docT.getId(), carpeta);
  }

  // 3b. Dossier mestre + 5 dossiers individuals
  const nomComplet = "01_Dossier_DUA_Complet_5_Equips";
  const crearComplet = !fitxerJaExisteix_(carpeta, nomComplet);
  const docC = crearComplet ? DocumentApp.create(nomComplet) : null;
  const bodyC = docC ? docC.getBody() : null;
  if (bodyC) {
    configurarMarges_(bodyC);
    bodyC.appendParagraph(`DOSSIERS D'INVESTIGACIÓ DUA: ${dades.titol}`)
      .setHeading(DocumentApp.ParagraphHeading.TITLE)
      .editAsText().setForegroundColor(paleta.primari).setBold(true);
    bodyC.appendParagraph("Consell: Obre l'Esquema lateral de Google Docs per saltar directament a cada equip.");
  }

  grups.forEach((g, idx) => {
    if (bodyC) {
      if (idx > 0) bodyC.appendPageBreak();
      escriureDossierGrup_(bodyC, g, paleta);
    }

    const nomInd = `Dossier_DUA_${g.titol}`;
    if (!fitxerJaExisteix_(carpeta, nomInd)) {
      const docI = DocumentApp.create(nomInd);
      const bodyI = docI.getBody();
      configurarMarges_(bodyI);
      escriureDossierGrup_(bodyI, g, paleta);
      docI.saveAndClose();
      moureFitxerACarpeta_(docI.getId(), carpeta);
    }
  });

  if (docC) {
    docC.saveAndClose();
    moureFitxerACarpeta_(docC.getId(), carpeta);
  }
}

function escriureDossierGrup_(body, grup, paleta) {
  body.appendParagraph(`${grup.icona || ""} ${grup.titol}`.trim())
    .setHeading(DocumentApp.ParagraphHeading.HEADING1)
    .editAsText().setForegroundColor(paleta.primari).setBold(true);

  if (grup.lema) {
    body.appendParagraph(grup.lema).editAsText().setForegroundColor(paleta.destacat).setBold(true).setItalic(true);
  }

  (grup.elements || []).forEach(el => {
    body.appendParagraph(el.nomComplet || el.etiqueta)
      .setHeading(DocumentApp.ParagraphHeading.HEADING2)
      .editAsText().setForegroundColor(paleta.secundari).setBold(true);
    if (el.resum) body.appendParagraph(el.resum);
    (el.punts || []).forEach(pt => body.appendListItem(pt));
    if (el.preguntaClau) {
      body.appendParagraph("Pregunta clau: " + el.preguntaClau)
        .editAsText().setForegroundColor(paleta.primari).setBold(true);
    }
  });

  if (grup.curiositats && grup.curiositats.length > 0) {
    const tCur = body.appendTable([
      ["Sabies que...? (Curiositats per a la recerca)"],
      [grup.curiositats.map((c, i) => `${i + 1}. ${c}`).join("\n")]
    ]);
    tCur.getRow(0).getCell(0).setBackgroundColor(paleta.destacat)
      .editAsText().setForegroundColor("#FFFFFF").setBold(true);
    tCur.getRow(1).getCell(0).setBackgroundColor("#FFFBEB");
  }
}

/* --------------------------------------------------------------------------
 * 4. PLANTILLES EDITABLES PER ALS EQUIPS (slides | guio_teatral | doc)
 * -------------------------------------------------------------------------- */

function crearPlantillesEquips_(dades, carpeta, paleta) {
  const tipus = dades.tipusProducte || "slides";
  const grups = dades.grups || [];

  grups.forEach(g => {
    if (tipus === "slides") {
      crearPlantillaSlidesEquip_(dades, g, carpeta);
    } else {
      crearPlantillaDocEquip_(dades, g, carpeta, paleta, tipus === "guio_teatral");
    }
  });
}

function crearPlantillaSlidesEquip_(dades, g, carpeta) {
  const nom = `Presentacio_${g.titol} (7 Diapositives)`;
  if (fitxerJaExisteix_(carpeta, nom)) return;

  const deck = SlidesApp.create(nom);
  const s1 = deck.getSlides()[0];
  s1.insertTextBox(`${dades.titol}\n${g.titol}`, 50, 80, 620, 100)
    .getText().getTextStyle().setFontSize(24).setBold(true);
  s1.insertTextBox(`Curs ${CONFIG.CURS} · Membres de l'equip (Regla 4 + 1):\n1. ____________  2. ____________  3. ____________\n4. ____________  5. (Ecosocial/Narrador): ____________`, 50, 200, 620, 150)
    .getText().getTextStyle().setFontSize(13);

  const elements = g.elements || [];
  for (let i = 0; i < 5; i++) {
    const el = elements[i] || { etiqueta: `Subtema ${i + 1}`, preguntaClau: "" };
    const s = deck.appendSlide();
    s.insertTextBox(`${el.etiqueta}\nMembre responsable: ______________________`, 40, 28, 640, 62)
      .getText().getTextStyle().setFontSize(19).setBold(true);
    s.insertTextBox(`IDEES CLAU (amb paraules pròpies):\n• \n• \n• \n\nPregunta guia: ${el.preguntaClau || ""}`, 40, 110, 320, 260)
      .getText().getTextStyle().setFontSize(12);
    s.insertTextBox("[ESPAI PER A IMATGE / ESQUEMA]\n\nPeu de foto:\nFont:", 380, 110, 300, 260)
      .getText().getTextStyle().setFontSize(11).setItalic(true);
  }

  const s7 = deck.appendSlide();
  s7.insertTextBox("Conclusions i Compromís de l'Equip", 40, 30, 640, 60)
    .getText().getTextStyle().setFontSize(22).setBold(true);
  s7.insertTextBox("QUÈ HEM APRÈS?\n• \n• \n\nPREGUNTES PER AL CONCURS (1 certa i 2 falses):\n1. \n2. ", 40, 115, 640, 250)
    .getText().getTextStyle().setFontSize(13);

  deck.saveAndClose();
  moureFitxerACarpeta_(deck.getId(), carpeta);
}

function crearPlantillaDocEquip_(dades, g, carpeta, paleta, esTeatre) {
  const prefix = esTeatre ? "Guio_Teatral_" : "Dossier_Treball_";
  const nom = `${prefix}${g.titol}`;
  if (fitxerJaExisteix_(carpeta, nom)) return;

  const doc = DocumentApp.create(nom);
  const body = doc.getBody();
  configurarMarges_(body);

  body.appendParagraph(`${esTeatre ? "GUIÓ TEATRAL" : "PLANTILLA DE TREBALL"}: ${g.titol}`)
    .setHeading(DocumentApp.ParagraphHeading.HEADING1)
    .editAsText().setForegroundColor(paleta.primari).setBold(true);

  const files = [["Rol (Regla 4 + 1)", "Subtema / Personatge", "Alumne/a"]];
  (g.elements || []).forEach((el, idx) => {
    files.push([idx === 4 ? "Rol 5 (4+1)" : `Rol ${idx + 1}`, el.etiqueta, "[Nom]"]);
  });
  aplicarEstilTaula_(body.appendTable(files), paleta.primari, paleta.suau);

  if (esTeatre) {
    ["ACTE 1 · INICI I CONTEXT", "ACTE 2 · CONFLICTE I DESENVOLUPAMENT", "ACTE 3 · RESOLUCIÓ I CONNEXIÓ PRESENT"].forEach(acte => {
      body.appendParagraph(acte)
        .setHeading(DocumentApp.ParagraphHeading.HEADING2)
        .editAsText().setForegroundColor(paleta.secundari);
      body.appendParagraph("[Escriviu aquí els diàlegs i acotacions...]");
    });
  } else {
    body.appendParagraph("DESENVOLUPAMENT DE L'EQUIP")
      .setHeading(DocumentApp.ParagraphHeading.HEADING2)
      .editAsText().setForegroundColor(paleta.secundari);
    body.appendParagraph("[Redacteu aquí les idees principals i conclusions de l'equip...]");
  }

  doc.saveAndClose();
  moureFitxerACarpeta_(doc.getId(), carpeta);
}

/* --------------------------------------------------------------------------
 * 5. AVALUACIÓ (CORUBRICS + PASSAPORT)
 * -------------------------------------------------------------------------- */

function crearRubricaCoRubrics_(dades, carpeta) {
  const nom = `Rubrica_CoRubrics_${dades.slug}`;
  if (fitxerJaExisteix_(carpeta, nom)) return;
  const rows = dades.rubricaRows || [];
  if (rows.length === 0) return;

  const ss = SpreadsheetApp.create(nom);
  const sheet = ss.getActiveSheet();
  sheet.setName("Rúbrica");
  sheet.getRange(1, 1, rows.length, rows[0].length).setValues(rows);
  SpreadsheetApp.flush();
  moureFitxerACarpeta_(ss.getId(), carpeta);
}

function crearPassaport_(dades, carpeta, paleta) {
  const nom = `Passaport_Oient_Actiu_${dades.slug}`;
  if (fitxerJaExisteix_(carpeta, nom)) return;

  const doc = DocumentApp.create(nom);
  const body = doc.getBody();
  configurarMarges_(body);

  body.appendParagraph(`PASSAPORT DE L'OIENT / ESPECTADOR ACTIU — ${dades.titol}`)
    .setHeading(DocumentApp.ParagraphHeading.HEADING1)
    .editAsText().setForegroundColor(paleta.primari).setBold(true);
  body.appendParagraph("Nom: _______________________________   Curs: ________");

  for (let i = 1; i <= 4; i++) {
    body.appendParagraph(`EXPOSICIÓ ${i} — Equip: ___________________________`)
      .setHeading(DocumentApp.ParagraphHeading.HEADING2)
      .editAsText().setForegroundColor(paleta.secundari);
    body.appendParagraph("1. Idea clau que he après: _______________________________________________");
    body.appendParagraph("2. Dada o curiositat destacada: __________________________________________");
    body.appendParagraph("3. Felicitació positiva: _________________________________________________");
  }

  doc.saveAndClose();
  moureFitxerACarpeta_(doc.getId(), carpeta);
}

/* --------------------------------------------------------------------------
 * 6. NOTA PER A RECURSOS OFFLINE / HTML LOCALS
 * -------------------------------------------------------------------------- */

function crearNotaOffline_(dades, carpeta, paleta) {
  const nom = "01_NOTA_Materials_Offline_i_PDI";
  if (fitxerJaExisteix_(carpeta, nom)) return;

  const doc = DocumentApp.create(nom);
  const body = doc.getBody();
  configurarMarges_(body);

  body.appendParagraph("MATERIALS OFFLINE I RECURSOS PER A LA PDI")
    .setHeading(DocumentApp.ParagraphHeading.HEADING1)
    .editAsText().setForegroundColor(paleta.primari).setBold(true);
  body.appendParagraph("Si aquesta SdA inclou presentacions HTML5 interactives o bastides en HTML, podeu desar-les directament en aquesta carpeta. Qualsevol docent les pot descarregar i obrir amb el navegador sense necessitat d'internet ni enllaços externs.");

  if (dades.recursosOffline && dades.recursosOffline.length > 0) {
    body.appendParagraph("Fitxers recomanats per arxivar aquí:");
    dades.recursosOffline.forEach(r => body.appendListItem(r));
  }

  doc.saveAndClose();
  moureFitxerACarpeta_(doc.getId(), carpeta);
}
