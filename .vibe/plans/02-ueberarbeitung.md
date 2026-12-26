---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: {}
---

# Increment: ueberarbeitung

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-25. Explore, Plan, Code, Commit.*

## Goal

Alle acht Seiten sagen, wozu sie da sind, hängen als ein Weg zusammen und enden mit einer konkreten offenen Aufgabe (Nachtrag 7 der Regeln von lernapps/apps#488).

## Key decisions

- Alle 8 Seiten werden umgebaut; Kapitel, Bausteine, Komponenten und Daten bleiben: der Bestand fehlt überall Anschluss, Wozu und konkrete Schlussaufgabe.
- Branch `ueberarbeitung` statt `increment/02-…` (Auftrag des Orchestrators), PR nach `main`, Merge durch den Orchestrator.
- Zuordnungen, deren Etiketten eine Tabelle derselben Seite nur abfragen, werden durch Begründungsaufgaben ersetzt.

## Notes

Auftrag: `docs/konzepte/epic/ueberarbeitung.md` und `regeln.md` (Nachträge 1-7), Issue #1483 (`issues/1483.md`), alle
im Branch `konzepte/deutsch` von lernapps/app-templates. Vorbild: Kapitel „Wandel“ in deutsch-sprache-und-wirkung.

Keine neuen Bausteine, keine neuen Tatsachen, keine neuen Quellen: Szenen, Nachrichten und Briefe sind erfunden
(CC BY 4.0). Lehrpläne nicht im Original geprüft.

Bestand (alle 8 Seiten): kein Anschluss und kein Wozu; gestapelte Boxen mit gleichem Inhalt (Tabelle, Definition,
Merke); offene Aufgaben mit Formpunkten statt Inhalt, teils ohne Adressat und Material.

Didaktik je Seite: Fund am Anfang, an dem das Kind selbst etwas bemerkt; eine Erklärung im Fließtext, die den Fund
erklärt; höchstens ein Merksatz; Definitionskarte nur für ein neues Fachwort; Üben als Begründen; offene Aufgabe mit
Lage, Adressat, Material, Checkliste mit Inhalt und Musterlösung.

Roter Faden: Ein Gespräch geht schief (Regeln) → trotz Regeln redet man aneinander vorbei (Zuhören) → das Gehörte
geht verloren (Mitschreiben) → jetzt sagst du selbst etwas (Meinung begründen) → manches klingt wie ein Grund
(Überzeugen) → wenn zwei Verschiedenes brauchen (Streit) → wenn du nicht dabei bist, musst du schreiben (Aufbau,
Schreiben).

Hinweis zum Abhaken: Die Rückschau ist ausgefüllt; der Grund „nie auf main pushen“ an ihrer Aufgabe gehört zur Aufgabe danach (versehentlich eine zu früh übersprungen).

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: keine neue Art von Inhalt) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Orchestrator: „Ja zu Recherche und Plan. Der rote Faden über die Kapitel ist genau das, was der Creator vermisst hat. Achte in 6b darauf, dass die Schulleitung ein ernstzunehmendes Argument hat … Weiter bis ‚Fertig‘ ohne Zwischenstopp.“

### Answers

- Auftrag (Orchestrator an Stelle des Creators): „Überarbeite ‚Miteinander sprechen und überzeugen‘ … nach Nachtrag 7“.
- Creator (Nachtrag 7): „Ich verstehe den Aufbau vieler Kapitel nicht, es wird wenig hergeleitet, warum man etwas lernt.“ und zu offenen Aufgaben: „sie sind wiederum zu unkonkret.“

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] (skipped: keine neue Komponente oder interaktive Übung) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: „Ja zu Recherche und Plan. … Weiter bis ‚Fertig‘ ohne Zwischenstopp.“

### Content method

Keine neue Komponente, kein neuer Modus; die Muster des Inhaltsleitfadens (Gespraechsszene, Argumentbaukasten,
Schreibfahrplan, Hoertext, eingebaute Fragen, open-task) bleiben. Neu ist nur der Aufbau jeder Seite: Anschluss und
Wozu, Fund, eine Erklärung im Fließtext mit höchstens einem Merksatz, Üben, offene Aufgabe mit Lage, Adressat,
Material, inhaltlicher Checkliste und Musterlösung. Keine Skizzen nötig.

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] (skipped: Branch ueberarbeitung von main besteht (Auftrag)) `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] gespraechsregeln: Seite gespraech/regeln neu (ohne Sub-Agent)
- [x] aktiv-zuhoeren: Seite zuhoeren/aktiv neu (ohne Sub-Agent)
- [x] mitschreiben: Seite zuhoeren/mitschreiben neu (ohne Sub-Agent)
- [x] meinung-begruenden-muendlich: Seite meinung/begruenden neu (Musterseite) (ohne Sub-Agent)
- [x] ueberzeugen-ueberreden: Seite ueberzeugen/ueberreden neu (ohne Sub-Agent)
- [x] konflikte-im-gespraech-loesen: Seite konflikte/loesen neu (ohne Sub-Agent)
- [x] schriftlich-stellung-nehmen: Seiten stellungnahme/aufbau und schreiben neu (ohne Sub-Agent)
<!-- tasks: slices (7 added): one per competency, as written in Plan -->
- [x] A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] Do the learner check of skill `lernapps-learner-check` on each new or changed chapter or round, with its
      whole-app brief. Fix what it finds.
- [x] A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Orchestrator: „Weiter bis ‚Fertig‘ ohne Zwischenstopp.“
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: Orchestrator: „Gelesen und gemergt (PR #3).“ Stehendes Ja des Creators: „guck Dir die PRs an und merge, wenn es für Dich schlüssig ist“.
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: Eintrag unverändert) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] (skipped: Auftrag: nie auf main pushen; der Plan kommt mit dem Folge-PR nach main) Fill the retrospective.
- [x] (skipped: nie auf main pushen (Auftrag); der Plan kommt mit dem Folge-PR nach main) Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: entry unchanged) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [x] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
      Creator: Orchestrator: „Gelesen und gemergt (PR #3). … Dazu Checkpoint und Rückschau.“
- [x] (skipped: nie auf main pushen (Auftrag); Stand im Folge-PR) If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

commit; Plan bestätigt, veröffentlicht (PR 3 vom Orchestrator gemergt, Seiten live geprüft). Danach ein Folge-PR mit drei Nacharbeiten.

### Creator turns after the plan

0 (nur die Orchestrator-Session).

### Where I had to guess

Branchname `ueberarbeitung` statt `increment/02-…` (Auftrag). Kein eigener Musterseiten-Stopp (Auftrag: ohne Zwischenstopp). Offen gelassen: die Waage kommt bei Konflikten nicht vor (das Issue nennt sie dort, verlangt aber keine Komponente, und Konflikte sind feste Aufgaben; keine andere App hat eine Konfliktwaage); die Begründungen in den Konflikt-Szenen ähneln sich.
