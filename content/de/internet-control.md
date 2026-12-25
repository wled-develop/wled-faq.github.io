---
id: "internet-control"
category: "software"
order: 5
title: "Kann ich WLED über das Internet steuern?"
slug: "Kann_ich_WLED_Controller_ueber_Internet_ansteuern"
legacy: ["Kann_ich_WLED_Controller_ueber_Internet_ansteuern"]
checked: "16.1.0"
description: "WLED nie per Portweiterleitung ins Internet stellen. Sicher geht es über VPN, Home Assistant oder ioBroker oder per Sprachsteuerung mit Alexa."
keywords: ["Fernzugriff", "unterwegs", "VPN", "Portweiterleitung"]
---

Nicht direkt. Die WLED-Oberfläche und die WLED-App funktionieren nur im selben lokalen Netz. WLED hat weder Verschlüsselung (HTTPS) noch eine Anmeldung; eine Portweiterleitung im Router ist deshalb **gefährlich**: Jeder könnte Einstellungen ändern oder sogar eine andere Firmware aufspielen.

Sichere Wege:

1. Eine **VPN-Verbindung** ins Heimnetz (viele Router können das, zum Beispiel FRITZ!Box oder WireGuard).
2. Ein **Hausautomationssystem** wie Home Assistant oder ioBroker, das WLED lokal steuert und selbst einen gesicherten Fernzugriff bietet.
3. Einfache Sprachsteuerung über **Alexa** (Ein/Aus, Helligkeit, Farbe, Presets).

Fortgeschrittene können einen Reverse-Proxy mit HTTPS und Passwortschutz einrichten. Ab WLED 16.1 ist HTTPS dafür auch technisch nötig: Über einen öffentlichen Domainnamen ohne HTTPS lässt sich das Licht weiter steuern, Einstellungen und Updates lehnt WLED aber ab („Cross-site request blocked“).
