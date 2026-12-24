<!-- Lese-Werkzeugkasten, Übung. Zuerst gebaut in lernapps/deutsch-lesestrategien (E12, lernapps/apps#1487). Wer kopiert, nennt diese Herkunft. -->
<script setup lang="ts">
// Zu einem Leseauftrag das Werkzeug wählen. Nichts ist vorgewählt; die Wahl trägt einen Rahmen.
import { computed, ref, useId, watch } from "vue";
import { generate, imKasten, type Answer } from "./Werkzeugkasten.ts";

const props = defineProps<{
  werkzeuge: {
    /** @verbatim */
    id: string;
    /** @verbatim */
    fach: string;
    name: string;
    zeichen: string;
    wozu: string;
    ab: number;
  }[];
  faecher: {
    /** @verbatim */
    id: string;
    name: string;
  }[];
  auftraege: {
    /** @verbatim */
    id: string;
    auftrag: string;
    /** @verbatim */
    werkzeug: string;
    hinweis: string;
  }[];
  stand: number;
  texte: { frage: string; falsch: string; unbeantwortet: string };
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const name = useId();
const task = computed(() => generate(props.seed, props));
const kasten = computed(() =>
  props.faecher
    .map((f) => ({ ...f, werkzeuge: imKasten(props).filter((w) => w.fach === f.id) }))
    .filter((f) => f.werkzeuge.length > 0),
);
const gewaehlt = ref<string | undefined>(undefined);

watch(
  () => props.seed,
  () => {
    gewaehlt.value = undefined;
    emit("answer", undefined);
  },
);

function waehle(id: string): void {
  gewaehlt.value = id;
  emit("answer", id);
}
</script>

<template>
  <div class="wk-uebung">
    <p class="wku-auftrag">{{ task.text }}</p>
    <p>{{ texte.frage }}</p>
    <fieldset v-for="f in kasten" :key="f.id" class="wku-fach">
      <legend>{{ f.name }}</legend>
      <div class="wku-werkzeuge">
        <label v-for="w in f.werkzeuge" :key="w.id" class="wku-werkzeug" :class="{ 'wku-gewaehlt': gewaehlt === w.id }">
          <input type="radio" :name="name" :checked="gewaehlt === w.id" @change="waehle(w.id)" />
          <span aria-hidden="true">{{ w.zeichen }}</span> {{ w.name }}
        </label>
      </div>
    </fieldset>
  </div>
</template>

<style scoped>
.wku-auftrag {
  font-weight: 700;
}
.wku-fach {
  margin: 0.5rem 0;
  padding: 0.4rem 0.75rem;
  border: 2px solid var(--page-border);
  border-radius: 0.5rem;
  min-width: 0;
}
.wku-werkzeuge {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.wku-werkzeug {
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
.wku-gewaehlt {
  border: 3px solid var(--page-accent);
  font-weight: 700;
}
.wku-werkzeug:focus-within {
  outline: 3px solid var(--page-text);
  outline-offset: 2px;
}
</style>
