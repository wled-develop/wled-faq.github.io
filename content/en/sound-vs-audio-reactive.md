---
id: "sound-vs-audio-reactive"
category: "sound-reactive"
order: 1
title: "Sound Reactive or Audio Reactive: what is the difference?"
slug: "What_is_the_difference_between_Sound_Reactive_and_Audio_Reactive_WLED"
legacy: ["What_is_the_difference_between_Sound_Reactive_and_Audio_Reactive_WLED"]
checked: "16.0.1"
description: "Sound Reactive was a separate fork; today Audioreactive is part of WLED. A microphone requires an ESP32."
keywords: ["music", "audio", "sound"]
---

Both basically mean the same: the LEDs react to music or sounds. The original WLED software did not have this function in the past, so a separate fork was created, **Sound Reactive WLED** (SR-WLED). Based on it, the usermod **Audioreactive** was later developed for the original.

Today you use the original WLED software: Audioreactive has been included in all official builds since 0.15 (except the 1 MB variants for the ESP01) and only needs to be enabled under *Config → Usermods*. For your own microphone or a line-in input you need an ESP32 (preferably classic or ESP32-S3; S2 and C3 are slower). An ESP8266 can only receive audio data from another WLED controller ("Audio Sync"). SR-WLED is no longer developed.
