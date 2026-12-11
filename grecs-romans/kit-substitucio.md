# 📁 Kit de Continuïtat Docent, Traspàs a Google Drive i Guia de Substitució

<span class="pe-badge pe-badge-curric">Custòdia i Transferència de Centre</span>
<span class="pe-badge pe-badge-team">Guia Immediata per a Substituts</span>
<span class="pe-badge pe-badge-dua">Automatització Google Drive (1 Clic)</span>

---

## 🎯 Per què aquest Kit de Continuïtat Docent?

Si entra a l'aula un **mestre/a substitut/da** o si a final de curs cal deixar tota la feina custodiada al **Google Drive del centre o del cicle**, aquest kit garanteix que ningú no perdi el fil del projecte teatral:
* Una **Guia Ràpida d'Urgència (1 pàgina)** per saber què toca fer avui sense haver de preparar res.
* Un **script de Google Apps Script** que crea en 10 segons a Google Drive tota l'estructura de carpetes, els 5 guions teatrals en Google Docs, la rúbrica DUA de CoRubrics a Google Sheets, el Passaport de l'Espectador i la guia de relleu.

---

## 📄 1. Guia Ràpida d'Urgència per al Mestre Substitut («Què faig avui a l'aula?»)

::: tip 📌 Ets mestre/a substitut/da i entres ara mateix a la classe?
Llegeix aquests 4 punts clau i podràs conduir la sessió de Grècia i Roma de seguida:
:::

### 1. Com estan organitzats els alumnes?
* L'alumnat treballa en **5 Equips Cooperatius Fixes de 5 alumnes**:
  * **Grup 1:** Política, Ciutadania i Poder (*Àgora d'Atenes vs. Senat de Roma*)
  * **Grup 2:** Vida Quotidiana, Família i Creences (*Domus, Escola, Dones i Déus*)
  * **Grup 3:** Comerç, Vies i Territori (*Empúries, Monedes i Via Augusta*)
  * **Grup 4:** Art, Arquitectura, Saviesa i Teatre (*Partenó, Tàrraco, Filosofia*)
  * **Grup 5:** Esport, Espectacles i Oci (*Olímpia, Gladiadors, Circ*)
* **La Regla del 4 + 1 Dramàtica:** Els alumnes 1 a 4 interpreten personatges històrics; l'**alumne 5 és el/la Narrador/a** que obre l'escena i tanca connectant amb els drets humans i el patrimoni d'avui.

### 2. Quin és el producte final i on tenen la informació?
* No fan diapositives: preparen una **representació teatral breu de 2 a 4 minuts en 3 actes**.
* Cada equip té el seu **Dossier DUA** a [Els 5 Blocs i Dossiers DUA](/grecs-romans/dossiers) (o a la seva pestanya de Google Docs) i el seu **Guió Teatral compartit** a Google Docs / Classroom.

### 3. Taula de Ruta: Què toca fer segons la sessió d'avui?

| Sessió d'avui | Fase 5E | Consigna immediata per donar a l'alumnat en entrar a l'aula |
| :---: | :---: | :--- |
| **Sessió 1** | **Enganxa** | «Seieu en 5 equips de 5, escolliu quin dels 5 personatges (1–4 o 5 Narrador) farà cadascú i apunteu-vos a la graella.» |
| **Sessió 2** | **Explora** | «Obriu el Dossier DUA del vostre grup, llegiu en silenci el vostre personatge i responeu les preguntes clau per escrit.» |
| **Sessió 3** | **Explica** | «Poseu en comú qui sou cadascú, decidiu el conflicte de la vostra escena i ompliu l'esquema dels 3 actes.» |
| **Sessió 4** | **Elabora 1** | «Escriviu els diàlegs i les acotacions entre parèntesis al Guió Teatral de Google Docs i redacteu 2–3 preguntes test per al Quizizz.» |
| **Sessió 5** | **Elabora 2** | «Feu la lectura dramatitzada en veu alta, practiqueu els moviments i prepareu l'atrezzo sostenible amb cartolina i robes de casa.» |
| **Sessió 6** | **Avalua 1** | «Parelles d'equips: un actua amb cronòmetre (2–4 min) i l'altre comprova veu, posició (mai d'esquena!) i la Checklist Teatral.» |
| **Sessió 7** | **Avalua 2** | «Estrena del Festival! Mentre un equip actua, la platea omple el Passaport de l'Espectador i CoRubrics (ítems 1–3; deixeu el 4 en blanc).» |
| **Sessió 8** | **Avalua 3** | «Juguem al Gran Quizizz Clàssic, responem la coavaluació d'equip i autoavaluació a CoRubrics (ara incloent l'ítem 4) i llegim el retorn.» |

### 4. Què fer si falla internet o els Chromebooks?
Tot el projecte és plenament operable en analògic: els equips llegeixen els dossiers impresos, redacten el guió en fulls a mà i assagen l'obra directament a l'aula.

---

## ⚡ 2. Automatització Google Apps Script: Clonador Integral a Google Drive

<div class="resource-card">
  <span class="resource-icon">⚡</span>
  <div>
    <strong>Clonador Integral de la SdA Grecs i Romans a Drive (.js)</strong>
    <small>Crea en 10 segons a script.new l'arbre de carpetes, 5 guions a Google Docs, rúbrica CoRubrics, Passaport i guia de substituts</small>
  </div>
</div>

<a :href="$withBase('/recursos/grecs-romans/Clonador_SdA_Grecs_Romans_Drive.js')" download="Clonador_SdA_Grecs_Romans_Drive.js" class="rubrica-btn rubrica-btn-csv">📥 Descarregar Clonador Drive (.js)</a>

### 📂 Estructura resultant a Google Drive:
```txt
🏛️ [ESCOLA] Projecte Medi - Grecs i Romans (5è i 6è)
├── 📁 01_Programacio_Oficial_SdA
│   └── 📘 Resum Programació Oficial SdA - Grecs i Romans.gdoc
├── 📁 02_Dossiers_DUA_Alumnat
│   ├── 📋 00_Taules_Assignacio_Equips_i_Preguntes_Clau.gdoc
│   ├── 📖 Dossier_DUA_Complet_5_Equips.gdoc
│   └── 📖 Dossier DUA — Grup 1..5 (5 documents individuals per a Classroom).gdoc
├── 📁 03_Guions_Teatrals_Equips
│   ├── 🎭 Guió Teatral — Grup 1 · Política, Ciutadania i Poder.gdoc
│   ├── 🎭 Guió Teatral — Grup 2 · Vida Quotidiana, Família i Creences.gdoc
│   ├── 🎭 Guió Teatral — Grup 3 · Comerç, Vies i Territori.gdoc
│   ├── 🎭 Guió Teatral — Grup 4 · Art, Arquitectura, Saviesa i Teatre.gdoc
│   └── 🎭 Guió Teatral — Grup 5 · Esport, Espectacles i Oci.gdoc
├── 📁 04_Avaluacio_CoRubrics_i_Passaport
│   ├── ⚖️ Rúbrica DUA CoRubrics - Grecs i Romans.gsheet
│   └── 🎟️ Passaport de l'Espectador Actiu - Grecs i Romans.gdoc
├── 📁 05_Kit_Continuacio_i_Substituts
│   └── 📄 00_LLEGEIX-ME_Guia_Urgencia_Mestre_Substitut.gdoc
└── 📄 00_LLEGEIX-ME_Guia_Urgencia_Mestre_Substitut.gdoc (Còpia a l'arrel)
```

---

## 📥 3. Banc de Descàrrega de Documents Oficials

<div class="resource-grid">
  <a class="resource-card" :href="$withBase('/recursos/grecs-romans/SdA_Grecs_Romans_Oficial.docx')" download>
    <span class="resource-icon">📄</span>
    <div>
      <strong>Programació Oficial SdA en Word (.docx)</strong>
      <small>Document oficial del Departament en 12 seccions per arxivar al centre</small>
    </div>
  </a>
  <a class="resource-card" :href="$withBase('/recursos/grecs-romans/Generador_Guio_Teatral_Docs.js')" target="_blank" rel="noopener">
    <span class="resource-icon">🎭</span>
    <div>
      <strong>Generador de Plantilla Guió Teatral (.js)</strong>
      <small>Script lleuger per crear una plantilla individual de guió en 3 actes a Google Docs</small>
    </div>
  </a>
  <a class="resource-card" :href="$withBase('/recursos/grecs-romans/Generador_Dossiers_Equips_Docs.js')" download="Generador_Dossiers_Equips_Docs.js">
    <span class="resource-icon">📖</span>
    <div>
      <strong>Generador de Taules d'Equips i Dossiers DUA (.js)</strong>
      <small>Crea en 1 clic les 5 taules d'assignació + el dossier mestre + els 5 dossiers individuals a Google Docs</small>
    </div>
  </a>
</div>
