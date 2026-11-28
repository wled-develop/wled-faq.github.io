---
id: "supported-mcus"
category: "controller"
order: 1
title: "Welche Mikrocontroller unterstützt WLED?"
slug: "Welche_Mikrocontroller_Typen_werden_von_WLED_SW_unterstuetzt"
legacy: ["Welche_Mikrocontroller_Typen_werden_von_WLED_SW_unterstuetzt"]
checked: "16.0.1"
description: "WLED 16.0.1 läuft auf ESP32, ESP32-S3, -S2, -C3 und ESP8266. Für neue Projekte sind klassischer ESP32 und ESP32-S3 die beste Wahl."
---

WLED läuft auf Mikrocontrollern von Espressif. Die aktuelle Version 16.0.1 gibt es fertig zum Installieren für **ESP32** (klassisch), **ESP32-S3**, **ESP32-S2**, **ESP32-C3** und **ESP8266**.

- **ESP32 (klassisch) und ESP32-S3** sind die beste Wahl, besonders für viele LEDs, mehrere Ausgänge und Sound Reactive. Nur der klassische ESP32 unterstützt Ethernet und analoge Mikrofone.
- **ESP32-S2 und ESP32-C3** haben nur einen Rechenkern und sind langsamer; für kleine Installationen reichen sie. Einige günstige ESP32-C3-Boards haben einen schlechten WLAN-Empfang.
- **ESP8266** wird noch unterstützt, ist für neue Projekte aber nicht mehr zu empfehlen: wenig Speicher, ab etwa 500 bis 700 LEDs instabil, Sound Reactive nur als Empfänger.
- **ESP32-C5, -C6 und -P4** werden von der offiziellen Version (Stand 16.0.1) nicht unterstützt. Dafür gibt es experimentelle Entwicklungsversionen.
