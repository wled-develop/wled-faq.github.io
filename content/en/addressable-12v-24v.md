---
id: "addressable-12v-24v"
category: "led-strips"
order: 7
title: "What should I consider with addressable 12 V and 24 V strips?"
slug: "What_should_I_consider_with_addressable_12V_and_24V_LED_types"
checked: "16.0.1"
description: "On many 12 V and 24 V strips, 3 or 6 LEDs form a group. In WLED you enter the number of groups as the length."
---

- **Level shifter:** trouble-free operation is usually only possible with a level shifter (see [](faq:levelshifter-needed)).
- **LED groups:** on many 12 V and 24 V strips, 3 LEDs (12 V) or 6 LEDs (24 V) form a group that can only be controlled together, for example WS2811 and many WS2814 strips. This is called a logical LED. WS2815 strips, however, can be controlled individually despite 12 V.

In WLED, enter the number of logical LEDs (groups) at "Length". For WS2815, the output offers the entry "12mA (WS2815)" under "mA/LED".

![](pic15)
