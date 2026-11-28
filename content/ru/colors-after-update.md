---
id: "colors-after-update"
category: "known-issues"
order: 3
title: "После обновления до WLED 16.0 цвета выглядят иначе. Почему?"
slug: "After_the_update_to_WLED_16_colors_or_effects_look_different"
checked: "16.0.1"
---

WLED 16.0 по-новому рассчитывает цвета и гамму, поэтому некоторые цвета выглядят иначе. Гамма-коррекцию и значение гаммы можно настроить в *Config → LED & Hardware* в разделе «Color & White».

Кроме того, некоторые эффекты изменены или объединены: «Meteor Smooth» вошёл в «Meteor» (опция «Smooth»), его прежний номер теперь принадлежит эффекту «Copy Segment». Пресеты с такими эффектами нужно поправить. В WLED 16.0.1 прежний вид нескольких эффектов восстановлен.
