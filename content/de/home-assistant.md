---
id: "home-assistant"
category: "software"
order: 10
title: "Wie binde ich WLED in Home Assistant ein?"
slug: "Wie_binde_ich_WLED_in_Home_Assistant_ein"
checked: "16.0.1"
description: "Home Assistant findet WLED meist automatisch und steuert Farben, Effekte, Presets und Segmente. Alternativ geht es über MQTT."
keywords: ["Hausautomation", "Smart Home", "MQTT"]
---

Home Assistant hat eine fertige WLED-Integration. Meist wird der Controller automatisch gefunden (*Einstellungen → Geräte & Dienste*); sonst fügen Sie die Integration „WLED“ hinzu und tragen die IP-Adresse ein. Damit lassen sich Ein/Aus, Helligkeit, Farbe, Effekte, Paletten, Presets und Segmente steuern.

Alternativ geht es über MQTT (*Config → Sync Interfaces*, Abschnitt „MQTT“). Nach dem Update auf WLED 16.0 kann sich der Hostname geändert haben; prüfen Sie dann die Integration.
