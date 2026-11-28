---
id: "power-off-relay"
category: "controller"
order: 13
title: "Wie schalte ich die LED-Stromversorgung im Aus-Zustand ab?"
slug: "Wie_schalte_ich_die_LED_Stromversorgung_im_Aus_Zustand_ab"
checked: "16.0.1"
description: "WLED kann über einen GPIO ein Relais oder einen elektronischen Schalter steuern, der die LED-Versorgung im Aus-Zustand trennt und Strom spart."
keywords: ["Stromverbrauch", "Standby", "Relais", "ausschalten", "Ruhestrom"]
---

Auch ausgeschaltete adressierbare LED-Streifen verbrauchen Strom, weil die Steuerchips der LEDs weiter versorgt werden. WLED kann deshalb ein Relais oder einen elektronischen Schalter steuern, der die Versorgung der Streifen trennt.

Tragen Sie dazu unter *Config → LED & Hardware* im Abschnitt „Relay“ den GPIO ein (bei Bedarf „Invert“ oder „Open drain“ aktivieren). Beim Einschalten schaltet WLED zuerst das Relais und sendet die LED-Daten kurz danach.

Für mehrere unabhängige Relais gibt es den Usermod „multi_relay“ (eigene Kompilierung nötig). Es gibt auch fertige Zusatzplatinen mit elektronischem Schalter (Beispiel: [Switch Board](https://shop.myhome-control.de/ABC-WLED-Switch-Board/HW10021)) und Controller mit eingebautem Abschalt-MOSFET.
