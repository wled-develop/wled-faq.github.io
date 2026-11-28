---
id: "esp32-reboots"
category: "known-issues"
order: 4
title: "ESP32 controllers reboot every minute (fixed in 16.0)"
slug: "Reboots_of_ESP32_based_WLED_controllers"
legacy: ["Reboots_of_ESP32_based_WLED_controllers"]
checked: "16.0.1"
description: "Older WLED versions rebooted every minute with some routers such as the FRITZ!Box. This is fixed in WLED 16.0."
keywords: ["reboot", "restart", "FRITZ!Box"]
---

Older WLED versions (0.14 and 0.15 with the standard ESP32 build) reboot about every minute with some routers. This is known mainly for the FRITZ!Box from FRITZ!OS 7.50, sometimes also with mesh systems. The cause was the old ESP-IDF version 3.x.

**Solution: update to WLED 16.0 or newer.** All ESP32 builds are based on ESP-IDF 4.4 there. With 0.15.x, the variant "ESP32_V4" helped.

If the problem still occurs with WLED 16, please report it on the WLED GitHub. If the controller is stuck in a fast reboot loop, see [](faq:bootloop).
