---
id: "usable-gpios"
category: "controller"
order: 12
title: "Which GPIOs can I use?"
slug: "Which_GPIOs_can_I_use"
checked: "16.0.1"
description: "Since WLED 16.0, the Pin Info page shows which pins are suitable. On the ESP32, GPIO6 to 11 are off-limits and GPIO34 to 39 are inputs only."
keywords: ["pins", "pin", "GPIO2"]
---

That depends on the chip and the board. Since WLED 16.0, the page *Config → Pin Info* shows for each pin what it is used for and what it can do. In the LED settings, WLED only offers suitable pins. Some basic rules:

- **ESP32 (classic):** GPIO6 to GPIO11 are connected to the flash memory and must not be used. GPIO34 to GPIO39 are inputs only (suitable for buttons, IR receivers or an analog microphone). With Ethernet, further pins are in use.
- **ESP8266:** GPIO2 (D4) is the best choice for LEDs.
- **ESP32-S3 with PSRAM:** some pins are used by the PSRAM; WLED hides them.

On ready-made controllers the suitable pins are usually printed on the board or case.
