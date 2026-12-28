# Tajweed pronunciation practice

Every sound in the lessons plays without the AI check. **Listen and repeat** plays each word, then pauses for the learner to say it. It needs no microphone and no model download.

Each of the 18 lessons also has an optional **AI pronunciation check** below *Say it aloud*. On a phone it is the last step. Pick an example or verse, then press **Enable AI** or **Start check**. Listen to the reference when available. Press **Record**, allow microphone access, read the displayed Arabic and press **Stop**. To practise without the speech model, use **Record yourself** or **Record without AI**.

पाठ की सभी आवाज़ें एआई के बिना चलती हैं। **सुनें और दोहराएँ** में हर लफ़्ज़ सुनें और रुकने पर ख़ुद पढ़ें। एआई की जाँच ज़रूरी नहीं है। करनी हो तो **आवाज़ से पढ़ें** के नीचे, या फ़ोन पर आख़िरी भाग में, **एआई से उच्चारण की जाँच** देखें। मिसाल या आयत चुनकर **एआई चालू करें** या **जाँच शुरू करें** दबाएँ। मिसाल की आवाज़ उपलब्ध हो तो पहले सुनें। **रिकॉर्ड करें** दबाएँ और माइक की अनुमति दें। पूरा अरबी पाठ पढ़ें और **रोकें** दबाएँ। रंग वाले हर्फ़ को देखें, सुझाव पढ़ें और फिर रिकॉर्ड करें।

## What is checked

The browser compares the likely letter and vowel sounds with the selected reading. An unambiguous substitution can highlight a single letter with its marks. It may help to listen to the model and your own recording in turn. Where the recitation includes a prefix or a stopping form, the check displays the text for the recorded passage. Text-only items use spelling and have no model playback. Recognition is especially uncertain on short sounds, pauses, connected speech and children's voices. A qualified teacher should assess Tajweed, including madd length, ghunnah, merging and stopping. Checks do not affect quiz scores.

## Privacy and offline use

Speech runs locally in the browser. The microphone starts only on Record, and clips are discarded on closing the dialog or leaving a lesson. Enabling AI loads about 144 MB on first use, shared with the bilingual Quran course when stored in the same browser. The service worker caches the lessons and model files, and each verse once it has been played, subject to browser storage. The model needs WebAssembly SIMD and sufficient memory. Serving the site over HTTPS or localhost enables the microphone and offline cache. No API key is needed.

## Credits and source

- [Course source](https://github.com/mjaffry01/jameatul-batool/tree/main/tajweed) and [shared speech code, notices and model license](https://github.com/mjaffry01/jameatul-batool/tree/main/quran/source). The speech adapter and shared speech client are provided under [AGPL-3.0](../quran/source/LICENSE). Other materials retain their original terms.
- [Itqan Muaalem Mini ONNX](https://huggingface.co/tifa613/itqan-muaalem-mini-onnx), derived from Sayyid Sofwan Haddad's Hifzguide Muaalem Mini. [Tadabur](https://huggingface.co/datasets/FaisaI/tadabur) by Faisal Alherran, CC BY-NC 4.0. Noncommercial educational use. ONNX Runtime Web, Microsoft, MIT. See [model details](../quran/source/SPEECH.md).
- [QuranHive text mapping](https://huggingface.co/datasets/quranhive/quran_word_by_word_audio_mapping) and [word recordings](https://huggingface.co/datasets/quranhive/quran_word_by_word_audio) © QuranHive, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Verse words were selected and grouped for the exercises. The ten Zabar sounds in Lesson 3 use cropped, faded beginnings of recorded words. See [source list](../quran/source/sources.csv).
- Mahmoud Khalil al-Husary's recitations from [EveryAyah](https://everyayah.com/) via [Maqra](https://github.com/Abdalla-Eldoumani/maqra/blob/main/RIGHTS.md) and Collin Fair's [Quran Align](https://github.com/cpfair/quran-align/releases/tag/release-2016-11-24) timing data, the latter under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Timings were selected and shifted to match the practice excerpts. Reference sound tokens in speech-data.js are machine predictions from the course recordings. The original book and recitation credits are preserved in the course footer.
