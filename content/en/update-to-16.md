---
id: "update-to-16"
category: "software"
order: 7
title: "How do I update to WLED 16? What should I consider?"
slug: "How_do_I_update_WLED_to_version_16_What_should_I_consider"
checked: "16.1.0"
description: "Back up before updating to WLED 16.0, choose the matching file and be careful with old ESP32 bootloaders. Check your effects afterwards."
keywords: ["update", "upgrade", "OTA", "firmware"]
---

**The current version is WLED 16.1.0.** It fixes security problems, and the WLED developers recommend that everyone installs it.

1. **Back up first:** download presets and configuration (see [](faq:backup-settings)).
2. **Update over Wi-Fi:** under *Config → Security & Updates*, in the section "Software Update", click "Update WLED" and choose the right file for 16.1.0 (same chip, same variant). If "Lock wireless (OTA) software update" is enabled, unlock it with the password first.
3. **Classic ESP32 with 0.14 or 0.15:** many older installations have an old bootloader. The update over Wi-Fi to 16.0 usually works, but a residual risk remains. If you cannot easily reflash the controller via USB, be careful. Controllers installed with the WLED Installer (wled-install.github.io) already have a newer bootloader.
4. **Check after the update:** the effect "Meteor Smooth" was merged into "Meteor" (option "Smooth"); presets using it show the new effect "Copy Segment" after the update and need to be changed. Effect numbers 53, 151 and 161 have also been reassigned. The host name may also have changed (important e.g. for Home Assistant or fixed IP assignments in the router).

If something goes wrong, the update page offers "Revert update", and since 16.0 the automatic boot loop detection kicks in.
