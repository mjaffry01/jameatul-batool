# Optional speech practice

Find **AI pronunciation check** below the lesson title. Tap **Enable AI** on first use or **Start check** on later visits. Listen to the Arabic example. Tap **Record**, allow microphone access, say the example and tap **Stop**. Read the feedback and compare the two recordings. In Mastery, choose the verse under **With a teacher** before checking it. The ordinary recording buttons also work with checks turned off.

पाठ के शीर्षक के नीचे **एआई से उच्चारण की जाँच** देखें। पहली बार **एआई चालू करें** दबाएँ। अगली बार **जाँच शुरू करें** दबाएँ। अरबी मिसाल सुनें। **रिकॉर्ड करें** दबाएँ, माइक की अनुमति दें और मिसाल बोलें। **रोकें** दबाकर सुझाव पढ़ें। अपनी आवाज़ और मिसाल सुनकर तुलना करें।

When a likely sound substitution can be located, the checker highlights one letter and its marks in the original Arabic. It compares the intended sound to the possible sound heard, gives a Hindi and English tip and offers **Record again**. It skips ambiguous locations and does not flag every mistake. Listen to the teacher recording before repeating the word.

अगर किसी हर्फ़ या हरकत में फ़र्क़ साफ़ सुनाई दे, तो उस हर्फ़ को रंग से दिखाया जाएगा। सुझाव पढ़ें, मिसाल सुनें और **फिर रिकॉर्ड करें** दबाएँ। अगर जगह साफ़ न हो, तो कोई हर्फ़ नहीं चुना जाएगा।

A compatible browser with a microphone, WebAssembly SIMD and enough free memory is required. The browser decodes the recording to mono 16 kHz and runs recognition locally in a worker. No speech service, API key, user account or learner audio upload is involved. Recordings are temporary. Practice progress and preferences live in browser storage.

The website downloads around 144 MB of speech files on opt-in. A service worker caches the lesson and downloads when storage permits. Each complete verse plays from [EveryAyah](https://everyayah.com/data/Husary_64kbps/) and is cached separately on first use. Clearing site data also clears progress. The standalone offline edition includes verse audio inside index.html. Keep course/speech/ with that file for optional checks.

The recognizer estimates sounds. Reference.json contains model predictions and timing information for the 55 reference readings by Mahmoud Khalil al-Husary. They are imperfect recognition data, never a source of Quran text. Matching uses a simplified alignment of consonants and vowels, ignores length and some endings, and gives tentative practice hints. Results may be especially unreliable on children's voices, isolated sounds and noisy recordings. A qualified teacher should check pronunciation, Tajweed and mastery.

## Reproducible speech component

- [Itqan Muaalem Mini ONNX](https://huggingface.co/tifa613/itqan-muaalem-mini-onnx/tree/88d0844aba474873abf11f4d2c1e85ac8289051a), mini_int4.onnx, derived from [Hifzguide Muaalem Mini](https://huggingface.co/sysofwan/hifzguide-muaalem-mini/tree/a2bebf7c2e9a74d9ff5c3269594132d7caea7696) by Sayyid Sofwan Haddad. See LICENSE and NOTICE.md for AGPL-3.0, MIT lineage and the attribution to Faisal Alherran's [Tadabur dataset](https://huggingface.co/datasets/FaisaI/tadabur) (CC BY-NC 4.0). This feature is for noncommercial education.
- [onnxruntime-web 1.22.0](https://www.npmjs.com/package/onnxruntime-web/v/1.22.0), Microsoft, MIT. See ORT-LICENSE and ORT-ThirdPartyNotices.txt.
- The new speech client files speech.js, feedback.js and phonemes.js and the packaging scripts are provided under AGPL-3.0. Other site materials retain their own terms. See the [source directory](https://github.com/mjaffry01/jameatul-batool/tree/main/quran/source) and the readable inline integration in [index.html](https://github.com/mjaffry01/jameatul-batool/blob/main/quran/index.html).

For a local build put the ONNX model, vocabulary, preprocessor configuration and the runtime dist files ort.wasm.min.js, ort-wasm-simd-threaded.mjs and ort-wasm-simd-threaded.wasm in ai/ alongside pack-speech.py and phonemes.js. Run python pack-speech.py. The page uses speech-config.json plus reference.json as the reference field in speechConfig. The public speech/ directory stores the original model bytes in order from model-00.bin through model-10.bin. Concatenate those files in numerical order to recover the model. engine-00.bin is the original runtime WASM. No weight changes are made.
