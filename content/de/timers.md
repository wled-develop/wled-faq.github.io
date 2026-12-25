---
id: "timers"
category: "presets-playlists"
order: 4
title: "Wie lasse ich Presets zeitgesteuert laufen?"
slug: "Wie_lasse_ich_Presets_zeitgesteuert_laufen"
checked: "16.1.0"
description: "Unter Time & Macros starten Presets zu festen Uhrzeiten oder bei Sonnenauf- und -untergang. Seit WLED 16.0 sind bis zu 64 Timer möglich."
---

Richten Sie unter *Config → Time & Macros* zuerst die Uhrzeit ein (NTP-Server und Zeitzone). Für Sonnenauf- und -untergang tragen Sie außerdem Längen- und Breitengrad ein.

Bei „Time-Controlled Presets“ legen Sie dann Zeitpunkte, Wochentage und das jeweilige Preset fest; auch Zeitpunkte relativ zu Sonnenaufgang und Sonnenuntergang sind möglich. Seit WLED 16.0 sind bis zu 64 Timer möglich (ESP8266: 16). Ab WLED 16.1 entfernen Sie einen Timer mit der Schaltfläche „-“ in seiner Zeile. Außerdem stimmen die Zeiten für Sonnenauf- und -untergang jetzt auch rund um die Sonnenwenden und an Tagen mit Zeitumstellung.
