---
id: "ethernet"
category: "controller"
order: 11
title: "Kann ein WLED-Controller über Ethernet (LAN) laufen?"
slug: "Kann_WLED_Controller_ueber_Ethernet_LAN_angeschlossen_werden_anstatt_Wireless"
legacy: ["Kann_WLED_Controller_ueber_Ethernet_LAN_angeschlossen_werden_anstatt_Wireless"]
checked: "16.0.1"
description: "Ethernet geht mit einem klassischen ESP32, einer Ethernet-Version von WLED und LAN8720-Hardware. ESP32-S3, -C3 und W5500 werden nicht unterstützt."
---

Ja, mit einem **klassischen ESP32** und passender Ethernet-Hardware: einem Board mit eingebautem LAN-Anschluss oder einem Ethernet-Adapter mit LAN8720-Chip.

1. Eine WLED-Version mit Ethernet-Unterstützung installieren (offiziell „ESP32_Ethernet“, auch im WLED Installer wählbar; fertige Controller haben oft eine eigene Version).
2. Unter *Config → WiFi & Network* bei „Ethernet Type“ den passenden Eintrag wählen, zum Beispiel „ESP32-POE“, „WT32-ETH01“, „QuinLED …“ oder „ABC! WLED V43 & compatible“ für den gleichnamigen [Ethernet-Adapter](https://shop.myhome-control.de/Ethernet-Adapter-fuer-WLED-Controller/HW10016), und „Save & Connect“ drücken.

Ethernet belegt mehrere GPIOs fest (unter anderem 19, 21, 22, 25, 26 und 27), die dann nicht für LEDs zur Verfügung stehen. ESP32-S2, -S3 und -C3 sowie Adapter mit W5500-Chip werden von WLED 16.0.1 nicht unterstützt.
