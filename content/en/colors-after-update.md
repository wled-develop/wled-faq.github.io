---
id: "colors-after-update"
category: "known-issues"
order: 3
title: "Colors look different after updating to WLED 16.0. Why?"
slug: "After_the_update_to_WLED_16_colors_or_effects_look_different"
checked: "16.0.1"
description: "WLED 16.0 calculates colors and gamma differently, and some effects were merged. Gamma can be set, presets need adjusting."
keywords: ["wrong colors", "gamma", "colors different"]
---

WLED 16.0 calculates colors and gamma in a new way; some colors therefore look different. Gamma correction and gamma value can be set under *Config → LED & Hardware* in the section "Color & White".

In addition, some effects were changed or merged: "Meteor Smooth" became part of "Meteor" (option "Smooth"), its former number now belongs to the effect "Copy Segment". Presets using such effects need to be adjusted. WLED 16.0.1 restored the previous look of several effects.
