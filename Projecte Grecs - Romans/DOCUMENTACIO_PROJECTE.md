# 🏛️ Guia i Documentació del Projecte de Grecs i Romans (Cicle Superior - 5è i 6è)

**Projecte d'Investigació i Dramatització Teatral: «Un viatge al cor de Grècia i Roma: organització, cultura i llegat»**  
*Àmbit de Coneixement del Medi Natural, Social i Cultural — Cicle Superior de Primària (Decret 175/2022 i Decret 480/2024 de Catalunya)*  
*Projecte de caràcter bianual o monogràfic per a l'etapa de 5è i 6è de Primària*

---

## 🗂️ Mapa de Recursos de la Carpeta

Tots els materials del projecte han estat dissenyats seguint la metodologia cooperativa ABP del centre, estandarditzats en format obert i llestos per a la seva aplicació a l'aula i sincronització a Google Drive:

| Tipus de Recurs | Nom del Fitxer | Descripció i Ús a l'Aula |
| :--- | :--- | :--- |
| **Programació Oficial SdA** | [`SdA_Projecte_Grecs_Romans.md`](SdA_Projecte_Grecs_Romans.md) / [`5è i 6è SdA Grecs i Romans.docx`](5è%20i%206è%20SdA%20Grecs%20i%20Romans.docx) | **Document oficial de la SdA:** Programació competencial en 12 seccions (Decret 175/2022 i Decret 480/2024) amb CE7 i CE8, 8 sessions 5E teatrals, 6 vectors, DUA/NESE i avaluació 360°. Disponible en Markdown i Word (.docx). |
| **Presentació Interactiva PDI** | [`presentacio_projecte_grecs_romans.html`](presentacio_projecte_grecs_romans.html) | Web App autònoma en HTML5/SVG (10 diapositives) per projectar a la PDI a la Sessió 1: repte teatral, Empúries/Tàrraco, Regla 4+1, 3 actes, atrezzo sostenible i avaluació 360°. |
| **Generador Guió a Google Docs** | [`Generador_Guio_Teatral_Docs.js`](Generador_Guio_Teatral_Docs.js) | Script de Google Apps Script per crear en 1 clic a `script.new` la plantilla maquetada del Guió Teatral en 3 actes a Google Docs (amb taula de preguntes Quizizz). |
| **Generador Taules i Dossiers DUA** | [`../public/recursos/grecs-romans/Generador_Dossiers_Equips_Docs.js`](../public/recursos/grecs-romans/Generador_Dossiers_Equips_Docs.js) | Script de Google Apps Script per crear en 1 clic a `script.new` les 5 taules d'assignació d'equips, el dossier complet amb índex lateral i els 5 dossiers DUA individuals. |
| **Clonador Integral a Google Drive** | [`../public/recursos/grecs-romans/Clonador_SdA_Grecs_Romans_Drive.js`](../public/recursos/grecs-romans/Clonador_SdA_Grecs_Romans_Drive.js) | Script automatitzador integral: crea tota l'estructura de carpetes a Drive, taules d'equips, dossiers DUA, els 5 guions personalitzats per equip, rúbrica CoRubrics, Passaport i guia de substituts. |
| **Guió Unificat del Projecte** | [`Proposta_Guio_Grecs_Romans.md`](Proposta_Guio_Grecs_Romans.md) | **Document únic combinat:** Conté les taules d'inscripció d'alumnes i rols (gestió d'aula), la distribució dels 5 blocs temàtics (i el 6è opcional), les preguntes clau de recerca, webs fiables en català, pautes d'interpretació dramàtica i la missió del Kahoot/Quizizz. |
| **Dossiers d'Informació per Grups** | [`Dossiers_Grups/`](Dossiers_Grups) | **Banc de textos DUA per equips:** Subcarpeta amb els 5 dossiers individuals per equip (un per tema). Es poden lliurar impresos per separat o enganxar en 5 pestanyes d'un sol Google Docs de consulta per a la classe. |
| **Model i Plantilla de Guió** | [`Model_i_Plantilla_Guio_Teatral.md`](Model_i_Plantilla_Guio_Teatral.md) | Document que conté un model complet d'exemple (escena sobre política i ciutadania) i la **plantilla oficial d'escriptura teatral** que cada equip farà servir per redactar la seva obra de 3 actes. |
| **Rúbrica, CoRubrics i Passaport** | [`Rubrica_Avaluacio_Grecs_Romans.md`](Rubrica_Avaluacio_Grecs_Romans.md) | Rúbrica simplificada DUA (4 ítems: 35% dades històriques, 25% connexió present, 20% representació, 20% equip) + rúbrica docent oficial (5 criteris: 30% recerca/rigor, 25% passat–present/patrimoni, 15% guió/Quizizz, 15% representació, 15% equip) adaptades a CoRubrics, protocol d'avaluació 360°, model del **Passaport de l'Espectador Actiu** i graella docent per recopilar les preguntes del test. |
| **Registre d'Estat del Projecte** | [`PROJECT_STATUS.md`](PROJECT_STATUS.md) | Document de continuïtat docent i registre d'especificacions tècniques per al seguiment del projecte entre cursos o sessions. |

---

## 🎯 Arquitectura Pedagògica del Projecte

### 1. Enfocament Bianual i Competencial (Decret 175/2022 i Decret 480/2024)
Aquest projecte treballa el bloc curricular de les **Societats en el Temps** a Cicle Superior. Permet comprendre com dues civilitzacions de l'antiguitat clàssica mediterrània van establir les bases de la nostra societat:
* **Competència Específica CE7 (Història i Patrimoni):** Comprensió dels canvis, continuïtats, relacions de causa-efecte i valoració del patrimoni arqueològic proper (la petjada grega a **Empúries** i la romana a **Tàrraco** i la **Via Augusta**).
* **Competència Específica CE8 (Ciutadania i Drets Humans):** Anàlisi crítica del naixement de la democràcia i les lleis, confrontant les greus desigualtats del passat (l'esclavitud, l'exclusió de les dones i els estrangers) amb els principis universals de la ciutadania democràtica actual.
* **Competències Transversals:** Recerca i tractament de la informació digital (CE1, CE2), expressió oral i escrita teatral en Llengua Catalana i expressió corporal i plàstica (Educació Artística).

---

### 2. Dinàmica Cooperativa (Model Puzle / Jigsaw Teatral)
* **Organització de l'alumnat:** Cada classe s'organitza en **5 equips heterogenis de 5 alumnes** (òptim per a grups de 20 a 25 alumnes; es preveu un 6è bloc opcional sobre l'Exèrcit per a aules més nombroses).
* **Els 5 Grans Blocs Temàtics:**
  1. *Política, Ciutadania i Poder:* Democràcia a Atenes, Senat a Roma, patricis, plebeus i esclaus.
  2. *Vida Quotidiana, Família i Creences:* Domus vs. insulae, el paper de la dona i els infants, i els déus de l'Olimp.
  3. *Comerç, Vies de Comunicació i Territori:* El Mediterrani com a via, la fundació d'Empúries, monedes i calçades (Via Augusta).
  4. *Art, Arquitectura, Saviesa i Teatre:* Temples, columnes, arcs, l'aqüeducte de Tàrraco, la filosofia i el teatre clàssic.
  5. *Oci, Esport i Espectacles:* Jocs Olímpics a Olímpia, gladiadors a l'amfiteatre, curses de quadrigues al circ i «pa i circ».
* **La Regla del 4 + 1 Dramàtica:**
  * Els alumnes **1 a 4** interpreten personatges històrics contraposats (ciutadà vs. esclau, patrici vs. plebeu, atleta vs. gladiador, arquitecte vs. filòsof).
  * L'alumne **5** interpreta el **Narrador / Cronista Temporal**: contextualitza l'obra, obre el viatge en el temps, fa les acotacions escèniques orals i tanca la representació amb una **reflexió ètica sobre el llegat al món d'avui** (democràcia real, drets de la dona, esport com a pau o conservació del patrimoni).
* **Interdependència positiva:** L'obra de teatre només té sentit dramàtic i argumental si tots els personatges intervenen i s'escolten mútuament.

---

### 3. Com gestionar el Dossier DUA a Google Drive? (Generació Automàtica o Pestanyes)

Per evitar haver de copiar i enganxar manualment els textos a Google Docs:
* **Opció Automàtica (Recomanada · 1 clic):** Executeu [`Generador_Dossiers_Equips_Docs.js`](../public/recursos/grecs-romans/Generador_Dossiers_Equips_Docs.js) (o el [`Clonador_SdA_Grecs_Romans_Drive.js`](../public/recursos/grecs-romans/Clonador_SdA_Grecs_Romans_Drive.js)) a `script.new`. En 10 segons crea automàticament les **Taules d'Assignació d'Equips i Preguntes Clau**, el **Dossier Complet** (navegable per índex lateral) i els **5 Dossiers individuals** llestos per a Google Classroom.
* **Opció Manual per Pestanyes (Document Tabs):** Si preferiu muntar un únic document amb pestanyes natives a Google Docs, creeu 5 pestanyes (`Grup 1` a `Grup 5`) i copieu-hi el contingut de [`Dossiers_Grups/`](Dossiers_Grups).

---

### 4. Estructura del Producte Final: La Representació Teatral

El producte final fuig de la típica exposició de diapositives per convertir-se en una **peça teatral viva de 2 a 4 minuts**, seguint aquesta estructura:

```
[ACTE 1: INICI] (1 minut)
   └─► El Narrador obre el viatge en el temps, ubica el lloc i presenta els personatges.
         │
[ACTE 2: CONFLICTE I DIÀLEG HISTÒRIC] (1 a 2 minuts)
   ├─► Personatges 1 i 2 (Contrast d'estatus social: qui té drets i qui no).
   └─► Personatges 3 i 4 (Aportació de coneixements històrics concrets, dilema o discussió).
         │
[ACTE 3: DESENLLAÇ I REFLEXIÓ FINAL] (1 minut)
   ├─► Acció col·lectiva coordinada de tots els actors.
   └─► Monòleg final del Narrador (Connexió present: drets humans, democràcia o patrimoni).
```

* **Atrezzo sostenible:** Fomentem el reciclatge i la creativitat escolar (samarretes blanques a tall de túnica, corones de llorer de cartolina, pergamins fets amb cafè/te, màscares teatrals dibuixades).

---

### 5. Sistema d'Avaluació Competencial: CoRubrics i Quizizz Col·laboratiu

Aquest projecte utilitza el mateix model d'avaluació 360° triangular que el projecte de Geologia:

#### A. Avaluació Triangular 360° amb CoRubrics (Google Sheets)
Es fa servir el complement **CoRubrics** mitjançant un únic formulari amb 4 mirades:
1. **Coavaluació de la Representació Teatral (Públic -> Actors - 20%):** Mentre un equip actua, cada alumne del públic té assignat avaluar un company de l'equip actor mitjançant el formulari digital (~4 o 5 valoracions creuades per infant), responent els ítems 1–3 (75% història/connexió present i 25% representació) i deixant en blanc l'ítem 4.
2. **Coavaluació Interna d'Equip (Treball Cooperatiu - 15%):** Cada alumne valora el compromís, l'ajuda mútua i el respecte dels membres del seu propi grup durant la recerca, la redacció del guió i els assajos.
3. **Autoavaluació Individual (15%):** Reflexió crítica sobre el propi esforç, aprenentatge i superació personal.
4. **Heteroavaluació Docent (50%):** Valoració professional del mestre/a sobre la fitxa d'investigació (S2), el guió i preguntes Quizizz (S4) i la representació (S7) segons la rúbrica oficial reequilibrada.

#### B. El Passaport de l'Espectador Actiu
* Mentre miren les obres dels altres 4 equips, els alumnes completen a mà el seu **Passaport de l'Espectador Actiu** (recollint qui eren els personatges, quin conflicte històric tenien i una curiositat que han après).

#### C. Concurs Final Col·laboratiu (Kahoot / Quizizz Clàssic)
* A la Sessió 4, cada grup redacta **2 o 3 preguntes tipus test (1 de certa i 2 de falses)** sobre el seu tema.
* El docent crea el qüestionari digital i es juga a la Sessió 8. D'aquesta manera es mesura la comprensió global que tota la classe ha adquirit de Grècia i Roma escoltant i veient el teatre dels companys.

---

### 6. Temporització Didàctica en 8 Sessions (Model ABP - 5E)

| Sessió | Etapa (5E) | Objectiu docent | Tasques de l'Alumnat |
| :---: | :---: | :--- | :--- |
| **1** | **Enganxa** *(Engage)* | Llançament del repte i motivació. | Projecció d'un vídeo introductori sobre Grècia i Roma. Llançament del repte teatral. Formació dels 5 equips de 5 i inscripció dels noms i personatges a la taula de [`Proposta_Guio_Grecs_Romans.md`](file:///C:/Users/dcordone/Desktop/AGY/PROJECTES%20MEDI/Projecte%20Grecs%20-%20Romans/Proposta_Guio_Grecs_Romans.md). |
| **2** | **Explora** *(Explore)* | Investigació guiada DUA. | Lectura individual del dossier del seu grup (a Google Docs o en paper). Cadascú subratlla les dades històriques clau i respon la seva pregunta d'investigació. |
| **3** | **Explica** *(Explain)* | Posada en comú i esquema de l'escena. | L'equip es reuneix: cadascú explica qui és el seu personatge. Defineixen el conflicte de l'obra (què passarà a la plaça o fòrum) i elaboren un esquema del guió en 3 actes. |
| **4** | **Elabora 1** *(Elaborate 1)* | Redacció del guió + **Missió Kahoot**. | Redacció conjunta dels diàlegs i acotacions a la [`Model_i_Plantilla_Guio_Teatral.md`](file:///C:/Users/dcordone/Desktop/AGY/PROJECTES%20MEDI/Projecte%20Grecs%20-%20Romans/Model_i_Plantilla_Guio_Teatral.md). **L'equip redacta i lliura les 2-3 preguntes test** per al Quizizz/Kahoot de classe. |
| **5** | **Elabora 2** *(Elaborate 2)* | Assaig i atrezzo sostenible. | Lectura dramatitzada del text a l'equip. Confecció d'elements senzills d'atrezzo amb materials reutilitzats (túniques, corones de llorer, pergamins, màscares). |
| **6** | **Avalua 1** *(Evaluate 1)* | Assaig creuat i revisió entre iguals. | Assaig general per parelles d'equips (l'Equip 1 actua per a l'Equip 2 i viceversa). Aplicació de la *Checklist Teatral* per donar consells de millora de veu i posició. |
| **7** | **Avalua 2** *(Evaluate 2)* | **Estrena de les Representacions i CoRubrics**. | Posada en escena de les 5 obres de teatre a l'aula (o al gimnàs/sala d'actes). El públic omple el **Passaport de l'Espectador Actiu** i coavalua a través de **CoRubrics**. |
| **8** | **Avalua 3** *(Evaluate 3)* | Coavaluació d'equip + **Gran Quizizz Clàssic**. | Coavaluació interna d'equip i autoavaluació a CoRubrics. Tota la classe juga al **Kahoot / Quizizz col·laboratiu** amb les preguntes creades pels equips. Reflexió final i retorn de notes. |

---

## 📋 Llista de Comprovació (*Checklist Teatral*) per a l'Alumnat

Abans de l'estrena davant la classe, cada equip ha de verificar aquests punts:
- [ ] **Tots els membres tenen personatge:** Els 5 alumnes tenen un personatge històric definit i un temps de paraula equilibrat.
- [ ] **El personatge Narrador connecta amb el present:** L'alumne 5 ha preparat la reflexió final sobre la democràcia, els drets humans o el patrimoni d'avui.
- [ ] **Rigor històric:** Els diàlegs expliquen fets i conceptes reals de Grècia i Roma (sense invencions ni anacronismes).
- [ ] **Estructura en 3 actes:** L'obra té presentació inicial, diàleg/conflicte al mig i desenllaç clar.
- [ ] **Expressió oral i veu:** Hem assajat parlant a poc a poc, vocalitzant i amb volum suficient per sentir-nos des de qualsevol racó de la classe.
- [ ] **Posició a l'escenari:** No ens posem d'esquena al públic mentre parlem ni tapem als companys.
- [ ] **Atrezzo preparat:** Tenim a punt els elements senzills de vestuari i objectes reutilitzats.
- [ ] **Preguntes test lliurades:** Hem lliurat al docent les 2 o 3 preguntes tipus test amb 1 opció correcta i 2 de falses per al concurs final.
