---
id: "common-mistakes"
category: "first-steps"
order: 6
title: "What are the most common mistakes when setting up WLED?"
slug: "_What_are_the_most_common_mistakes_during_first_steps"
legacy: ["_What_are_the_most_common_mistakes_during_first_steps"]
checked: "16.0.1"
description: "The most common mistakes: strip connected at the wrong end, wrong GPIO, current limiter at 850 mA, wrong LED type or no common ground."
keywords: ["LEDs not working", "not lighting", "wrong colors", "dim", "problem"]
---

The most common mistakes are:

1. **Strip connected at the wrong end.** Addressable LED strips have a direction, shown by small arrows or the labels DI (input) and DO (output). The data line must be connected at the start of the strip, where the arrows begin.

   ![](pic4)
2. **Wrong GPIO configured.** Under *Config → LED & Hardware*, the GPIO the strip is connected to must be entered at "LED outputs". Ready-made controllers usually have the correct pins printed on the case or the board. Since WLED 16.0, the page *Config → Pin Info* shows which pins are in use.

   ![](pic5)
3. **Current limiter still at its default.** By default WLED limits the current to 850 mA. With many LEDs, the LEDs then look very dim or flash briefly and go dark when you change the color. Enter the current of your power supply at "Maximum PSU Current" under *Config → LED & Hardware*; with several outputs, "Use per-output limiter" is the better choice.

   ![](pic6)
4. **Wrong LED type or color order.** You need to know the LED type; the color order (GRB, RGB, BGR …) can be found by trying. WS2814 strips are configured as "SK6812/WS2814 RGBW".

   ![](pic7)
5. **Poor wiring.** Avoid loose contacts, cold solder joints and thin cables. Power supply, controller and LED strip need a common ground (GND). For safety, use cables of sufficient cross-section and a suitable fuse (see [](faq:fuse-selection)).
