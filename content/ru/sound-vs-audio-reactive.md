---
id: "sound-vs-audio-reactive"
category: "sound-reactive"
order: 1
title: "В чём разница между Sound Reactive и Audio Reactive WLED?"
slug: "What_is_the_difference_between_Sound_Reactive_and_Audio_Reactive_WLED"
legacy: ["tab9faq1"]
checked: "16.0.1"
---

По сути оба названия означают одно и то же: светодиоды реагируют на музыку или звуки. Раньше в оригинальной программе WLED такой функции не было, поэтому появился отдельный форк **Sound Reactive WLED** (SR-WLED). На его основе позже для оригинала был разработан Usermod **Audioreactive**.

Сегодня используют оригинальную программу WLED: Audioreactive начиная с 0.15 входит во все официальные версии (кроме вариантов на 1 МБ для ESP01), и его нужно только включить в разделе *Config → Usermods*. Для собственного микрофона или линейного входа нужен ESP32 (лучше классический или ESP32-S3; S2 и C3 медленнее). ESP8266 может только принимать аудиоданные от другого контроллера WLED («Audio Sync»). SR-WLED больше не развивается.
