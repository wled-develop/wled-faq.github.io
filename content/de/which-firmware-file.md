---
id: "which-firmware-file"
category: "first-steps"
order: 2
title: "Welche WLED-Datei muss ich installieren?"
slug: "Welche_WLED_Datei_muss_ich_fuer_meinen_Controller_installieren"
checked: "16.0.1"
description: "Welche WLED-Datei passt zu ESP32, ESP32-S3, -S2, -C3 oder ESP8266? Am einfachsten wählt ein Web-Installer die richtige Version aus."
keywords: ["Firmware", "bin", "Datei", "installieren", "flashen"]
---

Am einfachsten installieren Sie WLED mit einem Web-Installer wie dem WLED Installer: Er bietet für ABC!-Controller und gängige Chips die passende Version an und spielt sie über USB direkt aus dem Browser auf.

Wer selbst eine Datei aus den WLED-Releases wählt, orientiert sich am Chip:

- **Klassischer ESP32:** `WLED_16.0.1_ESP32.bin`; mit Ethernet `…_ESP32_Ethernet.bin`; mit PSRAM (WROVER) `…_ESP32_WROVER.bin`.
- **ESP32-S3:** je nach Flash und PSRAM, z. B. `…_ESP32-S3_8MB_opi.bin` oder `…_16MB_opi.bin`. Flash-Größe und PSRAM-Typ stehen im Datenblatt des Boards bzw. Moduls.
- **ESP32-S2:** `…_ESP32-S2.bin`; **ESP32-C3:** `…_ESP32-C3.bin` (bei Problemen `…_ESP32-C3-QIO.bin`).
- **ESP8266 mit 4 MB Flash:** `…_ESP8266.bin`; mit 2 MB `…_ESP02.bin` (für Updates per WLAN die kleinere `…_ESP02.bin.gz`); mit 1 MB `…_ESP01.bin` (ohne Updates per WLAN). Die Varianten mit `_compat` nutzen den älteren Netzwerkteil von 0.14 und helfen manchmal bei Verbindungsproblemen.

Die LED-Pins stellen Sie nach der Installation in den Einstellungen ein; dafür braucht man keine eigene Datei.
