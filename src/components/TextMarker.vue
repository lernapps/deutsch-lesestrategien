<!-- TextMarker. Zuerst gebaut in lernapps/deutsch-lesestrategien (E12, lernapps/apps#1487). Wer kopiert, nennt diese Herkunft. -->
<script setup lang="ts">
// Wörter antippen, zwischen Sätzen schneiden, je Abschnitt eine Überschrift wählen. Nichts ist vormarkiert; die Lösung
// zeigt erst der Explainer nach „Prüfen“.
import { computed, ref, useId, watch } from "vue";
import { auftrag, braucht, generate, textVon, woerter, type Answer, type Modus } from "./TextMarker.ts";

const props = defineProps<{
  texte: {
    /** @verbatim */
    id: string;
    titel: string;
    saetze: string[];
    grenzen?: { nach: number; auch?: number[] }[];
    abschnitte?: { titel: string; falsch: { text: string; hinweis: string }[] }[];
  }[];
  /** @verbatim */
  auswahl: string;
  modus: "woerter" | "gliedern" | "alles";
  meldungen: {
    unbeantwortet: string;
    zuviel: string;
    verneinung: string;
    fehlt: string;
    unnoetig: string;
    anzahl: string;
    grenze: string;
    titel: string;
  };
  beschriftung: {
    woerter: string;
    gliedern: string;
    alles: string;
    schnitt: string;
    abschnitt: string;
    loesungWoerter: string;
    loesungSchnitte: string;
    loesungTitel: string;
  };
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const name = useId();
const task = computed(() => generate(props.seed, props));
const text = computed(() => textVon(props, task.value.text));
const teile = computed(() => braucht(props.modus as Modus));
const saetze = computed(() => text.value.saetze.map((s, n) => woerter(s, n)));

const markiert = ref<string[]>([]);
const schnitte = ref<number[]>([]);
const titel = ref<Record<number, string>>({});

watch(
  () => props.seed,
  () => {
    markiert.value = [];
    schnitte.value = [];
    titel.value = {};
    emit("answer", undefined);
  },
);

const vollstaendig = computed(() => schnitte.value.length === (text.value.grenzen?.length ?? 0));
const abschnitte = computed(() => (teile.value.gliedern && vollstaendig.value ? (text.value.abschnitte ?? []) : []));

function melde(): void {
  const woerterDa = !teile.value.woerter || markiert.value.length > 0;
  const gliedernDa =
    !teile.value.gliedern ||
    // Auch mit falscher Zahl von Schnitten antworten, damit die Rückmeldung sie nennen kann.
    (schnitte.value.length > 0 &&
      (!vollstaendig.value || abschnitte.value.every((_, n) => titel.value[n] !== undefined)));
  if (!woerterDa || !gliedernDa) return emit("answer", undefined);
  emit("answer", {
    woerter: [...markiert.value],
    schnitte: [...schnitte.value].sort((a, b) => a - b),
    titel: abschnitte.value.map((_, n) => titel.value[n] ?? ""),
  });
}

function wort(id: string): void {
  markiert.value = markiert.value.includes(id) ? markiert.value.filter((w) => w !== id) : [...markiert.value, id];
  melde();
}
function schnitt(nach: number): void {
  schnitte.value = schnitte.value.includes(nach) ? schnitte.value.filter((s) => s !== nach) : [...schnitte.value, nach];
  titel.value = {};
  melde();
}
function ueberschrift(k: number, wahl: string): void {
  titel.value = { ...titel.value, [k]: wahl };
  melde();
}
</script>

<template>
  <div class="textmarker">
    <p class="tm-auftrag">{{ auftrag(task, props) }}</p>
    <p class="tm-titel">{{ text.titel }}</p>
    <template v-for="(satz, n) in saetze" :key="n">
      <p class="tm-satz">
        <span class="tm-nr" aria-hidden="true">{{ n + 1 }}</span>
        <template v-for="w in satz" :key="w.id">
          <button
            v-if="teile.woerter"
            type="button"
            class="tm-wort"
            :class="{ 'tm-an': markiert.includes(w.id) }"
            :aria-pressed="markiert.includes(w.id)"
            @click="wort(w.id)"
          >
            {{ w.text }}
          </button>
          <span v-else class="tm-text">{{ w.text }}</span>
        </template>
      </p>
      <p v-if="teile.gliedern && n < saetze.length - 1" class="tm-schnitt">
        <button
          type="button"
          class="tm-schere"
          :class="{ 'tm-an': schnitte.includes(n + 1) }"
          :aria-pressed="schnitte.includes(n + 1)"
          @click="schnitt(n + 1)"
        >
          <span aria-hidden="true">✂</span> {{ beschriftung.schnitt.replace("{satz}", String(n + 1)) }}
        </button>
      </p>
    </template>
    <fieldset v-for="(_, k) in abschnitte" :key="k" class="tm-abschnitt">
      <legend>{{ beschriftung.abschnitt.replace("{k}", String(k + 1)) }}</legend>
      <div class="tm-titelwahl">
        <label v-for="o in task.optionen[k]" :key="o" class="tm-option" :class="{ 'tm-an': titel[k] === o }">
          <input type="radio" :name="`${name}-${k}`" :checked="titel[k] === o" @change="ueberschrift(k, o)" />
          {{ o }}
        </label>
      </div>
    </fieldset>
  </div>
</template>

<style scoped>
.tm-auftrag,
.tm-titel {
  font-weight: 700;
}
.tm-satz {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.1rem 0.2rem;
  margin: 0.25rem 0;
}
.tm-nr {
  min-width: 1.5rem;
  color: var(--page-muted);
}
.tm-wort {
  min-height: 2.75rem;
  padding: 0 0.3rem;
  border: 2px solid transparent;
  border-radius: 0.3rem;
  background: transparent;
  color: var(--page-text);
  font: inherit;
  cursor: pointer;
}
.tm-wort:hover {
  border-color: var(--page-border);
}
.tm-wort.tm-an {
  border-color: var(--page-accent);
  background: var(--page-surface);
  text-decoration: underline 3px var(--page-accent);
  font-weight: 700;
}
.tm-wort:focus-visible,
.tm-schere:focus-visible {
  outline: 3px solid var(--page-text);
  outline-offset: 2px;
}
.tm-schnitt {
  margin: 0;
}
.tm-schere {
  min-height: 2.75rem;
  padding: 0 0.75rem;
  border: 2px dashed var(--page-border);
  border-radius: 0.4rem;
  background: transparent;
  color: var(--page-text);
  font: inherit;
  cursor: pointer;
}
.tm-schere.tm-an {
  border: 3px solid var(--page-accent);
  font-weight: 700;
}
.tm-abschnitt {
  margin: 0.75rem 0;
  padding: 0.4rem 0.75rem;
  border: 2px solid var(--page-border);
  border-radius: 0.5rem;
  min-width: 0;
}
.tm-titelwahl {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}
.tm-option {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
  padding: 0 0.5rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  cursor: pointer;
}
.tm-option.tm-an {
  border: 3px solid var(--page-accent);
  font-weight: 700;
}
.tm-option:focus-within {
  outline: 3px solid var(--page-text);
}
</style>
