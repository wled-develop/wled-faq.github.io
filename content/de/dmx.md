---
id: "dmx"
category: "sync"
order: 3
title: "Kann WLED DMX empfangen oder senden?"
slug: "Kann_WLED_DMX_empfangen_oder_senden"
checked: "16.0.1"
description: "WLED empfängt DMX über das Netzwerk (E1.31, Art-Net) und ab 16.0 auf dem ESP32 per Kabel über einen RS-485-Wandler."
keywords: ["DMX", "RS485", "Lichtpult"]
---

- **Über das Netzwerk:** WLED empfängt E1.31 (sACN) und Art-Net (*Config → Sync Interfaces*, Abschnitt „Network DMX input“), mit verschiedenen DMX-Modi (eine Farbe, Effektsteuerung, jede LED einzeln, Preset-Auswahl).
- **Über Kabel (DMX-Eingang):** ab WLED 16.0 auf dem ESP32 über einen RS-485-Wandler (z. B. MAX485; Beispiel: [RS-485/DMX-Adapter](https://shop.myhome-control.de/WLED-RS-485-Range-Extender-DMX-Adapter/HW10022)), ein Universum mit 512 Kanälen. Die Pins tragen Sie unter *Config → Sync Interfaces* bei „Wired DMX Input“ ein; die mit RX und TX beschrifteten Pins des ESP32 nicht verwenden.
- **DMX-Ausgang:** nur mit einer selbst kompilierten Version (`WLED_ENABLE_DMX`).
