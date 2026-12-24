import { expect, test } from "vite-plus/test";
import { alsText } from "./DiagrammLeser.ts";

test("die Werte stehen auch als Liste mit Titel und Einheit da", () => {
  const text = alsText({
    titel: "T (ausgedacht)",
    spalte: "S",
    zaehlt: "Becher",
    kategorien: ["A", "B"],
    werte: [4, 8],
  });
  expect(text).toContain("**T (ausgedacht)**");
  expect(text).toContain("- B: 8 Becher");
});
