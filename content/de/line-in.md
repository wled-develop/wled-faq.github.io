---
id: "line-in"
category: "sound-reactive"
order: 4
title: "Kann man ein Line-Out- oder Kopfhörersignal für Sound Reactive nutzen?"
slug: "Kann_man_Line_Out_bzw_Kopfhoerer_Signal_als_Quelle_fuer_Sound_Reactive_WLED_verwenden"
legacy: ["Kann_man_Line_Out_bzw_Kopfhoerer_Signal_als_Quelle_fuer_Sound_Reactive_WLED_verwenden"]
checked: "16.0.1"
description: "Ein Line-Out-Signal gelangt analog an einen klassischen ESP32 oder digital über einen Analog-zu-I2S-Adapter mit bester Qualität."
---

Ja, auf zwei Arten:

1. **Analog:** Das Line-Out- bzw. Kopfhörersignal wird mit einer einfachen Schaltung aufbereitet und an einen ADC-Eingang eines **klassischen ESP32** angeschlossen (GPIO32 bis GPIO39, Standard GPIO36; Typ „Generic Analog“). Das funktioniert wie mit einem analogen Mikrofon. Qualität und Empfindlichkeit sind mäßig, weil der ADC des ESP32 für Audio nicht besonders gut geeignet ist; oft klappt es nur bei höherer Lautstärke. Am ESP8266, S2, S3 und C3 ist dieser Weg mit dem heutigen Audioreactive nicht möglich.

   ![](pic28)

   Ein direkter Anschluss ohne Schaltung (GND und ein Audiokanal direkt an den ESP32) ist technisch nicht sauber und funktioniert mal besser, mal schlechter.
2. **Digital über einen Analog-zu-I2S-Adapter** (zum Beispiel mit CS5343, PCM1808 oder ES7243): Das Signal wird in ein digitales I2S-Signal umgewandelt und funktioniert dann wie ein digitales I2S-Mikrofon. Zusätzlich braucht man einen Pin für das Taktsignal MCLK; am klassischen ESP32 geht das nur an GPIO 0, 1 oder 3, am ESP32-S3 an jedem freien Pin. MCLK ist ein Hochfrequenzsignal und muss kurz und sauber verdrahtet werden. Am zuverlässigsten ist deshalb ein fertiger Controller mit passendem Line-In-Adapter (Beispiel: [Line-In-zu-I2S-Adapter](https://shop.myhome-control.de/Line-In-zu-I2S-Adapter-fuer-WLED-Controller/HW10013)). So erreichen Sie die beste Qualität und Empfindlichkeit. In WLED wählen Sie „Generic I2S with Mclk“ (z. B. PCM1808, CS5343) bzw. „ES7243“ oder „ES8388“.
