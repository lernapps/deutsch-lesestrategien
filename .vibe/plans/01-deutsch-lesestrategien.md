---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { checks-pass: 1, usable-at-360px: 1 }
---

# Plan: deutsch-lesestrategien, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-24. Explore, Plan, Code, Commit.*

## Goal

<!-- 1–2 sentences: what learners do, what they learn. -->

Kinder lernen, einen Text in drei Schritten zu lesen (vorher Ziel und Technik, dabei markieren, gliedern, fragen und Wörter klären, danach die Kernaussage sagen) sowie Sachtexte, Tabellen und Diagramme zu lesen. Vorlage: Bauauftrag lernapps/apps#1487.

## Key decisions

<!-- One line each: decision and reason. Archetype first. Your own choice without the creator: mark "(guess)". -->

- Archetyp `explainer`, Format 2, `subject: deutsch`: Erklärseiten mit Übungen; der Bauauftrag legt es fest. `quiz` hat keine Erklärseiten, `interactive` braucht es nicht.
- Sechs Kapitel wie im Bauauftrag #1487.
- Lese-Werkzeugkasten ist ein eigenes Modell dieser App (kein K-Konzept); K-16 kommt aus `@lernapps/app-templates` und wird nicht kopiert.

- `scope` auf App und jeder Seite: Die App hat offene Aufgaben.
- `Zuordnen` ist die Komponente `Sortieren` aus E10 (b8595fc), kopiert statt neu gebaut.

## Notes

<!-- Strand or subject, competencies by chapter (ids), didactic approach, scope, sources and licences, open questions. -->

- Einheit: Fach `deutsch`, Stränge `lesen` (Kap. 1–4) und `texte-medien` (Kap. 5–6). Karte: `deutsch.json`, Richtstufe 5-6.
- Kompetenzen nach Kapiteln: 1 `lesen-vorbereiten`, `lesetechniken` · 2 `markieren-und-gliedern` · 3 `fragen-an-den-text`, `unbekannte-woerter-klaeren` · 4 `kernaussagen-wiedergeben` · 5 `sachtext-aufbau` · 6 `diagramme-lesen`.
- Voraussetzungen laut Karte: nur `unbekannte-woerter-klaeren` braucht etwas von außen (`im-woerterbuch-nachschlagen`, deutsch-verwandte-woerter-grossschreibung, Wiederholungsseite in Kap. 3). Alle anderen liegen in der App.
- Wie Kinder üben (ein Muster je Verb, skill `lernapps-exercise-patterns`): Technik zum Leseziel wählen (zuordnen, generiert); markieren und gliedern (eigener Text); Wort aus dem Zusammenhang erschließen; Kernaussage wählen, ordnen, selbst schreiben; Bauteile benennen und ordnen; Werte ablesen und vergleichen (generiert).
- Didaktik je Kompetenz mit Fehlvorstellung: Leseziel bestimmt die Technik (Fehler: alles gleich genau lesen) · Schlüsselwort trägt den Sinn (alles markieren) · Fragen: steht im Text, mehrere Stellen, gar nicht (raten statt belegen) · Wort: erst Zusammenhang, dann Bausteine, dann Wörterbuch (nach Klang raten) · Kernaussage gilt für den ganzen Abschnitt (Einzelheit oder zu allgemein) · Bauteil hat eine Aufgabe (Bildunterschrift übersehen) · erst Titel und Achsen (Zahl ohne Titel; Kreis ist das Ganze).
- Umfang: die 8 Bausteine. Nicht: Wörterbuch selbst (E06, nur Wiederholung), Erzähltexte deuten (E14), Hypertexte, Infografiken, zwischen den Zeilen, Texte vergleichen (E24), Exzerpieren und Zusammenfassen langer Sachtexte (E28). Daten: erfundene, als erfunden gekennzeichnete ganze Zahlen; drei bis sechs Kategorien. Sprache: nur Deutsch, ohne Klassenstufe in Texten (Nachtrag 1).
- Quellen, geöffnet: Lernlandkarte Deutsch (`map/deutsch.yaml` in lernapps/apps), Recherche `.vibe/research-deutsch.md` (Zeilen zu den 8 Bausteinen; KMK 4.3/4.4 und Lehrpläne dort zitiert, die Originale nicht selbst gelesen), Bauauftrag und Regeln im Spiegel `docs/konzepte/epic/`, K-16. Fakten der Übungstexte und Worterklärungen prüfe ich beim Schreiben an DWDS und weiteren Quellen (noch ungeprüft). Texte: selbst geschrieben, CC BY 4.0.
- Offen: `TextMarker` neben `markingExercise` (K-16, offener Punkt 1), Entscheidung mit dem Plan.
- Prüfungen (Sub-Agenten): Kind und Fach Deutsch auf der Musterseite und auf allen Seiten, Fable-Prüfer am Ende, danach Nachprüfung der geänderten Seiten. Funde behoben: falsche oder mehrdeutige Lösungsschlüssel („nicht/kein“, Zitate, Diagramm-Aussagen), Lücken zum Auftrag (Kap. 3–6), zu leichte Aufgaben, Sprache, Fakten. Die Korrekturen nach der Nachprüfung hat niemand mehr gespielt (nur Tests und Build).
- Nicht umgesetzt: Werkzeugkasten fragt je Kapitel statt je Seite (Schere, Lesetechnik, Wörterbuch schon eine Seite früher); Bauteile-Aufgaben sind fest statt generiert; Lesetexte und Markierleiste von K-16 sind bei 360 px eng (Plattform).
- Fakten: Worterklärungen (Kobel, Tornister, Biotop, Joppe) an DWDS; Tiere an NABU, ANL, FU Berlin, Planet Wissen, Spektrum, Greenpeace (Suchergebnisse, nicht alle Seiten geöffnet). Ungeprüft an Quelle: Klebzunge des Froschs.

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
      Creator: Orchestrator: Ja, weiter zum Plan. Der Spiegel ist aktuell, mit Nachtrag 5. Vorgaben: Überfliegen und genaues Lesen nur, wenn die Aufgabe die Technik verlangt (ohne Zeitmessung, Rückmeldung nennt die Technik); Markierungsaufgabe verrät die Stelle nicht, Musterlösung erst in der Rückmeldung, mit Spielraum; Diagramme als SVG aus Daten, Zahlen auch als Tabelle, Übungen fragen auch nach dem, was das Diagramm nicht zeigt.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: Bauauftrag #1487: „Ich lese in drei Schritten: Vor dem Lesen kläre ich mein Ziel, beim Lesen arbeite ich mit dem Text, nach dem Lesen sage ich, was drinsteht.“
- Learners: Deutsch als Muttersprache, Gymnasium, Richtstufe 5-6.
- Model and focus: Orchestrator: „Die Apps aus Welle 1 sind live … Für Lesetexte mit dem annotierten Text (K-16) ist `deutsch-maerchen-fabeln-sagen` das nächste Vorbild.“ Schwerpunkt Übungen (Regeln, Nachträge 4 und 5).
- Hurdles: Bauauftrag, je Kapitel „Falsche Antwort“, z. B. „Würde der Text ohne dieses Wort noch dasselbe sagen?“
- Content: ich, aus Karte und Quellen; kein eigenes Material des Creators.
- Amount: alle 6 Kapitel, 8 Bausteine.
- Languages: nur Deutsch (Regeln §2).
- Look and feel: fixed by the archetype
- Terms: Lese-Werkzeugkasten, drei Fächer (vor, beim, nach dem Lesen), Leseziel, überfliegen, gezielt suchen, genau lesen, Schlüsselwort, Sinnabschnitt, Zwischenüberschrift, Kernaussage.
- Finding the app: Lesestrategien, Lesetechniken, Schlüsselwörter markieren, Sachtexte verstehen, Diagramme lesen Deutsch. (guess)

- Goal: what learners do in the app, what they learn.
- Learners: subject, school year, prior knowledge.
- Model and focus: an app of the catalog (https://lernapps.net/apps/llms.txt) as model; what matters most (exercises,
  visualisations, game feel).
- Hurdles: misconceptions and mistakes of the learners; the creator's examples and experiments.
- Content: who writes it (creator, you, from sources); own material (worksheets, tests).
- Amount: how much content in the first version; what comes later.
- Languages: German only, or German and English. Never English only.
- Look and feel: calm like a worksheet, or like a game (colours, praise, effects); dark mode.
- Terms: the creator's words for the main things in the app, used everywhere.
- Finding the app: what teachers and parents would search for.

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
      Creator: Orchestrator: Ja zum Plan, auch zum K-16-Vorschlag (markingExercise nur für Stelle zeigen; Schlüsselwörter und Gliedern über TextMarker). Vor Zuordnen: E10 hat Sortieren (deutsch-schreiben-planen-beschreiben, work, b8595fc); passt es, kopieren, sonst Grund im Plan. Lese-Werkzeugkasten zuerst bauen. Musterseite schluesselwoerter; Schlüsselwörter mit Spielraum; zu viel markiert wird gemeldet, ohne die Lösung zu verraten.

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->

Einheiten-App `subject: deutsch`, 6 Kapitel, 16 Seiten (15 Lernseiten, 1 Wiederholung). Modell: der Lese-Werkzeugkasten (Fächer „Vor dem Lesen“, „Beim Lesen“, „Nach dem Lesen“; dazu zwei eigene Werkzeuge „Bauplan“ und „Diagramm-Leser“). Jedes Kapitel endet mit einer offenen Aufgabe mit Checkliste und Musterlösung.

Kapitel und Seiten (Baustein):
1. `vor-dem-lesen`: `leseziel` (lesen-vorbereiten) · `lesetechniken` (lesetechniken) · `techniken-anwenden` (lesetechniken)
2. `markieren-und-gliedern`: `schluesselwoerter` · `sinnabschnitte` · `ganzer-text` (alle markieren-und-gliedern)
3. `fragen-und-woerter`: `das-brauchst-du` (recap deutsch/im-woerterbuch-nachschlagen) · `fragen-an-den-text` · `unbekannte-woerter` (unbekannte-woerter-klaeren)
4. `kernaussagen`: `kernaussage-waehlen` · `eigene-worte` (kernaussagen-wiedergeben)
5. `sachtexte`: `bauteile` · `informationen-finden` (sachtext-aufbau)
6. `diagramme`: `tabellen` · `saeulen-und-balken` · `kreisdiagramme` (diagramme-lesen)

Muster (je Seite mindestens vier Übungen, mindestens zwei Arten, mindestens eine eingebaute Frage):
- Werkzeug wählen: `Werkzeugkasten` (Leseauftrag → Werkzeug aus dem Kasten), Daten `src/data/leseauftraege.yaml`, je Seite eine am Anfang der Übung.
- Zuordnen: `Zuordnen` (Karten einzeln einem Fach zuweisen, gezogen aus dem Vorrat): Leseauftrag → überfliegen/suchen/genau; Frage → steht im Text/mehrere Stellen/nicht drin; Bauteil → Name. Ablenker aus demselben Text oder derselben Textart.
- Markieren von Schlüsselwörtern und Gliedern: `TextMarker` (Wort antippen; Pflichtwörter + erlaubte Wörter + wenige weitere; Schnitte zwischen Sätzen; je Abschnitt eine von drei Überschriften). Vorher nichts markiert, Musterlösung erst nach „Prüfen“.
- Stelle im Text zeigen (Satz mit der Angabe, Satz, der ein Wort erklärt, Kernsatz): `MarkingExercise` (K-16, `markingExercise`); Lesen ganzer Texte: `TextReader` (K-16). Der Auftrag nennt nur das Merkmal.
- Techniken anwenden: `single-choice` mit Text als Material; Frage, die Überfliegen löst, neben einer, die genaues Lesen braucht; ohne Zeitmessung; die Rückmeldung nennt die passende Technik.
- Kernaussage: `single-choice` (zu speziell, zu allgemein, passend; alle aus demselben Abschnitt, etwa gleich lang), `ordering` (drei Sätze der Zusammenfassung), `open-task`.
- Sachtext: `Zuordnen` (Bauteile), `generated` mit `compare: order` (vertauschte Bauteile ordnen), feste Fragen „wo steht das?“.
- Diagramme: `DiagrammLeser` (SVG aus Daten: Tabelle, Säulen, Balken, Kreis; Zahlen zusätzlich als Tabelle für Vorleseprogramme; Fragen Wert, größter, kleinster, Unterschied, Anteil, „stimmt / stimmt nicht / dazu sagt es nichts“), `DiagrammAnzeige` zum Erklären; Bauplan `src/data/diagramm-themen.yaml` (ausgedachte Daten, so gekennzeichnet).
- Anzeige: `WerkzeugkastenAnzeige` (wächst je Kapitel).
- Die Position der richtigen Option wechselt; ein Test prüft die Verteilung (Nachtrag 5).

Engagement je Seite (Einstieg · Wechsel · Lohn · Geschichte: keine, kein Rahmen):
- leseziel: zu Überschrift raten, was kommt · Frage, Zuordnen, eigener Satz · „Du hast jetzt ein Leseziel.“
- lesetechniken: Auftrag mit drei Techniken probieren · Werkzeug, Zuordnen, Fälle · erstes Fach voll
- techniken-anwenden: 20-Sekunden-Frage · Lesen, Fragen, Grenzfall · offene Aufgabe: eigener Leseauftrag
- schluesselwoerter: drei Markierungen vergleichen · wählen, markieren · „Du markierst wenig und richtig.“
- sinnabschnitte: wo wechselt das Thema? · schneiden, Überschriften · Text ist gegliedert
- ganzer-text: ganzen Text lesen · markieren, gliedern, schreiben · Rückblick auf Fach 2
- das-brauchst-du: zwei Selbsttests
- fragen-an-den-text: Was fragst du dich? · sortieren, W-Frage, eigene Frage
- unbekannte-woerter: Fremdwort raten · Zusammenhang, Bausteine, Wörterbuch · Verständnisfrage gelöst
- kernaussage-waehlen: welcher Satz sagt am meisten? · wählen, zeigen
- eigene-worte: abgeschrieben oder eigen? · ordnen, schreiben · Rückblick: drittes Fach voll
- bauteile: Seite ansehen · benennen, ordnen
- informationen-finden: wo steht das? · Fragen mit Bauteilen · offene Aufgabe: Seite beschreiben
- tabellen: Titel raten · Tabelle lesen
- saeulen-und-balken: Säule ablesen · ablesen, vergleichen
- kreisdiagramme: halb oder viertel? · Anteile, „dazu sagt es nichts“, offene Aufgabe (ganzer Lese-Kreis)

K-16 offener Punkt 1 (Vorschlag): `markingExercise` bleibt für Stellen (Zitate). Schlüsselwörter und Gliedern macht die eigene Komponente `TextMarker`: `markingExercise` kennt keine Liste „erlaubter“ Wörter (nur eine Anzahl `extra`), verlangt eindeutige Zitate (ein Wort kommt oft zweimal vor) und setzt keine Grenzen. Keine Änderung an der Plattform.

Wiederholung aus anderen Apps: nur `das-brauchst-du` in Kapitel 3.
Weiteres Kapitel ergänzen: Seite nach Muster `markieren-und-gliedern/schluesselwoerter.yaml`, Text mit Lösung in `src/data/`, Fakten vorher prüfen.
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
- [x] Musterseite markieren-und-gliedern/schluesselwoerter mit TextMarker, WerkzeugkastenAnzeige und Werkzeugkasten; zeigt Markieren von Schlüsselwörtern
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Orchestrator: Ja, die anderen 15 Seiten folgen diesem Muster. Kleinigkeit: „neu“ nur beim Werkzeug dieser Seite (nicht bei der Schere).
- [x] Kapitel 1 vor-dem-lesen (leseziel, lesetechniken, techniken-anwenden) mit Zuordnen und K-16-Hüllen
- [x] Kapitel 2 Rest: sinnabschnitte, ganzer-text
- [x] Kapitel 3 fragen-und-woerter mit Wiederholungsseite
- [x] Kapitel 4 kernaussagen
- [x] Kapitel 5 sachtexte
- [x] Kapitel 6 diagramme mit DiagrammLeser und DiagrammAnzeige
- [x] Fakten aller Übungstexte und Worterklärungen an Quellen prüfen
- [x] Prüfer: Kind Klasse 5-6 und Fach Deutsch; danach Fable-Prüfer; Funde beheben
<!-- tasks: pages (8 added): the other pages or screens, after the pattern -->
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
