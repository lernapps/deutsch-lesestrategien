// TextMarker: Schlüsselwörter markieren, Sinnabschnitte schneiden, Zwischenüberschriften wählen. Zuerst gebaut in
// lernapps/deutsch-lesestrategien (E12, lernapps/apps#1487). Die Texte mit Lösung sind Daten (src/data/markiertexte.yaml).
//
// Im Satz steht *Wort* für ein Pflichtwort und ~Wort~ für ein erlaubtes Wort. Die Sterne und Wellen sieht das Kind nicht.
// Ein Wort heißt "Satz:Wort" (beides ab 0). Ein Schnitt steht nach Satz n (ab 1).

import { fuellen, mischen, zufall } from "./Zufall.ts";

export interface Grenze {
  nach: number;
  /** Nachbarstellen, die auch gelten. */
  auch?: number[] | undefined;
}

export interface Abschnitt {
  titel: string;
  falsch: { text: string; hinweis: string }[];
}

export interface Text {
  /** @verbatim */
  id: string;
  titel: string;
  saetze: string[];
  grenzen?: Grenze[] | undefined;
  abschnitte?: Abschnitt[] | undefined;
}

export interface Meldungen {
  unbeantwortet: string;
  /** Zu viel markiert, mit {zahl} Markierungen und {max}. */
  zuviel: string;
  /** Ein „nicht“ oder „kein“ fehlt, mit {satz}. */
  verneinung: string;
  /** {n} Zahl der fehlenden Wörter, {satz} erster Satz mit Lücke. */
  fehlt: string;
  /** {wort} ein markiertes Wort, das den Sinn nicht trägt. */
  unnoetig: string;
  /** {m} Zahl der Schnitte. */
  anzahl: string;
  /** {satz} Satz, nach dem falsch geschnitten ist. */
  grenze: string;
  /** {k} Nummer des Abschnitts, {hinweis}. */
  titel: string;
}

export interface Beschriftung {
  /** Auftrag im Modus Wörter. */
  woerter: string;
  /** Auftrag im Modus Gliedern, mit {m}. */
  gliedern: string;
  /** Auftrag im Modus alles, mit {m}. */
  alles: string;
  schnitt: string;
  abschnitt: string;
  loesungWoerter: string;
  loesungSchnitte: string;
  loesungTitel: string;
}

export type Modus = "woerter" | "gliedern" | "alles";

export interface Props {
  texte: Text[];
  /** Die Texte dieser Übung, durch Komma getrennt. */
  auswahl: string;
  modus: Modus;
  meldungen: Meldungen;
  beschriftung: Beschriftung;
}

export interface Task {
  text: string;
  modus: Modus;
  /** Je Abschnitt die Überschriften zur Wahl, gemischt. */
  optionen: string[][];
}

export interface Answer {
  woerter: string[];
  schnitte: number[];
  titel: string[];
}

export interface Wort {
  id: string;
  text: string;
  art: "pflicht" | "erlaubt" | "";
}

/** Die Wörter eines Satzes, ohne die Zeichen der Lösung. */
export function woerter(satz: string, s: number): Wort[] {
  return satz
    .split(/\s+/)
    .filter(Boolean)
    .map((roh, w) => {
      const art = roh.includes("*") ? "pflicht" : roh.includes("~") ? "erlaubt" : "";
      return { id: `${s}:${w}`, text: roh.replace(/[*~]/g, ""), art };
    });
}

export const alleWoerter = (text: Text) => text.saetze.flatMap((satz, s) => woerter(satz, s));
/** Ein Wort ohne Satzzeichen, für Meldungen. */
export const nur = (wort: string) => wort.replace(/^[„‚(]+|[.,;:!?“‘)]+$/g, "");

export function textVon(props: Props, id: string): Text {
  return props.texte.find((t) => t.id === id) as Text;
}

export const schnittZahl = (text: Text) => text.grenzen?.length ?? 0;
export const braucht = (modus: Modus) => ({ woerter: modus !== "gliedern", gliedern: modus !== "woerter" });

function basis(seed: number, props: Props): Task {
  const ids = props.auswahl.split(",").map((s) => s.trim());
  const id = ids[(Math.max(seed, 1) - 1) % ids.length] as string;
  const text = textVon(props, id);
  const next = zufall(seed);
  const optionen = braucht(props.modus).gliedern
    ? (text.abschnitte ?? []).map((a) => mischen([a.titel, ...a.falsch.map((f) => f.text)], next))
    : [];
  return { text: id, modus: props.modus, optionen };
}

export function loesungVon(text: Text, modus: Modus): Answer {
  const teile = braucht(modus);
  return {
    woerter: teile.woerter ? alleWoerter(text).flatMap((w) => (w.art === "pflicht" ? [w.id] : [])) : [],
    schnitte: teile.gliedern ? (text.grenzen ?? []).map((g) => g.nach) : [],
    titel: teile.gliedern ? (text.abschnitte ?? []).map((a) => a.titel) : [],
  };
}

interface Befund {
  fehlend: Wort[];
  unnoetig: Wort[];
}

export function befund(text: Text, markiert: readonly string[]): Befund {
  const alle = alleWoerter(text);
  const m = new Set(markiert);
  return {
    fehlend: alle.filter((w) => w.art === "pflicht" && !m.has(w.id)),
    unnoetig: alle.filter((w) => w.art === "" && m.has(w.id)),
  };
}

/** Höchstens so viele Wörter außerhalb der Pflicht- und erlaubten Wörter gehen noch durch. */
export const SPIELRAUM = 1;

/** Mehr als so viele Markierungen hebt nichts mehr hervor, auch wenn jede für sich erlaubt ist. */
export const obergrenze = (pflicht: number) => pflicht + 4;

export function schnittePassen(text: Text, schnitte: readonly number[]): number | undefined {
  const sortiert = [...schnitte].sort((a, b) => a - b);
  const grenzen = text.grenzen ?? [];
  if (sortiert.length !== grenzen.length) return -1;
  const i = grenzen.findIndex((g, n) => sortiert[n] !== g.nach && !(g.auch ?? []).includes(sortiert[n] as number));
  return i < 0 ? undefined : (sortiert[i] as number);
}

// `check(task, answer)` bekommt keine Props. Darum legt `generate` die Lösung in die Aufgabe.
export interface Aufgabe extends Task {
  pflicht: string[];
  erlaubt: string[];
  grenzen: Grenze[];
  titel: string[];
}

export function generate(seed: number, props: Props): Aufgabe {
  const task = basis(seed, props);
  const text = textVon(props, task.text);
  const alle = alleWoerter(text);
  return {
    ...task,
    pflicht: alle.filter((w) => w.art === "pflicht").map((w) => w.id),
    erlaubt: alle.filter((w) => w.art === "erlaubt").map((w) => w.id),
    grenzen: text.grenzen ?? [],
    titel: (text.abschnitte ?? []).map((a) => a.titel),
  };
}

export function check(task: Aufgabe, answer: Answer | undefined): boolean {
  if (answer === undefined || answer === null) return false;
  const teile = braucht(task.modus);
  if (teile.woerter) {
    const markiert = new Set(answer.woerter);
    if (!task.pflicht.every((w) => markiert.has(w))) return false;
    const unnoetig = [...markiert].filter((w) => !task.pflicht.includes(w) && !task.erlaubt.includes(w));
    if (unnoetig.length > SPIELRAUM || markiert.size > obergrenze(task.pflicht.length)) return false;
  }
  if (teile.gliedern) {
    const s = [...answer.schnitte].sort((a, b) => a - b);
    if (s.length !== task.grenzen.length) return false;
    if (!task.grenzen.every((g, n) => s[n] === g.nach || (g.auch ?? []).includes(s[n] as number))) return false;
    if (!task.titel.every((t, n) => answer.titel[n] === t)) return false;
  }
  return true;
}

export function solution(task: Aufgabe): Answer {
  const teile = braucht(task.modus);
  return {
    woerter: teile.woerter ? [...task.pflicht] : [],
    schnitte: teile.gliedern ? task.grenzen.map((g) => g.nach) : [],
    titel: teile.gliedern ? [...task.titel] : [],
  };
}

export function wrong(task: Aufgabe): Answer {
  const a = solution(task);
  if (braucht(task.modus).woerter) return { ...a, woerter: a.woerter.slice(1) };
  return { ...a, titel: a.titel.map((t, n) => task.optionen[n]?.find((o) => o !== t) ?? "") };
}

export function reason(task: Aufgabe, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined || answer === null) return undefined;
  const text = textVon(props, task.text);
  const teile = braucht(task.modus);
  const m = props.meldungen;
  if (teile.woerter) {
    const { fehlend, unnoetig } = befund(text, answer.woerter);
    const pflicht = alleWoerter(text).filter((w) => w.art === "pflicht").length;
    if (unnoetig.length > Math.max(SPIELRAUM, 2) || answer.woerter.length > obergrenze(pflicht)) {
      return fuellen(m.zuviel, { zahl: answer.woerter.length, max: obergrenze(pflicht) });
    }
    const nein = fehlend.find((w) => /^(nicht|kein\w*)$/i.test(nur(w.text)));
    if (nein !== undefined) return fuellen(m.verneinung, { satz: Number(nein.id.split(":")[0]) + 1 });
    const erstes = fehlend[0];
    if (erstes !== undefined) {
      return fuellen(m.fehlt, { n: fehlend.length, satz: Number(erstes.id.split(":")[0]) + 1 });
    }
    if (unnoetig.length > SPIELRAUM) return fuellen(m.unnoetig, { wort: nur(unnoetig[0]?.text ?? "") });
  }
  if (teile.gliedern) {
    const stelle = schnittePassen(text, answer.schnitte);
    if (stelle === -1) return fuellen(m.anzahl, { m: task.grenzen.length });
    if (stelle !== undefined) return fuellen(m.grenze, { satz: stelle });
    const k = task.titel.findIndex((t, n) => answer.titel[n] !== t);
    if (k >= 0) {
      const hinweis = text.abschnitte?.[k]?.falsch.find((f) => f.text === answer.titel[k])?.hinweis ?? "";
      return fuellen(m.titel, { k: k + 1, hinweis });
    }
  }
  return undefined;
}

export function unanswered(props: Props, _lang?: string): string {
  return props.meldungen.unbeantwortet;
}

export function auftrag(task: Task, props: Props): string {
  const m = textVon(props, task.text).grenzen?.length ?? 0;
  return fuellen(props.beschriftung[task.modus], { m });
}

export function describe(task: Aufgabe, props: Props, _lang?: string): { task: string; solution: string } {
  const text = textVon(props, task.text);
  const zeilen = text.saetze
    .map(
      (s, n) =>
        `${n + 1}. ${woerter(s, n)
          .map((w) => w.text)
          .join(" ")}`,
    )
    .join("\n");
  const b = props.beschriftung;
  const teile = braucht(task.modus);
  const loesung: string[] = [];
  if (teile.woerter) {
    const w = alleWoerter(text).filter((x) => x.art === "pflicht");
    loesung.push(`${b.loesungWoerter} ${w.map((x) => nur(x.text)).join(", ")}`);
  }
  if (teile.gliedern) {
    loesung.push(`${b.loesungSchnitte} ${task.grenzen.map((g) => g.nach).join(", ")}`);
    loesung.push(`${b.loesungTitel} ${task.titel.join(" · ")}`);
  }
  return { task: `${auftrag(task, props)}\n\n**${text.titel}**\n\n${zeilen}`, solution: loesung.join("\n\n") };
}

export const about = {
  task: "Ein kurzer Text in Sätzen. Das Kind tippt Schlüsselwörter an, schneidet den Text zwischen Sätzen in Sinnabschnitte und wählt je Abschnitt eine Überschrift. Nichts ist vormarkiert. Dann drückt es „Prüfen“.",
  answer: "Die markierten Wörter, die Schnitte (nach welchem Satz) und je Abschnitt eine Überschrift.",
  correct:
    "Richtig, wenn alle Wörter markiert sind, die den Sinn tragen (höchstens ein weiteres), die Schnitte an passenden Stellen stehen und jede Überschrift zum ganzen Abschnitt passt.",
  mistakes: ["Fast alles markiert.", "Ein wichtiges Wort fehlt.", "Die Überschrift nennt nur eine Einzelheit."],
};
