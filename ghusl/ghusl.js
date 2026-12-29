{
const $=i=>document.getElementById(i);
// every text is [English, Urdu]
const KEY='jameatul-batool-language';
let L=0;try{L=localStorage.getItem(KEY)==='ur'?1:0}catch{}
const t=x=>Array.isArray(x)?x[L]:x;
const none=['Not needed after this ghusl.','اس غسل کے بعد وضو ضروری نہیں۔'], all=['Men and women','مرد اور عورت'], fem=['Women','عورت'];
const T=[
{id:'janabah',n:['Janabah','غسلِ جنابت'],ar:'غسل الجنابة',o:1,when:['After sexual intercourse or the discharge of semen.','ہمبستری یا منی خارج ہونے کے بعد۔'],who:all,wudu:none},
{id:'hayd',n:['Hayd (menstruation)','غسلِ حیض'],ar:'غسل الحيض',o:1,f:1,when:['Once menstrual bleeding has stopped, before namaz and other acts that need it.','جب حیض کا خون بند ہو جائے، نماز اور ان کاموں سے پہلے جن کے لیے غسل ضروری ہے۔'],who:fem,wudu:none},
{id:'nifas',n:['Nifas (after childbirth)','غسلِ نفاس'],ar:'غسل النفاس',o:1,f:1,when:['Once the bleeding that follows childbirth has ended.','جب ولادت کے بعد آنے والا خون بند ہو جائے۔'],who:fem,wudu:none},
{id:'istihadah',n:['Istihadah (irregular bleeding)','غسلِ استحاضہ'],ar:'غسل الاستحاضة',o:1,f:1,z:['For medium flow, now do wazu','استحاضۂ متوسطہ میں اب وضو کریں'],when:['By obligatory precaution. Slight flow: no ghusl. Medium: one a day, before the dawn namaz. Excessive: three a day, for fajr, for zuhr with asr, and for maghrib with isha.','احتیاطِ واجب کی بنا پر۔ قلیلہ: غسل نہیں۔ متوسطہ: دن میں ایک غسل، نمازِ فجر سے پہلے۔ کثیرہ: دن میں تین غسل، ایک فجر کے لیے، ایک ظہر و عصر کے لیے، اور ایک مغرب و عشاء کے لیے۔'],who:fem,wudu:['Slight flow: no ghusl, but wazu for each namaz. Medium flow: wazu for each namaz, and when you do the ghusl, do wazu after it. Excessive flow: the ghusl is enough.','قلیلہ: غسل نہیں، مگر ہر نماز کے لیے وضو۔ متوسطہ: ہر نماز کے لیے وضو، اور غسل کرنا ہو تو وضو غسل کے بعد۔ کثیرہ: غسل ہی کافی ہے۔'],fin:['Medium flow: do wazu next. Excessive flow: the ghusl is enough.','متوسطہ: اب وضو بھی کریں۔ کثیرہ: غسل ہی کافی ہے۔']},
{id:'mass',n:['Touching the deceased','غسلِ مسِّ میت'],ar:'غسل مسّ الميّت',o:1,when:['After touching a body that has turned cold and has not yet been given all three of its washes.','ایسی میت کو چھونے کے بعد جو ٹھنڈی ہو چکی ہو اور جس کے تینوں غسل ابھی مکمل نہ ہوئے ہوں۔'],who:all,wudu:none},
{id:'mayyit',n:['Washing the deceased','غسلِ میت'],ar:'غسل الميّت',o:1,d:1,when:['Before shrouding and burial. It is a shared duty: once someone does it, others are relieved.','کفن اور دفن سے پہلے۔ یہ واجبِ کفائی ہے: کوئی ایک انجام دے دے تو باقی سب سے ساقط ہو جاتا ہے۔'],who:['Given by someone of the same sex. Spouses may wash each other. Other close relatives do so, by precaution, only if nobody of the same sex can.','مرد کو مرد اور عورت کو عورت غسل دے۔ میاں بیوی ایک دوسرے کو غسل دے سکتے ہیں۔ دوسرے محرم، احتیاط کی بنا پر، صرف اس وقت غسل دیں جب ہم جنس موجود نہ ہو۔'],wudu:['Does not apply.','یہاں وضو کا سوال نہیں۔'],x:['Keep the private parts covered. For someone who died in ihram, camphor is normally left out. Ask a scholar in that case.','شرمگاہ ڈھکی رہے۔ جو شخص احرام میں فوت ہوا ہو اس کے غسل میں عام طور پر کافور نہیں ملایا جاتا۔ ایسی صورت میں عالم سے پوچھیں۔']},
{id:'nadhr',n:['By vow (nadhr)','نذر کا غسل'],ar:'غسل النذر',o:1,when:['When you have made a valid vow to perform a ghusl.','جب آپ نے غسل کرنے کی صحیح نذر کی ہو۔'],who:all,wudu:['Depends on which ghusl you vowed.','اس پر منحصر ہے کہ کس غسل کی نذر کی ہے۔']},
{id:'friday',n:['Friday','غسلِ جمعہ'],ar:'غسل الجمعة',when:['From the dawn namaz to sunset on Friday, best near noon. If missed, make it up before sunset on Saturday.','جمعہ کو فجر سے غروب تک، اور ظہر کے قریب بہتر ہے۔ رہ جائے تو ہفتے کے غروب تک قضا کر سکتے ہیں۔'],who:all,wudu:none},
{id:'eid',n:['Eid al-Fitr and al-Adha','غسلِ عیدین'],ar:'غسل العيدين',when:['From dawn to sunset on the day, best before the Eid namaz.','عید کے دن فجر سے غروب تک، اور نمازِ عید سے پہلے بہتر ہے۔'],who:all,wudu:none},
{id:'ramadan',n:['Nights of Ramadan','رمضان کی راتیں'],ar:'غسل ليالي رمضان',when:['The nights of the 1st, 17th, 19th, 21st, 23rd and 24th.','پہلی، سترہویں، انیسویں، اکیسویں، تئیسویں اور چوبیسویں رات۔'],who:all,wudu:none},
{id:'ihram',n:['Ihram','غسلِ احرام'],ar:'غسل الإحرام',when:['Before entering ihram for hajj or umrah. Once in ihram, immersion is not allowed.','حج یا عمرے کا احرام باندھنے سے پہلے۔ احرام کی حالت میں ارتماسی غسل جائز نہیں۔'],who:all,wudu:none},
{id:'haram',n:['Mecca and Medina','مکہ اور مدینہ'],ar:'غسل دخول الحرم',when:['For entering the sacred precinct, the city of Mecca or Medina, and for visiting the Kaaba.','حرم، مکہ یا مدینہ میں داخل ہونے اور کعبے کی زیارت کے لیے۔'],who:all,wudu:none,noImm:1},
{id:'arafah',n:['8th and 9th Dhu al-Hijjah','آٹھ اور نو ذی الحجہ'],ar:'غسل التروية وعرفة',when:['On each of the two days. On the 9th it is best around noon.','ان دونوں دنوں میں۔ نو تاریخ کو ظہر کے وقت بہتر ہے۔'],who:all,wudu:none},
{id:'ziyarah',n:['Ziyarah','غسلِ زیارت'],ar:'غسل الزيارة',z:['Now do wazu','اب وضو کریں'],when:["For visiting the Infallibles, near or far. Done in the hope that it is desired (raja').",'معصومین علیہم السلام کی زیارت کے لیے، قریب سے ہو یا دور سے۔ یہ غسل رجاء کی نیت سے کیا جاتا ہے۔'],who:all,wudu:["Yes, do wazu as well. A ghusl done as raja' does not replace it.",'جی ہاں، وضو بھی کریں۔ رجاء کی نیت والا غسل وضو کی جگہ نہیں لیتا۔']},
{id:'wazu',n:['Wazu steps','وضو کا طریقہ'],ar:'الوضوء',a:1,when:['Before namaz, if you do not already have wazu or a ghusl that replaces it.','نماز سے پہلے، اگر پہلے سے وضو نہ ہو اور ایسا غسل بھی نہ کیا ہو جو وضو کی جگہ کافی ہو۔'],who:['Men and women. The wajib acts are the same. A woman uncovers for wazu only where no non-mahram man can see.','مرد اور عورت۔ واجبات دونوں کے ایک ہیں۔ عورت وضو کے لیے وہیں بازو، بال اور پاؤں کھولے جہاں کوئی نامحرم نہ دیکھے۔'],x:['Never wash the face or arms upward. Do not wash a third time. Use no new water for masah.','چہرہ اور بازو نیچے سے اوپر نہ دھوئیں۔ تیسری بار نہ دھوئیں۔ مسح کے لیے نیا پانی نہ لیں۔']}
];
const W={pure:'#2a9fd0',sidr:'#5f9440',camphor:'#eef4ff'};
const wazu=()=>[
 {k:'intent',z:1,t:['Wazu: niyyah','وضو: نیت'],c:['In your heart, intend wazu for closeness to Allah. It does not have to be spoken.','دل میں اللہ کی قربت کے لیے وضو کا ارادہ کریں۔ زبان سے کہنا ضروری نہیں۔'],s:5},
 {k:'zface',z:1,t:['Wash the face','چہرہ دھوئیں'],c:['From the hairline down to the chin, and as wide as your hand spans from thumb to middle finger. Never upward. Once is wajib, a second time is mustahab.','پیشانی پر بال اگنے کی جگہ سے ٹھوڑی تک، اور چوڑائی میں انگوٹھے سے درمیانی انگلی تک۔ نیچے سے اوپر نہیں۔ ایک بار واجب، دوسری بار مستحب ہے۔'],s:7},
 {k:'zright',z:1,t:['Wash the right arm','دایاں بازو دھوئیں'],c:['With the left hand, from a little above the elbow down to the fingertips, on every side. Never upward.','بائیں ہاتھ سے، کہنی کے تھوڑا اوپر سے انگلیوں کے سروں تک، ہر طرف سے۔ نیچے سے اوپر نہیں۔'],s:7},
 {k:'zleft',z:1,t:['Wash the left arm','بایاں بازو دھوئیں'],c:['The same way, with the right hand. After this take no new water: the wetness on your hands is for masah.','اسی طرح دائیں ہاتھ سے۔ اس کے بعد نیا پانی نہ لیں: ہاتھوں کی بچی ہوئی تری سے مسح کرنا ہے۔'],s:7},
 {k:'zhead',z:1,t:['Masah of the head','سر کا مسح'],c:['With the wetness on your right hand, wipe the front quarter of the head toward the hairline. Wipe the hair or skin, not a scarf or cap.','دائیں ہاتھ کی تری سے سر کے اگلے چوتھائی حصے پر پیشانی کی طرف مسح کریں۔ مسح بالوں یا جلد پر ہو، اسکارف یا ٹوپی پر نہیں۔'],s:7},
 {k:'zfr',z:1,t:['Masah of the right foot','دائیں پاؤں کا مسح'],c:['With the right hand, wipe the top of the right foot from the toes to the ankle. The foot must be bare and dry.','دائیں ہاتھ سے دائیں پاؤں کے اوپر، انگلیوں کے سروں سے ٹخنے تک مسح کریں۔ پاؤں ننگا اور خشک ہو۔'],s:6},
 {k:'zfl',z:1,t:['Masah of the left foot','بائیں پاؤں کا مسح'],c:['Then the left foot with the left hand, from the toes to the ankle.','پھر بائیں ہاتھ سے بائیں پاؤں کا مسح، انگلیوں سے ٹخنے تک۔'],s:6},
 {k:'zdone',z:1,t:['Wazu is complete','وضو مکمل ہوا'],c:['You can pray with it until something breaks it.','جب تک یہ ٹوٹے نہیں، اس سے نماز پڑھ سکتے ہیں۔'],s:5}];
let ty=T[0],who='b',mode='s',st=[],i=0,p=0,play=!matchMedia('(prefers-reduced-motion:reduce)').matches,last=0,flow=0,zoom=null,cam={k:.92,x:0,y:174,cy:310},wasZ=null;

function steps(){
 if(ty.a)return [{k:'prep',z:1,t:['Get ready','تیاری'],c:['Use pure water that is yours to use. Take off nail polish, a tight ring or anything that blocks water. Roll your sleeves above the elbows, and keep your head and feet dry.','پانی پاک ہو اور اس کے استعمال کی اجازت ہو۔ نیل پالش، تنگ انگوٹھی یا پانی روکنے والی ہر چیز اتار دیں۔ آستینیں کہنیوں سے اوپر چڑھا لیں، اور سر اور پاؤں خشک رکھیں۔'],s:7},
  {k:'zpre',z:1,t:['Hands, mouth and nose (mustahab)','ہاتھ، کلی اور ناک (مستحب)'],c:['Wash both hands to the wrists, then rinse the mouth and the nose, best three times each.','دونوں ہاتھ کلائیوں تک دھوئیں، پھر کلی کریں اور ناک میں پانی ڈالیں۔ کلی اور ناک میں پانی تین تین بار بہتر ہے۔'],s:6},...wazu()];
 if(ty.d){
  const a=[{k:'prep',t:['Cover and clean','ڈھانپیں اور پاک کریں'],c:['Lay the body down with the private parts covered. Remove any impurity from each part before washing it.','میت کو لٹائیں اور شرمگاہ ڈھانپ دیں۔ ہر حصے کو غسل دینے سے پہلے اس سے نجاست دور کریں۔'],s:5},
   {k:'intent',t:['The washer makes the intention','غسل دینے والا نیت کرے'],c:['To wash this person in obedience to Allah.','اللہ کے حکم کی اطاعت میں اس میت کو غسل دینے کی نیت۔'],s:5}];
  for(const [w,n,x] of [['sidr',['First wash: sidr water','پہلا غسل: بیری کا پانی'],['Water with a little ground lote tree (sidr) leaf mixed in.','پانی جس میں تھوڑے سے بیری کے پتے ملے ہوں۔']],['camphor',['Second wash: camphor water','دوسرا غسل: کافور کا پانی'],['Water with a little camphor mixed in.','پانی جس میں تھوڑا سا کافور ملا ہو۔']],['pure',['Third wash: pure water','تیسرا غسل: خالص پانی'],['Plain water, with nothing added.','سادہ پانی، جس میں کچھ نہ ملا ہو۔']]])
   a.push({k:'head',w,t:[n[0]+', head and neck',n[1]+'، سر اور گردن'],c:[x[0]+' Begin with the head and neck.',x[1]+' سر اور گردن سے شروع کریں۔'],s:4},{k:'right',w,t:[n[0]+', right side',n[1]+'، دایاں حصہ'],c:['Then the whole right side, from neck to foot.','پھر پورا دایاں حصہ، گردن سے پاؤں تک۔'],s:4},{k:'left',w,t:[n[0]+', left side',n[1]+'، بایاں حصہ'],c:['Then the whole left side.','پھر پورا بایاں حصہ۔'],s:4});
  a.push({k:'done',w:'pure',t:['The washing is complete','غسل مکمل ہوا'],c:['Camphor is then applied to the places of prostration, and the body is shrouded.','اس کے بعد سجدے کے اعضاء پر کافور لگایا جاتا ہے (حنوط) اور کفن دیا جاتا ہے۔'],s:5});return a}
 const a=[{k:'prep',t:['Clear anything that blocks water','پانی روکنے والی چیزیں ہٹائیں'],c:['Remove nail polish, glue, thick cream and the like, so water can reach the skin.','نیل پالش، گوند، گاڑھی کریم اور ایسی چیزیں ہٹا دیں تاکہ پانی جلد تک پہنچے۔'],s:5},
  {k:'intent',t:['Make the intention','نیت کریں'],c:['In your heart, for closeness to Allah. Saying it aloud is not needed.','دل میں، اللہ کی قربت کے لیے۔ زبان سے کہنا ضروری نہیں۔'],s:5}];
 if(mode=='i')a.push({k:'dip',t:['Go fully under the water','پورا بدن پانی میں ڈبوئیں'],c:['With the intention, let the water cover the whole body at once, hair and soles included.','غسل کی نیت سے ایک ہی بار میں پورا بدن پانی میں لے جائیں، بال اور تلوے بھی۔'],s:7});
 else a.push({k:'head',w:'pure',t:['Wash the head and neck','سر اور گردن دھوئیں'],c:['All of it: scalp, face, outer ears and neck.','پورا سر، چہرہ، کانوں کا بیرونی حصہ اور گردن۔'],s:6},{k:'right',w:'pure',t:['Wash the right side','دایاں حصہ دھوئیں'],c:['From the neck down to the sole of the foot, front and back. Right before left is better, not required.','گردن سے پاؤں کے تلوے تک، آگے اور پیچھے۔ دائیں کو بائیں سے پہلے دھونا بہتر ہے، لازم نہیں۔'],s:6},{k:'left',w:'pure',t:['Wash the left side','بایاں حصہ دھوئیں'],c:['The same on the left. Overlap the middle a little so nothing is missed.','بائیں طرف بھی اسی طرح۔ درمیان کا تھوڑا حصہ دوبارہ دھو لیں تاکہ کچھ رہ نہ جائے۔'],s:6});
 a.push({k:'done',w:'pure',t:['Ghusl is complete','غسل مکمل ہوا'],c:ty.fin||(ty.wudu==none?['You can pray with this ghusl, without wazu.','آپ اس غسل سے وضو کے بغیر نماز پڑھ سکتے ہیں۔']:ty.wudu),s:5});
 return ty.z?a.concat(wazu()):a}

// one figure, facing the viewer: its right side is on the viewer's left. z = ready for wazu
const S='#b97f58';
function shapes(g,z){
 return g=='m'?`<g stroke-linecap="round"><path data-s d="M-20 250L-22 340M20 250L22 340" stroke="${S}" stroke-width="27"/><path data-s d="M-44 104L-60 212M44 104L60 212" stroke="${S}" stroke-width="22"/></g>
 <ellipse cx="-26" cy="351" rx="19" ry="9" fill="${S}"/><ellipse cx="26" cy="351" rx="19" ry="9" fill="${S}"/>
 <path d="M-11 52H11V88H-11Z" fill="${S}"/><path d="M-13 79Q-50 82 -58 106L-64 148L-42 150L-48 280Q0 292 48 280L42 150L64 148L58 106Q50 82 13 79Q0 92 -13 79Z" fill="#f7f4ea"/>
 <ellipse cx="0" cy="36" rx="25" ry="30" fill="${S}"/><path d="M-26 36C-32 -4 32 -4 26 36Q20 16 0 17Q-20 16 -26 36Z" fill="#2c211d"/><path d="M-25 40Q-22 72 0 72Q22 72 25 40Q18 54 0 53Q-18 54 -25 40Z" fill="#2c211d"/>`
 :`${z?`<path data-s d="M-20 300L-22 340M20 300L22 340" stroke="${S}" stroke-width="24" stroke-linecap="round"/><path data-s d="M-50 150L-60 212M50 150L60 212" stroke="${S}" stroke-width="20" stroke-linecap="round"/>`:''}
 <ellipse cx="${z?-26:-20}" cy="352" rx="${z?19:17}" ry="${z?9:8}" fill="${S}"/><ellipse cx="${z?26:20}" cy="352" rx="${z?19:17}" ry="${z?9:8}" fill="${S}"/>
 ${z?'':`<circle cx="-62" cy="220" r="10" fill="${S}"/><circle cx="62" cy="220" r="10" fill="${S}"/>`}
 <path data-s d="${z?'M-42 106L-49 146M42 106L49 146':'M-42 106L-60 204M42 106L60 204'}" stroke="#8d2440" stroke-width="27" stroke-linecap="${z?'butt':'round'}"/>
 <path d="${z?'M-14 76Q-48 82 -54 106L-46 190L-58 322Q0 334 58 322L46 190L54 106Q48 82 14 76Z':'M-14 76Q-48 82 -54 106L-46 190L-64 344Q0 358 64 344L46 190L54 106Q48 82 14 76Z'}" fill="#a52c4a"/>
 <path d="M0 3C34 3 35 34 33 54C36 74 40 84 0 88C-40 84 -36 74 -33 54C-35 34 -34 3 0 3Z" fill="#f1dfe0"/>${z?'<path d="M-21 38C-24 4 24 4 21 38Z" fill="#2c211d"/>':''}<ellipse cx="0" cy="${z?43:40}" rx="20" ry="${z?22:24}" fill="${S}"/>`}
// the parts that wazu washes (water) or wipes (masah)
const parts=g=>`<g class="zp" data-k="zface"><ellipse cx="0" cy="${g=='m'?45:43}" rx="${g=='m'?22:20}" ry="${g=='m'?27:22}"/></g>
 <g class="zp" data-k="zright"><path data-s d="M-52 154L-60 212" stroke-width="22" stroke-linecap="round"/></g><g class="zp" data-k="zleft"><path data-s d="M52 154L60 212" stroke-width="22" stroke-linecap="round"/></g>
 <g class="zp" data-k="zhead"><path transform="translate(0 ${g=='m'?0:9})" d="M-9 8Q0 6 9 8L10 20H-10Z"/></g>
 <g class="zp" data-k="zfr"><path d="M-33 330H-17L-14 354Q-26 362 -38 354Z"/></g><g class="zp" data-k="zfl"><path d="M33 330H17L14 354Q26 362 38 354Z"/></g>`;
// y range covered, direction, camera focus, hand x
const ZP={zface:{a:16,b:74,f:[0,50],k:2.1,x:0},zright:{a:140,b:226,f:[-16,175],k:1.6,cy:335,x:-56},zleft:{a:140,b:226,f:[16,175],k:1.6,cy:335,x:56},zhead:{a:4,b:30,f:[0,50],k:2.1,x:0},zfr:{a:363,b:328,f:[0,318],k:1.9,x:-26,up:1},zfl:{a:363,b:328,f:[0,318],k:1.9,x:26,up:1}};
const order=Object.keys(ZP);

const list=()=>ty.f?['f']:who=='b'?['m','f']:[who];
function build(){
 const z=!!st[i].z,F=list(),two=F.length>1,im=mode=='i'&&!ty.d&&!z;wasZ=z;
 const cx=k=>two?(z?165+k*310:190+k*260):320;
 const pos=k=>ty.d?`translate(75 ${two?150+k*215:260}) rotate(-90)`:`translate(${cx(k)} 150) scale(.92)`;
 $('svg').innerHTML=`<style>.wet *{fill:var(--c)}.wet [data-s]{fill:none;stroke:var(--c)}.zp *{fill:#2a9fd0}.zp [data-s]{fill:none;stroke:#2a9fd0}text{font:600 22px "Noto Sans",sans-serif;fill:#0b2b30}html[lang=ur] text{font:700 25px "Amiri Local",serif}</style>
 <defs><pattern id="pt" width="64" height="64" patternUnits="userSpaceOnUse"><rect width="64" height="64" fill="#bfe6e3"/><path d="M32 8L39 25L56 32L39 39L32 56L25 39L8 32L25 25Z" fill="#a7dad7"/><path d="M0 0H64V64H0Z" fill="none" stroke="#d6f1ef" stroke-width="2"/></pattern>
 ${F.map((g,k)=>`<clipPath id="c${k}"><rect class="h" x="-90" y="0" width="180"/><rect class="r" x="-90" y="80" width="91"/><rect class="l" x="0" y="80" width="90"/></clipPath>${order.map(o=>`<clipPath id="z${k}${o}"><rect class="zc" data-k="${o}" x="-90" width="180"/></clipPath>`).join('')}`).join('')}</defs>
 <rect width="640" height="520" fill="url(#pt)"/>
 ${ty.d?F.map((g,k)=>`<rect x="45" y="${two?60+k*215:165}" width="430" height="${two?180:190}" rx="10" fill="#f4f1e8"/>`).join(''):im?'':`<path id="floor" d="M0 455H640V520H0Z" fill="#5fb0b2"/>`}
 ${F.map((g,k)=>`<g class="fig" data-x="${cx(k)}" transform="${pos(k)}"><g class="mv">${ty.d||im||z?'':'<ellipse class="pud" cy="356" ry="12" fill="#2a9fd0" opacity=".6"/>'}
 ${shapes(g,z)}${z?`<g opacity=".68">${parts(g).replace(/class="zp" data-k="(\w+)"/g,(m,o)=>`class="zp" data-k="${o}" clip-path="url(#z${k}${o})"`)}</g>
 <path class="pour" fill="none" stroke="#2a9fd0" stroke-width="7" stroke-linecap="round" stroke-dasharray="14 6"/>
 <g class="hand" fill="#d49b72" stroke="#7a4c30" stroke-width="1.2"><path d="M-9 -4Q-9 -13 0 -13Q9 -13 9 -4V8Q9 11 6.500 11Q4 11 4 8Q4 13 0 13Q-3 13 -3.500 8Q-4 11 -6.500 11Q-9 11 -9 8Z"/></g>`:`<g class="wet" opacity=".55" clip-path="url(#c${k})">${shapes(g)}</g>`}
 ${ty.d?'<path d="M-68 175H68V275H-68Z" fill="#fff" stroke="#c9d8d6" stroke-width="2"/>':''}
 <g class="spot" fill="#4a3b2e"><circle cx="-60" cy="206" r="6"/><circle cx="60" cy="206" r="6"/><circle cx="-24" cy="${g=='m'?320:352}" r="6"/></g>
 <g class="rip" fill="none" stroke-width="4"><circle/><circle/></g></g>
 <g class="jug"><path class="str" fill="none" stroke="#2a9fd0" stroke-width="13" stroke-linecap="round" stroke-dasharray="26 9"/><path d="M8 -88L62 -104Q80 -70 62 -50L30 -42Q14 -56 14 -70L-8 -74Z" fill="#a8672f"/><path d="M66 -96Q96 -92 70 -56" fill="none" stroke="#a8672f" stroke-width="7"/></g></g>`).join('')}
 ${im?`<path id="pool" fill="#2a9fd0" opacity=".62"/><path id="surf" fill="none" stroke="#fff" stroke-width="4" opacity=".8"/>`:''}
 ${ty.d?[['sidr',['Sidr','بیری']],['camphor',['Camphor','کافور']],['pure',['Pure','خالص']]].map(([w,n],k)=>`<g class="bowl" data-w="${w}" transform="translate(555 ${115+k*145})"><path d="M-50 0H50Q44 46 0 46Q-44 46 -50 0Z" fill="#a8672f"/><ellipse rx="50" ry="13" fill="${W[w]}" stroke="#a8672f" stroke-width="5"/><text y="74" text-anchor="middle">${t(n)}</text></g>`).join(''):''}
 <g id="lab"><rect x="${ty.d?70:140}" y="8" width="360" height="42" rx="21" fill="#fff"/><text id="lt" x="${ty.d?250:320}" y="37" text-anchor="middle"></text></g>`}

const LAB={intent:['“For closeness to Allah”','قربۃً الی اللہ'],head:['Head and neck','سر اور گردن'],right:["Figure's right side",'تصویر کا دایاں حصہ'],left:["Figure's left side",'تصویر کا بایاں حصہ'],dip:['Whole body under water','پورا بدن پانی میں'],
 zpre:['Mustahab','مستحب'],zface:['Hairline to chin','پیشانی سے ٹھوڑی تک'],zright:["Figure's right arm",'تصویر کا دایاں بازو'],zleft:["Figure's left arm",'تصویر کا بایاں بازو'],zhead:['Wipe, do not wash','مسح کریں، دھوئیں نہیں'],zfr:["Figure's right foot",'تصویر کا دایاں پاؤں'],zfl:["Figure's left foot",'تصویر کا بایاں پاؤں']};
const ease=x=>x<.5?2*x*x:1-2*(1-x)*(1-x);
function drawZ(s,q,dt){ // wazu: camera moves close to the part, a hand washes or wipes it
 const v=$('svg'),n=order.indexOf(s.k),Z=ZP[s.k],F=list().length>1;
 const to=Z?{k:Z.k,x:Z.f[0],y:Z.f[1],cy:Z.cy||285}:{k:.92,x:0,y:174,cy:310};
 const e=dt?1-Math.exp(-dt*5):1;for(const a in to)cam[a]+=(to[a]-cam[a])*e;
 const f=v.querySelector('#floor');if(f)f.setAttribute('opacity',Math.max(0,1-(cam.k-.92)*3));
 v.querySelectorAll('.fig').forEach(g=>g.setAttribute('transform',`translate(${+g.dataset.x-cam.x*cam.k} ${(cam.cy)-cam.y*cam.k}) scale(${cam.k})`));
 const r=Math.max(0,Math.min(1,(q-.12)/.8));
 v.querySelectorAll('.zc').forEach(c=>{const o=ZP[c.dataset.k],m=order.indexOf(c.dataset.k),am=s.k=='zdone'?1:n<0?0:m<n?1:m==n?r:0,h=Math.abs(o.b-o.a)*am;c.setAttribute('y',o.up?o.a-h:o.a);c.setAttribute('height',h)});
 v.querySelectorAll('.hand').forEach(h=>{h.setAttribute('opacity',Z?1:0);if(!Z)return;const y=Z.a+(Z.b-Z.a)*r;h.setAttribute('transform',`translate(${Z.x+(n==1?-4*r:n==2?4*r:0)} ${y+(Z.up?-9:-8)}) scale(${n==3?.75:.95})`)});
 v.querySelectorAll('.pour').forEach(w=>{const on=n>=0&&n<3&&r<.75;w.setAttribute('opacity',on?.9:0);if(on){w.setAttribute('d',`M${Z.x} ${Z.a-34}V${Z.a+4}`);w.setAttribute('stroke-dashoffset',-flow*50)}})}
function draw(dt=0){
 const s=st[i],q=ease(Math.min(1,p)),K=['head','right','left'];
 if(!!s.z!==wasZ){build();cam={k:.92,x:0,y:174,cy:310}}
 const im=mode=='i'&&!ty.d&&!s.z,v=$('svg');
 const cur=K.indexOf(s.k),amt=K.map((_,n)=>s.k=='done'?1:cur<0?0:n<cur?1:n==cur?q:0);
 const col=W[s.w||'pure'];
 if(s.z)drawZ(s,q,dt);
 let dy=0;if(im)dy=s.k=='dip'?200*Math.sin(Math.PI*Math.min(1,p)*.5):s.k=='done'?200*(1-q):0;
 v.querySelectorAll('.wet').forEach(e=>e.style.setProperty('--c',s.w=='camphor'?'#b9cdf5':col));
 v.querySelectorAll('.h').forEach(e=>e.setAttribute('height',80*amt[0]));
 v.querySelectorAll('.r').forEach(e=>e.setAttribute('height',285*amt[1]));
 v.querySelectorAll('.l').forEach(e=>e.setAttribute('height',285*amt[2]));
 v.querySelectorAll('.mv').forEach(e=>e.setAttribute('transform',`translate(0 ${dy})`));
 v.querySelectorAll('.pud').forEach(e=>e.setAttribute('rx',30+75*(amt[0]+amt[1]+amt[2])/3*(amt[0]>0)));
 v.querySelectorAll('.spot').forEach(e=>e.setAttribute('opacity',s.k=='prep'&&!ty.d?1-q:0));
 const pour=cur>=0&&!ty.d,x=[0,-52,52][cur]||0;
 v.querySelectorAll('.jug').forEach(e=>{e.setAttribute('opacity',pour?1:0);if(pour){e.setAttribute('transform',`translate(${x} ${cur?20:12})`);const c=e.querySelector('.str');c.setAttribute('d',`M-6 -70Q-2 -60 0 ${cur?72:0}`);c.setAttribute('stroke-dashoffset',-flow*90)}});
 v.querySelectorAll('.rip').forEach(e=>{const on=ty.d&&cur>=0;e.setAttribute('opacity',on?1:0);if(on)[...e.children].forEach((c,n)=>{const f=(flow*.9+n*.5)%1;c.setAttribute('cx',[0,-34,34][cur]);c.setAttribute('cy',cur?85+265*q:75*q);c.setAttribute('r',5+24*f);c.setAttribute('opacity',1-f);c.setAttribute('stroke',s.w=='camphor'?'#7f9fe0':col)})});
 v.querySelectorAll('.bowl').forEach(e=>e.setAttribute('opacity',cur<0||e.dataset.w==s.w?1:.35));
 if(im){let d='M0 300';for(let a=0;a<=640;a+=20)d+=`L${a} ${300+5*Math.sin(a/38+flow*2.4)}`;$('surf').setAttribute('d',d);$('pool').setAttribute('d',d+'V520H0Z')}
 const lab=LAB[s.k];$('lab').setAttribute('opacity',lab?1:0);$('lt').textContent=lab?t(lab):''}
function say(){const s=st[i];$('ct').textContent=t(s.t);$('cc').textContent=t(s.c);
 document.querySelectorAll('#steps button').forEach((b,n)=>n==i?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'))}
function go(n){i=(n+st.length)%st.length;p=play?0:1;say();draw()}
function press(){for(const [id,x] of [['who',ty.f?'f':who],['mode',ty.d||ty.a?'s':mode]])$(id).querySelectorAll('button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.v==x);b.disabled=id=='who'?!!ty.f&&b.dataset.v!='f':b.dataset.v=='i'&&!!(ty.d||ty.noImm)});
 $('mode').hidden=!!ty.a;$('mode').style.display=ty.a?'none':'';
 document.querySelectorAll('.pick button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id==ty.id));$('play').textContent=t(play?['Pause','روکیں']:['Play','چلائیں']);$('play').dataset.on=play}
function text(){ // everything on the page that depends on the language
 const h=document.documentElement;h.lang=L?'ur':'en';h.dir=L?'rtl':'ltr';document.title=t(['Learn Ghusl | Jameatul Batool','غسل سیکھیے | جامعۃ البتول']);
 $('lang').textContent=L?'English':'اردو';$('lang').style.fontFamily=L?'"Noto Sans",sans-serif':'"Nastaliq Local",serif';
 for(const [id,f] of [['ob',x=>x.o],['re',x=>!x.o&&!x.a],['wz',x=>x.a]])$(id).innerHTML=T.filter(f).map(x=>`<button data-id="${x.id}">${t(x.n)}</button>`).join('');
 $('nm').textContent=t(ty.n);$('ar').textContent=ty.ar;
 $('facts').innerHTML=[[['When','کب'],ty.when],[['Who','کس کے لیے'],ty.who],...(ty.wudu?[[['Do you still need wazu?','کیا وضو بھی کرنا ہوگا؟'],ty.wudu]]:[]),...(ty.a?[]:[[['Status','حکم'],ty.o?['Obligatory when its cause applies','سبب پیش آنے پر واجب']:['Recommended','مستحب']]]),...(ty.x?[[['Take care','احتیاط'],ty.x]]:[]),...(ty.d||ty.noImm?[[['Immersion','ارتماسی غسل'],ty.d?['Avoided, by obligatory precaution, when the body can be washed part by part.','احتیاطِ واجب یہ ہے کہ جب ترتیبی غسل ممکن ہو تو میت کو ارتماسی غسل نہ دیں۔']:['Not shown here, because a person already in ihram must not immerse.','یہاں نہیں دکھایا گیا، کیونکہ احرام کی حالت میں ارتماسی غسل جائز نہیں۔']]]:[])].map(([a,b])=>`<dt>${t(a)}</dt><dd>${t(b)}</dd>`).join('');
 let z=0;$('steps').innerHTML=st.map((s,n)=>`${s.z&&!z++&&ty.z?`<li class="sep">${t(ty.z)}</li>`:''}<li><button data-n="${n}"><b>${n+1}</b>${t(s.t)}</button></li>`).join('');
 press();say()}
function load(){if(ty.noImm)mode='s';st=steps();i=0;cam={k:.92,x:0,y:174,cy:310};text();build();go(0)}
$('lang').onclick=()=>{L=1-L;try{localStorage.setItem(KEY,L?'ur':'en')}catch{}text();build();draw()};
document.querySelector('.pick').onclick=e=>{const b=e.target.closest('button');if(b){ty=T.find(x=>x.id==b.dataset.id);load()}};
$('who').onclick=e=>{const b=e.target.closest('button');if(b){who=b.dataset.v;build();press();draw()}};
$('mode').onclick=e=>{const b=e.target.closest('button');if(b){mode=b.dataset.v;load()}};
$('steps').onclick=e=>{const b=e.target.closest('button');if(b)go(+b.dataset.n)};
$('prev').onclick=()=>go(i-1);$('next').onclick=()=>go(i+1);
$('play').onclick=()=>{play=!play;if(play&&p>=1)p=0;press()};
function tick(n){const d=Math.min(.1,(n-last)/1000);last=n;if(play){flow+=d;p+=d/st[i].s;if(p>=1.12)go(i+1);else draw(d)}requestAnimationFrame(tick)}
load();requestAnimationFrame(tick);
}
