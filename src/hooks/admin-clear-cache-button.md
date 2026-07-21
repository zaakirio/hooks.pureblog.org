---
layout: hook.njk
title: Admin Clear Cache Button
description: Adds a one-click "Clear cache" button to the admin top bar that wipes the page cache immediately.
author: Zaakir
author_url: https://zaakir.io
hooks:
  - admin_action_buttons
  - on_admin_action
---

Pure Blog clears its page cache when content changes, but sometimes you want to force it - after editing custom CSS, includes, or config by hand. This adds a "Clear cache" button to the admin top bar using the admin-action hooks, calling Pure Blog's own `cache_clear()`.

Also a handy minimal template for wiring any one-click admin task: change the `id`, `label`, and the work inside `on_admin_action()`.

```php
function admin_action_buttons(): array
{
    return [
        [
            'id' => 'clear-cache',
            'label' => 'Clear cache',
            'icon' => 'refresh',
        ],
    ];
}

function on_admin_action(string $actionId): array
{
    if ($actionId !== 'clear-cache') {
        return ['ok' => false, 'message' => 'Unknown action.'];
    }
    cache_clear();
    return ['ok' => true, 'message' => 'Page cache cleared.'];
}
```
