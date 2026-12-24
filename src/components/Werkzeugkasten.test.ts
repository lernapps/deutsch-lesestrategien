import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import auftraegeRoh from "../data/leseauftraege.yaml?raw";
import faecherRoh from "../data/faecher.yaml?raw";
import werkzeugeRoh from "../data/werkzeuge.yaml?raw";
import { check, describe, generate, imKasten, reason, solution, vorrat, wrong, type Props } from "./Werkzeugkasten.ts";

const props = (stand: number): Props => ({
  werkzeuge: parse(werkzeugeRoh),
  faecher: parse(faecherRoh),
  auftraege: parse(auftraegeRoh),
  stand,
  texte: { frage: "Welches?", falsch: "{gewaehlt} hilft, {wozu}. {hinweis}", unbeantwortet: "Wähle." },
});

test("Daten: jeder Auftrag nennt ein Werkzeug, jedes Werkzeug ein Fach, Kennungen eindeutig", () => {
  const p = props(6);
  const werkzeuge = new Set(p.werkzeuge.map((w) => w.id));
  expect(werkzeuge.size).toBe(p.werkzeuge.length);
  expect(p.werkzeuge.every((w) => p.faecher.some((f) => f.id === w.fach))).toBe(true);
  expect(p.auftraege.every((a) => werkzeuge.has(a.werkzeug))).toBe(true);
  expect(new Set(p.auftraege.map((a) => a.id)).size).toBe(p.auftraege.length);
});

test("viele Startwerte: nur Werkzeuge aus dem Kasten, immer gleich viele, Lösung richtig, falsch falsch", () => {
  for (const stand of [1, 2, 3, 4, 5, 6]) {
    const p = props(stand);
    if (vorrat(p).length === 0) continue;
    for (let seed = 1; seed <= 200; seed++) {
      const task = generate(seed, p);
      expect(imKasten(p).map((w) => w.id)).toContain(task.richtig);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(describe(task, p).solution.length).toBeGreaterThan(0);
    }
  }
});

test("jede zweite Aufgabe übt ein Werkzeug des Standes, die Meldung nennt das gewählte und verrät nicht das richtige", () => {
  const p = props(2);
  const neu = new Set(["marker", "schere"]);
  for (let seed = 1; seed <= 100; seed += 2) expect(neu.has(generate(seed, p).richtig)).toBe(true);
  const task = generate(1, p);
  const falsch = imKasten(p).find((w) => w.id !== task.richtig)!;
  const meldung = reason(task, falsch.id, p)!;
  expect(meldung).toContain(falsch.name);
  expect(meldung).not.toContain(p.werkzeuge.find((w) => w.id === task.richtig)!.name);
});

test("die Aufträge verraten das Werkzeug nicht im Wortlaut", () => {
  const p = props(6);
  for (const a of p.auftraege) {
    const w = p.werkzeuge.find((x) => x.id === a.werkzeug)!;
    expect(a.auftrag.toLowerCase(), a.id).not.toContain(w.name.toLowerCase());
    expect(a.hinweis.toLowerCase(), a.id).not.toContain(w.name.toLowerCase());
  }
});
