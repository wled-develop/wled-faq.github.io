---
id: "levelshifter-needed"
category: "controller"
order: 3
title: "Does a WLED controller really need a level shifter?"
slug: "Is_a_LevelShifter_really_needed_in_WLED_controller"
legacy: ["Is_a_LevelShifter_really_needed_in_WLED_controller"]
description: "The ESP outputs 3.3 V, LED strips expect 5 V. With 12 V and 24 V strips a level shifter is a must, with 5 V strips it is strongly recommended."
keywords: ["level shifter", "levelshifter", "logic level", "3.3 V"]
---

Many 5 V LED strips also work without a level shifter, especially if the wire between controller and strip is very short. However, flickering can occur (for example LEDs briefly flash white), or larger disturbances.

The reason: the microcontroller outputs the data signal at 3.3 V, addressable LEDs expect 5 V. A level shifter adapts the signal level.

- With **12 V and 24 V strips** you usually cannot do without a level shifter.
- With **5 V strips** it is strongly recommended for permanent, trouble-free operation.

Good ready-made WLED controllers have a level shifter built in. Suitable types are listed under [](faq:levelshifter-recommended).
