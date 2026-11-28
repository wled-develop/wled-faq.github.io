---
id: "matrix-scrolling-text"
category: "settings-2d"
order: 5
title: "Kann man mit WLED einen Lauftext auf einer Matrix darstellen?"
slug: "Kann_man_auf_einer_Matrize_ein_Lauftext_mit_WLED_darstellen"
legacy: ["Kann_man_auf_einer_Matrize_ein_Lauftext_mit_WLED_darstellen"]
checked: "16.0.1"
description: "Der Effekt Scrolling Text zeigt den Segmentnamen als Lauftext, auch mit Uhrzeit. Mit Blend mode Stencil läuft er über einem Hintergrund."
---

Ja, mit dem Effekt „Scrolling Text“ (ab WLED 0.14). Angezeigt wird der **Name des Segments**. Platzhalter wie `#TIME`, `#DATE` oder `#HHMM` zeigen Uhrzeit und Datum; ohne Segmentnamen erscheinen Datum und Uhrzeit. Schriftgröße, Geschwindigkeit, Farbverlauf und ab WLED 16.0 eigene Schriften (über PixelForge, Reiter „Text“) sind einstellbar.

**Text über einem Hintergrundeffekt:** Legen Sie zwei gleich große Segmente an. Im ersten Segment stellen Sie den Hintergrundeffekt ein, im zweiten (höhere Segmentnummer) den Effekt „Scrolling Text“. Beim zweiten Segment wählen Sie bei „Blend mode“ die Einstellung „Stencil“, damit der schwarze Texthintergrund durchsichtig wird. In WLED 0.14 und 0.15 gab es dafür das Häkchen „Overlay“.
