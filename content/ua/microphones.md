---
id: "microphones"
category: "sound-reactive"
order: 2
title: "Які мікрофони можна використовувати для Sound Reactive WLED?"
slug: "What_microphones_can_I_use_for_Sound_Reactive_WLED"
legacy: ["tab9faq2"]
checked: "16.0.1"
---

Підтримуються:

1. **Цифрові мікрофони I2S** (наприклад, ICS-43434, INMP441, SPH0645): найкраща якість, на всіх типах ESP32. Їм потрібні три GPIO (SD, WS, SCK). INMP441 має багато підробок (див. [](faq:inmp441)).

   ![](pic27)
2. **Мікрофони PDM** (наприклад, SPM1423): теж цифрові й доброї якості, їм потрібні лише два GPIO. Працюють на класичному ESP32 і на ESP32-S3, але не на S2 і C3 (приклад: [мікрофон PDM](https://shop.myhome-control.de/PDM-Digitales-Mikrofon-fuer-WLED)).
3. **Аналогові мікрофони** (наприклад, MAX4466, MAX9814): легко підключаються, але якість помітно гірша. Лише на **класичному ESP32** і лише на виводах GPIO32–GPIO39 (за замовчуванням GPIO36); не на ESP8266, S2, S3 або C3.

Тип і GPIO налаштовуються в розділі *Config → Usermods → AudioReactive*; після зміни потрібне перезавантаження.
