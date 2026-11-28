---
id: "analog-strips"
category: "led-strips"
order: 5
title: "How do you control analog LED strips?"
slug: "How_do_you_control_analog_LED_strips"
legacy: ["How_do_you_control_analog_LED_strips"]
checked: "16.0.1"
description: "Analog LED strips need one GPIO and one MOSFET stage per color, for example a PWM board or an LED amplifier with optocouplers."
---

In WLED, add an output of type "PWM White", "PWM CCT", "PWM RGB", "PWM RGBW" or "PWM RGBCCT" under *Config → LED & Hardware* and enter a GPIO for each color channel. The PWM frequency can be set; "Normal" is usually right.

In addition, each color channel needs a power stage with a MOSFET. The schematic below shows the principle. MOSFETs are destroyed very quickly by overload; to avoid fire and injuries, add protection against overtemperature and overload. Depending on the type, fuses are too slow for this. Self-protecting MOSFETs or a fire-retardant housing (for example metal) are also options. There are also ready-made power stages with coordinated protection functions, for example the [WLED PWM Board](https://shop.myhome-control.de/WLED-PWM-Board/HW10024) (for 12 V to 48 V strips).

![](pic29)

**LED amplifiers (repeaters, boosters):** common RGB(W) amplifiers can also be used, but only types **with optocouplers**. They contain a MOSFET stage with 1 to 5 channels and are connected like this, for example:

![](pic44)

Caution: meanwhile (as of 2025) many variants without optocouplers are sold in the same housing. They cannot be told apart from the outside, and using them will very likely destroy the controller. So check beforehand whether your amplifier has optocouplers.

There is deliberately **no GND connection** between controller and amplifier here, unlike other WLED circuits. The optocouplers galvanically isolate inputs and outputs of the amplifier, and the amplifier is used slightly differently than usual.

The amplifier inputs can be connected directly to GPIOs (3.3 V level) or, with a ready-made WLED controller, to the data outputs behind the level shifter (5 V level); both together are possible as well:

![](pic46)

The amplifier shown is cheap and has a metal case, but its circuit is very simple:

![](pic48)

As a result, the duty cycle of the PWM signal at the output is slightly distorted. Often this does not matter, but with RGB strips the mixed colors shift a little. A much better (and somewhat more expensive) version with push-pull drivers is described in [this ELV article (PDF, German)](https://files2.elv.com/public/14/1431/143195/Internet/143195_led_rgbw_repeater.pdf); it reproduces the PWM signal very accurately.

Other amplifiers (for example MiBoxer RGBW 5-channel and identical models) reproduce the PWM signal more accurately but need this modification:

![](pic49)

Afterwards they can be used like this:

![](pic51)

Disadvantage: a plastic housing whose fire behavior we have not examined. Special safety precautions may therefore be necessary.

Three more types:

![](pic52)

The first works well, the second only with modified resistors. The third must never be used: it has no optocouplers, and trying it destroys the WLED controller.
