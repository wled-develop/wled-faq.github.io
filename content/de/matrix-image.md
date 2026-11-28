---
id: "matrix-image"
category: "settings-2d"
order: 4
title: "Kann man mit WLED ein Bild auf einer LED-Matrix darstellen?"
slug: "Kann_man_mit_WLED_auf_einer_LED_Matrize_ein_Bild_darstellen"
legacy: ["Kann_man_mit_WLED_auf_einer_LED_Matrize_ein_Bild_darstellen"]
checked: "16.0.1"
description: "Ab WLED 16.0 wandelt das eingebaute PixelForge Bilder in GIFs um, der Effekt Image zeigt sie auf der Matrix an, auch animiert."
---

Ja. Ab WLED 16.0 geht das am einfachsten mit dem eingebauten Werkzeug **PixelForge** (Knopf „PixelForge“ in der WLED-Oberfläche):

1. Zielsegment wählen, das Bild hineinziehen, zuschneiden und auf die Größe der Matrix anpassen.
2. „Convert & Upload to WLED“ drücken; das Bild wird als GIF auf dem Controller gespeichert.
3. Den Effekt „Image“ wählen und das Bild auswählen. Als Preset speichern, damit es dauerhaft verfügbar ist.

Auch animierte GIFs werden abgespielt. Zum Einrichten der Matrix siehe [](faq:2d-matrix). Für ältere Versionen (0.14, 0.15) gab es dafür den „Pixel Art Converter“, der seit WLED 16.0 als veraltet gilt.
