---
id: "flickering-0150"
category: "known-issues"
order: 5
title: "LEDs flackern mit WLED 0.15 (behoben in 16.0)"
slug: "Flackern_von_LEDs_mit_WLED_Software_ab_0150"
legacy: ["Flackern_von_LEDs_mit_WLED_Software_ab_0150"]
checked: "16.0.1"
description: "Das Flackern in WLED 0.15 kam vom RMT-Treiber und ist mit WLED 16.0 behoben. Bei Bedarf lässt sich der Treiber pro Ausgang wählen."
keywords: ["Flackern", "flimmern", "Flickering"]
---

In WLED 0.15.0 flackerten die LEDs bei manchen Installationen gelegentlich, vor allem mit mehreren Ausgängen und viel WLAN-Verkehr. Ursache war der RMT-Ausgabetreiber. Das wurde in mehreren Schritten verbessert (0.15.1, 0.15.3) und ist in **WLED 16.0** mit einem neuen, hoch priorisierten Treiber gelöst. **Empfehlung: auf WLED 16.0.1 aktualisieren.**

Wer trotzdem Flackern sieht, kann ab WLED 16 pro Ausgang den Treiber wählen: unter *Config → LED & Hardware* „Show Advanced Settings“ aktivieren und dann bei jedem Ausgang „Driver: RMT“ oder „I2S“ einstellen. Alle I2S-Ausgänge müssen denselben LED-Typ haben; die Seite zeigt an, wie viele RMT- und I2S-Kanäle belegt sind.

Flackern kann auch andere Ursachen haben: ein fehlender Pegelwandler, eine fehlende gemeinsame Masse oder eine zu lange Datenleitung (siehe [](faq:levelshifter-needed) und [](faq:data-resistor)).
