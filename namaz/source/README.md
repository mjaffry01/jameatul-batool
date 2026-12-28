# Learn Namaz: how this page is made

A 3D, step-by-step Shia (Jafari) namaz for Fajr, Zuhr, Asr, Maghrib and Isha, in English and Urdu.

- `content.js`: every recitation, meaning, ruling and explanation. Edit wording here.
- `poses.js`: each posture as numbers, for the man's and the woman's figure.
- `sculpt.js`, `cloth.js`: the sculpted head, hands and feet, and the cloth that folds as the figure moves.
- `figure.js`, `stage.js`: the figure, prayer hall, light and camera.
- `clock.js`, `times.js`: the time left. If the flow in `main.js` changes, change `plan()` too; if a clip changes, update its length in `times.js`.
- `main.js`: player, panel and guide.
- Build: `npm install && npm run build` in this folder writes `../app.js`.

Changing words in `content.js` does not change the recordings in `../audio/`; re-record that clip as well.

- `duas.js`, `kumayl.js`, `kisa.js`, `yasin.js`, `ilm.js`, `shifa.js`: what can be read after the namaz, with sources. The English and Urdu of the duas were written for this site.

## Rulings
Based on the English *Islamic Laws* of Ayatollah Sayyid Ali al-Sistani: https://www.sistani.org/english/book/48/ (obligatory components 2229, ruku 2234, sajdah 2235 and 2237, tashahhud 2239, qunut 2243). The page has not been reviewed by a scholar.

Iqamah: Ayatollah Sistani, *Islamic Laws*, rulings 902-906 and 917: https://www.sistani.org/english/book/48/2228/
Namaz-e-Fishar-e-Qabr: Shaykh Abbas Qummi, *Manazil al-Akhirah* (from Shaykh Tusi, *Misbah al-Mutahajjid*): https://al-islam.org/last-journey-translation-manazil-al-akhirah-shaykh-abbas-qummi/grave-qabr
Namaz-e-Wahshat: Ayatollah Sistani, *Islamic Laws*, rulings 627-629: https://www.sistani.org/english/book/48/8296/
Namaz-e-Shab: Shaykh Abbas Qummi, *al-Baqiyat al-Salihat* (`../../books/baqiyat-salihat/`), and Ayatollah Sistani, rulings 752 and 1103: https://www.sistani.org/english/book/48/2215/

## Sound
- Quran verses: real qaris only, streamed from https://everyayah.com and Quran.com (Parhizgar, Mansoori, al-Husary, al-Minshawi). Never an AI voice. The qunut starts partway into 2:201, at Rabbana.
- `words.js` holds the word timings that `studio.js` uses for word-by-word lighting.
- Other Arabic: Supertonic 3 (AI). Each clip was the best of several takes, compared with the expected letters and vowels by the same Muaalem recogniser used in `../../quran/`.
- English and Urdu: Kokoro 82M (AI). The Urdu voice reads a Devanagari spelling (`hi` in `content.js`) so that vowels are explicit.
- Clips: `../audio/{ar|en|ur}/{m|f}/`, where `x-` is an explanation and `m-` is a meaning.

## Licences
three.js (MIT). Amiri and Noto Nastaliq Urdu (SIL OFL, in `../fonts/`).
