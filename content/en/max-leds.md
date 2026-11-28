---
id: "max-leds"
category: "controller"
order: 2
title: "How many LEDs can a WLED controller control?"
slug: "How_many_LEDs_can_a_WLED_controller_control"
legacy: ["How_many_LEDs_can_a_WLED_controller_control"]
checked: "16.0.1"
description: "An ESP8266 handles about 500 to 700 LEDs, an ESP32 many more. WLED recommends at most 800 LEDs per output for smooth effects."
keywords: ["how many", "FPS", "frame rate", "number"]
---

That mainly depends on how smooth the effects should be. Rough guide:

- **ESP8266:** up to about 500 to 700 LEDs (technical limit 1536). With 500 LEDs, about 30 frames per second are possible.
- **ESP32:** about 1000 LEDs at around 70 frames per second, 4000 LEDs at around 18 frames per second. More is possible, but fast effects become choppy.
- **Per output**, WLED recommends at most 800 LEDs (otherwise the LED settings show a warning); technically up to 2048 are possible. One WS281x output transfers about 33 LEDs per millisecond, so 800 LEDs on one output give at most about 40 frames per second. The higher values above apply when the LEDs are spread over several outputs.

The LED settings page also shows how much LED memory is used. When data comes over the network (E1.31, Art-Net, DDP), Wi-Fi can become an additional bottleneck.
