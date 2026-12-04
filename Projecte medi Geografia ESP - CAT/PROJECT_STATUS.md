# Projecte de Geografia (Cicle Superior - 5è i 6è) - Estat i Documentació

## 1. Descripció i Especificacions del Projecte
- **Títol del Projecte:** «El Mosaic de Paisatges: Geografia de Catalunya i d'Espanya»
- **Àmbit:** Coneixement del Medi Natural, Social i Cultural — Cicle Superior de Primària (Decret 175/2022 i Decret 480/2024 de Catalunya).
- **Tipus de Projecte:** Aprenentatge Basat en Projectes (ABP) cooperatiu amb desplegament coordinat per nivells: 5è (Geografia de Catalunya) i 6è (Geografia d'Espanya).
- **Model Metodològic:**
  - Model Puzle / Jigsaw: 5 equips heterogenis de 5 alumnes per classe (Costa, Muntanya, Plana, Clima, Rius).
  - Regla del 4 + 1: 4 alumnes investiguen la geografia física i territoris; l'alumne 5 s'encarrega sempre de l'impacte ecosocial, sequera, canvi climàtic, gestió d'aigua i Parcs Naturals/Nacionals.
  - Producte Final: Presentació compartida a Google Slides de 7 diapositives estandarditzades + Mapa Conceptual Territorial.
  - Seqüència didàctica en 8 sessions seguint el model 5E (Enganxa, Explora, Explica, Elabora, Avalua).
  - Avaluació Triangular 360° amb CoRubrics (coavaluació d'exposicions inter-grup ~4 notes per ponent, coavaluació interna d'equip, autoavaluació i heteroavaluació docent 50%-35%-15%) + evidència final mitjançant concurs Kahoot / Quizizz col·laboratiu.

---

## 2. Mapa d'Arquitectura de Fitxers

```
Projecte medi Geografia ESP - CAT/
├── 5è i 6è SdA 1r trimestre Geografia.docx  # Document oficial SdA maquetat segons el model del Departament
├── SdA_Projecte_Geografia.md                # Documentació oficial completa de la Situació d'Aprenentatge (SdA)
├── DOCUMENTACIO_PROJECTE.md                 # Guia docent mestre, arquitectura de cicle, sessions i avaluació
├── Proposta Guió Cat.md                     # Guió complet de recerca i gestió d'aula per a 5è (Catalunya)
├── Proposta Guió Esp.md                     # Guió complet de recerca i gestió d'aula per a 6è (Espanya)
├── GUIÓ Geografia de Catalunya.md           # Taules d'assignació d'equips i apartats (5è)
├── GUIÓ Geografia d'Espanya.md             # Taules d'assignació d'equips i apartats (6è)
├── Dossier_Informacio_Catalunya_5e.md       # Banc de textos DUA per a 5è (25 subapartats + Sabies que)
├── Dossier_Informacio_Espanya_6e.md         # Banc de textos DUA per a 6è (25 subapartats + Sabies que)
├── Plantilla_Google_Slides.md               # Especificació visual de les 7 diapositives i disseny
├── Generador_Plantilla_Slides.js            # Codi Apps Script per crear la presentació a Google Drive
└── PROJECT_STATUS.md                        # Registre d'estat del projecte i continuïtat entre sessions
```

---

## 3. Estat Actual i Punt de Control (Sessió: 2026-12-04)
- **Estat general:** **Completat, integrat al Portal Web VitePress i actualitzat amb la Rúbrica Simplificada DUA per a CoRubrics.**
- **Tasques completades recentment:**
  - [x] Incorporació de la **Rúbrica Simplificada DUA (4 ítems)** i exportació directa per a CoRubrics (copiar a Google Sheets + CSV) a [`../geografia/avaluacio.md`](../geografia/avaluacio.md) i al centre [`../recursos/index.md`](../recursos/index.md) (2026-12-04).
  - [x] Redacció de la **Situació d'Aprenentatge (SdA)** oficial completa segons el Decret 175/2022 i Decret 480/2024: [`SdA_Projecte_Geografia.md`](SdA_Projecte_Geografia.md).
  - [x] Generació i maquetació del document oficial Word: [`5è i 6è SdA 1r trimestre Geografia.docx`](5è%20i%206è%20SdA%201r%20trimestre%20Geografia.docx) amb estils corporatius, taules oficials i ombrejats.
  - [x] Actualització de la guia docent [`DOCUMENTACIO_PROJECTE.md`](DOCUMENTACIO_PROJECTE.md) amb la seqüència oficial de 8 sessions (Model 5E) i el protocol d'Avaluació Triangular 360° (CoRubrics).
  - [x] Creació del registre de continuïtat [`PROJECT_STATUS.md`](PROJECT_STATUS.md).

---

## 4. Full de Ruta d'Implementació (Propers passos a Google Drive / Aula)
- [ ] **Configuració del Dossier DUA a Google Docs:** Crear el Google Docs per pestanyes (5 pestanyes) enganxant els continguts de [`Dossier_Informacio_Catalunya_5e.md`](Dossier_Informacio_Catalunya_5e.md) per a 5è i [`Dossier_Informacio_Espanya_6e.md`](Dossier_Informacio_Espanya_6e.md) per a 6è.
- [ ] **Generació de les presentacions Google Slides:** Executar [`Generador_Plantilla_Slides.js`](Generador_Plantilla_Slides.js) a [script.new](https://script.new) per tenir el model llest a Classroom.
- [ ] **Plantilla de CoRubrics:** Configurar el formulari amb la rúbrica oficial de 4 nivells a Google Sheets.
- [ ] **Recollida de preguntes Kahoot:** Integrar les preguntes formulades pels equips a la Sessió 4 per al Gran Quizizz/Kahoot de la Sessió 8.
