---
id: "microphones"
category: "sound-reactive"
order: 2
title: "Welche Mikrofone eignen sich für Sound Reactive?"
slug: "Welche_Mikrofone_kann_ich_fuer_Sound_Reactive_WLED_verwenden"
legacy: ["Welche_Mikrofone_kann_ich_fuer_Sound_Reactive_WLED_verwenden"]
checked: "16.0.1"
description: "Für Audioreactive eignen sich digitale I2S- und PDM-Mikrofone. Analoge Mikrofone gehen nur am klassischen ESP32 und klingen schlechter."
keywords: ["Mikrofon", "Mikrophon", "Audio", "Musik"]
---

Unterstützt werden:

1. **Digitale I2S-Mikrofone** (zum Beispiel ICS-43434, INMP441, SPH0645): beste Qualität, an allen ESP32-Typen. Sie brauchen drei GPIOs (SD, WS, SCK). Beim INMP441 sind viele Fälschungen im Umlauf (siehe [](faq:inmp441)).

   ![](pic27)
2. **PDM-Mikrofone** (zum Beispiel SPM1423): ebenfalls digital und von guter Qualität, sie brauchen nur zwei GPIOs. Sie funktionieren am klassischen ESP32 und am ESP32-S3, nicht am S2 und C3 (Beispiel: [PDM-Mikrofon](https://shop.myhome-control.de/PDM-Digitales-Mikrofon-fuer-WLED)).
3. **Analoge Mikrofone** (zum Beispiel MAX4466, MAX9814): einfach anzuschließen, aber mit deutlich schlechterer Qualität. Nur am **klassischen ESP32** und nur an den Pins GPIO32 bis GPIO39 (Standard GPIO36); nicht am ESP8266, S2, S3 oder C3.

Typ und GPIOs stellen Sie unter *Config → Usermods → AudioReactive* ein; nach einer Änderung ist ein Neustart nötig.
