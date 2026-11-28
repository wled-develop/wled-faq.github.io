---
id: "pir-sensor"
category: "controller"
order: 9
title: "Can I connect a motion sensor (PIR) to a WLED controller?"
slug: "Is_it_possible_to_connect_a_motion_detector_PIR_sensor_to_a_WLED_controller"
legacy: ["Is_it_possible_to_connect_a_motion_detector_PIR_sensor_to_a_WLED_controller"]
checked: "16.0.1"
description: "A PIR sensor such as the HC-SR501 is set up as a button of type Switch or PIR sensor, so that motion switches the LEDs on and off."
---

Yes. There are two kinds of sensors:

1. **With adjustable sensitivity and hold time**, for example HC-SR501. These sensors are connected like a switch and configured as a button of type "Switch" or "PIR sensor". Do not use Button 0, because it has a special role (holding it for 5 seconds opens the access point, more than 10 seconds resets the settings).
2. **Without adjustment**, for example HC-SR602. For these sensors (or for several sensors with an adjustable delay) there is the usermod "PIR sensor switch". It is not included in the official builds; WLED has to be compiled for it.

![](pic40)

The **HC-SR501** in detail:

1. **Three connections:** GND, supply 5 to 12 V and data signal with 3.3 V level. GND and supply go directly to a 5 V or 12 V power supply, the data signal directly to a GPIO of the ESP.
2. **Jumper for two modes:** in position 1, the data signal goes HIGH (3.3 V) for the set hold time when motion is detected, then LOW again even if there is still motion; after a blocking time of about 2.5 s it goes HIGH again. In position 2, the signal stays HIGH as long as motion is detected and only goes LOW after the hold time without motion. Position 2 is usually the right choice.
3. **Potentiometer for the hold time:** fully counterclockwise about 3 to 5 s, middle about 100 s, fully clockwise about 200 s.
4. **Potentiometer for the sensitivity:** about 3 to 7 m; turning it clockwise reduces it.

In WLED there are two options:

**Option 1, as a switch:** under *Config → LED & Hardware → Buttons*, add a button with the GPIO of the sensor and choose the type "Switch". When motion is detected the LEDs switch on, after the hold time they switch off again.

![](pic41)

**Option 2, as a PIR sensor:** choose the type "PIR sensor" and, under *Config → Time & Macros → Button Action Presets*, enter the preset for "motion detected" at "Off → On" and the preset for "no more motion" at "On → Off". Assign both presets. Without presets this type works the other way round: motion turns the LEDs off, and they turn back on afterwards.

![](pic42)
