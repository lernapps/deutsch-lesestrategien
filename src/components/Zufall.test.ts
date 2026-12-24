// Verteilung der richtigen Antwort über alle Einzelwahlfragen der App (Regeln des Epics, Nachtrag 5; Vorlage: E10,
// deutsch-schreiben-planen-beschreiben). Die Runtime mischt die Optionen je Frage fest nach der id.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import { choiceOrder } from "../../node_modules/@lernapps/app-templates/runtime/shared/questions/question.ts";

interface Block {
  type: string;
  id: string;
  options?: { text: string; correct?: boolean }[];
  blocks?: Block[];
}
const seiten = import.meta.glob("../*/*.yaml", { query: "?raw", import: "default", eager: true }) as Record<
  string,
  string
>;
const flach = (bloecke: Block[]): Block[] => bloecke.flatMap((b) => [b, ...flach(b.blocks ?? [])]);
const fragen = Object.entries(seiten)
  .filter(([pfad]) => !pfad.startsWith("../data/"))
  .flatMap(([, raw]) => flach((parse(raw) as { blocks?: Block[] }).blocks ?? []))
  .filter((b) => b.type === "single-choice");

test("jede Einzelwahlfrage hat vier Optionen und genau eine richtige", () => {
  expect(fragen.length).toBeGreaterThan(0);
  for (const f of fragen) {
    expect(f.options?.length, f.id).toBe(4);
    expect(f.options?.filter((o) => o.correct).length, f.id).toBe(1);
  }
});

test("die richtige Option steht an jeder Stelle, keine überwiegt", () => {
  const stellen = [0, 0, 0, 0];
  for (const f of fragen) {
    const richtig = f.options!.findIndex((o) => o.correct);
    stellen[choiceOrder(4, f.id).indexOf(richtig)]! += 1;
  }
  console.log("Stellen der richtigen Antwort:", stellen.join(" "), "von", fragen.length);
  if (fragen.length < 12) return;
  for (const n of stellen) {
    expect(n).toBeGreaterThanOrEqual(Math.floor(fragen.length * 0.12));
    expect(n).toBeLessThanOrEqual(Math.ceil(fragen.length * 0.4));
  }
});

test("die richtige Antwort verrät sich nicht durch ihre Länge", () => {
  const laengste = fragen.filter((f) => {
    const richtig = f.options!.find((o) => o.correct)!.text.length;
    return f.options!.every((o) => o.correct || richtig > o.text.length + 3);
  });
  console.log("Richtige Antwort deutlich am längsten:", laengste.map((f) => f.id).join(", "));
  expect(laengste.length).toBeLessThanOrEqual(Math.max(1, Math.floor(fragen.length * 0.25)));
});
