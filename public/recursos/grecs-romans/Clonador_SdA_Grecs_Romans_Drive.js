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
    ["1. Història i guió clar", "S'entén molt bé l'escena i explica dades reals de Grècia o Roma.", "L'escena s'entén força bé, tot i que falta algun detall històric.", "L'escena és una mica confusa o té poc contingut històric.", "Costa entendre què passa o no s'hi veu la història treballada.", "30%"],
    ["2. Veu i expressió oral", "Parla fort, clar i amb expressivitat, sense haver de llegir el paper.", "Se sent bé i s'entén, però de vegades mira el guió o parla ràpid.", "Parla una mica fluix o llegeix gairebé tot el text del paper.", "Gairebé no se sent o només llegeix sense mirar el públic.", "25%"],
    ["3. Actuació i posada en escena", "Es mou bé, fa gestos del personatge i usa atrezzo o vestuari.", "Actua bé i mira el públic, però amb pocs gestos o moviment.", "Està una mica quiet o gira l'esquena al públic alguna vegada.", "No interpreta el personatge o es queda quiet sense participar.", "20%"],
    ["4. Treball en equip (Només propi grup i autoavaluació)", "Ha fet la seva part, ha assajat molt i ha ajudat l'equip.", "Ha complert el seu paper i ha col·laborat bé als assajos.", "Ha participat poc als assajos o li ha costat ajudar el grup.", "No ha col·laborat ni ha preparat la seva part amb l'equip.", "25%"]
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
