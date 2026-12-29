# Learn Ghusl: how this page is made

Shia (Jafari) ghusl in 3D, every type, in English and Urdu, with voices. It shares the figure and cloth of `../../namaz/source/` and, for the wazu steps, the scene, words and recordings of `../../wazu/`.

- `content.js`: every ghusl, step and ruling. `hi` is the Urdu in Devanagari, read by the Urdu voice.
- `motion.js`: every movement as a function of time. `figure.js`: the clothed figure and how it turns wet. `place.js`: bath house, pool, table, water, cameras.
- `main.js`: player, panel and the categories (`CAT`).
- Build: `npm install && npm run build` in `../../namaz/source`, then here. It writes `../app.js`.

Changing words in `content.js` does not change the recordings in `../audio/`. Clips: `x-` a step, `a-<section>-<number>` a ruling, numbered by position.

## Sources
Ayatollah Sayyid Ali al-Sistani, *Islamic Laws*: https://www.sistani.org/english/book/48/2166/ (sequential), 2167 (under water), 2168 (rules of ghusl), 2170 (istihadah), 2182 (touching a corpse), 2186 (washing the deceased), 2194 (recommended ghusls). Shower: https://www.sistani.org/english/qa/15302/. That a vow makes a ghusl wajib: https://al-islam.org/node/42165. Rulings are in our own words. The page has not been reviewed by a scholar.

## Sound
English and Urdu: Kokoro 82M (AI). The water sound is made in the browser.
