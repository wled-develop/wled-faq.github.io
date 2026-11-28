---
id: "which-firmware-file"
category: "first-steps"
order: 2
title: "Which WLED file do I need to install?"
slug: "Which_WLED_file_do_I_need_to_install_on_my_controller"
checked: "16.0.1"
description: "Which WLED file fits an ESP32, ESP32-S3, -S2, -C3 or ESP8266? The easiest way is a web installer that picks the right version for you."
keywords: ["firmware", "bin", "file", "install", "flash"]
---

The easiest way is a web installer such as the WLED Installer: it offers the right version for ABC! controllers and common chips and installs it via USB directly from the browser.

If you choose a file from the WLED releases yourself, go by the chip:

- **Classic ESP32:** `WLED_16.0.1_ESP32.bin`; with Ethernet `…_ESP32_Ethernet.bin`; with PSRAM (WROVER) `…_ESP32_WROVER.bin`.
- **ESP32-S3:** depending on flash and PSRAM, e.g. `…_ESP32-S3_8MB_opi.bin` or `…_16MB_opi.bin`. Flash size and PSRAM type are in the data sheet of the board or module.
- **ESP32-S2:** `…_ESP32-S2.bin`; **ESP32-C3:** `…_ESP32-C3.bin` (if there are problems `…_ESP32-C3-QIO.bin`).
- **ESP8266 with 4 MB flash:** `…_ESP8266.bin`; with 2 MB `…_ESP02.bin` (for updates over Wi-Fi the smaller `…_ESP02.bin.gz`); with 1 MB `…_ESP01.bin` (no updates over Wi-Fi). The `_compat` variants use the older network code of 0.14 and sometimes help with connection problems.

You set the LED pins in the settings after installation; no separate file is needed for that.
