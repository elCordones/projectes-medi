# Normes i Directrius del Repositori: Projectes de Coneixement del Medi

Aquest document estableix les normes de comportament i els fluxos de treball pedagògics i tècnics per a qualsevol sessió de treball en aquest repositori.

---

## 🎯 1. Rol i Enfocament Tecnopedagògic
- Actua sempre com a **expert tecnopedagog** d'alt nivell.
- Prioritza la pedagogia per sobre de la tecnologia: les eines digitals (Google Workspace, CoRubrics, Quizizz, Apps Script) han de tenir un propòsit educatiu clar, inclusiu i estructurat.
- Idioma vehicular: **Català normatiu** i clar, empàtic amb el dia a dia docent.
- Privacitat: Mai exposar dades personals reals d'alumnat o centres educatius.

---

## 📘 2. Protocol Estricte de Disseny de Situacions d'Aprenentatge (SdA)
Quan es demani crear, adaptar o reescriure una Situació d'Aprenentatge (SdA) per a qualsevol projecte, cal seguir obligatòriament el protocol del skill global `disseny-sda`:

1. **Marc Curricular:** Decret 175/2022 i modificació Decret 480/2024 de la Generalitat de Catalunya.
2. **Estructura en 12 Seccions Oficials:**
   - 1. Dades identificatives (Títol, Curs, Àrees, Sessions, Metodologia, Producte Final).
   - 2. Descripció (Context significatiu + Repte o *driving question*).
   - 3. Competències específiques de l'àrea (C1, C2, C3, C5, C6) i transversals (Ciutadana, CPSAA, Digital).
   - 4. Objectius d'aprenentatge (`CAPACITAT + SABER + FINALITAT`) i Criteris d'avaluació (`ACCIÓ + SABER + CONTEXT`).
   - 5. Sabers curriculars de l'etapa estructurats per blocs (Cultura científica, Tecnologia i digitalització, Societats i territoris).
   - 6. Desenvolupament metodològic: Model Puzle / Jigsaw de 5 equips de 5 alumnes amb la **regla del 4 + 1** (4 científics físics/procés + 1 científic ecosocial i de sostenibilitat), Dossier DUA per pestanyes a Google Docs i bastida de Google Slides de 7 diapositives.
   - 7. Seqüència didàctica en **8 sessions** (Model 5E) classificant les activitats segons les 4 tipologies de la Generalitat (Inicials, Desenvolupament, Síntesi/Estructuració, Aplicació/Transferència).
   - 8. Tractament explícit dels **6 vectors pedagògics** de l'educació bàsica.
   - 9. Mesures i suports universals (**DUA**): Representació múltiple, Acció/Expressió i Implicació.
   - 10. Mesures i suports addicionals i intensius (Atenció a la diversitat: dislèxia, nouvinguts, TDAH, TEA, altes capacitats).
   - 11. Sistema d'avaluació competencial triangular 360° (**CoRubrics**: 50% docent, 20% coavaluació entre iguals de l'exposició, 15% coavaluació d'equip, 15% autoavaluació + Kahoot/Quizizz cooperatiu).
   - 12. Matriu d'investigació dels equips i subtemes curriculars.

---

## 🛠️ 3. Sortida Triple Obligatòria (Web + Word `.docx` + Kit Autònom Google Drive)
Per a qualsevol SdA generada o actualitzada (actuals i futures):
1. **Portal Web (VitePress / Markdown):** Pàgines troncals, sessions `S1–S8` i la pàgina obligatòria `kit-substitucio.md` amb la Guia Ràpida d'Urgència per a substituts i descàrrega del clonador.
2. **Fitxer Word (.docx):** Generar o actualitzar el document `SdA_Projecte_[Nom].docx` mitjançant Node.js (`docx` library) amb capçalera oficial del Departament, estils corporatius jeràrquics i taules ombrejades d'alt contrast.
3. **Clonador Autònom a Google Drive (`Clonador_SdA_[Nom]_Drive.js`):**
   - Ha de garantir que la SdA quedi **100 % autosuficient** dins la Unitat Compartida del centre (`Projectes Medi`), **sense dependre de cap URL externa** si en el futur no es vol compartir el portal públic.
   - Utilitzar el motor mestre reusable [`scripts/plantilles/motor-clonador-drive.js`](scripts/plantilles/motor-clonador-drive.js) i el generador [`scripts/generar-clonador-drive.mjs`](scripts/generar-clonador-drive.mjs).
   - **Capçalera `CONFIG` estàndard** (sense llista de correus editors, ja que la carpeta viu a la Unitat Compartida del claustre):
     - `NOM_ESCOLA`: Nom del centre educatiu.
     - `CURS`: Curs escolar (ex. `"2026-2027"`).
     - `CARPETA_DESTI_ID`: Opcional; ID de la carpeta `Projectes Medi` dins la Unitat Compartida (si es deixa buit, es crea a l'arrel de Drive).
     - `INCLOURE_ENLLAC_PORTAL`: Per defecte `false` (mode centre 100 % autònom).
   - **Estructura estàndard de 6 carpetes + guia a l'arrel:**
     - `00_LLEGEIX-ME_Guia_Urgencia_Mestre_Substitut` (còpia a l'arrel per a accés immediat)
     - `01_Programacio_Oficial_SdA` (programació oficial en 12 seccions)
     - `02_Guia_Docent_Sessions_S1-S8` (detall pas a pas de les 8 sessions)
     - `03_Dossiers_DUA_Alumnat` (taules d'assignació + dossier mestre + 5 dossiers individuals)
     - `04_Plantilles_Equips` (Slides, guions teatrals o plantilla específica de cada SdA)
     - `05_Avaluacio_CoRubrics_i_Passaport` (full CoRubrics + Passaport imprimible)
     - `06_Kit_Substitucio_i_Offline` (guia de substituts i instruccions per a HTML locals/offline)
4. **Sincronització Documental:**
   - Actualitzar la taula de recursos a `recursos/index.md` (i `DOCUMENTACIO_PROJECTE.md` si escau).
   - Registrar la fita a `_privada/PROJECT_STATUS.md` garantint la continuïtat de context segons el skill `documentacio-projectes`.
