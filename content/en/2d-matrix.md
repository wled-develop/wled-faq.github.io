---
id: "2d-matrix"
category: "settings-2d"
order: 3
title: "Does WLED support LED matrices (2D)?"
slug: "Does_WLED_support_2D_LED_matrices"
legacy: ["Does_WLED_support_2D_LED_matrices"]
checked: "16.0.1"
description: "LED matrices are set up under 2D Configuration, fastest with the Matrix Generator. Then the 2D effects are available."
---

Yes, since WLED 0.14. The following description applies to WLED 16.0.

Open *Config → 2D Configuration* and choose "2D Matrix" at "Strip or panel". The quickest way is the "Matrix Generator": enter panel size, number of panels, position of the first LED, orientation and "Serpentine" (zigzag wiring) and press "Populate". Missing pixels can be hidden with a "Gap file".

Also set up the LEDs correctly under *Config → LED & Hardware*: total number of LEDs, GPIO etc.

![](pic31)

Then the 2D effects can be used. You can also display images (see [](faq:matrix-image)).
