---
id: "levelshifter-needed"
category: "controller"
order: 3
title: "Braucht ein WLED-Controller wirklich einen Pegelwandler (Level Shifter)?"
slug: "Wird_ein_LevelShifter_beim_WLED_Controller_wirklich_benoetigt"
legacy: ["Wird_ein_LevelShifter_beim_WLED_Controller_wirklich_benoetigt"]
description: "Der ESP gibt 3,3 V aus, LED-Streifen erwarten 5 V. Bei 12-V- und 24-V-Streifen ist ein Pegelwandler Pflicht, bei 5 V dringend empfohlen."
keywords: ["Pegelwandler", "Level Shifter", "Levelshifter", "Pegel", "3,3 V"]
---

Viele 5-V-LED-Streifen funktionieren auch ohne Pegelwandler, besonders wenn die Leitung zwischen Controller und Streifen sehr kurz ist. Es kann dann aber zu Flackern kommen (zum Beispiel blitzen LEDs kurz weiß auf) oder zu größeren Störungen.

Der Grund: Der Mikrocontroller gibt das Datensignal mit 3,3 V aus, adressierbare LEDs erwarten 5 V. Ein Pegelwandler (Level Shifter) passt den Signalpegel an.

- Bei **12-V- und 24-V-Streifen** kommt man ohne Pegelwandler meist nicht aus.
- Bei **5-V-Streifen** ist er für einen dauerhaften, störungsfreien Betrieb ausdrücklich zu empfehlen.

Gute fertige WLED-Controller haben einen Pegelwandler eingebaut. Welche Typen geeignet sind, steht unter [](faq:levelshifter-recommended).
