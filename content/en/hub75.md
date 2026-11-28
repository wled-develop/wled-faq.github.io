---
id: "hub75"
category: "settings-2d"
order: 6
title: "Can WLED control HUB75 LED panels?"
slug: "Can_WLED_control_HUB75_LED_panels"
checked: "16.0.1"
description: "Since 16.0, WLED drives HUB75 matrix panels with ribbon cables using separate firmware variants, for example for ESP32 and ESP32-S3."
---

Yes, since WLED 16.0 with separate firmware variants (e.g. "ESP32_HUB75" or "ESP32-S3_16MB_opi_HUB75", and for specific boards such as the Adafruit Matrixportal). The normal firmware does not include HUB75 support.

HUB75 panels are the typical matrix panels with a ribbon cable; they are driven differently from WS2812 strips.
