---
id: "home-assistant"
category: "software"
order: 10
title: "Як підключити WLED до Home Assistant?"
slug: "How_do_I_integrate_WLED_into_Home_Assistant"
checked: "16.0.1"
---

У Home Assistant є готова інтеграція WLED. Зазвичай контролер виявляється автоматично (*Settings → Devices & services*); інакше додайте інтеграцію «WLED» і введіть IP-адресу. Після цього можна керувати увімкненням/вимкненням, яскравістю, кольором, ефектами, палітрами, пресетами та сегментами.

Альтернатива — MQTT (*Config → Sync Interfaces*, розділ «MQTT»). Після оновлення до WLED 16.0 ім'я хоста могло змінитися; у такому разі перевірте інтеграцію.
