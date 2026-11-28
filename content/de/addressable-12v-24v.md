---
id: "addressable-12v-24v"
category: "led-strips"
order: 7
title: "Was ist bei adressierbaren 12-V- und 24-V-LED-Streifen zu beachten?"
slug: "Was_ist_bei_adressierbaren_12V_und_24V_LED_Typen_zu_beachten"
legacy: ["Was_ist_bei_adressierbaren_12V_und_24V_LED_Typen_zu_beachten"]
checked: "16.0.1"
description: "Bei 12-V- und 24-V-Streifen sind oft 3 bzw. 6 LEDs zu einer Gruppe zusammengefasst. In WLED tragen Sie die Zahl der Gruppen ein."
---

- **Pegelwandler:** Ein störungsfreier Betrieb ist meist nur mit einem Pegelwandler möglich (siehe [](faq:levelshifter-needed)).
- **LED-Gruppen:** Bei vielen 12-V- und 24-V-Streifen bilden 3 LEDs (12 V) bzw. 6 LEDs (24 V) eine Gruppe, die nur gemeinsam angesteuert werden kann, zum Beispiel bei WS2811 und vielen WS2814-Streifen. Man spricht von einer logischen LED. WS2815-Streifen sind dagegen trotz 12 V einzeln ansteuerbar.

Tragen Sie in WLED bei „Length“ die Zahl der logischen LEDs (Gruppen) ein. Für WS2815 gibt es beim Ausgang unter „mA/LED“ den Eintrag „12mA (WS2815)“.

![](pic15)
