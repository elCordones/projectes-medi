# 🌍 Portal de Coneixement del Medi · SdA Hub — Estat i Documentació

## 1. Especificacions del Projecte

- **Nom del Portal:** **«Portal de Coneixement del Medi · SdA Hub»**
- **Objectiu:** Centralitzar en un portal web docent modern, consultable des de qualsevol dispositiu (ordinador, PDI, tauleta o mòbil) i fàcil d'ampliar, tots els projectes cooperatius i Situacions d'Aprenentatge (SdA) de Coneixement del Medi de Cicle Superior (5è i 6è de Primària), alineats amb el **Decret 175/2022** i el **Decret 480/2024**.
- **Stack tecnològic i Dependències:**
  - **VitePress `^1.6.4`** (`package.json`, `.vitepress/`): generador estàtic basat en Vue 3 i Markdown, amb cercador local en català.
  - **`docx` `^9.15.1`**: per a la sortida dual obligatòria Markdown + Word `.docx` segons `GEMINI.md`.
- **Arquitectura de Carpetes:**
  ```txt
  EDU - Projectes Medi/
  ├── .vitepress/
  │   ├── config.mjs                  # Configuració, nav, sidebar (/geologia/), srcExclude i cercador català
  │   └── theme/
  │       ├── index.js                # Tema dinàmic (.theme-geologia, .theme-geografia, .theme-historia), quickbar i peu legal
  │       └── custom.css              # Sistema de disseny: Bento Grid, .classroom-grid, .sda-quickbar, .resource-card
  ├── public/
  │   ├── favicon.svg                 # Icona del planeta / Geosfera
  │   └── recursos/geologia/          # Web Apps HTML (S1 i S5), Apps Script (.js) i SdA_Geologia_Oficial.docx
  ├── geologia/                       # 🌋 SdA 1 completa: 6 pàgines troncals (incloent 5 Dossiers DUA) + 8 sessions S1–S8
  ├── index.md                        # Portada Bento Grid amb doble filtre en viu (Curs/Modalitat i Àmbit Curricular)
  ├── package.json                    # Scripts docs:dev, docs:build, docs:preview
  ├── PROJECT_STATUS.md               # Aquest registre d'estat global i full de ruta
  ├── README.md                       # Guia general del repositori
  ├── GEMINI.md                       # Normativa tecnopedagògica del repositori
  ├── Projecte medi Geologia/         # Carpeta font original de Geologia (exclosa via srcExclude)
  ├── Projecte medi Geografia ESP - CAT/ # Carpeta font original de Geografia (exclosa via srcExclude)
  └── Projecte Grecs - Romans/        # Carpeta font original de Grecs i Romans (exclosa via srcExclude)
  ```
- **Sistema de Disseny i Components Propis de Medi:**
  - **Tematització dinàmica automàtica:** `.theme-hub` (Verd Biosfera / Blau Oceà `#0f766e` / `#0284c7`), `.theme-geologia` (Taronja Magma / Blau Hidrosfera `#c2410c` / `#0284c7`), `.theme-geografia` (Verd Relleu / Blau Fluvial `#15803d` / `#0369a1`) i `.theme-historia` (Terracota Clàssic / Grana `#b45309` / `#991b1b`).
  - **`.classroom-grid` i `.classroom-zone`:** Plànols visuals d'agrupament cooperatiu de les 5 taules de l'aula (`.internal`, `.external`, `.mixed`, `.ecosocial`).
  - **`.sda-quickbar`:** Barra píndola superior d'accés directe a pàgines troncals i sessions (`S1–S8`).
  - **`.resource-card`:** Targetes amb etiquetes automàtiques (`WEB APP PDI`, `BASTIDA A4 + PDI`, `WORD OFICIAL .DOCX`, `APPS SCRIPT .JS`, `GUIA INTEGRADA`).
- **Llicenciament:** Codi i automatitzacions sota **AGPL v3**; Continguts educatius sota **CC BY-SA 4.0** (`© David Cordones · 2026`).

---

## 2. Estat Actual i Punt de Control (Checkpoint: 2026-12-10)

- **Estat general:** **Portal VitePress en línia a GitHub Pages (100% operatiu), amb les 3 SdA de Cicle Superior completament integrades (SdA 1 Geologia, SdA 2 Geografia i SdA 3 Grècia i Roma), nou Centre de Recursos (`/recursos/`) amb filtres en viu i sistema unificat d'exportació a CoRubrics (TSV + CSV).**
- **Feina completada en la sessió d'avui (2026-12-10):**
  - **Generador automàtic de Taules d'Equips i Dossiers DUA per a Grècia i Roma (`Generador_Dossiers_Equips_Docs.js`):** Creat el nou script de Google Apps Script a `public/recursos/grecs-romans/Generador_Dossiers_Equips_Docs.js` que genera en 1 clic a Google Docs: `00_Taules_Assignacio_Equips_i_Preguntes_Clau`, `Dossier_DUA_Complet_5_Equips` (amb índex lateral navigable) i els 5 dossiers individuals (`Grup 1` a `Grup 5`).
  - **Actualització de `Clonador_SdA_Grecs_Romans_Drive.js`:** Ara omple automàticament la carpeta `02_Dossiers_DUA_Alumnat` amb les taules i dossiers DUA i personalitza els 5 guions teatrals (`03_Guions_Teatrals_Equips`) amb els personatges exactes de cada equip.
  - **Integració al portal:** Afegits els accessos i instruccions a `grecs-romans/dossiers.md`, `grecs-romans/kit-substitucio.md` i `recursos/index.md`.
- **Feina completada en la sessió anterior (2026-12-04):**
  4. **Integració al 100% de la SdA 3 · Grècia i Roma: Clàssics a Escena (`grecs-romans/`):**
     - Redactada la programació oficial en 12 seccions ([`Projecte Grecs - Romans/SdA_Projecte_Grecs_Romans.md`](Projecte%20Grecs%20-%20Romans/SdA_Projecte_Grecs_Romans.md)) i generat el Word oficial [`SdA_Grecs_Romans_Oficial.docx`](public/recursos/grecs-romans/SdA_Grecs_Romans_Oficial.docx) / `5è i 6è SdA Grecs i Romans.docx` via `scripts/generar-sda-grecs-romans-docx.mjs`.
     - Desenvolupats els recursos propis teatrals a `public/recursos/grecs-romans/`: la presentació interactiva PDI de la S1 (`presentacio_projecte_grecs_romans.html`), `Generador_Guio_Teatral_Docs.js` (plantilla de guió en 3 actes a Google Docs) i `Clonador_SdA_Grecs_Romans_Drive.js`.
     - Creades les 7 pàgines troncals a `grecs-romans/` (`index.md`, `programacio.md`, `dua-metodologia.md`, `dossiers.md`, `materials.md`, `avaluacio.md` i `kit-substitucio.md`) i les 8 sessions pas a pas (`S1–S8`), mantenint la idiosincràsia teatral (S5 taller d'atrezzo sostenible i lectura dramatitzada; S6 assaig creuat per parelles; S7 estrena en 3 actes).
     - Activada la tematització `.theme-historia`, barra ràpida, sidebar a `.vitepress/config.mjs`, targeta Bento `100% Operativa` a `index.md` i recursos a `recursos/index.md`.
  1. **Correcció de navegació i estils del portal:**
     - Arreglada la barra ràpida `.sda-quickbar-group` a `.vitepress/theme/custom.css` amb `flex-wrap: wrap` perquè les píndoles finals (`📊 Avaluació`, `📁 Relleu Drive`) no quedin mai retallades.
     - Afegides les rutes `.html` a `SDA_BAR_CONFIG` (`.vitepress/theme/index.js`), eliminades les barres `.sda-quickbar` duplicades a `geografia/` i corregits els enllaços `/recursos/` amb `$withBase(...)` a `geografia/materials.md` i `kit-substitucio.md`, a més d'afegir els estils verds per a `.bento-geografia` a la portada.
  2. **Sistema unificat d'exportació a CoRubrics (TSV + 6 CSVs) i Rúbriques DUA completes:**
     - Creada la font única `.vitepress/theme/rubriquesData.mjs` i el component Vue `<RubricaExport>` (`.vitepress/theme/components/RubricaExport.vue`) per copiar en 1 clic a la cel·la `A1` de Google Sheets o descarregar en format `.csv` UTF-8 BOM (`public/recursos/rubriques/*.csv` generats via `scripts/generar-csv-rubriques.mjs`).
     - Incorporada la **Rúbrica Simplificada DUA (4 ítems)** a `geografia/avaluacio.md` i a `Projecte Grecs - Romans/Rubrica_Avaluacio_Grecs_Romans.md`, i integrat `<RubricaExport>` a `geologia/avaluacio.md` i `geografia/avaluacio.md`.
  3. **Nou Centre de Web Apps i Recursos (`/recursos/`):**
     - Creada la pàgina [`recursos/index.md`](recursos/index.md) amb doble filtre en viu per Projecte i Tipus de recurs (*Web Apps PDI*, *Banc de Rúbriques CoRubrics*, *Scripts Google Drive*, *Programacions .docx* i *Dossiers DUA*), i simplificat el desplegable superior a `.vitepress/config.mjs` (arquitectura híbrida de 4 accessos).
  5. **Reequilibri curricular de les rúbriques de Grècia i Roma (Opció 1):**
     - Actualitzades la **Rúbrica Simplificada DUA (35% / 25% / 20% / 20%)** —60% de pes històric global i 75% en la coavaluació de la platea a la S7— i la **Rúbrica Oficial del Docent (30% / 25% / 15% / 15% / 15%)** —55% de sabers històrics purs (CE2/CE7/CE8) i 70% comptant guió en 3 actes i preguntes Quizizz, unificant veu i posada en escena en un criteri DUA-friendly (respectant el pergamí-guia) i incorporant la valoració de la fitxa S2 i el guió S4.
     - Sincronitzada la font única `.vitepress/theme/rubriquesData.mjs`, regenerats els CSVs de CoRubrics, actualitzats `grecs-romans/avaluacio.md`, `Projecte Grecs - Romans/Rubrica_Avaluacio_Grecs_Romans.md`, `Clonador_SdA_Grecs_Romans_Drive.js`, les dues còpies de `presentacio_projecte_grecs_romans.html`, `sessio-04.md`, `sessio-07.md` i la SdA oficial (`.md` + `.docx`).
- **Feina completada en sessions anteriors (2026-12-03 i 2026-11-16):**
  - **2026-12-03 · Actualització de la SdA 1 (Geologia) amb la Rúbrica Simplificada DUA per a CoRubrics:** Incorporada la versió traduïda i àgil de 4 ítems a `Projecte medi Geologia/Rubrica_Avaluacio_Geologia.md`, `DOCUMENTACIO_PROJECTE.md`, `geologia/avaluacio.md` i sessions `sessio-07.md` / `sessio-08.md`.
  1. **Publicació i Desplegament CI/CD a GitHub Pages:**
     - Repositori configurat com a públic a [`github.com/elCordones/projectes-medi`](https://github.com/elCordones/projectes-medi).
     - Creat el workflow `.github/workflows/deploy.yml` i l'script PowerShell `desplegar-github.ps1`.
     - Web en línia i operativa a [https://elcordones.github.io/projectes-medi/](https://elcordones.github.io/projectes-medi/).
  2. **Integració al 100% de la SdA 2 · Geografia de Catalunya i Espanya (`geografia/`):**
     - Creades les 7 pàgines troncals a `geografia/` (`index.md`, `programacio.md`, `dua-metodologia.md`, `dossiers.md`, `materials.md`, `avaluacio.md` i `kit-substitucio.md`).
     - Desenvolupades les 8 sessions (`S1–S8`) pas a pas amb la distribució visual d'aula `.classroom-grid` i la regla del 4 + 1.
     - Dissenyat i implementat el **Kit de Continuïtat Docent, Traspàs a Google Drive i Guia per a Mestres Substituts** amb la guia d'urgència («Què faig avui a l'aula?») i l'script automatitzador `public/recursos/geografia/Clonador_SdA_Drive.js` per crear en 1 sol clic a [script.new](https://script.new) tota l'estructura organitzativa a Google Drive.
     - Actualitzada la navegació ràpida de píndoles a `.vitepress/theme/index.js` amb el tema cartogràfic `.theme-geografia`, sidebar a `config.mjs` i portada `index.md`.
     - Compilat i verificat amb èxit (`npm run docs:build` en 6.13 s amb 0 errors i 0 enllaços trencats).
- **Punt exacte on ens hem quedat (Tancament de sessió 2026-12-11):**
  - Totes **3 Situacions d'Aprenentatge de Cicle Superior** (**SdA 1 Geologia**, **SdA 2 Geografia** i **SdA 3 Grècia i Roma**) estan integrades i verificades al portal VitePress (`npm run docs:build` sense errors).
  - A **Grècia i Roma** s'ha completat l'automatització 1-clic a Google Docs/Drive amb [`Generador_Dossiers_Equips_Docs.js`](public/recursos/grecs-romans/Generador_Dossiers_Equips_Docs.js) i l'actualització de [`Clonador_SdA_Grecs_Romans_Drive.js`](public/recursos/grecs-romans/Clonador_SdA_Grecs_Romans_Drive.js) (taules d'assignació, dossier complet, 5 dossiers individuals i 5 guions personalitzats per equip).
  - S'ha aplicat el reequilibri curricular (Opció 1) a les rúbriques de **Grècia i Roma** (60% de pes històric a la DUA i 55% pur / 70% amb guió i Quizizz a l'Oficial), amb CSVs, `.docx` i `npm run docs:build` verificats sense errors en local (pujat i desplegat a GitHub Pages).
  - S'ha creat la primera versió de l'script automatitzador de Google Apps Script (`Clonador_SdA_Drive.js`) i la guia de relleu docent a `geografia/kit-substitucio.md`.
  - **Prioritat immediata per a la següent sessió:** **Acabar de perfilar l'script per desar a Google Drive** (personalització de noms de centre, compartició automàtica per correu amb l'equip de cicle/direcció i possible clonador universal extrapolable també a Geologia i Història).

---

## 3. Full de Ruta d'Implementació (Roadmap per a properes sessions)

- [x] **Pas 1 — Validació visual de Geologia:** Executat `npm run docs:build` (exit 0) i portal verificat amb estètica completa (`.theme-geologia`, `.classroom-grid`, Dossiers DUA i Web Apps).
- [x] **Pas 1.1 — Publicació i Desplegament CI/CD a GitHub Pages:** Repositori configurat com a públic ([`github.com/elCordones/projectes-medi`](https://github.com/elCordones/projectes-medi)), creat el workflow `.github/workflows/deploy.yml` i l'script PowerShell `desplegar-github.ps1`. **Web en línia i operativa al 100%** a [https://elcordones.github.io/projectes-medi/](https://elcordones.github.io/projectes-medi/) (HTTP 200).
- [x] **Pas 2 — Integrar SdA 2 · Geografia de Catalunya i Espanya (`geografia/`):** Creades les 7 pàgines troncals, dossiers DUA complets de 5è i 6è, 8 sessions `S1–S8`, recursos a `public/recursos/geografia/`, Kit de Relleu Docent i Traspàs a Google Drive (`Clonador_SdA_Drive.js`), `.theme-geografia` activat i portada actualitzada.
- [ ] **Pas 2.1 (Prioritat a l'inici de la següent sessió) — Perfilar l'Script per Desar a Google Drive:**
  - Optimitzar i parametritzar `Clonador_SdA_Drive.js` (formulari o camps per introduir el nom de l'escola, correus dels mestres de cicle per compartir automàticament la carpeta en mode editor, millora del document d'urgència del substitut).
  - Valorar la creació del clonador de Drive equivalent per a Geologia (deixant el mecanisme homogeni a tot el portal).
- [x] **Pas 3 — Integrar SdA 3 · Grècia i Roma: Clàssics a Escena (`grecs-romans/`):** Creada la SdA oficial en 12 seccions + Word `.docx`, les 7 pàgines troncals, model i plantilla de guió teatral en 3 actes (2–4 minuts), dossiers DUA dels 5 grups, 8 sessions `S1–S8` (mantenint S5 de lectura dramatitzada i atrezzo sostenible), recursos a `public/recursos/grecs-romans/` (Web App PDI S1, Generador Docs i Clonador Drive), activat `.theme-historia` i actualitzats `config.mjs`, `index.md` i `recursos/index.md`.
