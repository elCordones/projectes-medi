# Projecte de Grecs i Romans (Cicle Superior - 5è i 6è) - Estat i Documentació

## 1. Descripció i Especificacions del Projecte
- **Títol del Projecte:** «Un viatge al cor de Grècia i Roma: organització, cultura i llegat»
- **Àmbit:** Coneixement del Medi Natural, Social i Cultural — Cicle Superior de Primària (Decret 175/2022 i Decret 480/2024 de Catalunya).
- **Tipus de Projecte:** Aprenentatge Basat en Projectes (ABP) cooperatiu de caràcter **bianual o monogràfic**.
- **Model Metodològic:**
  - Model Puzle / Jigsaw Teatral: 5 equips heterogenis de 5 alumnes per classe (amb un bloc 6 opcional per a aules grans).
  - Regla del 4 + 1 Dramàtica: 4 personatges històrics contraposats (qui té drets vs. qui no, poder vs. poble, atleta vs. gladiador) + 1 Narrador/a (Cronista del Temps) que obre el context i tanca l'obra connectant amb els drets humans, la ciutadania democràtica actual i el patrimoni històric a Catalunya (Empúries, Tàrraco, Via Augusta).
  - Producte Final: **Representació Teatral Breu (2 a 4 minuts per grup)** amb guió dramàtic estandarditzat (acotacions, personatges, diàlegs i reflexió), atrezzo sostenible i expressió oral viva.
  - Seqüència didàctica en 8 sessions seguint el model 5E (Enganxa, Explora, Explica, Elabora 1, Elabora 2, Avalua 1, Avalua 2, Avalua 3).
  - Avaluació Triangular 360° amb CoRubrics (coavaluació de la posada en escena per part del públic, coavaluació interna d'equip, autoavaluació i heteroavaluació docent) + Passaport de l'Espectador Actiu + Concurs col·laboratiu Kahoot / Quizizz clàssic (amb preguntes redactades pels mateixos grups).

---

## 2. Mapa d'Arquitectura de Fitxers

```
Projecte Grecs - Romans/
├── 5è i 6è SdA Grecs i Romans.docx          # Document oficial SdA maquetat segons el model del Departament
├── SdA_Projecte_Grecs_Romans.md             # Documentació oficial completa de la SdA en 12 seccions
├── DOCUMENTACIO_PROJECTE.md                 # Guia docent mestre, arquitectura de cicle, sessions i avaluació
├── Proposta_Guio_Grecs_Romans.md            # Guió únic combinat: gestió d'aula, preguntes clau i pautes teatrals
├── Model_i_Plantilla_Guio_Teatral.md        # Model complet dramatitzat d'exemple i plantilla buida per a l'alumnat
├── Generador_Guio_Teatral_Docs.js           # Codi Apps Script per crear la plantilla de guió a Google Docs
├── presentacio_projecte_grecs_romans.html   # Presentació interactiva HTML/SVG per a la Sessió 1 (PDI)
├── Rubrica_Avaluacio_Grecs_Romans.md        # Rúbrica DUA + Oficial per a CoRubrics, Passaport i graella Kahoot
├── PROJECT_STATUS.md                        # Registre d'estat del projecte i continuïtat entre sessions
└── Dossiers_Grups/                      # Subcarpeta amb els dossiers DUA independents per equip:
    ├── Dossier_Grup_1_Politica.md       # Bloc 1: Política, Ciutadania i Poder (Atenes vs. Roma)
    ├── Dossier_Grup_2_Vida_Creences.md  # Bloc 2: Vida Quotidiana, Família, Dones i Déus de l'Olimp
    ├── Dossier_Grup_3_Comerc_Vies.md    # Bloc 3: Comerç, Monedes, Calçades i Empúries / Via Augusta
    ├── Dossier_Grup_4_Art_Ciencia.md    # Bloc 4: Arquitectura, Teatre, Filosofia, Ciència i Tàrraco
    └── Dossier_Grup_5_Esport_Oci.md     # Bloc 5: Jocs Olímpics a Olímpia, Gladiadors, Circ i Oci
```

---

## 3. Estat Actual i Punt de Control (Sessió: 2026-12-11)
- **Estat general:** **Completat, programat oficialment (SdA + Word `.docx`), automatitzat per a Google Drive/Docs en 1 clic i integrat al 100% dins del Portal Web VitePress (`/grecs-romans/`).**
- **Tasques completades recentment:**
  - [x] **Generador automàtic de Taules d'Equips i Dossiers DUA (2026-12-10/11):** Creat [`../public/recursos/grecs-romans/Generador_Dossiers_Equips_Docs.js`](../public/recursos/grecs-romans/Generador_Dossiers_Equips_Docs.js) i actualitzat [`../public/recursos/grecs-romans/Clonador_SdA_Grecs_Romans_Drive.js`](../public/recursos/grecs-romans/Clonador_SdA_Grecs_Romans_Drive.js) per generar en 1 clic a Google Docs les 5 taules d'assignació d'equips, el dossier complet navigable, els 5 dossiers individuals per grup i els 5 guions teatrals ja personalitzats amb els personatges de cada equip.
  - [x] **Programació Oficial SdA en 12 seccions (Markdown + Word `.docx`):** Creades [`SdA_Projecte_Grecs_Romans.md`](SdA_Projecte_Grecs_Romans.md) i [`5è i 6è SdA Grecs i Romans.docx`](5è%20i%206è%20SdA%20Grecs%20i%20Romans.docx) (més la còpia al portal a [`../public/recursos/grecs-romans/SdA_Grecs_Romans_Oficial.docx`](../public/recursos/grecs-romans/SdA_Grecs_Romans_Oficial.docx)).
  - [x] **Web App PDI S1 i Scripts de Google Docs/Drive:** Creats [`presentacio_projecte_grecs_romans.html`](presentacio_projecte_grecs_romans.html), [`Generador_Guio_Teatral_Docs.js`](Generador_Guio_Teatral_Docs.js) i [`../public/recursos/grecs-romans/Clonador_SdA_Grecs_Romans_Drive.js`](../public/recursos/grecs-romans/Clonador_SdA_Grecs_Romans_Drive.js).
  - [x] **Integració Completa al Portal Web (`/grecs-romans/`):** Creades les 7 pàgines troncals i les 8 sessions `S1–S8` amb plànols `.classroom-grid` teatrals, activat `.theme-historia` a la barra ràpida, portada [`../index.md`](../index.md) i centre [`../recursos/index.md`](../recursos/index.md).
  - [x] **Reequilibri curricular de les rúbriques (Opció 1 · 2026-12-04):** Augmentat el pes dels continguts històrics de Medi al **60% a la Rúbrica Simplificada DUA (35% / 25% / 20% / 20%)** i al **55% pur / 70% amb guió i Quizizz a la Rúbrica Oficial del Docent (30% / 25% / 15% / 15% / 15%)**, unificant veu i posada en escena en un criteri DUA-friendly i integrant l'avaluació de la fitxa S2 i el guió S4; regenerats els CSVs de CoRubrics i el Word `.docx`.
  - [x] Incorporació de la **Rúbrica Simplificada DUA (4 ítems)** per a dramatitzacions teatrals a [`Rubrica_Avaluacio_Grecs_Romans.md`](Rubrica_Avaluacio_Grecs_Romans.md) i exportació directa (TSV + CSV) al hub [`../recursos/index.md`](../recursos/index.md) (2026-12-04).
  - [x] Diagnosi pedagògica del projecte original en Word en comparació amb els models de Geologia i Geografia.
  - [x] Adaptació a l'estructura de **5 equips de 5 alumnes** i aplicació de la **Regla del 4 + 1 Dramàtica** (4 personatges històrics + 1 Narrador/a de reflexió ciutadana).
  - [x] Redacció de la guia docent mestre [`DOCUMENTACIO_PROJECTE.md`](DOCUMENTACIO_PROJECTE.md) amb justificació curricular segons els Decrets 175/2022 i 480/2024 de Catalunya (CE7, CE8, etc.).
  - [x] Creació del guió unificat d'aula [`Proposta_Guio_Grecs_Romans.md`](Proposta_Guio_Grecs_Romans.md) amb taules d'assignació d'alumnes i rols, preguntes clau de recerca i webs en català.
  - [x] Redacció dels 5 dossiers DUA independents desenvolupats a la subcarpeta [`Dossiers_Grups/`](Dossiers_Grups/), amb connexió catalana (Empúries, Tàrraco, Via Augusta, Pont del Diable).
  - [x] Creació de [`Model_i_Plantilla_Guio_Teatral.md`](Model_i_Plantilla_Guio_Teatral.md) amb un model ric d'exemple i la plantilla oficial buida per als equips.
  - [x] Disseny del sistema d'avaluació a [`Rubrica_Avaluacio_Grecs_Romans.md`](Rubrica_Avaluacio_Grecs_Romans.md):
    - Rúbrica oficial de 4 nivells adaptada directament per a la graella de CoRubrics.
    - Protocol d'avaluació triangular 360° (50% docent, 20% teatre públic, 15% equip, 15% auto).
    - Disseny del Passaport de l'Espectador Actiu per garantir l'atenció de la classe durant les obres.
    - Graella per recollir les 2-3 preguntes test de cada grup per al Kahoot / Quizizz final.
- **Punt exacte on ens hem quedat (2026-12-11):**
  - La **SdA 3 · Grècia i Roma: Clàssics a Escena** disposa de tota la documentació oficial (`.md` + `.docx`), Web App PDI de la Sessió 1, generadors 1-clic per a Google Docs/Drive (inclosos els 5 dossiers DUA, taules d'equips i 5 guions personalitzats) i integració al 100% al Portal Medi · SdA Hub ([`../grecs-romans/index.md`](../grecs-romans/index.md)).
  - Les rúbriques **Simplificada DUA (60% contingut històric)** i **Oficial del Docent (55% sabers històrics + 15% guió/Quizizz)** han estat reequilibrades (Opció 1) i sincronitzades al portal, CSVs de CoRubrics, clonador Drive, presentació PDI i SdA `.docx`.

---

## 4. Full de Ruta d'Implementació (Propers passos a Google Drive / Aula)
- **Tasques preparatòries per a l'aplicació a l'aula:**
  - [ ] **Configurar CoRubrics a Google Drive:** Obrir un full de càlcul nou, activar l'extensió CoRubrics, enganxar la taula de [`Rubrica_Avaluacio_Grecs_Romans.md`](Rubrica_Avaluacio_Grecs_Romans.md) i generar el formulari per a la classe.
  - [x] **Automatitzar els Dossiers DUA i les plantilles de guió per equip a Google Docs:** Implementat en 1 clic via [`Generador_Dossiers_Equips_Docs.js`](../public/recursos/grecs-romans/Generador_Dossiers_Equips_Docs.js) i [`Clonador_SdA_Grecs_Romans_Drive.js`](../public/recursos/grecs-romans/Clonador_SdA_Grecs_Romans_Drive.js).
  - [ ] **Recollir les preguntes test a la Sessió 4:** Crear el qüestionari digital a Quizizz o Kahoot amb les preguntes dels 5 grups per jugar a la Sessió 8 com a cloenda del projecte.
