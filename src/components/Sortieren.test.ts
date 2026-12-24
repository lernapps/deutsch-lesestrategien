// Herkunft: lernapps/deutsch-schreiben-planen-beschreiben (E10), Commit b8595fc, gleiche Datei; unverändert.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import raw from "../data/sortieren.yaml?raw";
import { check, describe, generate, reason, solution, wrong, type Props } from "./Sortieren.ts";

const runden = parse(raw) as Props["runden"];
const texte: Props["texte"] = {
  karte: "Wohin?",
  falsch: "„{karte}“ passt nicht zu {gewaehlt}. {hinweis}",
  unbeantwortet: "Wähle.",
  grenzfall: "Grenzfälle",
};

test("Daten: jede Karte kennt ihr Fach, jede Runde hat Grenzfälle, Kennungen sind eindeutig", () => {
  for (const r of runden) {
    const faecher = r.faecher.map((f) => f.id);
    expect(r.karten.every((k) => faecher.includes(k.fach))).toBe(true);
    expect(r.karten.some((k) => k.grenzfall !== undefined)).toBe(true);
    expect(new Set(r.karten.map((k) => k.id)).size).toBe(r.karten.length);
  }
});

test("viele Startwerte: Grenzfall und jedes Fach dabei, Lösung richtig, falsch falsch", () => {
  for (const r of runden) {
    const props: Props = { runden, auswahl: r.id, anzahl: 6, texte };
    for (let seed = 1; seed <= 200; seed++) {
      const task = generate(seed, props);
      const karten = task.karten.map((id) => r.karten.find((k) => k.id === id)!);
      expect(karten.some((k) => k.grenzfall !== undefined)).toBe(true);
      expect(new Set(karten.map((k) => k.fach)).size).toBe(Math.min(r.faecher.length, karten.length));
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(reason(task, wrong(task), props)).toMatch(/passt nicht/);
      expect(describe(task, props).solution).toContain("→");
    }
  }
});
