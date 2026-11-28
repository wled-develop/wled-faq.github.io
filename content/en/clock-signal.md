---
id: "clock-signal"
category: "led-strips"
order: 8
title: "What is a clock signal?"
slug: "What_is_a_clock_signal"
legacy: ["What_is_a_clock_signal"]
checked: "16.0.1"
description: "Some LED types such as APA102 or WS2801 need a clock signal in addition to data. This allows faster transmission with many LEDs."
---

Most addressable LED types only need a data line; their transmission speed is fixed.

Some types also need a **clock signal**, which the controller sends over a second line. This requires two GPIOs, entered for the output in WLED. The advantage: data can be transmitted faster, so fast effects run smoothly even with very many LEDs.

In WLED these are the types WS2801, APA102 (also SK9822), LPD8806, LPD6803 and P9813; the clock frequency can be set.
