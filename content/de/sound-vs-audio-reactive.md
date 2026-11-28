---
id: "sound-vs-audio-reactive"
category: "sound-reactive"
order: 1
title: "Sound Reactive oder Audio Reactive: Was ist der Unterschied?"
slug: "Was_ist_der_Unterschied_zwischen_Sound_Reactive_und_Audio_Reactive_WLED"
legacy: ["Was_ist_der_Unterschied_zwischen_Sound_Reactive_und_Audio_Reactive_WLED"]
checked: "16.0.1"
description: "Sound Reactive war ein eigener Fork, heute ist Audioreactive in WLED enthalten. Für ein Mikrofon braucht man einen ESP32."
keywords: ["Musik", "Audio", "Sound"]
---

Beides bedeutet im Grunde dasselbe: Die LEDs reagieren auf Musik oder Geräusche. Die originale WLED-Software hatte diese Funktion früher nicht. Deshalb entstand ein eigener Fork, **Sound Reactive WLED** (SR-WLED). Auf dessen Basis wurde später für das Original der Usermod **Audioreactive** entwickelt.

Heute verwendet man die Originalsoftware WLED: Audioreactive ist seit 0.15 in allen offiziellen Versionen enthalten (außer den 1-MB-Varianten für den ESP01) und muss nur unter *Config → Usermods* aktiviert werden. Für ein eigenes Mikrofon oder einen Line-In-Eingang braucht man einen ESP32 (am besten klassisch oder ESP32-S3; S2 und C3 sind langsamer). Ein ESP8266 kann nur Audiodaten von einem anderen WLED-Controller empfangen („Audio Sync“). SR-WLED wird nicht mehr weiterentwickelt.
