---
id: "dmx"
category: "sync"
order: 3
title: "Can WLED receive or send DMX?"
slug: "Can_WLED_receive_or_send_DMX"
checked: "16.0.1"
description: "WLED receives DMX over the network (E1.31, Art-Net) and, since 16.0, by cable on the ESP32 via an RS-485 transceiver."
keywords: ["DMX", "RS485", "lighting console"]
---

- **Over the network:** WLED receives E1.31 (sACN) and Art-Net (*Config → Sync Interfaces*, section "Network DMX input"), with several DMX modes (single color, effect control, every LED individually, preset selection).
- **Over a cable (DMX input):** since WLED 16.0 on the ESP32 with an RS-485 transceiver (e.g. MAX485; example: [RS-485/DMX adapter](https://shop.myhome-control.de/WLED-RS-485-Range-Extender-DMX-Adapter/HW10022)), one universe with 512 channels. Enter the pins under *Config → Sync Interfaces* at "Wired DMX Input"; do not use the pins labelled RX and TX on the ESP32.
- **DMX output:** only with a self-compiled version (`WLED_ENABLE_DMX`).
