---
id: "wled-17"
category: "software"
order: 12
title: "What does WLED 17 bring?"
slug: "What_is_new_in_WLED_17"
description: "WLED 17 is still in development and has no release date. New are, among others, ESP32-C6, -C5 and -P4, a new LED driver and more accurate dimming."
keywords: ["WLED 17", "version 17", "new features", "nightly"]
---

**WLED 17 is still in development** (as of 14 December 2026). There is no release date and no binding feature list, and things may still change before the release. For normal use, **WLED 16.0.1** is still the right choice. If you want to try the nightly version, install it with the [WLED Installer](https://wled-install.github.io); it is meant for testing only.

**New in WLED 17:**

- **More chips:** ESP32-C6, ESP32-C5 (including 5 GHz Wi-Fi, the band is selectable) and ESP32-P4. These builds are still experimental and not everything works on them yet.
- **New LED driver** (made by [DedeHai](https://github.com/DedeHai)): uses less memory, allows more LED outputs on the ESP8266 and ESP32-C3 and supports inverted outputs. If LEDs flicker, you can adjust the LED timing from −30 % to +30 % (in the LED settings under "Show Advanced Settings").
- **More LED types,** for example UCS7604 (16-bit RGBW) and WS2915; you can also define your own LED types.
- **Colors and transitions:** more color-accurate dimming (colors may look slightly different after the update). Brightness and CCT of a segment now fade smoothly with transition styles other than "Fade" too (e.g. "Swipe").
- **Boot preset:** it is applied even if realtime data is already arriving at startup.
- **LED maps with gaps:** LEDs connected after the matrix can now be used as an additional strip.
- **Current limiter:** estimates the current of RGB+CCT strips (e.g. WS2805) more accurately.
- **Audio:** analog microphones are meant to work no longer only on the classic ESP32 but also on other ESP32 variants (tested so far: ESP32, C3 and C6). The audio module is still being reworked for 17.
- **Relay:** the delay after switching is adjustable.
- **ESP-NOW:** reimplemented, uses less memory.

**Expected to arrive with 16.1 already, and included in 17:**

- new effects "Analog Clock 2D" and "Xmas Twinkle", "Morse Code" without a custom build, up to 8 meteors in "Meteor", new palette "Fireworks"
- the last received IR code is shown in the LED settings, and timers get their own remove button
- more reliable host names (mDNS)

**Before you switch:**

- The ESP32-C3 supports at most 4096 LEDs (previously 16384).
- If you compile yourself: the audio usermod is called `audioreactive_v1`, "Tetris AI" and "WizLights" now live in their own repositories.
- For ESP32, WLED 17 uses a newer base (ESP-IDF 5). ESP8266 builds are currently still provided.
- How the update from 16 over Wi-Fi works is not documented yet. Wait for the release notes and back up presets and configuration first (see [](faq:backup-settings)).
