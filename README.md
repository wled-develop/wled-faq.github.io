# wled-faq.github.io (Neubau, lokal)

WLED FAQ in Deutsch, Englisch, Russisch und Ukrainisch. Jede Seite wird beim Build als statisches HTML unter der bisherigen URL erzeugt (React Router `prerender`, `ssr: false`), danach übernimmt React im Browser (Suche, Navigation). Grundlage: `wled-tools-template` (`src/shared/`, nicht hier ändern). Anforderungen: `docs/anforderungen/40-faq.md` im Arbeitsbereich.

## Inhalte pflegen

| Datei                                             | Inhalt                                                                                                                                                     |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `content/<sprache>/<id>.md`                       | eine Frage: Front Matter (`id`, `category`, `order`, `title`, `slug`, `legacy`, `checked`, `description`, `keywords`) und die Antwort in Markdown          |
| `content/<sprache>/_meta.json`                    | Seitentitel, Untertitel, Namen der Kategorien, `description` (Übersicht), `descriptions` (Kategorieseiten) für Suchmaschinen, `credit` (Übersetzerhinweis) |
| `data/search-keywords.json`                       | zusätzliche Suchbegriffe je Sprache und Frage, auch für Fragen, die nur in der Ausweichsprache vorliegen                                                   |
| `data/picture-notes.json`                         | sichtbare Hinweise unter Bildern (zum Beispiel veralteter Screenshot)                                                                                      |
| `data/autolinks.json`                             | Begriffe, die automatisch verlinkt werden (Werkzeuge); Shop-Produkte werden in der Antwort gezielt verlinkt                                                |
| `data/pictures.json`, `data/picture-alt.json`     | Bildmaße, Prüfsumme (`sha256`, Test) und Alt-Texte (vier Sprachen); Bilder als WebP in `public/pictures/`                                                  |
| `data/content-changes.json`                       | bewusste Abweichungen vom Altstand mit Begründung (Paritätstest)                                                                                           |
| `data/content-dates.json`                         | Datum der letzten Inhaltsänderung je Antwort, Kategorie und Sprache (`<lastmod>` der Sitemap), gepflegt von `record-changes`                               |
| `data/legacy-*.json`, `data/stale-redirects.json` | Altstand (Antworten, alle veröffentlichten URLs, Zuordnung verwaister Seiten); nicht von Hand ändern                                                       |
| `data/published-urls.json`                        | seit dem Relaunch veröffentlichte URLs; nur wachsend, `npm run record-urls`                                                                                |

Regeln:

- `slug` nie ändern, sobald die Seite veröffentlicht ist. Wird ein Slug doch ersetzt, kommt der alte in `legacy` (es entsteht eine Weiterleitung).
- Neue Frage oder neue URL: `npm run record-urls` trägt sie in `data/published-urls.json` ein (sonst schlägt `npm test` fehl). Einen Eintrag nur entfernen, wenn die Seite nie live war.
- Gleiche Frage = gleiche `id` in allen Sprachen (gleicher Dateiname). Fehlt eine Übersetzung, zeigt die Seite die Frage unter „Noch nicht übersetzt“ mit Link auf Englisch.
- Bilder: `![](picN)`; Alt-Text in `data/picture-alt.json`. Höchstens ein Shop-Link pro Antwort.
- `checked: "16.0.1"`: Antwort gegen diese WLED-Version geprüft (sichtbar auf der Seite).

## Text ändern (Regel 2)

Jede Antwort ist entweder wortgleich mit dem Altstand oder in `data/content-changes.json` mit Begründung und Hash festgehalten. Der Hash umfasst Titel, Text, Links, Tabellenzellen, Bilder (samt Prüfsumme), Beschreibung, Prüfstand-Marke, Suchbegriffe, Alt-Texte und Bildhinweise; `<sprache>/_meta` hält `_meta.json` und die Suchbegriffe der Sprache fest.

1. Text in `content/` ändern; `npm test` schlägt im Paritätstest fehl.
2. `npm run record-changes -- --note "was geändert wurde"` erneuert den Hash, hängt die Notiz an die Begründung und setzt den Status auf „vorgeschlagen“ (mit `--only de/id,en/id` nur für diese Einträge). Dabei bekommt jeder geänderte Inhalt (auch außerhalb von `--only`) in `data/content-dates.json` das heutige Datum. Das ist auch nötig, wenn nur der Datumstest rot ist (z. B. Bild oder Alt-Text einer Antwort im Altstand-Wortlaut, Reihenfolge, entfernte Frage); dann reicht `npm run record-changes` ohne `--note`.
3. `npm run changes-report` erzeugt `docs/faq-aenderungen.md` und die Gegenüberstellung `docs/faq-aenderungen-vergleich.html` im Arbeitsbereich.
4. Der Inhaber prüft und gibt frei: `npm run approve-changes -- de/id …` (oder `--lang de`, `--all`). Nur er gibt frei; Agenten führen den Befehl erst nach seiner ausdrücklichen Freigabe aus, für genau diese Einträge.
5. Der Deploy-Workflow läuft nur nach grüner CI und prüft vorher `npm run check:approved`.

## Befehle

```
npm run dev            # Entwicklungsserver
npm run build          # tsc, react-router build (prerender), flatten-html (de/x.html/index.html → de/x.html)
npm run preview        # build/client wie GitHub Pages ausliefern (inkl. 404.html)
npm run check          # tsc, eslint, prettier, actionlint, src/shared unverändert
npm test               # Vitest: Parität mit dem Altstand, URL-Erhalt, Inhaltsregeln, SEO
npm run e2e            # Playwright headless: alle alten URLs, Suche, Sprachwechsel, axe, Screenshots
npm run e2e:base     # Vorschau-Build unter /preview-test/ prüfen (G-39), danach normaler Build
npm run lhci           # Lighthouse Desktop (Median aus 3 Läufen)
npm run lhci:mobile    # Lighthouse mobil
npm run e2e:update      # Vergleichsbilder (Windows) neu aufnehmen, nur nach gewollter Änderung
npm run e2e:fetch-linux # Linux-Vergleichsbilder aus dem Workflow „Screenshots“ holen (gh)
npm run record-changes -- --note "…"  # dokumentierte Abweichungen erneuern
npx tsx scripts/make-og-image.ts      # public/og.png (Linkvorschau) neu zeichnen, nur unter Windows gleich
npm run record-urls      # neue Seiten-URLs dauerhaft schützen
npm run changes-report   # Übersicht und Gegenüberstellung für die Freigabe
npm run approve-changes  # Freigabe (nur mit Zusage des Inhabers); check:approved prüft sie
npm run legacy-snapshot  # Altstand aus Wled-Faq (gh-pages) neu einlesen
npm run map-stale-urls   # verwaiste Altseiten den Fragen zuordnen
```

## URLs

`/<sprache>/index.html` Übersicht, `/<sprache>/tab<N>.html` Kategorie, `/<sprache>/<slug>.html` Frage. Alte Adressen (RU/UA `tabXfaqY.html`, verwaiste DE/EN-Seiten einer früheren Version, `/en.html` usw.) sind Weiterleitungsseiten mit canonical. Details: `src/core/paths.ts`.
