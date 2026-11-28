---
id: "home-assistant"
category: "software"
order: 10
title: "How do I integrate WLED into Home Assistant?"
slug: "How_do_I_integrate_WLED_into_Home_Assistant"
checked: "16.0.1"
description: "Home Assistant usually discovers WLED automatically and controls colors, effects, presets and segments. MQTT is an alternative."
keywords: ["home automation", "smart home", "MQTT"]
---

Home Assistant has a ready-made WLED integration. Usually the controller is discovered automatically (*Settings → Devices & services*); otherwise add the "WLED" integration and enter the IP address. You can then control on/off, brightness, color, effects, palettes, presets and segments.

Alternatively, MQTT can be used (*Config → Sync Interfaces*, section "MQTT"). After the update to WLED 16.0 the host name may have changed; check the integration in that case.
