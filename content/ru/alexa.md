---
id: "alexa"
category: "software"
order: 6
title: "Можно ли управлять контроллером WLED с помощью Alexa?"
slug: "Can_WLED_Controller_be_controlled_by_Alexa"
legacy: ["tab5faq6"]
checked: "16.0.1"
---

Да. В разделе *Config → Sync Interfaces* в блоке «Alexa Voice Assistant» включите «Emulate Alexa device», при необходимости измените имя («Alexa invocation name») и сохраните. Затем в приложении Alexa запустите поиск новых устройств; контроллер появится как лампа.

Alexa может включать и выключать, менять яркость и задавать цвета и оттенки белого. С помощью «Also emulate devices to call the first … presets» дополнительно создаются до 9 пресетов в виде отдельных «ламп». Эффекты можно вызывать только через такие пресеты.

![](pic19)
