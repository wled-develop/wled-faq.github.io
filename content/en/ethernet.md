---
id: "ethernet"
category: "controller"
order: 11
title: "Can a WLED controller use Ethernet (LAN)?"
slug: "Can_the_WLED_Controller_be_connected_via_Ethernet_LAN_instead_of_wireless"
legacy: ["Can_the_WLED_Controller_be_connected_via_Ethernet_LAN_instead_of_wireless"]
checked: "16.0.1"
description: "Ethernet works with a classic ESP32, an Ethernet build of WLED and LAN8720 hardware. ESP32-S3, -C3 and W5500 are not supported."
---

Yes, with a **classic ESP32** and suitable Ethernet hardware: a board with a built-in LAN port or an Ethernet adapter with a LAN8720 chip.

1. Install a WLED version with Ethernet support (officially "ESP32_Ethernet", also available in the WLED Installer; ready-made controllers often have their own version).
2. Under *Config → WiFi & Network*, choose the matching entry at "Ethernet Type", for example "ESP32-POE", "WT32-ETH01", "QuinLED …" or "ABC! WLED V43 & compatible" for the [Ethernet adapter](https://shop.myhome-control.de/Ethernet-Adapter-fuer-WLED-Controller/HW10016) of the same name, and press "Save & Connect".

Ethernet permanently uses several GPIOs (including 19, 21, 22, 25, 26 and 27), which are then not available for LEDs. ESP32-S2, -S3 and -C3 as well as adapters with a W5500 chip are not supported by WLED 16.0.1.
