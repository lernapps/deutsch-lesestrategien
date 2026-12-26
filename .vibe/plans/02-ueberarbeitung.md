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

*Started 2026-12-26. Explore, Plan, Code, Commit.*

## Goal

Kinder sehen auf jeder Seite, wozu sie das lernen, finden zuerst selbst etwas, lesen eine zusammenhängende Erklärung und wenden sie an; am Ende jedes Kapitels antworten sie einer Person auf ein abgedrucktes Material (Nachtrag 7).

## Key decisions

- Branch `ueberarbeitung` statt `increment/02-…`: Vorgabe des Orchestrators.
- Umbau aller 15 Lernseiten; `das-brauchst-du` bekommt nur einen Rahmensatz. Keine neuen Kompetenzen, keine neuen Komponenten.
- „Werkzeug wählen“ und die Kasten-Anzeige nur noch auf der letzten Seite jedes Kapitels (Rückblick und gemischte Wahl): auf den anderen Seiten war die Antwort fast immer das neue Werkzeug.
- Offene Aufgaben nur am Kapitelende (6); `lz-offen` entfällt, `ta-offen` deckt Ziel und Technik ab.
- Neue Materialien sind ausgedacht; neue Sachfakten nur mit Quelle (vorgesehen ist keiner, außer einer Worterklärung aus DWDS).

## Notes

Bestand: Alle Lernseiten beginnen ohne Anschluss und Wozu; „Regel“ ist eine Reihe aus Definitionen, Beispiel, „Typischer Fehler“, Kasten-Anzeige; offene Aufgaben ohne Adressat und Material, Checklisten prüfen Form. Karten in `sortieren.yaml` teils an Signalwörtern oder Form lösbar (Vorwissen/Erwartung, Wortbausteine); Bauteil-Kategorien überlappen.

Seitenaufbau neu: erster Absatz (Anschluss an die vorige Seite, Wozu an einer Lage) · Fund · Erklärung als Fließtext mit höchstens einem Merksatz, `definition` nur für neue Fachwörter · Üben als Anwenden und Begründen · am Kapitelende offene Aufgabe (Adressat, Material, Checkliste mit Inhalt, Musterlösung).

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
- [x] (skipped: keine neuen Kompetenzen; neue Materialien sind ausgedacht) Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: keine neue Art von Inhalt) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Orchestrator: Ja zu Recherche und Plan. Die Frage, die nicht im Text steht (Aufgabe 3), ist ein guter Prüfstein für genaues Lesen. Bei Aufgabe 6 nennt die Checkliste die Zahl aus dem Diagramm, die die Behauptung widerlegt. Weiter bis Fertig ohne Zwischenstopp.

### Answers

<!-- The creator's answers, in their words, one bullet each. -->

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
- [x] (skipped: keine neue Komponente und keine neue Übungsart) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja zu Recherche und Plan. Weiter bis Fertig ohne Zwischenstopp.

### Content method

Muster und Komponenten wie im Inhaltsleitfaden; Änderungen:
- `sortieren.yaml`: Vorwissen/Erwartung ohne gleichbleibende Satzanfänge; Wortkarten alle als Satz mit genanntem Wort; Wiedergabe-Fächer „Gelungen / Abgeschrieben / Sinn verändert“; Bauteile: Fragen zu einer abgedruckten Seite, Fächer = Ort der Antwort.
- Offene Aufgaben: 1 Aushang Waldfest, Antwort an Alex (Alter und Anmeldeschluss genau lesen) · 2 Zettel zur Theaterprobe für ein Kind, das alles markiert hat · 3 Schatzsuche: drei Fragen eines Geschwisterkinds, eine steht nicht im Text · 4 zwei Sätze für die Klassenzeitung über eine Reparaturwerkstatt, Entwurf beurteilen · 5 Seite zum Wochenmarkt, Fragen eines neuen Kindes mit Fundort · 6 Abstimmung zum Ausflug: falsche Behauptung an die Klassensprecherin richtigstellen.
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Kapitel vor-dem-lesen: 3 Seiten nach Nachtrag 7 umbauen, mit offener Aufgabe am Kapitelende (ohne Sub-Agent)
- [x] Kapitel markieren-und-gliedern: 3 Seiten nach Nachtrag 7 umbauen, mit offener Aufgabe am Kapitelende (ohne Sub-Agent)
- [x] Kapitel fragen-und-woerter: 2 Seiten und Wiederholung nach Nachtrag 7 umbauen, mit offener Aufgabe am Kapitelende (ohne Sub-Agent)
- [x] Kapitel kernaussagen: 2 Seiten nach Nachtrag 7 umbauen, mit offener Aufgabe am Kapitelende (ohne Sub-Agent)
- [x] Kapitel sachtexte: 2 Seiten nach Nachtrag 7 umbauen, mit offener Aufgabe am Kapitelende (ohne Sub-Agent)
- [x] Kapitel diagramme: 3 Seiten nach Nachtrag 7 umbauen, mit offener Aufgabe am Kapitelende (ohne Sub-Agent)
<!-- tasks: slices (6 added): one per competency, as written in Plan -->
- [x] A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] Do the learner check of skill `lernapps-learner-check` on each new or changed chapter or round, with its
      whole-app brief. Fix what it finds.
- [x] A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Orchestrator: Weiter bis Fertig ohne Zwischenstopp. (Antwort zum Plan; die Musterseite wurde nicht einzeln gezeigt.)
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
      Creator: Orchestrator (für den Creator): Gemergt (PR #3).
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: Eintrag unverändert) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] (skipped: Nie auf main pushen (Vorgabe); der Plan geht über einen kleinen PR) Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: Eintrag unverändert) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [ ] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

### Phases reached

Commit: veröffentlicht (PR #3 vom Orchestrator gemergt, Lauf „Pages“ grün, Adresse geprüft); Plan und Rückschau folgen als eigener kleiner PR. Zwischenstopps zu Recherche und Plan bestätigt; die Musterseite wurde nicht einzeln gezeigt.

### Creator turns after the plan

0 (nur das Ja des Orchestrators zu Recherche und Plan).

### Where I had to guess

- Kein Zwischenstopp zur Musterseite: Das Ja „weiter ohne Zwischenstopp“ habe ich auch darauf bezogen.
- Zusätzliche offene Aufgabe in `fragen-an-den-text` (nicht Kapitelende): aus den Prüferfunden übernommen.
- Selbsteinschätzung Sachtexte ohne `bt-sortieren`, weil die Aufgabe die Igel-Seite braucht.
- Die Amsel-Sätze zu Nest, Eiern und Brut hatte ich nicht geprüft; der Orchestrator hat sie nach dem Merge mit dem NABU abgeglichen.
- Kein Zwischenstopp zur Musterseite war richtig verstanden (vom Orchestrator bestätigt).
