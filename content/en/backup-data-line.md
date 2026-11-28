---
id: "backup-data-line"
category: "led-strips"
order: 9
title: "How do I connect the backup data line (BI) of WS2813 and WS2815?"
slug: "How_Backup_data_line_for_LED_types_like_WS2813_and_WS2815_must_be_conected"
legacy: ["How_Backup_data_line_for_LED_types_like_WS2813_and_WS2815_must_be_conected"]
description: "WS2813 and WS2815 have a backup data line BI/BO. The datasheet connects BI to GND at the start; connecting it to data also works."
---

WS2813 and WS2815 strips have a second data line as a backup, labelled BI (backup input) and BO (backup output). If one LED fails, the data still reaches the following LEDs through this line.

Connect data (DI), GND and supply voltage to the controller. **Connect the backup input BI at the start of the strip to GND**, as the datasheet specifies.

From practical experience: BI may also be connected to the data line (DI); this works as well.
