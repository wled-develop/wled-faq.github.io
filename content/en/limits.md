---
id: "limits"
category: "software"
order: 11
title: "How many segments, presets and outputs are possible?"
slug: "How_many_segments_presets_and_outputs_are_possible"
checked: "16.0.1"
description: "WLED 16.0.1 allows up to 32 segments (64 with PSRAM), 250 presets and up to 16 digital LED outputs on the ESP32."
---

As of WLED 16.0.1:

- **Segments:** 32 (ESP32), 64 (ESP32 with PSRAM), 16 (ESP8266).
- **Presets:** up to 250.
- **Digital LED outputs:** ESP8266 up to 3, ESP32 up to 16, ESP32-S3 and -S2 up to 12, ESP32-C3 2; plus PWM outputs for analog strips.
- **Buttons:** as many as you like in the interface (technically at most 32, or 10 on the ESP8266).
