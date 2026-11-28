---
id: "fuse-overcurrent"
category: "wiring"
order: 4
title: "Does a 10 A fuse protect against currents above 10 A?"
slug: "Does_a_10_A_fuse_for_example_protect_against_currents_greater_than_10_A"
legacy: ["Does_a_10_A_fuse_for_example_protect_against_currents_greater_than_10_A"]
description: "No: a 10 A automotive fuse carries 13.5 A for up to 600 s and 20 A for up to 5 s. Cables and terminals must withstand that."
---

No. The printed value is the **rated current** of the fuse. What it means exactly depends on the fuse type.

Example automotive blade fuse: it is often used in WLED controllers because it handles DC up to 32 V and is available with many ratings (1 A to 40 A). Its behavior is defined in the standard ISO 8820-3. A 10 A fuse does not blow immediately at 10 A:

| Current | Share of rated current | Time until it blows |
|:---|---:|:---|
| 11 A | 110 % | at least 100 hours |
| 13.5 A | 135 % | 0.75 s to 600 s |
| 20 A | 200 % | 0.15 s to 5 s |
| 60 A | 600 % | up to 100 ms |

The values apply at room temperature. All components behind the fuse (cables, terminals, traces) must withstand these currents for these times without overheating.

Caution: marketplaces often sell cheap copies that do not meet the standard and do not blow properly. How to choose a fuse is described under [](faq:fuse-selection).
