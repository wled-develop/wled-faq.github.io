---
id: "levelshifter-recommended"
category: "controller"
order: 4
title: "Which level shifters are recommended?"
slug: "Which_LevelShifters_are_recommended"
legacy: ["Which_LevelShifters_are_recommended"]
description: "Fast level shifters such as the SN74AHCT125 are recommended. Measurements show why I2C level shifters and the TXS0108 fail on long lines."
keywords: ["level shifter", "levelshifter", "74AHCT125"]
---

Addressable LED strips are driven with signals from 800 kHz up to the single-digit MHz range (depending on the LED type). A level shifter therefore has to be fast enough.

- **Recommended:** SN74AHCT125, SN74AHCT32 or SN74LVC2T45.
- **Partly suitable:** the SN74HCT series (without "A") is a bit slower. It is fine for WS2812B, but not for some other LED types.
- **Not recommended:** ready-made bidirectional I2C level shifters built with transistors. If you have to use one, replace the pull-up resistor at the output (usually 10 kΩ) with 1 kΩ or less.

This is how the SN74AHCT125 is wired:

![](pic1)

![](pic2)

For short data lines a TXS0108 can also be used; it is available on small ready-made boards:

![](pic3)

**Measurements** of different level shifters with and without a resistor in the data line:

1. **SN74AHCT is the best choice.** With a 60 ohm resistor it gives good results up to 2 m of data line, and even at 10 m the signal is still usable. Because of its steep edges it produces overshoots. An EMC filter helps, as built into the [ABC! WLED V43 Controller](https://shop.myhome-control.de/ABC-WLED-Controller-5-24-V); very effective with short lines, with long lines the oscillations cannot be avoided completely.
2. **I2C level shifters are too slow.** Each rising edge consists of a fast rise to 3.3 V and a slow rise to 5 V, which is often not completed. A resistor in the data line rather makes it worse. An additional 1 kΩ resistor between output and 5 V speeds up the second part of the edge a little.
3. **TXS0108** is OK for short lines, but unusable for longer ones.

Measured with an oscilloscope directly at the controller output (3.3 V level before the level shifter; channel 1, yellow) and at the end of the data line directly at the LED strip (channel 2, blue):

![](pic56)

![](pic54)

![](pic55)

With 10 m of line there is a delay between the two channels: at the speed of light (3·10⁸ m/s) this is about 33 ns. At 500 ns per division it is clearly visible, but does not matter.
