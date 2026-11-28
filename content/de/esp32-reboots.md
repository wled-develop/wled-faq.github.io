---
id: "esp32-reboots"
category: "known-issues"
order: 4
title: "ESP32-Controller starten jede Minute neu (behoben in 16.0)"
slug: "WLED_Controller_ESP32_basierte_rebooten_staendig"
legacy: ["WLED_Controller_ESP32_basierte_rebooten_staendig"]
checked: "16.0.1"
description: "Ältere WLED-Versionen starteten mit manchen Routern wie der FRITZ!Box jede Minute neu. Mit WLED 16.0 ist das behoben."
keywords: ["Neustart", "Reboot", "FRITZ!Box"]
---

Ältere WLED-Versionen (0.14 und 0.15 mit dem Standard-ESP32-Build) starten in Verbindung mit manchen Routern etwa jede Minute neu. Bekannt ist das vor allem bei der FRITZ!Box ab FRITZ!OS 7.50, teilweise auch bei Mesh-Systemen. Ursache war die alte ESP-IDF-Version 3.x.

**Lösung: auf WLED 16.0 oder neuer aktualisieren.** Dort basieren alle ESP32-Versionen auf ESP-IDF 4.4. Bei 0.15.x half die Variante „ESP32_V4“.

Tritt das Problem mit WLED 16 weiterhin auf, melden Sie es bitte im WLED-GitHub. Wenn der Controller in einer schnellen Neustartschleife hängt, siehe [](faq:bootloop).
