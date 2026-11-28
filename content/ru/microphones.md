---
id: "microphones"
category: "sound-reactive"
order: 2
title: "Какие микрофоны можно использовать для Sound Reactive WLED?"
slug: "What_microphones_can_I_use_for_Sound_Reactive_WLED"
legacy: ["tab9faq2"]
checked: "16.0.1"
---

Поддерживаются:

1. **Цифровые микрофоны I2S** (например, ICS-43434, INMP441, SPH0645): лучшее качество, на всех типах ESP32. Им нужны три GPIO (SD, WS, SCK). У INMP441 много подделок (см. [](faq:inmp441)).

   ![](pic27)
2. **Микрофоны PDM** (например, SPM1423): тоже цифровые и хорошего качества, им нужны только два GPIO. Работают на классическом ESP32 и на ESP32-S3, но не на S2 и C3 (пример: [микрофон PDM](https://shop.myhome-control.de/PDM-Digitales-Mikrofon-fuer-WLED)).
3. **Аналоговые микрофоны** (например, MAX4466, MAX9814): просто подключаются, но качество заметно хуже. Только на **классическом ESP32** и только на выводах GPIO32–GPIO39 (по умолчанию GPIO36); не на ESP8266, S2, S3 или C3.

Тип и GPIO настраиваются в разделе *Config → Usermods → AudioReactive*; после изменения нужна перезагрузка.
