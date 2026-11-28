---
id: "matrix-scrolling-text"
category: "settings-2d"
order: 5
title: "Can I display scrolling text on a matrix with WLED?"
slug: "Can_you_display_scrolling_text_on_a_matrix_with_WLED"
legacy: ["Can_you_display_scrolling_text_on_a_matrix_with_WLED"]
checked: "16.0.1"
description: "The Scrolling Text effect shows the segment name as scrolling text, also with the time. With Blend mode Stencil it runs over a background."
---

Yes, with the effect "Scrolling Text" (since WLED 0.14). It shows the **name of the segment**. Placeholders such as `#TIME`, `#DATE` or `#HHMM` show time and date; without a segment name, date and time are shown. Font size, speed, gradient and, since WLED 16.0, custom fonts (via PixelForge, tab "Text") can be set.

**Text on top of a background effect:** create two segments of the same size. Set the background effect in the first segment and the effect "Scrolling Text" in the second (higher segment number). For the second segment, choose "Stencil" at "Blend mode" so that the black text background becomes transparent. In WLED 0.14 and 0.15 there was an "Overlay" checkbox for this.
