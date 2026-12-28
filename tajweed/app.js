{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;

/* ---------- text helpers ---------- */
const hi = s => s.replace(/\[/g, "<i>").replace(/\]/g, "</i>");
const A = (s, c = "") => `<span class="a ${c}" lang="ar" dir="rtl">${hi(s)}</span>`;
const RUN = /[\[\]\u0600-\u06FF]*[\u0600-\u06FF][\[\]\u0600-\u06FF]*(?: [\[\]\u0600-\u06FF]*[\u0600-\u06FF][\[\]\u0600-\u06FF]*)*/g;
const T = s => tr(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(RUN, m => A(m));
const AT = s => /[A-Za-z]/.test(s) ? T(s) : A(s);
/* ---------- sound: each button plays its words from al-Husary's verse recordings ---------- */
const clean = s => s.replace(/[\[\]]/g, "").trim(), esc = s => s.replace(/"/g, "&quot;");
const ICON = `<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 6.5h3L9 3v12l-4-3.500H2z" fill="currentColor"/><path d="M11.500 6a4 4 0 010 6M13.500 3.800a7 7 0 010 10.400" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round"/></svg>`;
// Isolated letter sounds first, then the reciter's word clips. Everything here plays without the AI check.
const letterSound = s => typeof shortSounds !== "undefined" && shortSounds[s] ? [0, 0, 0, 0, 0, s, "short"] : null;
const has = s => letterSound(clean(s)) || AUD[clean(s)];
const ear = (s, label = "Hear it") => has(s) ? `<button class="ear" data-h="${esc(clean(s))}">${ICON}${tr(label)}</button>` : "";
const word = (v, big) => v[2] < 0 ? `<span class="chip">${A(v[5])}</span>` : `<button class="chip${big ? " wide" : ""}" data-v="${v.slice(0, 5).join()}" data-txt="${esc(v[5])}"${v[6] ? ` data-cut="${v[6]}"` : ""}>${A(v[5])}${ICON}</button>`;
// Single letters inside the lesson text can be tapped too. They play in the word shown in the bar.
const letterTap = m => m.split(" ").every(x => HEARD[x]) ? m.split(" ").map(x => `<button class="hear letter" data-letter="${x}" aria-label="${chooseText("Hear", "सुनें")} ${x}">${A(x)}</button>`).join(" ") : "";
const tap = m => letterTap(m) || m.split(" ، ").map(x => has(x) ? `<button class="hear" data-h="${esc(clean(x))}">${A(x)}${ICON}</button>` : A(x)).join(" ، ");
const TT = s => tr(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(RUN, tap);
let ctx = null, node = null, turn = 0, onHush = null; const bufs = {}, bar = $("#now");
const hush = (keepHindi = false) => { if(keepHindi !== true) $("#hindiAudio")?.pause(); turn++; if (node) { try { node.stop(); } catch {} node = null; } bar.hidden = true; onHush?.(); };
const clipId = v => v[6] || String(v[0]).padStart(3, "0") + String(v[1]).padStart(3, "0");
// Fetch only the verse that is needed (about 100 KB) rather than its whole bundle, and keep it for offline use.
const readVerse = async id => {
  const [file, at, size] = PACK[id], url = "audio/" + file + ".mp3", key = new URL(url + "?part=" + id, location.href).href;
  const box = await window.caches?.open("jb-tajweed-audio-v1").catch(() => null), hit = await box?.match(key).catch(() => null);
  if (hit) return hit.arrayBuffer();
  const r = await fetch(url, { headers: { Range: `bytes=${at}-${at + size - 1}` } }); if (!r.ok) throw Error("Audio unavailable");
  let b = await r.arrayBuffer(); if (r.status !== 206) b = b.slice(at, at + size); if (b.byteLength !== size) throw Error("Incomplete audio");
  box?.put(key, new Response(b.slice(0), { headers: { "Content-Type": "audio/mpeg" } })).catch(() => {}); return b;
};
const raw = {}, load = v => { const id = v[6] === "short" ? "short:" + v[5] : clipId(v); return raw[id] = raw[id] || (v[6] === "short" ? Promise.resolve(Uint8Array.from(atob(shortSounds[v[5]].split(",")[1]), c => c.charCodeAt(0)).buffer) : readVerse(id)).catch(e => { delete raw[id]; throw e; }); };
const warm = v => { if (v && !navigator.connection?.saveData) load(v).catch(() => {}); };
const play = async (v, preview=false, o={}) => {
  if (!preview) TajPractice.follow(v);
  hush(); const me = turn, [s, a, from, to, stops, txt] = v, short = v[6] === "short", id = short ? "short:" + txt : clipId(v), say = $("span", bar);
  bar.hidden = preview; say.textContent = chooseText("Loading the recitation…", "तिलावत लोड हो रही है…");
  try {
    // iPhone: play even when the ring switch is on silent. The recording window switches this back.
    try { if (navigator.audioSession) navigator.audioSession.type = $("#voiceDialog").open ? "auto" : "playback"; } catch {}
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state !== "running") ctx.resume().catch(() => {});
    bufs[id] = bufs[id] || load(v).then(b => new Promise((y, n) => ctx.decodeAudioData(b.slice(0), y, n)));
    const b = await bufs[id]; if (me !== turn) return;
    const t0 = Math.max(0, from / 1000 - .04), t1 = to ? Math.min(b.duration, to / 1000 + .05) : b.duration, g = ctx.createGain(), n = ctx.createBufferSource(), at = ctx.currentTime + .03;
    n.buffer = b; n.connect(g); g.connect(ctx.destination); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(1, at + .02); g.gain.setValueAtTime(1, at + t1 - t0 - .04); g.gain.linearRampToValueAtTime(0, at + t1 - t0);
    say.innerHTML = short ? `${A(txt)} ${chooseText("Letter sound", "हर्फ़ की आवाज़")}` : `${txt ? A(txt) + " " : ""}${chooseText("Al-Husary","अल-हुसरी")}, ${s}:${a}.${stops ? chooseText(" He stops here, so the last vowel changes."," यहाँ वक़्फ़ से आख़िरी हरकत बदलती है।") : ""}`; n.onended = () => { if (me === turn) { node = null; bar.hidden = true; o.done?.(); } }; node = n; n.start(at, t0, t1 - t0); o.start?.(t1 - t0);
  } catch { delete bufs[id]; if (me === turn && preview) throw Error("Audio unavailable"); if (me === turn) say.textContent = tr("The sound didn't load. Check your connection and tap again."); }
};
document.addEventListener("click", e => { const b = e.target.closest("[data-h],[data-v],[data-letter]"); if (!b) return; if (b.dataset.h) play(has(b.dataset.h)); else if (b.dataset.letter) play(HEARD[b.dataset.letter]); else { const [s, a, from, to, stops] = b.dataset.v.split(",").map(Number); play([s, a, from, to, stops, b.dataset.txt || "", b.dataset.cut]); } });
$("button", bar).onclick = hush;
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- progress: this browser at once, the signed-in viewer's private record when available ---------- */
const KEY = "tajweed-course-1";
let P = { r: 0, s: {} }, store = null, saving = false, again = false;
try { const v = JSON.parse(localStorage.getItem(KEY)); if (v && v.s) P = v; } catch {}
const merge = (a, b) => { if ((a.r || 0) !== (b.r || 0)) return (a.r || 0) > (b.r || 0) ? a : b; const s = { ...a.s }; for (const k in b.s) s[k] = Math.max(s[k] || 0, +b.s[k] || 0); return { r: a.r || 0, s }; };
const push = async () => { if (!store) return; if (saving) { again = true; return; } saving = true; try { await store.set({ r: P.r, s: { ...P.s } }); } catch {} saving = false; if (again) { again = false; push(); } };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch {} push(); };
const score = (k, v) => { if (v > (P.s[k] || 0)) { P.s[k] = v; save(); } };
const isDone = n => (P.s["l" + n] || 0) >= 4, doneCount = () => LESSONS.filter(l => isDone(l.n)).length;
(async () => {
  try {
    const [db, user] = await Promise.all([claude.use("db"), claude.use("user")]); if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    const d = db.doc("data/users/" + id + "/course"), snap = await d.get();
    if (snap.metadata && snap.metadata.fromCache && !snap.exists) return;
    const before = JSON.stringify(P); if (snap.exists) P = merge(P, snap.data()); store = d;
    if (JSON.stringify(P) !== before) { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch {} if (["", "#home"].includes(location.hash)) paintProgress(); }
    if (!snap.exists ? Object.keys(P.s).length : JSON.stringify(P) !== JSON.stringify(snap.data())) push();
  } catch {}
})();

/* ---------- the mouth figure ---------- */
// Tongue poses: tip, blade, middle, back, root, throat (x,y pairs)
const POSE = {
  rest: [142, 248, 172, 228, 226, 218, 290, 226, 328, 280, 332, 345], open: [142, 256, 172, 242, 226, 236, 288, 242, 326, 288, 332, 345],
  u: [152, 252, 180, 232, 232, 212, 296, 190, 330, 270, 332, 345], i: [142, 246, 168, 196, 218, 172, 284, 196, 326, 276, 332, 345],
  q: [150, 256, 182, 240, 246, 222, 316, 190, 334, 262, 334, 345], k: [148, 254, 180, 230, 236, 202, 288, 170, 328, 262, 332, 345], gh: [150, 254, 182, 238, 244, 220, 314, 201, 336, 266, 334, 345],
  j: [146, 240, 172, 188, 214, 157, 280, 192, 326, 276, 332, 345], sh: [146, 240, 172, 194, 214, 170, 280, 200, 326, 276, 332, 345],
  dd: [142, 212, 168, 184, 220, 184, 298, 184, 334, 266, 334, 345], l: [154, 174, 176, 206, 226, 216, 290, 226, 328, 280, 332, 345], n: [138, 194, 168, 200, 226, 214, 290, 226, 328, 280, 332, 345],
  r: [147, 184, 172, 206, 226, 220, 290, 222, 328, 280, 332, 345], t: [135, 202, 160, 186, 220, 206, 290, 224, 328, 280, 332, 345], tt: [135, 202, 160, 188, 226, 204, 298, 184, 334, 266, 334, 345],
  s: [136, 234, 160, 204, 220, 206, 290, 224, 328, 280, 332, 345], ss: [136, 234, 160, 208, 226, 206, 298, 184, 334, 266, 334, 345],
  th: [116, 235, 154, 224, 220, 214, 290, 224, 328, 280, 332, 345], zh: [116, 235, 154, 224, 226, 206, 298, 184, 334, 266, 334, 345],
  ain: [146, 252, 174, 236, 226, 228, 292, 236, 346, 296, 360, 335]
};
// Lips: gap between lips, push forward, lower lip back to teeth
const LIP = { open: [36, 0, 0], small: [27, 0, 0], shut: [15, 0, 0], near: [18, 0, 0], round: [23, -11, 0], teeth: [21, 0, 13] };
// letter: name, pose, lips, how air moves (stop | flow | nose), contact point, place, what to do, voice (1 buzz, 0 breath, null = not stated)
const L = {
  "ء": ["hamzah", "rest", "open", "stop", [364, 402], "Deepest part of the throat", "Close the vocal cords for a moment, then let go: the catch in 'uh-oh'.", null],
  "ه": ["ha", "rest", "open", "flow", [364, 402], "Deepest part of the throat", "Let out a plain, soft breath, like h in 'hat'.", 0],
  "ع": ["ʿayn", "ain", "open", "flow", [364, 330], "Middle of the throat", "Squeeze the middle of the throat and let your voice pass through. Don't close it fully.", 1],
  "ح": ["ḥa", "ain", "open", "flow", [364, 330], "Middle of the throat", "Same squeeze as ع, but only breath. Imagine fogging a mirror, with a tighter throat.", 0],
  "غ": ["ghayn", "gh", "open", "flow", [326, 194], "Top of the throat", "Let your voice ripple at the back of the mouth, like a light gargle.", 1],
  "خ": ["kha", "gh", "open", "flow", [326, 194], "Top of the throat", "Same place as غ, with breath only: ch in Scottish 'loch'.", 0],
  "ق": ["qaf", "q", "open", "stop", [320, 189], "Very back of the tongue", "Press the very back of the tongue up by the uvula, then release. It is deeper than k.", null],
  "ك": ["kaf", "k", "open", "stop", [290, 168], "Back of the tongue", "A light k, a little further forward than ق.", 0],
  "ج": ["jim", "j", "small", "stop", [214, 157], "Middle of the tongue", "Press the middle of the tongue to the roof of the mouth, then release: j in 'jam'.", 1],
  "ش": ["shin", "sh", "small", "flow", [214, 163], "Middle of the tongue", "Raise the middle of the tongue without touching, and let the breath spread: sh.", 0],
  "ي": ["ya", "sh", "small", "flow", [214, 163], "Middle of the tongue", "Raise the middle of the tongue: y in 'yes'.", 1],
  "ض": ["ḍad", "dd", "small", "flow", [250, 192], "Side of the tongue", "Press the side of the tongue along the upper back teeth, left or right, and lift the back of the tongue. The tip doesn't make the sound.", 1],
  "ل": ["lam", "l", "small", "flow", [154, 171], "Tip of the tongue", "Touch the tip to the palate just behind the gum. Air passes along the sides.", 1],
  "ن": ["noon", "n", "small", "nose", [138, 193], "Tip of the tongue, with the nose", "Hold the tip at the root of the upper front teeth and hum through the nose.", 1],
  "ر": ["ra", "r", "small", "flow", [147, 181], "Tip of the tongue", "Tap the tip very lightly on the gum. Don't let it roll many times.", 1],
  "ط": ["ṭa", "tt", "small", "stop", [135, 200], "Front of the tongue", "Like ت, but with the back of the tongue raised too. The sound is full and strong.", null],
  "د": ["dal", "t", "small", "stop", [135, 200], "Front of the tongue", "Same place as ت, with your voice: a light d against the teeth.", 1],
  "ت": ["ta", "t", "small", "stop", [135, 200], "Front of the tongue", "Touch the root of the upper front teeth: a light t, with the tongue low at the back.", 0],
  "ز": ["zay", "s", "small", "flow", [129, 235], "Tip of the tongue", "Tip by the edges of the front teeth, with a buzz: z.", 1],
  "س": ["sin", "s", "small", "flow", [129, 235], "Tip of the tongue", "Tip by the edges of the front teeth, with thin breath: s.", 0],
  "ص": ["ṣad", "ss", "small", "flow", [129, 235], "Tip of the tongue", "Start like س, then raise the back of the tongue to make it heavy.", 0],
  "ث": ["tha", "th", "small", "flow", [118, 231], "Tip of the tongue", "Touch the tip to the edge of the upper front teeth: th in 'think'.", 0],
  "ذ": ["dhal", "th", "small", "flow", [118, 231], "Tip of the tongue", "Same place as ث, with your voice: th in 'this'.", 1],
  "ظ": ["ẓa", "zh", "small", "flow", [118, 231], "Tip of the tongue", "Same place as ذ, with the back of the tongue raised to make it heavy.", 1],
  "ف": ["fa", "rest", "teeth", "flow", [110, 238], "Lips and teeth", "Rest the upper teeth on the inside of the lower lip and blow: f.", 0],
  "ب": ["ba", "rest", "shut", "stop", [84, 230], "Both lips", "Close both lips, then release with your voice: b.", 1],
  "م": ["mim", "rest", "shut", "nose", [84, 230], "Both lips, with the nose", "Close both lips and hum through the nose: m.", 1],
  "و": ["waw", "u", "round", "flow", [76, 232], "Both lips", "Round both lips and keep the teeth away: w, never v.", 1],
  "ـَا": ["long ā", "open", "open", "flow", null, "Open mouth", "Open the mouth and let the sound ride on air. Nothing touches.", 1],
  "ـُو": ["long ū", "u", "round", "flow", null, "Open mouth", "Round the lips and hold a steady ū. Nothing touches.", 1],
  "ـِي": ["long ī", "i", "small", "flow", null, "Open mouth", "Raise the tongue without touching and hold a steady ī.", 1]
};
const ORDER = "ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن و ه ي".split(" ").map(x => x === "ا" ? "ء" : x);
const HEAVY = "خصضغطقظ";
const curve = p => { // smooth line through the tongue points, then down and round the jaw
  const q = []; for (let i = 0; i < 12; i += 2) q.push([p[i], p[i + 1]]);
  let d = `M${q[0]}`; for (let i = 0; i < 5; i++) { const a = q[i - 1] || [q[0][0] - 4, q[0][1] + 12], b = q[i], c = q[i + 1], e = q[i + 2] || [332, 400]; d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c}`; }
  return d + `L322 400C300 350 250 322 200 312C162 304 142 284 ${q[0][0] - 3} ${q[0][1] + 9}Z`;
};
let live = new Set();
class Fig {
  constructor(el, small) {
    el.innerHTML = `<svg viewBox="0 0 470 440" role="img" aria-label="${tr("Side view of the mouth, nose and throat")}">
<path d="M150 0C122 34 118 62 120 92C108 128 74 150 60 170C54 186 76 194 100 196L96 214C78 220 78 236 96 238C80 246 82 262 102 268C106 284 92 292 92 314C94 350 130 362 176 366C220 372 246 390 250 440H470V0Z" fill="light-dark(#f0c3a4,#8a5b45)"/>
<path d="M88 184C120 182 124 128 170 112C230 94 330 100 368 150L392 200V440H336V350C340 300 346 250 326 192C300 160 262 152 215 152C160 152 134 172 126 204L112 206C110 196 100 190 88 184Z" fill="light-dark(#8c2f35,#4c171d)"/>
<path d="M96 226L126 206C134 172 160 152 215 152C262 152 300 160 326 192C350 236 346 300 336 352V404L322 400C300 350 250 322 200 316C160 308 134 296 128 268L98 240Z" fill="light-dark(#8c2f35,#4c171d)"/>
<path d="M100 190C112 200 120 208 130 208C136 178 162 158 215 157C262 156 300 164 326 190L334 182C304 146 262 138 215 138C156 138 122 156 100 190Z" fill="light-dark(#e79c8c,#a85c50)"/>
<path class="vel" fill="none" stroke="light-dark(#e79c8c,#a85c50)" stroke-width="13" stroke-linecap="round"/>
<path d="M113 204H129C130 218 126 230 120 236C114 230 112 216 113 204Z" fill="#fff" stroke="#7a9a9a"/>
<path class="ton" fill="light-dark(#e4707a,#c9535f)" stroke="light-dark(#a8323f,#ffb3b3)" stroke-width="2.5"/>
<path class="low" d="M114 274H130C130 260 128 248 122 242C116 248 113 262 114 274Z" fill="#fff" stroke="#7a9a9a"/>
<ellipse class="ul" rx="20" ry="10" fill="light-dark(#c4545a,#b04a52)"/><ellipse class="ll" rx="20" ry="11" fill="light-dark(#c4545a,#b04a52)"/>
<g class="vc" stroke="light-dark(#ffd9c9,#ffc4ae)" stroke-width="7" stroke-linecap="round"><line x1="338" y1="402" x2="357" y2="402"/><line x1="391" y1="402" x2="371" y2="402"/></g>
<path class="pm" d="M364 436V300C364 240 330 196 300 186C250 172 190 176 150 206L100 230L30 236" fill="none"/><path class="pn" d="M364 436V230C364 190 372 160 330 132C270 104 190 116 150 140L96 188L36 214" fill="none"/>
<g class="air" fill="light-dark(#fff,#d9ffff)" stroke="light-dark(#0a6a72,#0d4f56)" stroke-width="1.5">${"<circle r='5'/>".repeat(9)}</g>
<circle class="ring" fill="none" stroke="light-dark(#fff,#fff)" stroke-width="4"/><circle class="hit" r="11" fill="#ffe14d" stroke="#0c2b2f" stroke-width="3"/>
<g font-family="Readex Pro,sans-serif" font-size="${small ? 21 : 16}" fill="#fff"><text x="${small ? 196 : 212}" y="132" ${small ? 'opacity="0"' : ""}>${tr("Nose")}</text><text x="212" y="290">${tr("Tongue")}</text></g><g font-family="Readex Pro,sans-serif" font-size="${small ? 21 : 16}" fill="light-dark(#3b1d10,#fff)"><text x="402" y="336">${tr("Throat")}</text><text x="8" y="${small ? 132 : 140}">${tr("Teeth")}</text><path d="M50 ${small ? 140 : 146}L112 212" stroke="currentColor" fill="none" stroke-width="1.5"/></g>
<g transform="translate(50 372)"><circle r="46" fill="light-dark(#f0c3a4,#8a5b45)"/><ellipse class="fo" fill="light-dark(#c4545a,#b04a52)"/><ellipse class="fi" fill="light-dark(#5a1a20,#3a1015)"/><rect class="ft" fill="#fff" rx="2"/></g></svg>`;
    this.el = el; this.q = c => $("." + c, el); this.dots = $$(".air circle", el); this.pm = this.q("pm"); this.pn = this.q("pn"); this.lm = this.pm.getTotalLength(); this.ln = this.pn.getTotalLength(); this.slow = 1; this.k = "rest"; this.draw(0, 1);
  }
  show(k, o = {}) { this.k = k; this.o = o; this.t0 = 0; const [, pose, lip, air, hit] = L[k]; this.pose = POSE[o.pose || pose]; this.lip = LIP[o.lip || lip]; this.air = o.air || air; this.hit = o.hit === undefined ? hit : o.hit; this.voice = L[k][7]; this.play(o.loops || 3); }
  play(n = 3) { if (this.k === "rest") return; if (calm) { this.draw(1, .5); return; } this.n = n; this.t0 = 0; this.on = true; live.add(this); tick(); }
  step(now) { if (!this.el.isConnected) { live.delete(this); return; } if (!this.t0) this.t0 = now; const t = (now - this.t0) / (2600 * this.slow); if (t >= this.n) { live.delete(this); this.on = false; this.draw(1, .5); return; } const f = t % 1, e = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x); this.draw(e(f / .22) * (1 - e((f - .66) / (this.o.bounce ? .05 : .14))), f); }
  draw(m, f) {
    const R = POSE.rest, p = R.map((v, i) => v + ((this.pose || R)[i] - v) * m), O = LIP.small, l = O.map((v, i) => v + ((this.lip || O)[i] - v) * m), set = (e, a) => { for (const k in a) e.setAttribute(k, a[k]); };
    this.q("ton").setAttribute("d", curve(p));
    set(this.q("ul"), { cx: 90 + l[1], cy: 220 }); set(this.q("ll"), { cx: 92 + l[1] + l[2], cy: 220 + l[0] + (l[0] < 20 ? 2 : 0) }); this.q("low").setAttribute("transform", `translate(0 ${(l[0] - 27) * .35})`);
    const nose = this.air === "nose" ? 1 : 0; this.q("vel").setAttribute("d", `M326 188Q${346 - 4 * nose} ${184 + 14 * nose} ${370 - 32 * nose} ${190 + 38 * nose}`);
    const buzz = this.on && this.voice === 1 && f > .15 && f < .95 ? Math.sin(f * 260) * 3 : 0, stopG = this.k === "ء" && m > .6; const [a, b] = $$("line", this.q("vc")); a.setAttribute("x2", (stopG ? 364 : 357) + buzz); b.setAttribute("x2", (stopG ? 364 : 371) - buzz);
    const blocked = this.air === "stop"; this.dots.forEach((c, i) => {
      let u = -1; const s = i / this.dots.length; if (this.on) { if (blocked) { u = f < .66 ? Math.min(f * 1.4, 1) * s * this.reach() : this.reach() * s + (f - .66) * 3.2; } else if (f > .1) u = ((f * 1.8 + s) % 1); } else if (this.k !== "rest") u = blocked ? s * this.reach() : s;
      const path = nose ? this.pn : this.pm, len = nose ? this.ln : this.lm; if (u < 0 || u > 1) { c.style.opacity = 0; return; } const q = path.getPointAtLength(u * len); c.style.opacity = u > .92 ? (1 - u) * 12 : 1; c.setAttribute("cx", q.x); c.setAttribute("cy", q.y);
    });
    const h = this.q("hit"), r = this.q("ring"); if (this.hit && m > .02) { set(h, { cx: this.hit[0], cy: this.hit[1] }); h.style.opacity = m; } else h.style.opacity = 0;
    const pop = this.on && this.hit && this.o.bounce && f > .68 && f < .9 ? (f - .68) / .22 : -1; r.style.opacity = pop < 0 ? 0 : 1 - pop; if (pop >= 0) set(r, { cx: this.hit[0], cy: this.hit[1], r: 12 + pop * 46 });
    const g = Math.max(0, l[0] - 15), rd = -l[1]; set(this.q("fo"), { rx: 32 - rd * 1.3, ry: 10 + g * .75 + rd * .5 }); set(this.q("fi"), { rx: Math.max(3, 25 - rd * 1.5), ry: Math.max(1, g * .72) }); const tee = l[2] > 4; set(this.q("ft"), { x: -15, y: tee ? -7 : -g * .6, width: rd > 4 ? 0 : 30, height: tee ? 11 : Math.max(0, Math.min(7, g * .4)) });
  }
  reach() { if (!this.hit) return .9; const x = this.hit[0]; return x > 340 ? .07 : Math.min(.93, .33 + (330 - x) / 250 * .55); }
}
let raf = 0; const tick = () => { if (!raf) raf = requestAnimationFrame(function go(n) { live.forEach(f => f.step(n)); raf = live.size ? requestAnimationFrame(go) : 0; }); };
const feel = k => { const v = L[k][7]; return v === 1 ? chooseText(" <b>Check:</b> put your fingers on your throat and feel it buzz."," <b>जाँचें</b> गले पर उँगलियाँ रखकर कंपन महसूस करें।") : v === 0 ? chooseText(" <b>Check:</b> no buzz in the throat, only breath."," <b>जाँचें</b> गले में कंपन नहीं, सिर्फ़ साँस।") : ""; };
const describe = k => `<span class="hw"><button class="ear" data-letter="${k}">${ICON}${tr("Hear it in")} ${A(HEARD[k][5])}</button></span><b>${k in L && k.length < 2 ? A(k) + " " : A(k) + " "}${tr(L[k][0])}</b>. ${tr(L[k][5])}. ${tr(L[k][6])}${feel(k)}${HEAVY.includes(k) ? chooseText(" This is a heavy letter."," यह भारी हर्फ़ है।") : ""}`;
const speedBtns = () => `<div class="row speed" style="margin-top:10px"><button data-again>${tr("Play again")}</button><button data-slow aria-pressed="false">${tr("Slow motion")}</button></div>`;
const speed = (el, figs) => { $("[data-again]", el).onclick = () => figs().forEach(f => f.play()); const b = $("[data-slow]", el); b.onclick = () => { const s = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", s); figs().forEach(f => { f.slow = s ? 2.4 : 1; f.play(); }); }; };
const pick = (box, b) => $$("button", box).forEach(x => x.setAttribute("aria-pressed", x === b));

/* ---------- lesson widgets ---------- */
const W = {
  mouth(el, start = "ق") {
    el.innerHTML = `<div class="fig"></div>${speedBtns()}<div class="keys" role="group" aria-label="${tr("Choose a letter")}">${[...ORDER, "ـَا", "ـُو", "ـِي"].map(k => `<button data-k="${k}" lang="ar" aria-pressed="false" aria-label="${tr(L[k][0])}">${k}</button>`).join("")}</div><p class="say" aria-live="polite"></p>`;
    const f = new Fig($(".fig", el)), go = k => { const b = $(`[data-k="${k}"]`, el); pick($(".keys", el), b); $(".say", el).innerHTML = describe(k); f.show(k); }; speed(el, () => [f]);
    $(".keys", el).onclick = e => { const b = e.target.closest("button"); if (b) { go(b.dataset.k); play(HEARD[b.dataset.k]); } }; go(start);
  },
  compare(el, pairs) {
    el.innerHTML = `<div class="row seg">${pairs.map((p, i) => `<button data-i="${i}" aria-pressed="false">${A(p[0])} ${tr(p[2] || "and")} ${A(p[1])}</button>`).join("")}</div><div class="two" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:18px;margin-top:14px"><div><div class="f1"></div><p class="s1 small"></p></div><div><div class="f2"></div><p class="s2 small"></p></div></div>${speedBtns()}`;
    const a = new Fig($(".f1", el), 1), b = new Fig($(".f2", el), 1), go = i => { const p = pairs[i]; pick($(".seg", el), $(`[data-i="${i}"]`, el)); a.show(p[0]); b.show(p[1]); $(".s1", el).innerHTML = p[3] ? p[3] : describe(p[0]); $(".s2", el).innerHTML = describe(p[1]); }; speed(el, () => [a, b]);
    $(".seg", el).onclick = e => { const t = e.target.closest("button"); if (t) go(+t.dataset.i); }; go(0);
  },
  pairs1(el) { W.compare(el, [["ء", "ع"], ["ه", "ح"], ["س", "ث"], ["س", "ص"], ["ت", "ط"]]); },
  pairs2(el) { W.compare(el, [["ف", "و", "and", chooseText("<b>The Urdu habit (v).</b> The upper teeth sit on the lower lip, just as they do for " + A("ف") + ". Avoid this for " + A("و") + ".", "<b>उर्दू की आदत (v)</b> जैसे "+A("ف")+" में ऊपर के दाँत निचले होंठ पर लगते हैं। "+A("و")+" में ऐसा न करें।")], ["ز", "ذ"], ["ذ", "ظ"], ["ز", "ض"]]); },
  heavy(el) { W.compare(el, [["س", "ص"], ["ت", "ط"], ["ذ", "ظ"], ["ك", "ق"]]); },
  bounce(el) {
    const X = { "ق": "يَ[قْ]طَعُ", "ط": "مُ[طْ]مَئِنَّةٌ", "ب": "مَ[بْ]ثُوثٍ", "ج": "يَ[جْ]عَلُ", "د": "يَ[دْ]خُلُونَ" };
    el.innerHTML = `<div class="row seg">${Object.keys(X).map(k => `<button data-k="${k}" aria-pressed="false">${A(k)}</button>`).join("")}</div><div class="fig" style="max-width:440px;margin:12px auto 0"></div><p class="say" aria-live="polite"></p>${speedBtns()}`;
    const f = new Fig($(".fig", el)), go = k => { pick($(".seg", el), $(`[data-k="${k}"]`, el)); f.show(k, { bounce: 1 }); $(".say", el).innerHTML = `${A(X[k])} ${ear(X[k])} ${tr("Press, let the sound build, then release it sharply. The white ring marks the bounce. Don't add a full vowel after it.")}`; }; speed(el, () => [f]);
    $(".seg", el).onclick = e => { const b = e.target.closest("button"); if (b) go(b.dataset.k); }; go("ق");
  },
  weight(el) { el.innerHTML = [["Fathah", 100, "[خَ]فَّتْ"], ["Dammah", 68, "[خُ]لِقَتْ"], ["Sukun", 68, "أَ[خْ]بَارَهُمْ"], ["Kasrah", 36, "آ[خِ]رِينَ"]].map(r => `<div class="wt"><b>${tr(r[0])}</b><div style="width:${r[1]}%;min-width:112px">${A(r[2]).replace(/<\/?i>/g, "")}</div></div>`).join("") + `<p class="small mut" style="margin:0">${tr("Longest bar is heaviest. Dammah and sukun are level.")}</p>`; },
  ra(el) {
    const N = {
      0: ["What is on the ر?", [["Fathah or dammah", "h:A ر with a fathah or dammah is always heavy, as in رَبِّ and رُزِقَ."], ["Kasrah", "l:A ر with a kasrah is always light, as in رِزْقًا."], ["Sukun, or I'm stopping on it", 1]]],
      1: ["What comes just before it?", [["A fathah or dammah", "h:As in أَرْسَلَ and قُرْآنٌ."], ["A kasrah", 2], ["A long alif or long waw", "h:As in نَارْ and غَفُورْ, when stopping."], ["A sakin ya", "l:As in خَيْرْ and خَبِيرْ, when stopping."], ["Another sakin letter", 3]]],
      2: ["Is either of these true?", [["A joining hamzah comes before it", "h:As in رَبِّ ارْجِعُونِ. The kasrah is not a fixed part of the word."], ["ص ض ط ظ غ ق or خ follows in the same word", "h:As in قِرْطَاسٌ and مِرْصَادٌ. The raised letter pulls it heavy."], ["Neither", "l:As in فِرْعَوْنَ and مِرْيَةٍ."]]],
      3: ["What vowel is on the letter before that one?", [["Fathah or dammah", "h:As in وَالْفَجْرْ and خُسْرْ, when stopping."], ["Kasrah", "l:As in سِحْرْ and ذِكْرْ, when stopping."]]]
    };
    let trail = []; const go = n => { const [q, o] = N[n]; el.innerHTML = `<h3>${T(q)}</h3>${trail.length ? `<p class="small mut">${trail.map(T).join(" → ")}</p>` : ""}<div class="opts">${o.map((x, i) => `<button data-i="${i}">${T(x[0])}</button>`).join("")}</div>`; $(".opts", el).onclick = e => { const b = e.target.closest("button"); if (!b) return; const x = o[b.dataset.i]; trail.push(x[0]); if (typeof x[1] === "number") go(x[1]); else { el.innerHTML = `<p class="small mut">${trail.map(T).join(" → ")}</p><div class="rule"><h3>${x[1][0] === "h" ? tr("Heavy ra") : tr("Light ra")}</h3><p>${TT(x[1].slice(2))}</p></div><p style="margin:14px 0 0"><button>${tr("Try another")} ${A("ر")}</button></p>`; $("button", el).onclick = () => { trail = []; go(0); }; } $("button", el).focus({ preventScroll: true }); }; }; go(0);
  },
  next(el, map, start) {
    el.innerHTML = `<div class="keys" role="group" aria-label="${tr("Choose the next letter")}">${ORDER.map(k => `<button data-k="${k}" lang="ar" aria-pressed="false" aria-label="${tr(L[k][0])}">${k}</button>`).join("")}</div><div class="rule" aria-live="polite"></div><div class="fig" style="max-width:440px;margin:14px auto 0"></div>${speedBtns()}`;
    const f = new Fig($(".fig", el)), go = k => { pick($(".keys", el), $(`[data-k="${k}"]`, el)); const r = map(k); $(".rule", el).innerHTML = `<h3>${tr(r.t)}</h3>${A(r.ex, "big")}<p style="text-align:center;max-width:none">${ear(r.ex)}</p>${r.as ? `<p style="text-align:center;max-width:none">${tr("read as")} ${A(r.as)}</p>` : ""}<p>${T(r.p)}</p>`; f.show(r.k, r.o); }; speed(el, () => [f]);
    $(".keys", el).onclick = e => { const b = e.target.closest("button"); if (b) go(b.dataset.k); }; go(start);
  },
  noon(el) {
    const E = { "ء": "مَ[نْ آ]مَنَ", "ه": "مِ[نْهُ]مْ", "ع": "مِ[نْ عِ]لْمٍ", "ح": "مِ[نْ حَ]كِيمٍ", "غ": "فَسَيُ[نْغِ]ضُونَ", "خ": "مِ[نْ خَ]يْرٍ", "ر": "مَ[نْ رَ]حِمَ|مَ[رَّ]حِمَ", "ل": "مِ[نْ لَ]دُنْ|مِ[لَّ]دُنْ", "م": "مَ[نْ مَ]عِيَ|مَ[مَّ]عِيَ", "ن": "إِ[نْ نَ]شَأْ|إِ[نَّ]شَأْ", "و": "مِ[نْ وَ]لَدٍ|مِ[وَّ]لَدٍ", "ي": "مَ[نْ يَ]قُولُ|مَ[يَّ]قُولُ", "ب": "مِ[نْ بَ]عْدِهِمْ|مِ[مْبَ]عْدِهِمْ", "ت": "أَ[نْتُ]مْ", "ث": "إِ[نْ ثَ]بَّتْنَاكَ", "ج": "إِ[نْ جَ]عَلَ", "د": "عِ[نْدَ]هُمْ", "ذ": "مِ[نْ ذَ]هَبٍ", "ز": "أَ[نْزَ]لَ", "س": "وَلَئِ[نْ سَ]أَلْتَهُمْ", "ش": "إِ[نْ شَ]اءَ", "ص": "فَا[نْصُ]رْنَا", "ض": "مَ[نْضُ]ودٍ", "ط": "قِ[نْطَ]ارًا", "ظ": "يَ[نْظُ]رُ", "ف": "أَ[نْفُ]سِهِمْ", "ق": "مِ[نْ قَ]بْلِ", "ك": "مَ[نْ كَ]انَ" };
    W.next(el, k => { const [ex, as] = E[k].split("|"), b = { ex, as };
      if ("ءهعحغخ".includes(k)) return { ...b, t: "Clear (izhar)", p: "A throat letter follows. Say the noon plainly and don't linger. The figure shows the noon.", k: "ن" };
      if ("لر".includes(k)) return { ...b, t: "Merge, no hum (idgham)", p: "The noon disappears. Go straight to the next letter and double it, with no air through the nose.", k };
      if ("مينو".includes(k)) return { ...b, t: "Merge with a hum (idgham with ghunnah)", p: "The noon folds into the next letter. Hold the doubled letter for about two counts, with sound through the nose.", k, o: { air: "nose" } };
      if (k === "ب") return { ...b, t: "Change to meem (iqlab)", p: "The noon becomes a hidden م. Bring the lips together lightly, hum for about two counts, then say ب.", k: "م", o: { lip: "near" } };
      return { ...b, t: "Hide (ikhfa)", p: "Keep the tongue off the noon's usual spot. Move toward the next letter while the sound hums through the nose for about two counts.", k, o: { air: "nose", hit: null, pose: { tt: "ss", t: "s", n: "s", q: "gh", j: "sh", k: "gh" }[L[k][1]] } };
    }, "ي");
  },
  meem(el) {
    const E = { "ف": "هُ[مْ فِ]يهَا", "و": "أَنْفُسَهُ[مْ وَ]أَمْوَالَهُمْ", "ج": "لَهُ[مْ جَ]نَّاتٌ" };
    W.next(el, k => k === "م" ? { ex: "كَ[مْ مِ]نْ", as: "كَ[مِّ]نْ", t: "Merge (idgham)", p: "Two meems become one with a shaddah. Hold the hum for about two counts.", k: "م" }
      : k === "ب" ? { ex: "أَنْتُ[مْ بِ]هِ", t: "Hide (ikhfa)", p: "Bring the lips close and hum for about two counts, then say ب without doubling it.", k: "م", o: { lip: "near" } }
      : { ex: E[k] || "[مْ]  [" + k + "]", t: "Clear (izhar)", p: "ف و".includes(k) ? "Close the lips fully for the م and finish it before you start the next letter. Take extra care here, because both letters use the lips." : "Close the lips, say the م plainly, and move on without an extra hum.", k: "م" }, "ب");
  },
  madd(el) {
    const M = [["Natural", "ق[َا]لَ", 2, 2, "No hamzah or sukun follows, so the vowel keeps its normal two counts."], ["Muttasil", "ج[َاءَ]", 4, 5, "The book gives four to five counts."], ["Munfasil", "رَبَّن[َا إِ]نَّكَ", 4, 5, "Beyond the book, which gives no number: four to five counts is common, and some readings use two."], ["Lazim", "ض[َالِّ]ينَ", 6, 6, "Beyond the book, which gives no number: teachers normally count six."], ["ʿArid", "نَسْتَع[ِينْ]", 2, 6, "The book allows any length from two to six when you stop. Stay consistent."], ["Leen", "خَ[وْفْ]", 2, 6, "Beyond the book, which gives no number: when stopping, two to six counts, as with ʿarid."]];
    el.innerHTML = `<div class="row seg">${M.map((m, i) => `<button data-i="${i}" aria-pressed="false">${tr(m[0])}</button>`).join("")}</div><div class="body"></div><div class="row"><button class="main" data-go>${tr("Play the count")}</button><button data-slow aria-pressed="false">${tr("Slower")}</button></div>`;
    let cur = 0, tm = []; const stop = () => { tm.forEach(clearTimeout); tm = []; $$(".count span", el).forEach(s => s.classList.remove("on")); };
    const go = i => { stop(); cur = i; const m = M[i]; pick($(".seg", el), $(`[data-i="${i}"]`, el)); $(".body", el).innerHTML = `${A(m[1], "big")}<p style="text-align:center;max-width:none">${ear(m[1])}</p><div class="count">${[1, 2, 3, 4, 5, 6].slice(0, m[3]).map(n => `<span class="${n > m[2] ? "opt" : ""}">${n}</span>`).join("")}</div><p>${tr(m[4])}${m[3] > m[2] ? " " + tr("Dashed counts are optional.") : ""}</p>`; };
    $(".seg", el).onclick = e => { const b = e.target.closest("button"); if (b) go(+b.dataset.i); };
    $("[data-go]", el).onclick = () => { stop(); const s = $("[data-slow]", el).getAttribute("aria-pressed") === "true" ? 850 : 520; $$(".count span", el).forEach((x, i) => tm.push(setTimeout(() => x.classList.add("on"), i * s))); tm.push(setTimeout(stop, (M[cur][3] + 1) * s)); };
    $("[data-slow]", el).onclick = e => e.target.setAttribute("aria-pressed", e.target.getAttribute("aria-pressed") !== "true"); go(0);
  },
  waqf(el) {
    const X = [["الْأُمُو[رِ]", "الْأُمُو[رْ]", "Kasrah dropped"], ["نَسْتَعِي[نُ]", "نَسْتَعِي[نْ]", "Dammah dropped"], ["عَظِي[مٍ]", "عَظِي[مْ]", "Tanween dropped"], ["الْحَافِرَ[ةِ]", "الْحَافِرَ[هْ]", "ة becomes ه"], ["وَاحِدَ[ةً]", "وَاحِدَ[هْ]", "ة becomes ه"], ["أَعْنَا[بًا]", "أَعْنَا[بَا]", "Becomes a long ā"], ["الْمُسْتَقَ[رُّ]", "الْمُسْتَقَ[رّْ]", "Shaddah kept"], ["هُ[وَ]", "هُ[و]", "Becomes a long ū"], ["هِ[يَ]", "هِ[ي]", "Becomes a long ī"], ["فَكَبِّ[رْ]", "فَكَبِّ[رْ]", "No change"]];
    el.innerHTML = `<div class="cards">${X.map((x, i) => `<button data-i="${i}" aria-pressed="false"></button>`).join("")}</div>`; const put = (b, s) => { const x = X[b.dataset.i]; b.innerHTML = A(x[s ? 1 : 0]) + `<span class="small mut">${s ? tr("Stopping. ") + T(x[2]) : tr("Joining. Tap to stop")}</span>`; b.setAttribute("aria-pressed", s); }; $$("button", el).forEach(b => { put(b, false); b.onclick = () => { const s = b.getAttribute("aria-pressed") !== "true", x = X[b.dataset.i], v = has(x[s ? 1 : 0]); put(b, s); if (v && (s || !v[4])) play([...v.slice(0, 4), 0, v[5]]); else hush(); }; });
  },
  signs(el) { flip(el, [["○", "End of a verse. The thought is complete, so stop."], ["م", "You must stop. Joining changes the meaning."], ["ط", "Stopping is better."], ["ج", "You may stop or join."], ["ز", "You may stop, but joining is better."], ["ص", "Stopping is permitted if you need to. Go back a word when you restart."], ["صل", "You may do either, but stopping is better."], ["صلى", "Joining is better, though stopping is not wrong."], ["ق", "Don't stop here."], ["قف", "Stop here."], ["س", "Saktah: pause briefly without breathing."], ["وقفہ", "A longer saktah, still without breathing."], ["لا", "Mid-verse: don't stop. At a verse end: your choice."], ["ۛ  ۛ", "Muʿanaqah: stop at one of the two places, not both."], ["ك", "Same rule as the sign before it."]], 1); }
};
const flip = (el, X, ar) => { el.innerHTML = `<div class="cards"${ar ? "" : ` style="grid-template-columns:repeat(auto-fill,minmax(min(100%,230px),1fr))"`}>${X.map((x, i) => `<button data-i="${i}" aria-pressed="false">${ar ? A(x[0], "big") : T(x[0])}</button>`).join("")}</div>`; $$("button", el).forEach(b => b.onclick = () => { const x = X[b.dataset.i], s = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", s); b.innerHTML = s ? `${ar ? A(x[0]) : ""}<span>${ar ? tr(x[1]) : "<b>" + T(x[1]) + "</b>"}</span>` : ar ? A(x[0], "big") : T(x[0]); }); };

/* ---------- sorting, quiz, recording ---------- */
const sorter = (el, s) => {
  let deck = mix(s.items), i = 0, ok = 0; const next = () => {
    if (i >= deck.length) { el.innerHTML = `<h3>${chooseText(`${ok} of ${deck.length} right first time`,`पहली कोशिश में ${deck.length} में से ${ok} सही`)}</h3><p>${ok === deck.length ? tr("Every one correct.") : tr("Go round again and try to beat it.")}</p><button>${tr("Practise again")}</button>`; $("button", el).onclick = () => { deck = mix(s.items); i = ok = 0; next(); }; return; }
    const it = deck[i]; el.innerHTML = `<p class="small mut">${i + 1} / ${deck.length}</p><h3>${T(s.ask)}</h3><div style="min-height:84px;display:grid;place-items:center;text-align:center">${/[A-Za-z]/.test(it[0]) ? `<p style="font-size:20px;margin:0">${tr(it[0])}</p>` : A(it[0], "big")}</div><div class="row" style="justify-content:center">${s.bins.map((b, j) => `<button data-j="${j}">${T(b)}</button>`).join("")}</div><div class="fb" aria-live="polite"></div>`;
    $$("[data-j]", el).forEach(b => b.onclick = () => { const j = +b.dataset.j, y = j === it[1]; if (y) ok++; $$("[data-j]", el).forEach(x => { x.disabled = true; if (+x.dataset.j === it[1]) x.classList.add("right"); else if (x === b) x.classList.add("wrong"); else x.classList.add("dim"); }); i++; $(".fb", el).innerHTML = `<p><b>${y ? tr("Correct.") : tr("Not quite.")}</b> ${T(it[2])}</p><p class="row">${ear(it[0])}<button class="main">${i < deck.length ? tr("Next") : tr("See result")}</button></p>`; const n = $(".fb .main", el); n.onclick = next; n.focus({ preventScroll: true }); });
  }; next();
};
const quiz = (el, Q, key, pass, after) => {
  let got = 0, n = 0; el.innerHTML = Q.map((q, i) => `<div class="q" data-q="${i}"><h3>${i + 1}. ${T(q[0])}</h3><div class="opts">${mix([q[1], ...q[2]]).map(o => `<button data-r="${o === q[1] ? 1 : 0}">${AT(o)}</button>`).join("")}</div><p class="fb" aria-live="polite"></p></div>`).join("") + `<div class="res" aria-live="polite"></div>`;
  const pager = phonePager($$(".q",el),chooseText("Question","सवाल"),1);
  $$(".q", el).forEach(box => $$("button", box).forEach(b => b.onclick = () => {
    const y = b.dataset.r === "1", q = Q[box.dataset.q]; if (y) got++; n++; $$("button", box).forEach(x => { x.disabled = true; if (x.dataset.r === "1") x.classList.add("right"); else if (x === b) x.classList.add("wrong"); else x.classList.add("dim"); }); $(".fb", box).innerHTML = `<b>${y ? tr("Correct.") : tr("Not quite.")}</b> ${T(q[3])}`; if (!y && q.n) $(".fb", box).innerHTML += ` <a href="#lesson-${q.n}">${chooseText("Review lesson","पाठ दोहराएँ")} ${q.n}</a>`;
    if (n < Q.length && +box.dataset.q < Q.length - 1) { $(".fb", box).insertAdjacentHTML("beforeend", `<button class="main nextQ">${chooseText("Next question", "अगला सवाल")}</button>`); $(".nextQ", box).onclick = () => { pager.lastElementChild.click(); }; }
    if (n === Q.length) { score(key, got); const w = got >= pass; $(".res", el).innerHTML = `<div class="rule"><h3>${got} / ${Q.length} · ${w ? tr("Passed") : chooseText(`You need ${pass} to pass`,`पास होने के लिए ${pass} सही जवाब चाहिए`)}</h3><p class="row" style="margin-top:12px"><button data-re>${tr("Try again")}</button>${w && after ? after : ""}</p></div>`; $("[data-re]", el).onclick = () => { quiz(el, mix(Q), key, pass, after); el.scrollIntoView({ block: "start" }); }; }
  }));
};
/* ---------- listen and repeat: the reciter says each word, then leaves a pause for the learner ---------- */
const listenGroups = l => {
  const seen = new Set(), pickAll = list => list.map(x => typeof x === "string" ? { t: clean(x), v: has(x) } : { t: x[5], v: x[2] < 0 ? null : x }).filter(x => x.v && x.t && !seen.has(x.t) && seen.add(x.t));
  const taught = l.blocks.flatMap(b => [...(b.ex || []).map(e => e[0]), ...(b.pairs || []).flatMap(p => [p[0], p[1]])]);
  let main = pickAll(l.read); if (main.length < 4) main = [...main, ...pickAll(taught)];
  const more = pickAll([...taught, ...(MORE[l.n] || []), ...(TYPED[l.n] || [])]);
  const verses = [...l.listen.map(([r, note]) => { const [s, a] = r.split(":").map(Number), k = clipId([s, a]); return { t: library.verses[k]?.words.join(" ") || r, v: [s, a, 0, 0, 0, ""], note: `${r} · ${T(note)}` }; }), ...pickAll(PRACTICE[l.n] || [])];
  return [[chooseText("Main words", "ख़ास लफ़्ज़"), main], [chooseText("More words", "और लफ़्ज़"), more], [chooseText("Verses", "आयतें"), verses]].filter(g => g[1].length);
};
const listenBox = (el, l) => {
  const G = listenGroups(l); let g = 0, i = 0, times = 1, round = 0, on = false, mine = false, timer = 0;
  el.innerHTML = `${G.length > 1 ? `<div class="row seg lrGroups" role="group" aria-label="${chooseText("What to practise", "क्या सुनना है")}">${G.map((x, j) => `<button data-g="${j}" aria-pressed="${j === 0}">${x[0]} (${x[1].length})</button>`).join("")}</div>` : ""}
  <button class="lrWord" aria-label="${chooseText("Hear it again", "फिर सुनें")}"></button><p class="lrNote small mut" hidden></p><p class="lrSay" role="status"></p><div class="lrGap"><b></b></div>
  <div class="lrKeys"><button data-back aria-label="${chooseText("Previous word", "पिछला लफ़्ज़")}">‹</button><button class="main" data-go></button><button data-next aria-label="${chooseText("Next word", "अगला लफ़्ज़")}">›</button></div>
  <div class="row seg lrTimes" role="group" aria-label="${chooseText("Repeat each word", "हर लफ़्ज़ कितनी बार")}"><span class="small mut">${chooseText("Repeat each word", "हर लफ़्ज़ दोहराएँ")}</span>${[1, 2, 3].map(n => `<button data-n="${n}" aria-pressed="${n === 1}">${n}×</button>`).join("")}</div>`;
  const say = $(".lrSay", el), gap = $(".lrGap b", el), wordBox = $(".lrWord", el), go = $("[data-go]", el), list = () => G[g][1];
  const rest = () => { clearTimeout(timer); gap.style.transition = "none"; gap.style.width = "0"; };
  const paint = () => { const x = list()[i]; wordBox.innerHTML = A(x.t) + ICON; wordBox.toggleAttribute("data-long", x.t.length > 26); $(".lrNote", el).hidden = !x.note; $(".lrNote", el).innerHTML = x.note || ""; go.textContent = on ? chooseText("Pause", "रोकें") : i || round ? chooseText("Carry on", "आगे सुनें") : chooseText("Play all", "सब सुनें"); $("[data-back]", el).disabled = i === 0; $("[data-next]", el).disabled = i === list().length - 1; };
  const count = () => `${i + 1} / ${list().length}`;
  const speak = async () => {
    rest(); paint(); let long = 1; say.textContent = count() + " · " + chooseText("Listen", "सुनें"); warm(list()[i + 1]?.v);
    mine = true; const p = play(list()[i].v, true, { start: d => { long = d; }, done: () => {
      say.innerHTML = count() + " · <b>" + chooseText("Now you say it", "अब आप पढ़ें") + "</b>"; if (!on) return;
      const wait = Math.max(1600, long * 1300 + 700); gap.offsetWidth; gap.style.transition = `width ${wait}ms linear`; gap.style.width = "100%";
      timer = setTimeout(() => { if (++round < times) return speak(); round = 0; if (i < list().length - 1) { i++; speak(); } else { on = false; i = 0; rest(); paint(); say.textContent = chooseText("Finished. Play them again, or go on to the next step.", "पूरा हुआ। फिर सुनें या अगले भाग पर जाएँ।"); } }, wait);
    } }); mine = false;
    try { await p; } catch { on = false; rest(); paint(); say.textContent = tr("The sound didn't load. Check your connection and tap again."); }
  };
  const stop = () => { on = false; round = 0; rest(); paint(); };
  onHush = () => { if (!mine && el.isConnected) { const was = on; stop(); if (was) say.textContent = count() + " · " + chooseText("Paused", "रुका हुआ"); } };
  go.onclick = () => { if (on) { hush(); return; } on = true; speak(); };
  wordBox.onclick = () => { round = 0; speak(); };
  $("[data-back]", el).onclick = () => { i--; round = 0; speak(); }; $("[data-next]", el).onclick = () => { i++; round = 0; speak(); };
  $$("[data-n]", el).forEach(b => b.onclick = () => { times = +b.dataset.n; pick($(".lrTimes", el), b); });
  $$("[data-g]", el).forEach(b => b.onclick = () => { hush(); g = +b.dataset.g; i = 0; pick($(".lrGroups", el), b); stop(); idle(); });
  const idle = () => { say.textContent = chooseText(`${list().length} to hear. Tap Play all, or tap the word.`, `${list().length} मिसालें। सब सुनें दबाएँ या लफ़्ज़ पर दबाएँ।`); warm(list()[0].v); };
  paint(); idle();
};

/* ---------- pages ---------- */
const B = "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ", SAL = "اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَآلِ مُحَمَّدٍ";
const FATIHA = [["Salawat", [SAL]], ["Surah al-Fatihah", [B, "الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ", "الرَّحْمٰنِ الرَّحِيمِ", "مَالِكِ يَوْمِ الدِّينِ", "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ"]], ["Surah al-Ikhlas, three times", [B, "قُلْ هُوَ اللّٰهُ أَحَدٌ", "اللّٰهُ الصَّمَدُ", "لَمْ يَلِدْ وَلَمْ يُولَدْ", "وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ"]], ["Dua", ["اَللّٰهُمَّ اغْفِرْ لَهُمَا وَارْحَمْهُمَا وَاحْشُرْهُمَا مَعَ مُحَمَّدٍ وَآلِ مُحَمَّدٍ"]]];
// Verse references for the lines above, so each one can be heard.
const heardLine = (part, j) => part === 1 ? [1, j + 1] : part === 2 ? (j ? [112, j] : [1, 1]) : null;
const app = $("#app"), allQ = () => LESSONS.flatMap(l => l.quiz.map(q => Object.assign([...q], { n: l.n })));
const nextUp = () => LESSONS.find(l => !isDone(l.n));
function paintProgress() { const d = doneCount(), u = nextUp(), h = $("#prog"); if (!h) return; h.innerHTML = `<div class="bar"><b style="width:${d / 18 * 100}%"></b></div><p class="mut">${chooseText(`${d} of 18 lessons passed`,`18 में से ${d} पाठ पास`)}</p><p class="row"><a class="btn main" href="${u ? "#lesson-" + u.n : "#final-test"}">${u ? (d ? chooseText("Continue: ","आगे पढ़ें · ") : chooseText("Start: ","शुरू करें · ")) + tr(u.t) : tr("Take the final test")}</a></p>`; $$("[data-l]").forEach(a => { const y = isDone(+a.dataset.l); a.classList.toggle("done", y); $(".dot", a).innerHTML = y ? `<svg width="16" height="16" viewBox="0 0 16 16" aria-label="Passed"><path d="M3 8.5L6.5 12L13 4.5" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>` : a.dataset.l; }); }
const home = () => {
  app.innerHTML = `<div class="ded band"><div class="in">${A(B, "bis")}<p>${tr("A request for Surah al-Fatihah")}</p><h2>${tr("Syed Taqui Ali Jaffry")} <span>${tr("and")}</span> ${tr("Syed Zahid Hussain Jaffry")}</h2><p>${tr("Before you begin, please recite Surah al-Fatihah for them.")}</p><details><summary>${tr("Show the words")}</summary>${FATIHA.map((f, k) => `<h3>${tr(f[0])}</h3>${f[1].map((x, j) => { const r = heardLine(k, j); return r ? `<button class="hear line" data-v="${r},0,0,0">${A(x)}${ICON}</button>` : A(x); }).join("")}`).join("")}<p>${tr("O Allah, forgive them both, have mercy on them, and raise them with Muhammad and the family of Muhammad.")}</p></details></div></div><div class="hero band"><div class="in"><div><h1>${tr("Learn to recite with tajweed")}</h1><p>${tr("Choose a letter and watch where the tongue goes, how the lips move and where the breath escapes. Then work through 18 short lessons.")}</p><p class="cred">${tr("Based on the book")} ${A("تجوید قرآن کریم")} ${tr("by")} <b>${tr("Hujjat al-Islam Maulana Dr. Syed Rizwan Haider Rizvi")}</b>. <a href="#about-the-book">${tr("About the author and book")}</a></p><div id="prog"></div></div><div class="map" id="map"></div></div></div>
  <div class="band"><div class="in">${UNITS.map(u => `<div class="unit"><div><h2>${tr(u[0])}</h2><p class="mut">${tr(u[1])}</p></div><ol>${u[2].map(n => { const l = LESSONS[n - 1]; return `<li><a href="#lesson-${n}" data-l="${n}"><span class="dot">${n}</span><span>${tr(l.t)}</span><span class="a" lang="ur" dir="rtl">${l.ar}</span></a></li>`; }).join("")}</ol></div>`).join("")}<p class="small mut">${tr("Pass a lesson by getting 4 of its 5 questions right.")} <button id="reset" style="min-height:44px">${tr("Reset my progress")}</button></p></div></div>`;
  W.mouth($("#map")); paintProgress(); const r = $("#reset"); let sure = false; r.onclick = () => { if (!sure) { sure = true; r.textContent = tr("Tap again to clear all progress"); return; } P = { r: Date.now(), s: {} }; save(); sure = false; r.textContent = tr("Progress cleared"); paintProgress(); };
};
const pw = s => has(s) ? `<button class="hear" data-h="${esc(clean(s))}">${A(s)}${ICON}</button>` : A(s);
const block = b => `<section class="teach">${b.h ? `<h2>${T(b.h)}</h2>` : ""}${b.p ? `<p>${TT(b.p)}</p>` : ""}${b.w ? `<div class="wid" data-w="${b.w}"></div>` : ""}${b.after ? `<p class="after">${A(b.after)}</p>` : ""}${b.list ? `<ul>${b.list.map(x => `<li>${TT(x)}</li>`).join("")}</ul>` : ""}${b.pairs ? b.pairs.map(p => `<div class="pair" dir="rtl">${pw(p[0])}${pw(p[1])}<small dir="ltr">${T(p[2])}</small></div>`).join("") + `<p class="small mut">${tr("Read each pair from right to left.")}</p>` : ""}${b.ex ? `<div class="exs" dir="rtl">${b.ex.map(e => `<div>${pw(e[0])}${e[1] ? `<small dir="ltr">${T(e[1])}</small>` : ""}</div>`).join("")}</div>` : ""}${b.note ? `<div class="note"><p>${T(b.note)}</p></div>` : ""}${b.extra ? `<div class="note"><p><b>${tr("Beyond the book:")}</b> ${T(b.extra)}</p></div>` : ""}</section>`;
const lesson = n => {
  const l = LESSONS[n - 1], nx = LESSONS[n]; document.title = `${chooseText("Lesson","पाठ")} ${n}: ${tr(l.t)}`;
  app.innerHTML = `<div class="top band"><div class="col"><span>${chooseText(`Lesson ${n} of 18`,`पाठ ${n} / 18`)}</span><h1>${tr(l.t)}</h1><span class="a" lang="ur" dir="rtl">${l.ar}</span><p>${T(l.goal)}</p><p class="by">${tr("From the book by Maulana Dr. Syed Rizwan Haider Rizvi")}</p></div></div><div class="band"><div class="col">${narration(n)}<button class="quickListen">${ICON}${chooseText("Listen and repeat", "सुनें और दोहराएँ")}</button>${l.blocks.map(block).join("")}
  <section id="listen"><h2>${chooseText("Listen and repeat", "सुनें और दोहराएँ")}</h2><p>${chooseText("Hear each one, then say it in the pause. You don't need the microphone or AI.", "हर मिसाल सुनें और रुकने पर ख़ुद पढ़ें। माइक या एआई की ज़रूरत नहीं है।")}</p><div class="wid lr"></div></section>
  <section><h2>${tr("Say it aloud")}</h2><p>${tr("Tap a word to hear it, then say it. The AI check is optional.")}</p><div class="exs" dir="rtl">${l.read.map((x,i) => `<div>${pw(x)}<button class="checkItem" data-check="${i}">${chooseText("AI check", "एआई जाँच")}</button></div>`).join("")}</div><p class="row hearVerses">${l.listen.map(x => `<span class="row"><button data-v="${x[0].replace(":", ",")},0,0,0">${ICON}${chooseText("Hear verse","आयत सुनें")} ${x[0]}</button><span class="small mut">${T(x[1])}</span></span>`).join("")}</p><div class="wid" id="rec"></div></section><div id="lessonAI"></div>${MORE[n] ? `<section><h2>${tr("More words from the book")}</h2><div class="chips" dir="rtl">${MORE[n].map(v => word(v)).join("")}${(TYPED[n] || []).map(x => has(x) ? `<button class="chip" data-h="${esc(clean(x))}">${A(x)}${ICON}</button>` : `<span class="chip">${A(x)}</span>`).join("")}</div></section>` : ""}${PRACTICE[n] ? `<section><h2>${tr("Practice verses from the book")}</h2><p>${T(PTASK[n])} ${tr("Then listen and check.")}</p><div class="chips" dir="rtl">${PRACTICE[n].map(v => word(v, 1)).join("")}</div></section>` : ""}
  <section><h2>${tr("Practise")}</h2><div class="wid" id="sort"></div></section><section><h2>${tr("Check yourself")}</h2><p>${tr("Get 4 of 5 right to pass the lesson.")}</p><div id="quiz"></div></section><section><h2>${tr("The book's review questions")}</h2><p>${tr("Answer these aloud or in a notebook, without looking back.")}</p><ol>${ASK[n].map(q => `<li>${T(q)}</li>`).join("")}</ol></section>
  <div class="row" style="justify-content:space-between">${n > 1 ? `<a class="btn" href="#lesson-${n - 1}">${tr("Previous lesson")}</a>` : "<span></span>"}<a class="btn" href="${nx ? "#lesson-" + (n + 1) : "#final-test"}">${nx ? chooseText("Next: ","अगला पाठ · ") + tr(nx.t) : tr("Final test")}</a></div></div></div>`;
  $$("[data-w]").forEach(e => W[e.dataset.w](e, n === 2 ? "ع" : n === 3 ? "ض" : undefined)); TajPractice.attach(l,play,hush); listenBox($(".lr"), l); $(".quickListen").onclick = () => { if (!goStep("listen")) $("#listen").scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" }); }; sorter($("#sort"), l.sort); quiz($("#quiz"), l.quiz, "l" + n, 4, nx ? `<a class="btn main" href="#lesson-${n + 1}">${tr("Next lesson")}</a>` : `<a class="btn main" href="#final-test">${tr("Final test")}</a>`);
  const hindiAudio=$("#hindiAudio");
  hindiAudio.onplay=()=>hush(true);
  hindiAudio.onloadedmetadata=()=>hindiAudio.closest("aside").querySelector("[role=status]").hidden=true;
  hindiAudio.onerror=()=>hindiAudio.closest("aside").querySelector("[role=status]").hidden=false;
};
const page = (t, p, id) => { app.innerHTML = `<div class="top band"><div class="col"><h1>${tr(t)}</h1><p>${tr(p)}</p></div></div><div class="band"><div class="col" id="${id}"></div></div>`; return $("#" + id); };
const final = () => { const best = P.s.final; const el = page("Final test", inHindi ? `सभी 18 पाठों से हर बार 20 अलग सवाल। पास होने के लिए 16 सही जवाब दें।${best ? ` अब तक का सर्वश्रेष्ठ अंक ${best}/20 है।` : ""}` : `20 questions drawn from all 18 lessons, different each time. 16 correct is a pass.${best ? ` Your best so far is ${best} of 20.` : ""}`, "ft"); const by = mix(LESSONS).map(l => allQ().filter(q => q.n === l.n)), Q = by.map(a => mix(a)[0]); const rest = mix(allQ().filter(q => !Q.some(x => x[0] === q[0]))).slice(0, 2); quiz(el, mix([...Q, ...rest]), "final", 16, `<a class="btn main" href="#home">${tr("Back to the lessons")}</a>`); };
const gloss = () => { page("Glossary", "The Arabic terms used in this course, in plain English.", "gl").innerHTML = `<table>${GLOSS.map(g => `<tr><td>${tr(g[0])}</td><td>${T(g[1])}. <a href="#lesson-${g[2]}">${chooseText("Lesson","पाठ")} ${g[2]}</a></td></tr>`).join("")}</table>`; };
const facts = () => { flip(page("Quran facts", "The questions from the end of the book. Answer in your head, then tap to check.", "qf"), FACTS); };
const about = () => { page("About the book", `${A("تجوید قرآن کریم")} ${tr("by Hujjat al-Islam Maulana Dr. Syed Rizwan Haider Rizvi")}`, "ab").innerHTML = ABOUT.map(block).join(""); };
// Keep lesson widgets mounted so changing sections preserves answers and audio.
function phonePager(nodes, title, perPage=1, names=[], anchor=null) {
  const list = Array.from(nodes)
  if (list.length <= perPage) return
  const bar = document.createElement('div')
  bar.className = 'phonePager'
  bar.innerHTML = '<button>‹</button><select></select><button>›</button>'
  const [prev,menu,next] = bar.children
  menu.setAttribute('aria-label',title)
  prev.setAttribute('aria-label',chooseText('Previous','पिछला')+' · '+title)
  next.setAttribute('aria-label',chooseText('Next','अगला')+' · '+title)
  const total = Math.ceil(list.length/perPage)
  for (let i=0;i<total;i++) menu.add(new Option((i+1)+' / '+total+' · '+(names[i] || title)))
  function select(i,move=true) {
    menu.selectedIndex=i
    prev.disabled=i===0
    next.disabled=i===total-1
    list.forEach((node,j)=>node.classList.toggle('phoneSkip',Math.floor(j/perPage)!==i))
    if (move && bar.getBoundingClientRect().top < 0) bar.scrollIntoView({block:'start'})
  }
  prev.onclick=()=>select(menu.selectedIndex-1)
  next.onclick=()=>select(menu.selectedIndex+1)
  menu.onchange=()=>select(menu.selectedIndex)
  ;(anchor || list[0]).before(bar)
  select(0,false)
  return bar
}
// One short step at a time on a phone, with Back and Next always under the thumb.
let goStep = () => false
function lessonSteps(sections, ai) {
  const steps = [], teach = section => section.classList.contains('teach')
  sections.forEach((section, i) => {
    const last = steps.at(-1), heading = section.querySelector('h2')?.textContent
    // A heading with a line or two of text shares a screen with what follows it.
    if (last?.brief && teach(section) && !section.querySelector('.wid,.pair,.exs') && section.textContent.length < 200) { last.nodes.push(section); last.brief = false; return }
    const brief = teach(section) && !section.querySelector('.wid,.exs,.pair,ul,ol') && section.textContent.length < 240
    const wid = teach(section) && section.querySelector(':scope > .wid'), words = wid ? section.textContent.length - wid.textContent.length : 0
    if (wid && words > (i ? 130 : 60)) {
      const name = heading || chooseText('Section', 'भाग')
      steps.push({ nodes: [section], part: 'read', name }, { nodes: [section], part: 'do', name: name + ' · ' + chooseText('try it', 'ख़ुद करें') })
      return
    }
    steps.push({ nodes: [section], brief, name: heading ? heading.replace(/^\d+\. /, '') : last ? last.name.replace(/ · \d$/, '') + ' · 2' : chooseText('Section', 'भाग') })
  })
  steps.push({ nodes: [ai], name: chooseText('AI check (optional)', 'एआई जाँच (ज़रूरी नहीं)') })
  const top = document.createElement('div'), foot = document.createElement('div'), n = +location.hash.slice(8)
  top.className = 'stepTop'
  top.innerHTML = `<select aria-label="${chooseText('Go to a step', 'भाग चुनें')}"></select><button>${ICON}${chooseText('Listen', 'सुनें')}</button>`
  foot.className = 'stepFoot'
  foot.innerHTML = '<button></button><span></span><button class="main"></button>'
  const [menu, hear] = top.children, [back, count, next] = foot.children
  steps.forEach((step, i) => menu.add(new Option((i + 1) + ' · ' + step.name, i)))
  let at = 0
  const show = i => {
    at = i
    menu.selectedIndex = i
    steps.forEach(step => step.nodes.forEach(node => node.classList.add('phoneSkip')))
    steps[i].nodes.forEach(node => { node.classList.remove('phoneSkip'); if (steps[i].part) node.dataset.part = steps[i].part })
    document.body.dataset.step = i
    count.textContent = (i + 1) + ' / ' + steps.length
    foot.style.setProperty('--done', (i + 1) / steps.length * 100 + '%')
    back.textContent = i ? chooseText('Back', 'पीछे') : chooseText('Previous lesson', 'पिछला पाठ')
    back.disabled = !i && n === 1
    next.textContent = i < steps.length - 1 ? chooseText('Next', 'आगे') : n < 18 ? chooseText('Next lesson', 'अगला पाठ') : tr('Final test')
  }
  const move = i => { hush(true); show(i); if (matchMedia('(max-width:800px)').matches) scrollTo(0, 0) }
  back.onclick = () => at ? move(at - 1) : location.hash = 'lesson-' + (n - 1)
  next.onclick = () => at < steps.length - 1 ? move(at + 1) : location.hash = n < 18 ? 'lesson-' + (n + 1) : 'final-test'
  menu.onchange = () => move(menu.selectedIndex)
  goStep = id => {
    const i = steps.findIndex(step => step.nodes.some(node => node.id === id))
    if (i < 0 || !matchMedia('(max-width:800px)').matches) return false
    move(i)
    return true
  }
  hear.onclick = () => goStep('listen')
  $('#app .col > .narration').after(top)
  $('#lessonAI').closest('.col').append(foot)
  document.body.classList.add('steps')
  show(0)
}
function phoneView() {
  const nav = document.querySelector('nav .in')
  nav.querySelector('.phoneMenu')?.remove()
  const jump = document.createElement('select')
  jump.className = 'phoneMenu'
  jump.setAttribute('aria-label',chooseText('Menu','मेन्यू'))
  jump.add(new Option(chooseText('Menu','मेन्यू'),''))
  for (const a of nav.querySelectorAll('a[href^="#"]')) jump.add(new Option(a.textContent,a.hash))
  jump.onchange = () => {if (jump.value) location.hash=jump.value; jump.selectedIndex=0}
  nav.append(jump)
  const footer = document.querySelector('footer')
  let credits = document.querySelector('.creditsToggle')
  if (!credits) {
    credits=document.createElement('button')
    credits.className='creditsToggle'
    footer.before(credits)
    credits.onclick=()=>credits.setAttribute('aria-expanded',String(credits.getAttribute('aria-expanded')!=='true'))
  }
  credits.setAttribute('aria-expanded','false')
  credits.textContent=chooseText('Book and audio credits','किताब और ऑडियो का विवरण')+' ⌄'
  const label = chooseText('Section','भाग')
  const units = $$('.unit',app)
  if (units.length) {
    const pages = [...units,$('#map'),$('.ded',app)]
    const bar=phonePager(pages,label,1,[...units.map(u=>u.querySelector('h2').textContent),chooseText('Mouth diagram','मुँह का चित्र'),chooseText('Al-Fatihah','अल-फ़ातिहा')],$('.ded',app))
    bar.classList.add('homePager')
    const request = document.createElement('button')
    request.className='dedicationLink'
    request.textContent=chooseText('A request for Surah al-Fatihah','सूरह अल-फ़ातिहा की गुज़ारिश')+' ›'
    request.onclick=()=>{const menu=bar.querySelector('select');menu.selectedIndex=pages.length-1;menu.onchange()}
    bar.after(request)
    const choice=document.createElement('select')
    choice.className='phoneLessons'
    choice.setAttribute('aria-label',chooseText('All lessons','सभी पाठ'))
    choice.add(new Option(chooseText('All 18 lessons','सभी 18 पाठ'),''))
    LESSONS.forEach(l=>choice.add(new Option(l.n+' · '+tr(l.t),'#lesson-'+l.n)))
    choice.onchange=()=>{if(choice.value) location.hash=choice.value}
    $('#prog').after(choice)
  } else if ($('#lessonAI')) {
    const sections = $$('#app .col > section')
    const ai=$('#lessonAI')
    const examples=chooseText('Examples','मिसालें')
    for (const section of sections) {
      for (const group of section.querySelectorAll('.exs,.chips,.cards,ul,ol')) {
        const count=group.matches('.chips') ? (group.querySelector('.wide')?3:8) : group.matches('.cards')?6 : group.querySelector('.checkItem') && [...group.children].some(x=>x.querySelector('.a').textContent.length>16) ? 2 : 4
        phonePager(group.children,group.matches('ul,ol')?label:examples,count,[],group)
      }
      phonePager(section.querySelectorAll('.pair'),examples,3)
    }
    lessonSteps(sections, ai)
  } else if ($('#gl')) phonePager($$('#gl tr'),chooseText('Terms','शब्द'),5,[],$('#gl table'))
  else if ($('#qf')) phonePager($$('#qf .cards > button'),chooseText('Facts','जानकारी'),4,[],$('#qf .cards'))
  else if ($('#ab')) phonePager($$('#ab section'),label,1,$$('#ab section').map(s=>s.querySelector('h2')?.textContent))
}
const route = () => {
  onHush = null; hush(); goStep = () => false; document.body.classList.remove("steps"); delete document.body.dataset.step;
  TajPractice.detach(); live.clear(); const h = location.hash.slice(1), m = /^lesson-(\d+)$/.exec(h); document.title = tr("Quran tajweed course");
  if (m && LESSONS[m[1] - 1]) lesson(+m[1]); else if (h === "final-test") final(); else if (h === "glossary") gloss(); else if (h === "quran-facts") facts(); else if (h === "about-the-book") about(); else home(); phoneView(); scrollTo(0, 0);
};
addEventListener("taj-language",route); addEventListener("hashchange", route); route();
}
