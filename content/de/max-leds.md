---
id: "max-leds"
category: "controller"
order: 2
title: "Wie viele LEDs kann ein WLED-Controller ansteuern?"
slug: "Wie_viele_LEDs_kann_ein_WLED_Controller_ansteuern"
legacy: ["Wie_viele_LEDs_kann_ein_WLED_Controller_ansteuern"]
checked: "16.0.1"
description: "Ein ESP8266 schafft etwa 500 bis 700 LEDs, ein ESP32 deutlich mehr. Pro Ausgang empfiehlt WLED höchstens 800 LEDs für flüssige Effekte."
keywords: ["Anzahl", "FPS", "Bildrate", "wie viele"]
---

Das hängt vor allem davon ab, wie flüssig die Effekte laufen sollen. Richtwerte:

- **ESP8266:** bis etwa 500 bis 700 LEDs (technische Obergrenze 1536). Bei 500 LEDs sind etwa 30 Bilder pro Sekunde möglich.
- **ESP32:** etwa 1000 LEDs mit rund 70 Bildern pro Sekunde, 4000 LEDs mit rund 18 Bildern pro Sekunde. Mehr ist möglich, schnelle Effekte werden dann aber ruckelig.
- **Pro Ausgang** empfiehlt WLED höchstens 800 LEDs (sonst zeigen die LED-Einstellungen eine Warnung), technisch sind bis zu 2048 möglich. Ein Ausgang überträgt bei WS281x rund 33 LEDs pro Millisekunde; 800 LEDs an einem Ausgang ergeben also höchstens etwa 40 Bilder pro Sekunde. Die höheren Werte oben gelten, wenn die LEDs auf mehrere Ausgänge verteilt sind.

Die LED-Einstellungsseite zeigt außerdem, wie viel LED-Speicher belegt ist. Werden die Daten über das Netzwerk geliefert (E1.31, Art-Net, DDP), kann zusätzlich das WLAN zum Engpass werden.
