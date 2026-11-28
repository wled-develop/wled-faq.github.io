---
id: "strip-types"
category: "led-strips"
order: 1
title: "Welche LED-Streifentypen werden von WLED unterstützt?"
slug: "Welche_LED_Streifentypen_werden_von_WLED_SW_unterstuetzt"
legacy: ["Welche_LED_Streifentypen_werden_von_WLED_SW_unterstuetzt"]
checked: "16.0.1"
description: "WLED steuert digitale LED-Streifen wie WS2812B, WS2815, SK6812, WS2814 und APA102 sowie analoge einfarbige, CCT- und RGB-Streifen."
---

Am meisten Sinn ergibt WLED mit **digitalen, adressierbaren LED-Streifen**, bei denen jede LED bzw. LED-Gruppe einzeln angesteuert wird. Unterstützt werden unter anderem:

- WS2811, WS2812B, WS2813 und WS2815 (alle als „WS281x“)
- SK6812 und WS2814 (RGBW), TM1814, TM1829, TM1914, UCS8903, UCS8904, APA106
- WS2805, FW1906 und SM16825 (RGB plus Warm- und Kaltweiß)
- Typen mit Taktleitung: WS2801, APA102 (auch SK9822), LPD8806, LPD6803, P9813

Viele neue LED-Typen sind zu einem dieser Protokolle kompatibel.

WLED steuert auch **analoge LED-Streifen**, bei denen alle LEDs gleich leuchten: einfarbig, CCT (Warm-/Kaltweiß), RGB, RGBW und RGB mit CCT. Pro Farbkanal braucht man einen GPIO und eine Leistungsstufe mit MOSFET, zum Beispiel ein [PWM Board](https://shop.myhome-control.de/WLED-PWM-Board/HW10024) (für 12-V- bis 48-V-Streifen) oder einen geeigneten LED-Verstärker (siehe [](faq:analog-strips)).
