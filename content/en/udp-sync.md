---
id: "udp-sync"
category: "sync"
order: 1
title: "What is WLED sync (UDP sync)?"
slug: "_What_is_WLED_UDP_Sync"
legacy: ["_What_is_WLED_UDP_Sync"]
checked: "16.0.1"
description: "WLED sync keeps several controllers in step via UDP broadcast. What to do if the router filters broadcast, and when ESP-NOW helps."
---

WLED sync keeps several WLED controllers in step: you set a color or effect on one controller, and the others follow. This way several LED strips show the same light show even if they are connected to different controllers. What is synchronized (brightness, color, effects, segments etc.) can be set.

The settings are under *Config → Sync Interfaces* in the section "WLED Broadcast". There are up to 8 groups; controllers only sync with controllers of the same group. The "Sync" button at the top of the WLED interface switches sync on and off.

![](pic24)

The Audioreactive usermod has its own audio sync: a controller with microphone or line-in sends the audio data to the others, which then react to music without their own microphone. It is set on the usermod page.

WLED sync sends its data by **UDP broadcast** to all devices in the local network (port 21324); the audio sync uses **multicast**. Some routers and mesh systems filter broadcast and multicast or isolate Wi-Fi devices from each other. If sync does not work, look in your router settings for "broadcast/multicast", "IGMP snooping", "multicast optimization" or "client isolation".

Alternative since WLED 0.15: enable "Use ESP-NOW sync" under *Config → Sync Interfaces* (enable ESP-NOW under *Config → WiFi & Network* first). This works directly between the controllers, without a router.
