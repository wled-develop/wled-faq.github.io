---
id: "update-to-16"
category: "software"
order: 7
title: "Wie aktualisiere ich auf WLED 16? Was ist zu beachten?"
slug: "Wie_aktualisiere_ich_WLED_auf_Version_16_Was_muss_ich_beachten"
checked: "16.1.0"
description: "Vor dem Update auf WLED 16.0 sichern, die passende Datei wählen und bei alten ESP32-Bootloadern vorsichtig sein. Danach Effekte prüfen."
keywords: ["Update", "aktualisieren", "OTA", "Firmware"]
---

**Aktuell ist WLED 16.1.0.** Die Version schließt Sicherheitslücken; die WLED-Entwickler empfehlen allen, sie zu installieren.

1. **Vorher sichern:** Presets und Konfiguration herunterladen (siehe [](faq:backup-settings)).
2. **Update per WLAN:** unter *Config → Security & Updates* im Abschnitt „Software Update“ auf „Update WLED“ klicken und die passende Datei für 16.1.0 wählen (gleicher Chip, gleiche Variante). Ist „Lock wireless (OTA) software update“ aktiv, muss es vorher mit dem Passwort entsperrt werden.
3. **Klassischer ESP32 mit 0.14 oder 0.15:** Viele ältere Installationen haben einen alten Bootloader. Das Update per WLAN auf 16.0 klappt meistens, ein Restrisiko bleibt. Wer den Controller nicht einfach per USB neu flashen kann, sollte vorsichtig sein. Controller, die mit dem WLED Installer (wled-install.github.io) installiert wurden, haben bereits einen neueren Bootloader.
4. **Nach dem Update prüfen:** Der Effekt „Meteor Smooth“ ist in „Meteor“ aufgegangen (dort die Option „Smooth“); Presets damit zeigen nach dem Update den neuen Effekt „Copy Segment“ und müssen umgestellt werden. Auch die Effektnummern 53, 151 und 161 sind neu belegt. Auch der Hostname kann sich geändert haben (wichtig z. B. für Home Assistant oder feste IP-Zuordnungen im Router).

Geht etwas schief, bietet die Update-Seite „Revert update“, und ab 16.0 greift die automatische Erkennung von Neustartschleifen.
