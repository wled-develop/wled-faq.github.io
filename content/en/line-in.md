---
id: "line-in"
category: "sound-reactive"
order: 4
title: "Can I use a line-out or headphone signal for sound reactive?"
slug: "Can_a_line_out_or_headphone_signal_be_used_as_a_source_for_Sound_Reactive_WLED"
legacy: ["Can_a_line_out_or_headphone_signal_be_used_as_a_source_for_Sound_Reactive_WLED"]
checked: "16.0.1"
description: "A line-out signal can be connected to a classic ESP32 in analog form or digitally via an analog-to-I2S adapter for best quality."
---

Yes, in two ways:

1. **Analog:** the line-out or headphone signal is conditioned with a simple circuit and connected to an ADC input of a **classic ESP32** (GPIO32 to GPIO39, default GPIO36; type "Generic Analog"). This works like an analog microphone. Quality and sensitivity are moderate because the ESP32 ADC is not well suited for audio; often it only works at higher volume. On the ESP8266, S2, S3 and C3 this is not possible with today's Audioreactive.

   ![](pic28)

   A direct connection without a circuit (GND and one audio channel directly to the ESP32) is not technically clean and works sometimes better, sometimes worse.
2. **Digital via an analog-to-I2S adapter** (for example with CS5343, PCM1808 or ES7243): the signal is converted into a digital I2S signal and then works like a digital I2S microphone. An additional pin is needed for the clock signal MCLK; on the classic ESP32 only GPIO 0, 1 or 3 work, on the ESP32-S3 any free pin. MCLK is a high-frequency signal and must be wired short and cleanly. The most reliable option is therefore a ready-made controller with a matching line-in adapter (example: [line-in to I2S adapter](https://shop.myhome-control.de/Line-In-zu-I2S-Adapter-fuer-WLED-Controller/HW10013)). This gives the best quality and sensitivity. In WLED, choose "Generic I2S with Mclk" (e.g. PCM1808, CS5343), "ES7243" or "ES8388".
