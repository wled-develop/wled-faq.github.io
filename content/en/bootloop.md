---
id: "bootloop"
category: "known-issues"
order: 2
title: "My controller keeps restarting (boot loop). What can I do?"
slug: "My_controller_keeps_restarting_boot_loop_What_can_I_do"
checked: "16.0.1"
description: "Since WLED 16.0, WLED detects boot loops itself and restores the configuration or firmware. Otherwise reinstall via USB."
keywords: ["bootloop", "reboot", "restart", "crash"]
---

Since WLED 16.0, WLED detects a restart loop itself (5 crashes in a row, each less than 2 minutes after startup) and tries one after the other:

1. to restore the last working configuration,
2. to reset the configuration (the old one is kept as `rst.cfg.json`),
3. on the ESP32, to switch back to the previous firmware.

If that does not help, briefly disconnect power and reinstall WLED via USB, for example with the WLED Installer.

Possible causes are, for example, an unsuitable pin assignment, too many LEDs for the memory, a power supply that is too weak or the wrong firmware variant. If a controller with an older WLED version restarts about every minute, see [](faq:esp32-reboots).
