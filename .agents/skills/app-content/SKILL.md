---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

## Curriculum

Gymnasium, Deutsch als Muttersprache, Richtstufe 5-6 (nur intern; in Texten der App keine Klassenstufe, Regeln des Epics #488, Nachtrag 1). Orientierung: Lernlandkarte Deutsch (`https://lernapps.net/apps/map/deutsch.json`), Recherche `.vibe/research-deutsch.md` in lernapps/apps (KMK-Bildungsstandards 4.3 Lesestrategien, 4.4 Sachtexte). Vorgabe: Bauauftrag lernapps/apps#1487. Kein Material des Creators.

## Competencies

Einheiten-App `subject: deutsch`. Stränge: `lesen` (Kapitel 1–4), `texte-medien` (Kapitel 5–6). Die Übungs-`id`s stehen in den Seitendateien und beginnen mit dem Kürzel der Seite.

1. `vor-dem-lesen`: `leseziel` (`lesen-vorbereiten`), `lesetechniken` und `techniken-anwenden` (`lesetechniken`).
2. `markieren-und-gliedern`: `schluesselwoerter`, `sinnabschnitte`, `ganzer-text` (`markieren-und-gliedern`).
3. `fragen-und-woerter`: `das-brauchst-du` (recap `deutsch/im-woerterbuch-nachschlagen`), `fragen-an-den-text` (`fragen-an-den-text`), `unbekannte-woerter` (`unbekannte-woerter-klaeren`).
4. `kernaussagen`: `kernaussage-waehlen`, `eigene-worte` (`kernaussagen-wiedergeben`).
5. `sachtexte`: `bauteile`, `informationen-finden` (`sachtext-aufbau`).
6. `diagramme`: `tabellen`, `saeulen-und-balken`, `kreisdiagramme` (`diagramme-lesen`).

## Content structure

Jede Lernseite (Nachtrag 7 der Regeln des Epics):

1. Erster Block `text` ohne Abschnitt: knüpft an die vorige Seite an und sagt an einer Lage aus dem Leben, wozu (nie „Auf dieser Seite lernst du“).
2. `einstieg`: ein Fund oder Rätsel, an dem das Kind selbst etwas bemerkt (abgedrucktes Material, eine Frage).
3. `regel`: ein Fließtext, der genau diesen Fund erklärt, mit höchstens einem `**Merke: …**`; `definition` nur für neue Fachwörter. Keine zweite Box mit demselben Inhalt (kein „Beispiel“-, kein „Typischer Fehler“-Kasten). Ein neues Werkzeug wird hier in einem Satz benannt.
4. `uebung`: anwenden und begründen, mindestens vier Aufgaben, mindestens zwei Arten ohne die Komponenten, von leicht zu schwer. Schlusssatz führt zur nächsten Seite.
5. Letzte Seite eines Kapitels: `werkzeug` (gemischte Wahl mit `Werkzeugkasten`), Abschnitt `selbst` mit Material und `open-task`, danach Schlusssatz und `WerkzeugkastenAnzeige` mit den Werkzeugen des Kapitels.

Offene Aufgaben stehen am Kapitelende; `fragen-an-den-text` hat zusätzlich eine zum Biber-Text derselben Seite. Jede: eine Person als Adressat, Material auf der Seite abgedruckt (ausgedacht, so gekennzeichnet), verlangt Transfer oder Urteil; die Checkliste nennt Inhalt an diesem Material (nie „ganze Sätze“, „du begründest“), die Musterlösung erfüllt genau diese Punkte.

- Das Modell ist der Lese-Werkzeugkasten mit den Fächern „Vor dem Lesen“, „Beim Lesen“, „Nach dem Lesen“ und zwei eigenen Werkzeugen (Bauplan, Diagramm-Leser). Selbsteinschätzung nur mit Aufgaben, die ohne ihre Seite verständlich sind (also nicht `bt-sortieren`: es braucht die Igel-Seite) (`selfAssessment` je Kapitel).
- `scope` auf jeder Seite (die App hat offene Aufgaben). Höchstens 350 Wörter Lesetext je Seite, höchstens vier Textblöcke hintereinander. Keine Rahmengeschichte.

## Terminology

„du“; kurze Sätze. Begriffe überall gleich: Lese-Werkzeugkasten, Fach, Werkzeug, Leseziel, Vorwissen, Erwartung, Lesetechnik (überfliegen, gezielt suchen, genau lesen), Schlüsselwort, Marker, Schere, Sinnabschnitt, Zwischenüberschrift, Fragezeichen, Wörterbuch, Kernaussage, Bauplan, Bauteil, Bildunterschrift, Kasten, Diagramm-Leser, Säulen-, Balken-, Kreisdiagramm, Achse. Fachwörter beim ersten Auftreten erklären und als `definition` ins Glossar. Probe zum Markieren: die Streichprobe („Sagt der Text ohne dieses Wort noch dasselbe?“).

## Exercise patterns

Komponenten in `src/components/` (Herkunft im Dateikopf). `Werkzeugkasten` und `WerkzeugkastenAnzeige` werden hier zuerst gebaut; `TextMarker`, `DiagrammLeser`, `DiagrammAnsicht` sind eigene; `Sortieren` und `Zufall` sind aus lernapps/deutsch-schreiben-planen-beschreiben (b8595fc) kopiert; `TextReader` und `MarkingExercise` sind K-16-Hüllen aus deutsch-maerchen-fabeln-sagen. Daten in `src/data/`, Texte für Kinder kommen über Props.

- Werkzeug wählen: `Werkzeugkasten`, Aufgaben `src/data/leseauftraege.yaml`, Werkzeuge `src/data/werkzeuge.yaml` (Feld `ab` zählt die Seiten mit neuem Werkzeug von 1 bis 9; `stand` einer Seite ist die Zahl der letzten bis dahin, damit ein Werkzeug erst auf der Seite erscheint, die es einführt).
- Markieren und Gliedern: `TextMarker`, Daten `src/data/markiertexte.yaml`: im Satz `*Pflichtwort*` und `~erlaubtes Wort~`, `grenzen` (Schnitt nach Satz n, mit erlaubten Nachbarstellen), je Abschnitt `titel` (richtig, zwei schwächere). Spielraum: ein weiteres Wort. Nichts vormarkiert.
- Stelle zeigen: `MarkingExercise` (Zitate); ganzen Text lesen: `TextReader`. Auftrag nennt nur das Merkmal.
- Zuordnen: `Sortieren` (Daten `src/data/sortieren.yaml`, Runde je Übung).
- Zahlen in Tabellen mit zwei Spalten: `table`-Block mit `number`- und `single-choice`-Frage (tabellen). `art: beides` zeigt Tabelle und Säulen derselben Daten.
- Diagramme: `DiagrammLeser` mit `DiagrammAnsicht` (Zeichnung), Daten `src/data/diagramm-themen.yaml` (ausgedacht, so gekennzeichnet).
- Ein Diagramm, von dem der Text oder eine Aufgabe spricht, wird gezeichnet, nicht nur beschrieben: `DiagrammAnsicht` als `vue-component`-Block (`art`, `titel`, `zaehlt`, `kategorie`, `kategorien`, `werte`, `nojs`). Nach einem neuen Komponenten-Einsatz den Entwicklungsserver neu starten.
- Feste Fragen: Ablenker aus demselben Text oder Satz, etwa gleich lang, immer gleich viele Optionen. Die Runtime mischt `single-choice` fest nach der `id`; `src/components/Zufall.test.ts` prüft, dass die richtige Option an allen Plätzen steht.
- Rückmeldung sagt warum (Probe oder Fehlertyp) und verrät die Lösung nicht.

## Figures

Werkzeugkasten und Diagramme als Komponenten (SVG, Farben nur aus den Variablen der Runtime, jede Zahl auch als Tabelle für Vorleseprogramme). Keine Fotos, keine fremden Bilder.

## Sources

Lernlandkarte, Bauauftrag #1487, Regeln #488, Konzept K-16 (`docs/konzepte/` in lernapps/app-templates, Branch `konzepte/deutsch`). Übungstexte selbst geschrieben, CC BY 4.0. Fakten und Worterklärungen an DWDS und Lexika geprüft (Frosch: NABU Grasfrosch) (Liste in `app.yaml` `sources`); Ungeprüftes wird nicht verwendet.

## Adding a chapter or round

1. Baustein auf der Karte, Strang prüfen; Karte nicht ändern. 2. Fakten prüfen. 3. Texte in `src/data/` bzw. `src/texts/`. 4. Seite nach Muster `src/markieren-und-gliedern/schluesselwoerter.yaml`, in `chapter.yaml` und `app.yaml` eintragen. 5. Eine bis drei ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt (nur Aufgaben, die ohne ihre Seite verständlich sind). 6. `npx --no -- lernapps check`, Commit.

## Rules learned from mistakes

- „nicht“ und „kein“ sind in markiertexte.yaml immer Pflichtwörter (`*…*`), weil die Seite es so lehrt. Sinntragende Verben („Was passiert?“) mindestens als `~erlaubt~`. Höchstzahl der Markierungen: Pflichtwörter + 4.
- Ein Beispiel im Regelteil nimmt nie ein anderes Thema oder Satz einer Übungskarte vorweg, und eine Frage fragt nichts ab, was direkt davor gesagt wurde.
- Zuordnungen nicht über gleiche Wörter lösbar machen (Preis – Euro).
- Kernaussagen nur aus dem, was im Text steht; nichts hinzudeuten.
- Lesetexte in src/texts: eine Zeile je Absatz (sonst bricht es bei 360 px doppelt um), Zwischenüberschriften in Großbuchstaben (TextReader kennt keine Schriftauszeichnung).
- YAML mit `: ` in einem Wert immer in Anführungszeichen.
- Karten dürfen sich nicht an gleichen Satzanfängen („Ich will“, „Ich vermute“) oder an der Form (Einzelwort gegen Satz) lösen lassen.
- Fächer einer Zuordnung liegen auf einer Ebene und überlappen nicht; Fragen zu einer abgedruckten Seite sind sauberer als „Wozu dient das Bauteil?“.
- Nach Änderungen an `sortieren.yaml` die `examples` der betroffenen Übung neu bestimmen (Karten hängen vom Startwert ab) und `node_modules/.vite` leeren.
