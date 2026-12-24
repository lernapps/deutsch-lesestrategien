<!-- Zeichnet Tabelle, Säulen-, Balken- oder Kreisdiagramm als SVG. Zuerst gebaut in lernapps/deutsch-lesestrategien (E12). -->
<script setup lang="ts">
// Eine Tabelle steht sichtbar da; zu jedem Diagramm gibt es dieselben Zahlen als Tabelle für Vorleseprogramme. Die
// Kreisstücke unterscheiden sich durch Muster und Namen, nicht nur durch Farbe.
import { computed, useId } from "vue";

const props = defineProps<{
  art: "tabelle" | "saeulen" | "balken" | "kreis" | "beides";
  titel: string;
  zaehlt: string;
  kategorien: string[];
  werte: number[];
  kategorie: string;
}>();

const id = useId();
const hoechstens = computed(() => Math.max(24, ...props.werte));
const achse = computed(() => Array.from({ length: Math.floor(hoechstens.value / 2) + 1 }, (_, i) => i * 2));
const linien = computed(() => Array.from({ length: Math.floor(hoechstens.value / 2) + 1 }, (_, i) => i * 2));

const BREITE = 320;
const hoehe = 220;
const y = (v: number) => 10 + (hoehe - 20) * (1 - v / hoechstens.value);
const balkenBreite = computed(() => 260 / props.werte.length);
const x = (v: number) => 90 + 200 * (v / hoechstens.value);

const stuecke = computed(() => {
  let start = -Math.PI / 2;
  const summe = props.werte.reduce((a, b) => a + b, 0);
  return props.werte.map((v, i) => {
    const ende = start + (v / summe) * 2 * Math.PI;
    const p = (w: number, r = 90) => `${(100 + r * Math.cos(w)).toFixed(2)} ${(100 + r * Math.sin(w)).toFixed(2)}`;
    const pfad = `M 100 100 L ${p(start)} A 90 90 0 ${ende - start > Math.PI ? 1 : 0} 1 ${p(ende)} Z`;
    const mitte = (start + ende) / 2;
    start = ende;
    return { pfad, buchstabe: "ABCD"[i] as string, lx: 100 + 55 * Math.cos(mitte), ly: 100 + 55 * Math.sin(mitte) };
  });
});
</script>

<template>
  <figure class="diagramm">
    <figcaption>{{ titel }}</figcaption>
    <table v-if="art === 'tabelle' || art === 'beides'" class="dg-tabelle">
      <thead>
        <tr>
          <th scope="col">{{ kategorie }}</th>
          <th scope="col">{{ zaehlt }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(k, i) in kategorien" :key="k">
          <th scope="row">{{ k }}</th>
          <td>{{ werte[i] }}</td>
        </tr>
      </tbody>
    </table>
    <svg v-if="art === 'saeulen' || art === 'beides'" :viewBox="`0 -16 ${BREITE} ${hoehe + 56}`" aria-hidden="true">
      <text x="2" y="-2" class="dg-achsentext">{{ zaehlt }}</text>
      <line v-for="v in linien" :key="v" x1="34" x2="314" :y1="y(v) + 8" :y2="y(v) + 8" class="dg-linie" />
      <text v-for="v in achse" :key="v" x="30" :y="y(v) + 12" class="dg-zahl" text-anchor="end">{{ v }}</text>
      <g v-for="(k, i) in kategorien" :key="k">
        <rect
          :x="40 + i * balkenBreite + 8"
          :y="y(werte[i] ?? 0) + 8"
          :width="balkenBreite - 16"
          :height="y(0) - y(werte[i] ?? 0)"
          class="dg-saeule"
        />
        <text :x="40 + i * balkenBreite + balkenBreite / 2" :y="hoehe + 20" class="dg-name" text-anchor="middle">
          {{ k }}
        </text>
      </g>
    </svg>
    <svg v-else-if="art === 'balken'" :viewBox="`0 0 ${BREITE} ${kategorien.length * 40 + 50}`" aria-hidden="true">
      <line v-for="v in linien" :key="v" :x1="x(v)" :x2="x(v)" y1="0" :y2="kategorien.length * 40" class="dg-linie" />
      <text
        v-for="v in achse.filter((a) => a % 4 === 0)"
        :key="v"
        :x="x(v)"
        :y="kategorien.length * 40 + 16"
        class="dg-zahl"
        text-anchor="middle"
      >
        {{ v }}
      </text>
      <text x="190" :y="kategorien.length * 40 + 36" class="dg-achsentext" text-anchor="middle">{{ zaehlt }}</text>
      <g v-for="(k, i) in kategorien" :key="k">
        <rect x="90" :y="i * 40 + 8" :width="x(werte[i] ?? 0) - 90" height="24" class="dg-saeule" />
        <text x="86" :y="i * 40 + 25" class="dg-name" text-anchor="end">{{ k }}</text>
      </g>
    </svg>
    <div v-else-if="art === 'kreis'" class="dg-kreis">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <pattern :id="`${id}-1`" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="8" height="8" class="dg-grund" />
            <line x1="0" y1="0" x2="0" y2="8" class="dg-muster" />
          </pattern>
          <pattern :id="`${id}-2`" width="9" height="9" patternUnits="userSpaceOnUse">
            <rect width="9" height="9" class="dg-grund" />
            <circle cx="4" cy="4" r="2" class="dg-punkt" />
          </pattern>
          <pattern :id="`${id}-3`" width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="8" height="8" class="dg-grund" />
            <line x1="0" y1="4" x2="8" y2="4" class="dg-muster" />
          </pattern>
        </defs>
        <g v-for="(s, i) in stuecke" :key="i">
          <path :d="s.pfad" :fill="i === 0 ? 'var(--page-accent)' : `url(#${id}-${i})`" class="dg-stueck" />
          <circle :cx="s.lx" :cy="s.ly" r="11" class="dg-kennung" />
          <text :x="s.lx" :y="s.ly + 5" text-anchor="middle" class="dg-name">{{ s.buchstabe }}</text>
        </g>
      </svg>
      <ul>
        <li v-for="(k, i) in kategorien" :key="k">
          <strong>{{ "ABCD"[i] }}</strong> {{ k }}
        </li>
      </ul>
    </div>
    <div v-if="art !== 'tabelle' && art !== 'beides'" class="dg-vorlesen">
      <table>
        <caption>
          {{
            titel
          }}
        </caption>
        <tbody>
          <tr v-for="(k, i) in kategorien" :key="k">
            <th scope="row">{{ k }}</th>
            <td>{{ werte[i] }} {{ zaehlt }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </figure>
</template>

<style scoped>
.diagramm {
  position: relative;
  margin: 0.5rem 0;
  min-width: 0;
}
.diagramm figcaption {
  font-weight: 700;
}
.diagramm > svg {
  width: 100%;
  max-width: 28rem;
  height: auto;
}
.dg-linie {
  stroke: var(--page-border);
  stroke-width: 1;
}
.dg-zahl,
.dg-name,
.dg-achsentext {
  fill: var(--page-text);
  font-size: 13px;
}
.dg-saeule {
  fill: var(--page-accent);
}
.dg-kreis {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
}
.dg-kreis svg {
  width: 12rem;
  height: 12rem;
}
.dg-kreis ul {
  list-style: none;
  padding: 0;
}
.dg-grund {
  fill: var(--page-surface);
}
.dg-muster {
  stroke: var(--page-text);
  stroke-width: 3;
}
.dg-punkt {
  fill: var(--page-text);
}
.dg-stueck {
  stroke: var(--page-text);
  stroke-width: 2;
}
.dg-kennung {
  fill: var(--page-surface);
  stroke: var(--page-text);
}
.dg-tabelle {
  border-collapse: collapse;
}
.dg-tabelle th,
.dg-tabelle td {
  border: 2px solid var(--page-border);
  padding: 0.3rem 0.75rem;
  text-align: left;
}
.dg-vorlesen {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
</style>
