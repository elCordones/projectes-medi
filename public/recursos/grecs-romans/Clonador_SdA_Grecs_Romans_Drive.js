/**
 * ==============================================================================
 * CLONADOR INTEGRAL DE LA SdA DE GRECS I ROMANS A GOOGLE DRIVE
 * Projecte: «Un viatge al cor de Grècia i Roma: Clàssics a Escena» (5è i 6è)
 * Autor: David Cordones (2026) · Llicència: AGPL v3
 * ==============================================================================
 *
 * COM EXECUTAR AQUEST SCRIPT:
 * 1. Obre el navegador i entra a: https://script.new
 * 2. Esborra el codi buit i enganxa aquest codi complet.
 * 3. Posa de títol al projecte: "Clonador SdA Grecs i Romans a Drive".
 * 4. Fes clic a "Executar" (funció 'crearEstructuraProjecteGrecsRomans').
 * 5. Accepta els permisos de Google Drive, Docs i Sheets (només la primera vegada).
 * 6. En 15 segons tindràs a Drive tota l'estructura teatral:
 *    - 01_Programacio_Oficial_SdA (Resum curricular)
 *    - 02_Dossiers_DUA_Alumnat (Taules d'Assignació + Dossier Complet + 5 Dossiers individuals)
 *    - 03_Guions_Teatrals_Equips (5 Guions personalitzats amb els personatges de cada equip!)
 *    - 04_Avaluacio_CoRubrics_i_Passaport (Rúbrica CoRubrics + Passaport)
 *    - 05_Kit_Continuacio_i_Substituts (Guia d'urgència)
 */

function crearEstructuraProjecteGrecsRomans() {
  const nomCarpetaArrel = "🏛️ [ESCOLA] Projecte Medi - Grecs i Romans (5è i 6è)";
  Logger.log("Iniciant la creació de l'estructura a Google Drive...");

  const arrelDrive = DriveApp.getRootFolder();
  const existents = arrelDrive.getFoldersByName(nomCarpetaArrel);
  const carpetaPrincipal = existents.hasNext()
    ? existents.next()
    : arrelDrive.createFolder(nomCarpetaArrel);

  const subcarpetes = [
    "01_Programacio_Oficial_SdA",
    "02_Dossiers_DUA_Alumnat",
    "03_Guions_Teatrals_Equips",
    "04_Avaluacio_CoRubrics_i_Passaport",
    "05_Kit_Continuacio_i_Substituts"
  ];

  const mapaCarpetes = {};
  subcarpetes.forEach(nom => {
    const it = carpetaPrincipal.getFoldersByName(nom);
    mapaCarpetes[nom] = it.hasNext() ? it.next() : carpetaPrincipal.createFolder(nom);
  });

  const grups = obtenirDadesGrupsGrecsRomans_();

  crearGuiaSubstitutTeatre(mapaCarpetes["05_Kit_Continuacio_i_Substituts"], carpetaPrincipal);
  crearDossiersITaulesAlumnat(grups, mapaCarpetes["02_Dossiers_DUA_Alumnat"]);
  crearGuionsTeatralsEquips(grups, mapaCarpetes["03_Guions_Teatrals_Equips"]);
  crearResumCurricularTeatre(mapaCarpetes["01_Programacio_Oficial_SdA"]);
  crearRubricaCoRubricsSheet(mapaCarpetes["04_Avaluacio_CoRubrics_i_Passaport"]);
  crearPassaportEspectadorDoc(mapaCarpetes["04_Avaluacio_CoRubrics_i_Passaport"]);

  Logger.log("🎉 Procés completat amb èxit!");
  Logger.log("🔗 Enllaç a la carpeta del projecte: " + carpetaPrincipal.getUrl());
}

function moureACarpeta(fitxerId, carpetaDesti) {
  const fitxer = DriveApp.getFileById(fitxerId);
  fitxer.moveTo(carpetaDesti);
}

function crearGuiaSubstitutTeatre(carpeta, carpetaArrel) {
  const doc = DocumentApp.create("00_LLEGEIX-ME_Guia_Urgencia_Mestre_Substitut");
  const body = doc.getBody();
  body.appendParagraph("🎭 GUIA RÀPIDA D'URGÈNCIA PER AL MESTRE/A SUBSTITUT/A").setHeading(DocumentApp.ParagraphHeading.HEADING1);
  body.appendParagraph("Projecte: «Un viatge al cor de Grècia i Roma: Clàssics a Escena» (Cicle Superior 5è i 6è)");
  body.appendParagraph("1. Organització de l'aula: 5 equips cooperatius de 5 alumnes (1. Política, 2. Vida i Creences, 3. Comerç i Vies, 4. Art i Teatre, 5. Esport i Oci). Regla 4+1: Alumnes 1–4 interpreten personatges històrics; l'Alumne 5 és el Narrador/a que connecta amb els drets i el patrimoni d'avui.");
  body.appendParagraph("2. Producte final: Una representació teatral breu de 2 a 4 minuts en 3 actes (sense diapositives!).");
  body.appendParagraph("3. Ruta ràpida per sessions: S1 Equips i PDI | S2 Lectura Dossier DUA | S3 Esquema en 3 actes | S4 Redacció del guió + preguntes Quizizz | S5 Lectura dramatitzada i atrezzo sostenible | S6 Assaig creuat amb Checklist | S7 Estrena + Passaport + CoRubrics (ítems 1–3) | S8 Gran Quizizz + Coavaluació interna (ítem 4).");
  doc.saveAndClose();

  moureACarpeta(doc.getId(), carpeta);
  // Còpia d'accés ràpid a l'arrel
  DriveApp.getFileById(doc.getId()).makeCopy("00_LLEGEIX-ME_Guia_Urgencia_Mestre_Substitut", carpetaArrel);
}

function crearGuionsTeatralsEquips(grups, carpeta) {
  const COLOR_PRIMARI = "#7C2D12";
  const COLOR_SECUNDARI = "#991B1B";
  const COLOR_SUAU = "#FEF2F2";

  grups.forEach(grup => {
    const doc = DocumentApp.create("🎭 Guió Teatral — " + grup.titol);
    const body = doc.getBody();
    body.setMarginTop(45).setMarginBottom(45).setMarginLeft(50).setMarginRight(50);

    const h1 = body.appendParagraph("🏛️ GUIÓ TEATRAL: " + grup.titol);
    h1.setHeading(DocumentApp.ParagraphHeading.HEADING1);
    h1.editAsText().setForegroundColor(COLOR_PRIMARI).setBold(true);

    body.appendParagraph("Títol de l'Obra: «[Escriu el títol aquí]» · Durada: 2 a 4 minuts");

    const filesFitxa = [["Rol (Regla 4 + 1)", "Personatge Assignat", "Alumne/a Actor/Actriu"]];
    grup.personatges.forEach((p, idx) => {
      filesFitxa.push([idx === 4 ? "Personatge 5 (4+1)" : "Personatge " + (idx + 1), p.etiquetaTaula, "[Nom]"]);
    });
    const taula = body.appendTable(filesFitxa);
    aplicarEstilTaula_(taula, COLOR_PRIMARI, COLOR_SUAU);

    const hA1 = body.appendParagraph("ACTE 1 · INICI I CONTEXT (Narrador + " + grup.personatges[0].etiquetaTaula + ")");
    hA1.setHeading(DocumentApp.ParagraphHeading.HEADING2);
    hA1.editAsText().setForegroundColor(COLOR_SECUNDARI);
    body.appendParagraph("[Escriviu aquí la introducció del Narrador i la intervenció inicial...]");

    const hA2 = body.appendParagraph("ACTE 2 · CONFLICTE I DIÀLEG HISTÒRIC (Personatges 2, 3 i 4)");
    hA2.setHeading(DocumentApp.ParagraphHeading.HEADING2);
    hA2.editAsText().setForegroundColor(COLOR_SECUNDARI);
    body.appendParagraph("[Escriviu aquí els diàlegs i les acotacions entre parèntesis...]");

    const hA3 = body.appendParagraph("ACTE 3 · RESOLUCIÓ I CONNEXIÓ PRESENT (Narrador + Tots)");
    hA3.setHeading(DocumentApp.ParagraphHeading.HEADING2);
    hA3.editAsText().setForegroundColor(COLOR_SECUNDARI);
    body.appendParagraph("[Reflexió final del Narrador sobre drets humans, igualtat o patrimoni + «Moltes gràcies!»]");

    const hQuiz = body.appendParagraph("PREGUNTES PER AL QUIZIZZ (1 certa ✅ i 2 falses ❌):");
    hQuiz.setHeading(DocumentApp.ParagraphHeading.HEADING2);
    hQuiz.editAsText().setForegroundColor(COLOR_SECUNDARI);
    const tQuiz = body.appendTable([
      ["Pregunta", "Opció A (CERTA ✅)", "Opció B (FALSA ❌)", "Opció C (FALSA ❌)"],
      ["1. [Enunciat]", "[Correcta]", "[Falsa]", "[Falsa]"],
      ["2. [Enunciat]", "[Correcta]", "[Falsa]", "[Falsa]"]
    ]);
    aplicarEstilTaula_(tQuiz, COLOR_PRIMARI, null);

    doc.saveAndClose();
    moureACarpeta(doc.getId(), carpeta);
  });
}

function aplicarEstilTaula_(taula, colorCapcalera, colorUltimaFila) {
  for (let r = 0; r < taula.getNumRows(); r++) {
    const row = taula.getRow(r);
    for (let c = 0; c < row.getNumCells(); c++) {
      const cell = row.getCell(c);
      cell.setPaddingTop(5).setPaddingBottom(5).setPaddingLeft(7).setPaddingRight(7);
      if (r === 0) {
        cell.setBackgroundColor(colorCapcalera);
        cell.editAsText().setForegroundColor("#FFFFFF").setBold(true).setFontSize(10);
      } else {
        if (colorUltimaFila && r === taula.getNumRows() - 1) cell.setBackgroundColor(colorUltimaFila);
        cell.editAsText().setForegroundColor("#1C1917").setFontSize(9.5);
      }
    }
  }
}

function crearDossiersITaulesAlumnat(grups, carpeta) {
  const COLOR_PRIMARI = "#7C2D12";
  const COLOR_SECUNDARI = "#991B1B";
  const COLOR_DAURAT = "#B45309";
  const COLOR_SUAU = "#FEF2F2";

  // 1. Taules d'Assignació d'Equips i Preguntes Clau
  const docTaules = DocumentApp.create("📋 00_Taules_Assignacio_Equips_i_Preguntes_Clau");
  const bodyT = docTaules.getBody();
  bodyT.setMarginTop(45).setMarginBottom(45).setMarginLeft(50).setMarginRight(50);
  bodyT.appendParagraph("📋 TAULES D'ASSIGNACIÓ D'EQUIPS I PREGUNTES CLAU").setHeading(DocumentApp.ParagraphHeading.HEADING1).editAsText().setForegroundColor(COLOR_PRIMARI).setBold(true);
  bodyT.appendParagraph("Ompliu la columna central amb els noms de l'alumnat a la Sessió 1 (Regla 4 + 1).");

  grups.forEach(g => {
    bodyT.appendParagraph(g.icona + " " + g.titol).setHeading(DocumentApp.ParagraphHeading.HEADING2).editAsText().setForegroundColor(COLOR_SECUNDARI).setBold(true);
    const files = [["Personatge assignat", "Nom de l'Alumne/a", "Pregunta Clau d'Investigació"]];
    g.personatges.forEach(p => files.push([p.etiquetaTaula, "", p.preguntaTaula]));
    const t = bodyT.appendTable(files);
    t.setColumnWidth(0, 155);
    t.setColumnWidth(1, 115);
    aplicarEstilTaula_(t, COLOR_PRIMARI, COLOR_SUAU);
  });
  docTaules.saveAndClose();
  moureACarpeta(docTaules.getId(), carpeta);

  // 2. Dossier Complet (1 sol doc amb índex lateral navigable) + 5 Dossiers individuals
  const docComplet = DocumentApp.create("📖 Dossier_DUA_Complet_5_Equips");
  const bodyC = docComplet.getBody();
  bodyC.setMarginTop(45).setMarginBottom(45).setMarginLeft(50).setMarginRight(50);
  bodyC.appendParagraph("📚 DOSSIERS D'INVESTIGACIÓ DUA (5 BLOCS TEMÀTICS)").setHeading(DocumentApp.ParagraphHeading.TITLE).editAsText().setForegroundColor(COLOR_PRIMARI).setBold(true);
  bodyC.appendParagraph("Consell: Obre l'Esquema lateral de Google Docs per saltar directament a cada equip.");

  grups.forEach((g, idx) => {
    if (idx > 0) bodyC.appendPageBreak();
    escriureDossierGrup_(bodyC, g, COLOR_PRIMARI, COLOR_SECUNDARI, COLOR_DAURAT);

    const docInd = DocumentApp.create("📖 Dossier DUA — " + g.titol);
    const bodyI = docInd.getBody();
    bodyI.setMarginTop(45).setMarginBottom(45).setMarginLeft(50).setMarginRight(50);
    escriureDossierGrup_(bodyI, g, COLOR_PRIMARI, COLOR_SECUNDARI, COLOR_DAURAT);
    docInd.saveAndClose();
    moureACarpeta(docInd.getId(), carpeta);
  });

  docComplet.saveAndClose();
  moureACarpeta(docComplet.getId(), carpeta);
}

function escriureDossierGrup_(body, grup, colorPrimari, colorSecundari, colorDaurat) {
  body.appendParagraph(grup.icona + " Dossier DUA — " + grup.titol).setHeading(DocumentApp.ParagraphHeading.HEADING1).editAsText().setForegroundColor(colorPrimari).setBold(true);
  body.appendParagraph(grup.lema).editAsText().setForegroundColor(colorDaurat).setBold(true).setItalic(true);

  grup.personatges.forEach(p => {
    body.appendParagraph("👤 " + p.nomComplet).setHeading(DocumentApp.ParagraphHeading.HEADING2).editAsText().setForegroundColor(colorSecundari).setBold(true);
    body.appendParagraph("• Qui és / Funció: " + p.quiEs);
    p.punts.forEach(pt => body.appendListItem(pt));
    if (p.preguntesGuio && p.preguntesGuio.length > 0) {
      body.appendParagraph("❓ Preguntes clau: " + p.preguntesGuio.join(" / ")).editAsText().setForegroundColor(colorPrimari).setBold(true);
    }
    body.appendParagraph("💬 Frase d'exemple: " + p.fraseExemple).editAsText().setForegroundColor(colorDaurat).setItalic(true);
  });

  const tCur = body.appendTable([
    ["💡 «Sabies que...?» (Curiositats per a la recerca)"],
    [grup.curiositats.map((c, i) => (i + 1) + ". " + c).join("\n")]
  ]);
  tCur.getRow(0).getCell(0).setBackgroundColor(colorDaurat).editAsText().setForegroundColor("#FFFFFF").setBold(true);
  tCur.getRow(1).getCell(0).setBackgroundColor("#FFFBEB");
}

function crearResumCurricularTeatre(carpeta) {
  const doc = DocumentApp.create("📘 Resum Programació Oficial SdA - Grecs i Romans");
  const body = doc.getBody();
  body.appendParagraph("SITUACIÓ D'APRENENTATGE: GRÈCIA I ROMA — CLÀSSICS A ESCENA").setHeading(DocumentApp.ParagraphHeading.HEADING1);
  body.appendParagraph("Marc Curricular: Decret 175/2022 i Decret 480/2024 · Coneixement del Medi Natural, Social i Cultural (Cicle Superior 5è i 6è).");
  body.appendParagraph("Competències Específiques: CE1, CE2, CE3, CE7 (Història i Patrimoni: Empúries, Tàrraco, Via Augusta) i CE8 (Ciutadania i Drets Humans).");
  body.appendParagraph("Avaluació 360° CoRubrics: 50% Docent + 20% Públic Teatre (S7 ítems 1–3) + 15% Coavaluació Equip (S8 ítems 1–4) + 15% Autoavaluació (S8 ítems 1–4).");
  doc.saveAndClose();
  moureACarpeta(doc.getId(), carpeta);
}

function crearRubricaCoRubricsSheet(carpeta) {
  const ss = SpreadsheetApp.create("⚖️ Rúbrica DUA CoRubrics - Grecs i Romans");
  const sheet = ss.getActiveSheet();
  sheet.setName("Rúbrica");
  const dades = [
    ["Aspecte avaluat", "🌟 Expert", "👍 Avançat", "🔧 Aprèn", "🌱 Novell", "Pes"],
    ["Puntuació", "4", "3", "2", "1", ""],
    ["1. Dades històriques i rigor del personatge", "Explica dades reals i precises de Grècia o Roma, usa paraules històriques i no fa cap error d'època.", "Explica dades correctes del seu personatge, tot i que falta algun detall o paraula específica.", "Diu poques dades històriques o té algun petit error o confusió sobre l'època.", "No s'hi veu la informació treballada o barreja fets que no existien a Grècia ni a Roma.", "35%"],
    ["2. Història clara i connexió amb el present", "S'entén molt bé el conflicte històric de l'escena i ho connecta clarament amb avui (drets o patrimoni).", "S'entén bé què passa a l'escena i esmenta alguna relació amb el món actual.", "El conflicte costa una mica d'entendre o la connexió amb el present és molt curta.", "Costa entendre què passa a l'escena i no relaciona el passat amb el món d'avui.", "25%"],
    ["3. Veu, actuació i posada en escena", "Se sent fort i clar, mira el públic, interpreta el personatge amb gestos i usa bé l'atrezzo (o el pergamí-guia si cal).", "Se sent bé i actua orientat al públic, tot i que pot millorar la gestualitat o dependre menys del paper.", "Parla una mica fluix, es mou poc o llegeix gairebé tot el text sense mirar el públic.", "Gairebé no se sent, gira l'esquena al públic o no participa en la posada en escena.", "20%"],
    ["4. Treball en equip (Només propi grup i autoavaluació)", "Ha fet bé la seva investigació i part del guió, ha assajat molt i ha ajudat sempre l'equip.", "Ha complert la seva part de recerca i guió i ha col·laborat bé als assajos.", "Ha participat poc en la recerca, el guió o els assajos, o li ha costat ajudar el grup.", "No ha preparat la seva part ni ha col·laborat amb l'equip durant el projecte.", "20%"]
  ];
  sheet.getRange(1, 1, dades.length, 6).setValues(dades);
  SpreadsheetApp.flush();
  moureACarpeta(ss.getId(), carpeta);
}

function crearPassaportEspectadorDoc(carpeta) {
  const doc = DocumentApp.create("🎟️ Passaport de l'Espectador Actiu - Grecs i Romans");
  const body = doc.getBody();
  body.appendParagraph("🏛️ PASSAPORT DE L'ESPECTADOR ACTIU: VIATGE A GRÈCIA I ROMA").setHeading(DocumentApp.ParagraphHeading.HEADING1);
  body.appendParagraph("Nom de l'espectador/a: ______________________________   Curs: ______");
  for (let i = 1; i <= 4; i++) {
    body.appendParagraph("🎭 OBRA " + i + " — Equip: __________  Títol: ________________________").setHeading(DocumentApp.ParagraphHeading.HEADING2);
    body.appendParagraph("1. Personatges a escena: _________________________________________________");
    body.appendParagraph("2. Conflicte històric: ____________________________________________________");
    body.appendParagraph("3. Idea clau o curiositat apresa: __________________________________________");
    body.appendParagraph("4. Felicitació positiva: 👏 _________________________________________________");
  }
  doc.saveAndClose();
  moureACarpeta(doc.getId(), carpeta);
}


function obtenirDadesGrupsGrecsRomans_() {
  return [
    {
      id: 1, icona: "🏛️", titol: "Grup 1 · Política, Ciutadania i Poder",
      lema: "«De l'Assemblea d'Atenes al Senat de Roma: Qui manava i qui decidia?»",
      personatges: [
        {
          etiquetaTaula: "1. Ciutadà Atenès",
          preguntaTaula: "Com funcionava la democràcia a Atenes, com es votava a l'Assemblea pública i què era l'ostracisme?",
          nomComplet: "Personatge 1: El Ciutadà Atenès (La Democràcia d'Atenes)",
          quiEs: "Home adult, lliure, nascut a Atenes de pare i mare atenesos.",
          punts: [
            "Atenes va inventar la democràcia (demos = poble, kratos = poder) al segle V aC.",
            "Es reunien a l'Ekklesia (Assemblea) a l'Àgora o a la Pnyx per votar lleis, guerres i magistrats.",
            "Ostracisme: votar en un tros de ceràmica (òstrakon) per expulsar un polític 10 anys."
          ],
          preguntesGuio: ["Per què se sent orgullós d'Atenes?", "Com explica l'Assemblea i el vot?"],
          fraseExemple: "«A Atenes no tenim reis que ens manin! Nosaltres mateixos discutim i votem les lleis a l'Assemblea pública!»"
        },
        {
          etiquetaTaula: "2. Esclau / Dona Grega",
          preguntaTaula: "Per què la democràcia grega deixava fora de la ciutadania les dones, els esclaus i els estrangers?",
          nomComplet: "Personatge 2: L'Esclau / La Dona d'Atenes (Els Exclosos)",
          quiEs: "Un esclau sense drets o una dona atenesa de família lliure.",
          punts: [
            "Només un 10–15% de la població votava.",
            "Les dones no votaven ni tenien propietats i vivien al gineceu.",
            "Els esclaus eren propietat de l'amo sense sou ni drets; els metecs (estrangers) tampoc votaven."
          ],
          preguntesGuio: ["Quina queixa manifesta?", "Per què era imperfecta aquella democràcia?"],
          fraseExemple: "«Molt parlar de llibertat, però jo treballo de sol a sol sense drets, i les dones ni tan sols poden opinar a la vostra Assemblea!»"
        },
        {
          etiquetaTaula: "3. Senador Patrici Romà",
          preguntaTaula: "Com governava el Senat a la República Romana i per què els nobles patricis volien controlar totes les lleis?",
          nomComplet: "Personatge 3: El Senador Patrici Romà (La República)",
          quiEs: "Noble de les famílies fundadores (patricis).",
          punts: [
            "Expulsats els reis el 509 aC, Roma instaurà la República (Res publica).",
            "El Senat (300 senadors amb toga porpra) controlava el tresor, la política exterior i els 2 cònsols anuals.",
            "Més tard Juli Cèsar i Octavi August donarien pas a l'Imperi."
          ],
          preguntesGuio: ["Per què defensa el govern dels nobles?", "Quina por té del poble?"],
          fraseExemple: "«Roma és gran gràcies a la saviesa del Senat! El poble és massa impacient per governar sense la nostra guia.»"
        },
        {
          etiquetaTaula: "4. Plebeu Romà",
          preguntaTaula: "Quines protestes van fer els plebeus per aconseguir el Tribú de la Plebs o la Llei de les Dotze Taules?",
          nomComplet: "Personatge 4: El Plebeu Romà (Les Lluites Socials)",
          quiEs: "Ciutadà lliure sense noblesa (pagès, artesà, soldat).",
          punts: [
            "Després de la vaga del Mont Sacre van aconseguir el Tribú de la Plebs (podia dir «Veto!»).",
            "També van aconseguir la Llei de les Dotze Taules escrita en bronze al Fòrum."
          ],
          preguntesGuio: ["Com reclama els seus drets?", "Quina arma usa el poble?"],
          fraseExemple: "«Si voleu que defensem Roma amb la nostra sang, heu d'escoltar el Tribú de la Plebs! Les lleis han de ser iguals per a tothom!»"
        },
        {
          etiquetaTaula: "👤 5. Narrador/a (Cronista)",
          preguntaTaula: "Connexió Present: Com ha canviat la democràcia avui amb el sufragi universal i els Drets Humans?",
          nomComplet: "Personatge 5: El Narrador / Cronista (Regla 4 + 1)",
          quiEs: "Obre l'escena i tanca connectant amb els Drets Humans actuals.",
          punts: [
            "Paraules com democràcia, república, senat o llei venen del grec i del llatí.",
            "Avui tenim vot universal des dels 18 anys (Drets Humans, 1948) i prohibició de l'esclavitud."
          ],
          preguntesGuio: [],
          fraseExemple: "«Grècia ens va donar el vot i Roma les lleis escrites, però avui defensem drets universals per a tothom.»"
        }
      ],
      curiositats: [
        "Idiōtēs era qui no participava en política.",
        "Votaven amb pedretes blanques o negres dins una àmfora.",
        "Del dret romà ve la presumpció d'innocència."
      ]
    },
    {
      id: 2, icona: "🏺", titol: "Grup 2 · Vida Quotidiana, Família i Creences",
      lema: "«De la llar familiar als déus de l'Olimp: Com vivien, pensaven i creien?»",
      personatges: [
        {
          etiquetaTaula: "1. Pare de Família (Pater)",
          preguntaTaula: "Quin poder tenia el pater familias a la llar i com es diferenciava una domus d'un pis insulae?",
          nomComplet: "Personatge 1: El Pare de Família (Pater Familias)",
          quiEs: "Cap indiscutible de la família a Roma o Grècia.",
          punts: [
            "Tenia la patria potestas absoluta sobre dona, fills i esclaus.",
            "Domus: casa rica amb atrium, impluvium i peristylum. Insulae: pisos humils de 4–5 plantes amb risc d'incendi.",
            "A Grècia: andròn (homes) i gineceu (dones i infants)."
          ],
          preguntesGuio: ["Com exerceix l'autoritat?", "Com descriu la seva casa?"],
          fraseExemple: "«En aquesta llar res no es fa sense el meu consentiment! Mantinc l'honor del nostre nom.»"
        },
        {
          etiquetaTaula: "2. Dona Grega / Romana",
          preguntaTaula: "Com era la vida de les dones (gineceu a Grècia, matrona a Roma) i quina excepció hi havia a Esparta?",
          nomComplet: "Personatge 2: La Dona Grega o Romana",
          quiEs: "Mare o filla de família lliure a l'antiguitat.",
          punts: [
            "A Atenes vivia al gineceu filant i cuidant la llar.",
            "A Roma la matrona sortia a banquets i teatre, però depenia d'un tutor masculí.",
            "Excepció d'Esparta: feien atletisme, heretaven terres i gestionaven fortunes."
          ],
          preguntesGuio: ["Quines feines fa?", "Quina queixa expressa?"],
          fraseExemple: "«Sostenim la casa, filem la roba i eduquem els fills sense cap reconeixement públic.»"
        },
        {
          etiquetaTaula: "3. Nen/a en Edat Escolar",
          preguntaTaula: "Com s'aprenia a l'antiguitat (tauletes de cera, punxó, mestres) i quina diferència hi havia entre nens i nenes?",
          nomComplet: "Personatge 3: El Nen o Nena en Edat Escolar",
          quiEs: "Infant de 7 a 14 anys a Atenes, Roma o Esparta.",
          punts: [
            "L'escola no era gratuïta ni obligatòria; escrivien amb punxó (stylus) en tauletes de cera.",
            "Les nenes es quedaven a casa; a Esparta els nois feien educació militar (agoga) des dels 7 anys."
          ],
          preguntesGuio: ["Amb què escriu?", "Què opina del mestre?"],
          fraseExemple: "«M'he passat el matí ratllant la tauleta de cera i memoritzant Homer! Si m'equivoco, treu la vara.»"
        },
        {
          etiquetaTaula: "4. Sacerdotessa / Sacerdot",
          preguntaTaula: "Com imaginaven els déus de l'Olimp, quins ritus feien als altars i com funcionaven els oracles?",
          nomComplet: "Personatge 4: La Sacerdotessa o Sacerdot",
          quiEs: "Custodi del temple d'una divinitat.",
          punts: [
            "Politeistes: Zeus = Júpiter, Posidó = Neptú, Atena = Minerva, Afrodita = Venus, Ares = Mart.",
            "Feien ofrenes als altars i consultaven oracles com el de Delfos (la Pítia)."
          ],
          preguntesGuio: ["Com avisa de la fúria dels déus?", "Quin ritual fa?"],
          fraseExemple: "«Cal oferir vi i fruits a l'altar d'Atena! Si no respectem els déus de l'Olimp, ens portaran la ruïna!»"
        },
        {
          etiquetaTaula: "👤 5. Narrador/a (Cronista)",
          preguntaTaula: "Connexió Present: Com han evolucionat el dret universal a l'educació dels infants i la igualtat de gènere?",
          nomComplet: "Personatge 5: El Narrador / Cronista (Regla 4 + 1)",
          quiEs: "Connecta mites i família amb els drets actuals.",
          punts: [
            "Avui l'educació és un dret universal, gratuït i obligatori, sense càstigs físics i amb igualtat de gènere."
          ],
          preguntesGuio: [],
          fraseExemple: "«Avui celebrem que tots els infants tinguin dret a anar a l'escola i créixer en llibertat i respecte.»"
        }
      ],
      curiositats: [
        "Jugaven amb baldufes, xarranca, ossets i nines de terracota.",
        "Els romans van adaptar els déus grecs al llatí.",
        "Les nobles romanes tenien perruqueres esclaves (ornatrices)."
      ]
    },
    {
      id: 3, icona: "⛵", titol: "Grup 3 · Comerç, Vies de Comunicació i Territori",
      lema: "«Del mar Mediterrani a les calçades romanes: Com es connectava el món clàssic?»",
      personatges: [
        {
          etiquetaTaula: "1. Mariner Comerciant Grec",
          preguntaTaula: "Com navegaven fent cabotatge i per què els grecs van fundar la colònia d'Empúries a Catalunya?",
          nomComplet: "Personatge 1: El Mariner Comerciant Grec",
          quiEs: "Capità de vaixell mercant de Focea o Corint.",
          punts: [
            "Navegaven fent cabotatge (seguint la costa) amb vela i rems.",
            "Cap al 575 aC van fundar Empúries (Emporion = «mercat») bescanviant vi, oli i ceràmica amb els ibers."
          ],
          preguntesGuio: ["Quins perills afronta al mar?", "Què intercanvia a Empúries?"],
          fraseExemple: "«Hem solcat el mar fins a Empúries amb àmfores d'oli per canviar pel vostre blat!»"
        },
        {
          etiquetaTaula: "2. Mercader Romà al Fòrum",
          preguntaTaula: "Com va canviar el comerç amb les monedes (denaris, sestercis) i per què deien Mare Nostrum?",
          nomComplet: "Personatge 2: El Mercader Romà al Fòrum",
          quiEs: "Comerciant amb botiga al Fòrum o a Tàrraco.",
          punts: [
            "Van generalitzar la moneda: denari (plata), sesterci (bronze) i aureus (or).",
            "Anomenaven el Mediterrani Mare Nostrum («el nostre mar»)."
          ],
          preguntesGuio: ["Com comprova les monedes?", "Com negocia al fòrum?"],
          fraseExemple: "«Prou de barates lentes! Aquí paguem amb denaris de plata autèntica!»"
        },
        {
          etiquetaTaula: "3. Enginyer de Calçades",
          preguntaTaula: "Com es construïa una calçada amb 4 capes i per on passava la Via Augusta a Catalunya?",
          nomComplet: "Personatge 3: L'Enginyer de Calçades Romanes",
          quiEs: "Constructor de camins, ponts i ports.",
          punts: [
            "Més de 80.000 km de calçades en 4 capes amb drenatge i mil·liaris cada ~1.480 m.",
            "La Via Augusta travessava Catalunya (Pirineus, Girona, Barcelona, Tàrraco fins a Cadis)."
          ],
          preguntesGuio: ["Per què eren claus per a comerç i exèrcit?", "Com explica les 4 capes?"],
          fraseExemple: "«La Via Augusta uneix Tàrraco amb Roma amb lloses que duraran mil anys!»"
        },
        {
          etiquetaTaula: "4. Agricultor / Artesà",
          preguntaTaula: "Què era la trilogia mediterrània (blat, vinya, olivera) i com es feien les àmfores per oli, vi i garum?",
          nomComplet: "Personatge 4: L'Agricultor o Artesà",
          quiEs: "Pagès o terrisser que fa àmfores.",
          punts: [
            "Trilogia mediterrània: blat, vinya i olivera, amb vil·les romanes com els Munts (Altafulla).",
            "Modelaven àmfores per a oli, vi i garum (salsa de peix fermentat)."
          ],
          preguntesGuio: ["Quin esforç fa al camp?", "Per què és imprescindible per a la ciutat?"],
          fraseExemple: "«Si nosaltres no treballem la terra ni modelem les àmfores, a les ciutats us moriríeu de gana!»"
        },
        {
          etiquetaTaula: "👤 5. Narrador/a (Cronista)",
          preguntaTaula: "Connexió Present: Com ressegueixen les nostres carreteres les calçades i per què cal cuidar el mar Mediterrani?",
          nomComplet: "Personatge 5: El Narrador / Cronista (Regla 4 + 1)",
          quiEs: "Connecta Via Augusta i moneda amb l'AP-7, l'Euro i la protecció del Mediterrani.",
          punts: [
            "L'AP-7 segueix la Via Augusta; la moneda única precedeix l'Euro. Cal protegir el Mediterrani de plàstics i sobrepesca."
          ],
          preguntesGuio: [],
          fraseExemple: "«Avui el Mediterrani ens demana que en tinguem cura perquè continuï sent un mar de vida i pau.»"
        }
      ],
      curiositats: [
        "El garum es feia fermentant peix al sol durant mesos.",
        "El Mont Testaccio a Roma té més de 50 milions d'àmfores buides.",
        "Del Milliarium Aureum sortien totes les distàncies de l'imperi."
      ]
    },
    {
      id: 4, icona: "🎭", titol: "Grup 4 · Art, Arquitectura, Saviesa i Teatre",
      lema: "«Dels filòsofs i columnes gregues als arcs i aqüeductes de Roma»",
      personatges: [
        {
          etiquetaTaula: "1. Arquitecte Grec",
          preguntaTaula: "Com buscaven l'harmonia al Partenó i com eren els 3 ordres de columnes (dòric, jònic, corinti)?",
          nomComplet: "Personatge 1: L'Arquitecte Grec",
          quiEs: "Mestre d'obres atenès creador del Partenó.",
          punts: [
            "Proporció, simetria i marbre blanc (estructura arquitravada).",
            "3 ordres: dòric (auster), jònic (volutes) i corinti (fulles d'acant)."
          ],
          preguntesGuio: ["Per què busca l'harmonia?", "Com defensa l'estil grec?"],
          fraseExemple: "«La veritable bellesa rau en l'harmonia de les columnes del Partenó!»"
        },
        {
          etiquetaTaula: "2. Enginyer Romà",
          preguntaTaula: "Quins invents van fer els romans (arc, volta, formigó) i com funcionava el Pont del Diable a Tàrraco?",
          nomComplet: "Personatge 2: L'Enginyer Romà",
          quiEs: "Constructor al servei de Roma i Tàrraco.",
          punts: [
            "Arc de mig punt, volta de canó i ciment romà (opus caementicium).",
            "Aqüeducte del Pont del Diable (Tàrraco) i termes públiques (caldarium, tepidarium, frigidarium)."
          ],
          preguntesGuio: ["Com funciona l'aqüeducte?", "Per què fa obres per al poble?"],
          fraseExemple: "«Amb els nostres arcs i formigó portem aigua neta a Tàrraco!»"
        },
        {
          etiquetaTaula: "3. Filòsof o Científic Grec",
          preguntaTaula: "Com va néixer la filosofia («amor a la saviesa») per explicar el món amb la raó i no només amb mites?",
          nomComplet: "Personatge 3: El Filòsof o Científic Grec",
          quiEs: "Pensador o científic (Sòcrates, Pitàgores, Hipòcrates, Arquimedes).",
          punts: [
            "Al segle VI aC neix la Filosofia: explicar el món amb raó i observació (logos).",
            "Sòcrates («Només sé que no sé res»), Arquimedes («Eureka!»), Hipòcrates."
          ],
          preguntesGuio: ["Quina pregunta fa pensar?", "Per què la ciència ens fa lliures?"],
          fraseExemple: "«Prou de culpar els déus! Amb la raó i la ciència descobrim les lleis de la natura.»"
        },
        {
          etiquetaTaula: "4. Actor o Dramaturg Clàssic",
          preguntaTaula: "Com va néixer el teatre a Grècia, en què es diferencien tragèdia i comèdia i com eren les màscares?",
          nomComplet: "Personatge 4: L'Actor o Dramaturg Clàssic",
          quiEs: "Autor o actor amb màscara en festes a Dionís.",
          punts: [
            "Graderies en pendents (theatron) amb acústica perfecta (Epidaure, Teatre de Tàrraco).",
            "Tragèdia (màscara trista) i comèdia (màscara alegre). Actuaven amb coturns."
          ],
          preguntesGuio: ["Quina màscara porta?", "Com emociona el públic?"],
          fraseExemple: "«A través del teatre riem i plorem! L'escenari és el mirall de la vida!»"
        },
        {
          etiquetaTaula: "👤 5. Narrador/a (Cronista)",
          preguntaTaula: "Connexió Present: Per què és vital conservar el patrimoni històric d'Empúries i Tàrraco?",
          nomComplet: "Personatge 5: El Narrador / Cronista (Regla 4 + 1)",
          quiEs: "Crida a conservar el patrimoni històric català.",
          punts: [
            "Tàrraco (UNESCO) i Empúries són memòria viva i fràgil que hem de protegir."
          ],
          preguntesGuio: [],
          fraseExemple: "«Les pedres de Tàrraco i Empúries són memòria viva: conèixer-les i cuidar-les és el millor homenatge.»"
        }
      ],
      curiositats: [
        "El Pont del Diable té 210 m de llarg i 27 m d'alt sense ciment entre pedres.",
        "La boca de les màscares feia de megàfon natural.",
        "Arquimedes cridà «Eureka!» en descobrir la flotació."
      ]
    },
    {
      id: 5, icona: "🏟️", titol: "Grup 5 · Esport, Espectacles i Oci",
      lema: "«Dels Jocs Olímpics a l'arena dels gladiadors: Com s'entretenien grecs i romans?»",
      personatges: [
        {
          etiquetaTaula: "1. Atleta Grec",
          preguntaTaula: "Com es vivien els Jocs Olímpics a Olímpia, què era la Treva Sagrada i per què donaven corona d'olivera?",
          nomComplet: "Personatge 1: L'Atleta Grec",
          quiEs: "Atleta que competeix a Olímpia en honor a Zeus.",
          punts: [
            "Primers Jocs el 776 aC cada 4 anys. Treva Sagrada: s'aturaven totes les guerres.",
            "Curses, disc, javelina, salt, lluita i pentatló; premi: corona d'olivera."
          ],
          preguntesGuio: ["Per què l'honor val més que els diners?", "Com explica el joc net?"],
          fraseExemple: "«Durant els Jocs Olímpics les espases callen! La corona d'olivera val més que tot l'or!»"
        },
        {
          etiquetaTaula: "2. Gladiador Romà",
          preguntaTaula: "Qui eren els gladiadors, com lluitaven a l'amfiteatre i com podien aconseguir la llibertat?",
          nomComplet: "Personatge 2: El Gladiador Romà",
          quiEs: "Lluitador al Coliseu o a l'Amfiteatre de Tàrraco.",
          punts: [
            "Esclaus o presoners entrenats al ludus (retiari amb xarxa/trident o murmíl·lo amb escut/gladius).",
            "Podien guanyar l'espasa de fusta (rudis) i la llibertat."
          ],
          preguntesGuio: ["Què sent abans de sortir a l'arena?", "Per què lluita?"],
          fraseExemple: "«No lluitem per plaer, lluitem per recuperar el dret a ser lliures!»"
        },
        {
          etiquetaTaula: "3. Auriga del Circ Màxim",
          preguntaTaula: "Com eren les curses de quadrigues al Circ (i al Circ de Tàrraco) i quins 4 equips competien?",
          nomComplet: "Personatge 3: L'Auriga del Circ Màxim",
          quiEs: "Conductor de carro de 4 cavalls (quadriga).",
          punts: [
            "7 voltes al voltant de la spina (Circ Màxim o Circ de Tàrraco) amb xocs (naufragia).",
            "4 equips: Blaus, Verds, Vermells i Blancs."
          ],
          preguntesGuio: ["Com descriu la cursa?", "Quin color defensa?"],
          fraseExemple: "«Quatre cavalls desbocats! Quan la quadriga dels Verds creua la meta, tot el Circ embogeix!»"
        },
        {
          etiquetaTaula: "4. Organitzador / Ciutadà Llotja",
          preguntaTaula: "Què significava panem et circenses («pa i circ») per entretenir i controlar el poble?",
          nomComplet: "Personatge 4: L'Organitzador (Panem et Circenses)",
          quiEs: "Magistrat o patrici que organitza els jocs.",
          punts: [
            "Panem et circenses («pa i circ»): pa i espectacles gratuïts per distreure el poble i evitar revoltes."
          ],
          preguntesGuio: ["Per què regala pa i jocs?", "Com controla el poble?"],
          fraseExemple: "«Que no falti pa ni espectacles! Mentre s'entretinguin al Circ, ningú es revoltarà!»"
        },
        {
          etiquetaTaula: "👤 5. Narrador/a (Cronista)",
          preguntaTaula: "Connexió Present: Com s'inspiren els Jocs moderns en la pau i per què rebutgem la violència com a espectacle?",
          nomComplet: "Personatge 5: El Narrador / Cronista (Regla 4 + 1)",
          quiEs: "Connecta l'esport grec amb els Jocs moderns i rebutja la violència.",
          punts: [
            "El 1896 tornen els Jocs Olímpics moderns (pau i fair play). Rebutgem la violència i reflexionem sobre les pantalles com a nou «pa i circ»."
          ],
          preguntesGuio: [],
          fraseExemple: "«L'esport uneix en pau i l'espectacle mai no pot costar la vida ni la dignitat humana.»"
        }
      ],
      curiositats: [
        "L'auriga hispanoromà Gai Appuleu Diocles acumulà una fortuna immensa.",
        "El gest de mort al Coliseu era el polze amunt o al coll.",
        "La marató recorda Filípides (490 aC)."
      ]
    }
  ];
}
