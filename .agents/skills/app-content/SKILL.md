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

Every page, in this order (rules of epic #488, addendum 7):

1. First paragraph, no heading: connects to the previous page and says in a situation from the child's life what the
   page is for. Never „Hier lernst du“.
2. A find: a short scene, note or two answers in which the child notices something, with one question about it.
3. One explanation in flowing text that explains exactly that find, with at most one **Merke:** sentence at its end.
   No second box with the same content (table, then note, then mistakes). A `definition` only for a new term.
4. Practice: apply and give reasons, not guess labels; no matching that only asks a table of the same page back.
5. Last section `selbst`: one `open-task` with a situation, an addressee and printed material, that asks for more than
   the closed exercises (transfer, telling apart, judging); 3 to 5 points naming the content that must be in the answer
   for this material; a model solution that meets exactly these points (and a second one where both sides are right).

Scenes, notes and letters are marked „(ausgedacht)“. The pages form one path: a talk goes wrong → people talk past
each other → what was heard gets lost → you give reasons → sentences that only sound like reasons → two need
different things → the reader is not there, so you write → you check the text with the reader's eyes. A new page says
where it sits on this path. At most 350 words of explanation; long material gets `# reading-text`.

## Terminology

Address the learner with "du". Terms: Gesprächsregel, aktives Zuhören, Wiedergabe, Nachfrage, These, Begründung,
Beispiel, Argument, Überredung, Waage, Ich-Botschaft, Du-Botschaft, Anliegen, Stellungnahme, Schreibfahrplan,
Argumentationsbaukasten. One name per thing; no grade level in any text.

## Exercise patterns

- `Argumentbaukasten` (K-10, built here first): modes `stecken`, `waage`, `pruefen`, extensions `sortieren` and `zwei` (`stecken` with two arguments for a given side, used in `sa-stecken`); data
  `src/data/streitfragen.yaml`.
- `Gespraechsszene`: tap a bubble, then a rule; data `src/data/szenen-*.yaml`.
- `Schreibfahrplan`, `SchreibfahrplanAnzeige` (K-01, copied from lernapps/deutsch-maerchen-fabeln-sagen).
  Modes `finden` (tap the bubble, then optionally the rule; `szenen-regeln`, `szenen-ich`, `szenen-zuhoeren`) and
  `weiter` (next sentence and reason, the first of each list is right; `szenen-weiter`).
- `Schreibfahrplan` data: `src/data/schreibformen.yaml`.
- `Hoertext`: shows and hides a text on a button; no timer, no audio.
- Built-in blocks: `single-choice` always with 3 options and the right one in varying places; `multiple-choice`,
  `matching`, `ordering`, `true-false`, `open-task`.
- Every explained test or move is practised (for example the counter-reason: `sn-gegen`).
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
