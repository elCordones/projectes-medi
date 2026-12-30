/**
 * Script generat automàticament amb scripts/generar-clonador-drive.mjs
 * SdA: Un viatge al cor de Grècia i Roma: Clàssics a Escena
 *
 * COM EXECUTAR:
 * 1. Obre https://script.new i enganxa aquest codi complet.
 * 2. Ajusta CONFIG (NOM_ESCOLA, CURS, CARPETA_DESTI_ID opcional).
 * 3. Executa la funció 'crearEstructuraProjecte_grecs_romans' i accepta els permisos de Drive/Docs/Sheets.
 */

function crearEstructuraProjecte_grecs_romans() {
  executarClonadorSdA(DADES_SDA);
}

const DADES_SDA = {
  "slug": "grecs-romans",
  "icona": "🏛️",
  "nomCarpeta": "SdA 3 - Grecs i Romans: Clàssics a Escena (5è i 6è)",
  "titol": "Un viatge al cor de Grècia i Roma: Clàssics a Escena",
  "cursEtapa": "Cicle Superior (5è i 6è de Primària)",
  "tipusProducte": "guio_teatral",
  "urlPortal": "https://elcordones.github.io/projectes-medi/grecs-romans/",
  "paleta": {
    "primari": "#7C2D12",
    "secundari": "#991B1B",
    "destacat": "#B45309",
    "suau": "#FEF2F2"
  },
  "resumOrganitzacio": "5 equips cooperatius (companyies teatrals) de 5 alumnes seguint la Regla del 4 + 1 dramàtica: els alumnes 1–4 interpreten personatges històrics; l'Alumne 5 és el Narrador/a (Cronista) que connecta el passat clàssic amb els drets humans, la igualtat i el patrimoni d'avui. Producte final: obra teatral de 2 a 4 minuts en 3 actes (sense diapositives!).",
  "plaOffline": "Tot el projecte és plenament operable en analògic: els equips llegeixen els dossiers DUA impresos, redacten el guió teatral en fulls a mà i assagen l'obra directament a l'aula.",
  "recursosOffline": [
    "SdA_Grecs_Romans_Oficial.docx (Programació oficial completa en 12 seccions)",
    "presentacio_projecte_grecs_romans.html (Presentació interactiva PDI · Sessió 1)"
  ],
  "programacioSeccions": [
    {
      "titol": "1. Dades identificatives",
      "punts": [
        "Títol: Un viatge al cor de Grècia i Roma: Clàssics a Escena.",
        "Etapa i curs: Cicle Superior de Primària (5è i 6è).",
        "Àrea principal: Coneixement del Medi Natural, Social i Cultural (amb vincles amb Llengua i Artística).",
        "Temporització: 8 sessions de 90 minuts (Model 5E).",
        "Producte final: Representació teatral de 2 a 4 minuts en 3 actes + preguntes per al Gran Quizizz."
      ]
    },
    {
      "titol": "2. Marc Curricular i Competències",
      "punts": [
        "Decret 175/2022 i Decret 480/2024 de la Generalitat de Catalunya.",
        "Competències específiques: CE1, CE2, CE3, CE7 (Història i Patrimoni: Empúries, Tàrraco, Via Augusta) i CE8 (Ciutadania i Drets Humans)."
      ]
    },
    {
      "titol": "3. Avaluació 360° CoRubrics",
      "punts": [
        "50 % Docent (rúbrica oficial).",
        "20 % Públic Teatre (S7, ítems 1–3).",
        "15 % Coavaluació interna d'equip (S8, ítems 1–4).",
        "15 % Autoavaluació (S8, ítems 1–4) + Gran Quizizz Clàssic."
      ]
    }
  ],
  "sessions": [
    {
      "codi": "S1",
      "fase": "Enganxa",
      "titol": "Llançament PDI i formació de companyies teatrals",
      "objectiu": "Motivar amb la presentació clàssica PDI, explicar la Regla 4 + 1 dramàtica i constituir les 5 companyies teatrals.",
      "durada": "90 min",
      "consignaSubstitut": "Seieu en 5 equips de 5, escolliu quin dels 5 personatges (1–4 o 5 Narrador) farà cadascú i apunteu-vos a la graella.",
      "passos": [
        "Presentació interactiva PDI (presentacio_projecte_grecs_romans.html) — 25 min.",
        "Formació dels 5 equips i assignació dels 5 personatges (4+1) — 35 min.",
        "Obertura dels dossiers i explicació del producte final (obra de 2–4 minuts) — 30 min."
      ],
      "dua": [
        "Visualització clara dels rols i opcions de pergamí-guia per a l'actuació."
      ],
      "materials": [
        "presentacio_projecte_grecs_romans.html",
        "Taules d'assignació d'equips (carpeta 03)"
      ]
    },
    {
      "codi": "S2",
      "fase": "Explora",
      "titol": "Investigació individual al Dossier DUA",
      "objectiu": "Llegir el dossier DUA del personatge propi i respondre les preguntes clau per escrit abans de fer el guió.",
      "durada": "90 min",
      "consignaSubstitut": "Obriu el Dossier DUA del vostre grup, llegiu en silenci el vostre personatge i responeu les preguntes clau per escrit.",
      "passos": [
        "Lectura silenciosa del personatge propi al Dossier DUA — 40 min.",
        "Resposta escrita a les preguntes clau i vocabulari històric — 35 min.",
        "Breu posada en comú inicial — 15 min."
      ],
      "dua": [
        "Dossiers DUA adaptats amb frases d'exemple i curiositats."
      ],
      "materials": [
        "Dossiers DUA (carpeta 03)",
        "Llibreta de Medi"
      ]
    },
    {
      "codi": "S3",
      "fase": "Explica",
      "titol": "Personatges i esquema en 3 actes",
      "objectiu": "Contrast de punts de vista entre els personatges per definir el conflicte històric i completar l'escaleta en 3 actes.",
      "durada": "90 min",
      "consignaSubstitut": "Poseu en comú qui sou cadascú, decidiu el conflicte de la vostra escena i ompliu l'esquema dels 3 actes.",
      "passos": [
        "Presentació oral breu de cada personatge dins l'equip — 25 min.",
        "Definició del conflicte històric central — 20 min.",
        "Redacció de l'escaleta en 3 actes (inici, conflicte, connexió present) — 45 min."
      ],
      "dua": [
        "Estructura guiada en 3 actes amb preguntes disparadores."
      ],
      "materials": [
        "Plantilla de guió teatral (carpeta 04)"
      ]
    },
    {
      "codi": "S4",
      "fase": "Elabora 1",
      "titol": "Redacció del guió teatral i preguntes Quizizz",
      "objectiu": "Redactar els diàlegs complets amb acotacions al Guió Teatral de Google Docs i elaborar 2–3 preguntes test per al Quizizz.",
      "durada": "90 min",
      "consignaSubstitut": "Escriviu els diàlegs i les acotacions entre parèntesis al Guió Teatral de Google Docs i redacteu 2–3 preguntes test per al Quizizz.",
      "passos": [
        "Redacció cooperativa dels diàlegs (Actes 1, 2 i 3) — 55 min.",
        "Revisió de rigor històric i acotacions — 15 min.",
        "Redacció de 2–3 preguntes test (1 certa i 2 falses) — 20 min."
      ],
      "dua": [
        "Frases d'exemple als dossiers per facilitar la redacció."
      ],
      "materials": [
        "Guions teatrals Google Docs (carpeta 04)"
      ]
    },
    {
      "codi": "S5",
      "fase": "Elabora 2",
      "titol": "Lectura dramatitzada, escenografia i atrezzo sostenible",
      "objectiu": "Assajar l'entonació i les pauses amb lectura dramatitzada, decidir posicions escèniques i crear atrezzo reciclat.",
      "durada": "90 min",
      "consignaSubstitut": "Feu la lectura dramatitzada en veu alta, practiqueu els moviments i prepareu l'atrezzo sostenible amb cartolina i robes de casa.",
      "passos": [
        "Lectura dramatitzada en veu alta i ajustos de ritme — 35 min.",
        "Disseny de posicions (mai d'esquena al públic!) — 20 min.",
        "Taller d'atrezzo sostenible amb materials reutilitzats — 35 min."
      ],
      "dua": [
        "Opció de pergamí-guia amb el text per a qui necessiti suport de memòria."
      ],
      "materials": [
        "Guions impresos o digitals",
        "Cartolina i materials reciclats"
      ]
    },
    {
      "codi": "S6",
      "fase": "Avalua 1",
      "titol": "Assaig general creuat i Checklist teatral",
      "objectiu": "Fer un assaig creuat amb parelles d'equips cronometrant 2–4 minuts i oferir feedback amb la Checklist teatral.",
      "durada": "90 min",
      "consignaSubstitut": "Parelles d'equips: un actua amb cronòmetre (2–4 min) i l'altre comprova veu, posició (mai d'esquena!) i la Checklist Teatral.",
      "passos": [
        "Assaig intern ràpid amb atrezzo — 20 min.",
        "Representació creuada per parelles amb cronòmetre i Checklist — 50 min.",
        "Ajustos finals segons el feedback rebut — 20 min."
      ],
      "dua": [
        "Checklist visual i feedback concret i amable."
      ],
      "materials": [
        "Guions i atrezzo",
        "Cronòmetre"
      ]
    },
    {
      "codi": "S7",
      "fase": "Avalua 2",
      "titol": "Estrena «Clàssics a Escena», Passaport i CoRubrics",
      "objectiu": "Celebrar el festival teatral mentre la platea omple el Passaport de l'Espectador i valora els ítems 1–3 de CoRubrics.",
      "durada": "90 min",
      "consignaSubstitut": "Estrena del Festival! Mentre un equip actua, la platea omple el Passaport de l'Espectador i CoRubrics (ítems 1–3; deixeu el 4 en blanc).",
      "passos": [
        "Obertura del Festival «Clàssics a Escena» — 5 min.",
        "5 representacions teatrals (2–4 min cadascuna + canvi d'escena) — 60 min.",
        "Passaport de l'Espectador i coavaluació CoRubrics (ítems 1–3) — 20 min.",
        "Aplaudiment final — 5 min."
      ],
      "dua": [
        "Passaport estructurat per guiar l'escolta activa."
      ],
      "materials": [
        "Passaport de l'Espectador Actiu (carpeta 05)",
        "Rúbrica CoRubrics (carpeta 05)"
      ]
    },
    {
      "codi": "S8",
      "fase": "Avalua 3",
      "titol": "Gran Quizizz Clàssic, coavaluació d'equip i retorn 360°",
      "objectiu": "Comprovar el coneixement històric global amb el Quizizz i completar la coavaluació interna i autoavaluació (ítem 4 inclòs).",
      "durada": "90 min",
      "consignaSubstitut": "Juguem al Gran Quizizz Clàssic, responem la coavaluació d'equip i autoavaluació a CoRubrics (ara incloent l'ítem 4) i llegim el retorn.",
      "passos": [
        "Gran concurs Quizizz Clàssic — 25 min.",
        "Coavaluació interna i autoavaluació a CoRubrics (ítems 1–4) — 25 min.",
        "Lectura del retorn 360° i reflexió final — 30 min.",
        "Tancament i arxiu de materials — 10 min."
      ],
      "dua": [
        "Lectura en veu alta de preguntes i temps generós."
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
      "icona": "🏛️",
      "titol": "Grup 1 · Política, Ciutadania i Poder",
      "lema": "«De l'Assemblea d'Atenes al Senat de Roma: Qui manava i qui decidia?»",
      "elements": [
        {
          "etiqueta": "1. Ciutadà Atenès",
          "nomComplet": "Personatge 1: El Ciutadà Atenès",
          "preguntaClau": "Com funcionava la democràcia a Atenes i què era l'ostracisme?",
          "punts": [
            "Ekklesia (Assemblea) a l'Àgora o Pnyx; només votaven homes lliures atenesos."
          ]
        },
        {
          "etiqueta": "2. Esclau / Dona Grega",
          "nomComplet": "Personatge 2: L'Esclau / La Dona d'Atenes",
          "preguntaClau": "Per què la democràcia grega deixava fora dones, esclaus i estrangers?",
          "punts": [
            "Només el 10–15 % votava; dones al gineceu i esclaus sense drets."
          ]
        },
        {
          "etiqueta": "3. Senador Patrici Romà",
          "nomComplet": "Personatge 3: El Senador Patrici Romà",
          "preguntaClau": "Com governava el Senat a la República Romana?",
          "punts": [
            "300 senadors controlaven el tresor, lleis i 2 cònsols anuals."
          ]
        },
        {
          "etiqueta": "4. Plebeu Romà",
          "nomComplet": "Personatge 4: El Plebeu Romà",
          "preguntaClau": "Com van aconseguir el Tribú de la Plebs i la Llei de les Dotze Taules?",
          "punts": [
            "Vaga del Mont Sacre, dret de veto i lleis escrites en bronze."
          ]
        },
        {
          "etiqueta": "5. Narrador/a (4+1)",
          "nomComplet": "Personatge 5: El Narrador / Cronista",
          "preguntaClau": "Com ha canviat la democràcia avui amb el sufragi universal i els Drets Humans?",
          "punts": [
            "Vot universal (1948) i prohibició de l'esclavitud."
          ]
        }
      ],
      "curiositats": [
        "Idiōtēs era qui no participava en política.",
        "Votaven amb pedretes blanques o negres dins una àmfora."
      ]
    },
    {
      "id": 2,
      "icona": "🏺",
      "titol": "Grup 2 · Vida Quotidiana, Família i Creences",
      "lema": "«De la llar familiar als déus de l'Olimp»",
      "elements": [
        {
          "etiqueta": "1. Pare de Família (Pater)",
          "nomComplet": "Personatge 1: El Pater Familias",
          "preguntaClau": "Quin poder tenia i com es diferenciava una domus d'una insulae?",
          "punts": [
            "Patria potestas; domus rica amb atrium vs. pisos humils insulae."
          ]
        },
        {
          "etiqueta": "2. Dona Grega / Romana",
          "nomComplet": "Personatge 2: La Dona Grega o Romana",
          "preguntaClau": "Com era la vida de les dones a Atenes, Roma i Esparta?",
          "punts": [
            "Gineceu a Atenes, matrona a Roma i més llibertat a Esparta."
          ]
        },
        {
          "etiqueta": "3. Nen/a Escolar",
          "nomComplet": "Personatge 3: El Nen o Nena en Edat Escolar",
          "preguntaClau": "Com s'aprenia a l'antiguitat (tauletes de cera i punxó)?",
          "punts": [
            "Escola no obligatòria ni gratuïta; diferències entre nens i nenes."
          ]
        },
        {
          "etiqueta": "4. Sacerdotessa / Sacerdot",
          "nomComplet": "Personatge 4: La Sacerdotessa o Sacerdot",
          "preguntaClau": "Com imaginaven els déus de l'Olimp i els oracles?",
          "punts": [
            "Politeistes (Zeus=Júpiter, Atena=Minerva) i oracle de Delfos."
          ]
        },
        {
          "etiqueta": "5. Narrador/a (4+1)",
          "nomComplet": "Personatge 5: El Narrador / Cronista",
          "preguntaClau": "Com han evolucionat el dret a l'educació i la igualtat de gènere?",
          "punts": [
            "Educació universal, gratuïta i obligatòria sense càstigs físics."
          ]
        }
      ],
      "curiositats": [
        "Jugaven amb baldufes, xarranca, ossets i nines de terracota.",
        "Els romans van adaptar els déus grecs al llatí."
      ]
    },
    {
      "id": 3,
      "icona": "⛵",
      "titol": "Grup 3 · Comerç, Vies de Comunicació i Territori",
      "lema": "«Del mar Mediterrani a les calçades romanes»",
      "elements": [
        {
          "etiqueta": "1. Mariner Grec",
          "nomComplet": "Personatge 1: El Mariner Comerciant Grec",
          "preguntaClau": "Per què els grecs van fundar Empúries a Catalunya?",
          "punts": [
            "Cabotatge i fundació d'Empúries (Emporion, ~575 aC) per comerciar amb els ibers."
          ]
        },
        {
          "etiqueta": "2. Mercader Romà",
          "nomComplet": "Personatge 2: El Mercader Romà al Fòrum",
          "preguntaClau": "Com va canviar el comerç amb la moneda (denaris, sestercis)?",
          "punts": [
            "Moneda única i domini del Mare Nostrum."
          ]
        },
        {
          "etiqueta": "3. Enginyer de Calçades",
          "nomComplet": "Personatge 3: L'Enginyer de Calçades",
          "preguntaClau": "Com es construïa una calçada i per on passava la Via Augusta?",
          "punts": [
            "4 capes amb mil·liaris; Via Augusta per Girona, Barcelona i Tàrraco."
          ]
        },
        {
          "etiqueta": "4. Agricultor / Artesà",
          "nomComplet": "Personatge 4: L'Agricultor o Artesà",
          "preguntaClau": "Què era la trilogia mediterrània i com es feien les àmfores?",
          "punts": [
            "Blat, vinya i olivera; àmfores per oli, vi i garum."
          ]
        },
        {
          "etiqueta": "5. Narrador/a (4+1)",
          "nomComplet": "Personatge 5: El Narrador / Cronista",
          "preguntaClau": "Com segueixen les nostres carreteres la Via Augusta i com cuidem el Mediterrani?",
          "punts": [
            "AP-7, Euro i protecció marina contra plàstics i sobrepesca."
          ]
        }
      ],
      "curiositats": [
        "El Mont Testaccio a Roma té més de 50 milions d'àmfores buides.",
        "El garum era una salsa de peix fermentat molt preuada."
      ]
    },
    {
      "id": 4,
      "icona": "🎭",
      "titol": "Grup 4 · Art, Arquitectura, Saviesa i Teatre",
      "lema": "«Dels filòsofs i columnes gregues als arcs i aqüeductes de Roma»",
      "elements": [
        {
          "etiqueta": "1. Arquitecte Grec",
          "nomComplet": "Personatge 1: L'Arquitecte Grec",
          "preguntaClau": "Com eren el Partenó i els 3 ordres (dòric, jònic, corinti)?",
          "punts": [
            "Proporció, simetria i marbre blanc."
          ]
        },
        {
          "etiqueta": "2. Enginyer Romà",
          "nomComplet": "Personatge 2: L'Enginyer Romà",
          "preguntaClau": "Com funcionava el Pont del Diable a Tàrraco?",
          "punts": [
            "Arc de mig punt, volta i formigó romà."
          ]
        },
        {
          "etiqueta": "3. Filòsof / Científic",
          "nomComplet": "Personatge 3: El Filòsof o Científic Grec",
          "preguntaClau": "Com va néixer la filosofia per explicar el món amb la raó?",
          "punts": [
            "Sòcrates, Pitàgores, Hipòcrates i Arquimedes."
          ]
        },
        {
          "etiqueta": "4. Actor Clàssic",
          "nomComplet": "Personatge 4: L'Actor o Dramaturg Clàssic",
          "preguntaClau": "En què es diferencien tragèdia i comèdia?",
          "punts": [
            "Theatron, màscares megàfon i coturns."
          ]
        },
        {
          "etiqueta": "5. Narrador/a (4+1)",
          "nomComplet": "Personatge 5: El Narrador / Cronista",
          "preguntaClau": "Per què cal conservar el patrimoni d'Empúries i Tàrraco?",
          "punts": [
            "Tàrraco (UNESCO) i Empúries són memòria viva i fràgil."
          ]
        }
      ],
      "curiositats": [
        "El Pont del Diable fa 210 m de llarg i 27 m d'alt sense ciment entre pedres.",
        "La boca de les màscares teatrals feia de megàfon natural."
      ]
    },
    {
      "id": 5,
      "icona": "🏟️",
      "titol": "Grup 5 · Esport, Espectacles i Oci",
      "lema": "«Dels Jocs Olímpics a l'arena dels gladiadors»",
      "elements": [
        {
          "etiqueta": "1. Atleta Grec",
          "nomComplet": "Personatge 1: L'Atleta Grec",
          "preguntaClau": "Què era la Treva Sagrada als Jocs Olímpics?",
          "punts": [
            "776 aC, cada 4 anys; corona d'olivera i pau durant els Jocs."
          ]
        },
        {
          "etiqueta": "2. Gladiador Romà",
          "nomComplet": "Personatge 2: El Gladiador Romà",
          "preguntaClau": "Com podia un gladiador aconseguir la llibertat?",
          "punts": [
            "Entrenament al ludus i espasa de fusta (rudis)."
          ]
        },
        {
          "etiqueta": "3. Auriga del Circ",
          "nomComplet": "Personatge 3: L'Auriga del Circ Màxim",
          "preguntaClau": "Com eren les curses de quadrigues?",
          "punts": [
            "7 voltes al voltant de la spina; 4 equips (Blaus, Verds, Vermells, Blancs)."
          ]
        },
        {
          "etiqueta": "4. Organitzador (Panem)",
          "nomComplet": "Personatge 4: L'Organitzador (Panem et Circenses)",
          "preguntaClau": "Què significava «pa i circ» per controlar el poble?",
          "punts": [
            "Pa i espectacles gratuïts per evitar revoltes."
          ]
        },
        {
          "etiqueta": "5. Narrador/a (4+1)",
          "nomComplet": "Personatge 5: El Narrador / Cronista",
          "preguntaClau": "Com s'inspiren els Jocs moderns en la pau?",
          "punts": [
            "Jocs moderns (1896), joc net i rebuig de la violència."
          ]
        }
      ],
      "curiositats": [
        "La marató recorda la cursa de Filípides (490 aC).",
        "L'auriga hispanoromà Gai Appuleu Diocles va acumular una fortuna immensa."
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
      "1. Dades històriques i rigor del personatge",
      "Explica dades reals i precises de Grècia o Roma, usa paraules històriques i no fa cap error d'època.",
      "Explica dades correctes del seu personatge, tot i que falta algun detall o paraula específica.",
      "Diu poques dades històriques o té algun petit error o confusió sobre l'època.",
      "No s'hi veu la informació treballada o barreja fets que no existien a Grècia ni a Roma.",
      "35%"
    ],
    [
      "2. Història clara i connexió amb el present",
      "S'entén molt bé el conflicte històric de l'escena i ho connecta clarament amb avui (drets o patrimoni).",
      "S'entén bé què passa a l'escena i esmenta alguna relació amb el món actual.",
      "El conflicte costa una mica d'entendre o la connexió amb el present és molt curta.",
      "Costa entendre què passa a l'escena i no relaciona el passat amb el món d'avui.",
      "25%"
    ],
    [
      "3. Veu, actuació i posada en escena",
      "Se sent fort i clar, mira el públic, interpreta el personatge amb gestos i usa bé l'atrezzo (o el pergamí-guia si cal).",
      "Se sent bé i actua orientat al públic, tot i que pot millorar la gestualitat o dependre menys del paper.",
      "Parla una mica fluix, es mou poc o llegeix gairebé tot el text sense mirar el públic.",
      "Gairebé no se sent, gira l'esquena al públic o no participa en la posada en escena.",
      "20%"
    ],
    [
      "4. Treball en equip (Només propi grup i autoavaluació)",
      "Ha fet bé la seva investigació i part del guió, ha assajat molt i ha ajudat sempre l'equip.",
      "Ha complert la seva part de recerca i guió i ha col·laborat bé als assajos.",
      "Ha participat poc en la recerca, el guió o els assajos, o li ha costat ajudar el grup.",
      "No ha preparat la seva part ni ha col·laborat amb l'equip durant el projecte.",
      "20%"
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
