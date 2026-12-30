# 📁 Kit de Continuïtat Docent, Traspàs a Google Drive i Guia de Substitució

<span class="pe-badge pe-badge-curric">Custòdia i Transferència de Centre</span>
<span class="pe-badge pe-badge-team">Guia Immediata per a Substituts</span>
<span class="pe-badge pe-badge-dua">Paquet Autònom Drive (Unitat Compartida)</span>

---

## 🎯 Per què aquest Kit de Continuïtat Docent?

Aquest kit permet deixar tota la **SdA 1 · Geologia: La Terra Viva** desada de manera **100 % autònoma** dins la **Unitat Compartida (`Projectes Medi`)** del centre:
* Una **Guia Ràpida d'Urgència (1 pàgina)** per al mestre/a substitut/da que entra a l'aula avui mateix.
* Un **Clonador Autònom de Google Apps Script** generat amb el motor mestre del portal (`CONFIG` amb `NOM_ESCOLA`, `CURS`, `CARPETA_DESTI_ID` i `INCLOURE_ENLLAC_PORTAL: false`) perquè no calgui dependre de cap enllaç extern.

---

## 📄 1. Guia Ràpida d'Urgència per al Mestre Substitut («Què faig avui a l'aula?»)

::: tip 📌 Ets mestre/a substitut/da i entres ara mateix a la classe?
Llegeix aquests 4 punts clau i podràs conduir la sessió de Geologia sense necessitat de preparar res:
:::

### 1. Com estan organitzats els alumnes?
* L'alumnat treballa en **5 Equips Base de 5 alumnes** (Blocs 1–3: Dinàmica Interna; Blocs 4–5: Dinàmica Externa):
  * **Equip 1:** Tectònica de Plaques (*Capes, Himàlaia, Islàndia, Plecs CAT*)
  * **Equip 2:** El Vulcanisme (*Anatomia, la Garrotxa, Cinturó de Foc, Castellfollit*)
  * **Equip 3:** Els Terratrèmols (*Anatomia, San Andrés, Escales, Japó/Tsunamis*)
  * **Equip 4:** Vent, Gel i Deserts (*Meteorització, Sàhara, Arches, Glaceres Pirineus*)
  * **Equip 5:** L'Aigua i el Carst (*Mont-rebei, Dolines de Goleró, Montserrat, Delta de l'Ebre*)
* **Regla del 4 + 1:** Els alumnes 1–4 investiguen el fenomen físic; l'**alumne 5** s'encarrega de la **dimensió ecosocial, riscos naturals i sostenibilitat**.
* **Excepció Sessió 5:** Es formen **5 Taules Mixtes d'Ambaixadors** (tots els 1 junts, tots els 2...) per completar el Mapa Conceptual de la Geosfera.

### 2. Taula de Ruta: Què toca fer segons la sessió d'avui?

| Sessió | Fase 5E | Consigna immediata per a l'alumnat |
| :---: | :---: | :--- |
| **S1** | **Enganxa** | «Seieu en 5 equips de 5, repartiu rols (1–4 física, 5 ecosocial) i obriu la presentació compartida a Google Slides.» |
| **S2** | **Explora** | «Obriu el Dossier DUA del vostre equip, llegiu el vostre subtema i responeu la pregunta clau a la llibreta.» |
| **S3** | **Explica** | «Regla text primer: escriviu 3–4 idees amb paraules pròpies a la vostra diapositiva (2–6). Encara no poseu fotos.» |
| **S4** | **Elabora 1** | «Afegiu imatges/esquemes amb font, feu la Diapositiva 7 (conclusió) i escriviu 2–3 preguntes test per al concurs.» |
| **S5** | **Elabora 2** | «Agrupeu-vos en 5 Taules Mixtes per número (1–5) i completeu el Mapa Conceptual de la Geosfera.» |
| **S6** | **Avalua 1** | «Torneu als equips base, reviseu la Checklist i assageu amb cronòmetre (1'30'' per persona, màx. 8 min).» |
| **S7** | **Avalua 2** | «Congrés Geològic! El públic omple el Passaport de l'Oient Actiu i valora CoRubrics (ítems 1–3; el 4 en blanc).» |
| **S8** | **Avalua 3** | «Gran Quizizz col·laboratiu, coavaluació d'equip i autoavaluació a CoRubrics (ara incloent l'ítem 4).» |

### 3. Què fer si falla internet o els dispositius?
Tot el projecte es pot seguir en analògic: dossiers DUA impresos, redacció a la llibreta, fitxa A4/A3 del Mapa Conceptual (amb retallables DUA) i exposició oral a l'aula.

---

## ⚡ 2. Clonador Autònom a Google Drive (Mode Unitat Compartida)

<div class="resource-card">
  <span class="resource-icon">⚡</span>
  <div>
    <strong>Clonador Autònom Google Drive · Geologia (.js)</strong>
    <small>Crea l'estructura estàndard de 6 carpetes, guia S1–S8 completa, dossiers DUA, 5 Google Slides, CoRubrics i Passaport</small>
  </div>
</div>

<a :href="$withBase('/recursos/geologia/Clonador_SdA_geologia_Drive.js')" download="Clonador_SdA_geologia_Drive.js" class="rubrica-btn rubrica-btn-csv">📥 Descarregar Clonador Drive (.js)</a>

::: tip Com utilitzar-lo en 15 segons
1. Obre [script.new](https://script.new) i enganxa el contingut del fitxer `.js`.
2. A dalt de tot, ajusta `CONFIG`: posa el `NOM_ESCOLA`, el `CURS` i (opcional) enganxa el `CARPETA_DESTI_ID` de la carpeta `Projectes Medi` dins la Unitat Compartida.
3. Executa la funció `crearEstructuraProjecte_geologia` i accepta els permisos de Drive, Docs i Sheets.
:::

### 📂 Estructura resultant a Google Drive:
```txt
🌋 [ESCOLA] SdA 1 - Geologia: La Terra Viva (5è i 6è)
├── 📄 00_LLEGEIX-ME_Guia_Urgencia_Mestre_Substitut.gdoc
├── 📁 01_Programacio_Oficial_SdA
│   └── 📄 Programacio_Oficial_SdA_geologia.gdoc
├── 📁 02_Guia_Docent_Sessions_S1-S8
│   └── 📄 Guia_Docent_Sessions_S1-S8_geologia.gdoc
├── 📁 03_Dossiers_DUA_Alumnat
│   ├── 📄 00_Taules_Assignacio_Equips_i_Preguntes_Clau.gdoc
│   ├── 📄 01_Dossier_DUA_Complet_5_Equips.gdoc
│   └── 📄 Dossier_DUA_Equip 1..5 (5 documents individuals).gdoc
├── 📁 04_Plantilles_Equips
│   └── 💻 Presentacio_Equip 1..5 (7 Diapositives)
├── 📁 05_Avaluacio_CoRubrics_i_Passaport
│   ├── ⚖️ Rubrica_CoRubrics_geologia.gsheet
│   └── 🎟️ Passaport_Oient_Actiu_geologia.gdoc
└── 📁 06_Kit_Substitucio_i_Offline
    ├── 📄 00_LLEGEIX-ME_Guia_Urgencia_Mestre_Substitut.gdoc
    └── 📄 01_NOTA_Materials_Offline_i_PDI.gdoc
```

---

## 📥 3. Materials Offline per arxivar a `06_Kit_Substitucio_i_Offline`

<div class="resource-grid">
  <a class="resource-card" :href="$withBase('/recursos/geologia/SdA_Geologia_Oficial.docx')" download>
    <span class="resource-icon">📄</span>
    <div>
      <strong>Programació Oficial SdA Geologia (.docx)</strong>
      <small>Document Word oficial en 12 seccions per arxivar a la carpeta 01</small>
    </div>
  </a>
  <a class="resource-card" :href="$withBase('/recursos/geologia/presentacio_projecte_geologia.html')" download>
    <span class="resource-icon">📽️</span>
    <div>
      <strong>Presentació Interactiva PDI · Sessió 1 (.html)</strong>
      <small>Funciona sense internet obrint-la directament amb el navegador</small>
    </div>
  </a>
  <a class="resource-card" :href="$withBase('/recursos/geologia/sessio_5_mapa_conceptual.html')" download>
    <span class="resource-icon">🗺️</span>
    <div>
      <strong>Bastida Sessió 5: Mapa Conceptual (.html)</strong>
      <small>Fitxa A4, retallables DUA, solucionari i PDI Novak offline</small>
    </div>
  </a>
</div>
