<!-- Lese-Werkzeugkasten, Anzeige. Zuerst gebaut in lernapps/deutsch-lesestrategien (E12, lernapps/apps#1487). Wer kopiert, nennt diese Herkunft. -->
<script setup lang="ts">
// Zeigt die Fächer des Lese-Werkzeugkastens mit den Werkzeugen, die bis zum Stand (Kapitelnummer) gesammelt sind. Die
// Werkzeuge des aktuellen Stands tragen den Vermerk „neu“ (Text, nicht nur Farbe).
import { computed } from "vue";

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
  /** Die Fächer in der Reihenfolge des Kastens. */
  faecher: {
    /** @verbatim */
    id: string;
    name: string;
  }[];
  /** Bis zu diesem Kapitel sind die Werkzeuge gesammelt. */
  stand: number;
  neu: string;
  /** Kennungen der Werkzeuge, die diese Seite neu übt, durch Komma getrennt. @verbatim */
  diese?: string;
  /** Vor dem Zweck eines Werkzeugs, z. B. „Hilft dir,“. */
  hilft: string;
}>();

const neue = computed(() => new Set((props.diese ?? "").split(",").map((s) => s.trim())));

const kasten = computed(() =>
  props.faecher
    .map((f) => ({ ...f, werkzeuge: props.werkzeuge.filter((w) => w.fach === f.id && w.ab <= props.stand) }))
    .filter((f) => f.werkzeuge.length > 0),
);
</script>

<template>
  <div class="werkzeugkasten">
    <div v-for="f in kasten" :key="f.id" class="wk-fach">
      <p class="wk-fachname">{{ f.name }}</p>
      <ul class="wk-liste">
        <li v-for="w in f.werkzeuge" :key="w.id" :class="{ 'wk-neu': neue.has(w.id) }">
          <span aria-hidden="true">{{ w.zeichen }}</span> <strong>{{ w.name }}</strong>
          <span v-if="neue.has(w.id)" class="wk-marke">{{ neu }}</span>
          <br />{{ hilft }} {{ w.wozu }}.
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.werkzeugkasten {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.wk-fach {
  flex: 1 1 14rem;
  border: 2px solid var(--page-border);
  border-radius: 0.5rem;
  padding: 0.5rem 0.75rem;
  background: var(--page-surface);
}
.wk-fachname {
  margin: 0;
  font-weight: 700;
  border-bottom: 2px solid var(--page-border);
}
.wk-liste {
  list-style: none;
  margin: 0;
  padding: 0;
}
.wk-liste li {
  margin: 0.5rem 0 0;
  padding-left: 0.4rem;
  border-left: 3px solid transparent;
}
.wk-liste li.wk-neu {
  border-left-color: var(--page-accent);
}
.wk-marke {
  font-size: 0.85em;
  border: 1px solid var(--page-accent);
  border-radius: 0.3rem;
  padding: 0 0.3rem;
}
</style>
