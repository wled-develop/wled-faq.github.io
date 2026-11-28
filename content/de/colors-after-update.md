---
id: "colors-after-update"
category: "known-issues"
order: 3
title: "Nach dem Update auf WLED 16.0 sehen Farben anders aus. Warum?"
slug: "Nach_dem_Update_auf_WLED_16_sehen_Farben_oder_Effekte_anders_aus"
checked: "16.0.1"
description: "WLED 16.0 berechnet Farben und Gamma neu, einige Effekte wurden zusammengelegt. Gamma lässt sich einstellen, Presets müssen angepasst werden."
keywords: ["falsche Farben", "Gamma", "Farbe anders"]
---

WLED 16.0 berechnet Farben und Gamma neu; einige Farben wirken dadurch anders. Unter *Config → LED & Hardware* im Abschnitt „Color & White“ lassen sich Gamma-Korrektur und Gamma-Wert einstellen.

Außerdem wurden einige Effekte geändert oder zusammengelegt: „Meteor Smooth“ ist in „Meteor“ aufgegangen (Option „Smooth“), seine frühere Nummer gehört jetzt dem Effekt „Copy Segment“. Presets mit solchen Effekten müssen angepasst werden. WLED 16.0.1 hat das frühere Aussehen einiger Effekte wiederhergestellt.
