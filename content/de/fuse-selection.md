---
id: "fuse-selection"
category: "wiring"
order: 5
title: "Wie wähle ich eine Sicherung richtig aus?"
slug: "Wie_muss_ich_eine_Sicherung_auswaehlen_"
legacy: ["Wie_muss_ich_eine_Sicherung_auswaehlen_"]
description: "Erst den Betriebsstrom bestimmen, dann Sicherung, Kabel und Klemmen passend auswählen. Wichtig sind Auslösezeiten und Spannungsabfall."
---

Nur eine richtig ausgewählte Sicherung schaltet bei Überlast oder Kurzschluss rechtzeitig ab und verhindert einen Brand. So gehen Sie vor:

1. **Betriebsstrom bestimmen:** den Strom, der dauerhaft durch die Sicherung fließt, zum Beispiel der maximale Strom der LEDs.
2. **Sicherung wählen:** Ihr Nennstrom muss den Betriebsstrom über die ganze Lebensdauer tragen, ohne vorzeitig durchzuschmelzen.
3. **Kabel und Klemmen wählen.** Zwei Punkte sind wichtig:
   - Sie müssen nicht nur den Betriebsstrom tragen, sondern jeden Strom so lange, wie die Sicherung ihn durchlässt. Beispiel: Betriebsstrom 8 A, KFZ-Minisicherung 10 A. Dann müssen die Kabel 11 A dauerhaft tragen, 13,5 A mindestens 600 s, 20 A 5 s und 60 A 100 ms, ohne zu überhitzen (siehe [](faq:fuse-overcurrent)).
   - Der Spannungsabfall darf nicht zu groß werden. Hier zählt neben dem Querschnitt auch die Länge; oft ist deshalb ein größerer Querschnitt nötig, als die Strombelastung allein verlangt.

Einen guten Startpunkt liefert der WLED Calculator. Verwenden Sie Markensicherungen nach ISO 8820-3, zum Beispiel [miniOTO-Sicherungen](https://shop.myhome-control.de/miniOTO-Sicherungen/ZB10004). Billige Nachbauten lösen oft nicht wie spezifiziert aus.
