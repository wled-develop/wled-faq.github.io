---
id: "realtime-protocols"
category: "sync"
order: 4
title: "Wie steuere ich WLED per E1.31 (sACN), Art-Net oder DDP?"
slug: "Wie_steuere_ich_WLED_per_E131_ArtNet_oder_DDP"
checked: "16.0.1"
description: "WLED empfängt Echtzeitdaten von xLights, LedFx oder Hyperion per DDP, E1.31 und Art-Net. So richten Sie es ein, und wo die Grenzen liegen."
keywords: ["xLights", "sACN", "Art-Net", "DDP"]
---

WLED nimmt Echtzeitdaten von Programmen wie xLights, LedFx oder Hyperion an. Die Einstellungen finden Sie unter *Config → Sync Interfaces*: „Receive UDP realtime“ (für WLED-UDP-Echtzeitdaten, TPM2.net und Hyperion; DDP wird immer angenommen) und „Network DMX input“ (E1.31 oder Art-Net, Start-Universum, DMX-Modus). Während Daten ankommen, ruhen die eigenen Effekte; nach dem eingestellten Timeout (Standard 2,5 Sekunden) läuft WLED normal weiter.

Pro Controller sind höchstens 12 Universen (ESP32), 20 (Ethernet-Version) bzw. 9 (ESP8266) möglich. Für viele LEDs ist DDP wegen des geringeren Overheads besser, und eine Ethernet-Verbindung ist stabiler als WLAN.
