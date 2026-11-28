---
id: "highest-efficiency"
category: "led-strips"
order: 4
title: "Welche LED-Typen sind am effizientesten (Licht pro Watt)?"
slug: "Welche_LED_Typen_haben_die_hoechste_Effizienz_hoechste_Beleuchtungsstaerke_pro_Watt"
legacy: ["Welche_LED_Typen_haben_die_hoechste_Effizienz_hoechste_Beleuchtungsstaerke_pro_Watt"]
description: "Bei einzelnen Farben sind SK6812 und WS2814 am effizientesten, bei RGB-Weiß der SK6812, am wenigsten effizient ist WS2811."
---

Für einen einfachen Vergleich kann man die gemessenen Beleuchtungsstärken (siehe [](faq:brightest-leds)) dem Stromverbrauch der LEDs (WLED Calculator) gegenüberstellen; beide Werte stammen von denselben Streifen. Bei RGB(W)-Streifen muss man unterscheiden:

1. **Einzelne Farben (Rot, Grün, Blau):** am effizientesten sind SK6812 (5 V, 12 V) und WS2814 (12 V, 24 V). Im Mittelfeld liegen WS2812B, WS2813 und APA102, am wenigsten effizient sind WS2815 (12 V) und WS2811 (12 V, 24 V).
2. **RGB-Weiß:** am effizientesten ist SK6812. Im Mittelfeld liegen WS2812B, WS2813, APA102, WS2814 und WS2815, am wenigsten effizient ist WS2811 (12 V, 24 V).
3. **Separate weiße LED:** WS2814 scheint etwas effizienter zu sein als SK6812; beide liegen nahe beieinander.

Konkrete Zahlen sind hier bewusst nicht angegeben: Beleuchtungsstärke ist ein komplexer Begriff, und die Messungen sind mit großen Unsicherheiten verbunden.
