---
id: "backup-data-line"
category: "led-strips"
order: 9
title: "Wie schließe ich die Backup-Datenleitung (BI) bei WS2813 und WS2815 an?"
slug: "Wie_soll_man_das_zweite_backup_Datensignal_bei_WS2813_oder_WS2815_LED_Typ_am_Controller_anbinden"
legacy: ["Wie_soll_man_das_zweite_backup_Datensignal_bei_WS2813_oder_WS2815_LED_Typ_am_Controller_anbinden"]
description: "WS2813 und WS2815 haben eine Reserve-Datenleitung BI/BO. Laut Datenblatt kommt BI am Anfang an GND, in der Praxis geht auch Daten."
---

WS2813- und WS2815-Streifen haben eine zweite Datenleitung als Reserve, gekennzeichnet mit BI (Backup Input) und BO (Backup Output). Fällt eine LED aus, kommen die Daten über diese Leitung trotzdem bei den folgenden LEDs an.

Am Controller werden Datensignal (DI), GND und die Versorgungsspannung angeschlossen. Den Backup-Eingang **BI am Anfang des Streifens verbinden Sie mit GND**, so wie es das Datenblatt vorgibt.

Aus der Praxis: BI darf auch mit der Datenleitung (DI) verbunden werden, das funktioniert ebenfalls.
