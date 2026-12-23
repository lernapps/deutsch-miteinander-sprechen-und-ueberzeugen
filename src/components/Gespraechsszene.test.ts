// Gesprächsszene: Tests über viele seeds mit den echten Daten.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import {
  check,
  describe,
  generate,
  reason,
  solution,
  wrong,
  type Props,
  type Regel,
  type Szene,
  type Texte,
} from "./Gespraechsszene.ts";
import regelnYaml from "../data/gespraechsregeln.yaml?raw";
import szenenYaml from "../data/szenen-regeln.yaml?raw";
import texteYaml from "../data/szenen-texte.yaml?raw";

const szenen = parse(szenenYaml) as Szene[];
const regeln = parse(regelnYaml) as Regel[];
const texte = parse(texteYaml) as Texte[];
const props: Props = { modus: "finden", szenen, regeln, texte };

test("Lösung besteht, falsche Antwort bekommt eine Meldung ohne die Lösung", () => {
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed, props);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    const meldung = reason(task, wrong(task), props)!;
    const s = szenen.find((x) => x.id === task.szene)!;
    expect(meldung).not.toContain(s.zeilen[s.zeile! - 1]!.text);
    expect(describe(task, props).task).toContain(s.zeilen[0]!.text);
  }
});

test("jede Szene kommt dran, die richtige Zeile steht an wechselnder Stelle, jede Regel hat eine Szene", () => {
  const erste = new Set(szenen.map((_, i) => generate(i + 1, props).szene));
  expect(erste.size).toBe(szenen.length);
  expect(new Set(szenen.map((s) => s.zeile)).size).toBeGreaterThanOrEqual(3);
  expect(new Set(szenen.map((s) => s.regel))).toEqual(new Set(regeln.map((r) => r.id)));
  for (const s of szenen) expect(s.zeilen).toHaveLength(4);
});
