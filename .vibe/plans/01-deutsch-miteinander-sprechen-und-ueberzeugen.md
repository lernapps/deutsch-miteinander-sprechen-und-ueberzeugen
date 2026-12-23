---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { checks-pass: 3 }
---

# Plan: deutsch-miteinander-sprechen-und-ueberzeugen, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-23. Explore, Plan, Code, Commit.*

## Goal

Lernende halten Gesprächsregeln ein, hören aktiv zu, schreiben mit, begründen ihre Meinung, unterscheiden Überzeugen und Überreden, klären Streit und schreiben eine Stellungnahme.

## Key decisions

- Archetyp explainer: erst erklären, dann üben; Übungen mit Komponenten.
- Einheiten-App (`subject: deutsch`), Stränge sprechen-zuhoeren und schreiben (Issue #1483).
- 8 Seiten in 6 Kapiteln; Kapitel 2 hat zwei Seiten (zwei Bausteine), Kapitel 6 zwei Seiten (Aufbau, Schreiben).
- Keine Wiederholungsseiten: die wiederholten Bausteine übt die App selbst (Regel des Tooling); stattdessen ein kurzer Rückblick auf der Seite.
- Kein Ton, kein Mikrofon (Orchestrator).

## Notes

Quelle des Auftrags: lernapps/apps#1483, Überblick #488, gemeinsame Regeln mit Nachträgen 1-5. Die Fragen des
Interviews beantwortet das Issue; offene fachliche Fragen der Orchestrator an Stelle des Creators.

Bausteine (Lernlandkarte Deutsch, alle Richtstufe 5-6) und Weg dorthin, mit dem Fehler, den die Rückmeldung fängt:

- Kapitel 1 · gespraechsregeln: Regelverstoß in Szenen finden, Folge erklären. Fehler: Regel verwechselt.
- Kapitel 2 · aktiv-zuhoeren: Wiedergabe und Nachfrage wählen. Fehler: etwas weggelassen oder dazuerfunden.
- Kapitel 2 · mitschreiben: Stichwörter nach W-Fragen. Fehler: eine W-Frage bleibt offen.
- Kapitel 3 · meinung-begruenden-muendlich: These, Begründung, Beispiel sortieren, stecken, prüfen. Fehler:
  Beispiel als Begründung, Begründung der Gegenseite.
- Kapitel 4 · ueberzeugen-ueberreden: Grund oder Überredung, Waage. Fehler: Druck oder Schmeichelei gilt als Grund.
- Kapitel 5 · konflikte-im-gespraech-loesen: Ich-Botschaft, Anliegen, Schritte. Fehler: Vorwurf, Sieger suchen.
- Kapitel 6 · schriftlich-stellung-nehmen: Teile ordnen, Stationen, Argumente, eigener Text. Fehler: Meinung fehlt,
  Argument ohne Beispiel, kein Schluss.

Umfang: die 7 Bausteine; nicht: Vortrag (E09), Argumente ordnen, Leserbrief, Diskussion leiten (E23),
Kommunikationsmodell (E19), Schreibziel und Schreibplan als eigene Bausteine (E10). Nur Deutsch.

Quellen: Lernlandkarte Deutsch und `.vibe/research-deutsch.md` in lernapps/apps (Zeilen zu den 7 Bausteinen
gelesen; KMK-Standards und Lehrpläne nicht im Original geprüft). Weitere Belege je Seite beim Bauen öffnen. Texte,
Szenen und Streitfragen sind eigene, erfundene (CC BY 4.0).

Prüfungen (Commit): Kind- und Fachprüfer (vor und nach der Fable-Prüfung), dazu ein Fable-Prüfer. Behoben: u. a.
Szenen ohne vorherigen Satz, mehrdeutige Lösungen, nicht erklärte Inhalte in Kapitel 5 und „Deine Stellungnahme“,
Hörtext-Übung ohne Hörtext lösbar, triviale Distraktoren, Wortlaut und Rechtschreibung. Offen: Störer in der Waage
und zwei Argumente beim Stecken (beides Erweiterungen von K-10); Reihenfolge-Aufgaben sind bei 360 px schmal und die
Laufzeit mischt die Optionen je Frage fest und zeigt bei Komponenten nur eine Lösung (Vorlage, gemeldet an den
Orchestrator). Ungeprüft: Lehrpläne im Original, echte Kinder, Screenreader.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator (an Stelle des Creators) zum Checkpoint Recherche: „Gut. Weiter mit dem Plan.“

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: Issue #1483: „Ich halte mich im Gespräch an Regeln, höre richtig zu und überzeuge andere mit Gründen und Beispielen, mündlich und schriftlich.“
- Learners: Issue #1483: Deutsch, Richtstufe 5-6, „keine“ Voraussetzungen aus anderen Explainern.
- Model and focus: Issue #1483: „Ein Werkzeug trägt den Explainer: der Argumentationsbaukasten.“ Vorbild: deutsch-maerchen-fabeln-sagen.
  visualisations, game feel).
- Hurdles: Issue #1483, „Falsche Antwort“ je Kapitel; siehe Notes.
- Content: Aus dem Issue und eigene Szenen (ich schreibe).
- Amount: Issue #1483: alle 7 Bausteine, 6 Kapitel.
- Languages: Regeln des Epics: „Nur Deutsch.“
- Look and feel: fixed by the archetype
- Terms: Argumentationsbaukasten, These, Begründung, Beispiel, Waage, Überredung, Ich-Botschaft, Schreibfahrplan (Issue #1483).
- Finding the app: Gesprächsregeln, aktives Zuhören, Argumentieren, Stellungnahme schreiben (guess).

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: „Ja zum Plan E08, mit dem Modus sortieren als Erweiterung von K-10 und mit dem Rückblick statt der Wiederholungsseiten.“ Vorgaben: je Seite erkennen, zuordnen, formulieren; in Überzeugen/Überreden eine Aufgabe mit beidem im selben Text; bei Konflikten den lösenden nächsten Satz wählen und begründen.

### Content method

Muster:

- Gespräch finden (`Gespraechsszene`): Szene in Sprechblasen; das Kind tippt die Blase, dann die Regel. Daten
  `src/data/szenen*.yaml`, feste Szenen, Reihenfolge je Aufgabe zufällig.
- Sortieren, Stecken, Waage, Prüfen (`Argumentbaukasten`, K-10, hier zuerst gebaut; Modus `sortieren` ergänzt):
  generiert aus `src/data/streitfragen.yaml`.
- Schreibfahrplan (`Schreibfahrplan`, `SchreibfahrplanAnzeige`, K-01, Kopie aus deutsch-maerchen-fabeln-sagen PR #7),
  Daten `src/data/schreibformen.yaml`.
- Hörtext (`Hoertext`): zeigt und verbirgt auf Knopfdruck, kein Timer; danach eingebaute Fragen zum Verstandenen.
- Eingebaute Übungen: single-choice (immer 3 Optionen), multiple-choice, matching, ordering, true-false; am
  Kapitelende `open-task` mit Checkliste und Musterlösung.

Seiten (jede: Einstiegsaufgabe, Regel mit Beispiel und Gegenbeispiel, Üben von leicht zu schwer):

1. gespraech/regeln · Szene, Regeltabelle, Szenen, Folge zuordnen, offene Aufgabe „Szene umschreiben“.
2. zuhoeren/aktiv · Zeichen des Zuhörens, Wiedergabe, Nachfrage, offene Aufgabe „eigene Wiedergabe“.
3. zuhoeren/mitschreiben · Hörtext, W-Fragen, Notizen, offene Aufgabe „zweiten Hörtext mitschreiben“.
4. meinung/begruenden · sortieren, stecken, prüfen, Verbindungswörter, offene Aufgabe „eigene Meinung“.
5. ueberzeugen/ueberreden · Störer, Grund oder Überredung, Waage, stecken, offene Aufgabe „Anliegen“.
6. konflikte/loesen · Ich- und Du-Botschaft, Anliegen, Schritte ordnen, offene Aufgabe „umschreiben“.
7. stellungnahme/aufbau · Fahrplan, Teile ordnen, Stationen, Argumente stecken.
8. stellungnahme/schreiben · fremde Stellungnahme prüfen, eigene schreiben und überarbeiten.

Die App prüft keine eigenen Texte und hört nichts. Ein neues Kapitel: Ordner in `src/`, Daten in `src/data/`, ein
Eintrag in `src/app.yaml`.
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Argumentbaukasten (K-10: stecken, waage, pruefen, sortieren) mit Streitfragen und Test; Seite meinung/begruenden als Musterseite
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Orchestrator: „Ja, bau die übrigen Seiten nach diesem Muster.“ Offene Aufgabe auf eine Frage aus dem Alltag ändern, „Teil finden“ noch einmal prüfen lassen.
- [x] Seite ueberzeugen/ueberreden mit Störern und Waage
- [x] Gespraechsszene mit Test; Seiten gespraech/regeln und konflikte/loesen
- [x] Seiten zuhoeren/aktiv und zuhoeren/mitschreiben mit Hoertext
- [x] Schreibfahrplan kopieren (K-01, PR #7); Seiten stellungnahme/aufbau und stellungnahme/schreiben
<!-- tasks: pages (4 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
