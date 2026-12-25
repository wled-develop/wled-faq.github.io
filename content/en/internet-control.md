---
id: "internet-control"
category: "software"
order: 5
title: "Can I control WLED over the internet?"
slug: "_Can_I_control_WLED_Controllers_via_the_Internet"
legacy: ["_Can_I_control_WLED_Controllers_via_the_Internet"]
checked: "16.1.0"
description: "Never expose WLED to the internet with port forwarding. Use a VPN, Home Assistant or ioBroker, or voice control with Alexa instead."
keywords: ["remote access", "away from home", "VPN", "port forwarding"]
---

Not directly. The WLED interface and the WLED app only work in the same local network. WLED has neither encryption (HTTPS) nor a login, so a port forwarding in your router is **dangerous**: anyone could change settings or even install different firmware.

Safe ways:

1. A **VPN connection** to your home network (many routers support this, for example FRITZ!Box or WireGuard).
2. A **home automation system** such as Home Assistant or ioBroker, which controls WLED locally and offers secure remote access itself.
3. Simple voice control via **Alexa** (on/off, brightness, color, presets).

Advanced users can set up a reverse proxy with HTTPS and password protection. From WLED 16.1 this also requires HTTPS: over a public domain name without HTTPS you can still control the light, but WLED refuses changes to settings and updates ("Cross-site request blocked").
