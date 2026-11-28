---
id: "what-do-i-need"
category: "first-steps"
order: 1
title: "What do I need for WLED?"
slug: "What_do_I_need_for_WLED"
legacy: ["What_do_I_need_for_WLED"]
checked: "16.0.1"
description: "To try WLED, an ESP32 board, a 5 V power supply and an LED strip are enough. A permanent setup also needs a level shifter, fuses and aluminium profiles."
---

That depends on whether you just want to try WLED or build a reliable and safe installation.

**To try it out**, an ESP32 board (for example an "ESP32 D1 mini"), a 5 V power supply and a 5 V LED strip with 30 to 90 LEDs are enough. ESP8266 boards (D1 mini, NodeMCU) still work but are no longer recommended for new projects because they have little memory. You can install the software with the WLED Installer, for example.

![](pic10)

**For a permanent installation** you also need to consider:

1. A level shifter is needed for reliable data transmission; with 12 V and 24 V strips it is essential. You can build it yourself or use a ready-made controller that already includes level shifter, fuse and terminals (example: [ABC! WLED Controller](https://shop.myhome-control.de/ABC-WLED-Controller-5-24-V)).
2. For safety, wiring (length, cross-section, terminals) and fuses must be planned. Long LED strips also need [power injection](faq:power-injection). The WLED Calculator helps with the planning.
3. LED strips get warm during operation and can overheat in case of a fault. It is best to install them in aluminium profiles. These act as heat sinks, extend the life of the LEDs and protect the surroundings from fire in case of a fault.

   ![](pic11)
4. So that the LEDs do not consume power when switched off, WLED can control a relay or an electronic switch that disconnects the strip supply (see [](faq:power-off-relay)).
