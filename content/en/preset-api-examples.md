---
id: "preset-api-examples"
category: "presets-playlists"
order: 2
title: "Are there examples of API commands in presets?"
slug: "Are_there_some_examples_for_presets"
legacy: ["Are_there_some_examples_for_presets"]
checked: "16.0.1"
description: "Examples of HTTP and JSON API commands in presets: on, off, toggle, brightness, colors, effects and cycling through presets."
---

A preset is created either by saving the current state or from an API command. There are two kinds of API commands, HTTP API and JSON API; you can use either, and the JSON API offers more options. Enter the command in the preset's "API command" field:

![](pic30)

<table class="table"><thead><tr><th scope="col">HTTP API</th><th scope="col">JSON API</th><th scope="col">Description</th></tr></thead><tbody><tr><td>T=2</td><td>{&quot;on&quot;:&quot;t&quot;}</td><td>Toggles between on and off: if the LEDs are off, they are switched on, and vice versa.</td></tr><tr><td>T=1</td><td>{&quot;on&quot;:true}</td><td>Switches the LEDs on (no change if they are already on).</td></tr><tr><td>T=0</td><td>{&quot;on&quot;:false}</td><td>Switches the LEDs off (no change if they are already off).</td></tr><tr><td></td><td>{&quot;on&quot;:true,&quot;tt&quot;:0}</td><td>Switches the LEDs on immediately without a fade, regardless of the global setting "Transition".</td></tr><tr><td>A=128</td><td>{&quot;bri&quot;: 128}</td><td>Sets the brightness to 50%. The minimum is 0, the maximum (100%) is 255, so 128 means 50%.</td></tr><tr><td>A=~10</td><td>{&quot;bri&quot;:&quot;~10&quot;}</td><td>Increases the brightness by 10, for example from 100 to 110.</td></tr><tr><td>A=~-20</td><td>{&quot;bri&quot;:&quot;~-20&quot;}</td><td>Decreases the brightness by 20, for example from 100 to 80.</td></tr><tr><td>R=255&amp;G=0&amp;B=0</td><td>{&quot;seg&quot;:[{&quot;col&quot;:[[255,0,0]]}]}</td><td>Sets the color to red.</td></tr><tr><td>R=0&amp;G=255&amp;B=0&amp;A=128&amp;FX=0</td><td>{&quot;seg&quot;:[{&quot;fx&quot;:0,&quot;col&quot;:[[0,255,0]]}],&quot;bri&quot;:128}</td><td>Sets the color to green, the brightness to 50% (value 128) and the effect to "Solid" (FX=0).</td></tr><tr><td>P1=1&amp;P2=3&amp;PL=~</td><td>{&quot;ps&quot;:&quot;1~3~&quot;}</td><td>Cycles through presets 1 to 3: each call selects the next preset, in a loop: 1 → 2 → 3 → 1 → …</td></tr><tr><td>FX=0&amp;R=r&amp;G=r&amp;B=r</td><td></td><td>Sets a random color (constant, FX=0).</td></tr></tbody></table>
