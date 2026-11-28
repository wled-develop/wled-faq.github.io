---
id: "levelshifter-recommended"
category: "controller"
order: 4
title: "Welche Pegelwandler (Level Shifter) werden empfohlen?"
slug: "Welche_LevelShifter_werden_empfohlen"
legacy: ["Welche_LevelShifter_werden_empfohlen"]
description: "Empfohlen sind schnelle Pegelwandler wie SN74AHCT125. Messungen zeigen, warum I2C-Pegelwandler und TXS0108 bei langen Leitungen versagen."
keywords: ["Pegelwandler", "Level Shifter", "Levelshifter", "74AHCT125"]
---

Adressierbare LED-Streifen werden mit Signalen von 800 kHz bis in den einstelligen MHz-Bereich angesteuert (je nach LED-Typ). Ein Pegelwandler muss deshalb schnell genug sein.

- **Empfohlen:** SN74AHCT125, SN74AHCT32 oder SN74LVC2T45.
- **Bedingt geeignet:** Typen der Reihe SN74HCT (ohne „A“) sind etwas langsamer. Für WS2812B reichen sie, für manche andere LED-Typen nicht.
- **Nicht empfohlen:** fertige bidirektionale I2C-Pegelwandler mit Transistoren. Im Notfall ersetzen Sie dort den Pull-up-Widerstand am Ausgang (meist 10 kOhm) durch höchstens 1 kOhm.

So wird der SN74AHCT125 verschaltet:

![](pic1)

![](pic2)

Bei kurzen Leitungen ist auch ein TXS0108 möglich; er ist fertig auf kleinen Platinen erhältlich:

![](pic3)

**Messvergleich** verschiedener Pegelwandler mit und ohne Widerstand in der Datenleitung:

1. **SN74AHCT ist die beste Wahl.** Mit einem 60-Ohm-Widerstand liefert er bis 2 m Leitungslänge gute Ergebnisse, auch bei 10 m ist das Signal noch gut brauchbar. Wegen seiner steilen Flanken erzeugt er Überschwinger. Dagegen hilft ein EMV-Filter, wie er im [ABC! WLED V43 Controller](https://shop.myhome-control.de/ABC-WLED-Controller-5-24-V) verbaut ist; bei kurzen Leitungen sehr wirksam, bei langen lassen sich die Schwingungen nicht ganz vermeiden.
2. **I2C-Pegelwandler sind zu langsam.** Jede Anstiegsflanke besteht aus einem schnellen Anstieg bis 3,3 V und einem langsamen Anstieg bis 5 V, der oft gar nicht vollständig erreicht wird. Ein Widerstand in der Datenleitung wirkt hier eher schädlich. Ein zusätzlicher 1-kOhm-Widerstand zwischen Ausgang und 5 V beschleunigt den zweiten Teil der Flanke etwas.
3. **TXS0108** ist bei kurzen Leitungen in Ordnung, bei längeren Leitungen aber unbrauchbar.

Gemessen wurde mit einem Oszilloskop direkt am Controller-Ausgang (3,3-V-Pegel vor dem Pegelwandler; Kanal 1, gelb) und am Ende der Datenleitung direkt am LED-Streifen (Kanal 2, blau):

![](pic56)

![](pic54)

![](pic55)

Bei 10 m Leitung ist ein Versatz zwischen beiden Kanälen zu sehen: Bei Lichtgeschwindigkeit (3·10⁸ m/s) sind das etwa 33 ns. Bei 500 ns pro Teilstrich ist das gut sichtbar, spielt aber keine Rolle.
