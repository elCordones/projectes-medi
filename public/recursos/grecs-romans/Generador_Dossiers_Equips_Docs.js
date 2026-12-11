/**
 * ==============================================================================
 * GENERADOR AUTOMÀTIC DE TAULES D'EQUIPS I DOSSIERS DUA A GOOGLE DOCS
 * Projecte: «Un viatge al cor de Grècia i Roma: Clàssics a Escena» (5è i 6è)
 * Autor: David Cordones (2026) · Llicència: AGPL v3
 * ==============================================================================
 *
 * QUÈ GENERA AQUEST SCRIPT EN 10 SEGONS:
 * 1. 📋 00_Taules_Assignacio_Equips_i_Preguntes_Clau (Google Doc amb les 5
 *    taules d'assignació d'alumnat i preguntes clau d'investigació).
 * 2. 📖 Dossier_DUA_Complet_5_Equips (1 sol Google Doc mestre amb índex lateral
 *    navegable per als 5 blocs temàtics, ideal per organitzar per pestanyes).
 * 3. 📖 5 Dossiers DUA individuals (un Google Doc per a cada equip 1–5) amb els
 *    textos íntegres, preguntes clau, frases d'exemple i «Sabies que...?»,
 *    llestos per repartir per grups a Google Classroom.
 *
 * COM UTILITZAR AQUEST CODI:
 * 1. Obre el navegador i entra a: https://script.new
 * 2. Esborra el codi buit i enganxa tot aquest contingut.
 * 3. Fes clic a la icona del disquet (Desa) i després a "Executar" (Run).
 * 4. Accepta els permisos de Google Docs i Google Drive (només la primera vegada).
 * 5. Al registre d'execució apareixerà l'enllaç directe a la carpeta creada!
 */

function crearDossiersITaulesEquipsGrecsRomans() {
  const nomCarpeta = "📖 [ESCOLA] Dossiers DUA i Taules d'Equips — Grecs i Romans";
  const arrel = DriveApp.getRootFolder();
  const existents = arrel.getFoldersByName(nomCarpeta);
  const carpeta = existents.hasNext() ? existents.next() : arrel.createFolder(nomCarpeta);

  const grups = obtenirDadesGrupsGrecsRomans();

  const docTaules = crearDocTaulesAssignacio(grups, carpeta);
  const docComplet = crearDocDossierComplet(grups, carpeta);
  const docsIndividuals = grups.map(g => crearDocDossierIndividual(g, carpeta));

  Logger.log("🎉 Generació completada amb èxit!");
  Logger.log("📁 Carpeta Drive: " + carpeta.getUrl());
  Logger.log("📋 Taules d'Assignació: " + docTaules.getUrl());
  Logger.log("📖 Dossier Complet (5 blocs): " + docComplet.getUrl());
  docsIndividuals.forEach((d, idx) => {
    Logger.log("📄 Dossier Grup " + (idx + 1) + ": " + d.getUrl());
  });
}

function moureFitxerACarpeta_(fitxerId, carpeta) {
  DriveApp.getFileById(fitxerId).moveTo(carpeta);
}

function aplicarEstilTaulaCapcalera_(taula, colorFonsCapcalera, colorFilaDestacada) {
  const COLOR_TEXT = "#1C1917";
  for (let r = 0; r < taula.getNumRows(); r++) {
    const row = taula.getRow(r);
    for (let c = 0; c < row.getNumCells(); c++) {
      const cell = row.getCell(c);
      cell.setPaddingTop(6).setPaddingBottom(6).setPaddingLeft(8).setPaddingRight(8);
      if (r === 0) {
        cell.setBackgroundColor(colorFonsCapcalera);
        cell.editAsText().setForegroundColor("#FFFFFF").setBold(true).setFontSize(10);
      } else {
        if (colorFilaDestacada && r === taula.getNumRows() - 1) {
          cell.setBackgroundColor(colorFilaDestacada);
        }
        cell.editAsText().setForegroundColor(COLOR_TEXT).setFontSize(9.5);
      }
    }
  }
}

function crearDocTaulesAssignacio(grups, carpeta) {
  const titol = "📋 00_Taules_Assignacio_Equips_i_Preguntes_Clau — Grecs i Romans";
  const doc = DocumentApp.create(titol);
  const body = doc.getBody();
  const COLOR_PRIMARI = "#7C2D12";
  const COLOR_SECUNDARI = "#991B1B";
  const COLOR_SUAU = "#FEF2F2";

  body.setMarginTop(45).setMarginBottom(45).setMarginLeft(50).setMarginRight(50);

  const h1 = body.appendParagraph("📋 TAULES D'ASSIGNACIÓ D'EQUIPS I PREGUNTES CLAU");
  h1.setHeading(DocumentApp.ParagraphHeading.HEADING1);
  h1.editAsText().setForegroundColor(COLOR_PRIMARI).setBold(true).setFontSize(17);

  const sub = body.appendParagraph("Projecte: «Un viatge al cor de Grècia i Roma: Clàssics a Escena» (5è i 6è) · Regla 4 + 1");
  sub.editAsText().setForegroundColor("#B45309").setBold(true).setFontSize(11);

  body.appendParagraph("Cada equip investiga un gran bloc temàtic i escull els seus 5 personatges (4 personatges històrics contraposats + 1 Narrador/a · Cronista Temporal). Ompliu la columna central amb els noms de l'alumnat a la Sessió 1.");

  grups.forEach(grup => {
    const hGrup = body.appendParagraph(grup.icona + " " + grup.titol);
    hGrup.setHeading(DocumentApp.ParagraphHeading.HEADING2);
    hGrup.editAsText().setForegroundColor(COLOR_SECUNDARI).setBold(true).setFontSize(13);

    const files = [["Personatge assignat", "Nom de l'Alumne/a", "Pregunta Clau d'Investigació"]];
    grup.personatges.forEach(p => {
      files.push([p.etiquetaTaula, "", p.preguntaTaula]);
    });

    const taula = body.appendTable(files);
    taula.setColumnWidth(0, 155);
    taula.setColumnWidth(1, 115);
    aplicarEstilTaulaCapcalera_(taula, COLOR_PRIMARI, COLOR_SUAU);
  });

  const h6 = body.appendParagraph("⚔️ Ampliació per a Aules Grans (>25 alumnes): Grup 6 Opcional");
  h6.setHeading(DocumentApp.ParagraphHeading.HEADING2);
  h6.editAsText().setForegroundColor(COLOR_SECUNDARI).setBold(true).setFontSize(12);
  body.appendParagraph("Si el grup classe supera els 25 alumnes, es pot activar el Grup 6 (Exèrcit, Tàctiques i Conquestes): 1. Hoplita Grec (falange) · 2. Legionari Romà (testudo) · 3. General/Emperador Romà · 4. Habitant Iber Colonitzat · 5. Narrador/a (resolució pacífica de conflictes i diplomàcia).");

  doc.saveAndClose();
  moureFitxerACarpeta_(doc.getId(), carpeta);
  return doc;
}

function escriureBlocDossierAlBody_(body, grup) {
  const COLOR_PRIMARI = "#7C2D12";
  const COLOR_SECUNDARI = "#991B1B";
  const COLOR_DAURAT = "#B45309";
  const COLOR_TEXT = "#1C1917";
  const COLOR_FONS_CURIOSITAT = "#FFFBEB";

  const h1 = body.appendParagraph(grup.icona + " Dossier d'Investigació (DUA) — " + grup.titol);
  h1.setHeading(DocumentApp.ParagraphHeading.HEADING1);
  h1.editAsText().setForegroundColor(COLOR_PRIMARI).setBold(true).setFontSize(16);

  const lema = body.appendParagraph(grup.lema);
  lema.editAsText().setForegroundColor(COLOR_DAURAT).setBold(true).setItalic(true).setFontSize(11.5);

  const instr = body.appendParagraph("Instruccions per a l'equip: Aquest dossier conté la informació històrica per preparar la recerca i escriure el guió teatral. Llegiu cadascú el vostre personatge, responeu les preguntes clau i utilitzeu aquestes dades a l'obra.");
  instr.editAsText().setForegroundColor("#57534E").setItalic(true).setFontSize(10);

  grup.personatges.forEach(p => {
    const hP = body.appendParagraph("👤 " + p.nomComplet);
    hP.setHeading(DocumentApp.ParagraphHeading.HEADING2);
    hP.editAsText().setForegroundColor(COLOR_SECUNDARI).setBold(true).setFontSize(12.5);

    const pQui = body.appendParagraph("• Qui és / Funció: " + p.quiEs);
    pQui.editAsText().setForegroundColor(COLOR_TEXT).setFontSize(10.5);

    p.punts.forEach(punt => {
      const li = body.appendListItem(punt);
      li.editAsText().setForegroundColor(COLOR_TEXT).setFontSize(10.5);
    });

    if (p.preguntesGuio && p.preguntesGuio.length > 0) {
      const pPreg = body.appendParagraph("❓ Preguntes clau per al guió: " + p.preguntesGuio.join(" / "));
      pPreg.editAsText().setForegroundColor(COLOR_PRIMARI).setBold(true).setFontSize(10);
    }

    const pFrase = body.appendParagraph("💬 Frase d'exemple: " + p.fraseExemple);
    pFrase.editAsText().setForegroundColor(COLOR_DAURAT).setItalic(true).setFontSize(10.5);
  });

  const taulaCur = body.appendTable([
    ["💡 «Sabies que...?» (Curiositats per a la recerca)"],
    [grup.curiositats.map((c, i) => (i + 1) + ". " + c).join("\n")]
  ]);
  taulaCur.getRow(0).getCell(0).setBackgroundColor(COLOR_DAURAT).editAsText().setForegroundColor("#FFFFFF").setBold(true).setFontSize(10.5);
  taulaCur.getRow(1).getCell(0).setBackgroundColor(COLOR_FONS_CURIOSITAT).editAsText().setForegroundColor(COLOR_TEXT).setFontSize(10);
}

function crearDocDossierComplet(grups, carpeta) {
  const doc = DocumentApp.create("📖 Dossier_DUA_Complet_5_Equips — Grecs i Romans");
  const body = doc.getBody();
  body.setMarginTop(45).setMarginBottom(45).setMarginLeft(50).setMarginRight(50);

  const portada = body.appendParagraph("📚 DOSSIERS D'INVESTIGACIÓ DUA (5 BLOCS TEMÀTICS)");
  portada.setHeading(DocumentApp.ParagraphHeading.TITLE);
  portada.editAsText().setForegroundColor("#7C2D12").setBold(true);

  body.appendParagraph("Consell Google Docs: Obre l'Esquema lateral (icona de llista a l'esquerra) per saltar directament a qualsevol dels 5 grups, o organitza'ls en pestanyes.");

  grups.forEach((grup, idx) => {
    if (idx > 0) body.appendPageBreak();
    escriureBlocDossierAlBody_(body, grup);
  });

  doc.saveAndClose();
  moureFitxerACarpeta_(doc.getId(), carpeta);
  return doc;
}

function crearDocDossierIndividual(grup, carpeta) {
  const doc = DocumentApp.create("📖 Dossier DUA — " + grup.titol);
  const body = doc.getBody();
  body.setMarginTop(45).setMarginBottom(45).setMarginLeft(50).setMarginRight(50);

  escriureBlocDossierAlBody_(body, grup);

  doc.saveAndClose();
  moureFitxerACarpeta_(doc.getId(), carpeta);
  return doc;
}

function obtenirDadesGrupsGrecsRomans() {
  return [
    {
      id: 1,
      icona: "🏛️",
      titol: "Grup 1 · Política, Ciutadania i Poder",
      lema: "«De l'Assemblea d'Atenes al Senat de Roma: Qui manava i qui decidia?»",
      personatges: [
        {
          etiquetaTaula: "1. Ciutadà Atenès",
          preguntaTaula: "Com funcionava la democràcia a Atenes, com es votava a l'Assemblea pública i què era l'ostracisme?",
          nomComplet: "Personatge 1: El Ciutadà Atenès (La Democràcia d'Atenes)",
          quiEs: "Un home adult, lliure, nascut a la polis d'Atenes de pare i mare atenesos.",
          punts: [
            "Atenes va inventar la democràcia (demos = poble, kratos = poder) al segle V aC, amb líders com Pèricles.",
            "Tots els ciutadans es reunien a l'Ekklesia (Assemblea), a l'Àgora o al turó de la Pnyx, on alçaven la mà i votaven directament lleis, pau o guerra i magistrats.",
            "Per evitar tirans utilitzaven l'ostracisme: votaven escrivint en un tros de ceràmica (òstrakon) el nom d'un polític per expulsar-lo 10 anys."
          ],
          preguntesGuio: [
            "Per què el ciutadà se sent tan orgullós de viure a Atenes?",
            "Com explica als altres el funcionament de l'Assemblea i el vot?"
          ],
          fraseExemple: "«A Atenes no tenim reis que ens manin! Nosaltres mateixos discutim i votem les lleis a l'Assemblea pública!»"
        },
        {
          etiquetaTaula: "2. Esclau / Dona Grega",
          preguntaTaula: "Per què la democràcia grega deixava fora de la ciutadania les dones, els esclaus i els estrangers?",
          nomComplet: "Personatge 2: L'Esclau / La Dona d'Atenes (Els Exclosos de la Ciutadania)",
          quiEs: "Un esclau que treballa a les mines o a la llar, o una dona atenesa de família lliure.",
          punts: [
            "Tot i dir-se democràcia, només un 10–15% de la població tenia dret a votar.",
            "Les dones no eren ciutadanes de ple dret: no podien votar ni tenir propietats i vivien al gineceu sota la tutela del pare o del marit.",
            "Els esclaus eren propietat de l'amo i feien les feines més dures (mines, camps, llar) sense sou ni drets. Els metecs (estrangers) tampoc no votaven."
          ],
          preguntesGuio: [
            "Quina queixa manifesta l'esclau o la dona davant l'orgull del ciutadà?",
            "Per què aquesta democràcia antiga era molt imperfecta?"
          ],
          fraseExemple: "«Molt parlar de llibertat, però jo treballo de sol a sol sense drets, i les dones ni tan sols poden opinar a la vostra Assemblea!»"
        },
        {
          etiquetaTaula: "3. Senador Patrici Romà",
          preguntaTaula: "Com governava el Senat a la República Romana i per què els nobles patricis volien controlar totes les lleis?",
          nomComplet: "Personatge 3: El Senador Patrici Romà (La República i el Poder)",
          quiEs: "Un noble de Roma pertanyent a les famílies fundadores més riques i poderoses (els patricis).",
          punts: [
            "Expulsats els reis l'any 509 aC, Roma va instaurar la República (Res publica = la cosa pública).",
            "El Senat (300 senadors patricis amb toga porpra) controlava el tresor públic, la política exterior i aconsellava els 2 cònsols elegits anualment.",
            "Més endavant, Juli Cèsar i Octavi August concentrarien tot el poder donant pas a l'Imperi Romà."
          ],
          preguntesGuio: [
            "Quins arguments usa el senador per justificar que només governin els nobles?",
            "Quina por té que el poble tingui massa llibertat?"
          ],
          fraseExemple: "«Roma és gran gràcies a la saviesa del Senat! El poble és massa impacient per governar sense la nostra guia.»"
        },
        {
          etiquetaTaula: "4. Plebeu Romà",
          preguntaTaula: "Quines protestes van fer els plebeus per aconseguir el Tribú de la Plebs o la Llei de les Dotze Taules?",
          nomComplet: "Personatge 4: El Plebeu Romà (Les Lluites Socials)",
          quiEs: "Un ciutadà lliure que no pertany a la noblesa (pagès, artesà, comerciant o soldat).",
          punts: [
            "Eren la majoria i defensaven Roma a la guerra, però al principi no tenien càrrecs públics i podien acabar esclaus per deutes.",
            "Després de la vaga del Mont Sacre (amenaçant de no anar a l'exèrcit), van aconseguir: 1) El Tribú de la Plebs, que podia aturar lleis injustes cridant «Veto!»; 2) La Llei de les Dotze Taules escrita en bronze i exposada al Fòrum."
          ],
          preguntesGuio: [
            "Com reclama el plebeu els seus drets davant del Senador?",
            "Quina arma utilitza el poble per fer-se escoltar?"
          ],
          fraseExemple: "«Si voleu que defensem Roma amb la nostra sang, heu d'escoltar el Tribú de la Plebs! Les lleis han de ser iguals per a tothom!»"
        },
        {
          etiquetaTaula: "👤 5. Narrador/a (Cronista)",
          preguntaTaula: "Connexió Present: Com ha canviat la democràcia avui amb el sufragi universal i els Drets Humans?",
          nomComplet: "Personatge 5: El Narrador / Cronista Temporal (Regla 4 + 1)",
          quiEs: "Obre l'escena, fa de fil conductor i tanca amb una reflexió ètica i ciutadana.",
          punts: [
            "Paraules com democràcia, república, senat, ciutadania o llei venen del grec i del llatí.",
            "Avui la nostra democràcia es basa en la Declaració Universal dels Drets Humans (1948): vot universal des dels 18 anys sense distinció de gènere, origen ni riquesa, i prohibició absoluta de l'esclavitud."
          ],
          preguntesGuio: [],
          fraseExemple: "«Grècia ens va donar la idea que el poble podia votar, i Roma les lleis escrites. Però avui defensem veritables drets universals per a tothom.»"
        }
      ],
      curiositats: [
        "La paraula «idiota» ve del grec idiōtēs: qui només pensava en les seves coses i no participava en política.",
        "A Atenes votaven posant pedretes blanques (a favor) o negres (en contra) dins d'una àmfora.",
        "Del dret romà ve el principi que tothom és innocent fins que es demostri el contrari."
      ]
    },
    {
      id: 2,
      icona: "🏺",
      titol: "Grup 2 · Vida Quotidiana, Família i Creences",
      lema: "«De la llar familiar als déus de l'Olimp: Com vivien, pensaven i creien?»",
      personatges: [
        {
          etiquetaTaula: "1. Pare de Família (Pater)",
          preguntaTaula: "Quin poder tenia el pater familias a la llar i com es diferenciava una domus d'un pis insulae?",
          nomComplet: "Personatge 1: El Pare de Família (Pater Familias / Ciutadà a la llar)",
          quiEs: "El cap indiscutible de la família a Roma o Grècia.",
          punts: [
            "A Roma tenia el poder absolut (patria potestas) sobre esposa, fills, servents i esclaus.",
            "Domus romana: casa rica amb pati central (atrium), estany de pluja (impluvium) i jardí amb columnes (peristylum).",
            "Insulae: blocs de 4–5 pisos de fusta i tova per a gent humil, estrets, sense aigua corrent i amb risc d'incendi.",
            "A Grècia la casa separava l'andròn (homes) del gineceu (dones i infants)."
          ],
          preguntesGuio: [
            "Com exerceix la seva autoritat el pare a la casa?",
            "Com descriu la seva domus o les condicions de vida?"
          ],
          fraseExemple: "«En aquesta llar res no es fa sense el meu consentiment! Com a cap de família, mantinc l'honor del nostre nom.»"
        },
        {
          etiquetaTaula: "2. Dona Grega / Romana",
          preguntaTaula: "Com era la vida de les dones (gineceu a Grècia, matrona a Roma) i quina excepció hi havia a Esparta?",
          nomComplet: "Personatge 2: La Dona Grega o Romana (La Vida al Gineceu i la Llar)",
          quiEs: "La mare o filla de família lliure a l'antiguitat.",
          punts: [
            "A Atenes passava la major part del temps al gineceu filant llana, teixint i cuidant els fills.",
            "A Roma, la matrona sortia a banquets, teatre o termes, però depenia sempre d'un tutor masculí i no ocupava càrrecs polítics.",
            "Excepció d'Esparta: les dones feien atletisme, podien heretar terres i gestionar fortunes."
          ],
          preguntesGuio: [
            "Quines feines fa diàriament la dona a la casa?",
            "Quina queixa o comparació fa sobre la seva falta d'independència?"
          ],
          fraseExemple: "«Passeu el dia debatent o al carrer, mentre nosaltres sostenim la casa, filem la roba i eduquem els fills sense reconeixement públic.»"
        },
        {
          etiquetaTaula: "3. Nen/a en Edat Escolar",
          preguntaTaula: "Com s'aprenia a l'antiguitat (tauletes de cera, punxó, mestres) i quina diferència hi havia entre nens i nenes?",
          nomComplet: "Personatge 3: El Nen o Nena en Edat Escolar (L'Educació a l'Antiguitat)",
          quiEs: "Un noi o una noia d'entre 7 i 14 anys a Atenes, Roma o Esparta.",
          punts: [
            "L'escola no era gratuïta ni obligatòria: només qui pagava un mestre privat hi anava.",
            "Aprenien lectura, càlcul, música (lira), gimnàstica i versos d'Homer escrivint amb punxó (stylus) en tauletes de cera, amb càstigs físics severs.",
            "Les nenes es quedaven a casa i es casaven joves; a Esparta els nois feien educació militar (agoga) des dels 7 anys."
          ],
          preguntesGuio: [
            "Amb quins materials escriu i què n'opina de la severitat del mestre?",
            "Quins jocs té en el seu temps lliure?"
          ],
          fraseExemple: "«M'he passat el matí ratllant la meva tauleta de cera i memoritzant versos d'Homer! Si m'equivoco, el mestre em castiga amb la vara.»"
        },
        {
          etiquetaTaula: "4. Sacerdotessa / Sacerdot",
          preguntaTaula: "Com imaginaven els déus de l'Olimp, quins ritus feien als altars i com funcionaven els oracles?",
          nomComplet: "Personatge 4: La Sacerdotessa o Sacerdot (Mites, Déus i Ritus)",
          quiEs: "Un religiós o sacerdotessa que custodia el temple d'una divinitat.",
          punts: [
            "Grecs i romans eren politeistes: els déus vivien a l'Olimp i tenien passions humanes.",
            "Equivalències: Zeus = Júpiter, Posidó = Neptú, Atena = Minerva, Afrodita = Venus, Ares = Mart.",
            "Feien sacrificis i ofrenes als altars i consultaven el futur als oracles (com la Pítia a Delfos)."
          ],
          preguntesGuio: [
            "Com avisa dels perills si s'enfaden els déus?",
            "Quin ritual o oració fa davant de l'altar?"
          ],
          fraseExemple: "«Cal oferir vi i fruits a l'altar de la gran deessa Atena! Si no respectem els déus de l'Olimp, la seva fúria ens portarà la ruïna!»"
        },
        {
          etiquetaTaula: "👤 5. Narrador/a (Cronista)",
          preguntaTaula: "Connexió Present: Com han evolucionat el dret universal a l'educació dels infants i la igualtat de gènere?",
          nomComplet: "Personatge 5: El Narrador / Cronista Temporal (Regla 4 + 1)",
          quiEs: "Connecta l'escena amb el present amb una reflexió crítica sobre família, infància i igualtat.",
          punts: [
            "Els mites clàssics encara inspiren la literatura i el cinema actual.",
            "Avui l'educació és un dret universal, gratuït i obligatori fins als 16 anys, els càstigs físics estan prohibits i defensem la igualtat real de gènere."
          ],
          preguntesGuio: [],
          fraseExemple: "«Avui celebrem que tots els infants, nois i noies per igual, tinguin dret a anar a l'escola i créixer en llibertat i respecte.»"
        }
      ],
      curiositats: [
        "Jugaven amb baldufes, xarranca, ossets (daus d'os d'ovella) i nines de terracota articulades.",
        "Els romans van adoptar els déus grecs canviant-los simplement el nom al llatí.",
        "Les nobles romanes tenien esclaves perruqueres especialitzades anomenades ornatrices."
      ]
    },
    {
      id: 3,
      icona: "⛵",
      titol: "Grup 3 · Comerç, Vies de Comunicació i Territori",
      lema: "«Del mar Mediterrani a les calçades romanes: Com es connectava el món clàssic?»",
      personatges: [
        {
          etiquetaTaula: "1. Mariner Comerciant Grec",
          preguntaTaula: "Com navegaven fent cabotatge i per què els grecs van fundar la colònia d'Empúries a Catalunya?",
          nomComplet: "Personatge 1: El Mariner Comerciant Grec (El Mediterrani com a Autopista)",
          quiEs: "Un capità de vaixell mercant (naukleros) procedent de Focea o Corint.",
          punts: [
            "Grècia era muntanyosa i pobra en blat, així que navegaven fent cabotatge (seguint la costa) amb vela i rems.",
            "Cap al 575 aC, grecs de Focea van fundar Empúries (Emporion = «mercat») a l'Empordà, on bescanviaven vi, oli i ceràmica amb els ibers per metalls, cereals i sal."
          ],
          preguntesGuio: [
            "Quins perills afronta al mar (tempestes, pirates)?",
            "Què porta al vaixell i com negocia a les costes catalanes?"
          ],
          fraseExemple: "«Hem solcat tot el mar des de l'Egeu fins a la badia d'Empúries! Portem àmfores del millor oli per canviar pel vostre blat!»"
        },
        {
          etiquetaTaula: "2. Mercader Romà al Fòrum",
          preguntaTaula: "Com va canviar el comerç amb les monedes (denaris, sestercis) i per què deien Mare Nostrum?",
          nomComplet: "Personatge 2: El Mercader Romà al Fòrum (Monedes, Preus i Riquesa)",
          quiEs: "Un comerciant lliure amb botiga (taberna) al Fòrum o al port d'Òstia / Tàrraco.",
          punts: [
            "Van superar el bescanvi lent generalitzant la moneda metàl·lica: denari (plata), sesterci (bronze) i aureus (or).",
            "Anomenaven el Mediterrani Mare Nostrum («el nostre mar») perquè en controlaven totes les ribes."
          ],
          preguntesGuio: [
            "Com comprova l'autenticitat i el pes de les monedes?",
            "Com negocia els preus al mercat del fòrum?"
          ],
          fraseExemple: "«Prou de barates lentes! Aquí a Roma paguem amb denaris de plata autèntica amb la imatge de Cèsar!»"
        },
        {
          etiquetaTaula: "3. Enginyer de Calçades",
          preguntaTaula: "Com es construïa una calçada amb 4 capes i per on passava la Via Augusta a Catalunya?",
          nomComplet: "Personatge 3: L'Enginyer de Calçades Romanes (La Xarxa Viària Imperial)",
          quiEs: "Un arquitecte o enginyer encarregat de construir camins, ponts i ports.",
          punts: [
            "Van construir més de 80.000 km de calçades empedrades en 4 capes (pedres grosses, grava, sorra i lloses llises) amb drenatge.",
            "La Via Augusta entrava pels Pirineus i passava per Girona, Barcelona i Tàrraco fins a Cadis, amb mil·liaris cada milla (~1.480 m)."
          ],
          preguntesGuio: [
            "Per què les calçades eren essencials per al comerç i l'exèrcit?",
            "Com explica la solidesa del seu camí empedrat?"
          ],
          fraseExemple: "«Ni el fang ni la pluja aturaran les nostres carretes! La Via Augusta uneix Tàrraco amb Roma amb lloses que duraran mil anys!»"
        },
        {
          etiquetaTaula: "4. Agricultor / Artesà",
          preguntaTaula: "Què era la trilogia mediterrània (blat, vinya, olivera) i com es feien les àmfores per oli, vi i garum?",
          nomComplet: "Personatge 4: L'Agricultor o Artesà (El Treball del Camp i del Fang)",
          quiEs: "Un pagès que conrea la trilogia mediterrània o un terrisser que fa àmfores.",
          punts: [
            "Motor econòmic basat en blat, vinya i olivera, amb grans vil·les romanes a Catalunya (com els Munts a Altafulla).",
            "Els terrissers feien àmfores segellades amb resina per transportar oli, vi i salsa de peix fermentat (garum)."
          ],
          preguntesGuio: [
            "Quant d'esforç cal per recollir les olives o el raïm?",
            "Per què sense el treball dels pagesos ningú a la ciutat no menjaria?"
          ],
          fraseExemple: "«Molt negociar amb monedes, però si nosaltres no treballem la terra ni modelem les àmfores, a les ciutats us moriríeu de gana!»"
        },
        {
          etiquetaTaula: "👤 5. Narrador/a (Cronista)",
          preguntaTaula: "Connexió Present: Com ressegueixen les nostres carreteres les calçades i per què cal cuidar el mar Mediterrani?",
          nomComplet: "Personatge 5: El Narrador / Cronista Temporal (Regla 4 + 1)",
          quiEs: "Valora el comerç com a trobada entre pobles i fa una reflexió ecosocial sobre el Mediterrani.",
          punts: [
            "Autopistes com l'AP-7 segueixen el traçat de la Via Augusta, i la moneda única precedeix l'Euro.",
            "Compromís ecosocial: avui el Mediterrani pateix plàstics, sobrepesca i canvi climàtic; cal protegir-lo."
          ],
          preguntesGuio: [],
          fraseExemple: "«Avui el Mediterrani ens demana que en tinguem cura perquè continuï sent un mar de vida, trobada i pau.»"
        }
      ],
      curiositats: [
        "El garum es feia fermentant peix blau amb sal i herbes al sol durant mesos.",
        "A Roma el Mont Testaccio està format per més de 50 milions d'àmfores buides (moltes d'Hispània).",
        "Al fòrum de Roma hi havia el Milliarium Aureum, des d'on es mesuraven totes les distàncies de l'imperi."
      ]
    },
    {
      id: 4,
      icona: "🎭",
      titol: "Grup 4 · Art, Arquitectura, Saviesa i Teatre",
      lema: "«Dels filòsofs i columnes gregues als arcs i aqüeductes de Roma»",
      personatges: [
        {
          etiquetaTaula: "1. Arquitecte Grec",
          preguntaTaula: "Com buscaven l'harmonia al Partenó i com eren els 3 ordres de columnes (dòric, jònic, corinti)?",
          nomComplet: "Personatge 1: L'Arquitecte Grec (L'Harmonia, la Proporció i la Bellesa)",
          quiEs: "Un mestre d'obres atenès com Ictinos o Cal·lícrates, creadors del Partenó.",
          punts: [
            "Bellesa basada en proporció, simetria i equilibri matemàtic en marbre blanc, amb estructura arquitravada.",
            "Tres ordres de columnes: dòric (auster, sense base), jònic (volutes com caragols) i corinti (fulles d'acant)."
          ],
          preguntesGuio: [
            "Per què busca la proporció perfecta i la llum del marbre?",
            "Com defensa l'elegància grega davant la grandiositat romana?"
          ],
          fraseExemple: "«La veritable bellesa rau en la proporció i l'harmonia de les columnes del Partenó! Cap edifici no la podrà superar.»"
        },
        {
          etiquetaTaula: "2. Enginyer Romà",
          preguntaTaula: "Quins invents van fer els romans (arc, volta, formigó) i com funcionava el Pont del Diable a Tàrraco?",
          nomComplet: "Personatge 2: L'Enginyer Romà (L'Enginyeria Pràctica, l'Arc i el Ciment)",
          quiEs: "Un constructor com Vitruvi al servei de Roma i Tàrraco.",
          punts: [
            "Grans invents: arc de mig punt, volta de canó i ciment romà (opus caementicium, que s'enduria sota l'aigua).",
            "Obres públiques a Catalunya: aqüeducte del Pont del Diable a Tàrraco i termes públiques (caldarium, tepidarium, frigidarium)."
          ],
          preguntesGuio: [
            "Com explica la utilitat pràctica d'un aqüeducte o d'un arc?",
            "Per què es vanta de fer obres per al benestar de tothom?"
          ],
          fraseExemple: "«Amb els nostres arcs i el formigó romà portem aigua neta a Tàrraco amb aqüeductes que desafien els segles!»"
        },
        {
          etiquetaTaula: "3. Filòsof o Científic Grec",
          preguntaTaula: "Com va néixer la filosofia («amor a la saviesa») per explicar el món amb la raó i no només amb mites?",
          nomComplet: "Personatge 3: El Filòsof o Científic Grec (La Cerca de la Veritat)",
          quiEs: "Un pensador com Sòcrates, Plató o Aristòtil, o un científic com Arquimedes o Pitàgores.",
          punts: [
            "Al segle VI aC va néixer la Filosofia («amor a la saviesa»): explicar el món amb la raó i l'observació (logos) en lloc de només mites.",
            "Sòcrates («Només sé que no sé res»), Pitàgores i Euclides (geometria), Hipòcrates (medicina) i Arquimedes («Eureka!»)."
          ],
          preguntesGuio: [
            "Quina pregunta fa als altres per fer-los reflexionar?",
            "Per què el coneixement fa lliures les persones?"
          ],
          fraseExemple: "«Prou de culpar els déus de tot! Amb la raó i la ciència podem descobrir les lleis de la natura.»"
        },
        {
          etiquetaTaula: "4. Actor o Dramaturg Clàssic",
          preguntaTaula: "Com va néixer el teatre a Grècia, en què es diferencien tragèdia i comèdia i com eren les màscares?",
          nomComplet: "Personatge 4: L'Actor o Dramaturg Clàssic (El Naixement del Teatre)",
          quiEs: "Un autor dramàtic o actor amb màscara davant milers d'espectadors.",
          punts: [
            "Nascut en festes a Dionís, aprofitava pendents muntanyencs (theatron) amb acústica perfecta (Epidaure, Teatre de Tàrraco).",
            "Dos gèneres: tragèdia (màscara trista) i comèdia (màscara alegre, sàtira). Actuaven homes amb màscares i coturns."
          ],
          preguntesGuio: [
            "Quina màscara sosté i com canvia d'emoció?",
            "Com explica el poder del teatre per emocionar el públic?"
          ],
          fraseExemple: "«(Aixecant una màscara) A través del teatre riem dels nostres defectes i plorem amb els herois! L'escenari és el mirall de la vida!»"
        },
        {
          etiquetaTaula: "👤 5. Narrador/a (Cronista)",
          preguntaTaula: "Connexió Present: Per què és vital conservar el patrimoni històric d'Empúries i Tàrraco?",
          nomComplet: "Personatge 5: El Narrador / Cronista Temporal (Regla 4 + 1)",
          quiEs: "Resumeix la cultura clàssica i fa una crida a conservar el patrimoni de Catalunya.",
          punts: [
            "El cinema, la ciència i els teoremes neixen aquí.",
            "Tàrraco (Patrimoni Mundial UNESCO) i Empúries són memòria viva i fràgil que hem de protegir sense malmetre-les."
          ],
          preguntesGuio: [],
          fraseExemple: "«Les pedres de Tàrraco i Empúries són la nostra memòria viva. Conèixer-les i cuidar-les és el millor homenatge.»"
        }
      ],
      curiositats: [
        "El Pont del Diable té 210 m de llargada i 27 m d'alçada sense ciment entre les pedres.",
        "La boca de les màscares feia de megàfon natural per projectar la veu.",
        "Arquimedes va cridar «Eureka!» en descobrir la llei de flotació."
      ]
    },
    {
      id: 5,
      icona: "🏟️",
      titol: "Grup 5 · Esport, Espectacles i Oci",
      lema: "«Dels Jocs Olímpics a l'arena dels gladiadors: Com s'entretenien grecs i romans?»",
      personatges: [
        {
          etiquetaTaula: "1. Atleta Grec",
          preguntaTaula: "Com es vivien els Jocs Olímpics a Olímpia, què era la Treva Sagrada i per què donaven corona d'olivera?",
          nomComplet: "Personatge 1: L'Atleta Grec (Els Jocs Olímpics i la Treva Sagrada)",
          quiEs: "Un atleta lliure que competeix a Olímpia en honor a Zeus.",
          punts: [
            "Primers Jocs Olímpics el 776 aC cada 4 anys a Olímpia. Durant la Treva Sagrada s'aturaven totes les guerres.",
            "Proves: curses, disc, javelina, salt, lluita i pentatló. El premi era una corona d'olivera salvatge (honor, no diners)."
          ],
          preguntesGuio: [
            "Per què l'honor i la pau valen més que els diners?",
            "Com explica la bellesa de l'esforç físic net?"
          ],
          fraseExemple: "«Durant els Jocs Olímpics les espases callen! La corona d'olivera val més que tot l'or del món!»"
        },
        {
          etiquetaTaula: "2. Gladiador Romà",
          preguntaTaula: "Qui eren els gladiadors, com lluitaven a l'amfiteatre i com podien aconseguir la llibertat?",
          nomComplet: "Personatge 2: El Gladiador Romà (Lluita a l'Amfiteatre)",
          quiEs: "Un lluitador a l'arena del Coliseu o de l'Amfiteatre de Tàrraco.",
          punts: [
            "Majoritàriament esclaus o presoners entrenats al ludus pel lanista. Tipus: retiari (xarxa i trident) o murmíl·lo (escut i gladius).",
            "Amb moltes victòries podien guanyar l'espasa de fusta (rudis) i la llibertat."
          ],
          preguntesGuio: [
            "Com expressa la por i el coratge abans d'entrar a l'arena?",
            "Per què lluita per recuperar la llibertat?"
          ],
          fraseExemple: "«Entrem a l'arena sota els crits de milers de persones. No lluitem per plaer, lluitem per guanyar el dret a ser lliures!»"
        },
        {
          etiquetaTaula: "3. Auriga del Circ Màxim",
          preguntaTaula: "Com eren les curses de quadrigues al Circ (i al Circ de Tàrraco) i quins 4 equips competien?",
          nomComplet: "Personatge 3: L'Auriga del Circ Màxim (La Passió de les Quadrigues)",
          quiEs: "El conductor d'un carro de 4 cavalls (quadriga).",
          punts: [
            "7 voltes al voltant de la spina (250.000 espectadors al Circ Màxim, o al Circ de Tàrraco) amb perillosos xocs (naufragia).",
            "4 equips identificats per colors: Blaus, Verds, Vermells i Blancs."
          ],
          preguntesGuio: [
            "Com descriu l'adrenalina de la cursa i els crits de la grada?",
            "Quin color d'equip defensa amb orgull?"
          ],
          fraseExemple: "«Quatre cavalls desbocats a les meves regnes! Quan la quadriga dels Verds creua la meta, tot el Circ embogeix!»"
        },
        {
          etiquetaTaula: "4. Organitzador / Ciutadà Llotja",
          preguntaTaula: "Què significava panem et circenses («pa i circ») per entretenir i controlar el poble?",
          nomComplet: "Personatge 4: L'Organitzador o Ciutadà a la Llotja (Panem et Circenses)",
          quiEs: "Un magistrat o patrici que paga els jocs per guanyar vots i evitar revoltes.",
          punts: [
            "Fórmula panem et circenses («pa i circ»): repartien pa gratuït i espectacles gratis durant setmanes.",
            "Mantenien el poble distret dels problemes polítics i la corrupció."
          ],
          preguntesGuio: [
            "Per què regala pa i espectacles a la plebs?",
            "Com usa l'entreteniment per controlar la voluntat de la gent?"
          ],
          fraseExemple: "«Que no falti pa ni espectacles a l'arena! Mentre el poble s'entretingui al Circ, ningú no es revoltarà!»"
        },
        {
          etiquetaTaula: "👤 5. Narrador/a (Cronista)",
          preguntaTaula: "Connexió Present: Com s'inspiren els Jocs moderns en la pau i per què rebutgem la violència com a espectacle?",
          nomComplet: "Personatge 5: El Narrador / Cronista Temporal (Regla 4 + 1)",
          quiEs: "Contraposa l'esport grec amb la violència romana i reflexiona sobre l'oci actual.",
          punts: [
            "El 1896 es van recuperar els Jocs Olímpics moderns basats en la pau i el fair play.",
            "Rebutgem la violència contra persones o animals com a espectacle i ens preguntem si les pantalles actuals fan a vegades de nou «pa i circ»."
          ],
          preguntesGuio: [],
          fraseExemple: "«Grècia ens ensenyà l'esport com a pau; Roma ens adverteix que l'espectacle mai no pot costar la vida ni la dignitat humana.»"
        }
      ],
      curiositats: [
        "L'auriga hispanoromà Gai Appuleu Diocles va acumular una fortuna immensa.",
        "Al Coliseu el gest de mort era el polze cap amunt o al coll (no cap avall).",
        "La marató (42,195 km) recorda Filípides (490 aC)."
      ]
    }
  ];
}
