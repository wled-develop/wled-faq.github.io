---
id: "flickering-0150"
category: "known-issues"
order: 5
title: "LEDs flicker with WLED 0.15 (fixed in 16.0)"
slug: "LED_Flickering_with_WLED_Software_0150_and_newer"
legacy: ["LED_Flickering_with_WLED_Software_0150_and_newer"]
checked: "16.0.1"
description: "The flickering in WLED 0.15 came from the RMT driver and is fixed in WLED 16.0. If needed, the driver can be chosen per output."
keywords: ["flicker", "flickering", "glitch"]
---

In WLED 0.15.0 the LEDs flickered occasionally in some installations, especially with several outputs and a lot of Wi-Fi traffic. The cause was the RMT output driver. This was improved in several steps (0.15.1, 0.15.3) and is solved in **WLED 16.0** with a new high-priority driver. **Recommendation: update to WLED 16.0.1.**

If you still see flickering, WLED 16 lets you choose the driver per output: under *Config → LED & Hardware*, enable "Show Advanced Settings" and set "Driver: RMT" or "I2S" for each output. All I2S outputs must use the same LED type; the page shows how many RMT and I2S channels are in use.

Flickering can also have other causes: a missing level shifter, a missing common ground or a data line that is too long (see [](faq:levelshifter-needed) and [](faq:data-resistor)).
