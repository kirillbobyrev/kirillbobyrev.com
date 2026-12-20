# paper

A quiet Hugo theme for [kirillbobyrev.com](https://kirillbobyrev.com): one
column, [Source Serif 4](https://github.com/adobe-fonts/source-serif) for
text and [JetBrains Mono](https://www.jetbrains.com/lp/mono/) for code, both
self-hosted. Hierarchy comes from weight and tone, not decoration:
semibold titles, muted metadata, one text size for everything else, and
one dark red that appears only on hover and focus. Light and dark follow
the OS.

The home page shows the bio, the five latest posts and the social links.

## Content contract

Front matter the theme understands, beyond Hugo's standard fields:

| Field                    | Where                  | Purpose                               |
| ------------------------ | ---------------------- | ------------------------------------- |
| `deck`                   | blog post              | optional subtitle under the title     |
| `tagline`                | home page              | optional lede under the name          |
| `layout = "now"`         | `content/now.md`       | "Updated" line from `lastmod`         |
| `menu = "main"`,`weight` | section or single page | adds it to the nav, in `weight` order |

Site params: `[params.author]`, `[params.social]`, `params.description`, and
`[services.googleAnalytics]` (production builds only).

Markdown supports `\( \)` / `\[ \]` / `$$` math (KaTeX, server-side;
its stylesheet loads only on pages with math). A standalone image renders as
a responsive figure with its title as the caption.
