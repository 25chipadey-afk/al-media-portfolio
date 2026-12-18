const fs = require("node:fs");
const { stories, filmTitles } = require("./site/collections.js");
const files = require("./drive.json");
const safe = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
fs.mkdirSync("site/stories", { recursive: true });
stories.forEach(({ slug, title, type, copy, images, films }, i) => {
  const next = stories[(i + 1) % stories.length];
  const img = (src, index) =>
    "<img " +
    (index ? 'loading="lazy"' : 'fetchpriority="high" style="view-transition-name:cover-' + slug + '"') +
    ' src="../assets/' +
    src +
    '" alt="' +
    safe(title) +
    " · " +
    (index + 1) +
    '">';
  const players = films
    .map((id) => {
      const url = "https://drive.google.com/file/d/" + files[id].id;
      return (
        "<section><h2>" +
        safe(filmTitles[id]) +
        '</h2><iframe loading="lazy" title="' +
        safe(filmTitles[id]) +
        '" src="' +
        url +
        '/preview" allow="autoplay; fullscreen" allowfullscreen></iframe><a href="' +
        url +
        '/view" target="_blank" rel="noopener">Open film in Drive ↗</a></section>'
      );
    })
    .join("");
  const html = `<!doctype html>
<html lang="en"><head><style>@view-transition { navigation: auto; }</style><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${safe(title)} · AL Media</title><meta name="description" content="${safe(copy)}"><link rel="icon" href="../mark.svg"><link rel="stylesheet" href="../style.css"><link rel="stylesheet" href="../journal.css"></head>
<body><main class="chapter"><div class="links"><a class="brand" href="../index.html"><img src="../mark.svg" alt="">AL Media</a><a href="../index.html#stories">← All stories</a></div>
<small>${String(i + 1).padStart(2, "0")} / ${safe(type)}</small><h1>${safe(title)}</h1><p>${safe(copy)}</p>
<article>${images.map(img).join("")}</article>
${players}
<div class="links"><a href="../index.html#booking">Check availability ↗</a><a href="${next.slug}.html">Next · ${safe(next.title)} →</a></div>
</main></body></html>`;
  fs.writeFileSync("site/stories/" + slug + ".html", html);
});
