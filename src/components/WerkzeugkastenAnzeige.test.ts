import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import werkzeugeRoh from "../data/werkzeuge.yaml?raw";
import type { Werkzeug } from "./Werkzeugkasten.ts";

const werkzeuge = parse(werkzeugeRoh) as Werkzeug[];

test("der Kasten füllt sich je Kapitel, jedes Werkzeug hat ein eigenes Zeichen und einen Zweck", () => {
  const je = [1, 2, 3, 4, 5, 6].map((stand) => werkzeuge.filter((w) => w.ab <= stand).length);
  expect(je).toEqual([4, 6, 8, 9, 10, 11]);
  expect(new Set(werkzeuge.map((w) => w.zeichen)).size).toBe(werkzeuge.length);
  expect(werkzeuge.every((w) => w.wozu.length > 10)).toBe(true);
});
