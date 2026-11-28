---
id: "fuse-overcurrent"
category: "wiring"
order: 4
title: "Schützt eine 10-A-Sicherung gegen Ströme über 10 A?"
slug: "Schuetzt_eine_zB_10A_Sicherung_gegen_Stroeme_groesser_als_10A"
legacy: ["Schuetzt_eine_zB_10A_Sicherung_gegen_Stroeme_groesser_als_10A"]
description: "Nein: Eine 10-A-KFZ-Sicherung trägt 13,5 A bis zu 600 s und 20 A bis zu 5 s. Kabel und Klemmen müssen das aushalten."
---

Nein. Der aufgedruckte Wert ist der **Nennstrom** der Sicherung. Was er genau bedeutet, hängt vom Sicherungstyp ab.

Beispiel KFZ-Flachsicherung: Sie wird oft in WLED-Controllern eingesetzt, weil sie bis 32 V für Gleichstrom geeignet ist und es sie mit vielen Nennströmen (1 A bis 40 A) gibt. Ihr Verhalten ist in der Norm ISO 8820-3 festgelegt. Eine 10-A-Sicherung schmilzt dabei nicht sofort bei 10 A:

| Strom | Anteil vom Nennstrom | Zeit bis zum Auslösen |
|:---|---:|:---|
| 11 A | 110 % | mindestens 100 Stunden |
| 13,5 A | 135 % | 0,75 s bis 600 s |
| 20 A | 200 % | 0,15 s bis 5 s |
| 60 A | 600 % | bis 100 ms |

Die Werte gelten bei Raumtemperatur. Alle Bauteile hinter der Sicherung (Kabel, Klemmen, Leiterbahnen) müssen diese Ströme für diese Zeiten aushalten, ohne zu überhitzen.

Achtung: Auf Verkaufsplattformen werden oft billige Nachbauten angeboten, die die Norm nicht erfüllen und nicht richtig auslösen. Wie man eine Sicherung auswählt, steht unter [](faq:fuse-selection).
