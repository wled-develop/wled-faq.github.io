---
id: "dmx"
category: "sync"
order: 3
title: "Может ли WLED принимать или отправлять DMX?"
slug: "Can_WLED_receive_or_send_DMX"
checked: "16.0.1"
---

- **По сети:** WLED принимает E1.31 (sACN) и Art-Net (*Config → Sync Interfaces*, раздел «Network DMX input») в нескольких режимах DMX (один цвет, управление эффектом, каждый светодиод отдельно, выбор пресета).
- **По кабелю (вход DMX):** начиная с WLED 16.0 на ESP32 с приёмопередатчиком RS-485 (например, MAX485; пример: [адаптер RS-485/DMX](https://shop.myhome-control.de/WLED-RS-485-Range-Extender-DMX-Adapter/HW10022)), одна вселенная (universe) с 512 каналами. Выводы указывают в *Config → Sync Interfaces* в поле «Wired DMX Input»; не используйте выводы ESP32 с обозначениями RX и TX.
- **Выход DMX:** только в самостоятельно скомпилированной версии (`WLED_ENABLE_DMX`).
