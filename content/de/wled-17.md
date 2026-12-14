---
id: "wled-17"
category: "software"
order: 12
title: "Was bringt WLED 17?"
slug: "Was_ist_neu_in_WLED_17"
description: "WLED 17 ist noch in Entwicklung, ein Termin steht nicht fest. Neu sind unter anderem ESP32-C6, -C5 und -P4, ein neuer LED-Treiber und farbtreueres Dimmen."
keywords: ["WLED 17", "Version 17", "neue Funktionen", "Nightly"]
---

**WLED 17 ist noch in Entwicklung** (Stand: 14. Dezember 2026). Einen Termin oder eine verbindliche Feature-Liste gibt es nicht, und bis zur Veröffentlichung kann sich noch einiges ändern. Für den normalen Betrieb ist **WLED 16.0.1** weiterhin die richtige Wahl. Wer die Nightly-Version testen möchte, installiert sie mit dem [WLED Installer](https://wled-install.github.io); sie ist nur zum Testen gedacht.

**Neu mit WLED 17:**

- **Weitere Chips:** ESP32-C6, ESP32-C5 (auch 5-GHz-WLAN, das Band ist wählbar) und ESP32-P4. Diese Versionen sind noch experimentell, dort funktioniert noch nicht alles.
- **Neuer LED-Treiber** (made by [DedeHai](https://github.com/DedeHai)): braucht weniger Arbeitsspeicher, erlaubt mehr LED-Ausgänge am ESP8266 und ESP32-C3 und kann invertierte Ausgänge. Bei Flackern lässt sich das LED-Timing um −30 % bis +30 % verstellen (in den LED-Einstellungen unter „Show Advanced Settings“).
- **Weitere LED-Typen,** zum Beispiel UCS7604 (RGBW mit 16 Bit) und WS2915; eigene LED-Typen lassen sich definieren.
- **Farben und Übergänge:** farbtreueres Dimmen (Farben können nach dem Update etwas anders aussehen). Helligkeit und CCT eines Segments blenden jetzt auch bei anderen Übergangsarten als „Fade“ (z. B. „Swipe“) weich.
- **Boot-Preset:** wird auch dann angewendet, wenn beim Start schon Echtzeitdaten ankommen.
- **LED-Maps mit Lücken:** LEDs, die nach der Matrix angeschlossen sind, lassen sich jetzt als zusätzlicher Streifen nutzen.
- **Stromlimiter:** schätzt den Strom von RGB+CCT-Streifen (z. B. WS2805) genauer.
- **Audio:** analoge Mikrofone sollen nicht mehr nur am klassischen ESP32 funktionieren, sondern auch an anderen ESP32-Varianten (bisher getestet: ESP32, C3 und C6). Das Audio-Modul wird für 17 noch umgebaut.
- **Relais:** die Verzögerung nach dem Schalten ist einstellbar.
- **ESP-NOW:** neu umgesetzt, braucht weniger Arbeitsspeicher.

**Kommt voraussichtlich schon mit 16.1 und ist auch in 17 enthalten:**

- neue Effekte „Analog Clock 2D“ und „Xmas Twinkle“, „Morse Code“ ohne eigenen Build, bei „Meteor“ bis zu 8 Meteore, neue Palette „Fireworks“
- Anzeige des zuletzt empfangenen IR-Codes in den LED-Einstellungen, eigene Schaltfläche zum Entfernen von Zeitsteuerungen
- zuverlässigere Hostnamen (mDNS)

**Vor dem Umstieg:**

- Am ESP32-C3 sind höchstens 4096 LEDs möglich (bisher 16384).
- Wer selbst kompiliert: Der Audio-Usermod heißt `audioreactive_v1`, „Tetris AI“ und „WizLights“ liegen in eigenen Repositories.
- Für ESP32 nutzt WLED 17 eine neuere Grundlage (ESP-IDF 5). ESP8266 wird derzeit weiterhin gebaut.
- Wie das Update von 16 per WLAN abläuft, ist noch nicht dokumentiert. Warten Sie die Versionshinweise ab und sichern Sie vorher Presets und Konfiguration (siehe [](faq:backup-settings)).
