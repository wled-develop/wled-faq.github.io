---
id: "ethernet"
category: "controller"
order: 11
title: "Чи можна підключити контролер WLED через Ethernet (LAN)?"
slug: "Can_the_WLED_Controller_be_connected_via_Ethernet_LAN_instead_of_wireless"
legacy: ["tab2faq11"]
checked: "16.0.1"
---

Так, з **класичним ESP32** і відповідним обладнанням Ethernet: платою з вбудованим роз'ємом LAN або адаптером Ethernet із чипом LAN8720.

1. Встановіть версію WLED з підтримкою Ethernet (офіційно «ESP32_Ethernet», її можна вибрати й у WLED Installer; готові контролери часто мають власну версію).
2. У розділі *Config → WiFi & Network* у полі «Ethernet Type» виберіть відповідний варіант, наприклад «ESP32-POE», «WT32-ETH01», «QuinLED …» або «ABC! WLED V43 & compatible» для однойменного [адаптера Ethernet](https://shop.myhome-control.de/Ethernet-Adapter-fuer-WLED-Controller/HW10016), і натисніть «Save & Connect».

Ethernet постійно займає кілька GPIO (зокрема 19, 21, 22, 25, 26 і 27), які тоді не можна використовувати для світлодіодів. ESP32-S2, -S3 і -C3, а також адаптери з чипом W5500 у WLED 16.0.1 не підтримуються.
