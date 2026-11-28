---
id: "usable-gpios"
category: "controller"
order: 12
title: "Welche GPIOs kann ich verwenden?"
slug: "Welche_GPIOs_kann_ich_verwenden"
checked: "16.0.1"
description: "Welche Pins sich eignen, zeigt ab WLED 16.0 die Seite Pin Info. Beim ESP32 sind GPIO6 bis 11 tabu, GPIO34 bis 39 sind nur Eingänge."
keywords: ["Pins", "Pin", "Anschluss", "GPIO2"]
---

Das hängt vom Chip und vom Board ab. Ab WLED 16.0 zeigt die Seite *Config → Pin Info* für jeden Pin, wofür er belegt ist und was er kann. In den LED-Einstellungen bietet WLED nur geeignete Pins an. Einige Grundregeln:

- **ESP32 (klassisch):** GPIO6 bis GPIO11 sind mit dem Flash-Speicher verbunden und dürfen nicht verwendet werden. GPIO34 bis GPIO39 sind nur Eingänge (geeignet für Taster, IR-Empfänger oder ein analoges Mikrofon). Mit Ethernet sind weitere Pins fest belegt.
- **ESP8266:** Für LEDs eignet sich am besten GPIO2 (D4).
- **ESP32-S3 mit PSRAM:** Einige Pins sind durch den PSRAM belegt; WLED blendet sie aus.

Bei fertigen Controllern stehen die passenden Pins meist auf der Platine oder dem Gehäuse.
