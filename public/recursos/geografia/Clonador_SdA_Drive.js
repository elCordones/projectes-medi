/**
 * Script generat automàticament amb scripts/generar-clonador-drive.mjs
 * SdA: El Mosaic de Paisatges: Geografia de Catalunya i d'Espanya
 *
 * COM EXECUTAR:
 * 1. Obre https://script.new i enganxa aquest codi complet.
 * 2. Ajusta CONFIG (NOM_ESCOLA, CURS, CARPETA_DESTI_ID opcional).
 * 3. Executa la funció 'crearEstructuraProjecte_geografia' i accepta els permisos de Drive/Docs/Sheets.
 */

function crearEstructuraProjecte_geografia() {
  executarClonadorSdA(DADES_SDA);
}

const DADES_SDA = {
  "slug": "geografia",
  "icona": "🗺️",
  "nomCarpeta": "SdA 2 - Geografia de Catalunya i Espanya (5è i 6è)",
  "titol": "El Mosaic de Paisatges: Geografia de Catalunya i d'Espanya",
  "cursEtapa": "Cicle Superior (5è Catalunya / 6è Espanya)",
  "tipusProducte": "slides",
  "urlPortal": "https://elcordones.github.io/projectes-medi/geografia/",
  "paleta": {
    "primari": "#15803D",
    "secundari": "#0369A1",
    "destacat": "#B45309",
    "suau": "#F0FDF4"
  },
  "resumOrganitzacio": "5 equips cooperatius fixes de 5 alumnes (1. La Costa, 2. La Muntanya, 3. La Plana, 4. El Clima, 5. Els Rius) seguint la Regla del 4 + 1: els alumnes 1–4 investiguen geografia física i l'Alumne 5 assumeix sempre la sostenibilitat, la sequera i l'impacte ecosocial.",
  "plaOffline": "Tota la feina es pot continuar en analògic: els alumnes llegeixen els dossiers DUA impresos (o el llibre/atles de consulta), redacten el seu esborrany a la llibreta de Medi, fan el Mapa Conceptual del Territori en A4 i assagen l'exposició oral directament a l'aula.",
  "recursosOffline": [
    "SdA_Geografia_Oficial.docx (Programació oficial completa en 12 seccions)"
  ],
  "programacioSeccions": [
    {
      "titol": "1. Dades identificatives",
      "punts": [
        "Títol: El Mosaic de Paisatges: Geografia de Catalunya (5è) i d'Espanya (6è).",
        "Àrea principal: Coneixement del Medi Natural, Social i Cultural.",
        "Temporització: 8 sessions de 90 minuts (Model 5E).",
        "Metodologia: Model Puzle de 5 equips de 5 alumnes amb la Regla del 4 + 1.",
        "Producte final: Presentació de 7 diapositives (Google Slides), Congrés Geogràfic oral i Mapa Conceptual del Territori."
      ]
    },
    {
      "titol": "2. Descripció i Gran Repte",
      "text": "Explorar la diversitat de paisatges de Catalunya i d'Espanya (costa, muntanya, plana, climes i rius) i comprendre com la geografia física condiciona la vida humana, la gestió de l'aigua i els reptes de la sequera i el canvi climàtic."
    },
    {
      "titol": "3. Competències específiques i transversals",
      "punts": [
        "Competències específiques de Medi: C1, C2, C3, C5 i C6 (Decret 175/2022 i Decret 480/2024).",
        "Competències transversals: Ciutadana, CPSAA i Digital."
      ]
    },
    {
      "titol": "4. Avaluació competencial triangular 360°",
      "punts": [
        "50 % Docent (rúbrica oficial + Mapa Conceptual).",
        "20 % Coavaluació entre iguals de l'exposició (S7, ítems 1–3 de CoRubrics).",
        "15 % Coavaluació interna d'equip (S8, ítems 1–4).",
        "15 % Autoavaluació (S8) + Gran Quizizz cooperatiu."
      ]
    }
  ],
  "sessions": [
    {
      "codi": "S1",
      "fase": "Enganxa",
      "titol": "Llançament del repte «El Gran Viatge pel Territori» i equips",
      "objectiu": "Activar la curiositat davant els paisatges contrastats de Catalunya (5è) o Espanya (6è) i constituir els 5 equips cooperatius (Regla 4 + 1).",
      "durada": "90 min",
      "consignaSubstitut": "Seieu a la vostra taula d'equip (1 a 5), repartiu-vos els 5 subtemes i obriu la presentació compartida a Google Drive.",
      "passos": [
        "Presentació de fotografies contrastades (cims nevats, deserts/zones seques, costes i embassaments) — 20 min.",
        "Rutina de pensament inicial («Què en sé?») — 15 min.",
        "Formació dels 5 equips cooperatius i assignació dels rols 4 + 1 — 25 min.",
        "Obertura de la presentació de 7 diapositives a Google Slides — 30 min."
      ],
      "dua": [
        "Imatges de gran contrast i taula d'assignació visible."
      ],
      "materials": [
        "Taules d'assignació d'equips (carpeta 03)",
        "Presentacions Google Slides (carpeta 04)"
      ]
    },
    {
      "codi": "S2",
      "fase": "Explora",
      "titol": "Investigació guiada al Dossier DUA",
      "objectiu": "Extreure els conceptes geogràfics clau del Dossier DUA i respondre la pregunta clau a la llibreta evitant copiar i enganxar.",
      "durada": "90 min",
      "consignaSubstitut": "Obriu el dossier de consulta, llegiu el vostre subtema individualment i responeu la pregunta clau a la vostra llibreta.",
      "passos": [
        "Recordatori del repte i consignes de lectura activa — 10 min.",
        "Lectura individual del subtema propi al Dossier DUA — 45 min.",
        "Redacció de la resposta a la pregunta clau a la llibreta — 25 min.",
        "Contrast ràpid amb l'equip — 10 min."
      ],
      "dua": [
        "Dossiers DUA per pestanyes o impresos en paper."
      ],
      "materials": [
        "Dossiers DUA (carpeta 03)",
        "Llibreta de Medi"
      ]
    },
    {
      "codi": "S3",
      "fase": "Explica",
      "titol": "Redacció individual a Slides (Text primer)",
      "objectiu": "Redactar 3–4 punts essencials amb paraules pròpies a la diapositiva individual (2–6) abans d'afegir imatges.",
      "durada": "90 min",
      "consignaSubstitut": "Regla de text primer: escriviu 3 o 4 idees amb paraules pròpies a la vostra diapositiva individual. Prohibit posar fotos encara.",
      "passos": [
        "Modelatge d'una síntesi clara a la PDI — 10 min.",
        "Redacció individual a les diapositives 2–6 — 50 min.",
        "Revisió en parelles dins l'equip — 20 min.",
        "Poliment final del text — 10 min."
      ],
      "dua": [
        "Plantilla guiada de 7 diapositives amb espai reservat."
      ],
      "materials": [
        "Presentacions Google Slides (carpeta 04)"
      ]
    },
    {
      "codi": "S4",
      "fase": "Elabora 1",
      "titol": "Disseny visual, conclusió d'equip i preguntes test",
      "objectiu": "Inserir mapes i fotos amb peu i font, redactar la Diapositiva 7 i elaborar 2–3 preguntes test per al concurs de la S8.",
      "durada": "90 min",
      "consignaSubstitut": "Afegiu una foto o mapa amb la font citada, redacteu la diapositiva 7 de conclusions d'equip i escriviu 2 preguntes per al concurs.",
      "passos": [
        "Cerca i inserció de mapes/fotografies amb font citada — 35 min.",
        "Redacció consensuada de la Diapositiva 7 (conclusió i compromís ecosocial) — 25 min.",
        "Creació de 2–3 preguntes tipus test (1 certa i 2 falses) — 20 min.",
        "Revisió final de la presentació — 10 min."
      ],
      "dua": [
        "Model de peu de foto i citació de fonts."
      ],
      "materials": [
        "Presentacions Google Slides (carpeta 04)"
      ]
    },
    {
      "codi": "S5",
      "fase": "Elabora 2",
      "titol": "Síntesi: Mapa Conceptual del Territori",
      "objectiu": "Interconnectar muntanyes, rius, climes, planes i ciutats amb connectors verbals explícits en un mapa conceptual individual.",
      "durada": "90 min",
      "consignaSubstitut": "Completem individualment el Mapa Conceptual del Territori connectant muntanyes, climes i rius amb fletxes i connectors.",
      "passos": [
        "Explicació i exemple de connectors («neix a», «condiciona», «desemboca a») — 15 min.",
        "Elaboració individual del Mapa Conceptual del Territori — 50 min.",
        "Validació en parelles i posada en comú — 25 min."
      ],
      "dua": [
        "Connectors suggerits i estructura base per a qui ho necessiti."
      ],
      "materials": [
        "Full A4 / A3 per al Mapa Conceptual",
        "Dossiers i presentacions de consulta"
      ]
    },
    {
      "codi": "S6",
      "fase": "Avalua 1",
      "titol": "Assaig general oral i validació creuada",
      "objectiu": "Assajar l'exposició oral cronometrant 1'30'' per persona (màx. 8 min/equip) amb retorn entre iguals.",
      "durada": "90 min",
      "consignaSubstitut": "Assagem l'exposició oral amb cronòmetre: 1 minut i mig per persona (màxim 8 minuts per equip). L'equip parella avalua amb la diana.",
      "passos": [
        "Preparació de les notes de l'orador — 20 min.",
        "Assaig creuat entre parelles d'equips amb cronòmetre — 45 min.",
        "Millores finals segons el retorn rebut — 25 min."
      ],
      "dua": [
        "Targetes de paraules clau per no llegir literalment la pantalla."
      ],
      "materials": [
        "Presentacions Google Slides",
        "Cronòmetre i diana d'assaig"
      ]
    },
    {
      "codi": "S7",
      "fase": "Avalua 2",
      "titol": "Congrés Geogràfic escolar i CoRubrics",
      "objectiu": "Exposar davant el grup-classe mentre el públic omple el Passaport de l'Oient Actiu i valora els ítems 1–3 de CoRubrics.",
      "durada": "90 min",
      "consignaSubstitut": "Congrés oral davant la classe: l'equip ponent exposa a la PDI i la resta del grup omple el Passaport de l'Oient Actiu i CoRubrics (ítems 1–3; deixeu el 4 en blanc).",
      "passos": [
        "Obertura del Congrés Geogràfic — 5 min.",
        "Exposicions dels 5 equips amb torn breu de preguntes — 65 min.",
        "Registre al Passaport i coavaluació CoRubrics (ítems 1–3) — 15 min.",
        "Tancament i valoració positiva — 5 min."
      ],
      "dua": [
        "Passaport estructurat i rúbrica simplificada DUA."
      ],
      "materials": [
        "Passaport de l'Oient Actiu (carpeta 05)",
        "Rúbrica CoRubrics (carpeta 05)"
      ]
    },
    {
      "codi": "S8",
      "fase": "Avalua 3",
      "titol": "Gran Quizizz, coavaluació d'equip i retorn 360°",
      "objectiu": "Comprovar la comprensió global amb el Quizizz cooperatiu, fer la coavaluació d'equip i l'autoavaluació (ítem 4 inclòs) i tancar el projecte.",
      "durada": "90 min",
      "consignaSubstitut": "Juguem el Gran Quizizz cooperatiu de classe, omplim la coavaluació interna d'equip a CoRubrics (ara amb l'ítem 4) i fem la reflexió de tancament.",
      "passos": [
        "Gran concurs Quizizz / Kahoot cooperatiu — 25 min.",
        "Coavaluació interna i autoavaluació a CoRubrics (ítems 1–4) — 25 min.",
        "Lectura del retorn 360° i reflexió final — 30 min.",
        "Celebració i arxiu de materials — 10 min."
      ],
      "dua": [
        "Lectura en veu alta de preguntes i frases guia per a l'autoavaluació."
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
      "icona": "🏖️",
      "titol": "Equip 1 · El Relleu de la Costa",
      "lema": "«On el mar esculpeix penya-segats, platges i deltes»",
      "elements": [
        {
          "etiqueta": "1. Costa Brava / Llevant",
          "preguntaClau": "Com es formen els penya-segats i les cales de costa alta i rocosa?",
          "punts": [
            "Alternança de caps, cales i penya-segats modelats per l'onatge."
          ]
        },
        {
          "etiqueta": "2. Costa Central / Garraf",
          "preguntaClau": "Quines diferències hi ha entre una costa rocosa i una costa baixa i sorrenca?",
          "punts": [
            "Platges extenses, massissos costaners i urbanització litoral."
          ]
        },
        {
          "etiqueta": "3. Costa Daurada / Sud",
          "preguntaClau": "Per què les costes més baixes acumulen platges més amples de sorra fina?",
          "punts": [
            "Corrents litorals suaus i aportació de sediments."
          ]
        },
        {
          "etiqueta": "4. Deltes i Ries",
          "preguntaClau": "Què és un delta i què és una ria? Com es diferencien?",
          "punts": [
            "Deltes (Ebre, Llobregat) formats per sedimentació fluvial; ries gallegues inundades pel mar."
          ]
        },
        {
          "etiqueta": "5. Ecosocial (4+1)",
          "preguntaClau": "Com afecten el turisme massiu, els temporals i la pujada del mar a la costa?",
          "punts": [
            "Regressió de platges, protecció de dunes i gestió sostenible del litoral (ODS 13 i 14)."
          ]
        }
      ],
      "curiositats": [
        "El litoral combina costes altes i baixes que canvien amb cada temporal.",
        "Les dunes litorals actuen com a barreres naturals contra les onades."
      ]
    },
    {
      "id": 2,
      "icona": "⛰️",
      "titol": "Equip 2 · El Relleu de Muntanya",
      "lema": "«Les grans serralades que dibuixen el nostre horitzó»",
      "elements": [
        {
          "etiqueta": "1. Pirineus / Serralades Exteriors",
          "preguntaClau": "Quines són les principals serralades del nord i quins són els seus cims més alts?",
          "punts": [
            "Pirineus (Pica d'Estats / Aneto), Serralada Cantàbrica i Sistemes Bètics (Mulhacén)."
          ]
        },
        {
          "etiqueta": "2. Prepirineus / Meseta",
          "preguntaClau": "Quina diferència d'alçada i forma hi ha entre Pirineus i Prepirineus?",
          "punts": [
            "Relleus calcaris més suaus, serres paral·leles i congostos."
          ]
        },
        {
          "etiqueta": "3. Cims Alts",
          "preguntaClau": "Com canvien la temperatura i la vegetació a mesura que pugem en altitud?",
          "punts": [
            "Baixada de temperatura (~0,6 °C cada 100 m) i pisos de vegetació."
          ]
        },
        {
          "etiqueta": "4. Valls i Ports",
          "preguntaClau": "Per què les valls i els colls són essencials per comunicar territoris?",
          "punts": [
            "Valls glacials/fluvials i passos naturals per a camins, pobles i ramaderia."
          ]
        },
        {
          "etiqueta": "5. Ecosocial (4+1)",
          "preguntaClau": "Quins riscos ambientals i socials afronten els pobles de muntanya?",
          "punts": [
            "Despoblament, allaus, gestió forestal i protecció de parcs naturals (ODS 15)."
          ]
        }
      ],
      "curiositats": [
        "La Pica d'Estats (3.143 m) és el cim més alt de Catalunya.",
        "El Teide (3.715 m), a Tenerife, és el cim més alt d'Espanya."
      ]
    },
    {
      "id": 3,
      "icona": "🌾",
      "titol": "Equip 3 · El Relleu de la Plana",
      "lema": "«Allà on s'estenen els conreus, les infraestructures i les ciutats»",
      "elements": [
        {
          "etiqueta": "1. Depressió Central / Meseta Nord",
          "preguntaClau": "Per què les depressions interiors i la Meseta són grans extensions planes?",
          "punts": [
            "Zones enfonsades omplertes de sediments durant milions d'anys."
          ]
        },
        {
          "etiqueta": "2. Terres de Ponent / Meseta Sud",
          "preguntaClau": "Quins conreus predominen a les planes i per què?",
          "punts": [
            "Cereal, fruiters, vinya i olivera adaptats al sòl fèrtil i al regadiu."
          ]
        },
        {
          "etiqueta": "3. Conreus i Paisatge Agrari",
          "preguntaClau": "Quina diferència hi ha entre agricultura de secà i de regadiu?",
          "punts": [
            "Secà (pluja natural) vs. regadiu (canals i reg eficient per degoteig)."
          ]
        },
        {
          "etiqueta": "4. Ciutats i Comunicacions",
          "preguntaClau": "Per què les grans ciutats i carreteres s'han situat sovint a les planes?",
          "punts": [
            "Facilitat de construcció, transport i accés a terres de conreu."
          ]
        },
        {
          "etiqueta": "5. Ecosocial (4+1)",
          "preguntaClau": "Com afecta el canvi climàtic i la sequera a les planes agrícoles?",
          "punts": [
            "Estalvi d'aigua, desertificació i equilibri entre ciutat i camp (ODS 2 i 13)."
          ]
        }
      ],
      "curiositats": [
        "Una gran part dels aliments que consumim provenen de les planes de regadiu i secà.",
        "Els regadius per degoteig poden estalviar més del 50 % d'aigua respecte al reg a manta."
      ]
    },
    {
      "id": 4,
      "icona": "☀️",
      "titol": "Equip 4 · Els Climes del Territori",
      "lema": "«De les pluges atlàntiques a la sequedat mediterrània»",
      "elements": [
        {
          "etiqueta": "1. Mediterrani Litoral",
          "preguntaClau": "Quines són les característiques del clima mediterrani de costa?",
          "punts": [
            "Hiverns suaus, estius calorosos i sequera estival amb pluges concentrades a la tardor."
          ]
        },
        {
          "etiqueta": "2. Continentalitzat",
          "preguntaClau": "Per què lluny del mar fa més fred a l'hivern i més calor a l'estiu?",
          "punts": [
            "Manca de l'efecte regulador del mar: gran amplitud tèrmica."
          ]
        },
        {
          "etiqueta": "3. Alta Muntanya",
          "preguntaClau": "Com és el clima als cims alts i per què hi plou i hi neva més?",
          "punts": [
            "Temperatures fredes tot l'any i precipitacions abundants en forma de neu."
          ]
        },
        {
          "etiqueta": "4. Atlàntic (i Subtropical)",
          "preguntaClau": "Per què el nord peninsular és verd tot l'any?",
          "punts": [
            "Pluges regulars i abundants amb temperatures suaus (i clima subtropical a Canàries)."
          ]
        },
        {
          "etiqueta": "5. Ecosocial (4+1)",
          "preguntaClau": "Com ens afecten les onades de calor i les pluges torrencials?",
          "punts": [
            "Mitigació del canvi climàtic, zones verdes urbanes i adaptació climàtica (ODS 13)."
          ]
        }
      ],
      "curiositats": [
        "Un climograma permet llegir d'un cop d'ull temperatures i pluges de tot un any.",
        "El mar actua com un gran termòstat natural que suavitza les temperatures de la costa."
      ]
    },
    {
      "id": 5,
      "icona": "💧",
      "titol": "Equip 5 · La Xarxa de Rius",
      "lema": "«El cicle de l'aigua que connecta la muntanya amb el mar»",
      "elements": [
        {
          "etiqueta": "1. Vessant Mediterrani",
          "preguntaClau": "Per què molts rius mediterranis tenen cabal irregular?",
          "punts": [
            "Són més curts (excepte l'Ebre) i depenen de pluges estacionals; fortes crescudes i estiatges."
          ]
        },
        {
          "etiqueta": "2. Vessant Cantàbric / Pirineu",
          "preguntaClau": "Com són els rius del vessant cantàbric i pirinenc?",
          "punts": [
            "Rius curts, cabalosos i regulars gràcies a pluges i desgel."
          ]
        },
        {
          "etiqueta": "3. Vessant Atlàntic",
          "preguntaClau": "Per què els rius atlàntics espanyols són els més llargs?",
          "punts": [
            "Recorren tota la Meseta (Duero, Tajo, Guadiana, Guadalquivir) fins a l'Atlàntic."
          ]
        },
        {
          "etiqueta": "4. Conca de l'Ebre",
          "preguntaClau": "Per què la conca de l'Ebre és tan important per a Catalunya i Espanya?",
          "punts": [
            "És el riu més cabalós de la Península i abasteix població, agricultura i energia."
          ]
        },
        {
          "etiqueta": "5. Ecosocial (4+1)",
          "preguntaClau": "Com podem gestionar els embassaments i combatre la sequera?",
          "punts": [
            "Estalvi domèstic, reutilització d'aigua, cabal ecològic i ODS 6."
          ]
        }
      ],
      "curiositats": [
        "El cabal ecològic és el mínim d'aigua que ha de portar un riu perquè hi pugui viure la fauna i flora.",
        "Un embassament guarda aigua a l'hivern i primavera per distribuir-la en època seca."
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
      "1. Explicació del territori",
      "Explica molt clar el relleu, clima o rius amb paraules pròpies i s'entén tot.",
      "Ho explica força bé i s'entén, tot i que falta algun detall o exemple.",
      "L'explicació és una mica curta o confusa en algun lloc o concepte.",
      "Costa entendre què explica o sembla copiat sense haver-ho entès.",
      "30%"
    ],
    [
      "2. Diapositiva i mapes",
      "Diapositiva molt neta, amb poc text i mapes o fotos que ajuden molt.",
      "Diapositiva ordenada i amb bons mapes o fotos, però amb una mica massa text.",
      "Hi ha massa text, costa de llegir o els mapes i imatges ajuden poc.",
      "Diapositiva desordenada, incompleta o sense mapes ni imatges útils.",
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
