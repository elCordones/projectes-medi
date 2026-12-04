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
 * 6. En 10 segons tindràs a Drive tota l'estructura teatral, els 5 guions,
 *    la rúbrica DUA de CoRubrics i la guia per a mestres substituts!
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

  crearGuiaSubstitutTeatre(mapaCarpetes["05_Kit_Continuacio_i_Substituts"], carpetaPrincipal);
  crearGuionsTeatralsEquips(mapaCarpetes["03_Guions_Teatrals_Equips"]);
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

function crearGuionsTeatralsEquips(carpeta) {
  const equips = [
    "Grup 1 · Política, Ciutadania i Poder",
    "Grup 2 · Vida Quotidiana, Família i Creences",
    "Grup 3 · Comerç, Vies i Territori",
    "Grup 4 · Art, Arquitectura, Saviesa i Teatre",
    "Grup 5 · Esport, Espectacles i Oci"
  ];

  equips.forEach(nomEquip => {
    const doc = DocumentApp.create("🎭 Guió Teatral — " + nomEquip);
    const body = doc.getBody();
    body.appendParagraph("🏛️ GUIÓ TEATRAL: " + nomEquip).setHeading(DocumentApp.ParagraphHeading.HEADING1);
    body.appendParagraph("Títol de l'Obra: «[Escriu el títol aquí]» · Durada: 2 a 4 minuts");
    body.appendParagraph("Personatges: 1. [Nom] | 2. [Nom] | 3. [Nom] | 4. [Nom] | 5. Narrador/a [Nom]");
    body.appendParagraph("ACTE 1 · INICI I CONTEXT (Narrador + Personatge 1)").setHeading(DocumentApp.ParagraphHeading.HEADING2);
    body.appendParagraph("[Escriviu aquí la introducció i el context històric...]");
    body.appendParagraph("ACTE 2 · CONFLICTE I DIÀLEG HISTÒRIC (Personatges 2, 3 i 4)").setHeading(DocumentApp.ParagraphHeading.HEADING2);
    body.appendParagraph("[Escriviu aquí els diàlegs i les acotacions entre parèntesis...]");
    body.appendParagraph("ACTE 3 · RESOLUCIÓ I CONNEXIÓ PRESENT (Narrador + Tots)").setHeading(DocumentApp.ParagraphHeading.HEADING2);
    body.appendParagraph("[Reflexió final del Narrador sobre drets humans, igualtat o patrimoni + «Moltes gràcies!»]");
    body.appendParagraph("PREGUNTES PER AL QUIZIZZ (1 certa ✅ i 2 falses ❌):").setHeading(DocumentApp.ParagraphHeading.HEADING2);
    doc.saveAndClose();
    moureACarpeta(doc.getId(), carpeta);
  });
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
