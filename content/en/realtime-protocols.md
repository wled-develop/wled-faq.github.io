---
id: "realtime-protocols"
category: "sync"
order: 4
title: "How do I control WLED via E1.31 (sACN), Art-Net or DDP?"
slug: "How_do_I_control_WLED_via_E131_ArtNet_or_DDP"
checked: "16.0.1"
description: "WLED receives real-time data from xLights, LedFx or Hyperion via DDP, E1.31 and Art-Net. How to set it up and where the limits are."
keywords: ["xLights", "sACN", "Art-Net", "DDP"]
---

WLED accepts real-time data from programs such as xLights, LedFx or Hyperion. The settings are under *Config → Sync Interfaces*: "Receive UDP realtime" (for WLED UDP real-time data, TPM2.net and Hyperion; DDP is always accepted) and "Network DMX input" (E1.31 or Art-Net, start universe, DMX mode). While data is arriving, WLED's own effects pause; after the configured timeout (default 2.5 seconds) WLED continues normally.

Each controller handles at most 12 universes (ESP32), 20 (Ethernet version) or 9 (ESP8266). For many LEDs, DDP is better because of its lower overhead, and an Ethernet connection is more stable than Wi-Fi.
