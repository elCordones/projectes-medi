# 🛠️ Centre de Web Apps, Rúbriques CoRubrics i Recursos

<script setup>
import { ref, computed } from 'vue';

const activeSda = ref('all');
const activeType = ref('all');

const sdaFilters = [
  { id: 'all', label: 'Tots els projectes' },
  { id: 'geologia', label: '🌋 Geologia' },
  { id: 'geografia', label: '🗺️ Geografia' },
  { id: 'historia', label: '🏛️ Grecs i Romans' }
];

const typeFilters = [
  { id: 'all', label: 'Tots els tipus' },
  { id: 'webapp', label: '💻 Web Apps PDI' },
  { id: 'rubrica', label: '⚖️ Rúbriques CoRubrics' },
  { id: 'script', label: '⚡ Scripts Google Drive' },
  { id: 'docx', label: '📄 Programacions .docx' },
  { id: 'dossier', label: '📖 Dossiers DUA' }
];

const items = [
  { sda: 'geologia', type: 'webapp' },
  { sda: 'geologia', type: 'webapp' },
  { sda: 'historia', type: 'webapp' },
  { sda: 'geologia', type: 'rubrica' },
  { sda: 'geografia', type: 'rubrica' },
  { sda: 'historia', type: 'rubrica' },
  { sda: 'geografia', type: 'script' },
  { sda: 'geografia', type: 'script' },
  { sda: 'geografia', type: 'script' },
  { sda: 'geologia', type: 'script' },
  { sda: 'geologia', type: 'script' },
  { sda: 'geologia', type: 'script' },
  { sda: 'historia', type: 'script' },
  { sda: 'historia', type: 'script' },
  { sda: 'historia', type: 'script' },
  { sda: 'historia', type: 'script' },
  { sda: 'geologia', type: 'docx' },
  { sda: 'geografia', type: 'docx' },
  { sda: 'historia', type: 'docx' },
  { sda: 'geologia', type: 'dossier' },
  { sda: 'geografia', type: 'dossier' },
  { sda: 'historia', type: 'dossier' }
];

const matches = (sda, types) => {
  const sMatch = activeSda.value === 'all' || activeSda.value === sda;
  const tMatch = activeType.value === 'all' || types.includes(activeType.value);
  return sMatch && tMatch;
};

const showWebApps = computed(() =>
  matches('geologia', ['webapp']) ||
  matches('historia', ['webapp'])
);

const showRubriques = computed(() =>
  matches('geologia', ['rubrica']) ||
  matches('geografia', ['rubrica']) ||
  matches('historia', ['rubrica'])
);

const showScripts = computed(() =>
  matches('geografia', ['script']) ||
  matches('geologia', ['script']) ||
  matches('historia', ['script'])
);

const showDocuments = computed(() =>
  matches('geologia', ['docx', 'dossier']) ||
  matches('geografia', ['docx', 'dossier']) ||
  matches('historia', ['docx', 'dossier'])
);

const visibleCount = computed(() =>
  items.filter((it) => matches(it.sda, [it.type])).length
);

const hasActiveFilters = computed(() => activeSda.value !== 'all' || activeType.value !== 'all');

const resetFilters = () => {
  activeSda.value = 'all';
  activeType.value = 'all';
};
</script>

Espai unificat amb totes les **aplicacions interactives per a la PDI**, el **banc complet de rúbriques llestes per a CoRubrics (Google Sheets / CSV)**, les **automatitzacions de Google Apps Script** i les **programacions i dossiers DUA** de totes les Situacions d'Aprenentatge.

<div class="catalog-filter-panel" role="region" aria-label="Filtres del Centre de Recursos">
  <div class="filter-row">
    <span class="filter-group-label">🧭 Projecte (SdA):</span>
    <div class="filter-chips">
      <button
        v-for="item in sdaFilters"
        :key="item.id"
        type="button"
        class="filter-chip"
        :class="{ active: activeSda === item.id }"
        @click="activeSda = item.id"
      >
        {{ item.label }}
      </button>
    </div>
  </div>
  <div class="filter-row">
    <span class="filter-group-label">🛠️ Tipus de recurs:</span>
    <div class="filter-chips">
      <button
        v-for="item in typeFilters"
        :key="item.id"
        type="button"
        class="filter-chip"
        :class="{ active: activeType === item.id }"
        @click="activeType = item.id"
      >
        {{ item.label }}
      </button>
    </div>
  </div>
  <div class="filter-status-bar">
    <span class="filter-count">
      Mostrant <strong>{{ visibleCount }}</strong> {{ visibleCount === 1 ? 'recurs' : 'recursos' }}
    </span>
    <button v-if="hasActiveFilters" type="button" class="filter-reset-btn" @click="resetFilters">
      ↺ Restablir filtres
    </button>
  </div>
</div>

<div v-if="visibleCount === 0" class="bento-card bento-empty-state" style="margin-bottom: 1.5rem;">
  <div class="empty-state-icon">🧰</div>
  <h4>No hi ha recursos per a aquesta combinació de filtres</h4>
  <p>Pots restablir els filtres per veure totes les Web Apps, rúbriques CoRubrics, scripts de Drive i documents oficials disponibles.</p>
  <button type="button" class="bento-btn bento-btn-ghost" @click="resetFilters">
    ↺ Mostrar tots els recursos
  </button>
</div>

<section v-show="showWebApps">

## 💻 Web Apps Interactives i Bastides PDI {#web-apps}

<div class="resource-grid">
  <a v-show="matches('geologia', ['webapp'])" class="resource-card" :href="$withBase('/recursos/geologia/presentacio_projecte_geologia.html')" target="_blank" rel="noopener">
    <span class="resource-icon">📽️</span>
    <div>
      <strong>Presentació Interactiva PDI · Geologia (Sessió 1)</strong>
      <small>10 diapositives HTML5/SVG amb gràfics animats de la Geosfera, mode Pissarra Digital i dreceres</small>
    </div>
  </a>
  <a v-show="matches('geologia', ['webapp'])" class="resource-card" :href="$withBase('/recursos/geologia/sessio_5_mapa_conceptual.html')" target="_blank" rel="noopener">
    <span class="resource-icon">🗺️</span>
    <div>
      <strong>Bastida Sessió 5: Mapa Conceptual + DUA · Geologia</strong>
      <small>4 vistes: Fitxa A4 (2 pàg.), Retallables DUA, Solucionari Docent i Modelatge PDI Novak</small>
    </div>
  </a>
  <a v-show="matches('historia', ['webapp'])" class="resource-card" :href="$withBase('/recursos/grecs-romans/presentacio_projecte_grecs_romans.html')" target="_blank" rel="noopener">
    <span class="resource-icon">🏛️</span>
    <div>
      <strong>Presentació Interactiva PDI · Grecs i Romans (Sessió 1)</strong>
      <small>10 diapositives HTML5/SVG clàssiques amb la Regla 4+1 Dramàtica i estructura en 3 actes</small>
    </div>
  </a>
</div>

</section>

<section v-show="showRubriques">

## ⚖️ Banc de Rúbriques CoRubrics (Google Sheets / CSV) {#rubriques}

Cada projecte disposa de dues versions preparades per a la pestanya `Rúbrica` de **CoRubrics**: la **Rúbrica Simplificada DUA (4 ítems)** per a un formulari únic àgil amb l'alumnat i la **Rúbrica Oficial del Docent** com a referent curricular complet.

::: tip Com importar-les a CoRubrics en 10 segons
1. Obre un full de càlcul nou a **Google Sheets** amb el complement **CoRubrics** habilitat i ves a la pestanya `Rúbrica`.
2. Fes clic a **📋 Copiar per a CoRubrics (Google Sheets)**, situa't a la cel·la **A1** i prem `Ctrl+V` (o bé importa el fitxer **CSV**).
3. En generar el Google Form, recorda **desmarcar «Obligatòria» a l'ítem 4 (*Treball en equip*)** perquè el públic la deixi en blanc durant les exposicions (S7) i la responguin només en la coavaluació interna i autoavaluació (S8).
:::

<div class="rubriques-hub-grid">
  <div v-show="matches('geologia', ['rubrica'])" class="rubrica-hub-card">
    <div class="rubrica-hub-card-head">
      <h3>🌋 SdA 1 · Geologia: La Terra Viva</h3>
      <a class="rubrica-hub-link" :href="$withBase('/geologia/avaluacio.html')">Obrir guia d'avaluació 360° →</a>
    </div>
    <RubricaExport id="geologia-dua" :show-header="true" />
    <RubricaExport id="geologia-oficial" :show-header="true" />
  </div>

  <div v-show="matches('geografia', ['rubrica'])" class="rubrica-hub-card">
    <div class="rubrica-hub-card-head">
      <h3>🗺️ SdA 2 · Geografia de Catalunya i Espanya</h3>
      <a class="rubrica-hub-link" :href="$withBase('/geografia/avaluacio.html')">Obrir guia d'avaluació 360° →</a>
    </div>
    <RubricaExport id="geografia-dua" :show-header="true" />
    <RubricaExport id="geografia-oficial" :show-header="true" />
  </div>

  <div v-show="matches('historia', ['rubrica'])" class="rubrica-hub-card">
    <div class="rubrica-hub-card-head">
      <h3>🏛️ SdA 3 · Grècia i Roma: Clàssics a Escena</h3>
      <a class="rubrica-hub-link" :href="$withBase('/grecs-romans/avaluacio.html')">Obrir guia d'avaluació 360° →</a>
    </div>
    <RubricaExport id="grecs-romans-dua" :show-header="true" />
    <RubricaExport id="grecs-romans-oficial" :show-header="true" />
  </div>
</div>

</section>

<section v-show="showScripts">

## ⚡ Scripts de Google Drive i Relleu Docent {#scripts}

<div class="resource-grid">
  <a v-show="matches('geografia', ['script'])" class="resource-card" :href="$withBase('/recursos/geografia/Clonador_SdA_Drive.js')" target="_blank" rel="noopener">
    <span class="resource-icon">⚡</span>
    <div>
      <strong>Clonador Integral a Google Drive · Geografia (.js)</strong>
      <small>Crea automàticament l'arbre de carpetes, dossiers, Slides i guia de substituts a script.new</small>
    </div>
  </a>
  <a v-show="matches('geografia', ['script'])" class="resource-card" :href="$withBase('/geografia/kit-substitucio.html')">
    <span class="resource-icon">📁</span>
    <div>
      <strong>Kit de Relleu Docent i Mestre Substitut · Geografia</strong>
      <small>Guia ràpida d'urgència per a substitucions i instruccions de custòdia al Drive del centre</small>
    </div>
  </a>
  <a v-show="matches('geografia', ['script'])" class="resource-card" :href="$withBase('/recursos/geografia/Generador_Plantilla_Slides.js')" target="_blank" rel="noopener">
    <span class="resource-icon">💻</span>
    <div>
      <strong>Apps Script: Plantilla 7 Slides · Geografia (.js)</strong>
      <small>Genera en 1 clic a Google Drive la presentació maquetada per a Catalunya (5è) i Espanya (6è)</small>
    </div>
  </a>
  <a v-show="matches('geologia', ['script'])" class="resource-card" :href="$withBase('/recursos/geologia/Clonador_SdA_geologia_Drive.js')" download="Clonador_SdA_geologia_Drive.js">
    <span class="resource-icon">⚡</span>
    <div>
      <strong>Clonador Autònom Google Drive · Geologia (.js)</strong>
      <small>Crea les 6 carpetes, guia S1–S8, dossiers DUA, 5 Slides, CoRubrics i Passaport a la Unitat Compartida</small>
    </div>
  </a>
  <a v-show="matches('geologia', ['script'])" class="resource-card" :href="$withBase('/geologia/kit-substitucio.html')">
    <span class="resource-icon">📁</span>
    <div>
      <strong>Kit de Relleu Docent i Mestre Substitut · Geologia</strong>
      <small>Guia ràpida d'urgència per a substitucions i traspàs autònom a la Unitat Compartida</small>
    </div>
  </a>
  <a v-show="matches('geologia', ['script'])" class="resource-card" :href="$withBase('/recursos/geologia/Generador_Plantilla_Slides.js')" target="_blank" rel="noopener">
    <span class="resource-icon">💻</span>
    <div>
      <strong>Apps Script: Plantilla 7 Slides · Geologia (.js)</strong>
      <small>Genera automàticament a Google Drive la presentació de 7 diapositives amb notes de l'orador</small>
    </div>
  </a>
  <a v-show="matches('historia', ['script'])" class="resource-card" :href="$withBase('/recursos/grecs-romans/Clonador_SdA_Grecs_Romans_Drive.js')" target="_blank" rel="noopener">
    <span class="resource-icon">⚡</span>
    <div>
      <strong>Clonador Integral Google Drive · Grecs i Romans (.js)</strong>
      <small>Crea carpetes, 5 guions teatrals a Docs, rúbrica CoRubrics, Passaport i guia substituts</small>
    </div>
  </a>
  <a v-show="matches('historia', ['script'])" class="resource-card" :href="$withBase('/grecs-romans/kit-substitucio.html')">
    <span class="resource-icon">📁</span>
    <div>
      <strong>Kit de Relleu Docent i Mestre Substitut · Grecs i Romans</strong>
      <small>Guia ràpida teatral d'urgència per a substitucions i custòdia al Drive del centre</small>
    </div>
  </a>
  <a v-show="matches('historia', ['script'])" class="resource-card" :href="$withBase('/recursos/grecs-romans/Generador_Guio_Teatral_Docs.js')" target="_blank" rel="noopener">
    <span class="resource-icon">🎭</span>
    <div>
      <strong>Apps Script: Plantilla Guió Teatral · Grecs i Romans (.js)</strong>
      <small>Genera a Google Docs la plantilla maquetada en 3 actes amb taula de preguntes Quizizz</small>
    </div>
  </a>
  <a v-show="matches('historia', ['script'])" class="resource-card" :href="$withBase('/recursos/grecs-romans/Generador_Dossiers_Equips_Docs.js')" download="Generador_Dossiers_Equips_Docs.js">
    <span class="resource-icon">📖</span>
    <div>
      <strong>Apps Script: Taules d'Equips i Dossiers DUA · Grecs i Romans (.js)</strong>
      <small>Genera a Google Docs les 5 taules d'assignació, el dossier mestre i els 5 dossiers individuals</small>
    </div>
  </a>
</div>

</section>

<section v-show="showDocuments">

## 📄 Programacions Oficials (.docx) i Dossiers DUA {#documents}

<div class="resource-grid">
  <a v-show="matches('geologia', ['docx'])" class="resource-card" :href="$withBase('/recursos/geologia/SdA_Geologia_Oficial.docx')" download>
    <span class="resource-icon">📄</span>
    <div>
      <strong>Programació Oficial SdA Geologia (.docx)</strong>
      <small>Document Word oficial del Departament en 12 seccions (Decret 175/2022 i 480/2024)</small>
    </div>
  </a>
  <a v-show="matches('geografia', ['docx'])" class="resource-card" :href="$withBase('/recursos/geografia/SdA_Geografia_Oficial.docx')" download>
    <span class="resource-icon">📄</span>
    <div>
      <strong>Programació Oficial SdA Geografia (.docx)</strong>
      <small>Document Word oficial del Departament per a 5è (Catalunya) i 6è (Espanya)</small>
    </div>
  </a>
  <a v-show="matches('historia', ['docx'])" class="resource-card" :href="$withBase('/recursos/grecs-romans/SdA_Grecs_Romans_Oficial.docx')" download>
    <span class="resource-icon">📄</span>
    <div>
      <strong>Programació Oficial SdA Grecs i Romans (.docx)</strong>
      <small>Document Word oficial del Departament en 12 seccions (Decret 175/2022 i 480/2024)</small>
    </div>
  </a>
  <a v-show="matches('geologia', ['dossier'])" class="resource-card" :href="$withBase('/geologia/dossiers.html')">
    <span class="resource-icon">🌍</span>
    <div>
      <strong>Els 5 Blocs i Dossiers DUA · Geologia</strong>
      <small>25 subtemes, preguntes clau d'investigació, webs en català i textos adaptats DUA</small>
    </div>
  </a>
  <a v-show="matches('geografia', ['dossier'])" class="resource-card" :href="$withBase('/geografia/dossiers.html')">
    <span class="resource-icon">📖</span>
    <div>
      <strong>Dossiers DUA Catalunya (5è) i Espanya (6è)</strong>
      <small>Banc de textos multinivell organitzat per les 5 pestanyes de Google Docs</small>
    </div>
  </a>
  <a v-show="matches('historia', ['dossier'])" class="resource-card" :href="$withBase('/grecs-romans/dossiers.html')">
    <span class="resource-icon">📜</span>
    <div>
      <strong>Els 5 Blocs i Dossiers DUA · Grecs i Romans</strong>
      <small>25 personatges històrics (4+1), preguntes clau, frases guia i «Sabies que...?»</small>
    </div>
  </a>
</div>

</section>
