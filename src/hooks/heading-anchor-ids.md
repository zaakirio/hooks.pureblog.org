---
layout: hook.njk
title: Heading Anchor IDs
description: Adds GitHub-style id attributes to every heading in rendered content, so table-of-contents and deep links like /my-post#section-name work.
author: Zaakir
author_url: https://zaakir.io
hooks:
  - on_render_markdown
---

Pure Blog's markdown renderer doesn't add `id` attributes to headings, so you can't deep-link to a section of a post. This hook slugifies each heading the same way GitHub does (lowercase, punctuation stripped, spaces to dashes, duplicates suffixed `-1`, `-2`, ...) and adds it as the heading's `id`. Headings that already have an `id` are left alone.

No configuration needed.

```php
function on_render_markdown(string $html): string
{
    $seen = [];
    return preg_replace_callback(
        '~<h([1-6])([^>]*)>(.*?)</h\1>~is',
        function (array $m) use (&$seen): string {
            if (stripos($m[2], 'id=') !== false) {
                return $m[0];
            }
            $slug = mb_strtolower(trim(strip_tags($m[3])));
            $slug = preg_replace('/[^\p{L}\p{N}\s\-_]/u', '', $slug) ?? $slug;
            $slug = preg_replace('/\s/u', '-', $slug) ?? $slug;
            if ($slug === '') {
                $slug = 'section';
            }
            if (isset($seen[$slug])) {
                $seen[$slug]++;
                $slug .= '-' . $seen[$slug];
            } else {
                $seen[$slug] = 0;
            }
            return '<h' . $m[1] . $m[2] . ' id="' . e($slug) . '">' . $m[3] . '</h' . $m[1] . '>';
        },
        $html
    ) ?? $html;
}
```
