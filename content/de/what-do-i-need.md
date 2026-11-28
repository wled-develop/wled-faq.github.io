---
id: "what-do-i-need"
category: "first-steps"
order: 1
title: "Was brauche ich für WLED?"
slug: "Was_brauche_ich_so_alles_fuer_WLED"
legacy: ["Was_brauche_ich_so_alles_fuer_WLED"]
checked: "16.0.1"
description: "Zum Ausprobieren reichen ESP32-Board, 5-V-Netzteil und LED-Streifen. Für den Dauerbetrieb kommen Pegelwandler, Sicherungen und Aluprofile hinzu."
---

Das hängt davon ab, ob Sie WLED nur ausprobieren oder einen zuverlässigen und sicheren Aufbau machen möchten.

**Zum Ausprobieren** reichen ein ESP32-Board (zum Beispiel ein „ESP32 D1 mini“), ein 5-V-Netzteil und ein 5-V-LED-Streifen mit 30 bis 90 LEDs. ESP8266-Boards (D1 mini, NodeMCU) funktionieren noch, werden für neue Projekte aber nicht mehr empfohlen, weil sie wenig Speicher haben. Die Software installieren Sie zum Beispiel mit dem WLED Installer.

![](pic10)

**Für einen dauerhaften Aufbau** kommt Folgendes hinzu:

1. Für eine zuverlässige Datenübertragung braucht man einen Pegelwandler (Level Shifter); bei 12-V- und 24-V-Streifen ist er unverzichtbar. Man kann ihn selbst aufbauen oder einen fertigen Controller verwenden, bei dem Pegelwandler, Sicherung und Anschlussklemmen bereits eingebaut sind (Beispiel: [ABC! WLED Controller](https://shop.myhome-control.de/ABC-WLED-Controller-5-24-V)).
2. Aus Sicherheitsgründen müssen Verkabelung (Länge, Querschnitt, Klemmen) und Sicherungen geplant werden. Bei langen LED-Streifen braucht man zusätzlich [Zwischeneinspeisungen](faq:power-injection). Bei der Planung hilft der WLED Calculator.
3. LED-Streifen werden im Betrieb warm und können im Fehlerfall überhitzen. Verlegen Sie sie deshalb am besten in Aluprofilen. Diese wirken als Kühlkörper, verlängern die Lebensdauer der LEDs und schützen im Fehlerfall die Umgebung vor einem Brand.

   ![](pic11)
4. Damit die LEDs im ausgeschalteten Zustand keinen Strom verbrauchen, kann WLED ein Relais oder einen elektronischen Schalter steuern, der die Versorgung der Streifen trennt (siehe [](faq:power-off-relay)).
