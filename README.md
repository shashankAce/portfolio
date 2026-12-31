# Portfolio

Static site served by GitHub Pages: https://shashankace.github.io/portfolio/

There is no build step. The play page loads games in a frame, so preview it through a local web server
(for example `npx serve`) and not by opening the file.

## Add a game

1. Put its web build in `games/<slug>/`, with an `index.html`.
2. Put a 960 x 540 picture in `images/<slug>.webp`.
3. Add a block to `projects.js`. The notes at the top of that file explain each setting.
