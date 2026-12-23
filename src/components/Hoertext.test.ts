// Hörtext: Die Texte der Seite kommen aus Props; hier wird nur geprüft, dass die Komponente sie alle zeigt und keinen
// Timer benutzt.
import { expect, test } from "vite-plus/test";
import quelle from "./Hoertext.vue?raw";

test("kein Timer und keine Sprachausgabe", () => {
  expect(quelle).not.toMatch(/setTimeout|setInterval|speechSynthesis|Audio/);
  expect(quelle).toContain('v-for="(z, i) in zeilen"');
});
