---
id: "wifi-problems"
category: "known-issues"
order: 1
title: "WLED verliert die WLAN-Verbindung. Was kann ich prüfen?"
slug: "WLED_verliert_die_WLAN_Verbindung_Was_kann_ich_pruefen"
checked: "16.0.1"
description: "WLED nutzt nur 2,4 GHz. Prüfen Sie WPA3-Einstellungen, Empfang und Disable WiFi sleep, wenn die WLAN-Verbindung abbricht."
keywords: ["WLAN", "Wi-Fi", "WiFi", "Verbindung", "getrennt", "offline"]
---

- WLED nutzt nur **2,4 GHz**. Bei Routern mit gemeinsamem Namen für 2,4 und 5 GHz kann ein eigenes 2,4-GHz-Netz helfen.
- **WPA3:** Für WLED 16.0 gibt es einen offenen Fehlerbericht (#5568), dass sich Controller nach dem Update nicht mehr mit WPA3-Netzen (PMF) verbinden; gemeldet wurde es für einen ESP32-C3. Versuchen Sie in diesem Fall den Mischmodus WPA2/WPA3.
- Unter *Config → WiFi & Network* „Disable WiFi sleep“ einschalten. Das erhöht den Verbrauch etwas, macht die Verbindung aber stabiler. Boards mit externer Antenne haben einen besseren Empfang.
- Ab WLED 16.0 verbindet sich WLED mit dem stärksten Access Point desselben Netzes; bis zu drei WLANs lassen sich hinterlegen.
- Beim ESP8266 helfen bei manchen Boards die Versionen mit `_compat` im Namen.
