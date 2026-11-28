---
id: "preset-api-examples"
category: "presets-playlists"
order: 2
title: "Gibt es Beispiele für API-Befehle in Presets?"
slug: "Gibt_es_Beispiele_fuer_Presets_API_Befehle"
legacy: ["Gibt_es_Beispiele_fuer_Presets_API_Befehle"]
checked: "16.0.1"
description: "Beispiele für HTTP- und JSON-API-Befehle in Presets: ein, aus, umschalten, Helligkeit, Farben, Effekte und Presets durchschalten."
---

Ein Preset entsteht auf zwei Arten: Sie speichern den aktuellen Zustand, oder Sie beschreiben das Preset mit einem API-Befehl. Dafür gibt es die HTTP-API und die JSON-API; beide sind möglich, die JSON-API bietet mehr. Den Befehl tragen Sie beim Preset im Feld „API command“ ein:

![](pic30)

Beispiele:

<table class="table"><thead><tr><th scope="col">HTTP API</th><th scope="col">JSON API</th><th scope="col">Beschreibung</th></tr></thead><tbody><tr><td>T=2</td><td>{&quot;on&quot;:&quot;t&quot;}</td><td>Wechselt zwischen Ein und Aus (Umschalten): Sind die LEDs aus, werden sie eingeschaltet, und umgekehrt.</td></tr><tr><td>T=1</td><td>{&quot;on&quot;:true}</td><td>Schaltet die LEDs ein (keine Änderung, wenn sie schon an sind).</td></tr><tr><td>T=0</td><td>{&quot;on&quot;:false}</td><td>Schaltet die LEDs aus (keine Änderung, wenn sie schon aus sind).</td></tr><tr><td></td><td>{&quot;on&quot;:true,&quot;tt&quot;:0}</td><td>Schaltet die LEDs ein, und zwar sofort ohne Überblendung, unabhängig von der globalen Einstellung „Transition“.</td></tr><tr><td>A=128</td><td>{&quot;bri&quot;: 128}</td><td>Setzt die Helligkeit auf 50 %. Der kleinste Wert ist 0, der größte (100 %) ist 255; 128 entspricht also 50 %.</td></tr><tr><td>A=~10</td><td>{&quot;bri&quot;:&quot;~10&quot;}</td><td>Erhöht die Helligkeit um 10, zum Beispiel von 100 auf 110.</td></tr><tr><td>A=~-20</td><td>{&quot;bri&quot;:&quot;~-20&quot;}</td><td>Verringert die Helligkeit um 20, zum Beispiel von 100 auf 80.</td></tr><tr><td>R=255&amp;G=0&amp;B=0</td><td>{&quot;seg&quot;:[{&quot;col&quot;:[[255,0,0]]}]}</td><td>Setzt die Farbe auf Rot.</td></tr><tr><td>R=0&amp;G=255&amp;B=0&amp;A=128&amp;FX=0</td><td>{&quot;seg&quot;:[{&quot;fx&quot;:0,&quot;col&quot;:[[0,255,0]]}],&quot;bri&quot;:128}</td><td>Setzt die Farbe auf Grün, die Helligkeit auf 50 % (Wert 128) und den Effekt auf „Solid“ (FX=0).</td></tr><tr><td>P1=1&amp;P2=3&amp;PL=~</td><td>{&quot;ps&quot;:&quot;1~3~&quot;}</td><td>Schaltet die Presets 1 bis 3 der Reihe nach durch: Jeder Aufruf wählt das nächste Preset, im Kreis: 1 → 2 → 3 → 1 → …</td></tr><tr><td>FX=0&amp;R=r&amp;G=r&amp;B=r</td><td></td><td>Setzt eine zufällige Farbe (konstant, FX=0).</td></tr></tbody></table>
