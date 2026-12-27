// Course content. Arabic inside [square brackets] is highlighted on the page.
// Blocks: {h,p,list,ex,pairs,note,extra,w}. ex = [arabic, says]. pairs = [a, b, what changes].
// sort: {ask, bins, items:[arabic, bin index, why]}. quiz: [question, right answer, [wrong answers], why].
const UNITS = [
  ["Foundations", "What tajweed is and where each letter is made", [1, 2, 3, 4]],
  ["Telling letters apart", "Pairs that Urdu and English speakers tend to merge", [5, 6]],
  ["Heavy and light", "When a letter fills the mouth and when it stays thin", [7, 8]],
  ["When letters meet", "Merging, hiding and changing sounds", [9, 10, 11, 12]],
  ["Length and stopping", "How long to stretch and how to stop", [13, 14, 15, 16, 17, 18]]
];

const LESSONS = [
{ n: 1, t: "What tajweed is", ar: "علم تجوید", goal: "Explain what tajweed means, why it matters in prayer, and how to handle the Quran.",
  blocks: [
    { h: "The meaning", p: "In ordinary Arabic, tajweed means making something better and more beautiful. As a subject, it is the knowledge of giving each letter and word of the Quran its proper sound, and of knowing where to stop and where to join." },
    { h: "It works at three levels", list: ["**Letters**: how each one is pronounced on its own.", "**Words**: how letters affect each other when they meet.", "**Sentences**: where to stop, where to carry on, and how to do both without changing the meaning."] },
    { h: "Why it matters", p: "Every prayer includes Surah al-Hamd and another surah, and they need to be recited correctly. The book's point is that you need at least enough tajweed for that. Swapping one letter for another, such as ز for ض, or dropping a vowel or a shaddah, can invalidate the recitation." },
    { h: "Handling the Quran", p: "These are the rulings the book lists:", list: [
      "Touching the Quran's writing without wudu is not allowed, with the hand or any other part of the body. A translation may be touched, but not the name of Allah in any language.",
      "Wudu is recommended for carrying the Quran, reading it, or touching its margins.",
      "Touching the cover, the margins or the space between lines without wudu is disliked, not forbidden.",
      "Touching glass from behind is allowed when a verse is written on its other side.",
      "Children need not be stopped from touching the writing, unless it would be disrespectful.",
      "Bismillah is part of every surah except Surah al-Bara'ah (at-Tawbah), and is recited at the start of each one."] },
    { note: "Rulings here and in lesson 18 are reported from the book, which follows Shia practice and cites Ayatollah Sistani. For your own practice, check with your marja's rulings." }
  ],
  read: ["وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا"], listen: [["73:4", "the command to recite with tartil"]],
  sort: { ask: "According to the book, is this allowed without wudu?", bins: ["Not allowed", "Disliked", "Allowed"], items: [
    ["Touching the Arabic words of a verse", 0, "The writing itself needs wudu."], ["Touching the cover", 1, "Disliked, not forbidden."], ["Touching a translation in English", 2, "Allowed, apart from the name of Allah."], ["Touching the name of Allah written in English", 0, "The name of Allah needs wudu in every language."], ["Touching the blank space between lines", 1, "Disliked, like the margins and cover."], ["Touching the back of glass that has a verse on its front", 2, "You are touching the glass, not the writing."]] },
  quiz: [
    ["What does the word tajweed mean in ordinary Arabic?", "Making something better and beautiful", ["Reading something quickly and fluently", "Memorising something word by word"], "The technical meaning builds on this: giving letters their best sound."],
    ["Which of these is a sentence-level question in tajweed?", "Where to stop and where to join", ["How ص differs from س", "How long a single vowel is"], "Stopping and joining protect the meaning of the whole sentence."],
    ["Why does the book call some tajweed necessary for every Muslim?", "The surahs in prayer must be recited correctly", ["It is needed to understand the translation", "It is needed to recite in a melody"], "Al-Hamd and a second surah are part of the prayer."],
    ["Which surah does not begin with Bismillah?", "Al-Bara'ah (at-Tawbah)", ["An-Naml", "Al-Fil"], "It is the only one. An-Naml actually contains Bismillah twice."],
    ["According to the book, touching the cover without wudu is…", "disliked", ["forbidden", "recommended"], "Only the writing itself is forbidden to touch without wudu."]
  ] },

{ n: 2, t: "Where letters come from", ar: "مخارج حروف", goal: "Name the five areas letters come from, and place the long vowels and the six throat letters.",
  blocks: [
    { h: "Five areas, 17 exit points", p: "The exact place where a letter's sound is made is its **makhraj** (plural makharij). The 28 letters come from 17 of them, grouped into five areas: the open mouth, the throat, the tongue, the lips and the nose." },
    { w: "mouth", h: "Find each letter" },
    { h: "The open mouth: long vowels", p: "Long vowels don't touch any one spot. The sound rides on air through the empty space of the mouth. There are three, called **huruf al-madd**:", ex: [["غَف[ُو]رٌ", "waw sakin after a dammah: ū"], ["رَح[ِي]مٌ", "ya sakin after a kasrah: ī"], ["ج[َوَا]دٌ", "alif after a fathah: ā"]] },
    { h: "The throat: six letters", list: ["**Deepest** (by the vocal cords): ء and ه", "**Middle**: ع and ح", "**Top** (nearest the mouth): غ and خ"], p: "The six are called **huruf al-halq**. You will need them again in lesson 11." }
  ],
  read: ["غَفُورٌ", "شَكُورٌ", "كَرِيمٌ", "حَلِيمٌ", "عِمَادٌ", "مِرْصَادٌ"], listen: [["114:1", "ʿayn, hamzah and long ū"]],
  sort: { ask: "Which part of the throat makes this letter?", bins: ["Deepest", "Middle", "Top"], items: [["ء", 0, "A catch at the vocal cords."], ["ح", 1, "Breathy, from the middle."], ["غ", 2, "Like gargling, near the mouth."], ["ع", 1, "Squeezed, from the middle."], ["ه", 0, "A plain breath from the deepest part."], ["خ", 2, "Like the ch in Scottish 'loch'."]] },
  quiz: [
    ["How many exit points do the scholars count?", "17", ["5", "28"], "28 letters, 17 exit points, five areas."],
    ["Which group comes from the empty space of the mouth?", "The long vowels", ["The throat letters", "The lip letters"], "They have no contact point, only open air."],
    ["When is waw a madd letter?", "When it is sakin after a dammah", ["When it is sakin after a fathah", "Whenever it has a fathah"], "After a fathah it becomes a leen letter, covered in lesson 13."],
    ["Which pair comes from the middle of the throat?", "ع and ح", ["ء and ه", "غ and خ"], "ء ه are deepest and غ خ are nearest the mouth."],
    ["Which set is all six throat letters?", "ء ه ع ح غ خ", ["ء ه ع ح ق ك", "ء ه غ خ ق ك"], "ق and ك are made with the back of the tongue."]
  ] },

{ n: 3, t: "Tongue, lips and nose", ar: "زبان، ہونٹ اور ناک", goal: "Place the 18 tongue letters, the four lip letters and the nasal sound.",
  blocks: [
    { h: "The tongue does most of the work", p: "Ten places on the tongue make 18 letters. Tap each letter, then try it slowly yourself." },
    { w: "mouth", h: "Follow the tongue" },
    { h: "Ten places, back to front", list: [
      "**Very back** against the soft palate by the uvula: ق", "**Back**, slightly further forward: ك", "**Middle** against the roof of the mouth: ج ش ي (ya when it is not a long vowel)", "**Side** against the upper back teeth, left or right: ض", "**Tip** against the palate: ل", "**Tip** at the root of the upper front teeth: ن", "**Tip** lightly touching the gum of the upper teeth: ر", "**Front surface** at the root of the upper front teeth: ط د ت", "**Tip** by the edges of the front teeth: ز س ص", "**Tip** at the edge of the upper front teeth: ث ذ ظ"] },
    { h: "The lips", list: ["**Inside of the lower lip** against the upper teeth: ف", "**Both lips closed**: ب م", "**Both lips rounded**: و"] },
    { h: "The nose", p: "The hum that comes through the nose is called **ghunnah**. It supports ن and م, and is clearest when they carry a shaddah. To test it, pinch your nose while saying نّ. If the sound stops, that was ghunnah." }
  ],
  read: ["قَ", "كَ", "جَ", "ضَ", "لَ", "رَ", "طَ", "سَ", "ثَ", "فَ"], listen: [["113:1", "qaf, ba and lam"]],
  sort: { ask: "Which part makes this letter?", bins: ["Tongue", "Lips", "Throat"], items: [["ف", 1, "Lower lip against the upper teeth."], ["ق", 0, "The very back of the tongue."], ["م", 1, "Both lips closed, with the nose helping."], ["ح", 2, "Middle of the throat."], ["ض", 0, "The side of the tongue."], ["و", 1, "Both lips rounded."], ["خ", 2, "Top of the throat."], ["ر", 0, "The tip of the tongue."]] },
  quiz: [
    ["How many letters does the tongue make?", "18", ["10", "14"], "18 letters from 10 places."],
    ["Which letter uses the side of the tongue?", "ض", ["ظ", "ص"], "It presses against the upper back teeth on either side."],
    ["Which letters share one place?", "ط د ت", ["ث س ص", "ق ك ج"], "All three use the front of the tongue at the root of the upper front teeth."],
    ["How is ف made?", "Lower lip against the upper teeth", ["Both lips closed", "Both lips rounded"], "ب and م close both lips, and و rounds them."],
    ["What is ghunnah?", "A hum through the nose", ["A bounce at the end of a letter", "A stretch of the vowel"], "It belongs to ن and م."]
  ] },

{ n: 4, t: "Families of letters", ar: "اقسام حروف", goal: "Recognise sun and moon letters, the five bouncing letters and the seven raised letters.",
  blocks: [
    { h: "Sun letters", p: "When ال comes before one of these 14 letters and you are joining, neither the alif nor the lam is heard. The letter itself doubles.", ex: [["وَال[شَّ]مْسِ", "wash-shamsi"], ["وَال[تِّ]ينِ", "wat-tīni"]], after: "ت ث د ذ ر ز س ش ص ض ط ظ ل ن" },
    { h: "Moon letters", p: "Before the other 14, the alif drops in joining but the lam is clearly heard.", ex: [["وَا[لْ]قَلَمِ", "wal-qalami"], ["وَا[لْ]خَيْلِ", "wal-khayli"]], after: "ا ب ج ح خ ع غ ف ق ك م و ه ي" },
    { h: "Qalqalah: the bounce", p: "Five letters get a small echo when they are sakin, in the middle or at the end of a word, so that they don't get swallowed. They are collected in the phrase قُطْبُ جَدٍّ.", ex: [["يَ[قْ]طَعُ", "ق"], ["مُ[طْ]مَئِنَّةٌ", "ط"], ["مَ[بْ]ثُوثٍ", "ب"], ["يَ[جْ]عَلُ", "ج"], ["يَ[دْ]خُلُونَ", "د"]] },
    { h: "Watch the bounce", w: "bounce" },
    { h: "Istiʿla: the raised letters", p: "For seven letters the tongue rises toward the palate, which gives them a full, heavy sound: ص ض ط ظ غ ق خ.", ex: [["[صَ]ادِقٌ", "ص"], ["[ضَ]الِّينَ", "ض"], ["[طَ]اهِرٌ", "ط"], ["[ظَ]الِمُونَ", "ظ"], ["[غَ]ضِبَ", "غ"], ["[قَ]مَرَ", "ق"], ["[خَ]لَقَ", "خ"]] }
  ],
  read: ["وَالشَّمْسِ", "وَالتِّينِ", "وَالْقَلَمِ", "وَالْمُجَاهِدِينَ", "يَقْطَعُ", "يَدْخُلُونَ"], listen: [["91:1", "a sun letter"], ["68:1", "a moon letter"]],
  sort: { ask: "Sun letter or moon letter?", bins: ["Sun: lam is silent", "Moon: lam is heard"], items: [["الشَّمْس", 0, "ash-shams"], ["الْقَمَر", 1, "al-qamar"], ["الرَّحْمٰن", 0, "ar-rahman"], ["الْحَمْد", 1, "al-hamd"], ["النَّاس", 0, "an-nas"], ["الْفَلَق", 1, "al-falaq"], ["الصِّرَاط", 0, "as-sirat"], ["الْكِتَاب", 1, "al-kitab"], ["الدِّين", 0, "ad-din"], ["الْمُسْتَقِيم", 1, "al-mustaqim"]] },
  quiz: [
    ["How is وَالشَّمْسِ read?", "wash-shamsi", ["wal-shamsi", "wa-al-shamsi"], "ش is a sun letter, so the lam is silent and ش doubles."],
    ["How many sun letters are there?", "14", ["7", "5"], "The 28 letters split evenly: 14 sun, 14 moon."],
    ["Which set is the qalqalah letters?", "ق ط ب ج د", ["ص ض ط ظ ق", "ي ر م ل و"], "Remember them as قُطْبُ جَدٍّ."],
    ["When do you give a qalqalah letter its bounce?", "When it is sakin", ["When it has a fathah", "Every time it appears"], "With a vowel it is heard clearly anyway."],
    ["What happens to the tongue for the istiʿla letters?", "It rises toward the palate", ["It touches the lower teeth", "It lies flat"], "That is what makes them heavy."]
  ] },

{ n: 5, t: "Similar letters, part 1", ar: "تمائزِ حروف (۱)", goal: "Separate five pairs that sound the same in Urdu and close to the same in English.",
  blocks: [
    { h: "Nine letters to practise", p: "Most Arabic letters sound as they do in Urdu. Nine don't, and need practice: ث ح ذ ص ض ط ظ ع و. The best way to learn each is to set it beside the letter it gets confused with." },
    { h: "Watch the two letters side by side", p: "Choose a pair. The yellow dot marks where the sound is made, and the small circles show the breath.", w: "pairs1" },
    { h: "ء and ع", p: "Hamzah is a light catch at the deepest part of the throat. ʿAyn is squeezed from the middle of the throat, and the sound can continue.", pairs: [["[أَ]لَمْ", "[عَ]لَمْ", "deep catch / middle squeeze"], ["[آ]لَمِينَ", "[عَ]الَمِينَ", "same, with a long ā"]] },
    { h: "ه and ح", p: "ه is a plain, deep breath. ح is a tighter, stronger breath from the middle of the throat, with no voice and no scraping.", pairs: [["أَ[هَ]دٌ", "أَ[حَ]دٌ", "plain breath / tight breath"], ["[هَ]اكِمٌ", "[حَ]اكِمٌ", "same contrast at the start"]] },
    { h: "س, ث and ص", p: "For س the tip sits by the edges of the front teeth and the sound is thin. For ث the tip touches the edge of the upper teeth, like th in 'think'. ص starts where س does, but the tongue rises and the sound is heavy.", pairs: [["إِ[سْ]مَ", "إِ[ثْ]مَ", "s / th"], ["يَلْبِ[سُ]ونَ", "يَلْبِ[ثُ]ونَ", "s / th"], ["عَ[سَ]ى", "عَ[صَ]ى", "thin s / heavy s"], ["عَ[سَ]يْتُمْ", "عَ[صَ]يْتُمْ", "thin s / heavy s"]] },
    { h: "ت and ط", p: "Both are made in the same place. For ط the tongue also rises to the palate, so it is stronger and heavier.", pairs: [["[تَ]ابَ", "[طَ]ابَ", "light t / heavy t"], ["قَانِ[تِ]ينَ", "قَانِ[طِ]ينَ", "light t / heavy t"]] }
  ],
  read: ["نَعْبُدُ", "الْحَمْدُ", "الرَّحْمٰنُ", "مِثْقَالَ", "ثَوَابٌ", "صِرَاطِي", "صَدَقَ", "مُطْمَئِنٌّ", "طُوبَى"], listen: [["1:2", "ح and ع"], ["1:5", "ع twice"]],
  sort: { ask: "Which sound is highlighted?", bins: ["Thin s", "th, as in think", "Heavy s"], items: [["عَ[سَ]ى", 0, "س: thin."], ["[ثُ]مَّ", 1, "ث: tip at the edge of the upper teeth."], ["[صِ]رَاطِي", 2, "ص: tongue raised."], ["كَ[ثِ]يرًا", 1, "ث"], ["أَ[صْ]لَحَ", 2, "ص"], ["يَلْبِ[سُ]ونَ", 0, "س"], ["مِ[ثْ]قَالَ", 1, "ث"], ["[صُ]حُفٌ", 2, "ص"]] },
  quiz: [
    ["Where is ع made?", "Middle of the throat", ["Deepest part of the throat", "Back of the tongue"], "ء is the one from the deepest part."],
    ["What separates ص from س?", "The tongue rises and the sound is heavy", ["ص is made with the lips", "ص has a nasal hum"], "They share a makhraj."],
    ["Which letter is like th in 'think'?", "ث", ["ذ", "س"], "ذ is like th in 'this'."],
    ["ت and ط are made…", "in the same place", ["in different parts of the throat", "one with the lips, one with the tongue"], "The difference is the raised tongue."],
    ["Which word has the tight breath from the middle of the throat?", "أَحَدٌ", ["أَهَدٌ", "أَخَدٌ"], "أَحَدٌ has ح, as in Surah al-Ikhlas."]
  ] },

{ n: 6, t: "Similar letters, part 2", ar: "تمائزِ حروف (۲)", goal: "Fix و, and separate ز, ذ, ظ and ض.",
  blocks: [
    { h: "Watch the two letters side by side", p: "Choose a pair and compare the tongue, lips and breath.", w: "pairs2" },
    { h: "و is a w, never a v", p: "In Urdu, و is often made with the upper teeth on the lower lip. In Arabic the teeth aren't involved at all. Round both lips, as in English 'we'.", ex: [["[وَ]لِيٌّ", "waliyyun"], ["يُ[وَ]سْ[وِ]سُ", "yuwaswisu"], ["[وُ]جُوهُكُمْ", "wujūhukum"]] },
    { h: "ز and ذ", p: "ز buzzes with the tip by the edges of the front teeth. For ذ the tip touches the edge of the upper teeth, like th in 'this'.", pairs: [["[زَ]لَّ", "[ذَ]لَّ", "z / th"], ["[زَ]اكِرُ", "[ذَ]اكِرُ", "z / th"], ["[زَ]كِي", "[ذَ]كِي", "z / th"]] },
    { h: "ذ and ظ", p: "Urdu reads ظ like ز, but in Arabic it is the heavy partner of ذ. The place is the same, with the tongue raised.", pairs: [["مُنْ[ذَ]رِينَ", "مُنْ[ظَ]رِينَ", "light th / heavy th"], ["مَحْ[ذُ]ورًا", "مَحْ[ظُ]ورًا", "light th / heavy th"]] },
    { h: "ز and ض", p: "ض is the hardest letter for most learners. It isn't a z and it isn't a plain d. Press the side of the tongue against the upper back teeth, left or right, with the tongue raised.", pairs: [["[زَ]الِّينَ", "[ضَ]الِّينَ", "z / side of the tongue"], ["[زَ]ارِبٌ", "[ضَ]ارِبٌ", "z / side of the tongue"]] },
    { note: "Several of these partner words are practice words set beside a Quranic word to train your ear. They are not all Quranic words themselves." }
  ],
  read: ["أَوَعَظْتَ", "بِبَعْضِ ذُنُوبِهِمْ", "فَمَنِ اضْطُرَّ", "أَنْقَضَ ظَهْرَكَ", "يَعَضُّ الظَّالِمُ"], listen: [["1:7", "ض twice"], ["94:3", "ض then ظ"]],
  sort: { ask: "Which letter is highlighted?", bins: ["z sound", "Light th", "Heavy th", "Side of tongue"], items: [["[ذِ]كْرُهُمْ", 1, "ذ"], ["عَ[ظِ]يمَةٌ", 2, "ظ"], ["وَالْأَرْ[ضِ]", 3, "ض"], ["[زُ]وِّجَتْ", 0, "ز"], ["[ظَ]لَمُوا", 2, "ظ"], ["مَغْ[ضُ]وبِ", 3, "ض"], ["الَّ[ذِ]ينَ", 1, "ذ"], ["الْ[زَّ]ادِ", 0, "ز"]] },
  quiz: [
    ["How should Arabic و sound?", "Like w, with both lips rounded", ["Like v, with teeth on the lip", "Halfway between b and v"], "The teeth take no part."],
    ["ظ is the heavy partner of…", "ذ", ["ز", "د"], "Same place, tongue raised."],
    ["What touches what for ض?", "Side of the tongue and upper back teeth", ["Tip of the tongue and lower teeth", "Back of the tongue and uvula"], "Either side is fine."],
    ["Which quality do ص, ض and ظ share?", "The tongue rises (istiʿla)", ["They bounce (qalqalah)", "They are nasal (ghunnah)"], "All three are among the seven raised letters."],
    ["Which word contains both ض and ظ?", "أَنْقَضَ ظَهْرَكَ", ["ذَهَبُوا", "زُوِّجَتْ"], "It is in Surah ash-Sharh, 94:3."]
  ] },

{ n: 7, t: "Heavy and light", ar: "تفخیم و ترقیق (۱)", goal: "Know which letters are heavy, how heavy, and how to say the lam in Allah's name.",
  blocks: [
    { h: "Two words to know", list: ["**Tafkhim**: saying a letter heavily, so that the sound fills the mouth.", "**Tarqiq**: saying a letter lightly and thinly."] },
    { h: "See the difference", p: "On the heavy letter, watch the back of the tongue lift toward the palate.", w: "heavy" },
    { h: "Which letters are heavy?", p: "The seven istiʿla letters are always heavy: خ ص ض غ ط ق ظ. The four ص ض ط ظ are the heaviest. Every other letter is light, except ل and ر, which change." },
    { h: "Heavy comes in degrees", w: "weight", p: "How heavy depends on the vowel." },
    { h: "Alif follows its neighbour", p: "Long alif has no weight of its own. It copies the letter before it.", ex: [["[صَا]بِرٌ", "heavy, after ص"], ["[ظَا]لِمٌ", "heavy, after ظ"], ["[جَا]هَدَ", "light, after ج"], ["[آ]مَنَ", "light, after hamzah"]] },
    { h: "The lam in Allah", p: "Lam is normally light. In the name الله it becomes heavy when the vowel before it is a fathah or dammah, and stays light after a kasrah. The heavy lam is called **taghliz**.", pairs: [["هُ[وَ اللّٰ]هُ", "بِ[سْمِ اللّٰ]هِ", "heavy after a / light after i"], ["عَبْ[دُ اللّٰ]هِ", "[لِلّٰ]هِ", "heavy after u / light after i"]] }
  ],
  read: ["اللّٰهُ أَكْبَرُ", "إِنَّ اللّٰهَ", "رَزَقَكُمُ اللّٰهُ", "بِسْمِ اللّٰهِ", "يَجِدِ اللّٰهَ", "قَارُونَ", "نَبْغِي"], listen: [["112:1", "heavy lam"], ["1:1", "light lam"]],
  sort: { ask: "Is the lam in Allah's name heavy or light?", bins: ["Heavy", "Light"], items: [["هُوَ اللّٰهُ", 0, "Fathah before it."], ["بِاللّٰهِ", 1, "Kasrah before it."], ["عَبْدُ اللّٰهِ", 0, "Dammah before it."], ["بِسْمِ اللّٰهِ", 1, "Kasrah before it."], ["إِنَّ اللّٰهَ", 0, "Fathah before it."], ["يُرِدِ اللّٰهُ", 1, "Kasrah before it."], ["يَدُ اللّٰهِ", 0, "Dammah before it."], ["لِلّٰهِ", 1, "Kasrah before it."]] },
  quiz: [
    ["What does tafkhim mean?", "Saying a letter heavily", ["Saying a letter through the nose", "Stretching a letter"], "The sound fills the mouth."],
    ["Which are the four heaviest letters?", "ص ض ط ظ", ["ق غ خ ر", "ل ر ق ط"], "ق غ خ are heavy too, but less so."],
    ["A heavy letter is heaviest with which vowel?", "Fathah", ["Dammah", "Kasrah"], "Then dammah or sukun, then kasrah."],
    ["In صَابِرٌ, how is the alif said?", "Heavy, because ص is heavy", ["Light, because alif is always light", "Light, because ب follows"], "Alif copies the letter before it."],
    ["Where is the lam in Allah's name light?", "بِسْمِ اللّٰهِ", ["هُوَ اللّٰهُ", "عَبْدُ اللّٰهِ"], "A kasrah comes before it."]
  ] },

{ n: 8, t: "The two sounds of ra", ar: "راء کی تفخیم و ترقیق", goal: "Decide whether any ر is heavy or light by asking the right questions in order.",
  blocks: [
    { h: "Start with its vowel", p: "ر switches between heavy and light. Answer the questions for the ر in front of you and you'll reach the rule.", w: "ra" },
    { h: "When ra is heavy", list: ["It has a **fathah or dammah**: رَبِّ ، رُزِقَ", "It is sakin after a **fathah or dammah**: أَرْسَلَ ، قُرْآنٌ", "It is sakin after a **joining hamzah**, even with a kasrah: رَبِّ ارْجِعُونِ ، إِنِ ارْتَبْتُمْ", "It is sakin after a kasrah but **an istiʿla letter follows in the same word**: قِرْطَاسٌ ، مِرْصَادٌ ، فِرْقَةٌ", "When stopping, the letter before it is sakin and **the one before that has a fathah or dammah**: وَالْفَجْرْ ، خُسْرْ", "It is sakin after a **long alif or waw**: نَارْ ، غَفُورْ"] },
    { h: "When ra is light", list: ["It has a **kasrah**: رِزْقًا ، رِجَالٌ", "It is sakin after a **kasrah**: فِرْعَوْنَ ، مِرْيَةٍ", "When stopping, it comes after a **sakin ya**: خَيْرْ ، خَبِيرْ", "When stopping, the letter before it is sakin and **the one before that has a kasrah**: سِحْرْ ، ذِكْرْ"] }
  ],
  read: ["رَحْمٰنُ", "رُزِقَ", "مَرْعَى", "فِرْعَوْنَ", "مِرْصَادًا", "خَيْرْ", "وَالْعَصْرْ", "ذِكْرْ"], listen: [["89:14", "لَبِالْمِرْصَادِ, heavy"], ["103:1", "stopping on ر"]],
  sort: { ask: "Heavy or light ra?", bins: ["Heavy", "Light"], items: [["[رَ]بِّ", 0, "It has a fathah."], ["[رِ]جَالٌ", 1, "It has a kasrah."], ["فِ[رْ]عَوْنَ", 1, "Sakin after a kasrah, and no raised letter follows."], ["مِ[رْ]صَادٌ", 0, "Sakin after a kasrah, but ص follows in the same word."], ["خَيْ[رْ]", 1, "Stopping after a sakin ya."], ["نُو[رْ]", 0, "Stopping after a long waw."], ["وَالْفَجْ[رْ]", 0, "Stopping: ج is sakin and ف has a fathah."], ["ذِكْ[رْ]", 1, "Stopping: ك is sakin and ذ has a kasrah."], ["ا[رْ]جِعُونِ", 0, "Sakin after a joining hamzah."], ["نَا[رْ]", 0, "Stopping after a long alif."]] },
  quiz: [
    ["ر with a dammah is…", "heavy", ["light", "either"], "Fathah and dammah both make it heavy."],
    ["Why is the ر in قِرْطَاسٌ heavy, although a kasrah comes before it?", "ط follows it in the same word", ["It is at the start of a verse", "ق comes before it"], "A raised letter right after it in the same word pulls it heavy."],
    ["Stopping on خَيْر, the ر is…", "light, after a sakin ya", ["heavy, because خ has a fathah", "heavy, because it is sakin"], "Sakin ya always gives a light ر."],
    ["Stopping on وَالْعَصْرِ, the ر is…", "heavy", ["light", "silent"], "ص is sakin and the ع before it has a fathah."],
    ["Which word has a light ر?", "مِرْيَةٍ", ["مِرْصَادٌ", "أَرْسَلَ"], "Sakin after a kasrah, followed by ي, which is not a raised letter."]
  ] },

{ n: 9, t: "Merging letters", ar: "ادغام", goal: "Merge one letter into the next, and recognise the three kinds of idgham.",
  blocks: [
    { h: "What idgham is", p: "Idgham means folding one letter into the next. The first is no longer heard, and the second takes a shaddah. It happens when the first letter is **sakin** and the second has a vowel.", pairs: [["قَ[دْ دَ]خَلُوا", "قَ[دَّ]خَلُوا", "written / read"]] },
    { h: "1. Same letter (mutamathilayn)", p: "The two letters are identical.", pairs: [["قُ[لْ لَ]هُمْ", "قُ[لَّ]هُمْ", "ل into ل"], ["رَبِحَ[تْ تِ]جَارَتُهُمْ", "رَبِحَ[تِّ]جَارَتُهُمْ", "ت into ت"], ["يُدْرِ[كْكُ]مْ", "يُدْرِ[كُّ]مْ", "ك into ك"]] },
    { h: "2. Same place (mutajanisayn)", p: "The letters differ but share a makhraj. The book counts seven cases in the Quran:", pairs: [["عَبَ[دْتُ]مْ", "عَبَ[تُّ]مْ", "د into ت"], ["قَالَ[تْ طَ]ائِفَةٌ", "قَالَ[طَّ]ائِفَةٌ", "ت into ط"], ["أُجِيبَ[تْ دَ]عْوَتُكُمَا", "أُجِيبَ[دَّ]عْوَتُكُمَا", "ت into د"], ["بَسَ[طْتَ]", "بَسَ[تَّ]", "ط into ت"], ["إِ[ذْ ظَ]لَمُوا", "إِ[ظَّ]لَمُوا", "ذ into ظ"], ["يَلْهَ[ثْ ذَ]لِكَ", "يَلْهَ[ذَّ]لِكَ", "ث into ذ"], ["ارْكَ[بْ مَ]عَنَا", "ارْكَ[مَّ]عَنَا", "ب into م"]] },
    { extra: "In بَسَطْتَ, teachers keep a trace of the heaviness of ط before the ت. Listen for it with a teacher." },
    { h: "3. Neighbouring places (mutaqaribayn)", p: "The letters are made close together. There are two cases:", pairs: [["قُ[لْ رَ]بِّ", "قُ[رَّ]بِّ", "ل into ر"], ["نَخْلُ[قْكُ]مْ", "نَخْلُ[كُّ]مْ", "ق into ك"]] }
  ],
  read: ["قَدْ دَخَلُوا", "اذْهَبْ بِكِتَابِي", "بَلْ رَبُّكُمْ", "أَلَمْ نَخْلُقْكُمْ", "إِذْ ظَلَمْتُمْ"], listen: [["11:42", "ارْكَبْ مَعَنَا"], ["77:20", "نَخْلُقْكُمْ"], ["23:118", "وَقُلْ رَبِّ"]],
  sort: { ask: "Which kind of idgham is this?", bins: ["Same letter", "Same place", "Neighbouring places"], items: [["قُ[لْ لَ]هُمْ", 0, "ل into ل"], ["عَبَ[دْتُ]مْ", 1, "د and ت share a place."], ["قُ[لْ رَ]بِّ", 2, "ل and ر are neighbours."], ["إِ[ذْ ظَ]لَمُوا", 1, "ذ and ظ share a place."], ["قَ[دْ دَ]خَلُوا", 0, "د into د"], ["نَخْلُ[قْكُ]مْ", 2, "ق and ك are neighbours."], ["ارْكَ[بْ مَ]عَنَا", 1, "ب and م are both made with closed lips."]] },
  quiz: [
    ["In idgham, what happens to the second letter?", "It takes a shaddah", ["It becomes silent", "It becomes sakin"], "The first folds into it, so it doubles."],
    ["For idgham, the first letter must be…", "sakin", ["heavy", "a madd letter"], "The second must have a vowel."],
    ["How is قَالَتْ طَائِفَةٌ read?", "قَالَطَّائِفَةٌ", ["قَالَتَّائِفَةٌ", "قَالَتْ then a pause, then طَائِفَةٌ"], "ت folds into ط."],
    ["Mutajanisayn means the two letters…", "share a makhraj", ["are identical", "are both heavy"], "Identical letters are mutamathilayn."],
    ["How many places does the book count for mutajanisayn?", "Seven", ["Two", "Three"], "Two is the count for mutaqaribayn."]
  ] },

{ n: 10, t: "Rules of meem sakin", ar: "میم ساکن کے احکام", goal: "Look at the letter after مْ and choose merge, hide or say clearly.",
  blocks: [
    { h: "Only the next letter matters", p: "When م is sakin, look at the letter that comes next. There are three outcomes. Tap any letter to see which one applies.", w: "meem" },
    { h: "Merge before م (idgham)", p: "The two meems become one with a shaddah and a ghunnah.", pairs: [["كَ[مْ مِ]نْ", "كَ[مِّ]نْ", "written / read"], ["وَهُ[مْ مُ]هْتَدُونَ", "وَهُ[مُّ]هْتَدُونَ", "written / read"]] },
    { h: "Hide before ب (ikhfa)", p: "Ikhfa sits between merging and saying clearly. Bring the lips close and hum the م through the nose for about two counts, without giving the ب a shaddah.", ex: [["أَنْتُ[مْ بِ]هِ", "hum, then bi"], ["رَبَّهُ[مْ بِ]هِمْ", "hum, then bi"]] },
    { h: "Clear before everything else (izhar)", p: "Say the م plainly, with no extra hum. Take care before ف and و. They are lip letters too, so the م tends to blur into them.", ex: [["هُ[مْ فِ]يهَا", "clear م, then ف"], ["أَنْفُسَهُ[مْ وَ]أَمْوَالَهُمْ", "clear م, then و"]] }
  ],
  read: ["إِلَيْكُمْ مُرْسَلُونَ", "وَأَنْتُمْ مُعْرِضُونَ", "بَيْنَهُمْ بِالْقِسْطِ", "وَمَا هُمْ بِمُؤْمِنِينَ", "هُمْ فِيهَا خَالِدُونَ"], listen: [["2:8", "ends with ikhfa"], ["105:4", "تَرْمِيهِمْ بِحِجَارَةٍ"]],
  sort: { ask: "What happens to the meem?", bins: ["Merge", "Hide", "Clear"], items: [["إِلَيْكُ[مْ مُ]رْسَلُونَ", 0, "م before م"], ["هُ[مْ بِ]مُؤْمِنِينَ", 1, "م before ب"], ["هُ[مْ فِ]يهَا", 2, "م before ف"], ["لَهُ[مْ جَ]نَّاتٌ", 2, "م before ج"], ["بَيْنَهُ[مْ بِ]الْقِسْطِ", 1, "م before ب"], ["أَنْتُ[مْ مُ]عْرِضُونَ", 0, "م before م"], ["أَنْفُسَهُ[مْ وَ]أَمْوَالَهُمْ", 2, "م before و"], ["هُ[مْ بَ]ارِزُونَ", 1, "م before ب"]] },
  quiz: [
    ["Before which letter is م sakin hidden (ikhfa)?", "ب", ["م", "ف"], "Only ب causes ikhfa of meem."],
    ["Before how many letters is م sakin said clearly?", "All except م and ب", ["Only the throat letters", "Only ف and و"], "Izhar is the default for meem."],
    ["كَمْ مِنْ is read with…", "one م with shaddah and ghunnah", ["two separate meems", "no meem at all"], "It is idgham of the same letter."],
    ["Which mistake is common in هُمْ فِيهَا?", "Letting the م blur into the ف", ["Making the ف heavy", "Dropping the ه"], "ف and م are both made with the lips."],
    ["Where are the lips during ikhfa of م?", "Close together, with a hum", ["Wide open", "Rounded, as for و"], "The hum lasts about two counts."]
  ] },

{ n: 11, t: "Noon sakin and tanween, part 1", ar: "نون ساکن اور تنوین (۱)", goal: "Say noon clearly before throat letters and merge it before the letters of يرملون.",
  blocks: [
    { h: "One sound, four rules", p: "Tanween (ـً ـٍ ـٌ) is a noon sound at the end of a word, so it follows the same rules as نْ. The next letter picks one of four: clear, merge, change or hide. Tap a letter to see its rule. Changing and hiding are covered in lesson 12.", w: "noon" },
    { h: "Clear before the throat letters (izhar)", p: "Before ء ه ع ح غ خ, say the noon plainly from its own place. Three things to avoid: adding a small vowel to it, lingering on it, and breaking the sound after it.", ex: [["مَ[نْ آ]مَنَ", "before ء"], ["مِ[نْهُ]مْ", "before ه"], ["أَ[نْعَ]مْتَ", "before ع"], ["عَلِيمً[ا حَ]كِيمًا", "before ح"], ["إِلٰ[هٍ غَ]يْرُهُ", "before غ"], ["مِ[نْ خَ]يْرٍ", "before خ"]] },
    { h: "Merge before يرملون (idgham)", p: "Six letters absorb the noon.", list: ["**Without ghunnah**: ل ر", "**With ghunnah**: ي ن م و (remember them as يَنْمُو)"], pairs: [["مَ[نْ رَ]حِمَ", "مَ[رَّ]حِمَ", "no hum"], ["مِ[نْ لَ]دُنْ", "مِ[لَّ]دُنْ", "no hum"], ["مَ[نْ مَ]عِيَ", "مَ[مَّ]عِيَ", "with a hum"], ["مَ[نْ يَ]قُولُ", "مَ[يَّ]قُولُ", "with a hum"], ["مِ[نْ وَ]لَدٍ", "مِ[وَّ]لَدٍ", "with a hum"]] },
    { h: "Four words that don't merge", p: "When noon meets و or ي inside a single word, there is no idgham, and the noon stays clear. It happens in four words:", ex: [["قِ[نْوَ]انٌ", "qinwān"], ["صِ[نْوَ]انٌ", "sinwān"], ["دُ[نْيَ]ا", "dunyā"], ["بُ[نْيَ]انٌ", "bunyān"]] }
  ],
  read: ["مِنْ عِلْمٍ", "قَوْمٌ خَصِمُونَ", "مِنْ وَلِيٍّ وَلَا نَصِيرٍ", "فَضْلًا مِنْ رَبِّكَ", "لِقَوْمٍ يُوقِنُونَ", "فَمَنْ يَعْمَلْ"], listen: [["99:7", "merging, then clear"], ["106:4", "clear before خ"]],
  sort: { ask: "What happens to the noon sound?", bins: ["Clear", "Merge with hum", "Merge, no hum"], items: [["مِ[نْ عِ]لْمٍ", 0, "ع is a throat letter."], ["مَ[نْ يَ]قُولُ", 1, "ي is in ينمو."], ["مِ[نْ رَ]بِّكَ", 2, "ر takes no hum."], ["قَوْ[مٌ خَ]صِمُونَ", 0, "خ is a throat letter."], ["مِ[نْ وَ]لَدٍ", 1, "و is in ينمو."], ["دُ[نْيَ]ا", 0, "Same word, so no merging."], ["مِ[نْ لَ]دُنْ", 2, "ل takes no hum."], ["إِ[نْ نَ]شَأْ", 1, "ن is in ينمو."], ["مِ[نْهُ]مْ", 0, "ه is a throat letter."]] },
  quiz: [
    ["Why does tanween follow the rules of نْ?", "It ends in a noon sound", ["It is always written with ن", "It is always long"], "ـٌ is heard as 'un'."],
    ["Before which letters is نْ said clearly?", "ء ه ع ح غ خ", ["ي ر م ل و ن", "ق ط ب ج د"], "These are the six throat letters."],
    ["Which two letters absorb noon without a hum?", "ل and ر", ["م and ن", "و and ي"], "The other four, ينمو, take ghunnah."],
    ["Why is there no idgham in دُنْيَا?", "The noon and ya are in one word", ["ي is a throat letter", "The word ends in alif"], "The same goes for قنوان, صنوان and بنيان."],
    ["How is مَنْ رَحِمَ read?", "مَرَّحِمَ", ["مَمَّحِمَ", "مَنَّحِمَ"], "The noon disappears into ر."]
  ] },

{ n: 12, t: "Noon sakin and tanween, part 2", ar: "نون ساکن اور تنوین (۲)", goal: "Change noon to meem before ba, and hide it before the remaining 15 letters.",
  blocks: [
    { h: "Change before ب (iqlab)", p: "Noon turns into م before ب. That م is then hidden with a ghunnah, just as in lesson 10. Many copies of the Quran print a small م above to remind you.", pairs: [["مِ[نْ بَ]عْدِهِمْ", "مِ[مْبَ]عْدِهِمْ", "written / read"], ["سَمِيعً[ا بَ]صِيرًا", "سَمِيعَ[مْبَ]صِيرًا", "written / read"]] },
    { h: "Hide before 15 letters (ikhfa)", p: "Before all the letters that are left, noon is neither clear nor merged. Keep the tongue off its usual spot, let the sound come through the nose, and get the mouth ready for the next letter.", after: "ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك", ex: [["أَ[نْتُ]مْ", "before ت"], ["عِ[نْدَ]هُمْ", "before د"], ["أَ[نْزَ]لَ", "before ز"], ["إِ[نْ شَ]اءَ", "before ش"], ["قِ[نْطَ]ارًا", "before ط"], ["مِ[نْ قَ]بْلِ", "before ق"]] },
    { h: "All four rules together", w: "noon", p: "6 clear, 6 merge, 1 change, 15 hide: that covers all 28 letters." }
  ],
  read: ["مِنْ ثَمَرَةٍ", "فَاحْكُمْ بَيْنَهُمْ", "وَكَأْسًا دِهَاقًا", "مَنْ بَعَثَنَا", "بَصِيرٌ بِالْعِبَادِ", "عَلِيمٌ بِذَاتِ الصُّدُورِ"], listen: [["78:34", "كَأْسًا دِهَاقًا, hide"], ["104:4", "لَيُنْبَذَنَّ, change"]],
  sort: { ask: "Which rule applies to the noon sound?", bins: ["Clear", "Merge", "Change to م", "Hide"], items: [["مِ[نْ بَ]عْدِ", 2, "ب: iqlab."], ["أَ[نْتُ]مْ", 3, "ت: ikhfa."], ["مِ[نْ حَ]كِيمٍ", 0, "ح: izhar."], ["مِ[نْ مَ]حِيصٍ", 1, "م: idgham with a hum."], ["بَصِي[رٌ بِ]الْعِبَادِ", 2, "ب: iqlab."], ["كَأْسً[ا دِ]هَاقًا", 3, "د: ikhfa."], ["يَ[نْظُ]رُ", 3, "ظ: ikhfa."], ["غَفُو[رٌ رَ]حِيمٌ", 1, "ر: idgham, no hum."], ["عَلِ[يٌّ حَ]كِيمٌ", 0, "ح: izhar."], ["مِ[نْ شَ]هِيدٍ", 3, "ش: ikhfa."]] },
  quiz: [
    ["What does iqlab do to noon?", "Turns it into م", ["Deletes it", "Makes it heavy"], "It happens only before ب."],
    ["How many letters cause ikhfa of noon?", "15", ["6", "1"], "28 minus 6 izhar, 6 idgham and 1 iqlab."],
    ["How is مِنْ بَعْدِهِمْ read?", "مِمْبَعْدِهِمْ, with a hum", ["مِبَّعْدِهِمْ, with no hum", "مِنْ بَعْدِهِمْ, with a clear noon"], "Noon becomes a hidden م."],
    ["In ikhfa, the noon is…", "between clear and merged, with a hum", ["completely silent", "said clearly with a bounce"], "The hum passes through the nose."],
    ["Which phrase has ikhfa?", "مِنْ قَبْلِ", ["مِنْ خَيْرٍ", "مِنْ لَدُنْ"], "ق is one of the 15."]
  ] },

{ n: 13, t: "Stretching the sound", ar: "مد", goal: "Tell the kinds of madd apart by what comes after the long vowel, and count them evenly.",
  blocks: [
    { h: "A letter and a reason", p: "**Madd** means stretching a long vowel beyond its normal length. It needs a madd letter (ā, ī or ū) and a cause right after it. The cause is either a **hamzah** or a **sukun**. A shaddah counts as a sukun, because it hides a sakin letter." },
    { h: "Count along", w: "madd", p: "Pick a type and play the count. Keep the beats steady, and match them to the pace of your recitation." },
    { h: "Caused by hamzah", list: ["**Muttasil** (joined): the hamzah is in the same word, as in جَاءَ. It is also called madd wajib.", "**Munfasil** (separated): the long vowel ends one word and the hamzah starts the next, as in رَبَّنَا إِنَّكَ. It is also called madd jaʾiz."] },
    { h: "Caused by sukun", list: ["**Lazim** (necessary): the sukun or shaddah is always part of the word, as in ضَالِّينَ.", "**ʿArid** (temporary): the sukun appears only because you stop, as in نَسْتَعِينْ."] },
    { h: "Leen, the soft stretch", p: "When و or ي is sakin after a **fathah**, it is a leen letter. If a sukun follows it, you can stretch it. In خَوْفْ and خَيْرْ the sukun comes from stopping. In the letter ʿayn of كهيعص it is permanent." }
  ],
  read: ["جَاءَ", "سِيئَتْ", "يَا بَنِي إِسْرَائِيلَ", "دَابَّةٍ", "الصَّاخَّةُ", "تَعْلَمُونْ", "عَالَمِينْ", "خَوْفْ"], listen: [["1:7", "lazim in ضَالِّينَ"], ["110:1", "muttasil in جَاءَ"], ["19:1", "leen in ʿayn"]],
  sort: { ask: "Which madd is highlighted?", bins: ["Natural", "Muttasil", "Munfasil", "Lazim", "ʿArid"], items: [["ق[َا]لَ", 0, "No hamzah or sukun follows."], ["ج[َاءَ]", 1, "Hamzah in the same word."], ["رَبَّن[َا إِ]نَّكَ", 2, "Hamzah in the next word."], ["د[َابَّ]ةٍ", 3, "A shaddah that is always there."], ["نَسْتَع[ِينْ]", 4, "Sukun from stopping."], ["يَق[ُو]لُ", 0, "Nothing causes a stretch."], ["ض[َالِّ]ينَ", 3, "Alif followed by a shaddah."], ["مُسْلِم[ُونْ]", 4, "Sukun from stopping."], ["تُوب[ُوا إِ]لَى", 2, "Hamzah in the next word."]] },
  quiz: [
    ["What two things can cause a madd?", "Hamzah and sukun", ["Fathah and kasrah", "Noon and meem"], "Shaddah counts as sukun."],
    ["How long is a natural madd?", "Two counts", ["Four counts", "Six counts"], "Without a cause, a long vowel stays at two."],
    ["جَاءَ is which kind?", "Muttasil", ["Munfasil", "Lazim"], "The hamzah is inside the same word."],
    ["Why is the madd in نَسْتَعِينْ called ʿarid?", "The sukun is there only because you stop", ["The word contains ع", "The hamzah is in the next word"], "If you join, it is نَسْتَعِينُ and stays at two counts."],
    ["What makes و a leen letter?", "It is sakin after a fathah", ["It is sakin after a dammah", "It carries a shaddah"], "After a dammah it is a madd letter."]
  ] },

{ n: 14, t: "How to stop", ar: "وقف", goal: "Change the end of a word correctly when you stop on it.",
  blocks: [
    { h: "Three ways to stop", list: ["**No change**: the word already ends in a sakin letter or a long vowel.", "**Make it sakin** (iskan): drop the final short vowel, or the tanween ـٍ ـٌ.", "**Swap** (ibdal): round ة becomes ه, and tanween ـً becomes a long ā."] },
    { h: "Tap a word to stop on it", w: "waqf" },
    { h: "Special cases", list: ["If the last letter has a **shaddah**, drop the vowel but keep the shaddah's weight: مُسْتَقَرّْ ، عَدُوّْ ، نَبِيّْ. Don't turn it into a plain long vowel.", "A final وَ after a dammah becomes a long ū: هُوَ is read هُو.", "A final يَ after a kasrah becomes a long ī: هِيَ is read هِي."] },
    { h: "Two habits to avoid", list: ["**Stopping on a vowel**: pausing after مَالِكِ يَوْمِ الدِّينِ but still saying the final i.", "**Joining on a sukun**: saying الرَّحِيمْ with a sukun, then going straight on without a new breath."], p: "If you stop, drop the vowel and breathe. If you continue, say the vowel." }
  ],
  read: ["إِيَّاكَ نَسْتَعِينْ", "حَظٍّ عَظِيمْ", "أَقِيمُوا الصَّلَاهْ", "دَكَّةً وَاحِدَهْ", "أَعْنَابَا", "الْمُسْتَقَرّْ"], listen: [["1:5", "iskan at the end"], ["101:1", "ة becomes ه"], ["78:32", "ـً becomes ā"]],
  sort: { ask: "What happens when you stop here?", bins: ["No change", "Becomes sakin", "Swapped"], items: [["قُمْ فَأَنْذِرْ", 0, "Already sakin."], ["عَظِيمٍ", 1, "عَظِيمْ"], ["وَاحِدَةً", 2, "وَاحِدَهْ"], ["جَنَّتِي", 0, "Ends in a long ī."], ["أَعْنَابًا", 2, "أَعْنَابَا"], ["الْأُمُورِ", 1, "الْأُمُورْ"], ["الْحَافِرَةِ", 2, "الْحَافِرَهْ"], ["نَسْتَعِينُ", 1, "نَسْتَعِينْ"]] },
  quiz: [
    ["Stopping on الْوَاقِعَةُ gives…", "الْوَاقِعَهْ", ["الْوَاقِعَتْ", "الْوَاقِعَا"], "Round ة becomes ه whatever its vowel."],
    ["Stopping on أَعْنَابًا gives…", "أَعْنَابَا", ["أَعْنَابْ", "أَعْنَابَنْ"], "Tanween with fathah turns into a long ā."],
    ["Stopping on عَدُوٌّ, you…", "drop the vowel and keep the shaddah's weight", ["read a plain long ū", "drop the و"], "عَدُوّْ is not the same as عَدُو."],
    ["You pause after الدِّينِ and still say the i. This is…", "stopping on a vowel, which is incorrect", ["iskan, which is correct", "ibdal, which is correct"], "Drop the vowel when you stop."],
    ["Which word needs no change when you stop?", "وَلَا تُسْرِفُوا", ["عَاقِبَةُ الْأُمُورِ", "نَخْلٍ خَاوِيَةٍ"], "It already ends in a long vowel."]
  ] },

{ n: 15, t: "Where to stop", ar: "وقف کی صورتیں", goal: "Judge whether a stopping place keeps the meaning whole.",
  blocks: [
    { h: "Five situations", p: "Ask two questions: is the sentence complete, and does what follows depend on it?" },
    { h: "1. Complete in wording and meaning", p: "The best place to stop. مَالِكِ يَوْمِ الدِّينِ is finished, and إِيَّاكَ نَعْبُدُ starts a new thought." },
    { h: "2. Complete, but the subject continues", p: "After وَمِمَّا رَزَقْنَاهُمْ يُنْفِقُونَ the sentence is done, yet the next verse, وَالَّذِينَ يُؤْمِنُونَ, goes on describing the same people. Stopping is fine." },
    { h: "3. Meaning is clear, wording still attached", p: "You may stop at الْحَمْدُ لِلّٰهِ, because it makes sense. But رَبِّ الْعَالَمِينَ only describes Allah and is not a sentence by itself." },
    { h: "4. Incomplete in both", p: "Stopping at مَالِكِ leaves 'Master of…' hanging. Don't stop in places like this." },
    { h: "5. A necessary stop", p: "In a few places, joining would change the meaning. In Surah al-Kahf, stop between عِوَجًا and قَيِّمًا. Stopping says the Book has no crookedness, and is upright. Joined, it could sound as if the Book had neither crookedness nor uprightness. This is **waqf lazim**. The other proper stops are allowed, not required." },
    { extra: "Many reciters treat the pause at 18:1 as a saktah, a short silence without taking a breath. Lesson 16 covers that sign." }
  ],
  read: ["مَالِكِ يَوْمِ الدِّينْ", "الْحَمْدُ لِلّٰهْ", "وَلَمْ يَجْعَلْ لَهُ عِوَجَا"], listen: [["18:1", "عِوَجًا, and 18:2 begins قَيِّمًا"]],
  sort: { ask: "Would you stop here?", bins: ["Good place to stop", "Must stop", "Don't stop"], items: [["مَالِكِ يَوْمِ الدِّينِ", 0, "Complete in wording and meaning."], ["مَالِكِ", 2, "'Master of…' what? Incomplete."], ["عِوَجًا ← قَيِّمًا", 1, "Joining would change the meaning."], ["الْحَمْدُ لِلّٰهِ", 0, "The meaning is clear, so stopping is allowed."], ["مَالِكِ يَوْمِ", 2, "'Master of the day of…' is incomplete."], ["وَمِمَّا رَزَقْنَاهُمْ يُنْفِقُونَ", 0, "Complete, though the subject continues."]] },
  quiz: [
    ["Why is مَالِكِ يَوْمِ الدِّينِ an ideal place to stop?", "The wording and meaning are both complete", ["It ends in ن", "It is a long verse"], "The next verse starts a new thought."],
    ["What is waqf lazim?", "A stop that protects the meaning", ["Any stop at the end of a verse", "A stop to take a breath"], "Joining there would change the sense."],
    ["Which stop leaves the meaning unfinished?", "مَالِكِ", ["الْحَمْدُ لِلّٰهِ", "يُنْفِقُونَ"], "It needs the words after it."],
    ["At الْحَمْدُ لِلّٰهِ you may stop because…", "the meaning is already clear", ["the next word starts a new sentence", "it is always a verse ending"], "رَبِّ الْعَالَمِينَ still describes Allah."],
    ["What goes wrong if عِوَجًا and قَيِّمًا are run together?", "It can sound as if the Book is denied uprightness", ["The verse becomes a question", "The ق turns light"], "The meaning is the opposite: it is upright."]
  ] },

{ n: 16, t: "Stop signs in the Quran", ar: "رموزِ اوقاف", goal: "Read the small signs above the line and act on each one.",
  blocks: [
    { h: "Why the signs exist", p: "Not everyone can judge where a sentence ends, so scholars marked the places. If you run out of breath somewhere without a sign, stop using the rules of lesson 14. Then go back a word and start again, so that the meaning flows." },
    { h: "Tap a sign to turn it over", w: "signs" },
    { note: "These are the signs used in South Asian copies. Copies printed in the Arab world use fewer of them, so check the key at the back of yours." },
    { h: "Pairs that get mixed up", list: ["**صل and صلى**: at صل stopping is better, and at صلى joining is better.", "**ق and قف**: at ق don't stop, and at قف do.", "**Saktah and waqf**: a saktah is a short silence on the same breath. A waqf is a stop with a new breath."] }
  ],
  read: ["ذٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِلْمُتَّقِينَ"], listen: [["2:2", "three dots: stop at one place only"], ["36:52", "a saktah after مَرْقَدِنَا"]],
  sort: { ask: "What does this sign tell you?", bins: ["Stop", "Better to carry on", "Pause, same breath"], items: [["م", 0, "A necessary stop."], ["ط", 0, "Stopping is better."], ["ز", 1, "Stopping is allowed, but joining is better."], ["صلى", 1, "Short for الوصل أولى: joining is better."], ["س", 2, "Saktah."], ["قف", 0, "It literally says 'stop'."], ["ق", 1, "Don't stop here."], ["وقفہ", 2, "A longer saktah."]] },
  quiz: [
    ["What does م mean?", "You must stop", ["You must not stop", "Pause without breathing"], "Joining would change the meaning."],
    ["You see لا in the middle of a verse. You…", "don't stop", ["must stop", "take a saktah"], "At the end of a verse you may do either."],
    ["What do two sets of three dots mean?", "Stop at one of them, not both", ["Stop at both", "Stop at neither"], "This is muʿanaqah, as in 2:2."],
    ["How does a saktah differ from a waqf?", "You don't take a breath", ["You repeat the last word", "It is longer than a waqf"], "It is a brief silence on one breath."],
    ["What does ك tell you?", "Follow the same rule as the sign before it", ["Stop completely", "Start the verse again"], "It stands for كذلك, 'likewise'."]
  ] },

{ n: 17, t: "Stretching the pronoun ha", ar: "اشباع", goal: "Know when the ending ه ('his', 'him') becomes long and when it stays short.",
  blocks: [
    { h: "What ishbaʿ is", p: "Ishbaʿ means filling out a short vowel until it sounds long: fathah like ā, kasrah like ī, dammah like ū. It matters most for the pronoun ه at the end of words." },
    { h: "When to lengthen it", p: "Lengthen it when the letters on **both sides** have vowels.", pairs: [["بِهِ", "بِهِي", "written / read"], ["لَهُ", "لَهُو", "written / read"], ["مَالُهُ", "مَالُهُو", "written / read"]], ex: [["إِنَّهُ", ""], ["عِبَادُهُ", ""], ["قَوْمِهِ", ""], ["مِنْ دُونِهِ", ""]] },
    { h: "When to keep it short", list: ["The letter **before** it is sakin: مِنْهُ ، لَدُنْهُ ، فَاعْبُدْهُ", "A **long vowel** comes before it: فِيهِ ، أَنْزَلْنَاهُ ، خُذُوهُ", "The letter **after** it is sakin or has a shaddah: لَهُ الْحَمْدُ ، نَصَرَهُ اللّٰهُ ، بِهِ الَّذِينَ"] },
    { extra: "In the widely used reading of Hafs there is one well-known exception: فِيهِ مُهَانًا in 25:69 is lengthened, although a long vowel comes before it." }
  ],
  read: ["إِنَّهُ", "يَرَهُ", "فِي بَطْنِهِ", "مِنْهُ", "فِيهِ", "جَاءَهُ الْأَعْمَى", "لَهُ الْحَمْدُ"], listen: [["104:3", "مَالَهُ, long"], ["80:2", "جَاءَهُ الْأَعْمَى, short"]],
  sort: { ask: "Long or short ha?", bins: ["Long", "Short"], items: [["إِنَّ[هُ] كَانَ", 0, "Vowels on both sides."], ["مِنْ[هُ]", 1, "Sakin ن before it."], ["فِي[هِ]", 1, "Long ī before it."], ["لَ[هُ] الْحَمْدُ", 1, "The next sound is a sakin ل."], ["قَوْمِ[هِ] فَقَالَ", 0, "Vowels on both sides."], ["خُذُو[هُ]", 1, "Long ū before it."], ["لَ[هُ] مَا", 0, "Vowels on both sides."], ["نَصَرَ[هُ] اللّٰهُ", 1, "A shaddah follows."]] },
  quiz: [
    ["When is the pronoun ه lengthened?", "When the letters on both sides have vowels", ["Whenever it has a dammah", "Whenever it ends a word"], "If either neighbour is sakin, it stays short."],
    ["How is بِهِ read when lengthened?", "bihī", ["bihū", "bih"], "Kasrah fills out into ī."],
    ["Why is فِيهِ short?", "A long vowel comes before the ه", ["It has a kasrah", "It is only two letters"], "The long ī ends in a sakin ي."],
    ["In لَهُ الْحَمْدُ, the ه is…", "short, because a sakin letter follows", ["long, because ل has a vowel", "silent"], "The alif drops, so ه meets a sakin ل."],
    ["Which one is lengthened?", "لَهُ مَا", ["عَنْهُ", "أَنْزَلْنَاهُ"], "ل and م both have vowels."]
  ] },

{ n: 18, t: "Bringing it into prayer", ar: "چند ضروری ہدایات", goal: "Correct the slips people make in prayer, and know the book's guidance on choosing surahs.",
  blocks: [
    { h: "Small slips that change the meaning", pairs: [["قُرْبَةً [إِلَى] اللّٰهِ", "قُرْبَةً [إِلَّا] اللّٰهِ", "right: 'towards Allah' / wrong: 'except'"], ["[صَ]لِّ", "[سَ]لِّ", "right: 'send blessings' / wrong: a different word with a harmful meaning"], ["عَبْ[دُ]هُ", "عَبْ[دَ]هُ", "right: dammah in tashahhud / wrong: fathah"], ["خَلِيفَ[تُ]هُ", "خَلِيفَ[تَ]هُ", "right: dammah in adhan and iqamah / wrong: fathah"]] },
    { h: "Choices the book allows", list: ["كفوا in Surah al-Ikhlas may be read four ways: كُفُوًا ، كُفْوًا ، كُفُؤًا ، كُفْؤًا.", "At الْمُسْتَقِيم in al-Hamd, either stop with a sukun and breathe, or say الْمُسْتَقِيمَ and continue on the same breath.", "In Surah al-Qadr, read either مِنْ كُلِّ أَمْرٍ سَلَامْ, sounding the tanween and stopping at the end, or stop at أَمْرْ first.", "At حَيَّ عَلَى الصَّلَاةِ, stopping turns ة into ه. A long ت, as in صَلَوَات, stays a ت."] },
    { h: "Surahs in prayer", list: [
      "The intention lives in the heart. Saying it aloud is not required, but if you do, say it correctly.",
      "Four surahs contain a verse of obligatory prostration, and as a precaution should not be recited in obligatory prayer: as-Sajdah (32:15), Fussilat (41:38 in the book), an-Najm (53:62) and al-ʿAlaq (96:19).",
      "Ad-Duha and ash-Sharh count as one surah in prayer. So do al-Fil and Quraysh. If you recite one, recite its partner too.",
      "Once you begin al-Ikhlas or al-Kafirun after al-Hamd, don't switch to another surah. With others, you may switch before the halfway point.",
      "It is recommended to recite al-Qadr in the first rakʿah and al-Ikhlas in the second. Going through all five daily prayers without al-Ikhlas is disliked.",
      "Repeating the first rakʿah's surah in the second is disliked, except for al-Ikhlas. So is reciting al-Ikhlas in a single breath."] },
    { extra: "Sources number the prostration verse of Fussilat as 37 or 38. Rulings on prayer differ between scholars, so confirm these with your marja." },
    { h: "Recommended touches", list: ["Say أَعُوذُ بِاللّٰهِ مِنَ الشَّيْطَانِ الرَّجِيمِ before al-Hamd in the first rakʿah.", "Say Bismillah aloud in Zuhr and ʿAsr.", "Stop at the end of each verse.", "Say الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ when al-Hamd ends.", "Say كَذٰلِكَ اللّٰهُ رَبِّي after al-Ikhlas."] }
  ],
  read: ["قُرْبَةً إِلَى اللّٰهِ", "اللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَآلِ مُحَمَّدٍ", "وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ", "مِنْ كُلِّ أَمْرٍ سَلَامْ"], listen: [["97:4", "and 97:5, for the two ways to stop"], ["112:4", "كُفُوًا"]],
  sort: { ask: "Correct or a slip?", bins: ["Correct", "Slip"], items: [["قُرْبَةً [إِلَى] اللّٰهِ", 0, "'Towards Allah'."], ["قُرْبَةً [إِلَّا] اللّٰهِ", 1, "A shaddah here changes it to 'except'."], ["اللّٰهُمَّ [صَ]لِّ", 0, "ص: send blessings."], ["اللّٰهُمَّ [سَ]لِّ", 1, "س changes the word."], ["عَبْ[دُ]هُ وَرَسُولُهُ", 0, "Dammah is right."], ["عَبْ[دَ]هُ وَرَسُولُهُ", 1, "The د takes a dammah."], ["خَلِيفَ[تُ]هُ", 0, "Dammah is right."]] },
  quiz: [
    ["What is wrong with قُرْبَةً إِلَّا اللّٰهِ?", "The added shaddah changes 'to' into 'except'", ["The ق should be light", "The ه should be lengthened"], "The correct phrase is إِلَى."],
    ["Which surahs count as one in prayer, according to the book?", "Ad-Duha and ash-Sharh", ["Al-Falaq and an-Nas", "Al-Qadr and al-Ikhlas"], "Al-Fil and Quraysh are the other pair."],
    ["Which surah contains a verse of obligatory prostration?", "Al-ʿAlaq", ["Al-Qadr", "Al-Kawthar"], "The other three are as-Sajdah, Fussilat and an-Najm."],
    ["Which vowel is on the د in عبده in tashahhud?", "Dammah", ["Fathah", "Kasrah"], "عَبْدُهُ وَرَسُولُهُ"],
    ["Which surah does the book recommend for the second rakʿah?", "Al-Ikhlas", ["Al-Qadr", "Al-Fil"], "Al-Qadr is recommended for the first."]
  ] }
];

const FACTS = [
  ["Which is the longest surah?", "Al-Baqarah"], ["Which is the longest verse?", "Al-Baqarah, 2:282"], ["Which verse is called the most hopeful?", "Az-Zumar, 39:53"], ["Which letter appears most often?", "Alif (ا)"], ["Which letter appears least often?", "Ẓa (ظ)"], ["Which night does the Quran call the best?", "Laylat al-Qadr"], ["Which five surahs begin with al-hamdu lillah?", "Al-Fatihah, al-Anʿam, al-Kahf, Saba and Fatir"], ["Which surah is named after one of the furuʿ al-din?", "Al-Hajj"],
  ["Which surah is known as the surah of Imam Husayn (a.s.)?", "Al-Fajr"], ["Which surah has 14 verses, the number of the Fourteen Infallibles?", "As-Saff"], ["Which surah is called the heart of the Quran?", "Ya-Sin"], ["Which surah sums up the whole Quran?", "Al-Hamd (al-Fatihah)"], ["Which surahs are named after the usul al-din?", "At-Tawhid (al-Ikhlas) and al-Qiyamah"], ["Which surah is called the bride of the Quran?", "Ar-Rahman"], ["Which surah contains Bismillah twice?", "An-Naml"], ["Which surah mentions Allah in every verse?", "Al-Mujadilah"], ["Which surah describes the stages of human creation?", "Al-Muʾminun"]
];

const GLOSS = [
  ["Makhraj", "The exact place where a letter's sound is made", 2], ["Sakin", "A letter with no vowel, marked with a sukun ( ـْ )", 2], ["Shaddah", "The mark ـّ for a doubled letter: one sakin, one with a vowel", 9], ["Tanween", "The endings ـً ـٍ ـٌ, heard as an, in, un", 11], ["Fathah, kasrah, dammah", "The short vowels a, i, u (zabar, zer, pesh in Urdu)", 2], ["Huruf al-halq", "The six throat letters", 2], ["Ghunnah", "A hum through the nose, on ن and م", 3], ["Qalqalah", "The bounce on ق ط ب ج د when sakin", 4], ["Istiʿla", "Raising the tongue, for seven heavy letters", 4], ["Tafkhim", "Heavy pronunciation", 7], ["Tarqiq", "Light pronunciation", 7], ["Taghliz", "The heavy lam in Allah's name", 7], ["Idgham", "Merging one letter into the next", 9], ["Izhar", "Saying a letter clearly", 10], ["Ikhfa", "Hiding a letter: between clear and merged, with a hum", 10], ["Iqlab", "Changing noon into meem before ب", 12], ["Madd", "Stretching a long vowel", 13], ["Leen", "و or ي sakin after a fathah", 13], ["Waqf", "Stopping, with a new breath", 14], ["Iskan", "Stopping by making the last letter sakin", 14], ["Ibdal", "Stopping by swapping the last letter", 14], ["Saktah", "A brief silence without breathing", 16], ["Muʿanaqah", "Two linked stops: use only one", 16], ["Ishbaʿ", "Filling a short vowel until it is long", 17]
];
