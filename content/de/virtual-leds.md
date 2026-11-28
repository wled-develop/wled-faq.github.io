---
id: "virtual-leds"
category: "sync"
order: 2
title: "Was sind virtuelle LEDs?"
slug: "Was_sind_Virtuelle_LEDs"
legacy: ["Was_sind_Virtuelle_LEDs"]
checked: "16.0.1"
description: "Mit virtuellen LEDs steuert ein Controller über DDP oder Art-Net den Streifen eines zweiten Controllers mit, als wäre es ein Streifen."
---

Mit virtuellen LEDs steuern Sie LED-Streifen an verschiedenen Controllern wie einen einzigen Streifen.

1. Richten Sie jeden Streifen zunächst an seinem eigenen Controller ganz normal ein (LED-Typ, Anzahl usw.).
2. Am ersten Controller fügen Sie unter *Config → LED & Hardware* bei „LED outputs“ mit „+“ einen weiteren Ausgang hinzu und wählen als Typ „DDP RGB (network)“ oder „DDP RGBW (network)“ (alternativ „Art-Net RGB/RGBW (network)“).
3. Tragen Sie Startnummer, Anzahl der LEDs des zweiten Streifens und die IP-Adresse des zweiten Controllers ein; ab WLED 16.0 geht statt der IP-Adresse auch der mDNS-Name.

Danach steuert der erste Controller seinen eigenen Streifen und über das Netzwerk auch den zweiten.

![](pic25)
