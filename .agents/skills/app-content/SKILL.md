---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

## Curriculum

Lernlandkarte Deutsch (lernapps.net), Gymnasium, Richtstufe 5-6 (never named in texts of the app). Task:
lernapps/apps#1483, common rules of epic #488 including their addenda. No Lehrplan read in the original.

## Competencies

Unit app (`subject: deutsch`), strands sprechen-zuhoeren and schreiben. Per chapter:

- gespraech/regeln: gespraechsregeln
- zuhoeren/aktiv: aktiv-zuhoeren; zuhoeren/mitschreiben: mitschreiben
- meinung/begruenden: meinung-begruenden-muendlich
- ueberzeugen/ueberreden: ueberzeugen-ueberreden
- konflikte/loesen: konflikte-im-gespraech-loesen
- stellungnahme/aufbau and stellungnahme/schreiben: schriftlich-stellung-nehmen

## Content structure

Pages: a first task before the explanation, then rule with example, counter-example and typical mistake, then
exercises from recognise to assign to formulate; the last exercise of a page is an `open-task` with checklist and
model solution. Pages of chapters 4-6 start with a short look back at what they need. At most 350 words to read.

## Terminology

Address the learner with "du". Terms: Gesprächsregel, aktives Zuhören, Wiedergabe, Nachfrage, These, Begründung,
Beispiel, Argument, Überredung, Waage, Ich-Botschaft, Du-Botschaft, Anliegen, Stellungnahme, Schreibfahrplan,
Argumentationsbaukasten. One name per thing; no grade level in any text.

## Exercise patterns

- `Argumentbaukasten` (K-10, built here first): modes `stecken`, `waage`, `pruefen`, extension `sortieren`; data
  `src/data/streitfragen.yaml`.
- `Gespraechsszene`: tap a bubble, then a rule; data `src/data/szenen-*.yaml`.
- `Schreibfahrplan`, `SchreibfahrplanAnzeige` (K-01, copied from lernapps/deutsch-maerchen-fabeln-sagen).
  Modes `finden` (tap the bubble, then optionally the rule; `szenen-regeln`, `szenen-ich`, `szenen-zuhoeren`) and
  `weiter` (next sentence and reason, the first of each list is right; `szenen-weiter`).
- `Schreibfahrplan` data: `src/data/schreibformen.yaml`.
- `Hoertext`: shows and hides a text on a button; no timer, no audio.
- Built-in blocks: `single-choice` always with 3 options and the right one in varying places; `multiple-choice`,
  `matching`, `ordering`, `true-false`, `open-task`.
- Every wrong answer says why: which question or rule the choice fails. Distractors come from the same situation.

## Figures

No images. The components are the figures.

## Sources

Lernlandkarte Deutsch; Amtliches Regelwerk for spelling; Wikipedia only for single facts, opened before linking.
Scenes, texts and questions are invented for this app (CC BY 4.0). No real persons, no violence.

## Adding a chapter or round

1. Folder `src/<chapter>/` with `chapter.yaml` and pages; add it to `chapters` in `src/app.yaml`.
2. Data in `src/data/`; reuse the components above.
3. 1 bis 3 ihrer Übungen in `selfAssessment` der `chapter.yaml` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt.
4. `npx vp build`, `npx vp check --fix`, `npx --no -- lernapps check`.

## Rules learned from mistakes

- Theses carry no "Ja"/"Nein"; each pair of example sentences must fit only its own reason (`pruefen` has one solution).
- The runtime shows single-choice options in a fixed order per question id. `src/components/Zufall.test.ts` counts the
  shown place of the right option; after adding a question, run it and reorder options in the YAML if it fails.
- A new file in `src/data/` must be used by a page, or the build fails.
