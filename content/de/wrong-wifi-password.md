---
id: "wrong-wifi-password"
category: "first-steps"
order: 5
title: "Ich habe das Passwort für mein WLAN in WLED falsch eingestellt. Was tun?"
slug: "Ich_habe_Password_fuer_mein_WLAN_in_WLED_falsch_eingestellt_was_tun"
legacy: ["Ich_habe_Password_fuer_mein_WLAN_in_WLED_falsch_eingestellt_was_tun"]
checked: "16.0.1"
description: "Bei falschem WLAN-Passwort öffnet WLED wieder den Access Point WLED-AP. Hilft das nicht: Button 0 lange drücken oder neu installieren."
keywords: ["Passwort vergessen", "WLAN-Passwort", "Wi-Fi", "zurücksetzen", "Reset", "Werkseinstellungen"]
---

Mit den Standardeinstellungen versucht WLED nach dem Start, sich mit dem eingetragenen WLAN zu verbinden. Klappt das nicht, öffnet es wieder den Access Point „WLED-AP“ (Einstellung „AP opens: No connection after boot“). Warten Sie also, bis WLED-AP erscheint, verbinden Sie sich damit und tragen Sie unter *Config → WiFi & Network* das richtige Passwort ein. Seit WLED 0.15 lassen sich bis zu drei WLANs hinterlegen.

Wurde der Access Point abgeschaltet („Never“), hilft ein Taster an Button 0 (meist GPIO0, bei vielen Boards die Taste „BOOT“): **5 Sekunden halten** öffnet den Access Point, **mehr als 10 Sekunden halten** setzt alle Einstellungen auf den Werkszustand zurück. Ohne Taster bleibt nur das erneute Installieren per USB.

![](pic9)
