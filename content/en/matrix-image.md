---
id: "matrix-image"
category: "settings-2d"
order: 4
title: "Can I display an image on an LED matrix with WLED?"
slug: "Can_you_display_an_image_on_an_LED_matrix_with_WLED"
legacy: ["Can_you_display_an_image_on_an_LED_matrix_with_WLED"]
checked: "16.0.1"
description: "Since WLED 16.0, the built-in PixelForge converts images to GIFs, and the Image effect shows them on the matrix, animated as well."
---

Yes. Since WLED 16.0 the easiest way is the built-in tool **PixelForge** (button "PixelForge" in the WLED interface):

1. Choose the target segment, drop the image, crop it and fit it to the matrix size.
2. Press "Convert & Upload to WLED"; the image is stored on the controller as a GIF.
3. Choose the effect "Image" and select the image. Save it as a preset so it stays available.

Animated GIFs are played as well. To set up the matrix, see [](faq:2d-matrix). For older versions (0.14, 0.15) there was the "Pixel Art Converter", which is deprecated since WLED 16.0.
