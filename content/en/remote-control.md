---
id: "remote-control"
category: "controller"
order: 10
title: "Can a WLED controller be controlled with a remote?"
slug: "Can_a_WLED_controller_be_controlled_with_a_remote_control"
legacy: ["Can_a_WLED_controller_be_controlled_with_a_remote_control"]
checked: "16.1.0"
description: "WLED can be controlled with infrared remotes and with ESP-NOW remotes such as the WiZmote. This is how to set up both."
---

Yes, in two ways:

1. **Infrared remote:** the controller needs an IR receiver, recommended are TSOP38238 or KY-022. The receiver has three connections: 3.3 V, GND and IR data; the data line goes to a free GPIO. Enter this GPIO under *Config → LED & Hardware* in the section "IR Remote" and choose the remote type: 24-key RGB, 24-key with CT, 40-key blue, 44-key RGB, 21-key RGB, 6-key black, 9-key red or JSON remote. With "JSON remote" any other remote can be used; the IR codes are then listed in a JSON file uploaded to the controller. From 16.1 WLED shows the code of a button in the LED settings under "Last code received", so you no longer need a serial connection for this.

   ![](pic13)
2. **ESP-NOW remote** (since WLED 0.14), for example the "WiZmote". Under *Config → WiFi & Network*, in the section "ESP-NOW Wireless", enable "Enable ESP-NOW" and save. Then press a button on the remote: its MAC address appears at "Last device seen"; add it with "+" and save. Since WLED 16.0, up to 10 remotes can be paired. For reliable reception, enable "Disable WiFi sleep". Advantage: no receiver is needed, and unlike infrared no line of sight is required.

   ![](pic14)

The buttons "1" to "4" of the WiZmote start presets 1 to 4; if the preset does not exist, a default effect starts. The mapping can be changed with a file `remote.json`. Note: the WiZmote needs two fresh AAA batteries. With weak batteries the blue LED still flashes, but no valid signal arrives.
