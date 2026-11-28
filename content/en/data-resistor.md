---
id: "data-resistor"
category: "controller"
order: 5
title: "Should there be a resistor in the data line? Which one?"
slug: "Does_a_resistor_have_to_be_installed_in_the_data_line_between_the_WLED_controller_and_the_LED_strip__Which_one"
legacy: ["Does_a_resistor_have_to_be_installed_in_the_data_line_between_the_WLED_controller_and_the_LED_strip__Which_one"]
description: "A resistor of 33 to 100 ohms at the controller output improves the data signal. The 470 ohms often recommended in the past are too high."
keywords: ["resistor", "ohm", "series resistor"]
---

Yes, a resistor directly at the controller output (after the level shifter) makes sense. Typical values are **33 to 100 ohms**; the schematics in this FAQ use 62 to 100 ohms, the level shifter measurements 60 ohms. The 470 ohms often recommended in the past are too high from today's point of view.

It usually works without a resistor as well, but for permanent operation you should add one. Many ready-made controllers already have it built in. More under [](faq:levelshifter-recommended).
