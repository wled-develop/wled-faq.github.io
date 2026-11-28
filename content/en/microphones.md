---
id: "microphones"
category: "sound-reactive"
order: 2
title: "Which microphones work for sound reactive?"
slug: "What_microphones_can_I_use_for_Sound_Reactive_WLED"
legacy: ["What_microphones_can_I_use_for_Sound_Reactive_WLED"]
checked: "16.0.1"
description: "Digital I2S and PDM microphones work best with Audioreactive. Analog microphones only work on the classic ESP32 and sound worse."
keywords: ["microphone", "mic", "audio", "music"]
---

Supported are:

1. **Digital I2S microphones** (for example ICS-43434, INMP441, SPH0645): best quality, on all ESP32 types. They need three GPIOs (SD, WS, SCK). Many fakes of the INMP441 are around (see [](faq:inmp441)).

   ![](pic27)
2. **PDM microphones** (for example SPM1423): also digital and of good quality, they only need two GPIOs. They work on the classic ESP32 and the ESP32-S3, not on the S2 and C3 (example: [PDM microphone](https://shop.myhome-control.de/PDM-Digitales-Mikrofon-fuer-WLED)).
3. **Analog microphones** (for example MAX4466, MAX9814): easy to connect, but with clearly lower quality. Only on the **classic ESP32** and only on pins GPIO32 to GPIO39 (default GPIO36); not on the ESP8266, S2, S3 or C3.

Type and GPIOs are set under *Config → Usermods → AudioReactive*; a restart is needed after a change.
