---
id: "button"
category: "controller"
order: 7
title: "Kann man einen Taster an einen WLED-Controller anschließen?"
slug: "Kann_man_ein_Taster_an_WLED_Controller_anschliessen"
legacy: ["Kann_man_ein_Taster_an_WLED_Controller_anschliessen"]
checked: "16.0.1"
description: "Taster legen Sie unter LED & Hardware an und weisen unter Button Action Presets Presets für kurzes, langes und doppeltes Drücken zu."
---

Ja. Sie brauchen dafür einen freien GPIO; der Taster kommt zwischen diesen GPIO und Masse (GND).

1. Unter *Config → LED & Hardware → Buttons* mit „+“ einen Taster anlegen, den GPIO eintragen und den Typ wählen (normalerweise „Pushbutton“, für Kipp- oder Wechselschalter „Switch“).
2. Unter *Config → Time & Macros → Button Action Presets* für jeden Taster festlegen, welches Preset bei kurzem, langem und doppeltem Drücken ausgeführt wird („Short press“, „Long press“, „Double press“). Bei einem Schalter heißen die Felder stattdessen „Off → On“ und „On → Off“. „Default Action (0)“ bedeutet die Standardaktion. Die gibt es nur für die ersten beiden Taster: **Button 0** schaltet bei kurzem Druck ein und aus und setzt bei langem Druck eine zufällige Farbe; **Button 1** wechselt bei kurzem Druck zum nächsten Effekt, ändert bei langem Druck die Helligkeit und wechselt bei doppeltem Druck die Palette. Alle weiteren Taster tun ohne zugewiesenes Preset nichts.

Die Presets müssen vorher angelegt sein. Button 0 hat eine Sonderfunktion: 5 Sekunden halten öffnet den Access Point, mehr als 10 Sekunden halten setzt WLED auf Werkseinstellungen zurück.

![](pic12)
