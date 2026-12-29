// All words shown and spoken. hi = the Urdu again in Devanagari, used only to drive the Urdu voice.
// say = pausal form for the Arabic voice. q = surah+ayah: played from a human qari, never from an AI voice.
export const LINES = {
 // the iqamah
 iqTawhid:{ar:'أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللهُ',say:'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهْ',tr:'Ashhadu an la ilaha illallah',en:'I bear witness that there is no god but Allah.',ur:'میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی معبود نہیں۔',urf:'میں گواہی دیتی ہوں کہ اللہ کے سوا کوئی معبود نہیں۔',hi:'मैं गवाही देता हूँ कि अल्लाह के सिवा कोई माबूद नहीं।',hif:'मैं गवाही देती हूँ कि अल्लाह के सिवा कोई माबूद नहीं।'},
 iqRasul:{ar:'أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللهِ',say:'أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهْ',tr:'Ashhadu anna Muhammadan rasulullah',en:'I bear witness that Muhammad is the Messenger of Allah.',ur:'میں گواہی دیتا ہوں کہ محمد اللہ کے رسول ہیں۔',urf:'میں گواہی دیتی ہوں کہ محمد اللہ کے رسول ہیں۔',hi:'मैं गवाही देता हूँ कि मुहम्मद अल्लाह के रसूल हैं।',hif:'मैं गवाही देती हूँ कि मुहम्मद अल्लाह के रसूल हैं।'},
 iqAli:{ar:'أَشْهَدُ أَنَّ عَلِيًّا وَلِيُّ اللهِ',say:'أَشْهَدُ أَنَّ عَلِيًّا وَلِيُّ اللَّهْ',tr:'Ashhadu anna ‘Aliyyan waliyyullah',en:'I bear witness that Ali is the wali of Allah.',ur:'میں گواہی دیتا ہوں کہ علی اللہ کے ولی ہیں۔',urf:'میں گواہی دیتی ہوں کہ علی اللہ کے ولی ہیں۔',hi:'मैं गवाही देता हूँ कि अली अल्लाह के वली हैं।',hif:'मैं गवाही देती हूँ कि अली अल्लाह के वली हैं।'},
 iqSalah:{ar:'حَيَّ عَلَى الصَّلَاةِ',say:'حَيَّ عَلَى الصَّلَاهْ',tr:'Hayya ‘alas-salah',en:'Hasten to the prayer.',ur:'نماز کی طرف جلدی آؤ۔',hi:'नमाज़ की तरफ़ जल्दी आओ।'},
 iqFalah:{ar:'حَيَّ عَلَى الْفَلَاحِ',say:'حَيَّ عَلَى الْفَلَاحْ',tr:'Hayya ‘alal-falah',en:'Hasten to success.',ur:'کامیابی کی طرف جلدی آؤ۔',hi:'कामयाबी की तरफ़ जल्दी आओ।'},
 iqAmal:{ar:'حَيَّ عَلَىٰ خَيْرِ الْعَمَلِ',say:'حَيَّ عَلَى خَيْرِ الْعَمَلْ',tr:'Hayya ‘ala khayril-‘amal',en:'Hasten to the best of deeds.',ur:'بہترین عمل کی طرف جلدی آؤ۔',hi:'बेहतरीन अमल की तरफ़ जल्दी आओ।'},
 iqQad:{ar:'قَدْ قَامَتِ الصَّلَاةُ',say:'قَدْ قَامَتِ الصَّلَاهْ',tr:'Qad qamatis-salah',en:'The prayer has been established.',ur:'نماز قائم ہو گئی۔',hi:'नमाज़ क़ायम हो गई।'},
 iqTahlil:{ar:'لَا إِلٰهَ إِلَّا اللهُ',say:'لَا إِلَهَ إِلَّا اللَّهْ',tr:'La ilaha illallah',en:'There is no god but Allah.',ur:'اللہ کے سوا کوئی معبود نہیں۔',hi:'अल्लाह के सिवा कोई माबूद नहीं।'},
 takbir:{ar:'اللهُ أَكْبَر',say:'اَللَّهُ أَكْبَرْ',tr:'Allahu Akbar',en:'Allah is greater than any description.',ur:'اللہ اس سے بڑا ہے کہ اس کی تعریف کی جا سکے۔',hi:'अल्लाह इस से बड़ा है कि उसकी तारीफ़ की जा सके।'},
 h1:{q:'001001',ar:'بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيمِ',tr:'Bismillahir Rahmanir Rahim',en:'In the name of Allah, the All-Merciful, the Ever-Merciful.',ur:'اللہ کے نام سے جو بڑا مہربان، نہایت رحم والا ہے۔',hi:'अल्लाह के नाम से, जो बड़ा मेहरबान, निहायत रहम वाला है।'},
 h2:{q:'001002',ar:'الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ',tr:'Alhamdu lillahi Rabbil alamin',en:'All praise belongs to Allah, Lord of all the worlds.',ur:'ساری تعریف اللہ کے لیے ہے جو تمام جہانوں کا پالنے والا ہے۔',hi:'सारी तारीफ़ अल्लाह के लिए है, जो तमाम जहानों का पालने वाला है।'},
 h3:{q:'001003',ar:'الرَّحْمٰنِ الرَّحِيمِ',tr:'Ar-Rahmanir Rahim',en:'The All-Merciful, the Ever-Merciful.',ur:'بڑا مہربان، نہایت رحم والا۔',hi:'बड़ा मेहरबान, निहायत रहम वाला।'},
 h4:{q:'001004',ar:'مَالِكِ يَوْمِ الدِّينِ',tr:'Maliki yawmid din',en:'Master of the Day of Judgement.',ur:'روزِ جزا کا مالک۔',hi:'रोज़े जज़ा का मालिक।'},
 h5:{q:'001005',ar:'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',tr:'Iyyaka na‘budu wa iyyaka nasta‘in',en:'You alone we worship, and from You alone we seek help.',ur:'ہم تیری ہی عبادت کرتے ہیں اور تجھی سے مدد چاہتے ہیں۔',hi:'हम तेरी ही इबादत करते हैं, और तुझी से मदद चाहते हैं।'},
 h6:{q:'001006',ar:'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',tr:'Ihdinas siratal mustaqim',en:'Guide us along the straight path.',ur:'ہمیں سیدھے راستے کی ہدایت فرما۔',hi:'हमें सीधे रास्ते की हिदायत फ़रमा।'},
 h7:{q:'001007',ar:'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',tr:'Siratal ladhina an‘amta alayhim, ghayril maghdubi alayhim wa lad-dallin',en:'The path of those You have blessed, not of those who earned anger, nor of those who went astray.',ur:'ان لوگوں کا راستہ جن پر تو نے نعمت نازل کی، نہ ان کا جن پر غضب ہوا اور نہ گمراہوں کا۔',hi:'उन लोगों का रास्ता जिन पर तूने नेमत नाज़िल की। न उनका जिन पर ग़ज़ब हुआ, और न गुमराहों का।'},
 q1:{q:'097001',ar:'إِنَّا أَنْزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ',tr:'Inna anzalnahu fi laylatil qadr',en:'We sent it down on the Night of Decree.',ur:'بے شک ہم نے اسے شبِ قدر میں نازل کیا۔',hi:'बेशक हमने इसे शबे क़द्र में नाज़िल किया।'},
 q2:{q:'097002',ar:'وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ',tr:'Wa ma adraka ma laylatul qadr',en:'What will show you what the Night of Decree is?',ur:'اور تمہیں کیا معلوم کہ شبِ قدر کیا ہے۔',hi:'और तुम्हें क्या मालूम कि शबे क़द्र क्या है।'},
 q3:{q:'097003',ar:'لَيْلَةُ الْقَدْرِ خَيْرٌ مِنْ أَلْفِ شَهْرٍ',tr:'Laylatul qadri khayrun min alfi shahr',en:'The Night of Decree is better than a thousand months.',ur:'شبِ قدر ہزار مہینوں سے بہتر ہے۔',hi:'शबे क़द्र हज़ार महीनों से बेहतर है।'},
 q4:{q:'097004',ar:'تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا بِإِذْنِ رَبِّهِمْ مِنْ كُلِّ أَمْرٍ',tr:'Tanazzalul mala’ikatu war-ruhu fiha bi idhni Rabbihim min kulli amr',en:'In it the angels and the Spirit descend, by their Lord’s leave, with every command.',ur:'اس میں فرشتے اور روح اپنے رب کے حکم سے ہر امر لے کر اترتے ہیں۔',hi:'इसमें फ़रिश्ते और रूह, अपने रब के हुक्म से, हर अम्र लेकर उतरते हैं।'},
 q5:{q:'097005',ar:'سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ',tr:'Salamun hiya hatta matla‘il fajr',en:'It is peace, until the break of dawn.',ur:'یہ رات طلوعِ فجر تک سلامتی ہی سلامتی ہے۔',hi:'ये रात तुलू ए फ़ज्र तक सलामती ही सलामती है।'},
 i1:{q:'112001',sayEn:'Say. He, is Allah. The One.',ar:'قُلْ هُوَ اللهُ أَحَدٌ',tr:'Qul huwallahu ahad',en:'Say: He is Allah, the One.',ur:'کہہ دو کہ وہ اللہ ایک ہے۔',hi:'कह दो कि वो अल्लाह एक है।'},
 i2:{q:'112002',ar:'اللهُ الصَّمَدُ',tr:'Allahus samad',en:'Allah, on whom all depend.',ur:'اللہ بے نیاز ہے، سب اس کے محتاج ہیں۔',hi:'अल्लाह बेनियाज़ है, सब उसके मोहताज हैं।'},
 i3:{q:'112003',ar:'لَمْ يَلِدْ وَلَمْ يُولَدْ',tr:'Lam yalid wa lam yulad',en:'He has no child, and He was not born.',ur:'نہ اس کی کوئی اولاد ہے اور نہ وہ کسی کی اولاد ہے۔',hi:'न उसकी कोई औलाद है, और न वो किसी की औलाद है।'},
 i4:{q:'112004',ar:'وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ',tr:'Wa lam yakun lahu kufuwan ahad',en:'And there is none equal to Him.',ur:'اور کوئی اس کا ہمسر نہیں۔',hi:'और कोई उसका हमसर नहीं।'},
 k1:{q:'108001',ar:'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ',tr:'Inna a‘taynakal kawthar',en:'We have given you abundance.',ur:'بے شک ہم نے آپ کو کوثر عطا کیا۔',hi:'बेशक हमने आपको कौसर अता किया।'},
 k2:{q:'108002',ar:'فَصَلِّ لِرَبِّكَ وَانْحَرْ',tr:'Fasalli li Rabbika wanhar',en:'So pray to your Lord, and sacrifice.',ur:'پس اپنے رب کے لیے نماز پڑھیے اور قربانی کیجیے۔',hi:'पस अपने रब के लिए नमाज़ पढ़िए, और क़ुर्बानी कीजिए।'},
 k3:{q:'108003',ar:'إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ',tr:'Inna shani’aka huwal abtar',en:'It is the one who hates you who is cut off.',ur:'بے شک آپ کا دشمن ہی بے نام و نشان رہے گا۔',hi:'बेशक आपका दुश्मन ही बेनाम ओ निशान रहेगा।'},
 a1:{q:'103001',ar:'وَالْعَصْرِ',tr:'Wal ‘asr',en:'By time.',ur:'زمانے کی قسم۔',hi:'ज़माने की क़सम।'},
 a2:{q:'103002',ar:'إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ',tr:'Innal insana lafi khusr',en:'Surely the human being is in loss.',ur:'بے شک انسان خسارے میں ہے۔',hi:'बेशक इंसान ख़सारे में है।'},
 a3:{q:'103003',ar:'إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ',tr:'Illal ladhina amanu wa ‘amilus salihati wa tawasaw bil haqqi wa tawasaw bis sabr',en:'Except those who believe and do good, and urge one another to truth, and urge one another to patience.',ur:'سوائے ان کے جو ایمان لائے، نیک عمل کیے، اور ایک دوسرے کو حق کی اور صبر کی تاکید کی۔',hi:'सिवाए उनके जो ईमान लाए, नेक अमल किए, और एक दूसरे को हक़ की और सब्र की ताकीद की।'},
 n1:{q:'110001',ar:'إِذَا جَاءَ نَصْرُ اللهِ وَالْفَتْحُ',tr:'Idha ja’a nasrullahi wal fath',en:'When the help of Allah comes, and the victory,',ur:'جب اللہ کی مدد اور فتح آ جائے،',hi:'जब अल्लाह की मदद और फ़तह आ जाए,'},
 n2:{q:'110002',ar:'وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللهِ أَفْوَاجًا',tr:'Wa ra’aytan nasa yadkhuluna fi dinillahi afwaja',en:'and you see people entering the religion of Allah in crowds,',ur:'اور آپ لوگوں کو اللہ کے دین میں گروہ در گروہ داخل ہوتے دیکھیں،',hi:'और आप लोगों को अल्लाह के दीन में गिरोह दर गिरोह दाख़िल होते देखें,'},
 n3:{q:'110003',ar:'فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ إِنَّهُ كَانَ تَوَّابًا',tr:'Fasabbih bihamdi Rabbika wastaghfirh, innahu kana tawwaba',en:'then glorify your Lord with praise, and ask His forgiveness. He always accepts repentance.',ur:'تو اپنے رب کی حمد کے ساتھ تسبیح کیجیے اور اس سے مغفرت مانگیے۔ بے شک وہ بڑا توبہ قبول کرنے والا ہے۔',hi:'तो अपने रब की हम्द के साथ तस्बीह कीजिए, और उससे मग़फ़िरत माँगिए। बेशक वो बड़ा तौबा क़ुबूल करने वाला है।'},
 f1:{q:'113001',ar:'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ',tr:'Qul a‘udhu bi Rabbil falaq',en:'Say: I seek refuge with the Lord of the daybreak,',ur:'کہہ دیجیے کہ میں صبح کے رب کی پناہ مانگتا ہوں،',hi:'कह दीजिए कि मैं सुबह के रब की पनाह माँगता हूँ,'},
 f2:{q:'113002',ar:'مِنْ شَرِّ مَا خَلَقَ',tr:'Min sharri ma khalaq',en:'from the evil of what He created,',ur:'اس کی مخلوق کے شر سے،',hi:'उसकी मख़लूक़ के शर से,'},
 f3:{q:'113003',ar:'وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ',tr:'Wa min sharri ghasiqin idha waqab',en:'and from the evil of darkness when it settles,',ur:'اور اندھیری رات کے شر سے جب وہ چھا جائے،',hi:'और अंधेरी रात के शर से, जब वो छा जाए,'},
 f4:{q:'113004',ar:'وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ',tr:'Wa min sharrin naffathati fil ‘uqad',en:'and from the evil of those who blow on knots,',ur:'اور گرہوں میں پھونکنے والیوں کے شر سے،',hi:'और गिरहों में फूँकने वालियों के शर से,'},
 f5:{q:'113005',ar:'وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ',tr:'Wa min sharri hasidin idha hasad',en:'and from the evil of the envious one when he envies.',ur:'اور حسد کرنے والے کے شر سے جب وہ حسد کرے۔',hi:'और हसद करने वाले के शर से, जब वो हसद करे।'},
 u1:{q:'114001',ar:'قُلْ أَعُوذُ بِرَبِّ النَّاسِ',tr:'Qul a‘udhu bi Rabbin nas',en:'Say: I seek refuge with the Lord of mankind,',ur:'کہہ دیجیے کہ میں انسانوں کے رب کی پناہ مانگتا ہوں،',hi:'कह दीजिए कि मैं इंसानों के रब की पनाह माँगता हूँ,'},
 u2:{q:'114002',ar:'مَلِكِ النَّاسِ',tr:'Malikin nas',en:'the King of mankind,',ur:'انسانوں کے بادشاہ کی،',hi:'इंसानों के बादशाह की,'},
 u3:{q:'114003',ar:'إِلٰهِ النَّاسِ',tr:'Ilahin nas',en:'the God of mankind,',ur:'انسانوں کے معبود کی،',hi:'इंसानों के माबूद की,'},
 u4:{q:'114004',ar:'مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ',tr:'Min sharril waswasil khannas',en:'from the evil of the whisperer who slips away,',ur:'اس وسوسہ ڈالنے والے کے شر سے جو پیچھے ہٹ جاتا ہے،',hi:'उस वसवसा डालने वाले के शर से, जो पीछे हट जाता है,'},
 u5:{q:'114005',ar:'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ',tr:'Alladhi yuwaswisu fi sudurin nas',en:'who whispers into the hearts of mankind,',ur:'جو لوگوں کے دلوں میں وسوسے ڈالتا ہے،',hi:'जो लोगों के दिलों में वसवसे डालता है,'},
 u6:{q:'114006',ar:'مِنَ الْجِنَّةِ وَالنَّاسِ',tr:'Minal jinnati wan nas',en:'from among jinn and people.',ur:'خواہ وہ جنوں میں سے ہو یا انسانوں میں سے۔',hi:'ख़्वाह वो जिन्नों में से हो, या इंसानों में से।'},
 faraj:{ar:'اللّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَآلِ مُحَمَّدٍ وَعَجِّلْ فَرَجَهُمْ',say:'اَللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَآلِ مُحَمَّدٍ وَعَجِّلْ فَرَجَهُمْ',tr:'Allahumma salli ala Muhammadin wa ali Muhammadin wa ajjil farajahum',en:'O Allah, bless Muhammad and the family of Muhammad, and hasten their relief.',ur:'اے اللہ! محمدؐ اور آلِ محمدؐ پر رحمت نازل فرما اور ان کے ظہور میں تعجیل فرما۔',hi:'ऐ अल्लाह! मोहम्मद और आले मोहम्मद पर रहमत नाज़िल फ़रमा, और उनके ज़ुहूर में ताजील फ़रमा।'},
 shukr:{ar:'شُكْرًا لِلّٰهِ',say:'شُكْرَنْ لِلَّهْ',tr:'Shukran lillah',en:'Thanks be to Allah.',ur:'اللہ کا شکر ہے۔',hi:'अल्लाह का शुक्र है।'},
 zl1:{q:'099001',ar:'إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا',tr:'Idha zulzilatil ardu zilzalaha',en:'When the earth is shaken with its great shaking,',ur:'جب زمین اپنے پورے زلزلے سے ہلا دی جائے گی،',hi:'जब ज़मीन अपने पूरे ज़लज़ले से हिला दी जाएगी,'},
 zl2:{q:'099002',ar:'وَأَخْرَجَتِ الْأَرْضُ أَثْقَالَهَا',tr:'Wa akhrajatil ardu athqalaha',en:'and the earth brings out its burdens,',ur:'اور زمین اپنے بوجھ باہر نکال دے گی،',hi:'और ज़मीन अपने बोझ बाहर निकाल देगी,'},
 zl3:{q:'099003',ar:'وَقَالَ الْإِنْسَانُ مَا لَهَا',tr:'Wa qalal insanu ma laha',en:'and the human being asks: What is happening to it?',ur:'اور انسان کہے گا کہ اسے کیا ہو گیا ہے؟',hi:'और इंसान कहेगा कि इसे क्या हो गया है?'},
 zl4:{q:'099004',ar:'يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا',tr:'Yawma’idhin tuhaddithu akhbaraha',en:'On that day it will tell its news,',ur:'اس دن وہ اپنی خبریں بیان کرے گی،',hi:'उस दिन वो अपनी ख़बरें बयान करेगी,'},
 zl5:{q:'099005',ar:'بِأَنَّ رَبَّكَ أَوْحَىٰ لَهَا',tr:'Bi anna Rabbaka awha laha',en:'because your Lord has inspired it.',ur:'کیونکہ آپ کے رب نے اسے یہی حکم دیا ہوگا۔',hi:'क्योंकि आपके रब ने उसे यही हुक्म दिया होगा।'},
 zl6:{q:'099006',ar:'يَوْمَئِذٍ يَصْدُرُ النَّاسُ أَشْتَاتًا لِيُرَوْا أَعْمَالَهُمْ',tr:'Yawma’idhin yasdurun nasu ashtatan li yuraw a‘malahum',en:'On that day people will come forward in separate groups, to be shown their deeds.',ur:'اس دن لوگ گروہ گروہ ہو کر نکلیں گے تاکہ انہیں ان کے اعمال دکھائے جائیں۔',hi:'उस दिन लोग गिरोह गिरोह होकर निकलेंगे, ताकि उन्हें उनके आमाल दिखाए जाएँ।'},
 zl7:{q:'099007',ar:'فَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ',tr:'Faman ya‘mal mithqala dharratin khayran yarah',en:'Whoever does an atom’s weight of good will see it,',ur:'پس جس نے ذرہ برابر نیکی کی ہوگی، وہ اسے دیکھ لے گا،',hi:'पस जिसने ज़र्रा बराबर नेकी की होगी, वो उसे देख लेगा,'},
 zl8:{q:'099008',ar:'وَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ',tr:'Wa man ya‘mal mithqala dharratin sharran yarah',en:'and whoever does an atom’s weight of evil will see it.',ur:'اور جس نے ذرہ برابر برائی کی ہوگی، وہ اسے دیکھ لے گا۔',hi:'और जिसने ज़र्रा बराबर बुराई की होगी, वो उसे देख लेगा।'},
 ak1:{q:'002255',ar:'اللهُ لَا إِلٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ',tr:'Allahu la ilaha illa huwal hayyul qayyum. La ta’khudhuhu sinatun wa la nawm. Lahu ma fis samawati wa ma fil ard. Man dhal ladhi yashfa‘u ‘indahu illa bi idhnih. Ya‘lamu ma bayna aydihim wa ma khalfahum, wa la yuhituna bi shay’in min ‘ilmihi illa bima sha’. Wasi‘a kursiyyuhus samawati wal ard, wa la ya’uduhu hifzuhuma, wa huwal ‘aliyyul ‘azim',
  en:'Allah: there is no god but Him, the Ever-Living, the Sustainer of all. Neither drowsiness nor sleep overtakes Him. All that is in the heavens and the earth is His. Who could intercede with Him except by His leave? He knows what is before them and what is behind them, and they grasp nothing of His knowledge except what He wills. His Throne embraces the heavens and the earth, and guarding them does not tire Him. He is the Most High, the Magnificent.',
  ur:'اللہ، اس کے سوا کوئی معبود نہیں، وہ زندہ ہے، سب کو قائم رکھنے والا ہے۔ نہ اسے اونگھ آتی ہے نہ نیند۔ جو کچھ آسمانوں اور زمین میں ہے، اسی کا ہے۔ کون ہے جو اس کی اجازت کے بغیر اس کے حضور شفاعت کر سکے؟ جو کچھ ان کے سامنے ہے اور جو پیچھے ہے، وہ سب جانتا ہے۔ اور وہ اس کے علم میں سے کچھ نہیں پا سکتے مگر جتنا وہ چاہے۔ اس کی کرسی آسمانوں اور زمین پر چھائی ہوئی ہے، اور ان کی حفاظت اسے نہیں تھکاتی۔ وہ بلند و برتر اور عظیم ہے۔',
  hi:'अल्लाह, उसके सिवा कोई माबूद नहीं, वो ज़िंदा है, सबको क़ायम रखने वाला है। न उसे ऊँघ आती है, न नींद। जो कुछ आसमानों और ज़मीन में है, उसी का है। कौन है जो उसकी इजाज़त के बग़ैर उसके हुज़ूर शफ़ाअत कर सके? जो कुछ उनके सामने है और जो पीछे है, वो सब जानता है। और वो उसके इल्म में से कुछ नहीं पा सकते, मगर जितना वो चाहे। उसकी कुर्सी आसमानों और ज़मीन पर छाई हुई है, और उनकी हिफ़ाज़त उसे नहीं थकाती। वो बुलंद ओ बरतर और अज़ीम है।'},
 ak2:{q:'002256',ar:'لَا إِكْرَاهَ فِي الدِّينِ قَدْ تَبَيَّنَ الرُّشْدُ مِنَ الْغَيِّ فَمَنْ يَكْفُرْ بِالطَّاغُوتِ وَيُؤْمِنْ بِاللهِ فَقَدِ اسْتَمْسَكَ بِالْعُرْوَةِ الْوُثْقَىٰ لَا انْفِصَامَ لَهَا وَاللهُ سَمِيعٌ عَلِيمٌ',tr:'La ikraha fid din. Qad tabayyanar rushdu minal ghayy. Faman yakfur bit taghuti wa yu’min billahi faqadis tamsaka bil ‘urwatil wuthqa lan fisama laha. Wallahu sami‘un ‘alim',
  en:'There is no compulsion in religion. Right guidance has become clear from error. Whoever rejects false gods and believes in Allah has taken hold of the firmest handle, which never breaks. Allah hears all and knows all.',
  ur:'دین میں کوئی زبردستی نہیں۔ ہدایت گمراہی سے واضح ہو چکی ہے۔ پس جو طاغوت کا انکار کرے اور اللہ پر ایمان لائے، اس نے وہ مضبوط سہارا تھام لیا جو کبھی ٹوٹنے والا نہیں۔ اور اللہ سب کچھ سننے والا، جاننے والا ہے۔',
  hi:'दीन में कोई ज़बरदस्ती नहीं। हिदायत गुमराही से वाज़ेह हो चुकी है। पस जो ताग़ूत का इनकार करे और अल्लाह पर ईमान लाए, उसने वो मज़बूत सहारा थाम लिया जो कभी टूटने वाला नहीं। और अल्लाह सब कुछ सुनने वाला, जानने वाला है।'},
 ak3:{q:'002257',ar:'اللهُ وَلِيُّ الَّذِينَ آمَنُوا يُخْرِجُهُمْ مِنَ الظُّلُمَاتِ إِلَى النُّورِ وَالَّذِينَ كَفَرُوا أَوْلِيَاؤُهُمُ الطَّاغُوتُ يُخْرِجُونَهُمْ مِنَ النُّورِ إِلَى الظُّلُمَاتِ أُولٰئِكَ أَصْحَابُ النَّارِ هُمْ فِيهَا خَالِدُونَ',tr:'Allahu waliyyul ladhina amanu yukhrijuhum minaz zulumati ilan nur. Walladhina kafaru awliya’uhumut taghutu yukhrijunahum minan nuri ilaz zulumat. Ula’ika ashabun nari hum fiha khalidun',
  en:'Allah is the guardian of those who believe: He brings them out of the darkness into the light. As for those who disbelieve, their guardians are false gods, who bring them out of the light into the darkness. Those are the people of the Fire, and they will remain in it.',
  ur:'اللہ ایمان والوں کا سرپرست ہے، وہ انہیں تاریکیوں سے نکال کر نور کی طرف لاتا ہے۔ اور جنہوں نے کفر کیا، ان کے سرپرست طاغوت ہیں، جو انہیں نور سے نکال کر تاریکیوں کی طرف لے جاتے ہیں۔ وہی آگ والے ہیں، وہ اس میں ہمیشہ رہیں گے۔',
  hi:'अल्लाह ईमान वालों का सरपरस्त है, वो उन्हें तारीकियों से निकालकर नूर की तरफ़ लाता है। और जिन्होंने कुफ़्र किया, उनके सरपरस्त ताग़ूत हैं, जो उन्हें नूर से निकालकर तारीकियों की तरफ़ ले जाते हैं। वही आग वाले हैं, वो उसमें हमेशा रहेंगे।'},
 hadiya:{named:true,ar:'اللّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَآلِ مُحَمَّدٍ وَابْعَثْ ثَوَابَهَا إِلَىٰ قَبْرِ',say:'اَللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَآلِ مُحَمَّدٍ وَابْعَثْ ثَوَابَهَا إِلَى قَبْرِ',tr:'Allahumma salli ala Muhammadin wa ali Muhammadin wab‘ath thawabaha ila qabri …',en:'O Allah, bless Muhammad and the family of Muhammad, and send the reward of this namaz to the grave of …',sayEn:'O Allah, bless Muhammad and the family of Muhammad, and send the reward of this namaz to the grave of this person.',ur:'اے اللہ! محمدؐ اور آلِ محمدؐ پر رحمت نازل فرما، اور اس نماز کا ثواب … کی قبر تک پہنچا دے۔',hi:'ऐ अल्लाह! मोहम्मद और आले मोहम्मद पर रहमत नाज़िल फ़रमा, और इस नमाज़ का सवाब इस मरहूम की क़ब्र तक पहुँचा दे।'},
 c1:{q:'109001',ar:'قُلْ يَا أَيُّهَا الْكَافِرُونَ',tr:'Qul ya ayyuhal kafirun',en:'Say: O you who disbelieve,',ur:'کہہ دیجیے کہ اے کافرو!',hi:'कह दीजिए कि ऐ काफ़िरो!'},
 c2:{q:'109002',ar:'لَا أَعْبُدُ مَا تَعْبُدُونَ',tr:'La a‘budu ma ta‘budun',en:'I do not worship what you worship,',ur:'میں اس کی عبادت نہیں کرتا جس کی تم عبادت کرتے ہو،',hi:'मैं उसकी इबादत नहीं करता जिसकी तुम इबादत करते हो,'},
 c3:{q:'109003',ar:'وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ',tr:'Wa la antum ‘abiduna ma a‘bud',en:'and you do not worship what I worship.',ur:'اور نہ تم اس کی عبادت کرنے والے ہو جس کی میں عبادت کرتا ہوں۔',hi:'और न तुम उसकी इबादत करने वाले हो जिसकी मैं इबादत करता हूँ।'},
 c4:{q:'109004',ar:'وَلَا أَنَا عَابِدٌ مَا عَبَدْتُمْ',tr:'Wa la ana ‘abidun ma ‘abadtum',en:'Nor will I worship what you have worshipped,',ur:'اور نہ میں اس کی عبادت کرنے والا ہوں جس کی تم نے عبادت کی،',hi:'और न मैं उसकी इबादत करने वाला हूँ जिसकी तुमने इबादत की,'},
 c5:{q:'109005',ar:'وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ',tr:'Wa la antum ‘abiduna ma a‘bud',en:'nor will you worship what I worship.',ur:'اور نہ تم اس کی عبادت کرنے والے ہو جس کی میں عبادت کرتا ہوں۔',hi:'और न तुम उसकी इबादत करने वाले हो जिसकी मैं इबादत करता हूँ।'},
 c6:{q:'109006',ar:'لَكُمْ دِينُكُمْ وَلِيَ دِينِ',tr:'Lakum dinukum wa liya din',en:'You have your religion, and I have mine.',ur:'تمہارے لیے تمہارا دین، اور میرے لیے میرا دین۔',hi:'तुम्हारे लिए तुम्हारा दीन, और मेरे लिए मेरा दीन।'},
 layl:{ar:'اللّٰهُمَّ اغْفِرْ لَنَا وَارْحَمْنَا وَعَافِنَا وَاعْفُ عَنَّا فِي الدُّنْيَا وَالْآخِرَةِ إِنَّكَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',say:'اَللَّهُمَّغْفِرْ لَنَا وَارْحَمْنَا وَعَافِنَا وَاعْفُ عَنَّا فِي الدُّنْيَا وَالْآخِرَةِ إِنَّكَ عَلَى كُلِّ شَيْءٍ قَدِيرْ',tr:'Allahummaghfir lana warhamna wa ‘afina wa‘fu ‘anna fid dunya wal akhirah, innaka ‘ala kulli shay’in qadir',en:'O Allah, forgive us, have mercy on us, grant us well-being and pardon us, in this world and the next. You have power over all things.',ur:'اے اللہ! ہمیں بخش دے، ہم پر رحم فرما، ہمیں عافیت دے اور ہم سے درگزر فرما، دنیا میں بھی اور آخرت میں بھی۔ بے شک تو ہر چیز پر قادر ہے۔',hi:'ऐ अल्लाह! हमें बख़्श दे, हम पर रहम फ़रमा, हमें आफ़ियत दे और हमसे दरगुज़र फ़रमा, दुनिया में भी और आख़िरत में भी। बेशक तू हर चीज़ पर क़ादिर है।'},
 mumin:{ar:'اللّٰهُمَّ اغْفِرْ لِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ',say:'اَللَّهُمَّغْفِرْ لِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتْ',tr:'Allahummaghfir lil mu’minina wal mu’minat',en:'O Allah, forgive the believing men and the believing women.',ur:'اے اللہ! مومنین اور مومنات کو بخش دے۔',hi:'ऐ अल्लाह! मोमिनीन और मोमिनात को बख़्श दे।'},
 forty:{ar:'اللّٰهُمَّ اغْفِرْ لِـ …',say:'اَللَّهُمَّغْفِرْ',tr:'Allahummaghfir li …',en:'O Allah, forgive … (say a name)',sayEn:'O Allah, forgive this person.',ur:'اے اللہ! … کو بخش دے (نام لیں)',hi:'ऐ अल्लाह! इन्हें बख़्श दे।'},
 maqam:{ar:'هٰذَا مَقَامُ الْعَائِذِ بِكَ مِنَ النَّارِ',say:'هَذَا مَقَامُ الْعَائِذِ بِكَ مِنَ النَّارْ',tr:'Hadha maqamul ‘a’idhi bika minan nar',en:'Here stands one who seeks refuge in You from the Fire.',ur:'یہ اس کے کھڑے ہونے کی جگہ ہے جو آگ سے تیری پناہ مانگتا ہے۔',hi:'ये उसके खड़े होने की जगह है, जो आग से तेरी पनाह माँगता है।'},
 afw:{ar:'الْعَفْوَ',say:'اَلْعَفْوْ',tr:'Al-‘afw',en:'Pardon.',sayEn:'I ask Your pardon.',ur:'معاف فرما۔',hi:'माफ़ फ़रमा।'},
 rabbi:{ar:'رَبِّ اغْفِرْ لِي وَارْحَمْنِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الْغَفُورُ الرَّحِيمُ',say:'رَبِّغْفِرْ لِي وَارْحَمْنِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الْغَفُورُ الرَّحِيمْ',tr:'Rabbighfir li warhamni wa tub ‘alayya, innaka antat tawwabul ghafurur rahim',en:'My Lord, forgive me, have mercy on me, and turn to me. You are the Ever-Relenting, the All-Forgiving, the Ever-Merciful.',ur:'اے میرے رب! مجھے بخش دے، مجھ پر رحم فرما اور میری توبہ قبول کر۔ بے شک تو بڑا توبہ قبول کرنے والا، بخشنے والا، رحم کرنے والا ہے۔',hi:'ऐ मेरे रब! मुझे बख़्श दे, मुझ पर रहम फ़रमा और मेरी तौबा क़ुबूल कर। बेशक तू बड़ा तौबा क़ुबूल करने वाला, बख़्शने वाला, रहम करने वाला है।'},
 qunutA:{q:'002201',dua:true,ar:'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',tr:'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina adhaban-nar',en:'Our Lord, give us good in this world and good in the next, and save us from the punishment of the Fire.',ur:'اے ہمارے رب! ہمیں دنیا میں بھی بھلائی دے اور آخرت میں بھی، اور ہمیں آگ کے عذاب سے بچا۔',hi:'ऐ हमारे रब! हमें दुनिया में भी भलाई दे, और आख़िरत में भी, और हमें आग के अज़ाब से बचा।',clip:'ayah'},
 salawat:{ar:'اللّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَآلِ مُحَمَّدٍ',say:'اَللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَآلِ مُحَمَّدْ',tr:'Allahumma salli ala Muhammadin wa ali Muhammad',en:'O Allah, bless Muhammad and the family of Muhammad.',ur:'اے اللہ! محمدؐ اور آلِ محمدؐ پر رحمت نازل فرما۔',hi:'ऐ अल्लाह! मोहम्मद और आले मोहम्मद पर रहमत नाज़िल फ़रमा।'},
 ruku:{ar:'سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ',say:'سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهْ',tr:'Subhana Rabbiyal Azimi wa bihamdih',en:'Glory be to my Lord, the Magnificent, and I praise Him.',ur:'پاک ہے میرا عظیم رب، اور میں اس کی حمد کرتا ہوں۔',hi:'पाक है मेरा अज़ीम रब, और मैं उसकी हम्द करता हूँ।',hif:'पाक है मेरा अज़ीम रब, और मैं उसकी हम्द करती हूँ।',urf:'پاک ہے میرا عظیم رب، اور میں اس کی حمد کرتی ہوں۔'},
 samia:{ar:'سَمِعَ اللهُ لِمَنْ حَمِدَهُ',say:'سَمِعَ اللَّهُ لِمَنْ حَمِدَهْ',tr:'Sami‘ Allahu liman hamidah',en:'Allah hears the one who praises Him.',ur:'اللہ نے اس کی سن لی جس نے اس کی حمد کی۔',hi:'अल्लाह ने उसकी सुन ली, जिसने उसकी हम्द की।'},
 sajdah:{ar:'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ وَبِحَمْدِهِ',say:'سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهْ',tr:'Subhana Rabbiyal A‘la wa bihamdih',en:'Glory be to my Lord, the Most High, and I praise Him.',ur:'پاک ہے میرا بلند و برتر رب، اور میں اس کی حمد کرتا ہوں۔',urf:'پاک ہے میرا بلند و برتر رب، اور میں اس کی حمد کرتی ہوں۔',hi:'पाक है मेरा बुलंद ओ बरतर रब, और मैं उसकी हम्द करता हूँ।',hif:'पाक है मेरा बुलंद ओ बरतर रब, और मैं उसकी हम्द करती हूँ।'},
 istighfar:{ar:'أَسْتَغْفِرُ اللهَ رَبِّي وَأَتُوبُ إِلَيْهِ',say:'أَسْتَغْفِرُ اللَّهَ رَبِّي وَأَتُوبُ إِلَيْهْ',tr:'Astaghfirullaha Rabbi wa atubu ilayh',en:'I ask forgiveness of Allah, my Lord, and I turn back to Him.',ur:'میں اپنے رب اللہ سے مغفرت چاہتا ہوں اور اسی کی طرف پلٹتا ہوں۔',urf:'میں اپنے رب اللہ سے مغفرت چاہتی ہوں اور اسی کی طرف پلٹتی ہوں۔',hi:'मैं अपने रब, अल्लाह से मग़फ़िरत चाहता हूँ, और उसी की तरफ़ पलटता हूँ।',hif:'मैं अपने रब, अल्लाह से मग़फ़िरत चाहती हूँ, और उसी की तरफ़ पलटती हूँ।'},
 hawl:{ar:'بِحَوْلِ اللهِ وَقُوَّتِهِ أَقُومُ وَأَقْعُدُ',say:'بِحَوْلِ اللَّهِ وَقُوَّتِهِ أَقُومُ وَأَقْعُدْ',tr:'Bi hawlillahi wa quwwatihi aqumu wa aq‘ud',en:'By the power and strength of Allah I stand and I sit.',ur:'اللہ ہی کی طاقت اور قوت سے میں اٹھتا اور بیٹھتا ہوں۔',urf:'اللہ ہی کی طاقت اور قوت سے میں اٹھتی اور بیٹھتی ہوں۔',hi:'अल्लाह ही की ताक़त और क़ुव्वत से मैं उठता और बैठता हूँ।',hif:'अल्लाह ही की ताक़त और क़ुव्वत से मैं उठती और बैठती हूँ।'},
 tasbihat:{ar:'سُبْحَانَ اللهِ وَالْحَمْدُ لِلّٰهِ وَلَا إِلٰهَ إِلَّا اللهُ وَاللهُ أَكْبَر',say:'سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرْ',tr:'Subhanallahi wal-hamdu lillahi wa la ilaha illallahu wallahu akbar',en:'Glory be to Allah, praise belongs to Allah, there is no god but Allah, and Allah is the greatest.',ur:'اللہ پاک ہے، حمد اللہ کے لیے ہے، اللہ کے سوا کوئی معبود نہیں، اور اللہ سب سے بڑا ہے۔',hi:'अल्लाह पाक है, हम्द अल्लाह के लिए है, अल्लाह के सिवा कोई माबूद नहीं, और अल्लाह सबसे बड़ा है।'},
 t1:{ar:'الْحَمْدُ لِلّٰهِ',say:'اَلْحَمْدُ لِلَّهْ',tr:'Alhamdu lillah',en:'Praise belongs to Allah.',ur:'حمد اللہ کے لیے ہے۔',hi:'हम्द अल्लाह के लिए है।',tag:'mustahab'},
 t2:{ar:'أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ',say:'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهْ',tr:'Ashhadu an la ilaha illallahu wahdahu la sharika lah',en:'I bear witness that there is no god but Allah, alone, without any partner.',ur:'میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی معبود نہیں، وہ یکتا ہے، اس کا کوئی شریک نہیں۔',urf:'میں گواہی دیتی ہوں کہ اللہ کے سوا کوئی معبود نہیں، وہ یکتا ہے، اس کا کوئی شریک نہیں۔',hi:'मैं गवाही देता हूँ कि अल्लाह के सिवा कोई माबूद नहीं, वो यकता है, उसका कोई शरीक नहीं।',hif:'मैं गवाही देती हूँ कि अल्लाह के सिवा कोई माबूद नहीं, वो यकता है, उसका कोई शरीक नहीं।'},
 t3:{ar:'وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',say:'وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهْ',tr:'Wa ashhadu anna Muhammadan abduhu wa rasuluh',en:'And I bear witness that Muhammad is His servant and His messenger.',ur:'اور میں گواہی دیتا ہوں کہ محمدؐ اس کے بندے اور رسول ہیں۔',urf:'اور میں گواہی دیتی ہوں کہ محمدؐ اس کے بندے اور رسول ہیں۔',hi:'और मैं गवाही देता हूँ कि मोहम्मद उसके बंदे और रसूल हैं।',hif:'और मैं गवाही देती हूँ कि मोहम्मद उसके बंदे और रसूल हैं।'},
 s1:{ar:'السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ',say:'أَسَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهْ',tr:'As-salamu alayka ayyuhan-nabiyyu wa rahmatullahi wa barakatuh',en:'Peace be upon you, O Prophet, with the mercy and blessings of Allah.',ur:'اے نبیؐ! آپ پر سلام، اللہ کی رحمت اور اس کی برکتیں ہوں۔',hi:'ऐ नबी! आप पर सलाम, अल्लाह की रहमत और उसकी बरकतें हों।',tag:'mustahab'},
 s2:{ar:'السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللهِ الصَّالِحِينَ',say:'أَسَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينْ',tr:'As-salamu alayna wa ala ibadillahis-salihin',en:'Peace be upon us, and upon the righteous servants of Allah.',ur:'ہم پر اور اللہ کے نیک بندوں پر سلام ہو۔',hi:'हम पर, और अल्लाह के नेक बंदों पर सलाम हो।'},
 s3:{ar:'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ',say:'أَسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهْ',tr:'As-salamu alaykum wa rahmatullahi wa barakatuh',en:'Peace be upon you all, with the mercy and blessings of Allah.',ur:'تم سب پر سلام، اللہ کی رحمت اور اس کی برکتیں ہوں۔',hi:'तुम सब पर सलाम, अल्लाह की रहमत और उसकी बरकतें हों।'},
 z1:{ar:'اللهُ أَكْبَر',clip:'takbir',tr:'Allahu Akbar',n:34,en:'Allah is the greatest.',ur:'اللہ سب سے بڑا ہے۔',hi:'अल्लाह सबसे बड़ा है। चौंतीस मर्तबा।',sayEn:'Allah is the greatest. Thirty-four times.'},
 z2:{ar:'الْحَمْدُ لِلّٰهِ',clip:'t1',tr:'Alhamdu lillah',n:33,en:'Praise belongs to Allah.',ur:'حمد اللہ کے لیے ہے۔',hi:'हम्द अल्लाह के लिए है। तैंतीस मर्तबा।',sayEn:'Praise belongs to Allah. Thirty-three times.'},
 z3:{ar:'سُبْحَانَ اللهِ',say:'سُبْحَانَ اللَّهْ',tr:'Subhanallah',n:33,en:'Glory be to Allah.',ur:'اللہ پاک ہے۔',hi:'अल्लाह पाक है। तैंतीस मर्तबा।',sayEn:'Glory be to Allah. Thirty-three times.'}
}
// s: rukn | wajib | precaution | mustahab
export const EXPLAIN = {
 niyyah:{s:'rukn',t:['Niyyah','نیت'],a:'النِّيَّة',
  en:'Niyyah is the intention, and it is a rukn. In your heart, know which namaz you are praying, and that you pray it for closeness to Allah. It does not have to be spoken. Stand facing the qibla, calm and upright.',
  ur:'نیت نماز کا رکن ہے۔ دل میں یہ ارادہ ہو کہ کون سی نماز پڑھ رہے ہیں، اور صرف اللہ کی قربت کے لیے پڑھ رہے ہیں۔ زبان سے کہنا ضروری نہیں۔ قبلہ رخ، سکون کے ساتھ، سیدھے کھڑے ہوں۔',
  hi:'नीयत नमाज़ का रुक्न है। दिल में ये इरादा हो कि कौन सी नमाज़ पढ़ रहे हैं, और सिर्फ़ अल्लाह की क़ुर्बत के लिए पढ़ रहे हैं। ज़बान से कहना ज़रूरी नहीं। क़िबला रुख़, सुकून के साथ, सीधे खड़े हों।'},
 iqamah:{s:'mustahab',t:['Iqamah','اقامت'],a:'الْإِقَامَة',
  en:'Before each of the five daily namaz, it is mustahab to say the iqamah, for men and for women. Stand, with wudu, and say its seventeen sentences one after another, without a long pause. After the witness to the Prophet, it is good to bear witness that Ali is the wali of Allah, for closeness to Allah, though it is not a part of the iqamah. Then begin your namaz.',
  ur:'پانچوں روزانہ نمازوں سے پہلے اقامت کہنا مستحب ہے، مرد کے لیے بھی اور عورت کے لیے بھی۔ باوضو کھڑے ہو کر اس کے سترہ جملے یکے بعد دیگرے، لمبا وقفہ دیے بغیر کہیں۔ رسالت کی گواہی کے بعد قربت کی نیت سے علی کی ولایت کی گواہی دینا اچھا ہے، اگرچہ یہ اقامت کا حصہ نہیں۔ پھر نماز شروع کریں۔',
  hi:'पाँचों रोज़ाना नमाज़ों से पहले इक़ामत कहना मुस्तहब है, मर्द के लिए भी और औरत के लिए भी। बावुज़ू खड़े हो कर इसके सत्रह जुमले एक के बाद एक, लंबा वक़्फ़ा दिए बग़ैर कहें। रिसालत की गवाही के बाद क़ुर्बत की नीयत से अली की विलायत की गवाही देना अच्छा है, अगरचे ये इक़ामत का हिस्सा नहीं। फिर नमाज़ शुरू करें।'},
 takbir:{s:'rukn',t:['Takbirat al-Ihram','تکبیرۃ الاحرام'],a:'تَكْبِيرَةُ الْإِحْرَام',
  en:'This is Takbirat al-Ihram, the takbir that opens the namaz. It is a rukn. Stand still and raise both hands to the ears, palms facing the qibla, as you say Allahu Akbar. From this moment, everything that breaks the namaz is forbidden.',
  ur:'یہ تکبیرۃ الاحرام ہے، جس سے نماز شروع ہوتی ہے۔ یہ رکن ہے۔ بدن ساکن ہو، اور اللہ اکبر کہتے ہوئے دونوں ہاتھ کانوں تک اٹھائیں، ہتھیلیاں قبلے کی طرف ہوں۔ اب ہر وہ کام حرام ہے جو نماز کو باطل کرتا ہے۔',
  hi:'ये तकबीरतुल एहराम है, जिस से नमाज़ शुरू होती है। ये रुक्न है। बदन साकिन हो, और अल्लाहु अकबर कहते हुए दोनों हाथ कानों तक उठाएँ, हथेलियाँ क़िबले की तरफ़ हों। अब हर वो काम हराम है जो नमाज़ को बातिल करता है।'},
 hamd:{s:'wajib',t:['Qira’ah: Surah al-Fatiha','قرأت: سورۂ حمد'],a:'سُورَةُ الْفَاتِحَة',
  en:'Qira’ah, the recitation, is wajib. In the first two rakats, stand and recite Surah al-Fatiha. A man rests his hands on his thighs, and a woman may place hers on her chest. Keep your eyes on the place of sajdah. Do not say Ameen at the end.',
  ur:'قرأت واجب ہے۔ پہلی دو رکعتوں میں کھڑے ہو کر سورۂ حمد پڑھیں۔ مرد ہاتھ رانوں پر رکھے، اور عورت سینے پر رکھ سکتی ہے۔ نگاہ سجدے کی جگہ پر رہے۔ آخر میں آمین نہ کہیں۔',
  hi:'क़िरात वाजिब है। पहली दो रकतों में खड़े होकर सूरा ए हम्द पढ़ें। मर्द हाथ रानों पर रखे, और औरत सीने पर रख सकती है। निगाह सजदे की जगह पर रहे। आख़िर में आमीन न कहें।'},
 surah:{s:'wajib',t:['Qira’ah: the second surah','قرأت: دوسرا سورہ'],a:'السُّورَة',
  en:'After al-Fatiha, recite one complete surah. Al-Qadr in the first rakat and al-Ikhlas in the second are recommended, but you may choose another. Do not choose a surah that contains a wajib sajdah.',
  ur:'سورۂ حمد کے بعد ایک مکمل سورہ پڑھیں۔ پہلی رکعت میں سورۂ قدر اور دوسری میں سورۂ اخلاص مستحب ہے، کوئی اور سورہ بھی پڑھ سکتے ہیں۔ واجب سجدے والا سورہ نہ پڑھیں۔',
  hi:'सूरा ए हम्द के बाद एक मुकम्मल सूरा पढ़ें। पहली रकत में सूरा ए क़द्र, और दूसरी में सूरा ए इख़लास मुस्तहब है, कोई और सूरा भी पढ़ सकते हैं। वाजिब सजदे वाला सूरा न पढ़ें।'},
 tk:{s:'mustahab',t:['Takbir','تکبیر'],a:'التَّكْبِير',
  en:'A takbir while still and upright, before the next posture, is mustahab. Raise the hands to the ears and say Allahu Akbar.',
  ur:'اگلے رکن سے پہلے، سیدھے اور ساکن رہ کر تکبیر کہنا مستحب ہے۔ ہاتھ کانوں تک اٹھائیں اور اللہ اکبر کہیں۔',
  hi:'अगले रुक्न से पहले, सीधे और साकिन रहकर तकबीर कहना मुस्तहब है। हाथ कानों तक उठाएँ और अल्लाहु अकबर कहें।'},
 qunut:{s:'mustahab',t:['Qunut','قنوت'],a:'الْقُنُوت',
  en:'Qunut is mustahab in the second rakat, before ruku. Bring both hands side by side in front of the face, palms to the sky, fingers together, and look at your palms. Any dua may be recited. This one is from the Quran, followed by salawat.',
  ur:'قنوت دوسری رکعت میں، رکوع سے پہلے مستحب ہے۔ دونوں ہاتھ ملا کر چہرے کے سامنے لائیں، ہتھیلیاں آسمان کی طرف، انگلیاں ملی ہوئی، اور نگاہ ہتھیلیوں پر ہو۔ کوئی بھی دعا پڑھی جا سکتی ہے۔ یہ دعا قرآن سے ہے، اس کے بعد صلوات ہے۔',
  hi:'क़ुनूत दूसरी रकत में, रुकू से पहले मुस्तहब है। दोनों हाथ मिलाकर चेहरे के सामने लाएँ, हथेलियाँ आसमान की तरफ़, उँगलियाँ मिली हुई, और निगाह हथेलियों पर हो। कोई भी दुआ पढ़ी जा सकती है। ये दुआ क़ुरान से है, इसके बाद सलवात है।'},
 qiyam:{s:'rukn',t:['Qiyam joined to ruku','قیام متصل بہ رکوع'],a:'الْقِيَامُ الْمُتَّصِلُ بِالرُّكُوع',
  en:'Standing just before ruku is a rukn. You must go into ruku from standing. Standing during the opening takbir is also part of the arkan, while standing for the recitation is wajib.',
  ur:'رکوع سے فوراً پہلے کھڑا ہونا رکن ہے۔ رکوع میں قیام ہی سے جانا ضروری ہے۔ تکبیرۃ الاحرام کے وقت کا قیام بھی رکن ہے، اور قرأت کے وقت کا قیام واجب ہے۔',
  hi:'रुकू से फ़ौरन पहले खड़ा होना रुक्न है। रुकू में क़ियाम ही से जाना ज़रूरी है। तकबीरतुल एहराम के वक़्त का क़ियाम भी रुक्न है, और क़िरात के वक़्त का क़ियाम वाजिब है।'},
 ruku:{s:'rukn',t:['Ruku','رکوع'],a:'الرُّكُوع',
  en:'Ruku, the bowing, is a rukn. Bend until the fingertips can rest on the knees. A man pushes his knees back, keeps his back flat and his neck in line with it. A woman places her hands above her knees. Look between your feet. The dhikr is wajib, and the body must be still while you say it.',
  ur:'رکوع نماز کا رکن ہے۔ اتنا جھکیں کہ انگلیوں کے سرے گھٹنوں تک پہنچ جائیں۔ مرد گھٹنے پیچھے کی طرف رکھے، کمر سیدھی اور گردن کمر کے برابر ہو۔ عورت ہاتھ گھٹنوں سے اوپر رکھے۔ نگاہ دونوں پیروں کے درمیان ہو۔ ذکر واجب ہے، اور ذکر کے وقت بدن ساکن ہو۔',
  hi:'रुकू नमाज़ का रुक्न है। इतना झुकें कि उँगलियों के सिरे घुटनों तक पहुँच जाएँ। मर्द घुटने पीछे की तरफ़ रखे, कमर सीधी, और गर्दन कमर के बराबर हो। औरत हाथ घुटनों से ऊपर रखे। निगाह दोनों पैरों के दरमियान हो। ज़िक्र वाजिब है, और ज़िक्र के वक़्त बदन साकिन हो।'},
 rise:{s:'wajib',t:['Standing after ruku','رکوع کے بعد قیام'],a:'الْقِيَامُ بَعْدَ الرُّكُوع',
  en:'After ruku, stand fully upright and become still before going to sajdah. This is wajib. Saying Sami Allahu liman hamidah is mustahab.',
  ur:'رکوع کے بعد سیدھے کھڑے ہوں، اور سجدے میں جانے سے پہلے بدن ساکن ہو جائے۔ یہ واجب ہے۔ سمع اللہ لمن حمدہ کہنا مستحب ہے۔',
  hi:'रुकू के बाद सीधे खड़े हों, और सजदे में जाने से पहले बदन साकिन हो जाए। ये वाजिब है। समिअल्लाहु लिमन हमिदह कहना मुस्तहब है।'},
 sajdah:{s:'rukn',t:['Sajdah','سجدہ'],a:'السُّجُود',
  en:'The two sajdahs of each rakat together are a rukn. Seven parts must rest on the ground: the forehead, both palms, both knees, and both big toes. The forehead must be on earth, or on something it grows that is not eaten or worn, such as a turbah. Going down, a man places his hands first, and a woman her knees. A man keeps his elbows raised, and a woman lowers hers. Stay still while you say the dhikr.',
  ur:'ہر رکعت کے دونوں سجدے مل کر رکن ہیں۔ سات اعضا زمین پر ہوں: پیشانی، دونوں ہتھیلیاں، دونوں گھٹنے، اور دونوں پیروں کے انگوٹھے۔ پیشانی خاک پر، یا زمین سے اگنے والی ایسی چیز پر ہو جو نہ کھائی جائے نہ پہنی جائے، جیسے سجدہ گاہ۔ جاتے وقت مرد پہلے ہاتھ رکھے، اور عورت پہلے گھٹنے۔ مرد کہنیاں اٹھائے رکھے، اور عورت زمین پر رکھے۔ ذکر کے وقت بدن ساکن ہو۔',
  hi:'हर रकत के दोनों सजदे मिलकर रुक्न हैं। सात आज़ा ज़मीन पर हों: पेशानी, दोनों हथेलियाँ, दोनों घुटने, और दोनों पैरों के अँगूठे। पेशानी ख़ाक पर, या ज़मीन से उगने वाली ऐसी चीज़ पर हो, जो न खाई जाए, न पहनी जाए, जैसे सजदा गाह। जाते वक़्त मर्द पहले हाथ रखे, और औरत पहले घुटने। मर्द कोहनियाँ उठाए रखे, और औरत ज़मीन पर रखे। ज़िक्र के वक़्त बदन साकिन हो।'},
 sit:{s:'wajib',t:['Sitting between the sajdahs','دو سجدوں کے درمیان بیٹھنا'],a:'الْجَلْسَةُ بَيْنَ السَّجْدَتَيْن',
  en:'Sit up and become still between the two sajdahs. This is wajib. It is mustahab to sit on the left thigh, with the top of the right foot on the sole of the left, hands on the thighs, and to ask forgiveness.',
  ur:'دونوں سجدوں کے درمیان بیٹھنا اور ساکن ہونا واجب ہے۔ مستحب ہے کہ بائیں ران پر بیٹھیں، دائیں پیر کی پشت بائیں پیر کے تلوے پر ہو، ہاتھ رانوں پر ہوں، اور استغفار کریں۔',
  hi:'दोनों सजदों के दरमियान बैठना, और साकिन होना वाजिब है। मुस्तहब है कि बाईं रान पर बैठें, दाएँ पैर की पुश्त बाएँ पैर के तलवे पर हो, हाथ रानों पर हों, और इस्तिग़फ़ार करें।'},
 sajdah2:{s:'rukn',t:['Second sajdah','دوسرا سجدہ'],a:'السَّجْدَةُ الثَّانِيَة',
  en:'Go into the second sajdah exactly like the first, with the same seven parts on the ground, and the same dhikr.',
  ur:'دوسرا سجدہ بالکل پہلے سجدے کی طرح کریں، وہی سات اعضا زمین پر ہوں، اور وہی ذکر پڑھیں۔',
  hi:'दूसरा सजदा बिल्कुल पहले सजदे की तरह करें, वही सात आज़ा ज़मीन पर हों, और वही ज़िक्र पढ़ें।'},
 jalsa:{s:'precaution',t:['Sitting after the second sajdah','دوسرے سجدے کے بعد بیٹھنا'],a:'جَلْسَةُ الِاسْتِرَاحَة',
  en:'Before standing up for the next rakat, sit still for a moment. This is wajib as a precaution. A takbir here is mustahab.',
  ur:'اگلی رکعت کے لیے اٹھنے سے پہلے ایک لمحہ سکون سے بیٹھیں۔ یہ احتیاطِ واجب ہے۔ یہاں تکبیر کہنا مستحب ہے۔',
  hi:'अगली रकत के लिए उठने से पहले, एक लम्हा सुकून से बैठें। ये एहतियाते वाजिब है। यहाँ तकबीर कहना मुस्तहब है।'},
 getup:{s:'mustahab',t:['Rising for the next rakat','اگلی رکعت کے لیے اٹھنا'],a:'النُّهُوض',
  en:'As you rise, it is mustahab to say these words, remembering that even standing up is by the strength of Allah. A man lifts his knees first, and then his hands.',
  ur:'اٹھتے ہوئے یہ ذکر مستحب ہے، یہ یاد کرتے ہوئے کہ اٹھنا بھی اللہ ہی کی طاقت سے ہے۔ مرد پہلے گھٹنے اٹھائے، پھر ہاتھ۔',
  hi:'उठते हुए ये ज़िक्र मुस्तहब है, ये याद करते हुए कि उठना भी अल्लाह ही की ताक़त से है। मर्द पहले घुटने उठाए, फिर हाथ।'},
 tashahhud:{s:'wajib',t:['Tashahhud','تشہد'],a:'التَّشَهُّد',
  en:'Tashahhud, the bearing of witness, is wajib after the second rakat, and in the last rakat. Sit still with your hands on your thighs, fingers together, and look at your lap.',
  ur:'تشہد دوسری رکعت کے بعد اور آخری رکعت میں واجب ہے۔ سکون سے بیٹھیں، ہاتھ رانوں پر، انگلیاں ملی ہوئی، اور نگاہ اپنی گود پر ہو۔',
  hi:'तशह्हुद दूसरी रकत के बाद, और आख़िरी रकत में वाजिब है। सुकून से बैठें, हाथ रानों पर, उँगलियाँ मिली हुई, और निगाह अपनी गोद पर हो।'},
 hamd34:{s:'wajib',t:['Surah al-Fatiha in place of the tasbihat','تسبیحات کی جگہ سورۂ حمد'],a:'سُورَةُ الْفَاتِحَة',
  en:'In the third and fourth rakats, you may recite Surah al-Fatiha in place of the tasbihat. Recite it once, quietly, with no second surah after it.',
  ur:'تیسری اور چوتھی رکعت میں تسبیحات کی جگہ سورۂ حمد پڑھ سکتے ہیں۔ اسے ایک مرتبہ آہستہ پڑھیں۔ اس کے بعد دوسرا سورہ نہیں ہے۔',
  hi:'तीसरी और चौथी रकत में तस्बीहात की जगह सूरा ए हम्द पढ़ सकते हैं। इसे एक मर्तबा आहिस्ता पढ़ें। इसके बाद दूसरा सूरा नहीं है।'},
 tasbihat:{s:'wajib',t:['Tasbihat al-Arba‘ah','تسبیحاتِ اربعہ'],a:'التَّسْبِيحَاتُ الْأَرْبَعَة',
  en:'In the third and fourth rakats, recite these four praises, or Surah al-Fatiha alone, quietly. Saying them three times is better.',
  ur:'تیسری اور چوتھی رکعت میں یہ تسبیحات، یا صرف سورۂ حمد، آہستہ پڑھیں۔ تین مرتبہ پڑھنا بہتر ہے۔',
  hi:'तीसरी और चौथी रकत में ये तस्बीहात, या सिर्फ़ सूरा ए हम्द, आहिस्ता पढ़ें। तीन मर्तबा पढ़ना बेहतर है।'},
 salam:{s:'wajib',t:['Salam','سلام'],a:'السَّلَام',
  en:'Salam is wajib, and it completes the namaz. Remain seated and still, facing the qibla. The first greeting, to the Prophet, is mustahab. With the salam, the namaz ends in peace.',
  ur:'سلام واجب ہے، اور اسی پر نماز مکمل ہوتی ہے۔ قبلہ رخ، سکون سے بیٹھے رہیں۔ پہلا سلام، جو نبی کریمؐ پر ہے، مستحب ہے۔ سلام کے ساتھ نماز سلامتی پر ختم ہوتی ہے۔',
  hi:'सलाम वाजिब है, और इसी पर नमाज़ मुकम्मल होती है। क़िबला रुख़, सुकून से बैठे रहें। पहला सलाम, जो नबी ए करीम पर है, मुस्तहब है। सलाम के साथ नमाज़ सलामती पर ख़त्म होती है।'},
 after:{s:'mustahab',t:['Takbirs after namaz','نماز کے بعد تکبیریں'],a:'التَّعْقِيبَات',
  en:'The namaz is complete. It is mustahab to raise the hands and say Allahu Akbar three times.',
  ur:'نماز مکمل ہو گئی۔ مستحب ہے کہ ہاتھ اٹھا کر تین مرتبہ اللہ اکبر کہیں۔',
  hi:'नमाज़ मुकम्मल हो गई। मुस्तहब है कि हाथ उठाकर तीन मर्तबा अल्लाहु अकबर कहें।'},
 zahra:{s:'mustahab',t:['Tasbih of Hazrat Fatima Zahra (s.a.)','تسبیحِ حضرت فاطمہ زہرا سلام اللہ علیہا'],a:'تَسْبِيحُ الزَّهْرَاء',
  en:'The tasbih of Hazrat Fatima Zahra, peace be upon her, is among the most emphasised acts after namaz. Say Allahu Akbar thirty-four times, Alhamdulillah thirty-three times, and Subhanallah thirty-three times.',
  ur:'تسبیحِ حضرت فاطمہ زہرا سلام اللہ علیہا، نماز کے بعد کے اہم ترین اعمال میں سے ہے۔ چونتیس مرتبہ اللہ اکبر، تینتیس مرتبہ الحمد للہ، اور تینتیس مرتبہ سبحان اللہ کہیں۔',
  hi:'तस्बीहे हज़रत फ़ातिमा ज़हरा सलामुल्लाह अलैहा, नमाज़ के बाद के अहम तरीन आमाल में से है। चौंतीस मर्तबा अल्लाहु अकबर, तैंतीस मर्तबा अलहम्दुलिल्लाह, और तैंतीस मर्तबा सुब्हानल्लाह कहें।'},
 shukr:{s:'mustahab',t:['Sajdah of shukr','سجدۂ شکر'],a:'سَجْدَةُ الشُّكْر',
  en:'Finish with the sajdah of thankfulness, which is mustahab after namaz. Place your forehead on the turbah, and say Shukran lillah, thanks be to Allah.',
  ur:'آخر میں سجدۂ شکر کریں، جو نماز کے بعد مستحب ہے۔ پیشانی سجدہ گاہ پر رکھیں اور شکراً للہ کہیں۔',
  hi:'आख़िर में सजदा ए शुक्र करें, जो नमाज़ के बाद मुस्तहब है। पेशानी सजदा गाह पर रखें, और शुक्रन लिल्लाह कहें।'},
 zilzal15:{s:'mustahab',t:['Surah az-Zilzal, 15 times','سورۂ زلزال، پندرہ مرتبہ'],a:'سُورَةُ الزَّلْزَلَة',
  en:'In this namaz, after al-Fatiha, recite Surah az-Zilzal fifteen times in each rakat, with Bismillah each time. Remain standing and still, and keep count.',
  ur:'اس نماز کی ہر رکعت میں سورۂ حمد کے بعد سورۂ زلزال پندرہ مرتبہ پڑھیں، ہر بار بسم اللہ کے ساتھ۔ سکون سے کھڑے رہیں اور گنتی کا خیال رکھیں۔',
  hi:'इस नमाज़ की हर रकत में सूरा ए हम्द के बाद सूरा ए ज़िलज़ाल पंद्रह मर्तबा पढ़ें, हर बार बिस्मिल्लाह के साथ। सुकून से खड़े रहें, और गिनती का ख़याल रखें।'},
 kursi:{s:'mustahab',t:['Ayat al-Kursi','آیت الکرسی'],a:'آيَةُ الْكُرْسِيّ',
  en:'In the first rakat of this namaz, after al-Fatiha, recite Ayat al-Kursi once. As an obligatory precaution, recite all three verses, up to the words hum fiha khalidun.',
  ur:'اس نماز کی پہلی رکعت میں سورۂ حمد کے بعد ایک مرتبہ آیت الکرسی پڑھیں۔ احتیاطِ واجب یہ ہے کہ تینوں آیتیں، ھم فیھا خالدون تک پڑھی جائیں۔',
  hi:'इस नमाज़ की पहली रकत में सूरा ए हम्द के बाद एक मर्तबा आयतुल कुर्सी पढ़ें। एहतियाते वाजिब ये है कि तीनों आयतें, हुम फ़ीहा ख़ालिदून तक पढ़ी जाएँ।'},
 qadr10:{s:'mustahab',t:['Surah al-Qadr, 10 times','سورۂ قدر، دس مرتبہ'],a:'سُورَةُ الْقَدْر',
  en:'In the second rakat, after al-Fatiha, recite Surah al-Qadr ten times, with Bismillah each time. Keep count carefully.',
  ur:'دوسری رکعت میں سورۂ حمد کے بعد سورۂ قدر دس مرتبہ پڑھیں، ہر بار بسم اللہ کے ساتھ۔ گنتی کا خاص خیال رکھیں۔',
  hi:'दूसरी रकत में सूरा ए हम्द के बाद सूरा ए क़द्र दस मर्तबा पढ़ें, हर बार बिस्मिल्लाह के साथ। गिनती का ख़ास ख़याल रखें।'},
 hadiya:{s:'mustahab',t:['Sending the reward','ثواب پہنچانا'],a:'إِهْدَاءُ الثَّوَاب',
  en:'After salam, say this dua, and at the end say the name of the person who has died. With it, the reward of this namaz is sent to their grave.',
  ur:'سلام کے بعد یہ دعا پڑھیں، اور آخر میں مرحوم یا مرحومہ کا نام لیں۔ اس کے ذریعے اس نماز کا ثواب ان کی قبر تک پہنچتا ہے۔',
  hi:'सलाम के बाद ये दुआ पढ़ें, और आख़िर में मरहूम या मरहूमा का नाम लें। इसके ज़रिए इस नमाज़ का सवाब उनकी क़ब्र तक पहुँचता है।'},
 // --- Namaz-e-Shab
 niyyahLayl:{s:'rukn',t:['Niyyah: Nafilah of the night','نیت: نافلۂ شب'],a:'نَافِلَةُ اللَّيْل',
  en:'The first eight rakats are the Nafilah of the night, prayed two by two, with a salam after every two. Make your intention for two rakats of the Nafilah of the night, for closeness to Allah.',
  ur:'پہلی آٹھ رکعتیں نافلۂ شب کی ہیں، جو دو دو کر کے پڑھی جاتی ہیں، ہر دو رکعت کے بعد سلام ہے۔ دو رکعت نافلۂ شب کی نیت کریں، قربۃً الی اللہ۔',
  hi:'पहली आठ रकतें नाफ़िला ए शब की हैं, जो दो दो करके पढ़ी जाती हैं, हर दो रकत के बाद सलाम है। दो रकत नाफ़िला ए शब की नीयत करें, क़ुर्बतन इलल्लाह।'},
 surahLayl:{s:'mustahab',t:['Surah','سورہ'],a:'السُّورَة',
  en:'After al-Fatiha, recite al-Ikhlas in the first rakat, and al-Kafirun in the second. In the other six rakats, recite any surah you wish. If you have time, it is better to recite al-Ikhlas thirty times in each of the first two rakats. In a nafilah, al-Fatiha alone is also enough.',
  ur:'سورۂ حمد کے بعد پہلی رکعت میں سورۂ اخلاص اور دوسری میں سورۂ کافرون پڑھیں۔ باقی چھ رکعتوں میں جو سورہ چاہیں پڑھیں۔ وقت ہو تو بہتر ہے کہ پہلی دو رکعتوں میں سے ہر ایک میں تیس مرتبہ سورۂ اخلاص پڑھیں۔ نافلہ میں صرف سورۂ حمد بھی کافی ہے۔',
  hi:'सूरा ए हम्द के बाद पहली रकत में सूरा ए इख़लास, और दूसरी में सूरा ए काफ़िरून पढ़ें। बाक़ी छह रकतों में जो सूरा चाहें पढ़ें। वक़्त हो तो बेहतर है कि पहली दो रकतों में से हर एक में तीस मर्तबा सूरा ए इख़लास पढ़ें। नाफ़िला में सिर्फ़ सूरा ए हम्द भी काफ़ी है।'},
 qunutLayl:{s:'mustahab',t:['Qunut','قنوت'],a:'الْقُنُوت',
  en:'Qunut is mustahab in the second rakat of each pair. Saying Subhanallah three times is enough, or recite this dua.',
  ur:'ہر دو رکعت کی دوسری رکعت میں قنوت مستحب ہے۔ تین مرتبہ سبحان اللہ کہنا بھی کافی ہے، یا یہ دعا پڑھیں۔',
  hi:'हर दो रकत की दूसरी रकत में क़ुनूत मुस्तहब है। तीन मर्तबा सुब्हानल्लाह कहना भी काफ़ी है, या ये दुआ पढ़ें।'},
 niyyahShaf:{s:'rukn',t:['Niyyah: Namaz of Shaf‘','نیت: نمازِ شفع'],a:'صَلَاةُ الشَّفْع',
  en:'Now make your intention for the namaz of Shaf, two rakats, for closeness to Allah.',
  ur:'اب دو رکعت نمازِ شفع کی نیت کریں، قربۃً الی اللہ۔',
  hi:'अब दो रकत नमाज़े शफ़ा की नीयत करें, क़ुर्बतन इलल्लाह।'},
 surahShaf:{s:'mustahab',t:['Surah in Shaf‘','شفع کا سورہ'],a:'السُّورَةُ فِي الشَّفْع',
  en:'In Shaf, after al-Fatiha, it is mustahab to recite Surah an-Nas in the first rakat, and Surah al-Falaq in the second.',
  ur:'نمازِ شفع میں سورۂ حمد کے بعد پہلی رکعت میں سورۂ ناس اور دوسری میں سورۂ فلق پڑھنا مستحب ہے۔',
  hi:'नमाज़े शफ़ा में सूरा ए हम्द के बाद पहली रकत में सूरा ए नास, और दूसरी में सूरा ए फ़लक़ पढ़ना मुस्तहब है।'},
 qunutShaf:{s:'mustahab',t:['Qunut in Shaf‘','شفع کا قنوت'],a:'قُنُوتُ الشَّفْع',
  en:'According to Ayatollah Sistani, qunut in Shaf is recited with the intention of raja, in the hope that it is desired by Allah. Some scholars say there is no qunut here, so follow your own marja.',
  ur:'آیت اللہ سیستانی کے مطابق نمازِ شفع میں قنوت رجاء کی نیت سے پڑھا جائے، یعنی اس امید پر کہ یہ اللہ کو مطلوب ہے۔ بعض علماء کے نزدیک یہاں قنوت نہیں، لہٰذا اپنے مرجع کے فتوے پر عمل کریں۔',
  hi:'आयतुल्लाह सीस्तानी के मुताबिक़ नमाज़े शफ़ा में क़ुनूत रजा की नीयत से पढ़ा जाए, यानी इस उम्मीद पर कि ये अल्लाह को मतलूब है। कुछ उलमा के नज़दीक यहाँ क़ुनूत नहीं, लिहाज़ा अपने मरजा के फ़तवे पर अमल करें।'},
 niyyahWitr:{s:'rukn',t:['Niyyah: Namaz of Witr','نیت: نمازِ وتر'],a:'صَلَاةُ الْوِتْر',
  en:'Now make your intention for the namaz of Witr. It is one rakat, and it is the heart of the night prayer.',
  ur:'اب نمازِ وتر کی نیت کریں۔ یہ ایک رکعت ہے، اور نمازِ شب کی روح ہے۔',
  hi:'अब नमाज़े वित्र की नीयत करें। ये एक रकत है, और नमाज़े शब की रूह है।'},
 surahWitr:{s:'mustahab',t:['Surahs in Witr','وتر کے سورے'],a:'السُّوَرُ فِي الْوِتْر',
  en:'In Witr, after al-Fatiha, it is mustahab to recite al-Ikhlas three times, then al-Falaq, and then an-Nas.',
  ur:'نمازِ وتر میں سورۂ حمد کے بعد تین مرتبہ سورۂ اخلاص، پھر سورۂ فلق اور پھر سورۂ ناس پڑھنا مستحب ہے۔',
  hi:'नमाज़े वित्र में सूरा ए हम्द के बाद तीन मर्तबा सूरा ए इख़लास, फिर सूरा ए फ़लक़, और फिर सूरा ए नास पढ़ना मुस्तहब है।'},
 q40:{s:'mustahab',t:['Qunut of Witr: forty believers','قنوتِ وتر: چالیس مومنین'],a:'قُنُوتُ الْوِتْر',
  en:'Raise your hands for the qunut of Witr, and make it long. It is mustahab to pray for forty believers by name, living or dead. Say Allahumma ighfir li, and then a name each time.',
  ur:'نمازِ وتر کے قنوت کے لیے ہاتھ اٹھائیں، اور اسے طول دیں۔ چالیس مومنین کا نام لے کر دعا کرنا مستحب ہے، زندہ ہوں یا مرحوم۔ ہر بار اللّٰھم اغفر ل کہہ کر ایک نام لیں۔',
  hi:'नमाज़े वित्र के क़ुनूत के लिए हाथ उठाएँ, और इसे तूल दें। चालीस मोमिनीन का नाम लेकर दुआ करना मुस्तहब है, ज़िंदा हों या मरहूम। हर बार अल्लाहुम्मग़फ़िर लि कहकर एक नाम लें।'},
 q70:{s:'mustahab',t:['Qunut of Witr: istighfar 70 times','قنوتِ وتر: ستر مرتبہ استغفار'],a:'الِاسْتِغْفَار',
  en:'Then ask forgiveness seventy times. It is better to keep the left hand raised in dua, and to count with the right.',
  ur:'پھر ستر مرتبہ استغفار کریں۔ بہتر ہے کہ بایاں ہاتھ دعا کے لیے اٹھا رہے اور دائیں ہاتھ سے گنتی کریں۔',
  hi:'फिर सत्तर मर्तबा इस्तिग़फ़ार करें। बेहतर है कि बायाँ हाथ दुआ के लिए उठा रहे, और दाएँ हाथ से गिनती करें।'},
 q7:{s:'mustahab',t:['Qunut of Witr: seeking refuge, 7 times','قنوتِ وتر: سات مرتبہ پناہ'],a:'مَقَامُ الْعَائِذ',
  en:'Then say this seven times, as the Holy Prophet, peace be upon him and his family, used to say it.',
  ur:'پھر یہ ذکر سات مرتبہ کہیں، جیسے رسولِ خدا صلی اللہ علیہ وآلہ وسلم کہا کرتے تھے۔',
  hi:'फिर ये ज़िक्र सात मर्तबा कहें, जैसे रसूले ख़ुदा सल्लल्लाहु अलैहि व आलिही व सल्लम कहा करते थे।'},
 q300:{s:'mustahab',t:['Qunut of Witr: al-‘Afw 300 times','قنوتِ وتر: تین سو مرتبہ العفو'],a:'الْعَفْو',
  en:'It is reported that Imam Zayn al-Abidin, peace be upon him, would say al-Afw, pardon, three hundred times in the Witr. Then finish with this dua, and go to ruku.',
  ur:'روایت ہے کہ امام زین العابدین علیہ السلام نمازِ وتر میں تین سو مرتبہ العفو کہا کرتے تھے۔ پھر اس دعا پر قنوت ختم کریں اور رکوع میں جائیں۔',
  hi:'रिवायत है कि इमाम ज़ैनुल आबिदीन अलैहिस्सलाम नमाज़े वित्र में तीन सौ मर्तबा अल अफ़्व कहा करते थे। फिर इस दुआ पर क़ुनूत ख़त्म करें, और रुकू में जाएँ।'},
 // --- Pray with me
 'about-shab':{s:'mustahab',t:['Namaz-e-Shab','نمازِ شب'],a:'صَلَاةُ اللَّيْل',
  en:'Namaz-e-Shab, the night prayer, is eleven rakats. First come eight rakats of the Nafilah of the night, two by two. Then two rakats of Shaf, and last, one rakat of Witr. Its time is from midnight until dawn, and the closer to dawn, the better. If you cannot pray all of it, you may pray Shaf and Witr, or Witr alone.',
  ur:'نمازِ شب گیارہ رکعت ہے۔ پہلے آٹھ رکعت نافلۂ شب، دو دو کر کے۔ پھر دو رکعت نمازِ شفع، اور آخر میں ایک رکعت نمازِ وتر۔ اس کا وقت آدھی رات سے صبحِ صادق تک ہے، اور صبح کے جتنا قریب ہو اتنا بہتر ہے۔ اگر پوری نماز نہ پڑھ سکیں تو شفع اور وتر، یا صرف وتر بھی پڑھ سکتے ہیں۔',
  hi:'नमाज़े शब ग्यारह रकत है। पहले आठ रकत नाफ़िला ए शब, दो दो करके। फिर दो रकत नमाज़े शफ़ा, और आख़िर में एक रकत नमाज़े वित्र। इसका वक़्त आधी रात से सुबहे सादिक़ तक है, और सुबह के जितना क़रीब हो उतना बेहतर है। अगर पूरी नमाज़ न पढ़ सकें, तो शफ़ा और वित्र, या सिर्फ़ वित्र भी पढ़ सकते हैं।'},
 'about-wahshat':{s:'mustahab',t:['Namaz-e-Wahshat','نمازِ وحشت'],a:'صَلَاةُ الْوَحْشَة',
  en:'Namaz-e-Wahshat is a gift for someone who has died, on their first night in the grave. It is a mustahab namaz of two rakats. It may be prayed at any time on the night of the burial, and it is better after Isha. In the first rakat, after al-Fatiha, recite Ayat al-Kursi once. In the second, after al-Fatiha, recite Surah al-Qadr ten times. After salam, send its reward to their grave. If the burial is delayed, wait until the first night after the burial.',
  ur:'نمازِ وحشت مرحوم کے لیے ایک تحفہ ہے، ان کی قبر کی پہلی رات میں۔ یہ دو رکعت مستحب نماز ہے۔ دفن کی رات کسی بھی وقت پڑھی جا سکتی ہے، اور نمازِ عشاء کے بعد بہتر ہے۔ پہلی رکعت میں سورۂ حمد کے بعد ایک مرتبہ آیت الکرسی پڑھیں۔ دوسری رکعت میں سورۂ حمد کے بعد دس مرتبہ سورۂ قدر پڑھیں۔ سلام کے بعد اس کا ثواب ان کی قبر کو ہدیہ کریں۔ اگر دفن میں تاخیر ہو تو یہ نماز دفن کی پہلی رات تک مؤخر کریں۔',
  hi:'नमाज़े वहशत मरहूम के लिए एक तोहफ़ा है, उनकी क़ब्र की पहली रात में। ये दो रकत मुस्तहब नमाज़ है। दफ़्न की रात किसी भी वक़्त पढ़ी जा सकती है, और नमाज़े इशा के बाद बेहतर है। पहली रकत में सूरा ए हम्द के बाद एक मर्तबा आयतुल कुर्सी पढ़ें। दूसरी रकत में सूरा ए हम्द के बाद दस मर्तबा सूरा ए क़द्र पढ़ें। सलाम के बाद इसका सवाब उनकी क़ब्र को हदिया करें। अगर दफ़्न में ताख़ीर हो, तो ये नमाज़ दफ़्न की पहली रात तक मुअख़्ख़र करें।'},
 'about-fishar':{s:'mustahab',t:['Namaz-e-Fishar-e-Qabr','نمازِ فشارِ قبر'],a:'صَلَاةُ لَيْلَةِ الْجُمُعَة',
  en:'Namaz-e-Fishar-e-Qabr is a mustahab namaz of two rakats, prayed on Shab-e-Jumu‘ah, the night between Thursday and Friday. In each rakat, after Surah al-Fatiha, recite Surah az-Zilzal fifteen times. The rest is like the namaz of Fajr. Shaykh Abbas Qummi relates from the Holy Prophet, peace be upon him and his family, that whoever prays it is kept safe from the punishment of the grave, and from the terrors of the Day of Judgement.',
  ur:'نمازِ فشارِ قبر دو رکعت مستحب نماز ہے، جو شبِ جمعہ، یعنی جمعرات اور جمعہ کی درمیانی رات میں پڑھی جاتی ہے۔ ہر رکعت میں سورۂ حمد کے بعد سورۂ زلزال پندرہ مرتبہ پڑھیں۔ باقی نماز، نمازِ فجر کی طرح ہے۔ شیخ عباس قمیؒ نے رسولِ خدا صلی اللہ علیہ وآلہ وسلم سے نقل کیا ہے کہ جو یہ نماز پڑھے، وہ عذابِ قبر اور قیامت کے خوف سے محفوظ رہے گا۔',
  hi:'नमाज़े फ़िशारे क़ब्र दो रकत मुस्तहब नमाज़ है, जो शबे जुमा, यानी जुमेरात और जुमे की दरमियानी रात में पढ़ी जाती है। हर रकत में सूरा ए हम्द के बाद सूरा ए ज़िलज़ाल पंद्रह मर्तबा पढ़ें। बाक़ी नमाज़, नमाज़े फ़ज्र की तरह है। शैख़ अब्बास क़ुम्मी ने रसूले ख़ुदा सल्लल्लाहु अलैहि व आलिही व सल्लम से नक़्ल किया है, कि जो ये नमाज़ पढ़े, वो अज़ाबे क़ब्र और क़ियामत के ख़ौफ़ से महफ़ूज़ रहेगा।'},
 prep:{s:'wajib',t:['Before we begin','شروع کرنے سے پہلے'],a:'مُقَدِّمَات',
  en:'Before we begin, make sure that the time of this namaz has started, that you have wudu, that your body and clothes are pure, and that you are facing the qibla, with a turbah where your forehead will rest. This is your own namaz, not a congregation. Recite every word yourself, because a recording cannot recite for you.',
  ur:'شروع کرنے سے پہلے دیکھ لیں کہ اس نماز کا وقت ہو چکا ہے، آپ با وضو ہیں، بدن اور لباس پاک ہیں، آپ قبلہ رخ ہیں، اور پیشانی کی جگہ سجدہ گاہ رکھی ہے۔ یہ آپ کی اپنی فرادیٰ نماز ہے، جماعت نہیں۔ ہر لفظ خود پڑھیں، کیونکہ ریکارڈنگ آپ کی طرف سے قرأت نہیں کر سکتی۔',
  hi:'शुरू करने से पहले देख लें कि इस नमाज़ का वक़्त हो चुका है, आप बा वुज़ू हैं, बदन और लिबास पाक हैं, आप क़िबला रुख़ हैं, और पेशानी की जगह सजदा गाह रखी है। ये आपकी अपनी फ़ुरादा नमाज़ है, जमाअत नहीं। हर लफ़्ज़ ख़ुद पढ़ें, क्योंकि रिकॉर्डिंग आपकी तरफ़ से क़िरात नहीं कर सकती।'},
 'about-fajr':{s:'wajib',t:['How Fajr is prayed','نمازِ فجر کا طریقہ'],a:'صَلَاةُ الْفَجْر',
  en:'Fajr has two rakats. In both, recite Surah al-Fatiha and a second surah. Men recite them aloud. Qunut comes in the second rakat, before ruku. After the two sajdahs of the second rakat, sit for tashahhud and salam.',
  ur:'فجر کی دو رکعتیں ہیں۔ دونوں میں سورۂ حمد اور دوسرا سورہ پڑھیں۔ مرد بلند آواز سے پڑھیں۔ قنوت دوسری رکعت میں رکوع سے پہلے ہے۔ دوسری رکعت کے دونوں سجدوں کے بعد بیٹھ کر تشہد اور سلام پڑھیں۔',
  hi:'फ़ज्र की दो रकतें हैं। दोनों में सूरा ए हम्द और दूसरा सूरा पढ़ें। मर्द बुलंद आवाज़ से पढ़ें। क़ुनूत दूसरी रकत में रुकू से पहले है। दूसरी रकत के दोनों सजदों के बाद बैठकर तशह्हुद और सलाम पढ़ें।'},
 'about-zuhr':{s:'wajib',t:['How Zuhr is prayed','نمازِ ظہر کا طریقہ'],a:'صَلَاةُ الظُّهْر',
  en:'Zuhr has four rakats, and its recitation is quiet. In the first two, recite Surah al-Fatiha and a second surah. In the third and fourth, recite the tasbihat or Surah al-Fatiha. Qunut is in the second rakat. Sit for tashahhud after the second rakat, and again after the fourth, followed by salam.',
  ur:'ظہر کی چار رکعتیں ہیں، اور اس کی قرأت آہستہ ہے۔ پہلی دو میں سورۂ حمد اور دوسرا سورہ پڑھیں۔ تیسری اور چوتھی میں تسبیحات یا سورۂ حمد پڑھیں۔ قنوت دوسری رکعت میں ہے۔ تشہد دوسری رکعت کے بعد، اور پھر چوتھی رکعت کے بعد سلام کے ساتھ ہے۔',
  hi:'ज़ुहर की चार रकतें हैं, और उसकी क़िरात आहिस्ता है। पहली दो में सूरा ए हम्द और दूसरा सूरा पढ़ें। तीसरी और चौथी में तस्बीहात या सूरा ए हम्द पढ़ें। क़ुनूत दूसरी रकत में है। तशह्हुद दूसरी रकत के बाद, और फिर चौथी रकत के बाद सलाम के साथ है।'},
 'about-asr':{s:'wajib',t:['How Asr is prayed','نمازِ عصر کا طریقہ'],a:'صَلَاةُ الْعَصْر',
  en:'Asr has four rakats, and it is prayed just like Zuhr. The recitation is quiet. In the third and fourth rakats, recite the tasbihat or Surah al-Fatiha. Tashahhud comes after the second, and after the fourth, followed by salam.',
  ur:'عصر کی چار رکعتیں ہیں، اور یہ بالکل ظہر کی طرح پڑھی جاتی ہے۔ قرأت آہستہ ہے۔ تیسری اور چوتھی رکعت میں تسبیحات یا سورۂ حمد ہے۔ تشہد دوسری رکعت کے بعد، اور چوتھی کے بعد سلام کے ساتھ ہے۔',
  hi:'अस्र की चार रकतें हैं, और ये बिल्कुल ज़ुहर की तरह पढ़ी जाती है। क़िरात आहिस्ता है। तीसरी और चौथी रकत में तस्बीहात या सूरा ए हम्द है। तशह्हुद दूसरी रकत के बाद, और चौथी के बाद सलाम के साथ है।'},
 'about-maghrib':{s:'wajib',t:['How Maghrib is prayed','نمازِ مغرب کا طریقہ'],a:'صَلَاةُ الْمَغْرِب',
  en:'Maghrib has three rakats. In the first two, recite Surah al-Fatiha and a second surah. Men recite them aloud. In the third, quietly recite the tasbihat or Surah al-Fatiha. Sit for tashahhud after the second rakat, and again after the third, followed by salam.',
  ur:'مغرب کی تین رکعتیں ہیں۔ پہلی دو میں سورۂ حمد اور دوسرا سورہ پڑھیں، مرد بلند آواز سے پڑھیں۔ تیسری میں تسبیحات یا سورۂ حمد آہستہ پڑھیں۔ تشہد دوسری رکعت کے بعد، اور پھر تیسری کے بعد سلام کے ساتھ ہے۔',
  hi:'मग़रिब की तीन रकतें हैं। पहली दो में सूरा ए हम्द और दूसरा सूरा पढ़ें, मर्द बुलंद आवाज़ से पढ़ें। तीसरी में तस्बीहात या सूरा ए हम्द आहिस्ता पढ़ें। तशह्हुद दूसरी रकत के बाद, और फिर तीसरी के बाद सलाम के साथ है।'},
 'about-isha':{s:'wajib',t:['How Isha is prayed','نمازِ عشاء کا طریقہ'],a:'صَلَاةُ الْعِشَاء',
  en:'Isha has four rakats. In the first two, recite Surah al-Fatiha and a second surah. Men recite them aloud. In the third and fourth, quietly recite the tasbihat or Surah al-Fatiha. Sit for tashahhud after the second rakat, and again after the fourth, followed by salam.',
  ur:'عشاء کی چار رکعتیں ہیں۔ پہلی دو میں سورۂ حمد اور دوسرا سورہ پڑھیں، مرد بلند آواز سے پڑھیں۔ تیسری اور چوتھی میں تسبیحات یا سورۂ حمد آہستہ پڑھیں۔ تشہد دوسری رکعت کے بعد، اور پھر چوتھی کے بعد سلام کے ساتھ ہے۔',
  hi:'इशा की चार रकतें हैं। पहली दो में सूरा ए हम्द और दूसरा सूरा पढ़ें, मर्द बुलंद आवाज़ से पढ़ें। तीसरी और चौथी में तस्बीहात या सूरा ए हम्द आहिस्ता पढ़ें। तशह्हुद दूसरी रकत के बाद, और फिर चौथी के बाद सलाम के साथ है।'},
 ready:{s:'rukn',t:['Make your niyyah','نیت کیجیے'],a:'النِّيَّة',
  en:'Now stand, face the qibla, and make your intention for this namaz, for closeness to Allah. A soft tone will tell you when to move. Let us begin.',
  ur:'اب کھڑے ہو جائیں، قبلہ رخ ہوں، اور اس نماز کی نیت کریں، قربۃً الی اللہ۔ ایک ہلکی آواز بتائے گی کہ کب اگلی حالت میں جانا ہے۔ آئیے شروع کرتے ہیں۔',
  hi:'अब खड़े हो जाएँ, क़िबला रुख़ हों, और इस नमाज़ की नीयत करें, क़ुर्बतन इलल्लाह। एक हल्की आवाज़ बताएगी कि कब अगली हालत में जाना है। आइए शुरू करते हैं।'},
 dua:{s:'mustahab',t:['Your own dua','آپ کی اپنی دعا'],a:'الدُّعَاء',en:'This time is yours. Stay seated, raise your hands, and ask Allah for whatever is in your heart, in any language.',ur:'یہ وقت آپ کا ہے۔ بیٹھے رہیں، ہاتھ اٹھائیں، اور اللہ سے جو دل میں ہو، اپنی زبان میں مانگیں۔',
  hi:'ये वक़्त आपका है। बैठे रहें, हाथ उठाएँ, और अल्लाह से जो दिल में हो, अपनी ज़बान में माँगें।'},
 accepted:{s:'mustahab',t:['May Allah accept your namaz','اللہ آپ کی نماز قبول فرمائے'],a:'تَقَبَّلَ اللهُ',
  en:'May Allah accept your namaz.',ur:'اللہ آپ کی نماز قبول فرمائے۔',hi:'अल्लाह आपकी नमाज़ क़ुबूल फ़रमाए।'},
 // --- guide only
 arkan:{s:'rukn',t:['What is a rukn?','رکن کیا ہے؟'],a:'أَرْكَانُ الصَّلَاة',
  en:'Namaz has eleven wajib parts. Five of them are arkan, the pillars: the intention, the opening takbir, the standing at that takbir and just before ruku, the ruku, and the two sajdahs. If a rukn is left out, even by mistake, the namaz is void. If another wajib is missed by mistake, the namaz is not void.',
  ur:'نماز کے گیارہ واجبات ہیں۔ ان میں سے پانچ رکن ہیں: نیت، تکبیرۃ الاحرام، اس تکبیر کے وقت اور رکوع سے متصل قیام، رکوع، اور دو سجدے۔ اگر کوئی رکن چھوٹ جائے، چاہے بھولے سے، تو نماز باطل ہے۔ باقی واجبات بھولے سے چھوٹ جائیں تو نماز باطل نہیں ہوتی۔',
  hi:'नमाज़ के ग्यारह वाजिबात हैं। उनमें से पाँच रुक्न हैं: नीयत, तकबीरतुल एहराम, उस तकबीर के वक़्त और रुकू से मुत्तसिल क़ियाम, रुकू, और दो सजदे। अगर कोई रुक्न छूट जाए, चाहे भूले से, तो नमाज़ बातिल है। बाक़ी वाजिबात भूले से छूट जाएँ, तो नमाज़ बातिल नहीं होती।'},
 dhikr:{s:'wajib',t:['Dhikr','ذکر'],a:'الذِّكْر',
  en:'Dhikr is the remembrance of Allah in ruku and in sajdah. It is wajib, and it is said while the body is still.',
  ur:'ذکر یعنی رکوع اور سجدے میں اللہ کی یاد۔ یہ واجب ہے، اور بدن کے سکون کی حالت میں پڑھا جاتا ہے۔',
  hi:'ज़िक्र यानी रुकू और सजदे में अल्लाह की याद। ये वाजिब है, और बदन के सुकून की हालत में पढ़ा जाता है।'},
 tartib:{s:'wajib',t:['Tartib','ترتیب'],a:'التَّرْتِيب',
  en:'Tartib means order. Every part of the namaz must come in its own place, one after another. For example, the ruku comes before the sajdah.',
  ur:'ترتیب کا مطلب ہے کہ نماز کا ہر جز اپنی جگہ پر، یکے بعد دیگرے ادا ہو۔ مثلاً رکوع سجدے سے پہلے ہو۔',
  hi:'तरतीब का मतलब है कि नमाज़ का हर जुज़ अपनी जगह पर, यके बाद दीगरे अदा हो। मसलन रुकू सजदे से पहले हो।'},
 muwalat:{s:'wajib',t:['Muwalat','موالات'],a:'الْمُوَالَاة',
  en:'Muwalat means continuity. The parts of the namaz follow each other without a long gap, so that it remains one act of worship.',
  ur:'موالات کا مطلب ہے تسلسل۔ نماز کے اجزا لمبے وقفے کے بغیر، ایک کے بعد ایک ادا ہوں، تاکہ وہ ایک ہی عبادت رہے۔',
  hi:'मुवालात का मतलब है तसलसुल। नमाज़ के अज्ज़ा लंबे वक़्फ़े के बग़ैर, एक के बाद एक अदा हों, ताकि वो एक ही इबादत रहे।'}
}
export const GUIDE = [['niyyah',1],['qiyam',1],['takbir',1],['ruku',1],['sajdah',1],['hamd',0],['dhikr',0],['tashahhud',0],['salam',0],['tartib',0],['muwalat',0]]

export const PRAYERS = {
 fajr:{n:2,t:['Fajr','فجر'],loud:true}, zuhr:{n:4,t:['Zuhr','ظہر']}, asr:{n:4,t:['Asr','عصر']},
 maghrib:{n:3,t:['Maghrib','مغرب'],loud:true}, isha:{n:4,t:['Isha','عشاء'],loud:true},
 shab:{n:11,t:['Namaz-e-Shab','نمازِ شب'],nafl:true,plan:true,parts:true},
 fishar:{hint:['For yourself, on the night before Friday','اپنے لیے، شبِ جمعہ میں'],n:2,t:['Namaz-e-Fishar-e-Qabr','نمازِ فشارِ قبر'],nafl:true,plan:[['zilzal15','zilzal',15],['zilzal15','zilzal',15]]},
 wahshat:{hint:['For someone who has died, on the night of burial','مرحوم کے لیے، دفن کی رات'],n:2,t:['Namaz-e-Wahshat','نمازِ وحشت'],nafl:true,plan:[['kursi','kursi'],['qadr10','qadr',10]],gift:true}
}
const IQAMAH=[...['takbir','iqTawhid','iqRasul','iqAli','iqSalah','iqFalah','iqAmal','iqQad','takbir'].map(id=>({id,times:2,learn:1})),{id:'iqTahlil'}]
const HAMD=['h1','h2','h3','h4','h5','h6','h7']
export const SURAHS = {
 qadr:{n:97,t:['al-Qadr','سورۂ قدر'],a:'سُورَةُ الْقَدْر',l:['q1','q2','q3','q4','q5']}, ikhlas:{n:112,t:['al-Ikhlas','سورۂ اخلاص'],a:'سُورَةُ الْإِخْلَاص',l:['i1','i2','i3','i4']},
 kawthar:{n:108,t:['al-Kawthar','سورۂ کوثر'],a:'سُورَةُ الْكَوْثَر',l:['k1','k2','k3']}, asr:{n:103,t:['al-Asr','سورۂ عصر'],a:'سُورَةُ الْعَصْر',l:['a1','a2','a3']},
 nasr:{n:110,t:['an-Nasr','سورۂ نصر'],a:'سُورَةُ النَّصْر',l:['n1','n2','n3']}, falaq:{n:113,t:['al-Falaq','سورۂ فلق'],a:'سُورَةُ الْفَلَق',l:['f1','f2','f3','f4','f5']}, nas:{n:114,t:['an-Nas','سورۂ ناس'],a:'سُورَةُ النَّاس',l:['u1','u2','u3','u4','u5','u6']}
}
SURAHS.zilzal={n:99,t:['az-Zilzal','سورۂ زلزال'],a:'سُورَةُ الزَّلْزَلَة',l:['zl1','zl2','zl3','zl4','zl5','zl6','zl7','zl8']}
SURAHS.kafirun={n:109,t:['al-Kafirun','سورۂ کافرون'],a:'سُورَةُ الْكَافِرُون',l:['c1','c2','c3','c4','c5','c6']}
SURAHS.kursi={n:2,t:['Ayat al-Kursi','آیت الکرسی'],a:'آيَةُ الْكُرْسِيّ',verses:true,from:255,l:['ak1','ak2','ak3']}
// a daily namaz needs a whole surah, so Ayat al-Kursi is not offered there
export const WHOLE=Object.entries(SURAHS).filter(([,v])=>!v.verses).map(([k,v])=>[k,v.t])
export const FATIHA = {n:1,t:['al-Fatiha','سورۂ حمد'],a:'سُورَةُ الْفَاتِحَة',l:HAMD}
// The two Iranian qaris first. Word timings exist only for the last two.
export const QARIS = {
 parhizgar:{t:['Shahriar Parhizgar','شہریار پرہیزگار'],u:'https://everyayah.com/data/Parhizgar_48kbps/'}, mansoori:{t:['Karim Mansoori','کریم منصوری'],u:'https://everyayah.com/data/Karim_Mansoori_40kbps/'},
 husary:{t:['al-Husary · word by word','الحصری · لفظ بہ لفظ'],u:'https://everyayah.com/data/Husary_64kbps/',w:true}, minshawi:{t:['al-Minshawi · word by word','المنشاوی · لفظ بہ لفظ'],u:'https://verses.quran.com/Minshawi/Murattal/mp3/',w:true}
}
// Namaz-e-Shab is six namaz in a row, each with its own niyyah and salam
const LAYL=['Nafilah of the night','نافلۂ شب']
const pair=(k,a,b)=>({part:'all',n:2,name:LAYL.map((x,i)=>`${x} ${k}/4`),niyyah:'niyyahLayl',plan:[[['surahLayl',a]],[['surahLayl',b]]],qunut:['qunutLayl',['layl','salawat']]})
const SHAB=[pair(1,'ikhlas','kafirun'),pair(2,'ikhlas','ikhlas'),pair(3,'ikhlas','ikhlas'),pair(4,'ikhlas','ikhlas'),
 {part:'sw',n:2,name:['Shaf‘','شفع'],niyyah:'niyyahShaf',plan:[[['surahShaf','nas']],[['surahShaf','falaq']]],qunut:['qunutShaf',['layl','salawat']]},
 {part:'w',n:1,name:['Witr','وتر'],niyyah:'niyyahWitr',plan:[[['surahWitr','ikhlas',3],['surahWitr','falaq'],['surahWitr','nas']]],witr:true}]
export function buildSteps(prayer, first='qadr', second='ikhlas', {part='all',short=false,rest='tasbihat'}={}) {
  const P=PRAYERS[prayer], out=[]
  const units=prayer==='shab' ? SHAB.slice(part==='w'?5:part==='sw'?4:0) : [{n:P.n,plan:P.plan?.map(x=>[x])}]
  let base=0
  const total=units.reduce((a,u)=>a+u.n,0)
  units.forEach((U,ui)=>{
    const n=U.n, final=ui===units.length-1
    const add=(exp,r,pose,lines=[],x={})=>out.push({exp,rak:base+r,r,rn:n,unit:U.name,pose,lines:lines.map(l=>typeof l==='string'?{id:l}:l),...x})
    for (let r=1;r<=n;r++) {
      if (r===1) { if(!P.nafl) add('iqamah',1,'stand',IQAMAH,{view:'side'}); add(U.niyyah||'niyyah',1,'stand'); add('takbir',1,'takbir',['takbir'],{view:'front'}) }
      if (r<=2) {
        add('hamd',r,'stand',HAMD,{view:'front'})
        for (const [exp,key,rounds] of U.plan?U.plan[r-1]:[['surah',r===1?first:second]]) { const su=SURAHS[key]
          add(exp,r,'stand',su.verses?su.l:['h1',...su.l],{view:'side',name:exp.startsWith('surah')?su.t:null,rounds,open:key}) }
        if (r===2||U.witr) { add('tk',r,'takbir',['takbir'],{for:['before qunut','قنوت سے پہلے']})
          if (U.witr) { const c=(id,times)=>({id,times:short?1:times,learn:1})
            add('q40',r,'qunut',['salawat','mumin',{...c('forty',40),hush:true}],{view:'front'})
            add('q70',r,'qunut',[c('istighfar',70)],{view:'front'}); add('q7',r,'qunut',[c('maqam',7)],{view:'side'})
            add('q300',r,'qunut',[c('afw',300),'rabbi'],{view:'front'}) }
          else add(...(U.qunut?[U.qunut[0],r,'qunut',U.qunut[1]]:['qunut',r,'qunut',['qunutA','salawat']]),{view:'front'}) }
      } else if (rest==='hamd') add('hamd34',r,'stand',HAMD,{view:'front',open:'fatiha'})
      else add('tasbihat',r,'stand',[{id:'tasbihat',times:3}],{view:'front'})
      add('tk',r,'takbir',['takbir'],{for:['before ruku','رکوع سے پہلے']})
      add('qiyam',r,'stand')
      add('ruku',r,'ruku',['ruku'])
      add('rise',r,'stand',[{id:'samia',tag:'mustahab'}])
      add('tk',r,'takbir',['takbir'],{for:['before sajdah','سجدے سے پہلے']})
      add('sajdah',r,'sajdah',['sajdah'],{view:'low'})
      add('sit',r,'sit',[{id:'takbir',tag:'mustahab',pose:'sitTakbir'},{id:'istighfar',tag:'mustahab',pose:'sit'},{id:'takbir',tag:'mustahab',pose:'sitTakbir'}],{view:'sitfeet'})
      add('sajdah2',r,'sajdah',['sajdah'],{view:'side'})
      if (r===2 || r===n) add('tashahhud',r,'sit',['t1','t2','t3','salawat'],{view:'sitfeet'})
      else add('jalsa',r,'sit',[{id:'takbir',tag:'mustahab',pose:'sitTakbir'}],{view:'sitfeet'})
      if (r<n) add('getup',r,'stand',['hawl'],{during:true})
    }
    add('salam',n,'sit',['s1','s2','s3'],{view:'front'})
    if (final) {
      if (P.gift) add('hadiya',n,'sit',['hadiya'],{view:'front',after:true})
      add('after',n,'sit',[1,2,3].map(()=>({id:'takbir',pose:'sitTakbir'})),{view:'front',after:true})
      add('zahra',n,'sitTasbih',['z1','z2','z3',{id:'faraj',pose:'sit'}],{after:true,view:'beads'})
      add('shukr',n,'sajdah',[{id:'shukr',times:3}],{after:true,view:'low'})
    }
    base+=n
  })
  const seen=new Set()
  for (const s of out){ s.total=total; s.first=!seen.has(s.exp); seen.add(s.exp); s.lines=s.lines.map(l=>{const k=!seen.has('l:'+l.id); seen.add('l:'+l.id); return {...l,first:k}}) }
  return out
}
