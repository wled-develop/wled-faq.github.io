---
id: "mapping"
category: "settings-2d"
order: 2
title: "Was ist Mapping (ledmap.json)?"
slug: "Was_ist_Mapping"
legacy: ["Was_ist_Mapping"]
checked: "16.0.1"
description: "Mit ledmap.json ändern Sie die Reihenfolge der LEDs per Software, etwa für Zickzack-Matrizen. Mehrere Maps sind möglich."
---

Mit Mapping ändern Sie per Software die Reihenfolge der LEDs. Normalerweise sind alle LEDs eines Streifens über die Datenleitung hintereinander geschaltet: 1 → 2 → 3 → 4 → … Für manche Effekte und besonders für 2D-Matrizen möchte man die Reihenfolge ändern, ohne den Streifen neu zu verlöten. Zum Beispiel lässt sich nach jeweils 3 LEDs die Richtung umkehren: 1 → 2 → 3 → 6 → 5 → 4 → 7 → 8 → 9 → 12 → 11 → 10 usw.

Das Mapping steht in einer JSON-Datei mit dem Namen `ledmap.json`. Für das Beispiel oben lautet ihr Inhalt: `{"map":[0,1,2,5,4,3,6,7,8,11,10,9]}`. Die LEDs werden dabei ab 0 gezählt. Einzelne Positionen lassen sich mit `-1` auslassen.

Sie können mehrere Maps anlegen: `ledmap1.json`, `ledmap2.json` usw. (ESP32 bis `ledmap15.json`, ESP8266 bis `ledmap9.json`). Welche Map gilt, wählen Sie in der Oberfläche über die Auswahl „Ledmap“ oder legen sie in einem Preset fest, zum Beispiel mit dem API-Befehl `{"on":true,"ledmap":1}`. `ledmap.json` (ohne Nummer) wird beim Start automatisch angewendet.

![](pic21)

Die Dateien laden Sie über den Datei-Editor hoch: im Browser `http://<IP-des-Controllers>/edit` öffnen und die Datei hochladen oder direkt anlegen. Der Editor funktioniert auch ohne Internet; nur die farbige Syntaxhervorhebung braucht eine Internetverbindung. Ab WLED 16.0 formatiert der Editor Ledmap-Dateien automatisch. Damit eine neue `ledmap.json` angewendet wird, starten Sie den Controller neu.

![](pic22)
