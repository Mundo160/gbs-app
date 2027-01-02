// Meditations tab: members post and comment; the moderator can delete. Access is enforced by the Firestore rules.
const V = "https://www.gstatic.com/firebasejs/12.4.0/";
const CONFIG = {
  apiKey: "AIzaSyBkJY-AVwPCG9LgIF9gD0c65e4iYirQQ8c",
  authDomain: "gbs-app-4551d.firebaseapp.com",
  projectId: "gbs-app-4551d",
  storageBucket: "gbs-app-4551d.firebasestorage.app",
  messagingSenderId: "117250272388",
  appId: "1:117250272388:web:1885d966ad2a1e9d7526d1"
};

const T = {
  en: { title: "Share your meditation", name: "Your name (optional)", anon: "GBS member", nameTip: "A name is not required. Do not write your full name or phone number.", ph: "What has God shown you in today's reading?", post: "Post", wa: "Also send on WhatsApp",
    code: "Enter the GBS group code to read and write", join: "Join", badCode: "That code is not correct.", loading: "Loading...",
    none: "No meditations yet. Be the first.", comments: "Comments", comment: "Write a comment...", send: "Send", del: "Delete", report: "Report", share: "Share", news: "New reactions on your post",
    jTitle: "Join our WhatsApp groups", jText: "We read and discuss the Bible together every day in our WhatsApp groups.", jNote: "Please note: Kiswahili is mostly used in the groups.",
    jPhone: "WhatsApp number (07...)", jSend: "I want to join", jPrivate: "This opens WhatsApp. Ask to join, and an admin will welcome you. The app does not save your name or number.",
    jOk: "Thank you. The admin will contact you on WhatsApp.", jBad: "Write your name and a correct WhatsApp number.", jList: "Join requests", jNone: "No requests waiting.", jNew: "New", jDone: "Remove", jNews: "New join requests",
    hTitle: "Coordinators", hOne: "Coordinator", hMake: "Create a code", hHelp: "Each code works on one phone, every day, with no end date. The coordinator opens Reflect, taps Coordinator sign in and enters it. For a new phone, tap Reset.", hUsed: "In use", hFree: "Not used yet", hReset: "Reset", coIn: "Coordinator sign in", coOut: "Sign out coordinator", hAsk: "Enter the coordinator code you were given", hBad: "That code is not correct, or it is in use on another phone. Ask the admin to reset it.", hOk: "You are now a coordinator.",
    tTitle: "Timetable to share", tBook: "Book", tCopy: "Copy", tDone: "Copied. Now paste it in WhatsApp.", tFail: "Could not copy. Press and hold the text, then copy.",
    reported: "Reported", thanks: "Thank you. The moderator will check it.", sure: "Delete this? It cannot be undone.", mod: "Moderator sign in",
    out: "Sign out moderator", notMod: "That account is not the moderator.", need: "Write your message first.",
    fail: "That did not work. Check your internet and try again.", care: "Anyone who has the app can read this. Please do not share private matters.",
    visitors: "App visitors", today: "Today", week: "Last 7 days", all: "All visits", once: "Each phone is counted once a day. No names are saved. The city is a guess from the internet connection.", list: "See devices (last 7 days)", other: "Computer or other", byDate: "Choose dates", sTitle: "Share this app", sText: "Invite a friend to read and reflect with us.", sBtn: "Share the app", sCopied: "Link copied. Paste it in a message to your friend.", sMsg: "Join me in reading the Bible with the Graedy Bible Study app. It is free, in Kiswahili and English.", fTitle: "Send us your thoughts", fText: "Tell us about a problem or an idea. Only the GBS leader can read it.", fPh: "Write here...", fSend: "Send", fThanks: "Thank you. We have received your message.", fNeed: "Write your message first.", fList: "Private feedback", fNone: "No feedback yet.", fDone: "Delete", usedToday: "Most used tabs today", noTaps: "No tabs opened yet today.", from: "From", to: "To", show: "Show", date: "Date", total: "Total", phones: "Different phones", visitsN: "Visits", noVisits: "No visits on these dates.",
    used: "Most used tabs (last 7 days)", tabs: ["Today", "Plan", "Lessons", "Quiz", "Reflect", "About"], usedNote: "Number of times a phone opened the tab, counted once a day." },
  sw: { title: "Tushirikishe tafakari yako", name: "Jina lako (si lazima)", anon: "Mwana GBS", nameTip: "Si lazima kuandika jina. Usiandike jina kamili wala namba ya simu.", ph: "Mungu amekuonyesha nini katika somo la leo?", post: "Tuma", wa: "Tuma pia kwa WhatsApp",
    code: "Weka namba ya siri ya kikundi cha GBS ili kusoma na kuandika", join: "Jiunge", badCode: "Namba hiyo si sahihi.", loading: "Inapakia...",
    none: "Bado hakuna tafakari. Kuwa wa kwanza.", comments: "Maoni", comment: "Andika maoni...", send: "Tuma", del: "Futa", report: "Ripoti", share: "Shiriki", news: "Maitikio mapya kwenye tafakari yako",
    jTitle: "Jiunge na vikundi vyetu vya WhatsApp", jText: "Tunasoma na kujadili Biblia pamoja kila siku kwenye vikundi vyetu vya WhatsApp.", jNote: "Zingatia: kwenye vikundi tunatumia zaidi Kiswahili.",
    jPhone: "Namba ya WhatsApp (07...)", jSend: "Nataka kujiunga", jPrivate: "Hii itafungua WhatsApp. Omba kujiunga, na msimamizi atakukaribisha. App haihifadhi jina wala namba yako.",
    jOk: "Asante. Msimamizi atawasiliana nawe kwa WhatsApp.", jBad: "Andika jina lako na namba sahihi ya WhatsApp.", jList: "Maombi ya kujiunga", jNone: "Hakuna maombi yanayosubiri.", jNew: "Jipya", jDone: "Ondoa", jNews: "Maombi mapya ya kujiunga",
    hTitle: "Waratibu", hOne: "Mratibu", hMake: "Tengeneza namba ya siri", hHelp: "Kila namba inatumika kwenye simu moja, kila siku, bila mwisho. Mratibu afungue Tafakari, abonyeze Ingia kama mratibu na aiweke. Akibadilisha simu, bonyeza Fungua upya.", hUsed: "Inatumika", hFree: "Haijatumika", hReset: "Fungua upya", coIn: "Ingia kama mratibu", coOut: "Ondoka uratibu", hAsk: "Weka namba ya siri ya mratibu uliyopewa", hBad: "Namba hiyo si sahihi, au inatumika kwenye simu nyingine. Mwombe msimamizi aifungue upya.", hOk: "Sasa wewe ni mratibu.",
    tTitle: "Ratiba ya kutuma", tBook: "Kitabu", tCopy: "Nakili", tDone: "Imenakiliwa. Sasa ibandike kwenye WhatsApp.", tFail: "Haikunakiliwa. Bonyeza na ushikilie maandishi, kisha nakili.",
    reported: "Imeripotiwa", thanks: "Asante. Msimamizi ataikagua.", sure: "Ufute hii? Ukiifuta hutaweza kuirudisha.", mod: "Ingia kama msimamizi",
    out: "Ondoka usimamizi", notMod: "Akaunti hiyo si ya msimamizi.", need: "Andika ujumbe wako kwanza.",
    fail: "Imeshindikana. Angalia mtandao kisha ujaribu tena.", care: "Kila mwenye programu hii anaweza kusoma. Tafadhali usiandike mambo ya siri.",
    visitors: "Waliotembelea programu", today: "Leo", week: "Siku 7 zilizopita", all: "Jumla", once: "Kila simu inahesabiwa mara moja kwa siku. Majina hayahifadhiwi. Mji ni makadirio kutokana na mtandao.", list: "Ona vifaa (siku 7)", other: "Kompyuta au kingine", byDate: "Chagua tarehe", sTitle: "Shirikisha app hii", sText: "Mwalike rafiki asome na kutafakari pamoja nasi.", sBtn: "Shirikisha app", sCopied: "Link imenakiliwa. Ibandike kwenye ujumbe kwa rafiki yako.", sMsg: "Ungana nami kusoma Biblia kwa app ya Graedy Bible Study. Ni bure, kwa Kiswahili na Kiingereza.", fTitle: "Tutumie maoni yako", fText: "Tueleze tatizo au wazo. Ni kiongozi wa GBS tu anayeweza kusoma.", fPh: "Andika hapa...", fSend: "Tuma", fThanks: "Asante. Tumepokea ujumbe wako.", fNeed: "Andika ujumbe wako kwanza.", fList: "Maoni ya faragha", fNone: "Bado hakuna maoni.", fDone: "Futa", usedToday: "Kurasa zinazotumika zaidi leo", noTaps: "Bado hakuna ukurasa uliofunguliwa leo.", from: "Kuanzia", to: "Hadi", show: "Onyesha", date: "Tarehe", total: "Jumla", phones: "Simu tofauti", visitsN: "Matembezi", noVisits: "Hakuna waliotembelea tarehe hizi.",
    used: "Kurasa zinazotumika zaidi (siku 7)", tabs: ["Leo", "Ratiba", "Masomo", "Maswali", "Tafakari", "Kuhusu"], usedNote: "Mara ambazo simu zilifungua ukurasa, mara moja kwa siku." }
};

let F, A, db, auth, lang = "en", state = "loading", posts = [], reported = new Set(), open = {}, writing = {}, note = "", mod = false, helper = false, invites = [], myCode = "", asking = false, stats = null, joins = null, joinsNew = new Set();
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const store = { get: k => { try { return localStorage.getItem(k) || "" } catch (e) { return "" } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch (e) {} } };
const isMod = () => mod; // the main moderator
const isStaff = () => mod || helper; // main moderator or a helper
const signedInGoogle = () => auth.currentUser.providerData.length > 0;
const when = at => at ? at.toDate().toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit", year: "numeric" }) : "";

let started;
function start() {
  return started ||= (async () => {
    const [app, a, f] = await Promise.all([import(V + "firebase-app.js"), import(V + "firebase-auth.js"), import(V + "firebase-firestore-lite.js")]);
    A = a; F = f;
    const fb = app.initializeApp(CONFIG);
    auth = A.getAuth(fb); db = F.getFirestore(fb);
    await auth.authStateReady();
    if (!auth.currentUser) await A.signInAnonymously(auth);
  })().catch(e => { started = null; throw e });
}

async function load() {
  await start();
  // the rules let only the main moderator read the codes, so no email address is needed in this file
  mod = false; helper = false; invites = []; myCode = ""; reported = new Set();
  const denied = e => { if (e.code !== "permission-denied") throw e };
  if (signedInGoogle()) {
    try { invites = (await F.getDocs(F.collection(db, "invites"))).docs.map(d => ({ code: d.id, uid: d.data().uid || "", no: d.data().no || 0 })).sort((a, b) => a.no - b.no); mod = true } catch (e) { denied(e) }
  } else try {
    // a coordinator needs no account: their code is locked to this phone
    const mine = await F.getDoc(F.doc(db, "helpers", auth.currentUser.uid));
    myCode = mine.exists() ? mine.data().code : "";
    helper = !!myCode && store.get("gbs-code") === myCode;
  } catch (e) { denied(e) }
  if (isStaff()) reported = new Set((await F.getDocs(F.collection(db, "reports"))).docs.map(d => d.data().post));
  const snap = await F.getDocs(F.query(F.collection(db, "posts"), F.orderBy("at", "desc"), F.limit(50)));
  posts = snap.docs.map(d => ({ id: d.id, ...d.data() }));
  // comments show under their post straight away
  await Promise.all(posts.map(x => loadComments(x.id).catch(e => console.warn("comments not read", e.code || e))));
  await Promise.all(posts.map(loadReactions));
  // opening Reflect counts as seeing them
  const fresh = newOnes(posts);
  if (document.getElementById("med")) { news = fresh.length || news; markSeen(fresh) }
  // if the counter cannot be read, the meditations still show
  stats = mod ? await countVisits().catch(e => { console.error(e); return null }) : null;
  regions = mod ? await readRegions().catch(e => { console.error(e); return null }) : null;
  joins = mod ? await readJoins().catch(e => { console.error(e); return null }) : null;
  feedback = mod ? await readFeedback().catch(e => { console.error(e); return null }) : null;
  store.set("gbs-mod", mod ? "1" : "");
  if (joins && document.getElementById("med")) { const old = seenJoins(); joinsNew = new Set(joins.map(j => j.key).filter(k => !old.has(k))); store.set("gbs-joins-seen", JSON.stringify(joins.map(j => j.key))) }
  state = "list";
}
// reactions: one record per phone per button on each post; only the numbers are shown
const KINDS = { amen: ["\u{1F64F}", "Amen", "Amina"], bless: ["\u2764\uFE0F", "Blessed me", "Imenibariki"] };
async function loadReactions(p) {
  p.r = { amen: { n: 0 }, bless: { n: 0 } };
  p.others = [];
  try {
    (await F.getDocs(F.query(F.collection(db, "posts", p.id, "reactions"), F.limit(500)))).docs.forEach(d => {
      const x = d.data(), r = p.r[x.kind];
      if (r) { r.n++; if (x.uid === auth.currentUser.uid) r.mine = true; else p.others.push(p.id + "/" + d.id) }
    });
  } catch (e) { console.warn("reactions not read", e.code || e) } // the posts still show
}
const reaction = (p, kind) => {
  const r = p.r?.[kind] || { n: 0 }, k = KINDS[kind];
  return `<button data-m="react" data-k="${p.id}" data-v="${kind}" class="react${r.mine ? " mine" : ""}" aria-pressed="${!!r.mine}">${k[0]} ${k[lang === "en" ? 1 : 2]}${r.n ? " " + r.n : ""}</button>`;
};
// only the pressed button is redrawn, so a half-written comment is not lost
async function react(button) {
  const p = posts.find(x => x.id === button.dataset.k), kind = button.dataset.v;
  if (!p?.r) return;
  button.disabled = true;
  try {
    const r = p.r[kind], doc = F.doc(db, "posts", p.id, "reactions", auth.currentUser.uid + "_" + kind);
    if (r.mine) await F.deleteDoc(doc);
    else await F.setDoc(doc, { uid: auth.currentUser.uid, kind });
    r.mine = !r.mine; r.n += r.mine ? 1 : -1;
    button.outerHTML = reaction(p, kind);
  } catch (e) { console.error(e); button.disabled = false; alert(T[lang].fail) }
}

// share one post outside the app: the phone's share menu, or WhatsApp where there is none
async function share(id) {
  const p = posts.find(x => x.id === id);
  if (!p) return;
  const text = `${p.text}\n\n\u2014 ${p.name}, ${when(p.at)}\nGraedy Bible Study \u00b7 Jifunze kwa kuandika\n${location.origin}${location.pathname}`;
  if (navigator.share) try { await navigator.share({ text }) } catch (e) {} // closing the share menu is not an error
  else window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener");
}

// tell a writer about new reactions on their posts; what has been seen is kept on the phone
let news = 0;
const seen = () => { try { return new Set(JSON.parse(store.get("gbs-seen") || "[]")) } catch (e) { return new Set() } };
const newOnes = list => { const old = seen(); return list.filter(p => p.uid === auth.currentUser.uid).flatMap(p => p.others || []).filter(k => !old.has(k)) };
function markSeen(keys) {
  store.set("gbs-seen", JSON.stringify([...seen(), ...keys].slice(-1000)));
  document.getElementById("newsdot")?.remove();
  document.getElementById("newsbar")?.remove();
}
function announce(n, label) {
  markSeen([]); // clears an earlier notice
  if (!n) return;
  const t = T[document.documentElement.lang === "sw" ? "sw" : "en"];
  // the tab bar is redrawn on every tap, so the number is drawn with a style rule
  const dot = document.createElement("style");
  dot.id = "newsdot";
  dot.textContent = `nav button[data-t="4"]::after{content:"${n}";background:#c8141b;color:#fff;border-radius:9px;padding:0 6px;margin-left:3px;font-size:11px}`;
  const bar = document.createElement("button");
  bar.id = "newsbar";
  bar.textContent = `\u{1F514} ${label || t.news}: ${n}`;
  bar.style.cssText = "position:fixed;left:12px;right:12px;bottom:70px;z-index:9;padding:12px;border:0;border-radius:10px;background:#a50f15;color:#fff;font:inherit;font-weight:700";
  bar.onclick = () => document.querySelector('nav button[data-t="4"]').click();
  document.head.append(dot);
  document.body.append(bar);
}
async function notices() {
  const admin = store.get("gbs-mod") === "1";
  if (!admin && !store.get("gbs-name")) return; // only the admin and people who have written something
  await start();
  if (admin && auth.currentUser.providerData.length) {
    const old = seenJoins(), fresh = (await readJoins()).filter(j => !old.has(j.key)).length;
    if (fresh && !document.getElementById("med")) return announce(fresh, T[document.documentElement.lang === "sw" ? "sw" : "en"].jNews);
  }
  const mine = (await F.getDocs(F.query(F.collection(db, "posts"), F.where("uid", "==", auth.currentUser.uid), F.limit(30)))).docs.map(d => ({ id: d.id, ...d.data() }));
  await Promise.all(mine.map(loadReactions));
  if (!document.getElementById("med")) announce(newOnes(mine).length);
}

// the page is redrawn only after a comment is saved, so typed words are never lost
async function sendComment(button, id) {
  const t = T[lang], who = document.getElementById("cn-" + id), box = document.getElementById("c-" + id);
  const say = text => { document.getElementById("cm-" + id).textContent = text };
  const name = who.value.trim(), text = box.value.trim();
  if (!text) return say(t.need);
  store.set("gbs-name", name);
  button.disabled = true; say("");
  try {
    await F.addDoc(F.collection(db, "posts", id, "comments"), { name: name || t.anon, text, uid: auth.currentUser.uid, at: F.serverTimestamp() });
  } catch (e) { console.error(e); button.disabled = false; return say(t.fail) }
  delete writing[id];
  await run(() => loadComments(id));
}

// requests to join the WhatsApp groups: anyone may send one, only the moderator can read them
const phoneNumber = v => { const n = v.replace(/[\s().-]/g, ""); return /^0\d{9}$/.test(n) ? "+255" + n.slice(1) : /^\+?\d{9,15}$/.test(n) ? "+" + n.replace("+", "") : "" };
const seenJoins = () => { try { return new Set(JSON.parse(store.get("gbs-joins-seen") || "[]")) } catch (e) { return new Set() } };
async function readJoins() {
  const snap = await F.getDocs(F.query(F.collection(db, "joins"), F.orderBy("at", "desc"), F.limit(100)));
  // the key changes if the same phone sends again, so it counts as new
  return snap.docs.map(d => ({ id: d.id, ...d.data(), key: d.id + "/" + (d.data().at?.seconds || 0) }));
}
function joinsCard(list, t) {
  return `<div class="card"><h2>${t.jList} (${list.length})</h2>${list.length ? list.map(j => `<p><b>${esc(j.name)}</b> <small>${when(j.at)}</small>${joinsNew.has(j.key) ? ` <small style="color:#c8141b;font-weight:700">${t.jNew}</small>` : ""}<br><a href="https://wa.me/${esc(j.phone.replace(/\D/g, ""))}" target="_blank" rel="noopener">${esc(j.phone)}</a> <button data-m="joindel" data-k="${esc(j.id)}" class="link">${t.jDone}</button></p>`).join("") : `<p>${t.jNone}</p>`}</div>`;
}
// share the app, and send a private note that only the moderator can read
let fbDraft = "", fbNote = "", feedback = null;
function extraCards(t) {
  const btn = 'style="width:100%;font:inherit;font-weight:700;padding:12px;border:0;border-radius:8px;background:#c8141b;color:#fff"';
  return `<div class="card"><h2>${t.sTitle}</h2><p>${t.sText}</p><button ${btn} data-g="share">${t.sBtn}</button><p id="smsg"></p></div>
  <div class="card"><h2>${t.fTitle}</h2><p>${t.fText}</p><textarea id="fb" rows="4" maxlength="1000" placeholder="${t.fPh}" style="width:100%;font:inherit;padding:8px;margin-bottom:6px;border:1px solid #ccd;border-radius:8px">${esc(fbDraft)}</textarea><button ${btn} data-g="feedback">${t.fSend}</button><p id="fmsg" style="font-weight:600">${esc(fbNote)}</p></div>`;
}
document.addEventListener("input", e => { if (e.target.id === "fb") { fbDraft = e.target.value; fbNote = "" } });
document.addEventListener("click", async e => {
  const g = e.target.dataset?.g;
  if (!g) return;
  const t = T[document.documentElement.lang === "sw" ? "sw" : "en"];
  const say = (id, text) => { const p = document.getElementById(id); if (p) p.textContent = text };
  if (g === "share") {
    const url = location.origin + location.pathname;
    if (navigator.share) return navigator.share({ title: "Graedy Bible Study", text: t.sMsg, url }).catch(() => {});
    return navigator.clipboard.writeText(t.sMsg + "\n" + url).then(() => say("smsg", t.sCopied), () => say("smsg", url));
  }
  const text = fbDraft.trim();
  if (!text) return say("fmsg", t.fNeed);
  e.target.disabled = true;
  try {
    await start();
    await F.addDoc(F.collection(db, "feedback"), { text, uid: auth.currentUser.uid, at: F.serverTimestamp() });
    fbDraft = ""; fbNote = t.fThanks; document.getElementById("fb").value = ""; say("fmsg", fbNote);
  } catch (x) { console.error(x); say("fmsg", t.fail) }
  e.target.disabled = false;
});

async function readFeedback() {
  const snap = await F.getDocs(F.query(F.collection(db, "feedback"), F.orderBy("at", "desc"), F.limit(100)));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}
function feedbackCard(list, t) {
  return `<div class="card"><h2>${t.fList} (${list.length})</h2>${list.length ? list.map(f => `<p style="white-space:pre-wrap;margin-bottom:2px">${esc(f.text)}</p><p style="margin-top:0"><small>${when(f.at)}</small> <button data-m="fbdel" data-k="${esc(f.id)}" class="link">${t.fDone}</button></p>`).join("") : `<p>${t.fNone}</p>`}</div>`;
}

// joining: a link to the newcomers' WhatsApp group, where an admin approves each person. The app saves nothing.
const GROUP_LINK = "https://chat.whatsapp.com/I1wvlBHeyXGHPJEyqIMK4w";
window.gbsJoin = l => {
  const box = document.getElementById("join");
  if (!box) return;
  const t = T[l];
  box.innerHTML = `<div class="card"><h2>${t.jTitle}</h2><p>${t.jText}</p><p><b>${t.jNote}</b></p>
    <a href="${GROUP_LINK}" target="_blank" rel="noopener" style="display:block;text-align:center;text-decoration:none;font-weight:700;padding:12px;border-radius:8px;background:#c8141b;color:#fff">${t.jSend}</a><p><small>${t.jPrivate}</small></p></div>` + regionAbout(l) + extraCards(t);
};

// admin only: one book's timetable as a WhatsApp message (always Swahili, like the groups)
const MONTHS = ["JANUARI", "FEBRUARI", "MACHI", "APRILI", "MEI", "JUNI", "JULAI", "AGOSTI", "SEPTEMBA", "OKTOBA", "NOVEMBA", "DESEMBA"];
let timetableBook = "";
function timetableText(plan, books, code) {
  const first = plan.findIndex(e => e[2] === code);
  let last = first;
  plan.forEach((e, i) => { if (e[2] === code) last = i });
  while (plan[last + 1] && !plan[last + 1][1]) last++; // the prayer day that closes the book
  const lines = ["*GRAEDY BIBLE STUDY-GBS*", `*\u{1F58A}\uFE0F\u{1F4D6}\u{1F4DA}RATIBA YA USOMAJI WA KITABU CHA ${books[code][1].toUpperCase()}*`];
  let month = "";
  for (const e of plan.slice(first, last + 1)) {
    const m = e[0].slice(0, 7);
    if (m !== month) { month = m; lines.push("", `*${MONTHS[+m.slice(5) - 1]} ${m.slice(0, 4)}*`) }
    const what = !e[1] ? "Maombi" : e[1] === "R" ? "Marudio" : "Sura ya " + e[1].split("&").map(c => c.trim().padStart(2, "0")).join(" & ");
    lines.push(`Tar ${e[0].slice(8)} ${what}`);
  }
  lines.push("", "*GBS-JIFUNZE KWA KUANDIKA*");
  return lines.join("\n");
}
function timetableCard(t) {
  const now = new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10); // Tanzania date
  const codes = [...new Set(PLAN.filter(e => e[2]).map(e => e[2]))];
  const current = (PLAN.find(e => e[0] >= now && e[2]) || [])[2] || codes[codes.length - 1];
  const code = codes.includes(timetableBook) ? timetableBook : current;
  const name = c => BOOKS[c][document.documentElement.lang === "sw" ? 1 : 0];
  return `<div class="card"><h2>${t.tTitle}</h2><label>${t.tBook} <select id="ttbook" style="font:inherit;padding:6px">${codes.map(c => `<option value="${c}" ${c === code ? "selected" : ""}>${esc(name(c))}</option>`).join("")}</select></label>
    <textarea id="tttext" readonly rows="10" style="width:100%;box-sizing:border-box;font:inherit;margin:8px 0;padding:8px">${esc(timetableText(PLAN, BOOKS, code))}</textarea>
    <button id="ttcopy" style="width:100%;font:inherit;font-weight:700;padding:12px;border:0;border-radius:8px;background:#c8141b;color:#fff">${t.tCopy}</button><p id="ttmsg" role="status" style="font-weight:600"></p></div>`;
}
document.addEventListener("change", e => {
  if (e.target.id !== "ttbook") return;
  timetableBook = e.target.value;
  document.getElementById("tttext").value = timetableText(PLAN, BOOKS, timetableBook);
  document.getElementById("ttmsg").textContent = "";
});
document.addEventListener("click", async e => {
  if (e.target.id !== "ttcopy") return;
  const t = T[document.documentElement.lang === "sw" ? "sw" : "en"], box = document.getElementById("tttext");
  let ok = true;
  try { await navigator.clipboard.writeText(box.value) } catch (x) { box.select(); ok = document.execCommand("copy") }
  document.getElementById("ttmsg").textContent = ok ? t.tDone : t.tFail;
});

// helper codes: GBS, a Bible book and six random characters; each one works once
function newCode() {
  const pick = list => list[crypto.getRandomValues(new Uint32Array(1))[0] % list.length];
  const book = pick(Object.values(BOOKS))[1].toUpperCase().replace(/[^A-Z0-9]/g, "");
  return `GBS-${book}-${Array.from({ length: 6 }, () => pick("ABCDEFGHJKMNPQRSTUVWXYZ23456789")).join("")}`;
}
const codeText = c => `<code style="user-select:all;font-size:15px">${esc(c)}</code>`;
const copyButton = (c, t) => `<button data-m="codecopy" data-k="${esc(c)}" class="link">${t.tCopy}</button>`;
// Coordinator 1, 2, 3...: the number is saved with the code; a new code takes the lowest free number
const coName = (t, no) => no ? `<b>${t.hOne} ${no}</b><br>` : "";
const nextNo = () => { let n = 1; while (invites.some(c => c.no === n)) n++; return n };
function helpersCard(t) {
  const button = (m, c, label) => `<button data-m="${m}" data-k="${esc(c)}" class="link">${label}</button>`;
  return `<div class="card"><h2>${t.hTitle} (${invites.filter(c => c.uid).length})</h2><button data-m="invite" class="opt">${t.hMake}</button><p><small>${t.hHelp}</small></p>
    ${invites.map(c => `<p>${coName(t, c.no)}${codeText(c.code)} <small>${c.uid ? t.hUsed : t.hFree}</small><br>${copyButton(c.code, t)}${c.uid ? button("codereset", c.code, t.hReset) : ""}${button("codedel", c.code, t.del)}</p>`).join("")}</div>`;
}

async function loadComments(id) {
  const snap = await F.getDocs(F.query(F.collection(db, "posts", id, "comments"), F.orderBy("at", "asc"), F.limit(100)));
  open[id] = snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

// region: chosen by the member, never guessed; one record per phone, only the moderator can read them
const REGIONS = ["Arusha", "Dar es Salaam", "Dodoma", "Geita", "Iringa", "Kagera", "Katavi", "Kigoma", "Kilimanjaro", "Lindi", "Manyara", "Mara", "Mbeya", "Morogoro", "Mtwara", "Mwanza", "Njombe", "Pwani", "Rukwa", "Ruvuma", "Shinyanga", "Simiyu", "Singida", "Songwe", "Tabora", "Tanga", "Kaskazini Pemba", "Kusini Pemba", "Kaskazini Unguja", "Kusini Unguja", "Mjini Magharibi", "Outside Tanzania"];
const R = {
  en: { ask: "Which region are you in?", why: "Optional. It helps us know where GBS readers are. No name is saved with it.", pick: "Choose a region", save: "Save", skip: "Skip", mine: "Your region", change: "Change", out: "Outside Tanzania", byRegion: "Phones by region", none: "Not said (last 30 days)" },
  sw: { ask: "Uko mkoa gani?", why: "Si lazima. Inatusaidia kujua wasomaji wa GBS wako wapi. Jina halihifadhiwi pamoja nayo.", pick: "Chagua mkoa", save: "Hifadhi", skip: "Ruka", mine: "Mkoa wako", change: "Badilisha", out: "Nje ya Tanzania", byRegion: "Simu kwa mkoa", none: "Hawajasema (siku 30)" }
};
const regionName = (name, t) => name === "Outside Tanzania" ? t.out : esc(name);
let regionOpen = false, regions = null;
const regionForm = t => {
  const mine = store.get("gbs-region");
  return `<h2>${t.ask}</h2><p>${t.why}</p><select id="rsel" style="width:100%;font:inherit;padding:10px;border:1px solid #ccd;border-radius:8px"><option value="">${t.pick}</option>${REGIONS.map(x => `<option value="${x}" ${x === mine ? "selected" : ""}>${regionName(x, t)}</option>`).join("")}</select>
    <button class="opt" data-g="rsave">${t.save}</button><button class="link" data-g="rskip">${t.skip}</button><p id="rres"></p>`;
};
// on Today the question shows until it is answered or skipped; in About it can be changed at any time
window.gbsRegion = l => {
  const box = document.getElementById("region");
  if (box) box.innerHTML = store.get("gbs-region") ? "" : `<div class="card">${regionForm(R[l])}</div>`;
};
const regionAbout = l => {
  const t = R[l], mine = store.get("gbs-region");
  return `<div class="card">${regionOpen ? regionForm(t) : `<p>${t.mine}: <b>${mine && mine !== "skip" ? regionName(mine, t) : "-"}</b> <button class="link" data-g="rchange">${t.change}</button></p>`}</div>`;
};
async function saveRegion(region) {
  store.set("gbs-region", region);
  if (["localhost", "127.0.0.1"].includes(location.hostname)) return;
  await start();
  if (auth.currentUser.providerData.length) return; // the moderator is not counted
  await F.setDoc(F.doc(db, "regions", auth.currentUser.uid), { region });
}
document.addEventListener("click", async e => {
  const g = e.target.dataset?.g;
  if (g !== "rsave" && g !== "rskip" && g !== "rchange") return;
  const l = document.documentElement.lang === "sw" ? "sw" : "en";
  if (g === "rchange") { regionOpen = true; return window.gbsJoin(l) }
  const value = g === "rsave" ? document.getElementById("rsel").value : store.get("gbs-region") || "skip";
  if (!value) return;
  try { if (g === "rsave") await saveRegion(value); else store.set("gbs-region", value) }
  catch (x) { console.warn("region not saved", x.code || x); store.set("gbs-region", ""); document.getElementById("rres").textContent = T[l].fail; return }
  regionOpen = false;
  window.gbsRegion(l);
  window.gbsJoin(l);
});
async function readRegions() {
  const back = new Date(); back.setDate(back.getDate() - 29);
  const [chosen, seen] = await Promise.all([
    F.getDocs(F.query(F.collection(db, "regions"), F.limit(3000))),
    F.getDocs(F.query(F.collection(db, "visits"), F.where("day", ">=", dayOf(back)), F.limit(3000)))
  ]);
  const count = {}, said = new Set();
  chosen.docs.forEach(d => { said.add(d.id); const r = d.data().region; count[r] = (count[r] || 0) + 1 });
  const silent = new Set(seen.docs.map(d => d.id.slice(11)).filter(id => !said.has(id))).size;
  return { count, silent };
}
const regionCard = (s, t) => {
  const rows = Object.entries(s.count).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const row = (name, n) => `<div style="display:flex;justify-content:space-between;border-bottom:1px solid #eee;padding:4px 0"><span>${name}</span><b>${n}</b></div>`;
  return `<div class="card"><h2>${t.byRegion}</h2>${rows.map(([name, n]) => row(regionName(name, t), n)).join("")}${row(t.none, s.silent)}</div>`;
};

// visitors: one record per phone per day, holding only the date; only the moderator can read them
const dayOf = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");

// only the kind of device is saved, never its name or number
const deviceType = () => /Android/i.test(navigator.userAgent) ? "Android" : /iPhone|iPad|iPod/i.test(navigator.userAgent) ? "iPhone" : "Other";

// approximate city from the internet address, looked up by GeoJS; the address itself is not saved
async function cityGuess() {
  try {
    const stop = new AbortController();
    setTimeout(() => stop.abort(), 5000);
    const g = await (await fetch("https://get.geojs.io/v1/ip/geo.json", { signal: stop.signal })).json();
    return [g.city || g.region, g.country_code].filter(Boolean).join(", ").slice(0, 60);
  } catch (e) { return "" }
}

async function visit() {
  if (["localhost", "127.0.0.1"].includes(location.hostname)) return;
  const day = dayOf(new Date());
  if (store.get("gbs-visit") === day) return;
  await start();
  if (auth.currentUser.providerData.length) return; // the moderator is not counted
  await F.setDoc(F.doc(db, "visits", day + "_" + auth.currentUser.uid), { day, device: deviceType(), city: await cityGuess() });
  store.set("gbs-visit", day);
}

// which tabs are used: one record per phone per day per tab, holding only the date and the tab number
async function tap(tab) {
  if (["localhost", "127.0.0.1"].includes(location.hostname)) return;
  const day = dayOf(new Date()), key = "gbs-tab-" + tab;
  if (store.get(key) === day) return;
  await start();
  if (auth.currentUser.providerData.length) return;
  await F.setDoc(F.doc(db, "taps", day + "_" + auth.currentUser.uid + "_" + tab), { day, tab });
  store.set(key, day);
}
const tapped = tab => tap(tab).catch(e => console.warn("tab not counted", e.code || e));
document.addEventListener("click", e => { const t = e.target.dataset?.t; if (t !== undefined && e.target.closest("nav")) { tapped(+t); if (t !== "4") news = 0 } }, true);

async function countTabs(from) {
  const n = [0, 0, 0, 0, 0, 0];
  (await F.getDocs(F.query(F.collection(db, "taps"), F.where("day", ">=", from), F.limit(3000)))).docs.forEach(d => n[d.data().tab]++);
  return n;
}

async function countVisits() {
  const visits = F.collection(db, "visits");
  const count = async q => (await F.getCount(q)).data().count;
  const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return d });
  const [all, ...each] = await Promise.all([count(visits), ...days.map(d => count(F.query(visits, F.where("day", "==", dayOf(d)))))]);
  const recent = (await F.getDocs(F.query(visits, F.where("day", ">=", dayOf(days[0])), F.orderBy("day", "desc"), F.limit(300)))).docs.map(d => d.data());
  const tabs = await countTabs(dayOf(days[0])).catch(e => { console.error(e); return null });
  const todayTabs = await countTabs(dayOf(days[6])).catch(e => { console.error(e); return null });
  return { all, recent, tabs, todayTabs, days: days.map((d, i) => ({ date: d.getDate() + "/" + (d.getMonth() + 1), n: each[i] })) };
}

// visits between two dates chosen by the moderator
let range = null;
async function loadRange(from, to) {
  if (from > to) [from, to] = [to, from];
  const q = F.query(F.collection(db, "visits"), F.where("day", ">=", from), F.where("day", "<=", to), F.orderBy("day", "desc"), F.limit(3000));
  // the record id is day_phone, so the part after the day tells phones apart without naming them
  range = { from, to, rows: (await F.getDocs(q)).docs.map(d => ({ ...d.data(), phone: d.id.slice(11) })) };
}

const shortDay = d => d.slice(8) + "/" + d.slice(5, 7) + "/" + d.slice(0, 4);
const visitLine = (v, t) => `<p style="margin:6px 0">${esc(shortDay(v.day))} · ${v.device === "Android" || v.device === "iPhone" ? v.device : t.other}${v.city ? " · " + esc(v.city) : ""}</p>`;

function rangeBox(t) {
  const today = dayOf(new Date()), input = 'type="date" style="font:inherit;padding:6px;border:1px solid #ccd;border-radius:8px;margin:0 8px 8px 4px"';
  let html = `<p style="margin:14px 0 6px"><b>${t.byDate}</b></p><label>${t.from}<input id="vfrom" ${input} value="${esc(range ? range.from : today)}"></label><label>${t.to}<input id="vto" ${input} value="${esc(range ? range.to : today)}"></label><button class="opt" data-m="range">${t.show}</button>`;
  if (!range) return html;
  if (!range.rows.length) return html + `<p>${t.noVisits}</p>`;
  const days = {};
  range.rows.forEach(v => {
    const d = days[v.day] ||= [0, 0, 0, 0];
    d[0]++;
    d[v.device === "Android" ? 1 : v.device === "iPhone" ? 2 : 3]++;
  });
  const row = (cells, bold) => `<tr style="${bold ? "font-weight:700;" : ""}border-bottom:1px solid #eee">${cells.map((c, i) => `<td style="padding:4px;text-align:${i ? "right" : "left"}">${c}</td>`).join("")}</tr>`;
  const sum = [0, 1, 2, 3].map(i => Object.values(days).reduce((a, d) => a + d[i], 0));
  html += `<p>${t.visitsN}: <b>${range.rows.length}</b> · ${t.phones}: <b>${new Set(range.rows.map(v => v.phone)).size}</b></p>
  <table style="width:100%;border-collapse:collapse;font-size:13px">${row([t.date, t.total, "Android", "iPhone", t.other], true)}${Object.keys(days).sort().reverse().map(d => row([esc(shortDay(d)), ...days[d]])).join("")}${row([t.total, ...sum], true)}</table>
  <details style="margin-top:8px"><summary style="cursor:pointer;color:#a50f15;font-weight:600">${t.byDate}: ${range.rows.length}</summary>${range.rows.map(v => visitLine(v, t)).join("")}</details>`;
  return html;
}

const tabBars = (n7, t) => n7.map((n, i) => [t.tabs[i], n]).sort((a, b) => b[1] - a[1]).map(([name, n]) => `<div style="display:flex;gap:8px;align-items:center;margin:3px 0"><span style="width:80px">${name}</span><div style="flex:1"><div style="height:12px;width:${Math.round(n / Math.max(1, ...n7) * 100)}%;background:#a50f15"></div></div><span>${n}</span></div>`).join("");

function visitorCard(s, t) {
  const top = Math.max(1, ...s.days.map(d => d.n));
  const box = (label, n) => `<div style="flex:1;background:#f4f4f6;border-radius:8px;padding:8px"><small>${label}</small><div style="font-size:24px;font-weight:700">${n}</div></div>`;
  return `<div class="card"><h2>${t.visitors}</h2><div style="display:flex;gap:8px">${box(t.today, s.days[6].n)}${box(t.week, s.days.reduce((a, d) => a + d.n, 0))}${box(t.all, s.all)}</div>
  <div style="display:flex;gap:6px;align-items:flex-end;margin-top:12px;text-align:center;font-size:11px">${s.days.map(d => `<div style="flex:1">${d.n}<div style="height:${Math.round(d.n / top * 60)}px;background:#a50f15"></div>${d.date}</div>`).join("")}</div>
  ${s.todayTabs ? `<p style="margin:12px 0 4px"><b>${t.usedToday}</b></p>` + (s.todayTabs.some(n => n) ? tabBars(s.todayTabs, t) : `<p>${t.noTaps}</p>`) : ""}
  ${s.tabs ? `<p style="margin:12px 0 4px"><b>${t.used}</b></p>` + tabBars(s.tabs, t) + `<p><small>${t.usedNote}</small></p>` : ""}
  <details style="margin-top:12px"><summary style="cursor:pointer;color:#a50f15;font-weight:600">${t.list}</summary>${s.recent.map(v => `<p style="margin:6px 0">${esc(v.day.slice(8) + "/" + v.day.slice(5, 7) + "/" + v.day.slice(0, 4))} · ${v.device === "Android" || v.device === "iPhone" ? v.device : t.other}${v.city ? " · " + esc(v.city) : ""}</p>`).join("")}</details>
  ${rangeBox(t)}
  <p><small>${t.once}</small></p></div>`;
}

function entry(x, key) {
  const mine = x.uid === auth.currentUser.uid;
  return `<p><b>${esc(x.name)}</b> <small>${when(x.at)}</small>${reported.has(key) ? ` <small style="color:#c8141b">&#9873; ${T[lang].reported}</small>` : ""}</p>
  <p style="white-space:pre-wrap">${esc(x.text)}</p>
  <p>${mine || isStaff() ? `<button data-m="del" data-k="${key}" class="link">${T[lang].del}</button>` : ""}${mine ? "" : `<button data-m="report" data-k="${key}" class="link">${T[lang].report}</button>`}</p>`;
}

function render() {
  const box = document.getElementById("med");
  if (!box) return;
  const t = T[lang];
  const card = (h, b) => `<div class="card"><h2>${h}</h2>${b}</div>`;
  const field = 'style="width:100%;font:inherit;padding:8px;margin-bottom:6px;border:1px solid #ccd;border-radius:8px"';
  let html = "<style>#med .link{border:0;background:none;color:#a50f15;padding:4px 12px 4px 0;font-weight:600}#med .react{border:1px solid #ddd;background:#fff;color:#222;border-radius:16px;padding:6px 12px;margin:0 8px 8px 0;font:inherit;font-size:14px}#med .react.mine{border-color:#a50f15;background:#fdecee;font-weight:700}</style>";
  if (note) html += `<div class="card"><p>${esc(note)}</p></div>`;
  if (news && state === "list") html += `<div class="card"><p><b>\u{1F514} ${t.news}: ${news}</b></p></div>`;
  if (state === "loading") html += card(t.title, `<p>${t.loading}</p>`);
  if (state === "join") html += card(t.title, `<p>${t.code}</p><input id="code" ${field} autocomplete="off"><button class="opt" data-m="join">${t.join}</button>`);
  if (state === "list") {
    if (asking && !signedInGoogle() && !isStaff()) html += card(t.hTitle, `<p>${t.hAsk}</p><input id="hcode" ${field} autocomplete="off" autocapitalize="characters" placeholder="GBS-..."><button class="opt" data-m="redeem">${t.join}</button>`);
    if (isMod() && joins && joins.length) html += joinsCard(joins, t);
    if (isMod() && feedback) html += feedbackCard(feedback, t);
    if (isMod()) html += helpersCard(t);
    if (isStaff()) html += timetableCard(t);
    if (isMod() && stats) html += visitorCard(stats, t);
    if (isMod() && regions) html += regionCard(regions, R[lang]);
    html += card(t.title, `<input id="who" ${field} maxlength="40" placeholder="${t.name}" value="${esc(store.get("gbs-name"))}">
      <textarea id="msg" ${field} rows="4" maxlength="3000" placeholder="${t.ph}">${esc(store.get("gbs-draft"))}</textarea>
      <button class="opt" data-m="post">${t.post}</button><p><small>${t.nameTip}<br>${t.care}</small></p>`);
    html += posts.length ? posts.map(p => `<div class="card">${entry(p, p.id)}<div>${reaction(p, "amen")}${reaction(p, "bless")}<button data-m="share" data-k="${p.id}" class="react">\u{1F4E4} ${t.share}</button></div>
      ${(open[p.id] || []).map(c => `<div style="border-top:1px solid #eee;margin-left:12px">${entry(c, p.id + "/" + c.id)}</div>`).join("")}
      ${writing[p.id] ? `<input id="cn-${p.id}" ${field} maxlength="40" placeholder="${t.name}" value="${esc(store.get("gbs-name"))}"><textarea id="c-${p.id}" ${field} rows="2" maxlength="1000" placeholder="${t.comment}"></textarea><button class="opt" data-m="comment" data-k="${p.id}">${t.send}</button><p id="cm-${p.id}" style="color:#c8141b;font-weight:600"></p>`
        : `<button data-m="open" data-k="${p.id}" class="link">&#128172; ${t.comment}</button>`}</div>`).join("") : `<p class="note">${t.none}</p>`;
  }
  if (auth && state !== "loading") {
    const link = (m, label) => `<button data-m="${m}" class="link">${label}</button>`;
    // a coordinator must not use Google sign-in here: it would unlock their code from this phone
    html += signedInGoogle() ? link("out", t.out) : helper ? link("coout", t.coOut) : link("cocode", t.coIn) + (myCode ? "" : link("mod", t.mod));
  }
  box.innerHTML = html;
}

async function run(job) {
  note = "";
  try { await job() } catch (e) { console.error(e); note = T[lang].fail; if (state === "loading") state = "error" }
  render();
}
const refresh = () => run(load);

window.gbsMed = l => { lang = l; render(); if (state !== "list" && state !== "join") { state = "loading"; render() } refresh() };

const nameNow = () => { const n = document.getElementById("who").value.trim(); if (n) store.set("gbs-name", n); return n };
const ref = key => { const [p, c] = key.split("/"); return c ? F.doc(db, "posts", p, "comments", c) : F.doc(db, "posts", p) };

// the name is remembered as it is typed, so deleting it also sticks
document.addEventListener("input", e => { if (e.target.id === "msg") store.set("gbs-draft", e.target.value); if (e.target.id === "who") store.set("gbs-name", e.target.value.trim()) });
document.addEventListener("click", async e => {
  const m = e.target.dataset?.m, k = e.target.dataset?.k, t = T[lang];
  if (!m || !e.target.closest("#med")) return;
  if (m === "react") return react(e.target);
  if (m === "share") return share(k);
  if (m === "fbdel") return confirm(t.sure) ? run(async () => { await F.deleteDoc(F.doc(db, "feedback", k)); feedback = await readFeedback() }) : undefined;
  if (m === "range") {
    const from = document.getElementById("vfrom").value, to = document.getElementById("vto").value;
    return from && to ? run(() => loadRange(from, to)) : undefined;
  }
  if (m === "codecopy") return navigator.clipboard.writeText(k).then(() => { e.target.textContent = "\u2713" }, () => alert(k));
  if (m === "comment") return sendComment(e.target, k);
  const uid = () => auth.currentUser.uid;
  if (m === "mod") {
    // the popup must open straight from the tap, so nothing is awaited before it
    return run(async () => {
      await A.signInWithPopup(auth, new A.GoogleAuthProvider());
      state = "loading"; open = {}; await load();
      if (!mod) { await A.signOut(auth); await A.signInAnonymously(auth); await load(); note = t.notMod }
    });
  }
  e.target.disabled = true;
  await run(async () => {
    if (m === "join") {
      const code = document.getElementById("code").value.trim().toLowerCase();
      try { await F.setDoc(F.doc(db, "members", uid()), { code }) } catch (x) { if (x.code === "permission-denied") { note = t.badCode; return } throw x }
      await load();
    } else if (m === "post") {
      const name = nameNow(), text = document.getElementById("msg").value.trim();
      if (!text) { note = t.need; return }
      await F.addDoc(F.collection(db, "posts"), { name: name || t.anon, text, uid: uid(), at: F.serverTimestamp() });
      store.set("gbs-draft", "");
      await load();
    } else if (m === "open") {
      writing[k] = true;
      await loadComments(k);
    } else if (m === "invite") {
      await F.setDoc(F.doc(db, "invites", newCode()), { at: F.serverTimestamp(), no: nextNo() });
      await load();
    } else if (m === "codedel" || m === "codereset") {
      // Reset frees the code for another phone; Delete ends it
      if (!confirm(t.sure)) return;
      const code = invites.find(c => c.code === k);
      if (code?.uid) await F.deleteDoc(F.doc(db, "helpers", code.uid));
      if (m === "codedel") await F.deleteDoc(F.doc(db, "invites", k));
      else await F.updateDoc(F.doc(db, "invites", k), { uid: "" });
      await load();
    } else if (m === "cocode") {
      asking = true;
    } else if (m === "coout") {
      // only forget the code; the phone keeps its identity so the same code works again
      store.set("gbs-code", ""); asking = false;
      await load();
    } else if (m === "redeem") {
      // the first time, saving the coordinator and locking the code to this phone happen together
      const code = document.getElementById("hcode").value.trim().toUpperCase().replace(/\s+/g, "");
      if (!/^GBS-[A-Z0-9]+-[A-Z0-9]{6}$/.test(code)) { note = t.hBad; return }
      if (myCode) { if (code !== myCode) { note = t.hBad; return } }
      else {
        const batch = F.writeBatch(db);
        batch.set(F.doc(db, "helpers", uid()), { code, at: F.serverTimestamp() });
        batch.update(F.doc(db, "invites", code), { uid: uid() });
        try { await batch.commit() } catch (x) { if (["permission-denied", "not-found"].includes(x.code)) { note = t.hBad; return } throw x }
      }
      store.set("gbs-code", code); asking = false;
      await load();
      note = t.hOk;
    } else if (m === "del") {
      if (!confirm(t.sure)) return;
      const [p, c] = k.split("/");
      if (!c && isStaff()) { await loadComments(p); for (const x of open[p]) await F.deleteDoc(ref(p + "/" + x.id)) }
      await F.deleteDoc(ref(k));
      if (!c) delete open[p];
      await load();
    } else if (m === "joindel") {
      if (!confirm(t.sure)) return;
      await F.deleteDoc(F.doc(db, "joins", k));
      await load();
    } else if (m === "report") {
      await F.addDoc(F.collection(db, "reports"), { post: k, uid: uid(), at: F.serverTimestamp() });
      note = t.thanks;
    } else if (m === "out") {
      await A.signOut(auth); await A.signInAnonymously(auth); open = {}; state = "loading"; await load();
    }
  });
});

if (document.getElementById("region")) window.gbsRegion(document.documentElement.lang === "sw" ? "sw" : "en");
visit().catch(e => console.warn("visit not counted", e.code || e));
notices().catch(e => console.warn("notices not checked", e.code || e));
window.gbsJoin(document.documentElement.lang === "sw" ? "sw" : "en"); // if About is already open
tapped(0); // the app opens on Today
