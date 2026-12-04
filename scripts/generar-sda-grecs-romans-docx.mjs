import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  Header,
  HeadingLevel,
  Packer,
  PageNumber,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType
} from 'docx';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');

const PRIMARY = '7C2D12'; // Terracota clàssic
const SECONDARY = '991B1B'; // Grana senatorial
const LIGHT_BG = 'FEF2F2';
const BORDER_COLOR = 'D6D3D1';
const TEXT_DARK = '1C1917';
const TEXT_MUTED = '57534E';

function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 320, after: 140 },
    children: [
      new TextRun({
        text,
        bold: true,
        size: 30,
        color: PRIMARY,
        font: 'Calibri'
      })
    ]
  });
}

function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 240, after: 100 },
    children: [
      new TextRun({
        text,
        bold: true,
        size: 24,
        color: SECONDARY,
        font: 'Calibri'
      })
    ]
  });
}

function p(text, options = {}) {
  return new Paragraph({
    spacing: { before: 60, after: 100 },
    children: [
      new TextRun({
        text,
        size: options.size || 21,
        bold: options.bold || false,
        italics: options.italics || false,
        color: options.color || TEXT_DARK,
        font: 'Calibri'
      })
    ]
  });
}

function bullet(title, body) {
  return new Paragraph({
    bullet: { level: 0 },
    spacing: { before: 40, after: 70 },
    children: [
      new TextRun({ text: `${title}: `, bold: true, size: 21, color: TEXT_DARK, font: 'Calibri' }),
      new TextRun({ text: body, size: 21, color: TEXT_DARK, font: 'Calibri' })
    ]
  });
}

function makeTable(headers, rows, colWidths) {
  const border = { style: BorderStyle.SINGLE, size: 4, color: BORDER_COLOR };
  const cellBorders = { top: border, bottom: border, left: border, right: border };

  const headerRow = new TableRow({
    tableHeader: true,
    children: headers.map((text, idx) =>
      new TableCell({
        width: colWidths ? { size: colWidths[idx], type: WidthType.PERCENTAGE } : undefined,
        shading: { type: ShadingType.CLEAR, color: 'auto', fill: PRIMARY },
        borders: cellBorders,
        margins: { top: 100, bottom: 100, left: 120, right: 120 },
        children: [
          new Paragraph({
            children: [
              new TextRun({ text, bold: true, size: 19, color: 'FFFFFF', font: 'Calibri' })
            ]
          })
        ]
      })
    )
  });

  const bodyRows = rows.map((row, rIdx) =>
    new TableRow({
      children: row.map((cellText, idx) =>
        new TableCell({
          width: colWidths ? { size: colWidths[idx], type: WidthType.PERCENTAGE } : undefined,
          shading: rIdx % 2 === 1 ? { type: ShadingType.CLEAR, color: 'auto', fill: LIGHT_BG } : undefined,
          borders: cellBorders,
          margins: { top: 80, bottom: 80, left: 110, right: 110 },
          children: [
            new Paragraph({
              children: [
                new TextRun({
                  text: cellText,
                  bold: idx === 0,
                  size: 19,
                  color: TEXT_DARK,
                  font: 'Calibri'
                })
              ]
            })
          ]
        })
      )
    })
  );

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [headerRow, ...bodyRows]
  });
}

const doc = new Document({
  sections: [
    {
      properties: {
        page: {
          margin: { top: 1200, right: 1200, bottom: 1200, left: 1200 }
        }
      },
      headers: {
        default: new Header({
          children: [
            new Paragraph({
              alignment: AlignmentType.RIGHT,
              children: [
                new TextRun({
                  text: 'Generalitat de Catalunya · Departament d\'Educació | SdA Cicle Superior · Coneixement del Medi',
                  size: 17,
                  italics: true,
                  color: TEXT_MUTED,
                  font: 'Calibri'
                })
              ]
            })
          ]
        })
      },
      footers: {
        default: new Footer({
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              children: [
                new TextRun({
                  text: '«Un viatge al cor de Grècia i Roma: Clàssics a Escena» · © David Cordones (2026) · CC BY-SA 4.0  |  Pàg. ',
                  size: 17,
                  color: TEXT_MUTED,
                  font: 'Calibri'
                }),
                new TextRun({
                  children: [PageNumber.CURRENT],
                  size: 17,
                  color: TEXT_MUTED,
                  font: 'Calibri'
                })
              ]
            })
          ]
        })
      },
      children: [
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 80, after: 80 },
          children: [
            new TextRun({
              text: 'SITUACIÓ D\'APRENENTATGE (DECRET 175/2022 I DECRET 480/2024)',
              bold: true,
              size: 20,
              color: SECONDARY,
              font: 'Calibri'
            })
          ]
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 40, after: 200 },
          children: [
            new TextRun({
              text: '«Un viatge al cor de Grècia i Roma: Clàssics a Escena»',
              bold: true,
              size: 38,
              color: PRIMARY,
              font: 'Calibri'
            })
          ]
        }),

        h1('1. Dades Identificatives de la Situació d\'Aprenentatge'),
        makeTable(
          ['Paràmetre', 'Concreció Curricular i Organitzativa'],
          [
            ['Títol de la SdA', 'Un viatge al cor de Grècia i Roma: Clàssics a Escena'],
            ['Curs i Etapa', 'Cicle Superior d\'Educació Primària (5è i 6è) — Projecte bianual / monogràfic'],
            ['Àrea Principal', 'Coneixement del Medi Natural, Social i Cultural'],
            ['Àrees Interdisciplinàries', 'Llengua Catalana i Literatura (escriptura dramàtica i oratòria), Educació Artística (posada en escena i atrezzo sostenible), Valors Cívics i Ètics i Àmbit Digital'],
            ['Durada i Temporització', '8 sessions d\'1 hora i 30 minuts (12 hores lectives en un trimestre)'],
            ['Metodologia Principal', 'ABP, Indagació Històrica Guiada, Model Puzle / Jigsaw Teatral (5×5 + Regla 4+1) i Seqüència 5E'],
            ['Producte Final', 'Representació Teatral Breu (2–4 min) en 3 actes + Guió Teatral a Google Docs + Atrezzo sostenible + Passaport de l\'Espectador + Gran Quizizz + CoRubrics 360°']
          ],
          [28, 72]
        ),

        h1('2. Descripció de la SdA (Context i Repte)'),
        h2('Context Significatiu'),
        p('Les civilitzacions de la Grècia i la Roma clàssiques són presents al nostre vocabulari (democràcia, república, senat, teatre), a les nostres institucions i al patrimoni català proper: Empúries (Emporion), Tàrraco (Pont del Diable, Amfiteatre, Circ) i la Via Augusta. Alhora, cal analitzar amb esperit crític les desigualtats d\'aquelles societats (esclavitud, exclusió de les dones, violència com a espectacle) per valorar els drets humans actuals.'),
        h2('Repte Motridor (Driving Question)'),
        p('«Com vivien, pensaven i s\'organitzaven les persones a l\'antiga Grècia i a Roma —des de l\'Àgora d\'Atenes fins a Tàrraco i Empúries— i què ens han deixat en herència al món d\'avui? Podem fer viatjar la classe en el temps amb una peça teatral rigorosa de 2 a 4 minuts que connecti els conflictes d\'ahir amb els drets i el patrimoni d\'avui?»', { italics: true, bold: true }),

        h1('3. Competències Específiques (Àrea i Transversals)'),
        makeTable(
          ['Codi', 'Competència Específica', 'Vinculació amb la SdA'],
          [
            ['C1 (Medi)', 'Seleccionar i utilitzar dispositius i recursos digitals de forma responsable i eficient.', 'Recerca pautada en webs culturals (MAC Empúries, MNAT, Edu365), Dossier DUA per pestanyes i coedició de guió.'],
            ['C2 (Medi)', 'Plantejar-se preguntes sobre el món aplicant el pensament científic i històric.', 'Indagació amb fonts històriques per respondre 25 preguntes clau sense anacronismes.'],
            ['C3 (Medi)', 'Resoldre reptes generant cooperativament un producte creatiu i innovador.', 'Creació cooperativa del guió teatral en 3 actes, atrezzo reciclat i posada en escena.'],
            ['C7 (Medi)', 'Comprendre i interpretar continuïtats i canvis del medi social i el patrimoni.', 'Contrast Grècia vs. Roma i valoració del patrimoni arqueològic a Catalunya (Empúries, Tàrraco).'],
            ['C8 (Medi)', 'Reconèixer la diversitat i igualtat de gènere analitzant desigualtats passades i presents.', 'Rol del Narrador/a (Regla 4+1) connectant els conflictes històrics amb els Drets Humans actuals.'],
            ['CC / CPSAA / CD', 'Ciutadana (C4), Personal i Social (C5) i Digital (C1–C3).', 'Assaig creuat amb Checklist, coavaluació i autoavaluació amb CoRubrics i regulació escènica.']
          ],
          [16, 42, 42]
        ),

        h1('4. Objectius d\'Aprenentatge i Criteris d\'Avaluació'),
        makeTable(
          ['Objectius d\'Aprenentatge (Capacitat + Saber + Finalitat)', 'Criteris d\'Avaluació (Acció + Saber + Context)'],
          [
            ['OA1. Comparar l\'organització política i social de Grècia i Roma per valorar l\'evolució cap als drets humans i la democràcia actual.', '7.1. Analitzar canvis i continuïtats entre societats passades i presents.\n8.1. Reconèixer desigualtats històriques comparant-les amb els drets universals.'],
            ['OA2. Analitzar la vida quotidiana, la família, l\'educació i el politeisme clàssics per comprendre les formes de vida i creences antigues.', '7.2. Interpretar aspectes de la vida quotidiana a partir de fonts guiades.\n8.2. Valorar l\'educació universal i la igualtat de gènere.'],
            ['OA3. Investigar comerç, vies, arquitectura, teatre i espectacles clàssics per reconèixer-ne el llegat al patrimoni català.', '7.3. Valorar i protegir el patrimoni arqueològic proper (Empúries, Tàrraco, Via Augusta).\n2.4. Interpretar informació de fonts fiables.'],
            ['OA4. Redactar cooperativament un guió teatral en 3 actes integrant dades reals per transformar la recerca en dramatització.', '3.2. Dissenyar cooperativament un producte creatiu planificant fases.\n1.3. Coeditar textos digitals en entorns compartits.'],
            ['OA5. Representar oralment i corporalment l\'obra amb atrezzo sostenible per comunicar el coneixement històric amb claredat.', '3.4. Comunicar resultats adaptant el llenguatge i l\'expressió a l\'audiència.\n2.5. Emprar lèxic històric acurat.'],
            ['OA6. Participar en assajos creuats, coavaluació i autoavaluació per autoregular l\'aprenentatge i millorar el treball cooperatiu.', '1.4. Participar en avaluació digital compartida (CoRubrics, Quizizz).\n3.2. Aplicar criteris compartits de millora.']
          ],
          [50, 50]
        ),

        h1('5. Sabers Curriculars de Cicle Superior'),
        bullet('Societats i Territoris (Societats en el temps)', 'Democràcia atenesa (Ekklesia, ostracisme), República romana (Senat, Tribú de la Plebs, Dotze Taules), colònies i vies (Empúries, Tàrraco, Via Augusta), comerç i moneda.'),
        bullet('Societats i Territoris (Consciència democràtica i drets)', 'Contrast entre exclusió antiga (esclavitud, dones al gineceu, pa i circ) i Drets Humans, igualtat de gènere, protecció del patrimoni i del mar Mediterrani.'),
        bullet('Cultura Científica i Digitalització', 'Pas del mite al logos (filosofia i ciència), invents constructius romans (arc, volta, formigó, aqüeductes), Dossier DUA en 5 pestanyes i coedició digital.'),
        bullet('Llenguatges i Expressió Artística', 'Text dramàtic en 3 actes amb didascàlies, tragèdia i comèdia, dicció, projecció de veu, expressió corporal i atrezzo amb materials reutilitzats.'),

        h1('6. Desenvolupament Metodològic i Organització d\'Aula'),
        bullet('Model Puzle Teatral (5×5 + Regla 4+1)', '5 equips cooperatius de 5 alumnes (1. Política, 2. Vida i Creences, 3. Comerç i Vies, 4. Art i Teatre, 5. Esport i Oci). Els alumnes 1–4 interpreten personatges històrics contraposats i l\'Alumne 5 és el Narrador/a (Cronista Temporal) que connecta amb el present. (Bloc 6 opcional d\'Exèrcit per a aules >25 alumnes).'),
        bullet('Gestió DUA per Pestanyes', 'Un sol Google Docs amb 5 pestanyes (Document Tabs) perquè cada equip accedeixi netament al seu dossier històric.'),
        bullet('Guió Teatral en 3 Actes', 'Acte 1 (Inici i context del Narrador), Acte 2 (Conflicte i diàleg històric dels 4 personatges), Acte 3 (Desenllaç i reflexió ètica actual) en 2–4 minuts.'),

        h1('7. Seqüència Didàctica en 8 Sessions (Model 5E)'),
        makeTable(
          ['Sessió', 'Etapa 5E', 'Tipologia (Generalitat)', 'Tasca Principal a l\'Aula'],
          [
            ['S1', 'Enganxa', 'Inicials: Què en sé?', 'Provocació amb Empúries i Tàrraco, llançament PDI (presentacio_projecte_grecs_romans.html) i constitució dels 5 Equips Base (4+1).'],
            ['S2', 'Explora', 'Desenvolupament', 'Lectura individual a la pestanya del Dossier DUA, subratllat de dades reals i resposta a la pregunta clau del personatge.'],
            ['S3', 'Explica', 'Desenvolupament', 'Posada en comú dels 5 personatges dins l\'equip, definició del conflicte històric i esquema de l\'obra en 3 actes.'],
            ['S4', 'Elabora 1', 'Desenvolupament i síntesi', 'Redacció cooperativa del guió teatral a Google Docs i elaboració de 2–3 preguntes test (1 certa, 2 falses) per al Quizizz.'],
            ['S5', 'Elabora 2', 'Síntesi i estructuració', 'Sessió 100% teatral: lectura dramatitzada, ajust de to/moviments escènics i taller d\'atrezzo sostenible (túniques, corones, màscares).'],
            ['S6', 'Avalua 1', 'Aplicació', 'Assaig general creuat per parelles d\'equips cronometrat (2–4 min) aplicant la Checklist Teatral per donar feedback de veu i posició.'],
            ['S7', 'Avalua 2', 'Aplicació i transferència', 'Estrena «Clàssics a Escena»: 5 representacions teatrals. El públic omple el Passaport de l\'Espectador i CoRubrics (ítems 1–3; ítem 4 en blanc).'],
            ['S8', 'Avalua 3', 'Transferència i autoregulació', 'Gran Quizizz Clàssic amb les preguntes dels equips, coavaluació d\'equip + autoavaluació a CoRubrics (incloent ítem 4) i retorn 360°.']
          ],
          [9, 14, 24, 53]
        ),

        h1('8. Tractament dels 6 Vectors Pedagògics'),
        bullet('1. Aprenentatges competencials', 'Transformació de fets històrics en diàlegs dramatitzats i connexió amb Empúries i Tàrraco.'),
        bullet('2. Perspectiva de gènere', 'Anàlisi crítica de l\'exclusió femenina a Atenes i Roma (vs. Esparta) i veu escènica pròpia per a personatges femenins.'),
        bullet('3. Universalitat del currículum (DUA)', 'Dossiers per pestanyes, frases guia, curiositats i expressió multimodal (oral, corporal, plàstica, escrita).'),
        bullet('4. Qualitat de l\'educació de les llengües', 'Escriptura dramàtica, vocalització, projecció vocal i lèxic històric rigorós en català.'),
        bullet('5. Benestar emocional', 'Treball coral en equips segurs que redueix l\'ansietat escènica i assaig amable a la Sessió 6.'),
        bullet('6. Ciutadania democràtica i consciència global', 'El Narrador vincula cada escena amb els ODS 4, 5, 11, 14 i 16 (educació, igualtat, patrimoni, mar Mediterrani i pau).'),

        h1('9. Mesures Universals (DUA) i Suports Addicionals (NESE)'),
        bullet('DUA (Representació, Expressió, Implicació)', 'Presentació SVG S1, Dossiers DUA en 5 pestanyes, plantilla de guió guiada, atrezzo creatiu i concurs lúdic elaborat pels equips.'),
        bullet('Dislèxia i dificultats lectores', 'Lectors de pantalla al dossier digital, guió amb lletra gran i colors per rol, i pergamí-suport amb paraules clau a l\'escenari.'),
        bullet('Alumnat nouvingut', 'Apadrinament lingüístic dins l\'equip i intervencions breus recolzades en acció corporal i atrezzo.'),
        bullet('TDAH i TEA', 'Temporitzadors visibles, microfites per sessió, anticipació del calendari d\'estrena i rol segur (ex. Narrador amb suport escrit visible).'),
        bullet('Altes capacitats', 'Riquesa de didascàlies, ampliació sobre Empúries/Tàrraco i disseny de preguntes inferencials per al Quizizz.'),

        h1('10. Avaluació Triangular 360° (CoRubrics) i Matriu d\'Equips'),
        p('Ponderació a CoRubrics: 50% Heteroavaluació Docent (valorant fitxa S2, guió S4 i estrena S7) + 20% Coavaluació Teatre Públic (S7, ítems 1–3) + 15% Coavaluació Interna d\'Equip (S8, ítems 1–4) + 15% Autoavaluació (S8, ítems 1–4). Rúbrica DUA: 35% Dades històriques i rigor · 25% Història clara i connexió present · 20% Veu, actuació i posada en escena · 20% Treball en equip. Rúbrica Oficial del Docent: 30% Recerca i rigor històric · 25% Contrast passat–present, patrimoni i valors · 15% Guió en 3 actes i Quizizz · 15% Representació, veu i atrezzo · 15% Treball cooperatiu. Evidències complementàries: Passaport de l\'Espectador Actiu i Gran Quizizz Clàssic.'),
        makeTable(
          ['Bloc / Equip', '1–4 Personatges Històrics', '5 Narrador/a (Connexió Present)'],
          [
            ['Grup 1 · Política i Poder', '1. Ciutadà Atenès · 2. Esclau/Dona · 3. Senador Patrici · 4. Plebeu Romà', 'Sufragi universal i Declaració Universal dels Drets Humans'],
            ['Grup 2 · Vida i Creences', '1. Pater Familias · 2. Dona Grega/Romana · 3. Nen/a Escolar · 4. Sacerdot/essa', 'Dret universal a l\'educació i igualtat de gènere'],
            ['Grup 3 · Comerç i Vies', '1. Mariner Grec · 2. Mercader Romà · 3. Enginyer Calçades · 4. Pagès/Artesà', 'Herència de la Via Augusta i protecció del mar Mediterrani'],
            ['Grup 4 · Art i Teatre', '1. Arquitecte Grec · 2. Enginyer Romà · 3. Filòsof/Científic · 4. Actor/Dramaturg', 'Conservació del patrimoni històric (Tàrraco i Empúries)'],
            ['Grup 5 · Esport i Oci', '1. Atleta Grec · 2. Gladiador Romà · 3. Auriga Circ · 4. Ciutadà Llotja', 'Jocs Olímpics com a pau i rebuig a la violència com a espectacle']
          ],
          [24, 46, 30]
        )
      ]
    }
  ]
});

const outPaths = [
  join(rootDir, 'public', 'recursos', 'grecs-romans', 'SdA_Grecs_Romans_Oficial.docx'),
  join(rootDir, 'Projecte Grecs - Romans', '5è i 6è SdA Grecs i Romans.docx')
];

const buffer = await Packer.toBuffer(doc);
for (const outPath of outPaths) {
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, buffer);
  console.log(`Generat DOCX (${buffer.length} bytes): ${outPath}`);
}
