---
layout: hook.njk
title: Front Matter Defaults
description: Ensures every published or updated post carries a default front matter key, e.g. a custom layout, without editing each post by hand.
author: Zaakir
author_url: https://zaakir.io
hooks:
  - on_post_published
  - on_post_updated
---

If you use a [custom post layout](https://pureblog.org) (`content/layouts/*.php`), every post needs `layout: your-layout` in its front matter. This hook stamps a default key into any post that doesn't have one, whenever a post is published or updated, so new posts written in the admin always pick up your layout.

Change `$key` and `$value` at the top to stamp any front matter default you like.

```php
function ensure_front_matter_default(string $slug): void
{
    $key   = 'layout';
    $value = 'my-layout';

    $file = find_post_filepath_by_slug($slug);
    if ($file === null || !is_readable($file)) {
        return;
    }
    $raw = (string) file_get_contents($file);
    if (!str_starts_with($raw, "---\n") || preg_match('/^' . preg_quote($key, '/') . ':/m', $raw)) {
        return;
    }
    $updated = preg_replace('/\A---\n/', "---\n{$key}: {$value}\n", $raw, 1);
    if (is_string($updated) && $updated !== $raw) {
        @file_put_contents($file, $updated, LOCK_EX);
    }
}

function on_post_published(string $slug): void
{
    ensure_front_matter_default($slug);
}

function on_post_updated(string $slug): void
{
    ensure_front_matter_default($slug);
}
```
