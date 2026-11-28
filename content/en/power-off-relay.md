---
id: "power-off-relay"
category: "controller"
order: 13
title: "How do I switch off the LED power supply when the LEDs are off?"
slug: "How_do_I_switch_off_the_LED_power_supply_when_the_LEDs_are_off"
checked: "16.0.1"
description: "WLED can drive a relay or an electronic switch via a GPIO to disconnect the LED supply when the LEDs are off and save power."
keywords: ["power consumption", "standby", "relay", "switch off", "idle current"]
---

Addressable LED strips also consume power when switched off, because the driver chips of the LEDs stay powered. WLED can therefore control a relay or an electronic switch that disconnects the strip supply.

Enter the GPIO under *Config → LED & Hardware* in the section "Relay" (enable "Invert" or "Open drain" if needed). When switching on, WLED first switches the relay and sends the LED data shortly afterwards.

For several independent relays there is the usermod "multi_relay" (requires your own build). There are also ready-made add-on boards with an electronic switch (example: [Switch Board](https://shop.myhome-control.de/ABC-WLED-Switch-Board/HW10021)) and controllers with a built-in switch-off MOSFET.
