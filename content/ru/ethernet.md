---
id: "ethernet"
category: "controller"
order: 11
title: "Можно ли подключить контроллер WLED по Ethernet (LAN)?"
slug: "Can_the_WLED_Controller_be_connected_via_Ethernet_LAN_instead_of_wireless"
legacy: ["tab2faq11"]
checked: "16.0.1"
---

Да, с **классическим ESP32** и подходящим оборудованием Ethernet: платой со встроенным разъёмом LAN или адаптером Ethernet с чипом LAN8720.

1. Установите версию WLED с поддержкой Ethernet (официально «ESP32_Ethernet», её можно выбрать и в WLED Installer; у готовых контроллеров часто есть своя версия).
2. В разделе *Config → WiFi & Network* в поле «Ethernet Type» выберите подходящий вариант, например «ESP32-POE», «WT32-ETH01», «QuinLED …» или «ABC! WLED V43 & compatible» для одноимённого [адаптера Ethernet](https://shop.myhome-control.de/Ethernet-Adapter-fuer-WLED-Controller/HW10016), и нажмите «Save & Connect».

Ethernet постоянно занимает несколько GPIO (в том числе 19, 21, 22, 25, 26 и 27), которые тогда нельзя использовать для светодиодов. ESP32-S2, -S3 и -C3, а также адаптеры с чипом W5500 в WLED 16.0.1 не поддерживаются.
