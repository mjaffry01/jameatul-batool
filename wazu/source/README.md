# Learn Wazu: how this page is made

Shia (Jafari) wazu in 3D, in English and Urdu, with every dua and the ahkam. It shares the figure, cloth and courtyard code of `../../namaz/source/`.

- `content.js`: the steps, duas and explanations. `ahkam.js`: the rulings, each with its number.
- `ahkam-hi.js`: the same rulings in Devanagari, for the Urdu voice. Clips are `a-<section>-<number>.mp3`, numbered by position, so re-record a section if its rulings are added to, removed or reordered.
- `motion.js`: every movement as a function of time. `figure.js`: the seated figure and the wet and gold areas. `place.js`: basin, tap, water, cameras.
- `main.js`: player and panel.
- Build: `npm install && npm run build` here writes `../app.js` (run `npm install` in `../../namaz/source` too, because three.js is imported from there).

Changing words in `content.js` does not change the recordings in `../audio/`.

The woman has her own movements (`WOMAN` in `motion.js`: inner side of the arm first, masah under a scarf drawn see-through) and her own words (`w` in a step, clips `xw-<step>`).

## Sources
Where men and women begin on the arm: *Minhaj al-Salihin* vol. 1 (corrected edition 1445), https://www.sistani.org/arabic/book/23720/3620/. Nail polish: https://www.sistani.org/english/qa/01269/.

Ayatollah Sayyid Ali al-Sistani, *Islamic Laws*, rulings 235-343: https://www.sistani.org/english/book/48/2154/ (method), 2155, 2156 (duas, ruling 263), 8295 (conditions), 2157, 2158, 2159, 2160. Rulings are in our own words. That rinsing the mouth and nose is best done three times is the common ruling of the fuqaha and has no number there. The page has not been reviewed by a scholar.

## Sound
All voices are AI. Arabic: Supertonic 3, the best of several takes compared with the expected letters and vowels. English and Urdu: Kokoro 82M (Urdu reads the Devanagari `hi`).
