---
id: "bootloop"
category: "known-issues"
order: 2
title: "Mein Controller startet ständig neu (Bootloop). Was tun?"
slug: "Mein_Controller_startet_staendig_neu_Bootloop_Was_tun"
checked: "16.0.1"
description: "Ab WLED 16.0 erkennt WLED Neustartschleifen selbst und stellt Konfiguration oder Firmware wieder her. Sonst hilft Neuinstallation per USB."
keywords: ["Bootloop", "Boot-Schleife", "Neustart", "Reboot", "startet neu", "Absturz"]
---

Ab WLED 16.0 erkennt WLED eine Neustartschleife selbst (5 Abstürze in Folge, jeweils weniger als 2 Minuten nach dem Start) und versucht nacheinander:

1. die zuletzt funktionierende Konfiguration wiederherzustellen,
2. die Konfiguration zurückzusetzen (die alte bleibt als `rst.cfg.json` erhalten),
3. beim ESP32 auf die vorherige Firmware zurückzuschalten.

Hilft das nicht, trennen Sie kurz den Strom und installieren WLED per USB neu, zum Beispiel mit dem WLED Installer.

Mögliche Ursachen sind zum Beispiel eine ungeeignete Pin-Belegung, zu viele LEDs für den Speicher, ein zu schwaches Netzteil oder eine falsche Firmware-Variante. Startet ein Controller mit älterer WLED-Version etwa jede Minute neu, siehe [](faq:esp32-reboots).
