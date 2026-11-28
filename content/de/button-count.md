---
id: "button-count"
category: "controller"
order: 8
title: "Wie viele Taster kann man anschließen?"
slug: "Wie_viele_Taster_kann_man_an_einen_WLED_Controller_anbinden"
legacy: ["Wie_viele_Taster_kann_man_an_einen_WLED_Controller_anbinden"]
checked: "16.0.1"
description: "Seit WLED 16.0 lassen sich beliebig viele Taster anlegen (technisch bis 32 beim ESP32). Jeder Taster kann drei Presets auslösen."
---

Seit WLED 16.0 lassen sich in der Oberfläche beliebig viele Taster anlegen; die technische Obergrenze liegt bei 32 (ESP32) bzw. 10 (ESP8266). In der Praxis begrenzen die freien GPIOs die Anzahl. Jeder Taster kann drei Presets auslösen: kurzer Klick, langer Klick und Doppelklick.

Vor WLED 16.0 waren es höchstens 4 Taster (ESP32) bzw. 2 Taster (ESP8266).
