---
id: "best-color-quality"
category: "led-strips"
order: 3
title: "Which LED strips offer the best color quality?"
slug: "Which_addressable_LED_strips_offer_the_best_color_quality"
legacy: ["Which_addressable_LED_strips_offer_the_best_color_quality"]
description: "RGBW strips with a separate white LED reach a color rendering index above 80, RGB white only about 20 to 30. Spectra and measurements."
---

Clearly LED strips with a **separate white LED** (RGBW). Pure RGB strips can mix white (RGB white), but the color quality is poor: objects look clearly different in this light than in daylight. RGB white only consists of red, green and blue; many other parts of the spectrum are missing:

![](pic57)

Color quality is often given as color rendering index CRI (Ra, maximum 100); professionals now use the more precise TM-30 method. RGB white reaches about Ra 20 to 30, a separate white LED well above 80 or even above 90. Its spectrum is still far from daylight too, but it is good enough for good color rendering.

If you mix the white LED with RGB white (for more brightness, for example), the color quality drops again. Measurements on two LED types show this:

![](pic58)

![](pic59)

In WLED, "Auto-calculate white channel from RGB" under *Config → LED & Hardware* defines how the white channel is used; "Accurate" replaces the white part of RGB colors with the white LED.
