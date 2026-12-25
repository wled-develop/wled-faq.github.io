---
id: "security"
category: "software"
order: 9
title: "Wie schütze ich meinen WLED-Controller (PIN, Update-Sperre)?"
slug: "Wie_schuetze_ich_meinen_WLED_Controller"
checked: "16.1.0"
description: "Settings PIN, Update-Sperre mit Passwort und Updates nur aus dem eigenen Netz schützen WLED im Heimnetz. Eine Verschlüsselung gibt es nicht."
---

WLED hat keine Benutzeranmeldung und keine Verschlüsselung. Im Heimnetz können Sie es unter *Config → Security & Updates* trotzdem absichern:

- **Settings PIN** (4 Ziffern): schützt die Einstellungsseiten.
- **Lock wireless (OTA) software update** mit Passwort: verhindert fremde Firmware-Updates; optional wird auch der Zugriff auf die WLAN-Einstellungen gesperrt.
- **Only allow update from same network/WiFi** (Standard an): Updates nur aus dem eigenen Netz.
- **Schutz vor fremden Webseiten** (ab WLED 16.1, immer aktiv): Eine Webseite, die Sie im Browser öffnen, kann nicht mehr unbemerkt Einstellungen ändern, Dateien hochladen oder Firmware aufspielen. Presets sind davon ausgenommen.

Die Übertragung ist unverschlüsselt. Verwenden Sie deshalb keine PIN, die Sie auch anderswo nutzen, und machen Sie WLED nie per Portweiterleitung aus dem Internet erreichbar (siehe [](faq:internet-control)).
