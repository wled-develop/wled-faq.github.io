---
id: "realtime-protocols"
category: "sync"
order: 4
title: "Як керувати WLED за E1.31 (sACN), Art-Net або DDP?"
slug: "How_do_I_control_WLED_via_E131_ArtNet_or_DDP"
checked: "16.0.1"
---

WLED приймає дані в реальному часі від програм на кшталт xLights, LedFx або Hyperion. Налаштування розташовані в *Config → Sync Interfaces*: «Receive UDP realtime» (для UDP-даних реального часу WLED, TPM2.net і Hyperion; DDP приймається завжди) і «Network DMX input» (E1.31 або Art-Net, початковий всесвіт, режим DMX). Поки надходять дані, власні ефекти WLED призупинено; після заданого тайм-ауту (за замовчуванням 2,5 секунди) WLED працює далі як зазвичай.

Один контролер обробляє не більше 12 всесвітів (ESP32), 20 (версія з Ethernet) або 9 (ESP8266). Для великої кількості світлодіодів краще DDP через менші накладні витрати, а підключення через Ethernet стабільніше, ніж Wi-Fi.
