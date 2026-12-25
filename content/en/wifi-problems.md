---
id: "wifi-problems"
category: "known-issues"
order: 1
title: "WLED loses the Wi-Fi connection. What can I check?"
slug: "WLED_loses_the_WiFi_connection_What_can_I_check"
checked: "16.0.1"
description: "WLED only uses 2.4 GHz. Check WPA3 settings, reception and Disable WiFi sleep if the Wi-Fi connection drops."
keywords: ["WiFi", "Wi-Fi", "wireless", "connection", "disconnects", "offline"]
---

- WLED only uses **2.4 GHz**. With routers that use one name for 2.4 and 5 GHz, a separate 2.4 GHz network can help.
- **WPA3:** for WLED 16.0 there is an open bug report (#5568) that controllers no longer connect to WPA3 networks (PMF) after the update; it was reported for an ESP32-C3. In that case try the mixed mode WPA2/WPA3.
- Enable "Disable WiFi sleep" under *Config → WiFi & Network*. This slightly increases power consumption but makes the connection more stable. Boards with an external antenna have better reception.
- Since WLED 16.0, WLED connects to the strongest access point of the same network; up to three Wi-Fi networks can be stored.
- On the ESP8266, the versions with `_compat` in the name help with some boards.
