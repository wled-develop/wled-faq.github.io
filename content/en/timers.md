---
id: "timers"
category: "presets-playlists"
order: 4
title: "How do I run presets on a schedule?"
slug: "How_do_I_run_presets_on_a_schedule"
checked: "16.1.0"
description: "Under Time & Macros, presets start at fixed times or at sunrise and sunset. Since WLED 16.0 up to 64 timers are possible."
---

First set up the time under *Config → Time & Macros* (NTP server and time zone). For sunrise and sunset, also enter longitude and latitude.

At "Time-Controlled Presets" you then define times, weekdays and the preset to run; times relative to sunrise and sunset are possible as well. Since WLED 16.0 up to 64 timers are possible (ESP8266: 16). From WLED 16.1 you remove a timer with the "-" button in its row. Sunrise and sunset times are now also correct around the solstices and on days when the clocks change.
