---
id: "boot-preset"
category: "settings-2d"
order: 1
title: "How do I start WLED with a specific color or effect?"
slug: "How_can_I_make_the_WLED_set_a_specific_color_or_play_a_specific_effect_on_startup"
legacy: ["How_can_I_make_the_WLED_set_a_specific_color_or_play_a_specific_effect_on_startup"]
checked: "16.1.0"
description: "Create a preset and enter its ID at Apply preset at boot under LED & Hardware. A playlist can be started at boot the same way."
---

In two steps:

1. Create a preset that sets the desired color or effect.
2. Under *Config → LED & Hardware*, section "Power up", enter the number (ID) of the preset at "Apply preset … at boot" and press "Save" at the bottom.

Even quicker: when saving the preset, tick "Apply at boot" in the preset dialog, and WLED enters the ID itself. From WLED 16.1 you can also untick it there again.

In the same way you can start a whole playlist at startup: just enter the ID of the playlist.

![](pic20)
