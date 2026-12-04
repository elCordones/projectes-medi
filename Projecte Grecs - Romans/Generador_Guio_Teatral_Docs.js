/**
 * ==============================================================================
 * GENERADOR AUTOMÀTIC DE PLANTILLA DE GUIÓ TEATRAL A GOOGLE DOCS
 * Projecte: «Un viatge al cor de Grècia i Roma: Clàssics a Escena» (5è i 6è)
 * Autor: David Cordones (2026) · Llicència: AGPL v3
 * ==============================================================================
 *
 * COM UTILITZAR AQUEST CODI:
 * 1. Obre el navegador i entra a: https://script.new
 * 2. Esborra el codi buit i enganxa tot aquest contingut.
 * 3. Fes clic a la icona del disquet (Desa) i després a "Executar" (Run).
 * 4. Accepta els permisos de Google Docs (només la primera vegada).
 * 5. Al registre d'execució (Execution log) apareixerà l'enllaç directe al document!
 */

function crearPlantillaGuioTeatral() {
  const titolDoc = "Plantilla Guió Teatral - Grècia i Roma (Cicle Superior 5è i 6è)";
  const doc = DocumentApp.create(titolDoc);
  const body = doc.getBody();

  const COLOR_PRIMARI = "#7C2D12";
  const COLOR_SECUNDARI = "#991B1B";
  const COLOR_DAURAT = "#B45309";
  const COLOR_TEXT = "#1C1917";
  const COLOR_SUAU = "#FEF2F2";
  const COLOR_ACOTACIO = "#57534E";

  body.setMarginTop(50);
  body.setMarginBottom(50);
  body.setMarginLeft(55);
  body.setMarginRight(55);

  const titol = body.appendParagraph("🏛️ GUIÓ TEATRAL: UN VIATGE AL COR DE GRÈCIA I ROMA");
  titol.setHeading(DocumentApp.ParagraphHeading.HEADING1);
  titol.editAsText().setForegroundColor(COLOR_PRIMARI).setBold(true).setFontSize(18).setFontFamily("Montserrat");

  const subtitol = body.appendParagraph("Títol de l'Obra: «[Escriu aquí un títol atractiu per a la vostra escena]»");
  subtitol.editAsText().setForegroundColor(COLOR_DAURAT).setItalic(true).setBold(true).setFontSize(13).setFontFamily("Montserrat");

  // 1. FITXA TÈCNICA
  const hFitxa = body.appendParagraph("1. Fitxa Tècnica de la Representació (2 a 4 minuts)");
  hFitxa.setHeading(DocumentApp.ParagraphHeading.HEADING2);
  hFitxa.editAsText().setForegroundColor(COLOR_SECUNDARI).setBold(true).setFontSize(13);

  const taulaMembres = body.appendTable([
    ["Rol (Regla 4 + 1)", "Personatge Històric", "Alumne/a Actor/Actriu"],
    ["Personatge 1", "[Ex: Ciutadà Atenès / Pater / Mariner / Arquitecte / Atleta]", "[Nom]"],
    ["Personatge 2", "[Ex: Esclau o Dona / Matrona / Mercader / Enginyer / Gladiador]", "[Nom]"],
    ["Personatge 3", "[Ex: Senador Romà / Escolar / Enginyer Calçades / Filòsof / Auriga]", "[Nom]"],
    ["Personatge 4", "[Ex: Plebeu Romà / Sacerdot / Pagès / Actor Clàssic / Ciutadà Llotja]", "[Nom]"],
    ["Personatge 5 (4+1)", "Narrador/a · Cronista Temporal (Inici + Connexió Present)", "[Nom]"]
  ]);
  for (let r = 0; r < taulaMembres.getNumRows(); r++) {
    const row = taulaMembres.getRow(r);
    for (let c = 0; c < row.getNumCells(); c++) {
      const cell = row.getCell(c);
      if (r === 0) {
        cell.setBackgroundColor(COLOR_PRIMARI);
        cell.editAsText().setForegroundColor("#FFFFFF").setBold(true).setFontSize(10);
      } else {
        if (r === 5) cell.setBackgroundColor(COLOR_SUAU);
        cell.editAsText().setForegroundColor(COLOR_TEXT).setFontSize(10);
      }
    }
  }

  // 2. ATREZZO I ESCENARI
  const hAtrezzo = body.appendParagraph("2. Atrezzo Sostenible i Distribució de l'Escenari");
  hAtrezzo.setHeading(DocumentApp.ParagraphHeading.HEADING2);
  hAtrezzo.editAsText().setForegroundColor(COLOR_SECUNDARI).setBold(true).setFontSize(13);

  body.appendListItem("Vestuari senzill (reutilitzat): [Ex. samarretes blanques com a túniques, cintes de color, corones de llorer de cartolina]");
  body.appendListItem("Objectes d'atrezzo: [Ex. pergamins de paper, màscares de teatre, espasa de cartó, àmfora decorada]");
  body.appendListItem("Posició a l'escenari: [On comença cadascú? Recordeu NO posar-vos d'esquena al públic!]");

  // 3. TEXT DRAMÀTIC EN 3 ACTES
  const hText = body.appendParagraph("3. Text Dramàtic de l'Obra (3 Actes)");
  hText.setHeading(DocumentApp.ParagraphHeading.HEADING2);
  hText.editAsText().setForegroundColor(COLOR_SECUNDARI).setBold(true).setFontSize(13);

  const didascalia = body.appendParagraph("(Descripció inicial de l'escena: on són els personatges i què fan abans de començar a parlar...)");
  didascalia.editAsText().setItalic(true).setForegroundColor(COLOR_ACOTACIO);

  function afegirActe(titolActe, intervencions) {
    const pActe = body.appendParagraph(titolActe);
    pActe.setHeading(DocumentApp.ParagraphHeading.HEADING3);
    pActe.editAsText().setForegroundColor(COLOR_DAURAT).setBold(true).setFontSize(12);

    intervencions.forEach(item => {
      const pNom = body.appendParagraph(item.rol + ":");
      pNom.editAsText().setBold(true).setForegroundColor(COLOR_PRIMARI);
      const pAccio = body.appendParagraph("(" + item.accio + ")");
      pAccio.editAsText().setItalic(true).setForegroundColor(COLOR_ACOTACIO);
      const pDialeg = body.appendParagraph(item.text);
      pDialeg.editAsText().setForegroundColor(COLOR_TEXT);
    });
  }

  afegirActe("ACTE 1 · PRESENTACIÓ I VIATGE EN EL TEMPS (1 minut)", [
    {
      rol: "NARRADOR/A (Alumne 5)",
      accio: "Mira al públic amb un somriure i veu clara",
      text: "[Saluda el públic, situa la ciutat o moment històric i presenta la pregunta que obre l'escena...]"
    },
    {
      rol: "PERSONATGE 1",
      accio: "Fa una passa endavant amb seguretat",
      text: "[Explica qui és, com viu a Grècia o Roma i defensa el seu punt de vista amb dades reals del dossier...]"
    }
  ]);

  afegirActe("ACTE 2 · EL CONFLICTE O CONTRAST HISTÒRIC (1 a 2 minuts)", [
    {
      rol: "PERSONATGE 2",
      accio: "Respon amb expressivitat al Personatge 1",
      text: "[Mostra el punt de vista oposat o una injustícia/diferència de la seva vida quotidiana...]"
    },
    {
      rol: "PERSONATGE 3",
      accio: "Intervé aportant una dada o invent històric",
      text: "[Explica la seva feina o paper a Roma/Grècia i respon al conflicte...]"
    },
    {
      rol: "PERSONATGE 4",
      accio: "Afegeix el seu testimoni mirant els companys i el públic",
      text: "[Aporta la quarta perspectiva perquè s'entengui tot el bloc temàtic...]"
    }
  ]);

  afegirActe("ACTE 3 · RESOLUCIÓ I CONNEXIÓ AMB EL PRESENT (1 minut)", [
    {
      rol: "NARRADOR/A (Alumne 5)",
      accio: "Es col·loca al centre mentre els 4 actors fan una pausa",
      text: "[Connecta el que hem vist amb el món d'avui: Drets Humans, igualtat, democràcia, pau o conservació del patrimoni d'Empúries i Tàrraco...]"
    },
    {
      rol: "TOTS ELS MEMBRES DE L'EQUIP",
      accio: "En línia mirant el públic, fent una reverència coordinada",
      text: "Moltes gràcies!"
    }
  ]);

  // 4. PREGUNTES TEST QUIZIZZ
  const hQuiz = body.appendParagraph("4. Les nostres 2–3 Preguntes Test per al Gran Quizizz de Classe");
  hQuiz.setHeading(DocumentApp.ParagraphHeading.HEADING2);
  hQuiz.editAsText().setForegroundColor(COLOR_SECUNDARI).setBold(true).setFontSize(13);

  const taulaQuiz = body.appendTable([
    ["Pregunta", "Opció A (CERTA ✅)", "Opció B (FALSA ❌)", "Opció C (FALSA ❌)"],
    ["1. [Enunciat basat en l'obra]", "[Resposta correcta]", "[Distractor versemblant]", "[Distractor versemblant]"],
    ["2. [Enunciat basat en l'obra]", "[Resposta correcta]", "[Distractor versemblant]", "[Distractor versemblant]"],
    ["3. (Opcional)", "[Resposta correcta]", "[Distractor versemblant]", "[Distractor versemblant]"]
  ]);
  for (let r = 0; r < taulaQuiz.getNumRows(); r++) {
    const row = taulaQuiz.getRow(r);
    for (let c = 0; c < row.getNumCells(); c++) {
      const cell = row.getCell(c);
      if (r === 0) {
        cell.setBackgroundColor(COLOR_DAURAT);
        cell.editAsText().setForegroundColor("#FFFFFF").setBold(true).setFontSize(10);
      } else {
        cell.editAsText().setForegroundColor(COLOR_TEXT).setFontSize(10);
      }
    }
  }

  doc.saveAndClose();
  Logger.log("✅ Plantilla de Guió Teatral creada amb èxit!");
  Logger.log("🔗 Enllaç al document: " + doc.getUrl());
}
