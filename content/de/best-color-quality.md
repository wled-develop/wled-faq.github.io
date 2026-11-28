---
id: "best-color-quality"
category: "led-strips"
order: 3
title: "Welche LED-Streifen bieten die beste Farbqualität?"
slug: "Welche_adressierbaren_LED_Streifen_bieten_die_beste_Farbqualitaet"
legacy: ["Welche_adressierbaren_LED_Streifen_bieten_die_beste_Farbqualitaet"]
description: "RGBW-Streifen mit separater weißer LED erreichen einen Farbwiedergabeindex über 80, RGB-Weiß nur etwa 20 bis 30. Spektren und Messwerte."
---

Eindeutig LED-Streifen mit einer **separaten weißen LED** (RGBW). Reine RGB-Streifen können Weiß zwar mischen (RGB-Weiß), die Farbqualität ist aber schlecht: Gegenstände sehen in diesem Licht deutlich anders aus als bei Tageslicht. RGB-Weiß besteht nur aus Rot, Grün und Blau; viele andere Anteile des Spektrums fehlen:

![](pic57)

Die Farbqualität wird oft als Farbwiedergabeindex CRI (Ra, Höchstwert 100) angegeben; im professionellen Bereich hat sich inzwischen das genauere Verfahren TM-30 durchgesetzt. RGB-Weiß erreicht etwa Ra 20 bis 30, eine separate weiße LED deutlich über 80 oder sogar über 90. Auch ihr Spektrum ist vom Tageslicht noch weit entfernt, für eine gute Farbwiedergabe reicht es aber.

Mischt man die weiße LED mit RGB-Weiß (etwa für mehr Helligkeit), sinkt die Farbqualität wieder. Das zeigen die Messungen an zwei LED-Typen:

![](pic58)

![](pic59)

In WLED lässt sich unter *Config → LED & Hardware* mit „Auto-calculate white channel from RGB“ festlegen, wie der weiße Kanal genutzt wird; „Accurate“ ersetzt den weißen Anteil der RGB-Farben durch die weiße LED.
