# ByeByeBryan

**[Visit the live site →](https://dev.byebyebryan.com/)**

Jekyll site hosted on GitHub Pages.

## Local development

Requires Ruby 3.4.10 (or another version supported by the locked dependencies)
and Bundler 4.x. Install dependencies and start a local preview:

```sh
bundle install
bundle exec jekyll serve
```

Open <http://localhost:4000>. Jekyll rebuilds the preview when source files change.

Build the site into a temporary directory without touching the ignored `_site/` directory:

```sh
bundle exec jekyll build --destination /tmp/byebyebryan-site
```

## Repository layout

- [`index.md`](index.md) — homepage content and front matter.
- [`notes.md`](notes.md) and [`_posts/`](_posts) — development-note index and dated articles.
- [`_layouts/`](_layouts) — page templates.
- [`assets/css/styles.css`](assets/css/styles.css) — layout and styling.
- [`assets/fonts/`](assets/fonts/) — local fonts, [Space Grotesk sources and checksums](assets/fonts/space-grotesk.json), and license notices.
- [`assets/js/showcase.js`](assets/js/showcase.js) — motion controls and still fallbacks.
- [`assets/projects/`](assets/projects/) — media, provenance [manifest](assets/projects/manifest.json), and [license notices](assets/projects/LICENSES.txt).
- [`scripts/`](scripts/) — asset-generation helpers, excluded from the site build.
- [`Gemfile`](Gemfile) and [`Gemfile.lock`](Gemfile.lock) — Ruby dependencies.
- [`_config.yml`](_config.yml) and [`CNAME`](CNAME) — site settings and custom domain.

## Updating projects

Edit the project list and opening links in `index.md`. Each project’s `id`
is its public fragment, such as `/#bryan-linux`. Keep it stable when reordering
cards. The original `#project-1` through `#project-8` bookmarks still work
through `legacy_id` on the six original cards and the related Fleet and Rofi links.
The desktop card uses the same mechanism to keep `/#niri-plus` working.

## Desktop site move

[The desktop site](https://linux.byebyebryan.com/) now has its own domain,
robots file and sitemap. Keep the former `/niri-plus/` pages as static
forwarding links. The [shared layout](_layouts/desktop-move.html) uses fixed
destinations with the incoming search and fragment. It also includes a
script-free link and refresh. The former agent Markdown URL points directly
to the new Markdown document. The site and repository links retain their
existing counter codes.

## Project media

For a gallery, give each scene a label, still image, alt text and caption.
An optional `motion` image only plays while that scene is visible and motion
is enabled. Check both galleries with the arrow keys and JavaScript disabled.

Record media sources and hashes in the manifest, and retain applicable license
notices. When changing a cached asset, refresh its `?v=` value in the front
matter or template with the first ten characters of its SHA-256 digest.
Keep still fallbacks available for paused and reduced-motion viewing.

## Publishing

Add development notes under `_posts/YYYY-MM-DD-slug.md` with a title,
description and categories in YAML front matter. The notes index lists them
automatically. Keep evolving setup instructions in the owning project guides;
articles describe decisions and evidence at their publication date.

Pushes to `main` deploy through GitHub Pages to
[dev.byebyebryan.com](https://dev.byebyebryan.com/). Build locally before pushing,
then check the Pages deployment and live site. Generated `_site/` output stays
untracked.

## Discovery and counts

The main sitemap lists the portfolio, the notes index and published posts.
Set `sitemap: false` to omit a post. Project sites build their own sitemaps.
This host owns the shared [robots.txt](robots.txt).

[Page counters](assets/counts.js) run on the listed production pages. The
portfolio also counts selected project and GitHub link clicks. Each click
sends one fixed code. No cookie, URL, referrer or viewer identifier goes to
the self-hosted Plausible service. The script skips embedded pages, local
previews and browsers with DNT or GPC enabled. Hovering and media playback
do not count. Update the server allowlist before adding another counter.
