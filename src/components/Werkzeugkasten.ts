// Lese-Werkzeugkasten, Übung. Zuerst gebaut in lernapps/deutsch-lesestrategien (E12, lernapps/apps#1487). Wer kopiert,
// nennt diese Herkunft; Werkzeuge, Leseaufträge und Texte sind Daten.
//
// Eine Aufgabe ist ein Leseauftrag. Das Kind wählt das Werkzeug aus dem Kasten (mit dem Werkzeug ist das Fach gewählt).
// Zur Wahl stehen alle Werkzeuge, die bis zum Stand gesammelt sind, also bei jeder Aufgabe einer Übung gleich viele.

import { fuellen, mischen, zufall } from "./Zufall.ts";

export interface Werkzeug {
  /** @verbatim */
  id: string;
  /** @verbatim */
  fach: string;
  name: string;
  zeichen: string;
  wozu: string;
  ab: number;
}

export interface Auftrag {
  /** @verbatim */
  id: string;
  auftrag: string;
  /** Kennung des passenden Werkzeugs. @verbatim */
  werkzeug: string;
  /** Die Frage, die hilft, ohne das Werkzeug zu nennen. */
  hinweis: string;
}

export interface Texte {
  frage: string;
  /** Mit {gewaehlt}, {wozu}, {hinweis}. */
  falsch: string;
  unbeantwortet: string;
}

export interface Props {
  werkzeuge: Werkzeug[];
  faecher: { id: string; name: string }[];
  auftraege: Auftrag[];
  stand: number;
  texte: Texte;
}

export interface Task {
  auftrag: string;
  text: string;
  richtig: string;
}

export type Answer = string;

/** Die Werkzeuge, die bis zum Stand im Kasten liegen. */
export const imKasten = (props: Props) => props.werkzeuge.filter((w) => w.ab <= props.stand);

/** Die Aufträge, deren Werkzeug im Kasten liegt. */
export function vorrat(props: Props): Auftrag[] {
  const da = new Set(imKasten(props).map((w) => w.id));
  return props.auftraege.filter((a) => da.has(a.werkzeug));
}

export function generate(seed: number, props: Props): Task {
  const alle = vorrat(props);
  const neue = new Set(props.werkzeuge.filter((w) => w.ab === props.stand).map((w) => w.id));
  const frisch = alle.filter((a) => neue.has(a.werkzeug));
  // Jede zweite Aufgabe übt ein Werkzeug dieses Kapitels.
  const pool = seed % 2 === 1 && frisch.length > 0 ? frisch : alle;
  const a = mischen(pool, zufall(seed))[0] as Auftrag;
  return { auftrag: a.id, text: a.auftrag, richtig: a.werkzeug };
}

export function check(task: Task, answer: Answer | undefined): boolean {
  return answer === task.richtig;
}

export function solution(task: Task): Answer {
  return task.richtig;
}

export function wrong(task: Task): Answer {
  return `nicht-${task.richtig}`;
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined) return undefined;
  const gewaehlt = props.werkzeuge.find((w) => w.id === answer);
  const hinweis = props.auftraege.find((a) => a.id === task.auftrag)?.hinweis ?? "";
  return fuellen(props.texte.falsch, {
    gewaehlt: gewaehlt?.name ?? "",
    wozu: gewaehlt?.wozu ?? "",
    hinweis,
  });
}

export function unanswered(props: Props, _lang?: string): string {
  return props.texte.unbeantwortet;
}

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const liste = imKasten(props)
    .map((w) => `- ${w.name}`)
    .join("\n");
  return {
    task: `${props.texte.frage}\n\n${task.text}\n\n${liste}`,
    solution: props.werkzeuge.find((w) => w.id === task.richtig)?.name ?? "",
  };
}

export const about = {
  task: "Ein Leseauftrag steht da. Darunter liegt der Lese-Werkzeugkasten mit Werkzeugen in Fächern. Das Kind wählt das Werkzeug, das zum Auftrag passt, und drückt „Prüfen“.",
  answer: "Ein Werkzeug aus dem Kasten.",
  correct: "Richtig, wenn das Werkzeug zum Leseauftrag passt.",
  mistakes: ["Ein Werkzeug gewählt, das beim Lesen zu einem anderen Zweck dient."],
};
