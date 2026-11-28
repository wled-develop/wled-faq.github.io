---
id: "highest-efficiency"
category: "led-strips"
order: 4
title: "Which LED types are the most efficient (light per watt)?"
slug: "Which_addressable_LED_types_have_the_highest_efficiency_highest_illuminance_per_watt"
legacy: ["Which_addressable_LED_types_have_the_highest_efficiency_highest_illuminance_per_watt"]
description: "For single colors SK6812 and WS2814 are the most efficient, for RGB white the SK6812; the WS2811 is the least efficient."
---

For a simple comparison, the measured illuminance (see [](faq:brightest-leds)) can be set against the power consumption of the LEDs (WLED Calculator); both come from the same strips. With RGB(W) strips you have to distinguish:

1. **Single colors (red, green, blue):** SK6812 (5 V, 12 V) and WS2814 (12 V, 24 V) are the most efficient. WS2812B, WS2813 and APA102 are in the middle, WS2815 (12 V) and WS2811 (12 V, 24 V) are the least efficient.
2. **RGB white:** SK6812 is the most efficient. WS2812B, WS2813, APA102, WS2814 and WS2815 are in the middle, WS2811 (12 V, 24 V) is the least efficient.
3. **Separate white LED:** WS2814 seems slightly more efficient than SK6812; both are close to each other.

Specific numbers are deliberately not given: illuminance is a complex quantity, and the measurements are subject to large uncertainties.
