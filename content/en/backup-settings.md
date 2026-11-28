---
id: "backup-settings"
category: "software"
order: 8
title: "How do I back up settings and presets?"
slug: "How_do_I_back_up_settings_and_presets"
checked: "16.0.1"
description: "Under Security & Updates you back up presets and configuration as files. Passwords are not included in the backup."
---

Under *Config → Security & Updates*, in the section "Backup & Restore", there are "Backup presets" (file `presets.json`) and "Backup configuration" (file `cfg.json`). Use "Restore" to upload the files again; existing data is overwritten.

**Passwords (Wi-Fi, OTA etc.) are not included in the backup** and have to be entered again after a restore. A backup before every update and before larger changes is recommended.
