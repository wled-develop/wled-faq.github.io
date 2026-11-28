---
id: "dmx"
category: "sync"
order: 3
title: "Чи може WLED приймати або надсилати DMX?"
slug: "Can_WLED_receive_or_send_DMX"
checked: "16.0.1"
---

- **Мережею:** WLED приймає E1.31 (sACN) і Art-Net (*Config → Sync Interfaces*, розділ «Network DMX input») у кількох режимах DMX (один колір, керування ефектом, кожен світлодіод окремо, вибір пресета).
- **Кабелем (вхід DMX):** починаючи з WLED 16.0 на ESP32 із прийомопередавачем RS-485 (наприклад, MAX485; приклад: [адаптер RS-485/DMX](https://shop.myhome-control.de/WLED-RS-485-Range-Extender-DMX-Adapter/HW10022)), один всесвіт (universe) із 512 каналами. Виводи вказують у *Config → Sync Interfaces* у полі «Wired DMX Input»; не використовуйте виводи ESP32 з позначеннями RX і TX.
- **Вихід DMX:** лише в самостійно скомпільованій версії (`WLED_ENABLE_DMX`).
