---
id: "button-count"
category: "controller"
order: 8
title: "How many buttons can I connect?"
slug: "How_many_buttons_can_be_connected_to_a_WLED_controller"
legacy: ["How_many_buttons_can_be_connected_to_a_WLED_controller"]
checked: "16.0.1"
description: "Since WLED 16.0 you can add as many buttons as you like (technically up to 32 on the ESP32). Each button can trigger three presets."
---

Since WLED 16.0 you can add as many buttons as you like in the user interface; the technical limit is 32 (ESP32) or 10 (ESP8266). In practice, the number of free GPIOs is the limit. Each button can trigger three presets: short press, long press and double press.

Before WLED 16.0 the limit was 4 buttons (ESP32) or 2 buttons (ESP8266).
