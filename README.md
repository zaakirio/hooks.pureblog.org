# Pure Blog Hooks Library

A community library of hooks for [Pure Blog](https://pureblog.org). Browse and submit hooks at [hooks.pureblog.org](https://hooks.pureblog.org).

## What are hooks?

Pure Blog fires hook functions at key moments — when a post is published, updated, deleted, and more. Add a `config/hooks.php` file to your Pure Blog install and include any of these hooks to extend your site's behaviour without modifying core files.

## Submitting a hook

See [CONTRIBUTING.md](CONTRIBUTING.md) for instructions and the file template.

## Running locally

```bash
npm install
npm start
```

The site is built with [11ty](https://www.11ty.dev). Hook files live in `src/hooks/` as individual Markdown files.