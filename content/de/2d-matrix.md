---
id: "2d-matrix"
category: "settings-2d"
order: 3
title: "Unterstützt WLED LED-Matrizen (2D)?"
slug: "Unterstuetzt_WLED_2D_LED_Matrizen"
legacy: ["Unterstuetzt_WLED_2D_LED_Matrizen"]
checked: "16.0.1"
description: "Unter 2D Configuration richten Sie LED-Matrizen ein, am schnellsten mit dem Matrix Generator. Danach stehen die 2D-Effekte zur Verfügung."
---

Ja, seit WLED 0.14. Die folgende Beschreibung gilt für WLED 16.0.

Öffnen Sie *Config → 2D Configuration* und wählen Sie bei „Strip or panel“ die Einstellung „2D Matrix“. Am schnellsten geht es mit dem „Matrix Generator“: Panelgröße, Anzahl der Panels, Lage der ersten LED, Orientierung und „Serpentine“ (Zickzack-Verdrahtung) eintragen und „Populate“ drücken. Fehlende Pixel lassen sich über eine „Gap file“ ausblenden.

Stellen Sie außerdem unter *Config → LED & Hardware* die LEDs richtig ein: Gesamtzahl der LEDs, GPIO usw.

![](pic31)

Danach lassen sich die 2D-Effekte nutzen. Auch Bilder können Sie anzeigen (siehe [](faq:matrix-image)).
