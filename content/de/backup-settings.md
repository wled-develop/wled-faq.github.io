---
id: "backup-settings"
category: "software"
order: 8
title: "Wie sichere ich Einstellungen und Presets?"
slug: "Wie_sichere_ich_Einstellungen_und_Presets"
checked: "16.0.1"
description: "Unter Security & Updates sichern Sie Presets und Konfiguration als Dateien. Passwörter werden nicht mitgesichert."
---

Unter *Config → Security & Updates* im Abschnitt „Backup & Restore“ gibt es „Backup presets“ (Datei `presets.json`) und „Backup configuration“ (Datei `cfg.json`). Mit „Restore“ laden Sie die Dateien wieder hoch; vorhandene Daten werden dabei überschrieben.

**Passwörter (WLAN, OTA usw.) werden nicht mitgesichert** und müssen nach einem Restore neu eingetragen werden. Eine Sicherung vor jedem Update und vor größeren Umbauten ist empfehlenswert.
