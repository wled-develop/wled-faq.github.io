---
id: "wrong-wifi-password"
category: "first-steps"
order: 5
title: "I entered the wrong Wi-Fi password in WLED. What can I do?"
slug: "_I_have_set_in_WLED_the_wrong_password_for_my_WLAN_what_should_I_do"
legacy: ["_I_have_set_in_WLED_the_wrong_password_for_my_WLAN_what_should_I_do"]
checked: "16.0.1"
description: "With a wrong Wi-Fi password, WLED opens the access point WLED-AP again. If not, hold Button 0 or reinstall WLED via USB."
keywords: ["forgot password", "Wi-Fi password", "WiFi", "reset", "factory reset"]
---

With the default settings, WLED tries to connect to the configured Wi-Fi after starting. If that fails, it opens the access point "WLED-AP" again (setting "AP opens: No connection after boot"). So wait until WLED-AP appears, connect to it and enter the correct password under *Config → WiFi & Network*. Since WLED 0.15 you can store up to three Wi-Fi networks.

If the access point has been disabled ("Never"), a button on Button 0 helps (usually GPIO0, the "BOOT" button on many boards): **hold it for 5 seconds** to open the access point, **hold it for more than 10 seconds** to reset all settings to factory defaults. Without a button, the only way is to reinstall via USB.

![](pic9)
