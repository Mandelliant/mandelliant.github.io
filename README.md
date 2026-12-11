# mandelliant.github.io

Portfolio site for Anthony Mandelli. Plain HTML and CSS. No build step, no Jekyll, no Hugo.

## What is here

| File | What it is |
|---|---|
| `index.html` | The whole site. Writing links, gallery captions and bio are edited here. |
| `assets/css/style.css` | Colors, type and layout. Colors are the variables at the top. |
| `assets/js/site.js` | Opens gallery images larger. |
| `assets/img/work/` | Gallery images. |
| `assets/fonts/` | Archivo and Source Serif 4, both under the SIL Open Font License. Hosted here so the site loads nothing from other servers. |
| `404.html` | Not found page. |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are. |

There is no `CNAME` file on purpose. Without one, the site is served at `https://mandelliant.github.io/`. Add a `CNAME` only if you buy a new domain.

## Publish changes

This folder is the working copy of `Mandelliant/mandelliant.github.io`. GitHub Pages serves the `master` branch.

1. Edit the files here.
2. In GitHub Desktop, commit to `master` and click Push origin.
3. Wait a minute, then reload `https://mandelliant.github.io/`.

The old Hugo site is in the repo history and in the `hugo` branch.

## Common edits

- **Add a blog post:** in `index.html`, copy one `<li>` inside `<ul class="posts">` and change the link, title and date.
- **Change the featured post:** edit the `<a class="feature">` block.
- **Add a visual:** put the image in `assets/img/work/`, copy a `<figure>` in the gallery, and set its class to `g-full`, `g-two-thirds`, `g-half` or `g-third` for its width. Each row should add up to a full row.
- **Preview locally:** open `index.html` in a browser.
