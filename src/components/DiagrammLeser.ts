// Diagramme aus Daten: Aufgaben für DiagrammLeser.vue, Werte für DiagrammAnzeige.vue. Zuerst gebaut in
// lernapps/deutsch-lesestrategien (E12, lernapps/apps#1487). Die Themen sind Daten (src/data/diagramm-themen.yaml).

import { fuellen, mischen, zufall } from "./Zufall.ts";

export interface Thema {
  /** @verbatim */
  id: string;
  titel: string;
  spalte: string;
  zaehlt: string;
  kategorien: string[];
  nichts: string[];
}

export interface Daten {
  titel: string;
  spalte: string;
  zaehlt: string;
  kategorien: string[];
  werte: number[];
}

export type Art = "tabelle" | "saeulen" | "balken" | "kreis" | "beides";
export type Frage = "wert" | "groesster" | "kleinster" | "unterschied" | "anteil" | "aussage";

export interface Texte {
  /** Fragen mit {a}, {b}, {zaehlt}. */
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
  /** Meldungen bei falscher Antwort. */
  wertFalsch: string;
  unterschiedFalsch: string;
  extremFalsch: string;
  anteilFalsch: string;
  aussageFalsch: string;
}

export interface Props {
  themen: Thema[];
  art: Art;
  /** Die Fragearten dieser Übung, durch Komma getrennt. @verbatim */
  fragen: string;
  texte: Texte;
}

export interface Option {
  id: string;
  text: string;
}

export interface Task {
  thema: string;
  art: Art;
  frage: Frage;
  daten: Daten;
  text: string;
  /** Leer bei Zahlen-Antworten. */
  optionen: Option[];
  richtig: string;
  /** Die Gruppe, nach der bei „wert“ gefragt ist. */
  a?: string | undefined;
}

export type Answer = string;

/** Die Anteile (in Prozent) einer Kreisaufgabe: nie so, dass zwei Stücke gleich groß aussehen und verschieden heißen. */
const KREISE = [
  [50, 30, 20],
  [25, 45, 30],
  [60, 25, 15],
  [50, 25, 25],
  [70, 20, 10],
  [25, 25, 50],
  [45, 30, 25],
  [65, 20, 15],
];

export function daten(thema: Thema, art: Art, next: () => number): Daten {
  if (art === "kreis") {
    const anteile = KREISE[Math.floor(next() * KREISE.length)] as number[];
    return {
      titel: thema.titel,
      spalte: thema.spalte,
      zaehlt: "Prozent",
      kategorien: mischen(thema.kategorien, next).slice(0, anteile.length),
      werte: anteile,
    };
  }
  // Ganze Vielfache von 2 bis 24, alle verschieden: jeder Wert liegt auf einer Linie der Achse.
  const werte = mischen(
    Array.from({ length: 12 }, (_, i) => (i + 1) * 2),
    next,
  ).slice(0, thema.kategorien.length);
  return { titel: thema.titel, spalte: thema.spalte, zaehlt: thema.zaehlt, kategorien: [...thema.kategorien], werte };
}

const zahlOderText = (v: number) => String(v);

/** Welcher Satz über einen Anteil gilt. */
export function anteilArt(prozent: number): "viertel" | "haelfte" | "mehr" | "weniger" | "zwischen" {
  if (prozent === 50) return "haelfte";
  if (prozent === 25) return "viertel";
  if (prozent >= 60) return "mehr";
  if (prozent <= 15) return "weniger";
  return "zwischen";
}

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  const fragen = props.fragen.split(",").map((s) => s.trim()) as Frage[];
  const frage = fragen[(Math.max(seed, 1) - 1) % fragen.length] as Frage;
  const thema = props.themen[Math.floor(next() * props.themen.length)] as Thema;
  const d = daten(thema, props.art, next);
  const t = props.texte;
  const kat = (i: number) => d.kategorien[i] as string;
  const reihe = mischen(
    d.kategorien.map((_, i) => i),
    next,
  );
  const a = reihe[0] as number;
  const b = reihe[1] as number;
  const basis = { thema: thema.id, art: props.art, frage, daten: d };
  const werte = (x: Record<string, string>) => fuellen(t[frage], x);
  const vars = { a: kat(a), b: kat(b), zaehlt: d.zaehlt };
  if (frage === "wert") {
    return { ...basis, a: kat(a), text: werte(vars), optionen: [], richtig: zahlOderText(d.werte[a] as number) };
  }
  if (frage === "unterschied") {
    const [hoch, tief] = (d.werte[a] as number) > (d.werte[b] as number) ? [a, b] : [b, a];
    return {
      ...basis,
      text: fuellen(t.unterschied, { ...vars, a: kat(hoch), b: kat(tief) }),
      optionen: [],
      richtig: zahlOderText((d.werte[hoch] as number) - (d.werte[tief] as number)),
    };
  }
  if (frage === "groesster" || frage === "kleinster") {
    const ziel = frage === "groesster" ? Math.max(...d.werte) : Math.min(...d.werte);
    const optionen = d.kategorien.map((k) => ({ id: k, text: k }));
    return { ...basis, text: werte(vars), optionen, richtig: kat(d.werte.indexOf(ziel)) };
  }
  if (frage === "anteil") {
    // Nur Stücke, die genau einem der vier Sätze entsprechen.
    const moeglich = reihe.filter((i) => anteilArt(d.werte[i] as number) !== "zwischen");
    // Erst eine der vorkommenden Arten ziehen, sonst überwiegt „ein Viertel“.
    const arten = [...new Set(moeglich.map((i) => anteilArt(d.werte[i] as number)))];
    const gesucht = arten[Math.floor(next() * arten.length)];
    const i = moeglich.find((x) => anteilArt(d.werte[x] as number) === gesucht) ?? a;
    const namen = { haelfte: t.haelfte, viertel: t.viertel, mehr: t.mehrAlsHaelfte, weniger: t.wenigerAlsViertel };
    return {
      ...basis,
      text: fuellen(t.anteil, { a: kat(i), zaehlt: d.zaehlt, b: "" }),
      optionen: Object.entries(namen).map(([id, text]) => ({ id, text })),
      richtig: anteilArt(d.werte[i] as number),
    };
  }
  // aussage: stimmt, stimmt nicht oder dazu sagt das Diagramm nichts
  const wahl = Math.floor(next() * 3);
  // Zwei Gruppen mit verschiedenen Werten: bei gleichen wäre keiner der beiden Sätze wahr.
  // Im Kreis ohne Zahlen nur deutlich verschieden große Stücke vergleichen.
  const abstand = props.art === "kreis" ? 15 : 1;
  const passt = (i: number) => Math.abs((d.werte[i] as number) - (d.werte[a] as number)) >= abstand;
  const c = reihe.find(passt) ?? b;
  const [hoch, tief] = (d.werte[a] as number) > (d.werte[c] as number) ? [a, c] : [c, a];
  // Derselbe Vergleich mal mit „mehr“, mal mit „weniger“, damit die Satzform die Antwort nicht verrät.
  const andersherum = next() < 0.5;
  const vergleich = (x: number, y: number) =>
    andersherum
      ? `Bei „${kat(y)}“ sind es weniger als bei „${kat(x)}“.`
      : `Bei „${kat(x)}“ sind es mehr als bei „${kat(y)}“.`;
  const satz =
    wahl === 2
      ? (thema.nichts[Math.floor(next() * thema.nichts.length)] as string)
      : wahl === 0
        ? vergleich(hoch, tief)
        : vergleich(tief, hoch);
  return {
    ...basis,
    text: fuellen(t.aussage, { a: satz, b: "", zaehlt: d.zaehlt }),
    optionen: [
      { id: "stimmt", text: t.stimmt },
      { id: "falsch", text: t.stimmtNicht },
      { id: "nichts", text: t.nichts },
    ],
    richtig: (["stimmt", "falsch", "nichts"] as const)[wahl] as string,
  };
}

/** Eine eingetippte Zahl, mit Komma oder Punkt und Leerzeichen am Rand. */
/** Eine Zahl mit angehängter Einheit („8 Stimmen“) zählt wie die Zahl. */
export const gelesen = (s: string) =>
  Number(
    s
      .trim()
      .replace(",", ".")
      .replace(/(?<=\d)\s*\p{L}+\.?$/u, ""),
  );

export function check(task: Task, answer: Answer | undefined): boolean {
  if (answer === undefined || answer.trim() === "") return false;
  if (task.optionen.length === 0) return gelesen(answer) === Number(task.richtig);
  return answer === task.richtig;
}

export function solution(task: Task): Answer {
  return task.richtig;
}

export function wrong(task: Task): Answer {
  if (task.optionen.length === 0) return String(Number(task.richtig) + 1);
  return task.optionen.find((o) => o.id !== task.richtig)?.id ?? "";
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined) return undefined;
  const t = props.texte;
  if (task.frage === "wert") return fuellen(t.wertFalsch, { a: task.a ?? "", eingabe: answer });
  if (task.frage === "unterschied") return t.unterschiedFalsch;
  if (task.frage === "groesster" || task.frage === "kleinster") return t.extremFalsch;
  if (task.frage === "anteil") return t.anteilFalsch;
  return t.aussageFalsch;
}

export function unanswered(props: Props, _lang?: string): string {
  return props.texte.unbeantwortet;
}

/** Die Werte als Liste, für die Fassung ohne JavaScript. */
export const alsText = (d: Daten) =>
  [`**${d.titel}**`, "", ...d.kategorien.map((k, i) => `- ${k}: ${d.werte[i]} ${d.zaehlt}`)].join("\n");

export function describe(task: Task, _props: Props, _lang?: string): { task: string; solution: string } {
  const loesung = task.optionen.find((o) => o.id === task.richtig)?.text ?? task.richtig;
  return { task: `${task.text}\n\n${alsText(task.daten)}`, solution: loesung };
}

export const about = {
  task: "Eine Tabelle oder ein Diagramm mit ausgedachten Zahlen und eine Frage dazu. Das Kind tippt eine Zahl ein oder wählt eine Antwort und drückt „Prüfen“.",
  answer: "Eine Zahl oder eine Auswahl.",
  correct: "Richtig, wenn die Antwort zu den Daten passt.",
  mistakes: ["Den Wert einer anderen Säule abgelesen.", "Das Diagramm sagt etwas, was es nicht zeigt."],
};
