---
id: "pir-sensor"
category: "controller"
order: 9
title: "Kann ich einen Bewegungsmelder (PIR-Sensor) anschließen?"
slug: "Kann_man_ein_Bewegungsmelder_PIR_Sensor_an_WLED_Controller_anschliessen"
legacy: ["Kann_man_ein_Bewegungsmelder_PIR_Sensor_an_WLED_Controller_anschliessen"]
checked: "16.0.1"
description: "Ein PIR-Sensor wie der HC-SR501 wird als Taster vom Typ Switch oder PIR sensor eingerichtet. So schalten Bewegungen die LEDs ein und aus."
---

Ja. Es gibt zwei Arten von Sensoren:

1. **Mit einstellbarer Empfindlichkeit und Haltezeit**, zum Beispiel HC-SR501. Diese Sensoren schließen Sie wie einen Schalter an und konfigurieren sie als Taster vom Typ „Switch“ oder „PIR sensor“. Verwenden Sie dafür nicht Button 0, denn er hat eine Sonderrolle (5 Sekunden halten öffnet den Access Point, mehr als 10 Sekunden setzt die Einstellungen zurück).
2. **Ohne Einstellmöglichkeit**, zum Beispiel HC-SR602. Für diese Sensoren (oder für mehrere Sensoren mit einstellbarer Nachlaufzeit) gibt es den Usermod „PIR sensor switch“. Er ist in den offiziellen Versionen nicht enthalten; WLED muss dafür selbst kompiliert werden.

![](pic39)

Der **HC-SR501** im Detail:

1. **Drei Anschlüsse:** GND, Versorgung 5 bis 12 V und Datensignal mit 3,3-V-Pegel. GND und Versorgung kommen direkt an ein 5-V- oder 12-V-Netzteil, das Datensignal direkt an einen GPIO des ESP.
2. **Jumper für zwei Betriebsarten:** In Position 1 geht das Datensignal bei Bewegung für die eingestellte Haltezeit auf HIGH (3,3 V) und danach wieder auf LOW, auch wenn noch Bewegung da ist; nach etwa 2,5 s Sperrzeit geht es erneut auf HIGH. In Position 2 bleibt das Signal HIGH, solange Bewegung erkannt wird, und geht erst nach Ablauf der Haltezeit ohne Bewegung auf LOW. Position 2 ist meist die richtige Wahl.
3. **Poti für die Haltezeit:** ganz gegen den Uhrzeigersinn etwa 3 bis 5 s, Mitte etwa 100 s, ganz im Uhrzeigersinn etwa 200 s.
4. **Poti für die Empfindlichkeit:** etwa 3 bis 7 m; im Uhrzeigersinn gedreht wird sie geringer.

In WLED gibt es zwei Möglichkeiten:

**Option 1, als Schalter:** Unter *Config → LED & Hardware → Buttons* einen Taster mit dem GPIO des Sensors anlegen und den Typ „Switch“ wählen. Bei Bewegung gehen die LEDs an, nach Ablauf der Haltezeit wieder aus.

![](pic41)

**Option 2, als PIR-Sensor:** Typ „PIR sensor“ wählen und unter *Config → Time & Macros → Button Action Presets* bei „Off → On“ das Preset für „Bewegung erkannt“ und bei „On → Off“ das Preset für „keine Bewegung mehr“ eintragen. Weisen Sie beide Presets zu. Ohne Presets verhält sich dieser Typ umgekehrt: Bei Bewegung gehen die LEDs aus, danach wieder an.

![](pic42)
