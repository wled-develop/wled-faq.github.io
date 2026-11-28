---
id: "virtual-leds"
category: "sync"
order: 2
title: "What are virtual LEDs?"
slug: "What_are_Virtual_LEDs"
legacy: ["What_are_Virtual_LEDs"]
checked: "16.0.1"
description: "With virtual LEDs, one controller drives the strip of a second controller via DDP or Art-Net as if it were one strip."
---

With virtual LEDs you control LED strips on different controllers as if they were one strip.

1. First set up each strip on its own controller as usual (LED type, number etc.).
2. On the first controller, add another output with "+" at "LED outputs" under *Config → LED & Hardware* and choose the type "DDP RGB (network)" or "DDP RGBW (network)" (alternatively "Art-Net RGB/RGBW (network)").
3. Enter the start number, the number of LEDs of the second strip and the IP address of the second controller; since WLED 16.0 the mDNS name also works instead of the IP address.

The first controller then controls its own strip and, via the network, the second one as well.

![](pic25)
