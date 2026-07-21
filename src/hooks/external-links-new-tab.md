---
layout: hook.njk
title: External Links in New Tab
description: Opens external links in content in a new tab with rel="noopener noreferrer", leaving internal links untouched.
author: Zaakir
author_url: https://zaakir.io
hooks:
  - on_render_markdown
---

Adds `target="_blank" rel="noopener noreferrer"` to every link in rendered content that points outside your own domain. Internal links, anchors, and mailto links are left alone, as are links that already carry a `target` or `rel` attribute.

No configuration needed - your own domain is detected from the site's base URL.

```php
function on_render_markdown(string $html): string
{
    $ownHost = parse_url(get_base_url(), PHP_URL_HOST) ?: '';

    return preg_replace_callback(
        '~<a\s+([^>]*href="(https?://[^"]+)"[^>]*)>~i',
        function (array $m) use ($ownHost): string {
            if (preg_match('/\b(target|rel)=/i', $m[1])) {
                return $m[0];
            }
            if ((parse_url($m[2], PHP_URL_HOST) ?: '') === $ownHost) {
                return $m[0];
            }
            return '<a ' . $m[1] . ' target="_blank" rel="noopener noreferrer">';
        },
        $html
    ) ?? $html;
}
```
