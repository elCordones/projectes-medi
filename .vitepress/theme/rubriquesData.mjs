export const RUBRIQUES = {
  'geologia-dua': {
    id: 'geologia-dua',
    sda: 'geologia',
    sdaLabel: '🌋 SdA 1 · Geologia',
    title: 'Rúbrica Simplificada DUA (Alumnat i Formulari Únic CoRubrics)',
    description: '4 ítems en llenguatge clar (30% / 20% / 25% / 25%). El públic respon els ítems 1–3 i deixa en blanc el 4.',
    csvFile: '/recursos/rubriques/corubrics-geologia-dua.csv',
    levels: [
      { label: '🌟 Expert', score: 4 },
      { label: '👍 Avançat', score: 3 },
      { label: '🔧 Aprèn', score: 2 },
      { label: '🌱 Novell', score: 1 }
    ],
    rows: [
      {
        criterion: '1. Explicació del tema',
        descriptors: [
          'Ho explica molt clar, amb paraules pròpies i fa entendre bé el tema.',
          'Ho explica força bé i s\'entén, tot i que falta algun detall.',
          'L\'explicació és una mica curta o confusa en algun moment.',
          'Costa entendre què explica o sembla copiat sense haver-ho entès.'
        ],
        weight: '30%'
      },
      {
        criterion: '2. Diapositiva i imatges',
        descriptors: [
          'Diapositiva molt neta, amb poc text i fotos o esquemes que ajuden molt.',
          'Diapositiva ordenada i amb bones imatges, però amb una mica massa text.',
          'Hi ha massa text, costa de llegir o les imatges ajuden poc.',
          'Diapositiva desordenada, incompleta o sense imatges útils.'
        ],
        weight: '20%'
      },
      {
        criterion: '3. Veu, mirada i expressió oral',
        descriptors: [
          'Parla fort i clar, mira el públic i explica sense llegir la pantalla.',
          'Parla clar i mira el públic, però de vegades llegeix la pantalla.',
          'Parla una mica fluix o llegeix gairebé tot el text de la pantalla.',
          'Parla molt fluix o només llegeix sense mirar la classe.'
        ],
        weight: '25%'
      },
      {
        criterion: '4. Treball en equip (Només propi grup i autoavaluació)',
        descriptors: [
          'Ha fet la seva feina a temps, ha ajudat molt i ha escoltat l\'equip.',
          'Ha complert la seva part i ha col·laborat bé amb el grup.',
          'Ha treballat una mica a la seva o ha ajudat poc l\'equip.',
          'No ha acabat la seva part o no ha col·laborat amb el grup.'
        ],
        weight: '25%'
      }
    ]
  },

  'geologia-oficial': {
    id: 'geologia-oficial',
    sda: 'geologia',
    sdaLabel: '🌋 SdA 1 · Geologia',
    title: 'Rúbrica Oficial del Docent (Referència Curricular Completa)',
    description: '6 criteris detallats (25% / 10% / 15% / 15% / 20% / 15%) alineats amb el Decret 175/2022 i 480/2024.',
    csvFile: '/recursos/rubriques/corubrics-geologia-oficial.csv',
    levels: [
      { label: 'Expert / Excel·lent', score: 4 },
      { label: 'Avançat / Notable', score: 3 },
      { label: 'Aprèn / Bé', score: 2 },
      { label: 'Novell / Ha de millorar', score: 1 }
    ],
    rows: [
      {
        criterion: '1. Contingut Científic i Preguntes Clau',
        descriptors: [
          'Informació científica molt precisa, clara i correcta. Respon amb gran claredat la pregunta clau d\'investigació amb vocabulari adequat i paraules pròpies (sense copiar textos).',
          'Informació correcta sobre els fenòmens geològics. Respon la pregunta clau satisfactòriament, tot i que falta aprofundir en algun concepte o detall.',
          'Informació bàsica sobre el fenomen, amb alguna imprecisió o confusió menor. La resposta a la pregunta clau és incompleta.',
          'Informació molt limitada o amb errors científics greus. No respon la pregunta clau o hi ha paràgrafs copiats literalment d\'internet.'
        ],
        weight: '25%'
      },
      {
        criterion: '2. Estructura i Organització (7 Diapositives)',
        descriptors: [
          'Compleix perfectament l\'estructura: portada d\'equip, 4 diapositives de contingut individual, 1 diapositiva ecosocial (Alumne 5) i 1 conclusió col·lectiva.',
          'Compleix l\'estructura de les 7 diapositives, tot i que l\'ordre o la separació de continguts entre membres podria estar més equilibrada.',
          'Falta alguna diapositiva clau o la informació està desordenada i costa de distingir qui ha fet cada part.',
          'Estructura caòtica, incompleta (menys de 5 diapositives) o sense la diapositiva ecosocial ni de conclusió.'
        ],
        weight: '10%'
      },
      {
        criterion: '3. Disseny Visual i Citació de Fonts',
        descriptors: [
          'Ús excel·lent de fotografies reals d\'alta qualitat, esquemes geològics o mapes. Cada imatge té el seu peu explicatiu i la font ben citada. Tipografia i colors harmoniosos.',
          'Bon ús de fotografies i esquemes rellevants. El disseny és net i llegible, tot i que falta citar alguna font o algun peu de foto és massa breu.',
          'Imatges poc clares, pixelades o que aporten poc al contingut. Fonts poc llegibles o sense citar la procedència.',
          'No utilitza recursos visuals o aquests no tenen relació amb el text. Diapositives saturades de text sense cap cura estètica.'
        ],
        weight: '15%'
      },
      {
        criterion: '4. Dimensió Ecosocial i Sostenibilitat (Alumne 5)',
        descriptors: [
          'Analitza de manera crítica els riscos geològics (sismes, volcans, esllavissades) i explica mesures reals de prevenció humana, parcs naturals o Geoparcs de la UNESCO.',
          'Explica els riscos geològics i esmenta mesures de protecció o conservació, tot i que de manera poc detallada.',
          'Esmenta el risc geològic de passada sense connectar-lo clarament amb la vida de les persones ni amb la sostenibilitat.',
          'No tracta la dimensió humana, el risc geològic ni la necessitat de protegir el patrimoni natural.'
        ],
        weight: '15%'
      },
      {
        criterion: '5. Claredat en l\'Expressió Oral',
        descriptors: [
          'Exposició oral molt clara, fluida, amb to de veu segur i ritme adequat. Utilitzen les notes de l\'orador sense llegir la pantalla. Temps de paraula molt ben repartit entre els 5 membres.',
          'Exposició oral clara i entenedora. Miren el públic la major part del temps, tot i que en algun moment llegeixen la diapositiva. Temps de paraula força equilibrat.',
          'Exposició comprensible però amb inseguretats, to baix o tendència a llegir el text de la pantalla. Un o dos membres parlen molt més que la resta.',
          'Exposició confusa, gairebé inaudible o amb interrupcions constants. Lectura literal de la pantalla o membres que no participen a la presentació.'
        ],
        weight: '20%'
      },
      {
        criterion: '6. Treball Cooperatiu en Equip',
        descriptors: [
          'Equip cohesionat: tothom coneix el treball dels companys, s\'ajuden durant l\'elaboració, participen equitativament i responen junts les preguntes del torn de debat.',
          'Bona col·laboració general de l\'equip, amb un repartiment equitatiu de les tasques i suport mutu a l\'aula durant les sessions.',
          'La col·laboració ha estat feble: cadascú ha fet la seva part aïlladament sense coordinació estètica ni suport mutu.',
          'Manca evident de treball en equip: conflictes no resolts, tasques inacabades o un sol alumne assumint la feina dels altres.'
        ],
        weight: '15%'
      }
    ]
  },

  'geografia-dua': {
    id: 'geografia-dua',
    sda: 'geografia',
    sdaLabel: '🗺️ SdA 2 · Geografia',
    title: 'Rúbrica Simplificada DUA (Alumnat i Formulari Únic CoRubrics)',
    description: '4 ítems en llenguatge clar (30% / 20% / 25% / 25%). El públic respon els ítems 1–3 i deixa en blanc el 4.',
    csvFile: '/recursos/rubriques/corubrics-geografia-dua.csv',
    levels: [
      { label: '🌟 Expert', score: 4 },
      { label: '👍 Avançat', score: 3 },
      { label: '🔧 Aprèn', score: 2 },
      { label: '🌱 Novell', score: 1 }
    ],
    rows: [
      {
        criterion: '1. Explicació del territori',
        descriptors: [
          'Explica molt clar el relleu, clima o rius amb paraules pròpies i s\'entén tot.',
          'Ho explica força bé i s\'entén, tot i que falta algun detall o exemple.',
          'L\'explicació és una mica curta o confusa en algun lloc o concepte.',
          'Costa entendre què explica o sembla copiat sense haver-ho entès.'
        ],
        weight: '30%'
      },
      {
        criterion: '2. Diapositiva i mapes',
        descriptors: [
          'Diapositiva molt neta, amb poc text i mapes o fotos que ajuden molt.',
          'Diapositiva ordenada i amb bons mapes o fotos, però amb una mica massa text.',
          'Hi ha massa text, costa de llegir o els mapes i imatges ajuden poc.',
          'Diapositiva desordenada, incompleta o sense mapes ni imatges útils.'
        ],
        weight: '20%'
      },
      {
        criterion: '3. Veu, mirada i expressió oral',
        descriptors: [
          'Parla fort i clar, mira el públic i explica sense llegir la pantalla.',
          'Parla clar i mira el públic, però de vegades llegeix la pantalla.',
          'Parla una mica fluix o llegeix gairebé tot el text de la pantalla.',
          'Parla molt fluix o només llegeix sense mirar la classe.'
        ],
        weight: '25%'
      },
      {
        criterion: '4. Treball en equip (Només propi grup i autoavaluació)',
        descriptors: [
          'Ha fet la seva feina a temps, ha ajudat molt i ha escoltat l\'equip.',
          'Ha complert la seva part i ha col·laborat bé amb el grup.',
          'Ha treballat una mica a la seva o ha ajudat poc l\'equip.',
          'No ha acabat la seva part o no ha col·laborat amb el grup.'
        ],
        weight: '25%'
      }
    ]
  },

  'geografia-oficial': {
    id: 'geografia-oficial',
    sda: 'geografia',
    sdaLabel: '🗺️ SdA 2 · Geografia',
    title: 'Rúbrica Oficial del Docent (Referència Curricular Completa)',
    description: '6 criteris detallats (25% / 10% / 15% / 15% / 20% / 15%) alineats amb el Decret 175/2022 i 480/2024.',
    csvFile: '/recursos/rubriques/corubrics-geografia-oficial.csv',
    levels: [
      { label: 'Expert / Excel·lent', score: 4 },
      { label: 'Avançat / Notable', score: 3 },
      { label: 'Aprèn / Bé', score: 2 },
      { label: 'Novell / Ha de millorar', score: 1 }
    ],
    rows: [
      {
        criterion: '1. Rigor Geogràfic i Preguntes Clau',
        descriptors: [
          'Informació geogràfica molt precisa, clara i ben fonamentada. Respon amb gran claredat la pregunta clau d\'investigació amb vocabulari adequat i paraules pròpies (sense còpia literal).',
          'Informació correcta sobre el relleu, clima o rius. Respon la pregunta clau satisfactòriament, tot i que falta aprofundir en algun detall o terme específic.',
          'Informació bàsica, amb alguna imprecisió o confusió menor en localitzacions o conceptes. La resposta a la pregunta clau és incompleta.',
          'Informació molt pobra o amb errors geogràfics greus. No respon la pregunta clau o hi ha paràgrafs copiats literalment d\'internet.'
        ],
        weight: '25%'
      },
      {
        criterion: '2. Estructura de les 7 Diapositives',
        descriptors: [
          'Compleix perfectament l\'estructura: portada d\'equip, 4 diapositives individuals de geografia física, 1 diapositiva ecosocial (Alumne 5) i 1 conclusió col·lectiva.',
          'Compleix l\'estructura de les 7 diapositives, tot i que l\'ordre o la separació de continguts entre membres podria estar més equilibrada.',
          'Falta alguna diapositiva clau o la informació està desordenada i costa de distingir l\'autoria de cada apartat.',
          'Estructura caòtica, incompleta (menys de 5 diapositives) o sense la diapositiva ecosocial ni de conclusions.'
        ],
        weight: '10%'
      },
      {
        criterion: '3. Disseny Visual, Mapes i Citació',
        descriptors: [
          'Ús excel·lent de mapes temàtics d\'alta qualitat, ortofotos de l\'ICGC/IGN o fotografies representatives. Cada imatge té el seu peu explicatiu i la font citada.',
          'Bon ús de mapes i fotografies rellevants. El disseny és net i llegible, tot i que falta citar alguna font o algun peu de foto és massa breu.',
          'Imatges pixelades, poc clares o que aporten poc al text. Colors poc contrastats o sense citar la procedència.',
          'No fa servir recursos visuals o aquests no tenen relació amb el text. Diapositives saturades de text sense cura visual.'
        ],
        weight: '15%'
      },
      {
        criterion: '4. Dimensió Ecosocial, Aigua i ODS',
        descriptors: [
          'Analitza de manera crítica els reptes territorials (sequera, gestió de l\'aigua, regressió de costes o canvi climàtic) i proposa compromisos d\'estalvi i protecció concrets.',
          'Explica els problemes ambientals i esmenta mesures de sostenibilitat, tot i que de manera poc aprofundida.',
          'Esmenta el problema ambiental de passada sense connectar-lo clarament amb les comunitats humanes ni amb l\'estalvi d\'aigua.',
          'No tracta la dimensió humana, la sequera ni la necessitat de protegir el patrimoni natural.'
        ],
        weight: '15%'
      },
      {
        criterion: '5. Claredat en l\'Expressió Oral',
        descriptors: [
          'Exposició oral molt clara, fluida, amb to de veu segur i ritme adequat. Utilitzen les notes de l\'orador sense llegir la pantalla. Temps molt ben repartit entre els 5 ponents (1\'30\'\' cadascú).',
          'Exposició oral clara i entenedora. Miren el públic la major part del temps, tot i que en algun moment llegeixen la diapositiva. Temps de paraula força equilibrat.',
          'Exposició comprensible però amb inseguretats, to baix o tendència a llegir la pantalla. Un o dos membres parlen molt més que la resta.',
          'Exposició confusa, gairebé inaudible o amb interrupcions constants. Lectura literal de la pantalla o membres que no participen.'
        ],
        weight: '20%'
      },
      {
        criterion: '6. Treball Cooperatiu en Equip',
        descriptors: [
          'Equip molt cohesionat: tothom coneix la feina dels companys, s\'ajuden durant l\'elaboració, participen equitativament i responen junts les preguntes del torn de debat.',
          'Bona col·laboració general de l\'equip, amb un repartiment equitatiu de les tasques i suport mutu a l\'aula durant les sessions.',
          'La col·laboració ha estat feble: cadascú ha fet la seva part aïlladament sense coordinació estètica ni suport mutu.',
          'Manca evident de treball en equip: conflictes no resolts, tasques inacabades o un sol alumne assumint la feina dels altres.'
        ],
        weight: '15%'
      }
    ]
  },

  'grecs-romans-dua': {
    id: 'grecs-romans-dua',
    sda: 'historia',
    sdaLabel: '🏛️ SdA 3 · Grecs i Romans',
    title: 'Rúbrica Simplificada DUA (Alumnat i Formulari Únic CoRubrics)',
    description: '4 ítems àgils per a dramatització teatral (30% / 25% / 20% / 25%). El públic respon els ítems 1–3 i deixa en blanc el 4.',
    csvFile: '/recursos/rubriques/corubrics-grecs-romans-dua.csv',
    levels: [
      { label: '🌟 Expert', score: 4 },
      { label: '👍 Avançat', score: 3 },
      { label: '🔧 Aprèn', score: 2 },
      { label: '🌱 Novell', score: 1 }
    ],
    rows: [
      {
        criterion: '1. Història i guió clar',
        descriptors: [
          'S\'entén molt bé l\'escena i explica dades reals de Grècia o Roma.',
          'L\'escena s\'entén força bé, tot i que falta algun detall històric.',
          'L\'escena és una mica confusa o té poc contingut històric.',
          'Costa entendre què passa o no s\'hi veu la història treballada.'
        ],
        weight: '30%'
      },
      {
        criterion: '2. Veu i expressió oral',
        descriptors: [
          'Parla fort, clar i amb expressivitat, sense haver de llegir el paper.',
          'Se sent bé i s\'entén, però de vegades mira el guió o parla ràpid.',
          'Parla una mica fluix o llegeix gairebé tot el text del paper.',
          'Gairebé no se sent o només llegeix sense mirar el públic.'
        ],
        weight: '25%'
      },
      {
        criterion: '3. Actuació i posada en escena',
        descriptors: [
          'Es mou bé, fa gestos del personatge i usa atrezzo o vestuari.',
          'Actua bé i mira el públic, però amb pocs gestos o moviment.',
          'Està una mica quiet o gira l\'esquena al públic alguna vegada.',
          'No interpreta el personatge o es queda quiet sense participar.'
        ],
        weight: '20%'
      },
      {
        criterion: '4. Treball en equip (Només propi grup i autoavaluació)',
        descriptors: [
          'Ha fet la seva part, ha assajat molt i ha ajudat l\'equip.',
          'Ha complert el seu paper i ha col·laborat bé als assajos.',
          'Ha participat poc als assajos o li ha costat ajudar el grup.',
          'No ha col·laborat ni ha preparat la seva part amb l\'equip.'
        ],
        weight: '25%'
      }
    ]
  },

  'grecs-romans-oficial': {
    id: 'grecs-romans-oficial',
    sda: 'historia',
    sdaLabel: '🏛️ SdA 3 · Grecs i Romans',
    title: 'Rúbrica Oficial del Docent (Referència Curricular Completa)',
    description: '5 criteris detallats ordenats 4→1 (25% / 20% / 20% / 20% / 15%) per a dramatitzacions històriques.',
    csvFile: '/recursos/rubriques/corubrics-grecs-romans-oficial.csv',
    levels: [
      { label: 'Excel·lent (Assoliment notable/excel·lent)', score: 4 },
      { label: 'Assolit (Assoliment satisfactori)', score: 3 },
      { label: 'Progressant (En vies d\'assoliment)', score: 2 },
      { label: 'Iniciant-se (Assoliment insuficient)', score: 1 }
    ],
    rows: [
      {
        criterion: '1. Rigor Històric i Contingut Clàssic (Medi CE7)',
        descriptors: [
          'Contingut històric molt rigorós, ric en dades precises, vocabulari històric ben utilitzat i contrast molt clar entre societats.',
          'La informació és correcta, precisa i reflecteix adequadament la realitat històrica de Grècia i Roma segons el tema assignat.',
          'Hi ha alguns fets correctes, però la informació és superficial o conté imprecisions sobre les civilitzacions clàssiques.',
          'El guió conté anacronismes greus o informació confusa. No es distingeixen amb claredat els aspectes propis de Grècia o Roma.'
        ],
        weight: '25%'
      },
      {
        criterion: '2. Expressió Oral, Veu i Dicció (Llengua CE5)',
        descriptors: [
          'Expressió oral excel·lent, modulació expressiva segons l\'emoció del personatge, veu clara i que atrapa l\'atenció de tot el públic.',
          'Bona projecció de la veu, vocalització clara, to adequat al diàleg i seguretat a l\'hora de dir el text dramàtic.',
          'Parla amb volum suficient però amb poca modulació, entonació monòtona o moments d\'inseguretat i vacil·lació.',
          'Dificultat per vocalitzar, volum molt baix que costa de sentir des del fons de la classe o lectura excessiva sense mirar el públic.'
        ],
        weight: '20%'
      },
      {
        criterion: '3. Posada en Escena, Atrezzo i Expressió Corporal (Artística)',
        descriptors: [
          'Posada en escena viva i expressiva: domini de l\'espai, gestualitat corporal rica i atrezzo creatiu i ben integrat en l\'acció.',
          'Bona presència a l\'escenari, moviments orientats al públic i ús encertat i coordinat dels elements d\'atrezzo i vestuari.',
          'Moviment escènic bàsic però una mica rígid. S\'utilitza algun element d\'atrezzo però sense gaire sentit dramàtic.',
          'Cossos estàtics, parlen d\'esquena al públic o amb gestos que despisten. No s\'ha utilitzat cap element d\'atrezzo o vestuari.'
        ],
        weight: '20%'
      },
      {
        criterion: '4. Estructura Dramàtica i Reflexió Present (Medi CE8)',
        descriptors: [
          'Estructura teatral rodona i engrescadora. El missatge final del Narrador aporta una reflexió ètica madura sobre democràcia, drets o sostenibilitat.',
          'Estructura dramàtica clara (presentació, conflicte i desenllaç). El personatge del Narrador connecta bé el passat amb el món actual.',
          'L\'escena té inici i final però el conflicte és feble. La connexió amb el present és només una frase aïllada sense aprofundir.',
          'L\'obra no té un fil conductor clar o acaba de forma sobtada. No s\'inclou cap reflexió sobre el present ni els drets humans.'
        ],
        weight: '20%'
      },
      {
        criterion: '5. Treball Cooperatiu i Convivència d\'Equip (Transversal)',
        descriptors: [
          'Cohesió d\'equip exemplar: màxima col·laboració, suport mutu constant, resolució positiva dels reptes i participació totalment equilibrada.',
          'Bon treball d\'equip: cadascú ha assumit el seu rol amb responsabilitat, ajudant-se en els assajos i respectant el ritme dels companys.',
          'Han treballat junts però amb desigualtat en l\'esforç durant la redacció del guió o la preparació dels assajos.',
          'Hi ha hagut conflictes no resolts, manca d\'implicació individual o dependència d\'un sol company per tirar endavant l\'obra.'
        ],
        weight: '15%'
      }
    ]
  }
};

function buildCoRubricsMatrix(rubrica) {
  const headerRow = ['Aspecte avaluat', ...rubrica.levels.map((l) => l.label), 'Pes'];
  const scoreRow = ['Puntuació', ...rubrica.levels.map((l) => String(l.score)), ''];
  const bodyRows = rubrica.rows.map((r) => [r.criterion, ...r.descriptors, r.weight]);
  return [headerRow, scoreRow, ...bodyRows];
}

function sanitizeTSVCell(value) {
  return String(value ?? '').replace(/\t/g, ' ').replace(/\r?\n/g, ' ');
}

function sanitizeCSVCell(value) {
  const str = String(value ?? '').replace(/"/g, '""');
  return `"${str}"`;
}

export function toCoRubricsTSV(rubrica) {
  return buildCoRubricsMatrix(rubrica)
    .map((row) => row.map(sanitizeTSVCell).join('\t'))
    .join('\n');
}

export function toCoRubricsCSV(rubrica) {
  const content = buildCoRubricsMatrix(rubrica)
    .map((row) => row.map(sanitizeCSVCell).join(','))
    .join('\r\n');
  return `\uFEFF${content}\r\n`;
}
