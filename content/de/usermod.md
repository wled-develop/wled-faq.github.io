---
id: "usermod"
category: "software"
order: 2
title: "Was ist ein Usermod in WLED?"
slug: "Was_ist_ein_Usermod_in_WLED_SW"
legacy: ["Was_ist_ein_Usermod_in_WLED_SW"]
checked: "16.0.1"
description: "Usermods sind Erweiterungen für Sensoren, Displays oder Relais. Offiziell ist nur Audioreactive enthalten, für andere muss man selbst kompilieren."
---

Ein Usermod ist eine Erweiterung, die zusätzlich zum WLED-Kern einkompiliert wird, zum Beispiel für Sensoren, Displays oder Relais.

Die offiziellen Versionen enthalten nur den Usermod „Audioreactive“ (Sound Reactive), die 1-MB-Varianten für den ESP01 nicht einmal diesen. Für alle anderen Usermods muss WLED selbst kompiliert werden; seit WLED 16.0 genügt dafür ein Eintrag in `custom_usermods`. Am einfachsten geht das mit dem WLED Compile Helper.

Usermods werden oft von einzelnen Personen gepflegt und funktionieren nicht immer mit der neuesten WLED-Version.
