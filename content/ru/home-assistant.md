---
id: "home-assistant"
category: "software"
order: 10
title: "Как подключить WLED к Home Assistant?"
slug: "How_do_I_integrate_WLED_into_Home_Assistant"
checked: "16.0.1"
---

В Home Assistant есть готовая интеграция WLED. Обычно контроллер обнаруживается автоматически (*Settings → Devices & services*); иначе добавьте интеграцию «WLED» и введите IP-адрес. После этого можно управлять включением/выключением, яркостью, цветом, эффектами, палитрами, пресетами и сегментами.

Альтернатива — MQTT (*Config → Sync Interfaces*, раздел «MQTT»). После обновления до WLED 16.0 имя хоста могло измениться; в этом случае проверьте интеграцию.
