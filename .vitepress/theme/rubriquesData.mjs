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
    description: '4 ítems àgils centrats en els sabers històrics (35% / 25% / 20% / 20%). El públic respon els ítems 1–3 i deixa en blanc el 4.',
    csvFile: '/recursos/rubriques/corubrics-grecs-romans-dua.csv',
    levels: [
      { label: '🌟 Expert', score: 4 },
      { label: '👍 Avançat', score: 3 },
      { label: '🔧 Aprèn', score: 2 },
      { label: '🌱 Novell', score: 1 }
    ],
    rows: [
      {
        criterion: '1. Dades històriques i rigor del personatge',
        descriptors: [
          'Explica dades reals i precises de Grècia o Roma, usa paraules històriques i no fa cap error d\'època.',
          'Explica dades correctes del seu personatge, tot i que falta algun detall o paraula específica.',
          'Diu poques dades històriques o té algun petit error o confusió sobre l\'època.',
          'No s\'hi veu la informació treballada o barreja fets que no existien a Grècia ni a Roma.'
        ],
        weight: '35%'
      },
      {
        criterion: '2. Història clara i connexió amb el present',
        descriptors: [
          'S\'entén molt bé el conflicte històric de l\'escena i ho connecta clarament amb avui (drets o patrimoni).',
          'S\'entén bé què passa a l\'escena i esmenta alguna relació amb el món actual.',
          'El conflicte costa una mica d\'entendre o la connexió amb el present és molt curta.',
          'Costa entendre què passa a l\'escena i no relaciona el passat amb el món d\'avui.'
        ],
        weight: '25%'
      },
      {
        criterion: '3. Veu, actuació i posada en escena',
        descriptors: [
          'Se sent fort i clar, mira el públic, interpreta el personatge amb gestos i usa bé l\'atrezzo (o el pergamí-guia si cal).',
          'Se sent bé i actua orientat al públic, tot i que pot millorar la gestualitat o dependre menys del paper.',
          'Parla una mica fluix, es mou poc o llegeix gairebé tot el text sense mirar el públic.',
          'Gairebé no se sent, gira l\'esquena al públic o no participa en la posada en escena.'
        ],
        weight: '20%'
      },
      {
        criterion: '4. Treball en equip (Només propi grup i autoavaluació)',
        descriptors: [
          'Ha fet bé la seva investigació i part del guió, ha assajat molt i ha ajudat sempre l\'equip.',
          'Ha complert la seva part de recerca i guió i ha col·laborat bé als assajos.',
          'Ha participat poc en la recerca, el guió o els assajos, o li ha costat ajudar el grup.',
          'No ha preparat la seva part ni ha col·laborat amb l\'equip durant el projecte.'
        ],
        weight: '20%'
      }
    ]
  },

  'grecs-romans-oficial': {
    id: 'grecs-romans-oficial',
    sda: 'historia',
    sdaLabel: '🏛️ SdA 3 · Grecs i Romans',
    title: 'Rúbrica Oficial del Docent (Referència Curricular Completa)',
    description: '5 criteris detallats ordenats 4→1 (30% / 25% / 15% / 15% / 15%) centrats en la recerca històrica, el guió i la dramatització.',
    csvFile: '/recursos/rubriques/corubrics-grecs-romans-oficial.csv',
    levels: [
      { label: 'Excel·lent (Assoliment notable/excel·lent)', score: 4 },
      { label: 'Assolit (Assoliment satisfactori)', score: 3 },
      { label: 'Progressant (En vies d\'assoliment)', score: 2 },
      { label: 'Iniciant-se (Assoliment insuficient)', score: 1 }
    ],
    rows: [
      {
        criterion: '1. Recerca Prèvia i Rigor Històric (Medi CE2/CE7)',
        descriptors: [
          'Fitxa de personatge (S2) completa i guió/actuació molt rigorosos: dades precises del Dossier DUA, vocabulari històric ben integrat i zero anacronismes.',
          'Informació correcta i verificada en la fitxa i el guió; reflecteix adequadament la realitat històrica de Grècia i Roma segons el seu rol.',
          'Recerca prèvia breu o informació històrica superficial, amb alguna imprecisió menor o vocabulari poc específic.',
          'Manca d\'investigació prèvia o presència d\'anacronismes greus i confusions entre Grècia, Roma i el món actual.'
        ],
        weight: '30%'
      },
      {
        criterion: '2. Contrast Passat–Present, Patrimoni i Valors (Medi CE7/CE8)',
        descriptors: [
          'Contrasta amb criteri les societats grega i romana, vincula el tema amb el patrimoni proper (Empúries, Tàrraco, Via Augusta) i argumenta de manera madura els drets humans, la igualtat o la pau.',
          'Estableix relacions clares entre el passat clàssic i el present (drets, democràcia o patrimoni) i respon amb coherència a les preguntes de la platea.',
          'Esmenta alguna diferència amb el present de forma aïllada o superficial, sense aprofundir en les causes ni en el valor del patrimoni.',
          'No estableix cap connexió entre les civilitzacions clàssiques i el món actual ni identifica les desigualtats o el llegat històric.'
        ],
        weight: '25%'
      },
      {
        criterion: '3. Guió Dramàtic en 3 Actes i Preguntes Quizizz (Medi CE3 / Llengua)',
        descriptors: [
          'Guió cooperatiu en 3 actes molt ben estructurat (inici, conflicte històric i desenllaç) amb acotacions clares i 2–3 preguntes test rigoroses i ben formulades per al Quizizz.',
          'Estructura dramàtica clara en 3 actes amb diàlegs coherents i preguntes test correctes basades en fets de l\'obra.',
          'Guió amb conflicte feble o acotacions escasses; les preguntes test són massa simples o poc connectades amb l\'escena.',
          'El guió no segueix l\'estructura dels 3 actes o acaba sobtadament, i no s\'han lliurat preguntes test vàlides.'
        ],
        weight: '15%'
      },
      {
        criterion: '4. Representació Escènica, Veu i Atrezzo (Llengua CE5 / Artística)',
        descriptors: [
          'Veu audible i expressiva, orientació constant al públic, gestualitat viva i atrezzo sostenible ben integrat (respectant l\'ús del pergamí-guia DUA si escau).',
          'Bona projecció de veu, presència orientada al públic i ús coordinat d\'atrezzo o vestuari, amb seguretat general durant l\'escena.',
          'Volum just o entonació monòtona, moviment escènic rígid, lectura excessiva del paper o ús poc integrat de l\'atrezzo.',
          'Volum gairebé inaudible, lectura constant d\'esquena al públic o absència d\'implicació escènica i d\'atrezzo.'
        ],
        weight: '15%'
      },
      {
        criterion: '5. Treball Cooperatiu en Recerca i Assajos (Transversal)',
        descriptors: [
          'Cohesió exemplar en totes les fases (recerca S2, coedició del guió S4 i assajos S5–S6): suport mutu constant, participació equilibrada i resolució positiva dels reptes.',
          'Bon treball d\'equip: assumeix el seu rol amb responsabilitat en la recerca, el guió i els assajos, respectant el ritme dels companys.',
          'Col·laboració desigual entre la fase d\'investigació/guió i la preparació dels assajos, amb necessitat de suport per implicar-s\'hi.',
          'Conflictes no resolts, manca d\'implicació individual en la recerca o els assajos, o dependència d\'un sol company.'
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
