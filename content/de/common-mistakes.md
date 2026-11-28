---
id: "common-mistakes"
category: "first-steps"
order: 6
title: "Was sind die häufigsten Fehler bei der Inbetriebnahme?"
slug: "Was_sind_die_haeufigsten_Fehler_bei_der_Inbetriebnahme_von_WLED"
legacy: ["Was_sind_die_haeufigsten_Fehler_bei_der_Inbetriebnahme_von_WLED"]
checked: "16.0.1"
description: "Die häufigsten Fehler: Streifen falsch herum angeschlossen, falscher GPIO, Stromlimiter auf 850 mA, falscher LED-Typ oder fehlende gemeinsame Masse."
keywords: ["LEDs leuchten nicht", "geht nicht", "falsche Farben", "dunkel", "Fehler", "Problem"]
---

Die häufigsten Fehler sind:

1. **Streifen von der falschen Seite angeschlossen.** Adressierbare LED-Streifen haben eine Richtung, erkennbar an kleinen Pfeilen bzw. der Beschriftung DI (Eingang) und DO (Ausgang). Die Datenleitung muss am Anfang des Streifens angeschlossen werden, dort wo die Pfeile beginnen.

   ![](pic4)
2. **Falscher GPIO eingestellt.** Unter *Config → LED & Hardware* muss bei „LED outputs“ der GPIO stehen, an dem der Streifen angeschlossen ist. Fertige Controller haben die richtige Belegung meist auf Gehäuse oder Platine aufgedruckt. Ab WLED 16.0 zeigt die Seite *Config → Pin Info*, welche Pins belegt sind.

   ![](pic5)
3. **Stromlimiter noch auf dem Standardwert.** Ab Werk begrenzt WLED den Strom auf 850 mA. Bei vielen LEDs leuchten die LEDs dann sehr schwach oder gehen beim Farbwechsel kurz an und gleich wieder aus. Stellen Sie unter *Config → LED & Hardware* bei „Maximum PSU Current“ den Strom Ihres Netzteils ein; bei mehreren Ausgängen ist „Use per-output limiter“ die bessere Wahl.

   ![](pic6)
4. **Falscher LED-Typ oder falsche Farbreihenfolge.** Den LED-Typ muss man kennen, die Farbreihenfolge (GRB, RGB, BGR …) kann man notfalls ausprobieren. WS2814-Streifen wählt man als „SK6812/WS2814 RGBW“.

   ![](pic7)
5. **Mangelhafte Verkabelung.** Wackelkontakte, kalte Lötstellen und zu dünne Kabel vermeiden. Netzteil, Controller und LED-Streifen brauchen eine gemeinsame Masse (GND). Achten Sie aus Sicherheitsgründen auf ausreichend dimensionierte Kabel und eine passende Sicherung (siehe [](faq:fuse-selection)).
