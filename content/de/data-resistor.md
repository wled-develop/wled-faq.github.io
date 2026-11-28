---
id: "data-resistor"
category: "controller"
order: 5
title: "Gehört ein Widerstand in die Datenleitung? Welcher?"
slug: "Muss_in_der_Datenleitung_zwischen_dem_WLED_Controller_und_LED_Streifen_ein_Widerstand_eingebaut_werden_welcher"
legacy: ["Muss_in_der_Datenleitung_zwischen_dem_WLED_Controller_und_LED_Streifen_ein_Widerstand_eingebaut_werden_welcher"]
description: "Ein Widerstand von 33 bis 100 Ohm am Controller-Ausgang verbessert das Datensignal. Die früher genannten 470 Ohm sind zu hoch."
keywords: ["Widerstand", "Ohm", "Serienwiderstand"]
---

Ja, ein Widerstand direkt am Ausgang des Controllers (nach dem Pegelwandler) ist sinnvoll. Üblich sind Werte von **33 bis 100 Ohm**; in den Schaltplänen dieser FAQ sind es 62 bis 100 Ohm, in der Messreihe zum Pegelwandler 60 Ohm. Die früher oft genannten 470 Ohm sind aus heutiger Sicht zu hoch.

Ohne Widerstand funktioniert es meistens auch; für einen dauerhaften Betrieb sollten Sie ihn aber vorsehen. Viele fertige Controller haben ihn bereits eingebaut. Mehr dazu unter [](faq:levelshifter-recommended).
