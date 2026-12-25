---
id: "security"
category: "software"
order: 9
title: "How do I protect my WLED controller (PIN, update lock)?"
slug: "How_do_I_protect_my_WLED_controller"
checked: "16.1.0"
description: "A settings PIN, an update lock with password and updates only from your own network protect WLED at home. There is no encryption."
---

WLED has no user login and no encryption. In your home network you can still secure it under *Config → Security & Updates*:

- **Settings PIN** (4 digits): protects the settings pages.
- **Lock wireless (OTA) software update** with a password: prevents unwanted firmware updates; optionally also locks access to the Wi-Fi settings.
- **Only allow update from same network/WiFi** (on by default): updates only from your own network.
- **Protection against other websites** (from WLED 16.1, always active): a website you open in your browser can no longer change settings, upload files or install firmware without you noticing. Presets are not covered.

The transfer is not encrypted. So do not use a PIN you also use elsewhere, and never make WLED reachable from the internet with port forwarding (see [](faq:internet-control)).
