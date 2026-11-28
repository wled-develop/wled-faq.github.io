---
id: "alexa"
category: "software"
order: 6
title: "Can I control WLED with Alexa?"
slug: "Can_WLED_Controller_be_controlled_by_Alexa"
legacy: ["Can_WLED_Controller_be_controlled_by_Alexa"]
checked: "16.0.1"
description: "With Emulate Alexa device, WLED appears as a light in the Alexa app: on, off, brightness, colors and up to 9 presets by voice."
---

Yes. Under *Config → Sync Interfaces*, in the section "Alexa Voice Assistant", enable "Emulate Alexa device", change the name ("Alexa invocation name") if needed and save. Then search for new devices in the Alexa app; the controller appears as a light.

Alexa can switch on and off, change the brightness and set colors and white tones. With "Also emulate devices to call the first … presets", up to 9 presets are added as separate "lights". Effects can only be started via such presets.

![](pic19)
