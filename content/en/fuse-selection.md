---
id: "fuse-selection"
category: "wiring"
order: 5
title: "How do I choose the right fuse?"
slug: "How_do_I_select_a_fuse"
legacy: ["How_do_I_select_a_fuse"]
description: "First determine the operating current, then choose fuse, cables and terminals to match. Blow times and voltage drop are what matters."
---

Only a correctly selected fuse interrupts the current in time in case of overload or short circuit and prevents a fire. Proceed as follows:

1. **Determine the operating current:** the current that flows through the fuse permanently, for example the maximum current of the LEDs.
2. **Choose the fuse:** its rating must carry the operating current over its whole life without blowing early.
3. **Choose cables and terminals.** Two points matter:
   - They must not only carry the operating current but every current for as long as the fuse lets it through. Example: operating current 8 A, 10 A automotive mini fuse. Then the cables must carry 11 A permanently, 13.5 A for at least 600 s, 20 A for 5 s and 60 A for 100 ms without overheating (see [](faq:fuse-overcurrent)).
   - The voltage drop must not become too large. Besides the cross-section the length matters; often a larger cross-section is needed than the current alone would require.

The WLED Calculator is a good starting point. Use brand-name fuses according to ISO 8820-3, for example [miniOTO fuses](https://shop.myhome-control.de/miniOTO-Sicherungen/ZB10004). Cheap copies often do not blow as specified.
