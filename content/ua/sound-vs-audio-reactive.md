---
id: "sound-vs-audio-reactive"
category: "sound-reactive"
order: 1
title: "Яка різниця між Sound Reactive і Audio Reactive WLED?"
slug: "What_is_the_difference_between_Sound_Reactive_and_Audio_Reactive_WLED"
legacy: ["tab9faq1"]
checked: "16.0.1"
---

По суті обидві назви означають одне й те саме: світлодіоди реагують на музику або звуки. Раніше в оригінальній програмі WLED такої функції не було, тому з'явився окремий форк **Sound Reactive WLED** (SR-WLED). На його основі пізніше для оригіналу було розроблено Usermod **Audioreactive**.

Сьогодні використовують оригінальну програму WLED: Audioreactive починаючи з 0.15 входить до всіх офіційних версій (крім варіантів на 1 МБ для ESP01), і його потрібно лише ввімкнути в розділі *Config → Usermods*. Для власного мікрофона або лінійного входу потрібен ESP32 (краще класичний або ESP32-S3; S2 і C3 повільніші). ESP8266 може лише приймати аудіодані від іншого контролера WLED («Audio Sync»). SR-WLED більше не розвивається.
