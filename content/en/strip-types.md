---
id: "strip-types"
category: "led-strips"
order: 1
title: "Which LED strip types are supported by WLED?"
slug: "Which_LED_strip_types_are_supported_by_WLED_software"
legacy: ["Which_LED_strip_types_are_supported_by_WLED_software"]
checked: "16.0.1"
description: "WLED controls digital LED strips such as WS2812B, WS2815, SK6812, WS2814 and APA102, as well as analog single-color, CCT and RGB strips."
---

WLED makes most sense with **digital, addressable LED strips**, where each LED or LED group is controlled individually. Supported are, among others:

- WS2811, WS2812B, WS2813 and WS2815 (all as "WS281x")
- SK6812 and WS2814 (RGBW), TM1814, TM1829, TM1914, UCS8903, UCS8904, APA106
- WS2805, FW1906 and SM16825 (RGB plus warm and cold white)
- Types with a clock line: WS2801, APA102 (also SK9822), LPD8806, LPD6803, P9813

Many new LED types are compatible with one of these protocols.

WLED also controls **analog LED strips**, where all LEDs light up the same: single color, CCT (warm/cold white), RGB, RGBW and RGB with CCT. Each color channel needs a GPIO and a power stage with a MOSFET, for example a [PWM board](https://shop.myhome-control.de/WLED-PWM-Board/HW10024) (for 12 V to 48 V strips) or a suitable LED amplifier (see [](faq:analog-strips)).
