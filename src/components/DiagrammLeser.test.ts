import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import themenRoh from "../data/diagramm-themen.yaml?raw";
import {
  anteilArt,
  check,
  describe,
  gelesen,
  generate,
  reason,
  solution,
  wrong,
  type Art,
  type Props,
  type Texte,
  type Thema,
} from "./DiagrammLeser.ts";

const themen = parse(themenRoh) as Thema[];
const texte = new Proxy({}, { get: (_, k) => `${String(k)} {a} {b}` }) as Texte;
const props = (art: Art, fragen: string): Props => ({ themen, art, fragen, texte });

test("viele Startwerte je Art und Frage: Werte verschieden und auf den Linien, Lösung richtig, falsch falsch", () => {
  const faelle: [Art, string][] = [
    ["tabelle", "wert,groesster,kleinster,unterschied"],
    ["saeulen", "wert,groesster,unterschied,aussage"],
    ["balken", "kleinster,wert"],
    ["kreis", "anteil,groesster,aussage"],
  ];
  for (const [art, fragen] of faelle) {
    for (let seed = 1; seed <= 300; seed++) {
      const task = generate(seed, props(art, fragen));
      expect(check(task, solution(task)), `${art} ${seed}`).toBe(true);
      expect(check(task, wrong(task)), `${art} ${seed}`).toBe(false);
      expect(reason(task, wrong(task), props(art, fragen))).toBeTruthy();
      expect(describe(task, props(art, fragen)).task).toContain(task.daten.titel);
      if (art !== "kreis") {
        expect(new Set(task.daten.werte).size).toBe(task.daten.werte.length);
        for (const w of task.daten.werte) expect(w % 2).toBe(0);
      } else expect(task.daten.werte.reduce((a, b) => a + b, 0)).toBe(100);
    }
  }
});

test("Anteil: die Frage gilt nur für Stücke, die einem der Sätze entsprechen, und alle Sätze kommen vor", () => {
  const gesehen = new Set<string>();
  for (let seed = 1; seed <= 300; seed++) {
    const task = generate(seed, props("kreis", "anteil"));
    expect(task.richtig).not.toBe("zwischen");
    gesehen.add(task.richtig);
  }
  expect([...gesehen].toSorted()).toEqual(["haelfte", "mehr", "viertel", "weniger"]);
  expect(anteilArt(40)).toBe("zwischen");
});

test("Aussagen: alle drei Antworten kommen vor; Zahlen dürfen mit Komma oder Leerzeichen kommen", () => {
  const gesehen = new Set<string>();
  for (let seed = 1; seed <= 100; seed++) gesehen.add(generate(seed, props("saeulen", "aussage")).richtig);
  expect([...gesehen].toSorted()).toEqual(["falsch", "nichts", "stimmt"]);
  const task = generate(1, props("tabelle", "wert"));
  expect(check(task, ` ${task.richtig} `)).toBe(true);
  expect(check(task, `${task.richtig},0`)).toBe(true);
});

test("Daten: vier Kategorien je Thema, jede Überschrift ist als ausgedacht gekennzeichnet", () => {
  for (const t of themen) {
    expect(t.kategorien.length).toBe(4);
    expect(t.titel).toContain("(ausgedacht)");
    expect(t.nichts.length).toBeGreaterThanOrEqual(2);
  }
});

test("die eingetippte Zahl wird mit Komma, Punkt und Leerzeichen gelesen", () => {
  expect(gelesen(" 12 ")).toBe(12);
  expect(gelesen("12,0")).toBe(12);
  expect(gelesen("8 Stimmen")).toBe(8);
  expect(Number.isNaN(gelesen("zwölf"))).toBe(true);
});

test("Kreis-Aussagen vergleichen nie zwei gleich große Stücke", () => {
  for (let seed = 1; seed <= 600; seed++) {
    const task = generate(seed, props("kreis", "aussage"));
    if (task.richtig === "nichts") continue;
    const satz = task.text.match(/„([^“]+)“.*„([^“]+)“/);
    if (satz === null) continue;
    const wert = (k: string) => task.daten.werte[task.daten.kategorien.indexOf(k)];
    expect(wert(satz[1] as string), String(seed)).not.toBe(wert(satz[2] as string));
  }
});
