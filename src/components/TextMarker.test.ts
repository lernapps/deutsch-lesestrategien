import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import texteRoh from "../data/markiertexte.yaml?raw";
import {
  alleWoerter,
  check,
  describe,
  generate,
  reason,
  solution,
  textVon,
  wrong,
  type Answer,
  type Modus,
  type Props,
  type Text,
} from "./TextMarker.ts";

const texte = parse(texteRoh) as Text[];
const meldungen = {
  unbeantwortet: "Los.",
  zuviel: "ZUVIEL {zahl} {max}",
  verneinung: "VERNEINUNG {satz}",
  fehlt: "FEHLT {n} in {satz}",
  unnoetig: "UNNOETIG {wort}",
  anzahl: "ANZAHL {m}",
  grenze: "GRENZE {satz}",
  titel: "TITEL {k} {hinweis}",
};
const beschriftung = {
  woerter: "Markiere.",
  gliedern: "Schneide {m}.",
  alles: "Alles {m}.",
  schnitt: "Nach {satz}",
  abschnitt: "Abschnitt {k}",
  loesungWoerter: "Wörter:",
  loesungSchnitte: "Schnitte:",
  loesungTitel: "Titel:",
};
const props = (auswahl: string, modus: Modus): Props => ({ texte, auswahl, modus, meldungen, beschriftung });

const mitWoertern = texte.filter((t) => alleWoerter(t).some((w) => w.art === "pflicht"));
const mitGrenzen = texte.filter((t) => (t.grenzen?.length ?? 0) > 0);

test("Daten: Pflichtwörter sind wenige, Grenzen und Überschriften passen zusammen", () => {
  expect(new Set(texte.map((t) => t.id)).size).toBe(texte.length);
  for (const t of mitWoertern) {
    const alle = alleWoerter(t);
    const pflicht = alle.filter((w) => w.art === "pflicht").length;
    expect(pflicht, t.id).toBeGreaterThanOrEqual(3);
    expect(pflicht / alle.length, t.id).toBeLessThan(0.3);
  }
  for (const t of mitGrenzen) {
    expect(t.abschnitte?.length, t.id).toBe(t.grenzen!.length + 1);
    for (const g of t.grenzen!) expect(g.nach, t.id).toBeLessThan(t.saetze.length);
    for (const a of t.abschnitte!) {
      expect(a.falsch.length, t.id).toBe(2);
      expect(a.falsch.map((f) => f.text)).not.toContain(a.titel);
    }
  }
});

test("viele Startwerte je Modus: Lösung richtig, falsche Antwort falsch, Meldung da", () => {
  const faelle: [string, Modus][] = [
    ...mitWoertern.map((t): [string, Modus] => [t.id, "woerter"]),
    ...mitGrenzen.map((t): [string, Modus] => [t.id, "gliedern"]),
    ...mitGrenzen.filter((t) => mitWoertern.includes(t)).map((t): [string, Modus] => [t.id, "alles"]),
  ];
  for (const [id, modus] of faelle) {
    const p = props(id, modus);
    for (let seed = 1; seed <= 50; seed++) {
      const task = generate(seed, p);
      expect(check(task, solution(task)), `${id} ${modus}`).toBe(true);
      expect(check(task, wrong(task)), `${id} ${modus}`).toBe(false);
      expect(reason(task, wrong(task), p), `${id} ${modus}`).toBeTruthy();
      expect(describe(task, p).solution.length).toBeGreaterThan(0);
    }
  }
});

test("Markieren: erlaubte Wörter zählen nicht gegen die Lösung, ein weiteres geht noch, alles markiert nicht", () => {
  const p = props("igel", "woerter");
  const task = generate(1, p);
  const alle = alleWoerter(textVon(p, "igel"));
  const pflicht = alle.filter((w) => w.art === "pflicht").map((w) => w.id);
  const erlaubt = alle.filter((w) => w.art === "erlaubt").map((w) => w.id);
  const sonst = alle.filter((w) => w.art === "").map((w) => w.id);
  const antwort = (woerter: string[]): Answer => ({ woerter, schnitte: [], titel: [] });
  expect(check(task, antwort([...pflicht, ...erlaubt.slice(0, 2)]))).toBe(true);
  // alles Erlaubte auf einmal ist zu viel: dann hebt nichts mehr hervor
  expect(check(task, antwort([...pflicht, ...erlaubt, ...sonst]))).toBe(false);
  expect(check(task, antwort([...pflicht, sonst[0]!]))).toBe(true);
  expect(check(task, antwort([...pflicht, sonst[0]!, sonst[1]!]))).toBe(false);
  expect(reason(task, antwort([...pflicht, sonst[0]!, sonst[1]!]), p)).toContain("UNNOETIG");
  expect(check(task, antwort(alle.map((w) => w.id)))).toBe(false);
  expect(reason(task, antwort(alle.map((w) => w.id)), p)).toContain("ZUVIEL");
  expect(reason(task, antwort(pflicht.slice(1)), p)).toContain("FEHLT 1");
});

test("ein fehlendes „nicht“ hat eine eigene Meldung", () => {
  const p = props("fledermaus", "woerter");
  const task = generate(1, p);
  const alle = alleWoerter(textVon(p, "fledermaus"));
  const ohne = alle.filter((w) => w.art === "pflicht" && !w.text.startsWith("nicht")).map((w) => w.id);
  expect(reason(task, { woerter: ohne, schnitte: [], titel: [] }, p)).toContain("VERNEINUNG");
});
