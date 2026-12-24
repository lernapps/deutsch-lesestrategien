<!-- DiagrammLeser. Zuerst gebaut in lernapps/deutsch-lesestrategien (E12, lernapps/apps#1487). -->
<script setup lang="ts">
// Tabelle oder Diagramm aus ausgedachten Daten und eine Frage dazu: eine Zahl eintippen oder eine Antwort wählen.
import { computed, ref, useId, watch } from "vue";
import DiagrammAnsicht from "./DiagrammAnsicht.vue";
import { generate, type Answer, type Props } from "./DiagrammLeser.ts";

const props = defineProps<{
  themen: {
    /** @verbatim */
    id: string;
    titel: string;
    zaehlt: string;
    kategorien: string[];
    nichts: string[];
  }[];
  art: "tabelle" | "saeulen" | "balken" | "kreis";
  /** @verbatim */
  fragen: string;
  texte: {
    wert: string;
    groesster: string;
    kleinster: string;
    unterschied: string;
    anteil: string;
    aussage: string;
    stimmt: string;
    stimmtNicht: string;
    nichts: string;
    haelfte: string;
    viertel: string;
    mehrAlsHaelfte: string;
    wenigerAlsViertel: string;
    zahl: string;
    unbeantwortet: string;
    wertFalsch: string;
    unterschiedFalsch: string;
    extremFalsch: string;
    anteilFalsch: string;
    aussageFalsch: string;
  };
  /** Überschrift der ersten Tabellenspalte. */
  kategorie: string;
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const name = useId();
const task = computed(() => generate(props.seed, props as Props));
const wahl = ref("");

watch(
  () => props.seed,
  () => {
    wahl.value = "";
    emit("answer", undefined);
  },
);

function setze(v: string): void {
  wahl.value = v;
  emit("answer", v.trim() === "" ? undefined : v);
}
</script>

<template>
  <div class="diagrammleser">
    <DiagrammAnsicht
      :art="task.art"
      :titel="task.daten.titel"
      :zaehlt="task.daten.zaehlt"
      :kategorien="task.daten.kategorien"
      :werte="task.daten.werte"
      :kategorie="kategorie"
    />
    <p class="dl-frage">{{ task.text }}</p>
    <label v-if="task.optionen.length === 0" class="dl-zahl">
      {{ texte.zahl }}
      <input type="text" inputmode="numeric" :value="wahl" @input="setze(($event.target as HTMLInputElement).value)" />
    </label>
    <div v-else class="dl-optionen" role="radiogroup" :aria-label="task.text">
      <label v-for="o in task.optionen" :key="o.id" class="dl-option" :class="{ 'dl-an': wahl === o.id }">
        <input type="radio" :name="name" :checked="wahl === o.id" @change="setze(o.id)" />
        {{ o.text }}
      </label>
    </div>
  </div>
</template>

<style scoped>
.dl-frage {
  font-weight: 700;
}
.dl-zahl input {
  font: inherit;
  width: 6rem;
  min-height: 2.75rem;
  margin-left: 0.5rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
  color: var(--page-text);
  padding: 0 0.5rem;
}
.dl-optionen {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.dl-option {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 2.75rem;
  padding: 0 0.75rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
  cursor: pointer;
}
.dl-an {
  border: 3px solid var(--page-accent);
  font-weight: 700;
}
.dl-option:focus-within {
  outline: 3px solid var(--page-text);
}
</style>
