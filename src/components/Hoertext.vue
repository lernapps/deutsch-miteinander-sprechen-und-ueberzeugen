<script setup lang="ts">
// Hörtext ohne Ton (lernapps/apps#1483): Der Text erscheint auf Knopfdruck und wird auf Knopfdruck verborgen. Kein
// Timer, keine Sprachausgabe. Reine Anzeige, keine Übung.
import { nextTick, ref } from "vue";

defineProps<{
  /** Der Text, eine Zeile je Absatz. */
  zeilen: string[];
  texte: { zeigen: string; verbergen: string; verborgen: string };
}>();

const offen = ref(false);
const gesehen = ref(false);
const knopf = ref<HTMLButtonElement | null>(null);

function umschalten(): void {
  offen.value = !offen.value;
  if (!offen.value) gesehen.value = true;
  void nextTick(() => knopf.value?.focus());
}
</script>

<template>
  <div class="hoertext">
    <button ref="knopf" type="button" class="knopf" :aria-expanded="offen" @click="umschalten">
      {{ offen ? texte.verbergen : texte.zeigen }}
    </button>
    <div v-if="offen" class="blatt">
      <p v-for="(z, i) in zeilen" :key="i">{{ z }}</p>
    </div>
    <p v-else-if="gesehen" class="leise" aria-live="polite">{{ texte.verborgen }}</p>
  </div>
</template>

<style scoped>
.knopf {
  min-height: 2.75rem;
  padding: 0.4rem 1rem;
  border: 1px solid var(--page-accent);
  border-radius: 0.4rem;
  background: var(--page-accent);
  color: var(--page-on-accent);
  font: inherit;
  cursor: pointer;
}

.blatt {
  margin-top: 0.75rem;
  padding: 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
}

.leise {
  color: var(--page-muted);
}
</style>
