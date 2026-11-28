---
id: "mapping"
category: "settings-2d"
order: 2
title: "What is mapping (ledmap.json)?"
slug: "What_is_mapping"
legacy: ["What_is_mapping"]
checked: "16.0.1"
description: "With ledmap.json you change the order of the LEDs in software, for example for zigzag matrices. Several maps are possible."
---

Mapping changes the order of the LEDs in software. Normally all LEDs of a strip are connected one after the other via the data line: 1 → 2 → 3 → 4 → … For some effects and especially for 2D matrices you want a different order without resoldering the strip. For example, the direction can be reversed after every 3 LEDs: 1 → 2 → 3 → 6 → 5 → 4 → 7 → 8 → 9 → 12 → 11 → 10 and so on.

The mapping is stored in a JSON file named `ledmap.json`. For the example above its content is: `{"map":[0,1,2,5,4,3,6,7,8,11,10,9]}`. LEDs are counted from 0. Individual positions can be skipped with `-1`.

You can create several maps: `ledmap1.json`, `ledmap2.json` and so on (ESP32 up to `ledmap15.json`, ESP8266 up to `ledmap9.json`). Choose the map in the interface via the "Ledmap" selection or set it in a preset, for example with the API command `{"on":true,"ledmap":1}`. `ledmap.json` (without a number) is applied automatically at startup.

![](pic21)

Upload the files with the file editor: open `http://<controller-IP>/edit` in your browser and upload or create the file. The editor also works without internet; only the colored syntax highlighting needs an internet connection. Since WLED 16.0 the editor formats ledmap files automatically. Restart the controller so that a new `ledmap.json` is applied.

![](pic22)
