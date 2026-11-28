---
id: "udp-sync"
category: "sync"
order: 1
title: "Was ist der WLED-Sync (UDP Sync)?"
slug: "Was_ist_WLED_UDP_Sync"
legacy: ["Was_ist_WLED_UDP_Sync"]
checked: "16.0.1"
description: "Der WLED-Sync gleicht mehrere Controller per UDP-Broadcast ab. Was tun, wenn der Router Broadcast filtert, und wann ESP-NOW hilft."
---

Mit dem WLED-Sync betreiben Sie mehrere WLED-Controller synchron: Sie stellen Farbe oder Effekt an einem Controller ein, und die anderen übernehmen das. So zeigen mehrere LED-Streifen dasselbe Lichtspiel, auch wenn sie an verschiedenen Controllern hängen. Was übernommen wird (Helligkeit, Farbe, Effekte, Segmente usw.), ist einstellbar.

Die Einstellungen finden Sie unter *Config → Sync Interfaces* im Abschnitt „WLED Broadcast“. Es gibt bis zu 8 Gruppen; Controller synchronisieren sich nur mit Controllern derselben Gruppe. Oben in der WLED-Oberfläche schaltet der Knopf „Sync“ den Sync ein und aus.

![](pic24)

Der Usermod Audioreactive hat einen eigenen Audio-Sync: Ein Controller mit Mikrofon oder Line-In sendet die Audiodaten an die anderen, die dann ohne eigenes Mikrofon auf Musik reagieren. Er wird auf der Usermod-Seite eingestellt.

Der WLED-Sync verschickt die Daten per **UDP-Broadcast** an alle Geräte im lokalen Netz (Port 21324), der Audio-Sync per **Multicast**. Manche Router und Mesh-Systeme filtern Broadcast und Multicast oder trennen WLAN-Geräte voneinander. Funktioniert der Sync nicht, suchen Sie in den Router-Einstellungen nach „Broadcast/Multicast“, „IGMP Snooping“, „Multicast-Optimierung“ oder „Gerätetrennung/Client-Isolation“.

Alternative ab WLED 0.15: Unter *Config → Sync Interfaces* „Use ESP-NOW sync“ aktivieren (vorher ESP-NOW unter *Config → WiFi & Network* einschalten). Das läuft direkt zwischen den Controllern, ohne Router.
