---
id: "button"
category: "controller"
order: 7
title: "Can I connect a button to a WLED controller?"
slug: "Can_I_connect_a_button_to_a_WLED_controller_How"
legacy: ["Can_I_connect_a_button_to_a_WLED_controller_How"]
checked: "16.0.1"
description: "Add buttons under LED & Hardware and assign presets for short, long and double press under Button Action Presets."
---

Yes. You need a free GPIO. The button is connected between this GPIO and ground (GND).

1. Under *Config → LED & Hardware → Buttons*, add a button with "+", enter the GPIO and choose the type (usually "Pushbutton", "Switch" for toggle switches).
2. Under *Config → Time & Macros → Button Action Presets*, choose for each button which preset runs on a short, long and double press ("Short press", "Long press", "Double press"). For a switch, the fields are "Off → On" and "On → Off" instead. "Default Action (0)" means the default action. It only exists for the first two buttons: **Button 0** toggles on/off on a short press and sets a random color on a long press; **Button 1** switches to the next effect on a short press, changes the brightness on a long press and switches the palette on a double press. All other buttons do nothing without an assigned preset.

The presets must exist beforehand. Button 0 has a special function: holding it for 5 seconds opens the access point, holding it for more than 10 seconds resets WLED to factory defaults.

![](pic12)
