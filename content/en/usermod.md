---
id: "usermod"
category: "software"
order: 2
title: "What is a usermod in WLED?"
slug: "What_is_a_Usermod_in_WLED_software"
legacy: ["What_is_a_Usermod_in_WLED_software"]
checked: "16.0.1"
description: "Usermods are extensions for sensors, displays or relays. Only Audioreactive is included officially; for others you compile WLED yourself."
---

A usermod is an extension compiled into WLED in addition to the core, for example for sensors, displays or relays.

The official builds only contain the usermod "Audioreactive" (sound reactive); the 1 MB variants for the ESP01 not even this one. For all other usermods you have to compile WLED yourself; since WLED 16.0, an entry in `custom_usermods` is enough. The easiest way is the WLED Compile Helper.

Usermods are often maintained by individuals and do not always work with the latest WLED version.
