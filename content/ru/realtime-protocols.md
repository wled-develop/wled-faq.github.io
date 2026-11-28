---
id: "realtime-protocols"
category: "sync"
order: 4
title: "Как управлять WLED по E1.31 (sACN), Art-Net или DDP?"
slug: "How_do_I_control_WLED_via_E131_ArtNet_or_DDP"
checked: "16.0.1"
---

WLED принимает данные в реальном времени от программ вроде xLights, LedFx или Hyperion. Настройки находятся в *Config → Sync Interfaces*: «Receive UDP realtime» (для UDP-данных реального времени WLED, TPM2.net и Hyperion; DDP принимается всегда) и «Network DMX input» (E1.31 или Art-Net, начальная вселенная, режим DMX). Пока поступают данные, собственные эффекты WLED приостановлены; после заданного тайм-аута (по умолчанию 2,5 секунды) WLED продолжает работать как обычно.

Один контроллер обрабатывает не более 12 вселенных (ESP32), 20 (версия с Ethernet) или 9 (ESP8266). Для большого числа светодиодов лучше DDP из-за меньших накладных расходов, а подключение по Ethernet стабильнее, чем Wi-Fi.
