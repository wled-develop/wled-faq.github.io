---
id: "analog-strips"
category: "led-strips"
order: 5
title: "Wie steuert man analoge LED-Streifen an?"
slug: "Wie_steuert_man_analoge_LED_Streifen_an"
legacy: ["Wie_steuert_man_analoge_LED_Streifen_an"]
checked: "16.0.1"
description: "Analoge LED-Streifen brauchen pro Farbe einen GPIO und eine MOSFET-Stufe, etwa ein PWM-Board oder einen LED-Verstärker mit Optokopplern."
---

In WLED legen Sie unter *Config → LED & Hardware* einen Ausgang vom Typ „PWM White“, „PWM CCT“, „PWM RGB“, „PWM RGBW“ oder „PWM RGBCCT“ an und tragen für jeden Farbkanal einen GPIO ein. Die PWM-Frequenz ist einstellbar; „Normal“ ist meistens richtig.

Zusätzlich braucht jeder Farbkanal eine Leistungsstufe mit einem MOSFET. Das Prinzip zeigt das folgende Schaltbild. MOSFETs werden bei Überlast sehr schnell zerstört; um Brandgefahr und Verletzungen zu vermeiden, gehören Schutzschaltungen gegen Übertemperatur und Überlast dazu. Schmelzsicherungen sind dafür je nach Typ zu langsam. Möglich sind auch selbstschützende MOSFETs oder ein brandhemmendes Gehäuse (zum Beispiel aus Metall). Es gibt auch fertige Leistungsstufen mit aufeinander abgestimmten Schutzfunktionen, zum Beispiel das [WLED PWM Board](https://shop.myhome-control.de/WLED-PWM-Board/HW10024) (für 12-V- bis 48-V-Streifen).

![](pic29)

**LED-Verstärker (Repeater, Booster):** Auch handelsübliche RGB(W)-Verstärker lassen sich nutzen, aber nur Typen **mit Optokopplern**. Sie enthalten eine MOSFET-Stufe mit 1 bis 5 Kanälen und werden zum Beispiel so angeschlossen:

![](pic43)

Achtung: Inzwischen (Stand 2025) gibt es im gleichen Gehäuse viele Varianten ohne Optokoppler. Von außen sind sie nicht zu unterscheiden, und ihr Einsatz zerstört sehr wahrscheinlich den Controller. Prüfen Sie deshalb vorher, ob Ihr Verstärker Optokoppler hat.

Zwischen Controller und Verstärker gibt es hier bewusst **keine GND-Verbindung**, anders als sonst bei WLED-Schaltungen. Die Optokoppler trennen Ein- und Ausgänge des Verstärkers galvanisch, und der Verstärker wird etwas anders genutzt als üblich.

Die Eingänge des Verstärkers können Sie direkt an GPIOs (3,3-V-Pegel) anschließen oder bei einem fertigen WLED-Controller an die Datenausgänge hinter dem Pegelwandler (5-V-Pegel); auch beides zusammen ist möglich:

![](pic45)

Der gezeigte Verstärker ist günstig und hat ein Metallgehäuse, seine Schaltung ist aber sehr einfach:

![](pic47)

Dadurch wird das Tastverhältnis des PWM-Signals am Ausgang etwas verfälscht. Oft ist das unkritisch, bei RGB-Streifen verschieben sich aber die Mischfarben etwas. Eine deutlich bessere (und etwas teurere) Variante mit Push-Pull-Treibern beschreibt [dieser Artikel von ELV (PDF, deutsch)](https://files2.elv.com/public/14/1431/143195/Internet/143195_led_rgbw_repeater.pdf); dort wird das PWM-Signal sehr genau wiedergegeben.

Andere Verstärker (zum Beispiel MiBoxer RGBW 5-Kanal und baugleiche) geben das PWM-Signal genauer wieder, brauchen aber diesen Umbau:

![](pic49)

Danach lassen sie sich so einsetzen:

![](pic50)

Nachteil: ein Kunststoffgehäuse, dessen Brandverhalten wir nicht untersucht haben. Eventuell sind deshalb besondere Sicherheitsvorkehrungen nötig.

Drei weitere Typen:

![](pic52)

Der erste funktioniert gut, der zweite nur mit geänderten Widerständen. Der dritte darf auf keinen Fall verwendet werden: Er hat keine Optokoppler, und ein Versuch zerstört den WLED-Controller.
