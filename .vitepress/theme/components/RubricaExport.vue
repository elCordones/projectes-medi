<script setup>
import { ref, computed } from 'vue';
import { withBase } from 'vitepress';
import { RUBRIQUES, toCoRubricsTSV } from '../rubriquesData.mjs';

const props = defineProps({
  id: {
    type: String,
    required: true
  },
  showHeader: {
    type: Boolean,
    default: false
  }
});

const copied = ref(false);
let resetTimer = null;

const rubrica = computed(() => RUBRIQUES[props.id] || null);

const copyForCoRubrics = async () => {
  if (!rubrica.value) return;
  const tsv = toCoRubricsTSV(rubrica.value);

  try {
    if (navigator?.clipboard?.writeText) {
      await navigator.clipboard.writeText(tsv);
    } else {
      throw new Error('Clipboard API no disponible');
    }
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = tsv;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }

  copied.value = true;
  if (resetTimer) clearTimeout(resetTimer);
  resetTimer = setTimeout(() => {
    copied.value = false;
  }, 3000);
};
</script>

<template>
<div v-if="rubrica" class="rubrica-export-bar">
  <div v-if="showHeader" class="rubrica-export-header">
    <span class="rubrica-export-sda">{{ rubrica.sdaLabel }}</span>
    <strong>{{ rubrica.title }}</strong>
    <small>{{ rubrica.description }}</small>
  </div>
  <div class="rubrica-export-actions">
    <button
      type="button"
      class="rubrica-btn rubrica-btn-copy"
      :class="{ copied }"
      @click="copyForCoRubrics"
    >
      {{ copied ? '✅ Copiat! Enganxa a la cel·la A1 de Sheets' : '📋 Copiar per a CoRubrics (Google Sheets)' }}
    </button>
    <a
      class="rubrica-btn rubrica-btn-csv"
      :href="withBase(rubrica.csvFile)"
      download
    >
      📥 Descarregar CSV
    </a>
  </div>
  <div class="rubrica-export-hint">
    Format CoRubrics: Fila 1 (nivells) · Fila 2 (punts 4–1) · Última columna (pes %)
  </div>
</div>
</template>
