---
id: "clock-signal"
category: "led-strips"
order: 8
title: "Was ist ein Taktsignal (Clock)?"
slug: "Was_ist_ein_Clock_Signal"
legacy: ["Was_ist_ein_Clock_Signal"]
checked: "16.0.1"
description: "Manche LED-Typen wie APA102 oder WS2801 brauchen neben den Daten ein Taktsignal. Das erlaubt schnellere Übertragung bei vielen LEDs."
---

Die meisten adressierbaren LED-Typen brauchen nur eine Datenleitung; die Übertragungsgeschwindigkeit ist bei ihnen fest vorgegeben.

Manche Typen brauchen zusätzlich ein **Taktsignal (Clock)**, das der Controller über eine zweite Leitung mitsendet. Dafür sind zwei GPIOs nötig, die in WLED beim Ausgang eingetragen werden. Der Vorteil: Die Daten lassen sich schneller übertragen, schnelle Effekte laufen auch bei sehr vielen LEDs flüssig.

In WLED gehören dazu die Typen WS2801, APA102 (auch SK9822), LPD8806, LPD6803 und P9813; die Taktfrequenz ist einstellbar.
