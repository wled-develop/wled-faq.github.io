---
id: "supported-mcus"
category: "controller"
order: 1
title: "Which microcontrollers does WLED support?"
slug: "Which_microcontroller_types_are_supported_by_WLED_software"
legacy: ["Which_microcontroller_types_are_supported_by_WLED_software"]
checked: "16.0.1"
description: "WLED 16.0.1 runs on ESP32, ESP32-S3, -S2, -C3 and ESP8266. For new projects, the classic ESP32 and the ESP32-S3 are the best choice."
---

WLED runs on microcontrollers from Espressif. The current version 16.0.1 is available ready to install for **ESP32** (classic), **ESP32-S3**, **ESP32-S2**, **ESP32-C3** and **ESP8266**.

- **ESP32 (classic) and ESP32-S3** are the best choice, especially for many LEDs, several outputs and sound reactive. Only the classic ESP32 supports Ethernet and analog microphones.
- **ESP32-S2 and ESP32-C3** have a single core and are slower; they are fine for small installations. Some cheap ESP32-C3 boards have poor Wi-Fi reception.
- **ESP8266** is still supported but no longer recommended for new projects: little memory, unstable above about 500 to 700 LEDs, sound reactive only as a receiver.
- **ESP32-C5, -C6 and -P4** are not supported by the official version (as of 16.0.1). Experimental development versions exist.
