# paper

A quiet, book-like Hugo theme for
[kirillbobyrev.com](https://kirillbobyrev.com), after
[Tufte CSS](https://edwardtufte.github.io/tufte-css/): ink on warm paper,
one accent color, and
[Source Serif 4](https://github.com/adobe-fonts/source-serif) for everything but
code. Hierarchy comes from weight and tone rather than many sizes: semibold
titles, text-size everything else, muted metadata. The home page lists the
five latest posts under its bio.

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
