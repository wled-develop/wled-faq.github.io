---
id: "remote-control"
category: "controller"
order: 10
title: "Lässt sich ein WLED-Controller mit einer Fernbedienung steuern?"
slug: "Kann_WLED_Controller_mit_einer_Fernbedienung_angesteuert_werden"
legacy: ["Kann_WLED_Controller_mit_einer_Fernbedienung_angesteuert_werden"]
checked: "16.1.0"
description: "WLED lässt sich mit Infrarot-Fernbedienungen und mit ESP-NOW-Fernbedienungen wie der WiZmote steuern. So richten Sie beide ein."
---

Ja, auf zwei Arten:

1. **Infrarot-Fernbedienung:** Dafür braucht der Controller einen IR-Empfänger, empfohlen sind TSOP38238 oder KY-022. Der Empfänger hat drei Anschlüsse: 3,3 V, GND und IR-Daten; die Datenleitung kommt an einen freien GPIO. Diesen GPIO tragen Sie unter *Config → LED & Hardware* im Abschnitt „IR Remote“ ein und wählen den Typ der Fernbedienung: 24-key RGB, 24-key with CT, 40-key blue, 44-key RGB, 21-key RGB, 6-key black, 9-key red oder JSON remote. Mit „JSON remote“ lässt sich jede andere Fernbedienung verwenden; die IR-Codes stehen dann in einer JSON-Datei, die auf den Controller hochgeladen wird. Den Code einer Taste zeigt WLED ab 16.1 in den LED-Einstellungen bei „Last code received“ an; eine serielle Verbindung ist dafür nicht mehr nötig.

   ![](pic13)
2. **ESP-NOW-Fernbedienung** (ab WLED 0.14), zum Beispiel die „WiZmote“. Unter *Config → WiFi & Network* im Abschnitt „ESP-NOW Wireless“ „Enable ESP-NOW“ aktivieren und speichern. Dann eine Taste der Fernbedienung drücken: Ihre MAC-Adresse erscheint bei „Last device seen“; mit „+“ übernehmen und speichern. Seit WLED 16.0 können bis zu 10 Fernbedienungen gekoppelt werden. Für einen zuverlässigen Empfang „Disable WiFi sleep“ einschalten. Vorteil: kein Empfänger nötig, und anders als bei Infrarot ist kein Sichtkontakt erforderlich.

   ![](pic14)

Die Tasten „1“ bis „4“ der WiZmote rufen die Presets 1 bis 4 auf; gibt es das Preset nicht, startet ein Standardeffekt. Die Belegung lässt sich mit einer Datei `remote.json` ändern. Achtung: Die WiZmote braucht zwei frische AAA-Batterien. Bei schwachen Batterien blinkt zwar die blaue LED, es kommt aber kein gültiges Signal an.
