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
