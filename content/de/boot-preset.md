---
id: "boot-preset"
category: "settings-2d"
order: 1
title: "Wie startet WLED mit einer bestimmten Farbe oder einem Effekt?"
slug: "Wie_kann_ich_einstellen_dass_beim_Hochfahren_WLED_eine_bestimmte_Farbe_einstellt_oder_ein_bestimmtes_Effekt_abspielt"
legacy: ["Wie_kann_ich_einstellen_dass_beim_Hochfahren_WLED_eine_bestimmte_Farbe_einstellt_oder_ein_bestimmtes_Effekt_abspielt"]
checked: "16.1.0"
description: "Preset anlegen und seine ID unter LED & Hardware bei Apply preset at boot eintragen. Genauso startet beim Hochfahren eine Playlist."
---

In zwei Schritten:

1. Ein Preset anlegen, das die gewünschte Farbe oder den gewünschten Effekt einstellt.
2. Unter *Config → LED & Hardware* im Abschnitt „Power up“ bei „Apply preset … at boot“ die Nummer (ID) des Presets eintragen und unten „Save“ drücken.

Noch schneller geht es beim Speichern des Presets: Setzen Sie im Preset-Dialog das Häkchen „Apply at boot“, dann trägt WLED die ID selbst ein. Ab WLED 16.1 lässt sich das Häkchen dort auch wieder entfernen.

Auf dieselbe Weise starten Sie beim Hochfahren eine ganze Playlist: Tragen Sie einfach die ID der Playlist ein.

![](pic20)
