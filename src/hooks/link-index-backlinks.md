---
layout: hook.njk
title: Link Index and Backlinks
description: Maintains a JSON index of internal links between posts whenever content changes, so templates can show backlinks or related posts.
author: Zaakir
author_url: https://zaakir.io
hooks:
  - on_post_published
  - on_post_updated
  - on_post_deleted
  - on_page_published
  - on_page_updated
  - on_page_deleted
---

Rebuilds `content/link-index.json` (a map of `slug -> [slugs it links to]`) every time a post or page changes. With the index in place, a custom layout or include can show "linked from" backlinks under a post:

```php
// in a custom layout or include:
$backlinks = get_backlinks($post['slug']);
foreach ($backlinks as $slug) { /* render a link to $slug */ }
```

The rebuild renders every published post and page once; on a typical flat-file blog that's milliseconds, and it only runs when content changes.

```php
function build_link_index(): void
{
    $slugs = [];
    foreach (array_merge(get_all_posts(false, true), get_all_pages(false, true)) as $item) {
        if (($item['slug'] ?? '') !== '') {
            $slugs[$item['slug']] = true;
        }
    }

    $index = [];
    foreach (array_merge(get_all_posts(false), get_all_pages(false)) as $item) {
        $slug = $item['slug'] ?? '';
        if ($slug === '') {
            continue;
        }
        $html = render_markdown((string) $item['content']);
        $links = [];
        if (preg_match_all('~<a[^>]+href="([^"]+)"~i', $html, $m)) {
            foreach ($m[1] as $href) {
                $path = trim((string) parse_url($href, PHP_URL_PATH), '/');
                $host = parse_url($href, PHP_URL_HOST);
                $ownHost = parse_url(get_base_url(), PHP_URL_HOST);
                if ($host !== null && $host !== $ownHost) {
                    continue;
                }
                if ($path !== $slug && isset($slugs[$path])) {
                    $links[$path] = true;
                }
            }
        }
        $index[$slug] = array_keys($links);
    }

    @file_put_contents(
        PUREBLOG_BASE_PATH . '/content/link-index.json',
        json_encode($index, JSON_UNESCAPED_SLASHES),
        LOCK_EX
    );
}

function get_backlinks(string $slug): array
{
    $path = PUREBLOG_BASE_PATH . '/content/link-index.json';
    if (!is_file($path)) {
        return [];
    }
    $index = json_decode((string) file_get_contents($path), true);
    if (!is_array($index)) {
        return [];
    }
    $backlinks = [];
    foreach ($index as $from => $to) {
        if (in_array($slug, $to, true)) {
            $backlinks[] = $from;
        }
    }
    return $backlinks;
}

function on_post_published(string $slug): void { build_link_index(); }
function on_post_updated(string $slug): void { build_link_index(); }
function on_post_deleted(string $slug): void { build_link_index(); }
function on_page_published(string $slug): void { build_link_index(); }
function on_page_updated(string $slug): void { build_link_index(); }
function on_page_deleted(string $slug): void { build_link_index(); }
```
