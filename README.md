# Yume Universe

An interactive star map for the Yume Sanctuary hobby communities in Digos.

- A single star blinks for 5 seconds, then the camera pulls back into the universe.
- **Yume** is the home star. **TCG** opens a constellation: Yu-Gi-Oh!, Cardfight!! Vanguard, Pokémon TCG, Flesh and Blood.
- **Cosplay** and **Pokémon GO** are distant stars.
- Click or tap any star for details. Drag to pan. `Esc` goes back.

## Files
- `index.html`, `style.css`, `universe.js` – the whole site (no build step, no dependencies)
- `img/` – logos used on the info cards
- `archive/` – the previous events page and its build script

## Customize
Open `universe.js`:
- `INFO` – card text, links and images
- `S` / `layout()` – the main stars: names, colors, positions
- `kids` / `EDGES` – the TCG constellation stars and the lines between them
- `caps` – the intro captions

## Run locally
Open `index.html` in a browser, or serve the folder with any static server.

## Deploy
Drag the folder onto Netlify Drop, or connect the repo to Netlify/GitHub Pages (publish directory: the repo root).
