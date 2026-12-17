# hugo-theme-iniwa

A shared theme for いにわの欠け耳 and いにわの庭, derived from
[Robust](https://github.com/dim0627/hugo_theme_robust) by Daisuke Tsuji.
It includes site-specific navigation and links. Review those before reuse.

## Install and pin

Use Hugo Extended 0.171.0 or later. Run these commands from a new site root.
Both sites retain the directory name used by their build scripts.

```sh
git submodule add -b main https://github.com/iniwa/hugo-theme-iniwa.git themes/robust-iniwa
git add .gitmodules themes/robust-iniwa
```

Set `theme = "robust-iniwa"` in `config/_default/hugo.toml`. Set
`params.theme_variant` to `"garden"` for the diary. Keep content, profile
data and service configuration in the site. For existing checkouts run
`git submodule sync -- themes/robust-iniwa` followed by
`git submodule update --init -- themes/robust-iniwa`.

Set `params.analytics_host` to the production hostname (for example
`iniwach.com` or `diary.iniwach.com`) in each site's `config/production/config.toml`.
Google Analytics and Umami load only on that exact HTTPS host; preview hosts and
localhost keep the scripts unloaded even though Pages Preview uses the production
Hugo config.

## Update the pinned version

Replace COMMIT with a published main SHA. Remove temporary site overrides once
their changes are included in the pinned theme.

```sh
git -C themes/robust-iniwa fetch origin main
git -C themes/robust-iniwa checkout --detach COMMIT
hugo --environment production --printPathWarnings
git add themes/robust-iniwa
git commit -m "Update hugo-theme-iniwa pin"
```

Preview drafts locally with `hugo server -D`. For manifest-backed builds,
run `node themes/robust-iniwa/scripts/build-pages.mjs` from the site root
with the site's build environment. This checks the commit manifest before
running Hugo. A standalone local build without a manifest uses image fallbacks.

## Changes from Robust

| Change | Files | Purpose |
| --- | --- | --- |
| [mod] | layouts, assets | Reader layouts, site variants, shortcodes and fingerprinted styles |
| [new] | assets/js, static/js | Optional engagement tracking, Memos and tooltips |
| [new] | scripts | OGP manifest verification and its tests |

## Credits

[MIT license](LICENSE.md) © 2016 Daisuke Tsuji and © 2019 Ress.
The fallback image `static/images/default.jpg` comes from Robust.
[Font Awesome Free 6.7.2](https://github.com/FortAwesome/Font-Awesome/tree/6.7.2/svgs)
icons by Fonticons, Inc. are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
The inline template adapts wrappers, classes, fill and accessibility attributes
while retaining the original paths and viewBox.
