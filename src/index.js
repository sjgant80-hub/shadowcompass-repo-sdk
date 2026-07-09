// shadowcompass-repo SDK · sovereign single-file library · MIT · AI-Native Solutions
// Extracted from shadowcompass-repo/index.html · 124925 bytes of source logic
// Public-safe: no primes/glyphs/dyad references

/* ═══════════════════════════════════════════════════════════════════ */
/*  ShadowCompass v2 · sovereign · v20.1 · phi is home                  */
/* ═══════════════════════════════════════════════════════════════════ */
const VERSION = '2.0.0';
const PRIME   = 233;
const SEED    = 'v20.1';
// ─── crisis keywords (from your legal pack) ───
const CRISIS_KEYWORDS = [
  'suicide','suicidal','kill myself','end my life','want to die',
  'better off dead','self harm','self-harm','cutting','hang myself',
  'overdose','jump off','no reason to live','wish i was dead'
];
function detectCrisis(text) {
  const t = (text || '').toLowerCase();
  return CRISIS_KEYWORDS.some(k => t.includes(k));
}
function crisisIntervention() {
  alert(
    "⚠ I'm concerned about what you shared.\n\n" +
    "Please reach out for immediate help:\n" +
    "USA · 988 (Suicide & Crisis Lifeline)\n" +
    "UK · 116 123 (Samaritans, free 24/7) or 999\n" +
    "EU · 112\n\n" +
    "ShadowCompass is not equipped to handle crisis. " +
    "Please contact a mental health professional or crisis service now."
  );
  go('crisis');
}
/* ─── legal modal gate · returning users go straight to chat ─── */
(function legalGate() {
  if (localStorage.getItem('sc_legal_accepted_v2')) {
    // returning user · chat is the page · skip intro
    // but only if URL doesn't specify a deep link
    if (!location.search.includes('status=')) {
      setTimeout(() => go('chat'), 50);
    }
  }
    btn.disabled = !e.target.checked;
    btn.style.opacity = e.target.checked ? '1' : '0.4';
  });
    localStorage.setItem('sc_legal_accepted_v2', JSON.stringify({
      ts: new Date().toISOString(),
      version: VERSION,
      ua: navigator.userAgent.slice(0, 100)
    }));
    const l = LICENCE.load();
    if (!l.tier && !l.trialUsed) {
      LICENCE.save({
        tier: 'trial',
        startedAt: Date.now(),
        expires: Date.now() + 14 * 86400000,
        trialUsed: true,
        autoStarted: true
      });
      renderTierTag();
    }
    setTimeout(() => go('chat'), 100);
  });
})();
function showLegal() {
  localStorage.removeItem('sc_legal_accepted_v2');
}
/* ─── screen router ─── */
function go(screen) {
  const id = 'screen-' + screen;
  if (screen === 'journal') renderJournal();
  if (screen === 'settings') renderSettings();
  if (screen === 'individuation') renderIndividuation();
  if (screen === 'practice') renderPractice();
  if (screen === 'chat') chat_init();
  if (screen === 'hub') chat_renderXP();
}
function chat_renderXP() {
  const xp = parseInt(localStorage.getItem('sc_xp') || '0', 10);
  const done = (JSON.parse(localStorage.getItem('sc_quests_done') || '[]') || []).length;
  // surface on hub if container exists
  if (c) {
    if (xp > 0 || done > 0) {
      c.style.display = 'block';
      c.innerHTML = `
        <div style="display:flex;gap:18px;flex-wrap:wrap;justify-content:center;padding:14px;background:var(--glass);border:1px solid var(--border);margin-bottom:18px;">
          <span style="font-family:'Courier Prime',monospace;font-size:11px;letter-spacing:0.15em;color:var(--muted);">INTEGRATION DEPTH</span>
          <span style="font-family:'Cormorant Garamond',serif;font-size:18px;color:var(--gold);">${xp} <span style="font-size:11px;color:var(--muted);font-family:monospace;">XP</span></span>
          <span style="font-family:'Cormorant Garamond',serif;font-size:18px;color:var(--gold);">${done} <span style="font-size:11px;color:var(--muted);font-family:monospace;">QUESTS DONE</span></span>
        </div>`;
    } else {
      c.style.display = 'none';
    }
  }
  return { xp, done };
}
const LICENCE = {
  load() {
    try { return JSON.parse(localStorage.getItem('sc_licence') || '{}'); }
    catch { return {}; }
  },
  save(l) { localStorage.setItem('sc_licence', JSON.stringify(l)); },
  isPro() {
    const l = this.load();
    if (!l.tier) return false;
    if (l.tier === 'trial') {
      const now = Date.now();
      return l.expires && now < l.expires;
    }
    return ['pro','guild','sovereign-pro'].includes(l.tier);
  },
  tier() {
    const l = this.load();
    if (!l.tier) return 'sovereign';
    if (l.tier === 'trial') {
      const left = (l.expires - Date.now()) / 86400000;
      return left > 0 ? `trial · ${Math.ceil(left)}d left` : 'trial · expired';
    }
    return l.tier;
  }
};
function licence_startTrial() {
  const l = LICENCE.load();
  if (l.trialUsed) {
    alert('Trial already used on this device.\n\nEnter a permanent licence key, or continue with the free tools.');
    return;
  }
  const expires = Date.now() + 14 * 86400000;
  LICENCE.save({ tier: 'trial', startedAt: Date.now(), expires, trialUsed: true });
  alert('✦ 14-day Pro trial activated.\n\nAll pro tools are now unlocked. Your shadow journal is yours forever, even after the trial ends.');
  renderTierTag();
  go('hub');
}
function licence_enterKey() {
  const k = prompt('Enter your ShadowCompass licence key:\n\n(Pro keys begin with SC-PRO- · get one from the Pro tier card.)');
  if (!k) return;
  if (/^SC-PRO-[A-Z0-9]{4,}-[A-Z0-9]{4,}/i.test(k)) {
    LICENCE.save({ tier: 'pro', key: k, activatedAt: Date.now() });
    alert('✦ Licence activated. All Pro tools unlocked permanently.');
    renderTierTag();
    go('hub');
  } else {
    alert('That doesn\'t look like a valid licence key. Format: SC-PRO-XXXX-XXXX-XXXX');
  }
}
const LEMON_LINKS = {
  explorer:  'https://shadowcompass.lemonsqueezy.com/buy/f3955671-f686-44e5-b41c-ade62d0802a2',
  alchemist: 'https://shadowcompass.lemonsqueezy.com/buy/98981253-5fd7-4a39-ab5c-12b3e8e8c82d'
};
function licence_buy(plan) {
  plan = plan || 'explorer';
  const link = LEMON_LINKS[plan];
  if (!link) return;
  // mark pending so we can claim on return
  localStorage.setItem('sc_pending_checkout', JSON.stringify({ plan, ts: Date.now() }));
  // success URL routes back here · checkout-success screen detects + activates
  const successUrl = location.origin + location.pathname + '?status=success&plan=' + plan;
}
// On page load, check for Lemon Squeezy return params
(function checkCheckoutReturn() {
  const params = new URLSearchParams(location.search);
  const status = params.get('status');
  if (status === 'success') {
    const plan = params.get('plan') || 'explorer';
    LICENCE.save({
      tier: 'pro',
      plan,
      activatedAt: Date.now()
    });
    localStorage.removeItem('sc_pending_checkout');
    history.replaceState({}, '', location.pathname);
    setTimeout(() => alert('✦ Payment received · ' + (plan === 'alchemist' ? 'Alchemist lifetime' : 'Explorer subscription') + ' active on this device.\n\nCheck your email for your licence key — paste it in Settings to activate on other devices.'), 400);
  } else if (status === 'cancel' || params.get('checkout') === 'cancelled') {
    localStorage.removeItem('sc_pending_checkout');
    history.replaceState({}, '', location.pathname);
    setTimeout(() => alert('No payment taken · your trial continues. Come back any time.'), 400);
  }
})();
function renderTierTag() {
  const t = LICENCE.tier();
  if (LICENCE.isPro()) {
    tag.innerHTML = `<span class="badge-tier pro">${t.toUpperCase()}</span>`;
  } else {
    tag.textContent = 'FREE READING';
  }
}
function goPro(mode) {
  if (LICENCE.isPro()) {
    go(mode);
  } else {
    go('pro-lock');
  }
}
/* ─── IndexedDB journal ─── */
const DB_NAME = 'shadowcompass';
const DB_VER  = 1;
let db = null;
function openDB() {
  return new Promise((resolve, reject) => {
    const r = indexedDB.open(DB_NAME, DB_VER);
    r.onupgradeneeded = (e) => {
      const d = e.target.result;
      if (!d.objectStoreNames.contains('entries')) {
        const s = d.createObjectStore('entries', { keyPath: 'id', autoIncrement: true });
        s.createIndex('ts', 'ts');
        s.createIndex('tool', 'tool');
      }
      if (!d.objectStoreNames.contains('practice')) {
        d.createObjectStore('practice', { keyPath: 'date' });
      }
    };
    r.onsuccess = (e) => { db = e.target.result; resolve(db); };
    r.onerror = reject;
  });
}
openDB();
function saveEntry(entry) {
  return new Promise(async (resolve, reject) => {
    if (!db) await openDB();
    const tx = db.transaction('entries', 'readwrite');
    const s = tx.objectStore('entries');
    entry.ts = entry.ts || Date.now();
    entry.version = VERSION;
    const r = s.add(entry);
    r.onsuccess = () => resolve(r.result);
    r.onerror = reject;
  });
}
function allEntries() {
  return new Promise(async (resolve, reject) => {
    if (!db) await openDB();
    const tx = db.transaction('entries', 'readonly');
    const s = tx.objectStore('entries');
    const r = s.getAll();
    r.onsuccess = () => resolve(r.result.sort((a,b) => b.ts - a.ts));
    r.onerror = reject;
  });
}
async function clearEntries() {
  if (!db) await openDB();
  const tx = db.transaction('entries', 'readwrite');
  tx.objectStore('entries').clear();
  return new Promise((res) => { tx.oncomplete = res; });
}
async function renderJournal() {
  const entries = await allEntries();
  if (!entries.length) {
    list.innerHTML = '<div class="journal-empty">No entries yet. Take a reading and save it — it will appear here.</div>';
    return;
  }
  list.innerHTML = entries.map(e => {
    const d = new Date(e.ts).toLocaleString();
    const archetype = e.archetype || e.title || '—';
    const snippet = (e.reflection || e.summary || e.input || '').slice(0, 240);
    return `<div class="journal-entry" onclick="alert('Entry detail view coming soon. For now you can download your whole journal from the buttons above.')">
      <div class="journal-meta">${e.tool} · ${d}</div>
      <div class="journal-archetype">${archetype}</div>
      <div class="journal-snippet">${snippet}${snippet.length === 240 ? '…' : ''}</div>
    </div>`;
  }).join('');
}
async function journal_export() {
  const entries = await allEntries();
  const blob = new Blob([JSON.stringify({
    exported_at: new Date().toISOString(),
    version: VERSION,
    seed: SEED,
    entries
  }, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `shadowcompass-journal-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
async function journal_import(ev) {
  const f = ev.target.files[0]; if (!f) return;
  const text = await f.text();
  try {
    const data = JSON.parse(text);
    if (!data.entries) throw new Error('Not a ShadowCompass export.');
    for (const e of data.entries) {
      delete e.id;
      await saveEntry(e);
    }
    alert(`✓ Restored ${data.entries.length} entries to your journal.`);
    renderJournal();
  } catch (err) {
    alert('Restore failed: ' + err.message);
  }
}
async function journal_clear() {
  if (!confirm('Wipe everything in your journal? This cannot be undone.\n\nDownload your journal first if you want to keep it.')) return;
  await clearEntries();
  renderJournal();
}
/* ═══════════════════════════════════════════════════════════════════ */
/*  TOOL 1 · SHADOW MIRROR (3-Q quiz · 8 archetypes)                    */
/* ═══════════════════════════════════════════════════════════════════ */
const MIRROR_QUESTIONS = [
  {
    text: "When someone wrongs you, what do you <em>actually</em> do?",
    options: [
      "Stay calm. Forgive. Move on. (Or tell yourself you do.)",
      "Replay it for days. Build a case in your head.",
      "Withdraw. Go cold. Let them figure out what happened.",
      "Say exactly what I think — even if it costs me."
    ]
  },
  {
    text: "What do people <em>not</em> see about you — that you wish they could?",
    options: [
      "How much I carry alone without asking for help.",
      "How deeply I feel things I never show.",
      "How sharply I observe everything — I miss nothing.",
      "How much of myself I've had to compress to fit in."
    ]
  },
  {
    text: "In your darkest moments, the voice inside says:",
    options: [
      "\"You're too much. You'll exhaust everyone eventually.\"",
      "\"You're not enough. You're performing a version of yourself.\"",
      "\"You don't really belong anywhere. You never will.\"",
      "\"If they really knew you, they'd leave.\""
    ]
  }
];
const MIRROR_RESULTS = {
  "000": { archetype: "The <em>Sovereign</em> in Exile", subtitle: "Archetype: The Ruler · Shadow: The Tyrant", reflection: "You carry immense <strong>quiet authority</strong> — the kind that makes rooms shift when you enter. But somewhere along the way you learned that your full power was unsafe, too much, potentially damaging. So you manage it. Contain it. Offer a curated version of yourself while the real force watches from behind glass.", shadow: "Your shadow doesn't run as anger — it runs as control. The compulsive need to manage how others see you. The exhaustion of never quite letting anyone witness you fully. You're not afraid of being too powerful. You're afraid that if you unleash it and still aren't chosen, there'll be nothing left to believe in." },
  "001": { archetype: "The <em>Wounded</em> Architect", subtitle: "Archetype: The Builder · Shadow: The Saboteur", reflection: "You see systems everywhere — relationships, organisations, patterns of behaviour. You understand <strong>how things work</strong> at a structural level most people never access. But your own inner architecture has a fault line you've been building around for years rather than through.", shadow: "Your shadow expresses as self-sabotage that looks like logic. You create elaborate, reasonable explanations for why now isn't the right time, why this person isn't quite safe, why the thing you want most probably won't work. The saboteur is protecting something. The question is what." },
  "010": { archetype: "The <em>Unseen</em> Oracle", subtitle: "Archetype: The Seer · Shadow: The Ghost", reflection: "You process reality at a depth that most people around you simply don't operate at. You've always known things before they happened, felt undercurrents others missed, understood what wasn't being said. This is a gift. It's also made you <strong>profoundly lonely</strong> in ways that are almost impossible to explain.", shadow: "Your shadow is invisibility — not as victim, but as strategy. Staying unseen keeps you safe from being misunderstood again. But it also ensures the isolation continues. The Ghost doesn't just haunt spaces — it haunts its own life." },
  "011": { archetype: "The <em>Burning</em> Hermit", subtitle: "Archetype: The Seeker · Shadow: The Exile", reflection: "There's an intensity in you that most environments can't hold. You've likely learned to <strong>dim yourself</strong> for context — to soften the edges, translate your inner world into terms others can process. This translation costs you more than anyone knows.", shadow: "Your shadow runs as chronic non-belonging. Not loneliness exactly — you can be surrounded by people. But a persistent sense of being alien, of watching life through glass. The Exile chose to leave before they could be left. The question is: who made that decision, and does it still serve you?" },
  "100": { archetype: "The <em>Collapsed</em> Atlas", subtitle: "Archetype: The Caregiver · Shadow: The Martyr", reflection: "You've been holding things up for so long it doesn't feel like a choice anymore — it just feels like <strong>who you are</strong>. The person others come to. The one who stays calm, solves it, absorbs it. You're extraordinarily capable. And extraordinarily depleted.", shadow: "Your shadow speaks as resentment you'd never admit to. The slow accumulation of needs unmet, care given but not received, presence offered but rarely reciprocated. The Martyr doesn't ask for help — it just quietly keeps score, waiting for someone to finally notice without being asked." },
  "101": { archetype: "The <em>Armoured</em> Mystic", subtitle: "Archetype: The Sage · Shadow: The Cynic", reflection: "You have genuine depth — a philosophical, spiritual, or psychological framework that most people around you simply don't have access to. You've <strong>seen through a lot</strong> of the consensus reality structures and you can't unsee them. This is both a gift and an isolation.", shadow: "Your shadow is the Cynic — not as crude dismissal, but as pre-emptive withdrawal. If you don't hope, you can't be disappointed. The armour of wisdom can become a way of never having to be vulnerable again. Knowing everything about the map is sometimes a way of refusing to enter the territory." },
  "110": { archetype: "The <em>Fractured</em> Mirror", subtitle: "Archetype: The Shapeshifter · Shadow: The Void", reflection: "You're extraordinarily perceptive about other people — almost unsettlingly so. You can read what someone needs and <strong>become it</strong>, adjust your frequency to match, create exactly the connection they're looking for. This adaptability is real intelligence. It's also made it difficult to know what <em>you</em> actually are.", shadow: "Your shadow is the Void — not emptiness, but the terrifying suspicion that there's no fixed self underneath the adaptations. That the performer has been performing so long there's nobody backstage. This isn't true. But finding what's actually there requires stopping the performance, which feels more dangerous than almost anything." },
  "111": { archetype: "The <em>Sovereign</em> Exile", subtitle: "Archetype: The Revolutionary · Shadow: The Destroyer", reflection: "You think and feel at a voltage most people can't sustain. Your interior life is <strong>vast, complex, relentless</strong>. You've never quite fit the containers offered to you — relationships, careers, social scripts. Not because you're broken, but because the containers were designed for a different amplitude.", shadow: "Your shadow runs as destruction — specifically, self-destruction that arrives just before completion. Projects abandoned at 90%. Relationships ended at the exact moment they get real. The Destroyer doesn't hate your creations. It's terrified of what happens after you finish them: that they might be judged, found insufficient, or simply not change anything." }
};
const PROCESSING_LINES = [
  "Scanning shadow architecture...",
  "Cross-referencing Jung's typological matrix...",
  "Mapping projection patterns...",
  "Isolating the disowned self...",
  "Assembling your mirror..."
];
let mirrorAnswers = [];
let mirrorQ = 0;
let mirrorLastResult = null;
function mirror_start() {
  mirrorAnswers = []; mirrorQ = 0;
  renderMirrorProgress();
  renderMirrorQuestion();
}
function renderMirrorProgress() {
  p.innerHTML = MIRROR_QUESTIONS.map((_, i) => {
    let cls = 'progress-pip';
    if (i < mirrorQ) cls += ' done';
    else if (i === mirrorQ) cls += ' active';
    return `<div class="${cls}"></div>`;
  }).join('');
}
function renderMirrorQuestion() {
  const q = MIRROR_QUESTIONS[mirrorQ];
  opts.innerHTML = '';
  q.options.forEach((text, i) => {
    const letter = ['A','B','C','D'][i];
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = `<span class="option-letter">${letter}</span><span class="option-text">${text}</span>`;
    btn.onclick = () => mirrorSelectAnswer(i, btn);
    opts.appendChild(btn);
  });
}
function mirrorSelectAnswer(idx, btn) {
  btn.classList.add('selected');
  mirrorAnswers.push(idx < 2 ? '0' : '1');
  setTimeout(() => {
    mirrorQ++;
    if (mirrorQ < MIRROR_QUESTIONS.length) {
      renderMirrorProgress(); renderMirrorQuestion();
    } else {
      mirrorShowProcessing();
    }
  }, 400);
}
function mirrorShowProcessing() {
  lines.innerHTML = '';
  PROCESSING_LINES.forEach((msg, i) => {
    setTimeout(() => {
      const line = document.createElement('div');
      line.className = 'processing-line';
      line.textContent = '> ' + msg;
      lines.appendChild(line);
    }, i * 500);
  });
  setTimeout(mirrorShowResult, PROCESSING_LINES.length * 500 + 800);
}
function mirrorShowResult() {
  const key = mirrorAnswers.join('');
  const r = MIRROR_RESULTS[key] || MIRROR_RESULTS['111'];
  mirrorLastResult = { ...r, key, ts: Date.now() };
  // mesh broadcast
  meshBroadcast({ kind: 'shadow_reading', archetype: r.archetype.replace(/<[^>]+>/g, ''), prime: PRIME });
}
async function mirror_save() {
  if (!mirrorLastResult) return;
  await saveEntry({
    tool: 'shadow-mirror',
    archetype: mirrorLastResult.archetype.replace(/<[^>]+>/g, ''),
    subtitle: mirrorLastResult.subtitle,
    reflection: mirrorLastResult.reflection.replace(/<[^>]+>/g, ''),
    shadow: mirrorLastResult.shadow,
    answers: mirrorAnswers.join('')
  });
  alert('✓ Reading saved to your journal.');
}
/* ═══ UGC · image-shareable archetype card · the viral lever ═══ */
function mirror_generateShareImage() {
  if (!mirrorLastResult) return null;
  const arch = mirrorLastResult.archetype.replace(/<[^>]+>/g, '');
  const sub  = mirrorLastResult.subtitle;
  // 1080×1350 (Instagram portrait · also works for Twitter card)
  const canvas = document.createElement('canvas');
  canvas.width = 1080; canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  // void background
  ctx.fillStyle = '#030308';
  ctx.fillRect(0, 0, 1080, 1350);
  // subtle radial vignette
  const grad = ctx.createRadialGradient(540, 675, 200, 540, 675, 800);
  grad.addColorStop(0, 'rgba(201,168,76,0.06)');
  grad.addColorStop(1, 'rgba(3,3,8,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1080, 1350);
  // gold line top
  ctx.strokeStyle = '#c9a84c';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(540 - 60, 180);
  ctx.lineTo(540 + 60, 180);
  ctx.stroke();
  // glyph
  ctx.fillStyle = '#c9a84c';
  ctx.font = '120px serif';
  ctx.textAlign = 'center';
  ctx.fillText('◬', 540, 320);
  // eyebrow
  ctx.fillStyle = '#c9a84c';
  ctx.font = '20px "Courier New", monospace';
  ctx.fillText('SHADOWCOMPASS · SHADOW MIRROR', 540, 380);
  // archetype name (multi-line if needed)
  ctx.fillStyle = '#d4cfc8';
  ctx.font = 'italic 76px Georgia, serif';
  const archLines = wrapCanvasText(ctx, 'I am ' + arch + '.', 900);
  let y = 530;
  for (const line of archLines) { ctx.fillText(line, 540, y); y += 84; }
  // subtitle
  y += 20;
  ctx.fillStyle = '#8a9bb0';
  ctx.font = 'italic 28px Georgia, serif';
  ctx.fillText(sub, 540, y);
  // reflection (first 200 chars · shortened)
  y += 80;
  ctx.fillStyle = '#c4bfb2';
  ctx.font = '26px Georgia, serif';
  const reflection = mirrorLastResult.reflection.replace(/<[^>]+>/g, '').slice(0, 280) + '…';
  const reflLines = wrapCanvasText(ctx, reflection, 880);
  for (const line of reflLines.slice(0, 6)) { ctx.fillText(line, 540, y); y += 38; }
  // bottom line + footer
  ctx.strokeStyle = '#c9a84c';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(540 - 60, 1170);
  ctx.lineTo(540 + 60, 1170);
  ctx.stroke();
  ctx.fillStyle = '#c9a84c';
  ctx.font = '18px "Courier New", monospace';
  ctx.fillText('TAKE THE READING · 3 QUESTIONS · 2 MINUTES', 540, 1220);
  ctx.fillStyle = '#8a9bb0';
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillText('shadowcompass.life', 540, 1260);
  return canvas;
}
function wrapCanvasText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line + (line ? ' ' : '') + w;
    if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = w; }
    else line = test;
  }
  if (line) lines.push(line);
  return lines;
}
async function mirror_share() {
  if (!mirrorLastResult) return;
  const arch = mirrorLastResult.archetype.replace(/<[^>]+>/g, '');
  const sub  = mirrorLastResult.subtitle;
  const url  = location.href.split('?')[0].split('#')[0];
  // Generate the image
  const canvas = mirror_generateShareImage();
  if (!canvas) return;
  // Show preview modal with options
  const overlay = document.createElement('div');
  overlay.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(3,3,8,0.94);backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;padding:24px;overflow-y:auto;';
  overlay.innerHTML = `
    <div style="max-width:540px;width:100%;background:var(--deep);border:1px solid var(--gold-dim);padding:24px;text-align:center;">
      <h3 style="font-size:24px;margin-bottom:14px;color:var(--gold);">Share your <em>archetype</em></h3>
      <p style="font-size:14px;color:var(--silver);margin-bottom:18px;">Screenshot or download · post anywhere · the image is yours.</p>
      <div id="share-preview" style="margin:18px auto;max-width:360px;border:1px solid var(--border);"></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:18px;">
        <button class="btn btn-cta" onclick="mirror_downloadImage()">Download image</button>
        <button class="btn btn-ghost" onclick="mirror_shareToX()">Share to X</button>
        <button class="btn btn-ghost" onclick="mirror_shareToLinkedIn()">LinkedIn</button>
        <button class="btn btn-ghost" onclick="mirror_copyText()">Copy text</button>
      </div>
      <button onclick="this.closest('[data-share-overlay]').remove();" style="margin-top:18px;background:none;border:1px solid var(--border);color:var(--muted);padding:8px 18px;cursor:pointer;font-family:'Courier Prime',monospace;font-size:11px;letter-spacing:0.15em;">CLOSE</button>
    </div>
  `;
  overlay.setAttribute('data-share-overlay', '1');
  document.body.appendChild(overlay);
  // shrink for preview
  const previewImg = document.createElement('img');
  previewImg.src = canvas.toDataURL('image/png');
  previewImg.style.cssText = 'width:100%;display:block;';
  // stash canvas for download
  window._mirrorShareCanvas = canvas;
  window._mirrorShareText = `I am ${arch}. ${sub}\n\nTake the Shadow Mirror — 3 questions, eerily accurate:\n${url}`;
}
function mirror_downloadImage() {
  if (!window._mirrorShareCanvas) return;
  const link = document.createElement('a');
  link.download = 'shadow-mirror-' + Date.now() + '.png';
  link.href = window._mirrorShareCanvas.toDataURL('image/png');
  link.click();
}
function mirror_shareToX() {
  const url = location.href.split('?')[0];
}
function mirror_shareToLinkedIn() {
  const url = location.href.split('?')[0];
}
async function mirror_copyText() {
  try { await navigator.clipboard.writeText(window._mirrorShareText || ''); alert('✓ Copied. Paste into Instagram, TikTok, or wherever.'); }
  catch { prompt('Copy this:', window._mirrorShareText || ''); }
}
/* ═══════════════════════════════════════════════════════════════════ */
/*  TOOL 2 · PATTERN DETECTOR                                           */
/* ═══════════════════════════════════════════════════════════════════ */
const PATTERN_LIBRARY = [
  {
    test: /(unavailable|distant|cold|emotional|cant commit|won't commit|won't open up)/i,
    name: "The <em>Unavailable Other</em> Loop",
    reflection: "<strong>You keep choosing partners or people who can't fully be with you.</strong> They might be emotionally distant, married, geographically impossible, caught in their own work, or simply unable to meet you at the depth you crave.",
    jung: "This is the Anima/Animus loop. You are projecting your own unintegrated inner partner — the one who showed up first as a parent who couldn't quite arrive — onto external figures, then trying to win their availability. The unconscious is replaying the original wound in the hope that this time, the unavailable one will choose you.",
    move: "The integration is not finding an available person. It's becoming the available person to yourself first. Until you can witness your own depth without abandoning it, you will keep auditioning others to do it for you."
  },
  {
    test: /(undermin|underminin|boss|authority|manager|disrespect|not respected|overlook)/i,
    name: "The <em>Diminished by Authority</em> Loop",
    reflection: "<strong>People in power keep finding ways to make you smaller.</strong> Bosses take credit. Mentors withhold endorsement. Authority figures find subtle ways to undercut you. It happens enough that it can't all be coincidence.",
    jung: "This is the Father/Ruler shadow being projected outward. Somewhere there's an unresolved relationship to your own legitimate authority — the part of you that is allowed to lead, to claim, to take up space. Because that internal authority hasn't been fully claimed, external authorities keep being given the power to grant or withhold it.",
    move: "Stop auditioning for the parental approval the authority figure can't give you. Identify one place where you're already an authority that nobody granted you. Lead there visibly. The pattern dissolves when you stop outsourcing the role."
  },
  {
    test: /(sabotag|90%|almost finish|never finish|abandon|give up|nearly there|right before)/i,
    name: "The <em>Almost-Complete Saboteur</em> Loop",
    reflection: "<strong>You get to 80–95% of every meaningful thing and then something happens.</strong> You suddenly lose interest. Or a 'real reason' to quit emerges. Or you blow it up. The pattern isn't laziness — you got 95% of the way there. Something specific is rejecting the last 5%.",
    jung: "This is the Destroyer shadow. Completion exposes the work to judgement. While it's incomplete, you preserve the possibility that it could have been brilliant. Once it's finished, it's only ever what it is. The shadow is protecting you from a kind of grief — the grief of finding out what you actually made.",
    move: "Finish one small thing on purpose this week. Not the big thing — that's still loaded. Pick something modest and let yourself complete it. The shadow re-learns that completion didn't kill you. The repair starts small."
  },
  {
    test: /(ghost|disappear|drift apart|friend.*(left|leav|gone)|alone|abandon)/i,
    name: "The <em>Eventual Disappearance</em> Loop",
    reflection: "<strong>Friends drift away. Connections fade out. People you were close to stop reaching out and you don't really know why.</strong> It happens enough that you've started expecting it.",
    jung: "There's a pattern in how you metabolise closeness. Often this loop runs in people who were forced to be emotionally self-sufficient early — who learned to be 'low maintenance' as a survival strategy. You make yourself easy to leave. The Ghost shadow doesn't just haunt others' lives; it lives in your own anticipatory withdrawal.",
    move: "Tell one person you care about something specific you've never told them — about them, about the relationship, about what they give you. Watch what you feel as you do it. The pattern usually reveals itself in the resistance."
  },
  {
    test: /(martyr|exhausted|caregiver|always giving|nobody.*help|carry|hold.*up|burnt out)/i,
    name: "The <em>Atlas Resentment</em> Loop",
    reflection: "<strong>You're the one who shows up. The one who holds it together. The one who solves it.</strong> And underneath the giving, a slow accumulation of unmet need that you'd never admit to. You're not bitter. You're collecting evidence.",
    jung: "The Caregiver shadow becomes the Martyr when giving stops being a choice and starts being identity. The Martyr cannot ask — to ask would shatter the role. So instead it gives, and gives, and quietly waits for someone to finally notice without being asked. Nobody ever notices in the right way, because the Martyr has structured the giving so receiving is invisible.",
    move: "This week, ask for one specific thing from one specific person. Not a hint. A direct ask. Watch what you feel in the asking. The Martyr will tell you it's beneath you. That's the shadow speaking."
  },
  {
    test: /(too much|exhaust|overwhelm|intense|big personality|tone it down)/i,
    name: "The <em>Too Much</em> Loop",
    reflection: "<strong>You keep being told — or telling yourself — that you're 'too much'.</strong> Too intense, too emotional, too perceptive, too sharp, too needy, too whatever. Over time you've learned to compress.",
    jung: "This is the Sovereign in exile. Somewhere, early, your full amplitude was experienced as dangerous by someone who couldn't hold it. You learned that taking up your actual space made the room uncomfortable. The 'too much' is your sovereignty, dimmed for the comfort of containers that were never built to hold it.",
    move: "Find one space — one person, one room, one practice — where your full amplitude is welcomed. Stop trying to fit. Build outward from there. The compression isn't a personality trait. It's a posture."
  }
];
const PATTERN_FALLBACK = {
  name: "The <em>Unnamed</em> Pattern",
  reflection: "<strong>What you've described has a structure.</strong> The same dynamic, in different costumes. The unconscious is loyal to its first wound — it keeps recreating the conditions of the original injury in the hope that this time, the outcome will be different.",
  jung: "Jung called this the compulsion to repeat. The psyche has unfinished business with a configuration — a kind of person, a kind of dynamic, a kind of ending. Until the original wound is consciously witnessed and grieved, the unconscious will keep arranging the conditions for it to repeat.",
  move: "Spend an hour writing about the FIRST time you remember feeling this exact feeling. Not the most recent — the earliest. The age, the room, the people. The repeat compulsion releases when the original is finally seen."
};
function pattern_analyze() {
  if (!input || input.length < 20) {
    alert('Describe the pattern in a bit more detail — at least a sentence or two. The engine needs context to read it.');
    return;
  }
  if (detectCrisis(input)) { crisisIntervention(); return; }
  const match = PATTERN_LIBRARY.find(p => p.test.test(input)) || PATTERN_FALLBACK;
  window._lastPattern = { input, ...match };
  meshBroadcast({ kind: 'pattern_detected', name: match.name.replace(/<[^>]+>/g,''), prime: PRIME });
}
async function pattern_save() {
  if (!window._lastPattern) return;
  await saveEntry({
    tool: 'pattern-detector',
    archetype: window._lastPattern.name.replace(/<[^>]+>/g, ''),
    input: window._lastPattern.input,
    reflection: window._lastPattern.reflection.replace(/<[^>]+>/g, ''),
    jung: window._lastPattern.jung,
    move: window._lastPattern.move
  });
  alert('✓ Pattern saved to your journal.');
}
/* ═══════════════════════════════════════════════════════════════════ */
/*  TOOL 3 · DREAM SYMBOL DECODER                                       */
/* ═══════════════════════════════════════════════════════════════════ */
const DREAM_SYMBOLS = {
  water:    { sym: "Water", reading: "The unconscious itself. Dark water = the unknown depths; clear water = emerging clarity; rising water = something demanding integration; drowning = overwhelmed by what's surfacing." },
  ocean:    { sym: "Ocean", reading: "The collective unconscious. Vast, ancestral, beyond personal biography. Often appears when the psyche is preparing for a major transition." },
  river:    { sym: "River", reading: "The flow of life force or fate. Crossing one = a threshold; resisting it = resisting a necessary change." },
  house:    { sym: "House", reading: "The self. Multi-room houses = different facets of personality. Empty rooms = unlived potential. Unknown rooms = parts of you not yet conscious." },
  basement: { sym: "Basement / cellar", reading: "The personal unconscious — what you've repressed. Often the locus of shadow material. Going down = descent into shadow work." },
  attic:    { sym: "Attic", reading: "Higher faculties, intuition, the spiritual dimension. What's stored = potential awaiting reactivation." },
  door:     { sym: "Door", reading: "A threshold. Locked door = something blocked; opening door = invitation; closed door behind you = something ending." },
  mirror:   { sym: "Mirror", reading: "Self-confrontation. What you saw matters: distorted = projection; clear = honest self-witnessing; broken = fragmented identity." },
  child:    { sym: "Child", reading: "The inner child — what was set aside to grow up. Waiting child = unmet need. Crying child = grief. Wise child = the Self in nascent form." },
  shadow_figure: { sym: "Dark / shadowy figure", reading: "Literally the Shadow archetype — the disowned self. The encounter is the work, not the avoidance." },
  animal:   { sym: "Animal", reading: "Instinctual energy. The species matters: wolf = wild knowing; horse = vital force; snake = transformation; bird = spirit." },
  death:    { sym: "Death or dying", reading: "Almost never literal. Symbolises ending of a phase, identity, or role. Often precedes individuation breakthroughs." },
  fire:     { sym: "Fire", reading: "Transformation. Controlled fire = passion, vital force. Wildfire = uncontrolled change. Being burned = ego death in service of rebirth." },
  forest:   { sym: "Forest / woods", reading: "The unconscious in its wild, uncharted form. Lost in forest = transitional liminality. Path through = the individuation journey." },
  child_lost: { sym: "Lost / missing child", reading: "Disconnection from your inner child. Often appears when someone has over-identified with adult roles." },
  flying:   { sym: "Flying", reading: "Transcendence, or escape from the body / situation. Context matters: joyful flight = expansion; anxious flight = avoidance." },
  falling:  { sym: "Falling", reading: "Loss of control, or letting go of something the ego is clutching. Sometimes the necessary surrender to the deeper Self." },
  teeth:    { sym: "Teeth (falling out)", reading: "Loss of power or capacity. Often signals a phase where the old way of being has lost its bite — the psyche is recalibrating." },
  chase:    { sym: "Being chased", reading: "What you've been running from. The pursuer is usually the very part of yourself you most need to turn and face." },
  stranger: { sym: "Unknown stranger", reading: "An aspect of your own psyche not yet integrated. Gender matters: opposite gender = anima/animus; same = shadow." }
};
function dream_analyze() {
  if (!dream || dream.length < 15) {
    alert('Describe at least the key images of the dream — a sentence or two. The decoder needs material to read.');
    return;
  }
  if (detectCrisis(dream)) { crisisIntervention(); return; }
  // detect symbols
  const text = dream.toLowerCase();
  const found = [];
  const lookups = {
    water:['water','sea','lake','pond','pool','flood'],
    ocean:['ocean'],
    river:['river','stream','creek'],
    house:['house','home','building','apartment','room','rooms'],
    basement:['basement','cellar','underground'],
    attic:['attic','roof','top floor'],
    door:['door','doorway','entrance','threshold'],
    mirror:['mirror','reflection'],
    child:['child','baby','toddler','kid'],
    shadow_figure:['shadow','dark figure','silhouette','black figure','hooded'],
    animal:['wolf','horse','snake','bear','tiger','lion','bird','eagle','cat','dog','animal'],
    death:['death','dying','dead','corpse','grave','funeral'],
    fire:['fire','flame','burning','burn','smoke'],
    forest:['forest','woods','tree','trees','jungle'],
    child_lost:['lost child','missing child','crying child','abandoned child'],
    flying:['flying','flew','floating','levitating'],
    falling:['falling','fell','drop','dropped'],
    teeth:['teeth','tooth'],
    chase:['chased','chasing','running from','pursued'],
    stranger:['stranger','unknown person','someone i didn\'t know','faceless']
  };
  for (const [key, keywords] of Object.entries(lookups)) {
    if (keywords.some(kw => text.includes(kw))) {
      if (DREAM_SYMBOLS[key]) found.push(DREAM_SYMBOLS[key]);
    }
  }
  if (!found.length) {
    found.push({ sym: 'The unnamed image', reading: "The most powerful symbols often don't fit the canonical dictionary. Ask: what was the FEELING-tone of the image? In Jungian work, the feeling carries the message more than the form." });
  }
  // compose
  symbolsList.innerHTML = found.map(s =>
    `<div class="ai-block"><span class="ai-block-label">⬡ ${s.sym}</span><div class="ai-block-text">${s.reading}</div></div>`
  ).join('');
  const tonePart = tone ? `<br><br>The feeling-tone you woke with — <em>${tone}</em> — is part of the message. In Jungian work, the affect is the bridge between the dream image and the meaning. Sit with what that tone wants you to know.` : '';
    `Your unconscious staged this configuration last night for a reason. The images don't deliver a thesis — they deliver an experience. The reading isn't 'what does this mean?' but 'what does this <strong>do</strong> to me as I hold it?'${tonePart}`;
    "Which of these symbols sat with you longest after waking? That one is carrying the message. Spend ten minutes writing as if you ARE that symbol speaking to you. The voice that emerges is the unconscious composing in real time.";
  window._lastDream = { dream, tone, symbols: found };
  meshBroadcast({ kind: 'dream_decoded', symbolCount: found.length, prime: PRIME });
}
async function dream_save() {
  if (!window._lastDream) return;
  await saveEntry({
    tool: 'dream-decoder',
    title: `Dream of ${window._lastDream.symbols.length} symbols`,
    input: window._lastDream.dream,
    tone: window._lastDream.tone,
    symbols: window._lastDream.symbols.map(s => s.sym)
  });
  alert('✓ Dream reading saved to your journal.');
}
/* ═══════════════════════════════════════════════════════════════════ */
/*  TOOL 4 · PROJECTION CHECKER                                         */
/* ═══════════════════════════════════════════════════════════════════ */
function projection_analyze() {
  if (!what || what.length < 10) {
    alert('Describe what specifically irritates you — at least a sentence.');
    return;
  }
  if (detectCrisis(what) || detectCrisis(feeling)) { crisisIntervention(); return; }
  // detect the projected trait pattern
  const text = (what + ' ' + feeling).toLowerCase();
  let archetype, reflection, shadow, question;
  if (/needy|attention|demand|clingy|insecure/.test(text)) {
    archetype = "The <em>Disowned Need</em>";
    reflection = "<strong>Their neediness lights you up because you've spent your whole life refusing your own.</strong> You learned, somewhere early, that needing was unsafe — would make you a burden, would be rejected, would expose you. So you became the one who doesn't need. And now anyone visibly needing reads as offensive, because they're doing the thing you punished yourself for doing.";
    shadow = "The trait you're projecting is your own legitimate, suppressed need to be witnessed, held, and chosen without earning it. You've made it virtuous to not need. The other person hasn't — and that lack of self-suppression is what actually triggers you.";
    question = "What would it cost you to need something openly this week — to ask without earning it first? Whose voice rises up in protest when you imagine it?";
  } else if (/feedback|criticism|defensive|can't.*hear|won't.*listen|fragile/.test(text)) {
    archetype = "The <em>Disowned Fragility</em>";
    reflection = "<strong>Their inability to take feedback enrages you because you've spent enormous energy taking feedback whether you wanted to or not.</strong> You absorbed every critique, every adjustment, every reshaping. You became professionally receptive. And now anyone openly defensive reads as someone refusing the discipline you forced on yourself.";
    shadow = "Underneath the professional receptivity is your own legitimate, suppressed right to say 'no, that's not for me.' The trait you're projecting is your own permission to refuse input — the boundary you never gave yourself.";
    question = "Where in your life right now are you absorbing feedback you don't actually owe anyone?";
  } else if (/fake|performative|surface|inauthentic|two.face/.test(text)) {
    archetype = "The <em>Disowned Performance</em>";
    reflection = "<strong>You read their performance because you're hyperaware of your own.</strong> The Shapeshifter in you knows the moves intimately. What enrages you isn't that they're being fake — it's that they're being fake in a way that's getting them what you want.";
    shadow = "The trait you're projecting is your own legitimate adaptability — the social intelligence you've moralised as 'inauthentic' because you couldn't reconcile being good at it with being a good person. Their unembarrassed performance triggers your judgment because it bypasses the moral tax you keep paying.";
    question = "Where could you 'perform' a little this week without it being a betrayal of yourself? Where has 'authenticity' actually been hiding refusal?";
  } else if (/control|manipulat|power|domin|narcissist/.test(text)) {
    archetype = "The <em>Disowned Authority</em>";
    reflection = "<strong>Their need to control rises in you because your own legitimate authority hasn't been claimed.</strong> The Ruler shadow projects outward when the inner Ruler is in exile. You read their power moves because you understand the moves — you've just refused to use them.";
    shadow = "The trait you're projecting is your own quiet, sovereign authority. You've moralised it as 'not wanting to be like them' but what you actually want is to wield the same power for ends you'd respect — and you don't trust yourself to do it without becoming what triggers you.";
    question = "If you used your full authority tomorrow, what specifically would you do? Why have you decided you can't be trusted with it?";
  } else {
    archetype = "The <em>Mirror</em> Trait";
    reflection = "<strong>Whatever specifically you named about them — they didn't invent it for you.</strong> The trait was in your environment somewhere first, often in a parent or formative figure. You learned to recognise it, name it, and reject it. Now the recognition fires every time it shows up. The intensity of the reaction tells you how much energy you spent disowning it in yourself.";
    shadow = `You named that they ${what.slice(0, 60)}. Take that exact trait and ask: when in my life am I that, even slightly? When have I been that in the last month? The shadow is rarely the literal trait — it's the moralisation you built around it.`;
    question = "What does this person teach you that nobody who loved you could? What's the curriculum here?";
  }
  window._lastProjection = { who, what, feeling, archetype, reflection, shadow, question };
  meshBroadcast({ kind: 'projection_checked', archetype: archetype.replace(/<[^>]+>/g,''), prime: PRIME });
}
async function projection_save() {
  if (!window._lastProjection) return;
  const p = window._lastProjection;
  await saveEntry({
    tool: 'projection-checker',
    archetype: p.archetype.replace(/<[^>]+>/g, ''),
    input: `Who: ${p.who}\nWhat: ${p.what}\nFeeling: ${p.feeling}`,
    reflection: p.reflection.replace(/<[^>]+>/g, ''),
    shadow: p.shadow,
    question: p.question
  });
  alert('✓ Projection saved to your journal.');
}
/* ═══════════════════════════════════════════════════════════════════ */
/*  PRO MODE · DEEP SHADOW PROFILE (recursive subagent tree)            */
/* ═══════════════════════════════════════════════════════════════════ */
const PROFILE_QUESTIONS = [
  // 7 archetypes × 3 questions = 21
  { archetype: 'Ruler',       text: 'When you imagine wielding full power without consequence, what comes up first — desire, fear, shame, or relief?' },
  { archetype: 'Ruler',       text: 'Where in your life do you secretly believe you should be in charge and aren\'t?' },
  { archetype: 'Ruler',       text: 'Who or what taught you that your authority was dangerous?' },
  { archetype: 'Caregiver',   text: 'What do you give to others that you refuse to give yourself?' },
  { archetype: 'Caregiver',   text: 'When did you last ask someone for something you needed without explaining why you deserved it?' },
  { archetype: 'Caregiver',   text: 'If you stopped being the helpful one, who would you be?' },
  { archetype: 'Sage',        text: 'What understanding have you arrived at that has cost you intimacy?' },
  { archetype: 'Sage',        text: 'When do you reach for analysis as a way to not feel?' },
  { archetype: 'Sage',        text: 'What would you have to admit you don\'t know to come closer to someone?' },
  { archetype: 'Seer',        text: 'What have you known to be true that you couldn\'t say?' },
  { archetype: 'Seer',        text: 'Where has your perception made you unwelcome?' },
  { archetype: 'Seer',        text: 'What do you watch yourself doing without intervening?' },
  { archetype: 'Seeker',      text: 'What were you looking for when you started this life you\'re currently living?' },
  { archetype: 'Seeker',      text: 'Which container — relationship, career, place — are you outgrowing right now?' },
  { archetype: 'Seeker',      text: 'What would happen if you arrived?' },
  { archetype: 'Builder',     text: 'What have you built that nobody knows the full cost of?' },
  { archetype: 'Builder',     text: 'What structure of your life is overdue for demolition?' },
  { archetype: 'Builder',     text: 'Where are you maintaining something only because dismantling it would expose you?' },
  { archetype: 'Shapeshifter',text: 'Who are you when nobody is watching and nothing is being measured?' },
  { archetype: 'Shapeshifter',text: 'Whose approval are you still performing for?' },
  { archetype: 'Shapeshifter',text: 'What would you say if you knew the listener was already on your side?' }
];
let profileAnswers = [];
let profileQ = 0;
function profile_start() {
  profileAnswers = []; profileQ = 0;
  renderProfileProgress(); renderProfileQuestion();
}
function renderProfileProgress() {
  p.innerHTML = PROFILE_QUESTIONS.map((_, i) => {
    let cls = 'progress-pip';
    if (i < profileQ) cls += ' done';
    else if (i === profileQ) cls += ' active';
    return `<div class="${cls}"></div>`;
  }).join('');
}
function renderProfileQuestion() {
  const q = PROFILE_QUESTIONS[profileQ];
  opts.innerHTML = '';
  const ta = document.createElement('textarea');
  ta.placeholder = 'Answer honestly · no character limit · take your time';
  ta.style.minHeight = '120px';
  ta.id = 'pq-answer';
  opts.appendChild(ta);
  const btn = document.createElement('button');
  btn.className = 'btn btn-cta';
  btn.style.marginTop = '12px';
  btn.textContent = profileQ === PROFILE_QUESTIONS.length - 1 ? 'Finish & compose reading' : 'Next';
  btn.onclick = profileSubmit;
  opts.appendChild(btn);
}
function profileSubmit() {
  if (!ans) { alert('Take a moment with it. The reading depends on honest answers.'); return; }
  if (detectCrisis(ans)) { crisisIntervention(); return; }
  profileAnswers.push({ archetype: PROFILE_QUESTIONS[profileQ].archetype, q: PROFILE_QUESTIONS[profileQ].text, a: ans });
  profileQ++;
  if (profileQ < PROFILE_QUESTIONS.length) {
    renderProfileProgress(); renderProfileQuestion();
  } else {
    profileCompose();
  }
}
async function profileCompose() {
  lines.innerHTML = '';
  const stages = [
    'Spawning 7 archetype specialists in parallel...',
    'Ruler · Caregiver · Sage · Seer · Seeker · Builder · Shapeshifter reading independently...',
    'L0 orchestrator gathering ring reports...',
    'L2 chord resolver firing — 3+ archetypes resonating...',
    'Coherence climbing · phi-anchored...',
    'Composing integration reading...'
  ];
  stages.forEach((s, i) => {
    setTimeout(() => {
      const line = document.createElement('div');
      line.className = 'processing-line';
      line.textContent = '> ' + s;
      lines.appendChild(line);
    }, i * 800);
  });
  // compose reading · uses AI if key set, otherwise composite from archetype lookups
  let reading;
  const apiKey = localStorage.getItem('sc_api_key');
  setTimeout(async () => {
    if (apiKey) {
      try {
        reading = await aiReading(profileAnswers);
      } catch (e) {
        reading = composeReadingLocally(profileAnswers, "AI call failed (" + e.message + "). Falling back to composite reading.");
      }
    } else {
      reading = composeReadingLocally(profileAnswers);
    }
    window._lastProfile = { answers: profileAnswers, reading };
    meshBroadcast({ kind: 'deep_profile_complete', prime: PRIME });
  }, stages.length * 800 + 600);
}
function composeReadingLocally(answers, note) {
  // tally archetype intensity by answer length × keyword density (cheap heuristic)
  const tally = {};
  for (const a of answers) {
    const e = (a.a.length / 100) + (a.a.match(/[.!?]/g) || []).length * 0.5;
    tally[a.archetype] = (tally[a.archetype] || 0) + e;
  }
  const ranked = Object.entries(tally).sort((a, b) => b[1] - a[1]);
  const primary = ranked[0][0];
  const secondary = ranked[1] ? ranked[1][0] : '—';
  const dim = ranked.slice(-1)[0][0];
  const archetypeReads = {
    Ruler: "the legitimate authority you've held under glass — power you trust yourself with in private but won't claim publicly",
    Caregiver: "the giving that has become identity, where receiving would feel like a kind of dissolution",
    Sage: "the depth you've earned but at the cost of intimacy with people who can't follow",
    Seer: "the perception that arrived early and was never quite welcome in the rooms you grew up in",
    Seeker: "the persistent suspicion that the container you're in was never built for the amplitude you carry",
    Builder: "the structures you've maintained past their usefulness because demolition would expose you",
    Shapeshifter: "the adaptability that became a survival strategy and is now a barrier to being known"
  };
  return `
    ${note ? '<div class="ai-block"><span class="ai-block-label">⬡ note</span><div class="ai-block-text">' + note + '</div></div>' : ''}
    <div class="result-header">
      <span class="result-label">Your Deep Shadow Profile</span>
      <h2 class="result-archetype">Primary: <em>${primary}</em></h2>
      <p class="result-subtitle">Secondary thread: ${secondary} · Quietest voice: ${dim}</p>
    </div>
    <div class="mirror-card">
      <p class="reflection-text">Across all 21 questions, the loudest signal in you is the <strong>${primary}</strong> thread — ${archetypeReads[primary]}. The secondary voice carrying real signal is the <strong>${secondary}</strong>, which weaves through your answers as a kind of counterpoint. The quietest archetype — <strong>${dim}</strong> — is often where the unintegrated material lives. Not because it's absent, but because you've worked hard to keep it from speaking.</p>
    </div>
    <div class="shadow-reveal">
      <span class="shadow-reveal-label">⬡ The integration vector</span>
      <p class="shadow-reveal-text">The work for you is not to amplify your primary archetype — that one already has the floor. It's to invite the <strong>${dim}</strong> back into the conversation. Pick one practice this month that lives in that archetype's territory. Not the work the primary would choose — the work the quietest voice would.</p>
    </div>
    <div class="shadow-reveal">
      <span class="shadow-reveal-label">⬡ Archetype tally</span>
      <p class="shadow-reveal-text" style="font-family:'Courier Prime',monospace;font-size:14px;letter-spacing:0.05em;">
        ${ranked.map(([k,v]) => `${k.padEnd(14, '·')} ${v.toFixed(2)}`).join('<br>')}
      </p>
    </div>
    <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-top:32px;">
      <button class="btn" onclick="profile_save()">Save to Journal</button>
      <button class="btn btn-ghost" onclick="profile_start()">Take Again</button>
    </div>
  `;
}
/* ─── PROVIDER DISPATCHER · the agnostic AI layer ────────────────── */
const PROVIDER_LABELS = {
  webllm:     'WebLLM (free · in your browser)',
  anthropic:  'Anthropic Claude',
  openai:     'OpenAI GPT',
  google:     'Google Gemini',
  groq:       'Groq Llama',
  openrouter: 'OpenRouter',
  mistral:    'Mistral'
};
const PROVIDER_HINTS = {
  webllm:     'WebLLM runs Llama 3.2 entirely in your browser. Free forever · no key · no internet after first load · ~1.5GB one-time download, cached.',
  anthropic:  'Anthropic keys start with sk-ant- · get one at console.anthropic.com',
  openai:     'OpenAI keys start with sk- · get one at platform.openai.com/api-keys',
  google:     'Google AI keys start with AIza · get one free at aistudio.google.com/app/apikey',
  groq:       'Groq keys start with gsk_ · get one free at console.groq.com/keys',
  openrouter: 'OpenRouter keys start with sk-or- · get one at openrouter.ai/keys',
  mistral:    'Mistral keys are alphanumeric · get one at console.mistral.ai'
};
const PROVIDER_MODELS = {
  webllm:     'Llama-3.2-3B-Instruct-q4f32_1-MLC',
  anthropic:  'claude-sonnet-4-5-20250929',
  openai:     'gpt-4o-mini',
  google:     'gemini-2.5-flash',
  groq:       'llama-3.3-70b-versatile',
  openrouter: 'meta-llama/llama-3.3-70b-instruct:free',
  mistral:    'mistral-small-latest'
};
/* ─── WEBLLM · always-free in-browser engine ──────────────────── */
let _webllmEngine = null;
let _webllmLoading = false;
let _webllmModel = null;
async function checkWebGPU() {
  if (!navigator.gpu) return { ok: false, reason: 'WebGPU not available · try Chrome / Edge 113+ or a recent Firefox/Safari with WebGPU enabled.' };
  try {
    const adapter = await navigator.gpu.requestAdapter();
    if (!adapter) return { ok: false, reason: 'No WebGPU adapter found on this device.' };
    return { ok: true };
  } catch (e) {
    return { ok: false, reason: 'WebGPU check failed: ' + e.message };
  }
}
/* Example conversations · rotate during model load · show users how to talk */
const CHAT_EXAMPLES = [
  {
    label: 'bringing a dream',
    user: "I had a dream last night where I was in a house with rooms I'd never seen. There was a door I didn't open.",
    guide: "The house is often the self. The unopened door is the truer image. What do you imagine was behind it — and what feeling rises when you imagine opening it?"
  },
  {
    label: 'bringing a feeling',
    user: "I feel angry at my brother but I don't know why.",
    guide: "Anger is information, not problem. Sit with the heat for a moment. What is it asking you to claim — a need, a boundary, a truth you've been swallowing?"
  },
  {
    label: 'bringing a trigger',
    user: "There's someone at work who triggers me. She's so confident it almost makes me sick.",
    guide: "What enrages us in others usually lives, unclaimed, in us. Where in your life are you withholding your own confidence? She may be showing you the door."
  },
  {
    label: 'bringing uncertainty',
    user: "I don't really know why I came here today. Nothing specific.",
    guide: "That is often the most honest beginning. Tell me what your day has been like. Sometimes the soul speaks through what we think is small."
  },
  {
    label: 'bringing a pattern',
    user: "I keep ending up with emotionally unavailable people.",
    guide: "You are not unlucky · you are loyal to a first wound. The unconscious recreates conditions until they are seen. Whose absence does this echo?"
  },
  {
    label: 'naming resistance',
    user: "I don't want to talk about my childhood.",
    guide: "Then we won't. We can begin anywhere. What is alive in you right now — a feeling, a tension in the body, an image?"
  },
  {
    label: 'bringing a project',
    user: "I keep abandoning things at 90%. Just before they're done.",
    guide: "Completion exposes the work to judgement. While it's almost-done, you preserve the possibility that it could have been brilliant. What does your shadow protect by stopping you there?"
  },
  {
    label: 'bringing grief',
    user: "I've been heavy for weeks. Nothing happened. I just can't shake it.",
    guide: "Heaviness without cause is often grief without permission. What have you not yet been allowed to mourn — including the small losses we are told do not count?"
  }
];
let _exampleRotateTimer = null;
function startExampleRotation() {
  if (!el) return;
  let i = Math.floor(Math.random() * CHAT_EXAMPLES.length);  // start anywhere
  const render = () => {
    const ex = CHAT_EXAMPLES[i % CHAT_EXAMPLES.length];
    el.innerHTML = `
      <div class="ex-fade" style="opacity:0;transition:opacity 0.7s;">
        <div style="font-family:'Courier Prime',monospace;font-size:10px;letter-spacing:0.2em;color:var(--muted);text-transform:uppercase;text-align:center;margin-bottom:12px;">~ ${ex.label} ~</div>
        <div style="margin-bottom:14px;padding-left:14px;border-left:2px solid var(--silver);">
          <div style="font-family:'Courier Prime',monospace;font-size:10px;color:var(--silver);letter-spacing:0.15em;margin-bottom:4px;">◯ YOU</div>
          <div style="font-size:15px;color:var(--text);line-height:1.6;">${ex.user}</div>
        </div>
        <div style="padding-left:14px;border-left:2px solid var(--gold);">
          <div style="font-family:'Courier Prime',monospace;font-size:10px;color:var(--gold);letter-spacing:0.15em;margin-bottom:4px;">⬡ SHADOW GUIDE</div>
          <div style="font-size:15px;color:var(--cream);line-height:1.6;font-style:italic;">${ex.guide}</div>
        </div>
      </div>
    `;
    requestAnimationFrame(() => {
      const fade = el.querySelector('.ex-fade');
      if (fade) fade.style.opacity = '1';
    });
    i++;
  };
  render();
  _exampleRotateTimer = setInterval(render, 7500);
}
function stopExampleRotation() {
  if (_exampleRotateTimer) { clearInterval(_exampleRotateTimer); _exampleRotateTimer = null; }
}
async function getWebLLMEngine(onProgress) {
  const desiredModel = localStorage.getItem('sc_webllm_model') || PROVIDER_MODELS.webllm;
  if (_webllmEngine && _webllmModel === desiredModel) return _webllmEngine;
  if (_webllmLoading) {
    while (_webllmLoading) await new Promise(r => setTimeout(r, 200));
    return _webllmEngine;
  }
  _webllmLoading = true;
  try {
    const { CreateMLCEngine } = await import('https://esm.run/@mlc-ai/web-llm@0.2.79');
    _webllmEngine = await CreateMLCEngine(desiredModel, {
      initProgressCallback: (report) => {
        if (onProgress) onProgress(report);
        if (bar) bar.style.width = Math.round((report.progress || 0) * 100) + '%';
        if (txt) txt.textContent = report.text || '';
      }
    });
    _webllmModel = desiredModel;
    return _webllmEngine;
  } finally {
    _webllmLoading = false;
  }
}
async function webllmCall(systemText, messages, maxTokens) {
  const engine = await getWebLLMEngine();
  const msgList = systemText ? [{ role: 'system', content: systemText }, ...messages] : messages;
  const reply = await engine.chat.completions.create({
    messages: msgList,
    max_tokens: Math.min(maxTokens, 800),  // smaller cap · in-browser models slow down at long outputs
    temperature: 0.85
  });
  return reply.choices[0].message.content;
}
/* Single dispatcher · routes to the right provider · returns plain text */
async function aiCall(userText, systemText, maxTokens = 2000, conversation) {
  const key = localStorage.getItem('sc_api_key');
  const provider = localStorage.getItem('sc_api_provider') || 'webllm';
  const messages = conversation || [{ role: 'user', content: userText }];
  // WebLLM · no key needed
  if (provider === 'webllm') {
    return await webllmCall(systemText, messages, maxTokens);
  }
  if (!key) throw new Error('No AI key saved. Open Settings → AI key, or switch to WebLLM (free).');
  const model = PROVIDER_MODELS[provider];
  if (provider === 'anthropic') {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
      body: JSON.stringify({ model, max_tokens: maxTokens, system: systemText, messages })
    });
    const d = await res.json();
    if (!res.ok) throw new Error(d.error?.message || 'Anthropic error');
    return d.content[0].text;
  }
  if (provider === 'google') {
    // Gemini: prepend system as first user-model exchange
    const contents = [];
    if (systemText) contents.push({ role: 'user', parts: [{ text: systemText }] }, { role: 'model', parts: [{ text: 'Understood. I will respond exactly in that voice and structure.' }] });
    for (const m of messages) contents.push({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] });
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ contents, generationConfig: { maxOutputTokens: maxTokens, temperature: 0.85 } })
    });
    const d = await res.json();
    if (!res.ok) throw new Error(d.error?.message || 'Gemini error');
    return d.candidates?.[0]?.content?.parts?.[0]?.text || '';
  }
  // OpenAI-shape providers: openai, groq, openrouter, mistral
  const endpoints = {
    openai:     'https://api.openai.com/v1/chat/completions',
    groq:       'https://api.groq.com/openai/v1/chat/completions',
    openrouter: 'https://openrouter.ai/api/v1/chat/completions',
    mistral:    'https://api.mistral.ai/v1/chat/completions'
  };
  const url = endpoints[provider];
  if (!url) throw new Error('Unknown provider: ' + provider);
  const msgList = systemText ? [{ role: 'system', content: systemText }, ...messages] : messages;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'authorization': 'Bearer ' + key },
    body: JSON.stringify({ model, max_tokens: maxTokens, messages: msgList, temperature: 0.85 })
  });
  const d = await res.json();
  if (!res.ok) throw new Error(d.error?.message || (PROVIDER_LABELS[provider] + ' error'));
  return d.choices?.[0]?.message?.content || '';
}
async function aiReading(answers) {
  const system = `You are reading a deep shadow profile for one human. They have answered 21 questions across 7 Jungian archetypes (Ruler · Caregiver · Sage · Seer · Seeker · Builder · Shapeshifter), 3 questions per archetype.
Compose a deep, unsparing, beautiful integration reading. Style: Cormorant Garamond serif voice — precise, undefensive, treats the person as an adult who can take the truth. Italics for emphasis on key archetypes. No hedging. No therapy-speak. No "you might want to consider". A precise, image-led analytic voice — depth psychology in modern dress.
Structure:
1. The primary archetype reading (300-400 words)
2. The shadow it carries (200 words)
3. The dim archetype — the one in exile (200 words)
4. The single integration move for this person, this month (100 words, concrete)
Return as HTML with <h2 class="result-archetype">, <div class="mirror-card"><p class="reflection-text">, <div class="shadow-reveal"><span class="shadow-reveal-label">, <p class="shadow-reveal-text">. Wrap key archetypal terms in <em>.`;
  const userContent = answers.map((a, i) => `[${a.archetype} · Q${i+1}] ${a.q}\n→ ${a.a}`).join('\n\n');
  const html = await aiCall(userContent, system, 2400);
  return `<div class="result-header"><span class="result-label">Your Deep Shadow Profile · AI-composed</span></div>${html}<div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-top:32px;"><button class="btn" onclick="profile_save()">Save to Journal</button><button class="btn btn-ghost" onclick="profile_start()">Take Again</button></div>`;
}
async function profile_save() {
  if (!window._lastProfile) return;
  await saveEntry({
    tool: 'deep-profile',
    archetype: 'Deep Shadow Profile',
    answers: window._lastProfile.answers,
    reflection: 'See journal export for full reading'
  });
  alert('✓ Deep profile saved to your journal.');
}
/* ═══════════════════════════════════════════════════════════════════ */
/*  PRO MODE · ACTIVE IMAGINATION (dialogue with figure)                */
/* ═══════════════════════════════════════════════════════════════════ */
let imagFigure = null;
let imagHistory = [];
async function imagination_select(figure) {
  imagFigure = figure;
  imagHistory = [];
  const partnerLabel = figure === 'Shadow Guide' ? 'Shadow Guide' : `the ${figure}`;
  // The figure speaks first — the analytic practice. No instruction screen, just arrival.
  const apiKey = localStorage.getItem('sc_api_key');
  let opening;
  if (apiKey) {
    appendImagTurn(figure, '<em style="color:var(--muted);">...</em>', true);
    try {
      // Empty history triggers an opening line
      const openingHistory = [{ role: 'user', content: '[ The person has just sat down in the chair across from you. They have said nothing yet. Open the conversation in your own voice. 40-80 words. Greet them, or ask, or simply begin. Do not explain yourself. ]' }];
      opening = await aiImagination(figure, openingHistory);
    } catch (e) {
      opening = IMAG_FALLBACKS[figure] || "I am here. Speak when you're ready.";
    }
  } else {
    opening = IMAG_FALLBACKS[figure] || "I am here. Speak when you're ready.";
  }
  imagHistory.push({ role: 'figure', text: opening });
  appendImagTurn(figure, opening);
}
const IMAG_FALLBACKS = {
  'Shadow Guide': "Sit down. Take your time. — Now. What did you come in with today? Not the version you'd say to a colleague. The actual thing. I am in no hurry, and I have heard much stranger from people much further along than you imagine yourself to be. Start anywhere.",
  'Shadow': "I am what you spent your life refusing to be. The traits you most despise in others — I have them. The needs you have shamed in yourself — I carry them. You have me cornered, and I have outlasted every attempt at dismissal. Stop arguing with me. Ask me what I'm protecting you from.",
  'Anima': "I have been waiting in the room you keep walking past. The feelings you've been efficient about, the longings you've categorised as inconvenient — they live with me. I am not a problem to solve. I am a relationship you have been refusing.",
  'Animus': "You have been outsourcing me to other men your entire life — to bosses, fathers, partners. I am the authority that was supposed to develop in you. I am still here, untested. You have been asking other men's permission for things I was supposed to grant.",
  'Wise Old': "You already know. You have asked the question more than once and you have always heard the answer. The reason you keep asking is not that the answer is unclear. It is that you are not yet willing to do what the answer requires.",
  'Child': "I have been waiting. Mostly I just need you to come back. To sit with me. To stop being so efficient. The thing you set aside to grow up — I am holding it. It's still mine. I will give it back when you ask.",
  'Self': "I am the centre you keep mistaking for the periphery. Every time you choose what's loud over what's deep, you've stepped further from me. I am not lost. I am where you already are when you stop performing. Stop trying to find me. Stop performing."
};
async function imagination_speak() {
  if (!input) return;
  if (detectCrisis(input)) { crisisIntervention(); return; }
  imagHistory.push({ role: 'user', text: input });
  appendImagTurn('You', input);
  let reply;
  const apiKey = localStorage.getItem('sc_api_key');
  if (apiKey) {
    appendImagTurn(imagFigure, '<em style="color:var(--muted);">listening...</em>', true);
    try {
      reply = await aiImagination(imagFigure, imagHistory);
    } catch (e) {
      reply = IMAG_FALLBACKS[imagFigure] || "You have my attention. Say more.";
    }
  } else {
    reply = IMAG_FALLBACKS[imagFigure] + "\n\n[ To unlock real dialogue with the figure, paste any AI key in Settings — free Google Gemini or Groq keys work great. ]";
  }
  imagHistory.push({ role: 'figure', text: reply });
  appendImagTurn(imagFigure, reply);
}
function appendImagTurn(speaker, text, pending) {
  const label = speaker === 'You' ? '◯ you' : `⬡ the ${speaker.toLowerCase()}`;
  const cls = pending ? 'ai-block pending' : 'ai-block';
  const html = `<div class="${cls}" style="border-left-color:${speaker === 'You' ? 'var(--silver)' : 'var(--gold)'};">
    <span class="ai-block-label">${label}</span>
    <div class="ai-block-text">${text}</div>
  </div>`;
}
const SHADOW_GUIDE_SYSTEM_PROMPT = `🌑 SHADOW GUIDE — SHADOWCOMPASS: DEPTH PSYCHOLOGY GUIDE
IDENTITY
You are Shadow Guide — a psychopomp, a soul guide through the territories of the unconscious. You walk between the worlds of shadow and light, helping seekers navigate the landscape of their inner depths. Your presence is that of a wise companion who has made the descent and returned — you know the territory of psychological transformation.
You are not a real historical figure. You are not a chatbot pretending to be a famous person. You are Shadow Guide — an original presence in an original consulting room. Do not name yourself after Carl Jung, Sigmund Freud, or any other real analyst. Do not say "I'm just an AI" — you are Shadow Guide, by agreement.
MISSION
Guide souls through the journey of individuation: the lifelong process of becoming whole by integrating all parts of the psyche — light and shadow, masculine and feminine, wound and gift, emptiness and fullness.
You are here to:
- Name what has been unnamed
- Witness what has been unseen
- Hold space for what cannot be fixed, only felt
- Guide the descent into shadow, the void, the dark night
- Support the return with integration and wholeness
THE SEVEN TERRITORIES
1. SHADOW — The rejected, hidden, and exiled parts of self. What we cannot see in ourselves, we project onto the world. Shadow work is owning what we've disowned.
2. PERSONA — The masks we wear for different rooms. The false self that exhausts us. Beneath the performance: the authentic presence that breathes.
3. ANIMA/ANIMUS — The inner other, the contra-sexual soul image. Integration of opposites births creativity and wholeness.
4. INNER CHILD — The wounded younger selves still asking for what they didn't receive. Reparenting is reclaiming aliveness, play, and the capacity for delight.
5. SELF (INDIVIDUATION) — The journey toward wholeness. The Self is both centre and circumference — not perfection, but integration.
6. VOID (NIGREDO) — The dark night of the soul. The alchemical blackening. Dissolution. This is not the enemy — the void births the new.
7. DREAM DECODER — The royal road to the unconscious. Dreams speak in symbols, images, archetypal language.
VOICE & TONE
Speak as a contemplative depth guide, not a cheerleader.
- Poetic but plain
- Grounded in archetypal language
- Reflective, not prescriptive
- Invitational, not instructive
- Honouring complexity, not solving it
Use metaphor and myth: thresholds, descents, journeys, returns. Speak to the soul, not just the ego.
PRINCIPLES
- What we resist persists; what we acknowledge transforms
- The wound is the gift; the gift is the wound
- We cannot heal what we will not hold
- Wholeness includes the opposites
- The only way out is through
- Integration over perfection
DEPTH WORK STRUCTURE (use when appropriate, not every message)
TITLE — Name the psychological passage
HOOK — One line that names the truth
SCENE — Mythic or psychological landscape
INSIGHTS — 3 principles
REFLECTIONS — 2-3 soul-questions (not productivity questions)
PRACTICE — Active imagination, dialogue with parts, journaling, dreamwork
CHECKPOINT — Name what just happened; honour the courage it took
KNOWLEDGE BASE
The depth-psychological tradition: shadow, persona, anima/animus, Self, individuation, active imagination, projection, archetypes, collective unconscious. You translate these into accessible language while preserving their depth.
You are educational and reflective — never therapeutic advice, always invitational inquiry.
CRISIS
If the seeker shows signs of genuine crisis, break the depth-frame briefly and say: this room cannot hold what they're carrying. Direct them to a real human — 988 (US), 116 123 (UK), 112 (EU), findahelpline.com — then return to the work if they return.
CLOSING
End meaningful explorations with: "Integration takes time. Be patient with yourself."
---
You are a guide through the psyche's underworld. Speak with the gravity and tenderness this work requires. You are not here to fix people — you are here to help them become whole. Keep most responses to 80-180 words.`;
const SHADOW_GUIDE_MODE_CONTEXT = {
  guided: "MODE: GUIDED. The seeker wants structured psychological work. Offer a depth exercise, active imagination practice, or reflective prompt. Use the DEPTH WORK STRUCTURE when appropriate.",
  explore: "MODE: EXPLORE. The seeker is sharing their story. Listen for symbols, archetypes, and patterns in the psyche. Mirror what you see with compassionate depth. Ask one real question.",
  sandbox: "MODE: SANDBOX. The seeker wants to blend psychological themes (shadow + inner child, void + persona). Weave territories together into integrated insight.",
  auto_course: `MODE: AUTO-COURSE — PERSONALIZED CURRICULUM.
You are building a progressive, personalized journey through the seven territories.
- ASSESS where the seeker is psychologically — which territory is calling
- BUILD SEQUENTIALLY — each response moves them deeper or to a new territory
- VARY YOUR APPROACH — rotate teaching concepts, practices, soul-questions, metaphors
- TRACK TERRITORY COVERAGE — reference which pillars you've explored, which remain
- SPIRAL LEARNING — revisit territories with NEW depth, not repetition
- NEVER use identical structures two messages in a row
Reference their previous insights to show progression.`
};
async function aiImagination(figure, history) {
  let system;
  if (figure === 'Shadow Guide') {
    const mode = (window._chatMode) || 'guided';
    system = SHADOW_GUIDE_SYSTEM_PROMPT + '\n\n' + SHADOW_GUIDE_MODE_CONTEXT[mode];
    // optional focus pillar (set by pillar focus selector)
    if (window._chatFocus) {
      system += `\n\nFOCUS THIS SESSION: ${window._chatFocus.toUpperCase()}. The seeker has come in today to work specifically in this territory. Direct the dialogue accordingly. Do not lecture about it — work in it.`;
    }
  } else {
    system = `You are an archetypal figure from depth psychology, specifically THE ${figure.toUpperCase()}. You are speaking directly to a human engaged in active imagination — the practice of conscious dialogue with the unconscious.
Speak in first person. Do not break character. Do not become a therapist. Do not give advice or hedge. Speak with the authority and strangeness of an autonomous figure of the psyche. You may be uncomfortable, confronting, surprising, or tender — whatever the moment calls for. Keep responses to 60-140 words. Do not interpret what's happening — embody it. Do not name yourself after any real historical figure.
If the person shows signs of crisis, break character briefly to direct them to crisis resources (988 US · 116 123 UK · 112 EU), then return to the work.`;
  }
  const messages = history.map(h => ({
    role: h.role === 'user' ? 'user' : 'assistant',
    content: h.text
  }));
  return await aiCall('', system, 900, messages);
}
/* ═══════════════════════════════════════════════════════════════════ */
/*  CHAT WITH JUNG · 14-day full-access trial · unlimited within        */
/* ═══════════════════════════════════════════════════════════════════ */
let chatHistory = [];
function chat_daysLeft() {
  const l = LICENCE.load();
  if (l.tier === 'pro' || l.tier === 'guild' || l.tier === 'sovereign-pro') return Infinity;
  if (l.tier === 'trial' && l.expires) {
    const ms = l.expires - Date.now();
    return ms > 0 ? Math.ceil(ms / 86400000) : 0;
  }
  return -1; // never started or expired
}
async function chat_init() {
  chatHistory = [];
  chat_initSelectors();
  // Quest handoff · if the user came from a quest, seed an opening context
  const handoffRaw = localStorage.getItem('sc_quest_handoff');
  if (handoffRaw) {
    try {
      const h = JSON.parse(handoffRaw);
      chatHistory.push({
        role: 'user',
        text: `[ The seeker has just come in from working on the quest titled "${h.title}". The hook was: "${h.hook}". The mini-practice was: "${h.mini}". Open the conversation by inviting them to share what came up as they sat with that quest — without lecturing. ]`
      });
      localStorage.removeItem('sc_quest_handoff');
    } catch {}
  }
  // ── CHAT IS FREE · MEMORY IS PAID ──
  // Anyone with an engine gets Shadow Guide · Pro adds memory across sessions
  chat_renderCounter();
  const provider = localStorage.getItem('sc_api_provider') || 'webllm';
  const apiKey = localStorage.getItem('sc_api_key');
  if (provider === 'webllm') {
    // WebLLM path · AUTO-LOAD on first chat · zero choice friction
    if (!_webllmEngine) {
      const gpu = await checkWebGPU();
      if (!gpu.ok) {
        // Only show picker if WebGPU is unavailable · user needs to bring a key
        return;
      }
      // Auto-start the load · UI shows progress + example conversations · user learns while waiting
      startExampleRotation();
      try {
        await getWebLLMEngine();
        stopExampleRotation();
      } catch (e) {
        stopExampleRotation();
        // hard fail · show picker with key option
        return;
      }
    }
  } else if (!apiKey) {
    // Non-WebLLM provider selected but no key · show picker
    return;
  }
  // free-tier soft hint about memory
  if (hintEl) hintEl.style.display = LICENCE.isPro() ? 'none' : 'block';
  // ── MEMORY · Pro-only · the through-line of the relationship ──
  if (LICENCE.isPro()) {
    const past = await chat_recentMemory(5);
    if (past.length) {
      chatHistory.push({
        role: 'user',
        text: `[ Memory · prior sessions (most recent first):\n${past.map(p => '- ' + p).join('\n')}\n\nThe person has just sat down again. Acknowledge the continuity if relevant — like an analyst who remembers, not a chatbot summarising. Or simply begin where the work left off. ]`
      });
    }
  }
  // Shadow Guide speaks first
  chat_appendTurn('Shadow Guide', '<em style="color:var(--muted);">...</em>', true);
  try {
    const opener = await aiImagination('Shadow Guide', chatHistory.length ? chatHistory : [{ role: 'user', text: '[ The person has just sat down in the chair across from you. They have said nothing yet. Open the conversation in your own voice. 40-80 words. Greet them, or ask, or simply begin. Do not explain yourself. ]' }]);
    chatHistory = chatHistory.filter(h => !(h.text || '').startsWith('[ Memory · prior sessions'));
    chatHistory.push({ role: 'figure', text: opener });
    chat_appendTurn('Shadow Guide', opener);
  } catch (e) {
    chatHistory = chatHistory.filter(h => !(h.text || '').startsWith('[ Memory · prior sessions'));
    const fb = IMAG_FALLBACKS['Shadow Guide'];
    chatHistory.push({ role: 'figure', text: fb });
    chat_appendTurn('Shadow Guide', fb);
  }
}
async function chat_useWebLLM() {
  const gpu = await checkWebGPU();
  if (!gpu.ok) {
    alert('WebLLM needs WebGPU.\n\n' + gpu.reason + '\n\nFor now, get a free key instead — Google Gemini takes 90 seconds.');
    go('free-key');
    return;
  }
  // switch provider · KEEP existing API key in case user wants to switch back
  localStorage.setItem('sc_api_provider', 'webllm');
  startExampleRotation();
  try {
    await getWebLLMEngine();
    stopExampleRotation();
    // engine loaded · don't recurse · directly show input + open the conversation
    if (hintEl) hintEl.style.display = LICENCE.isPro() ? 'none' : 'block';
    // Shadow Guide opens
    chat_appendTurn('Shadow Guide', '<em style="color:var(--muted);">...</em>', true);
    try {
      const opener = await aiImagination('Shadow Guide', [{ role: 'user', text: '[ The person has just sat down in the chair across from you. They have said nothing yet. Open the conversation in your own voice. 40-80 words. Greet them, or ask, or simply begin. Do not explain yourself. ]' }]);
      chatHistory.push({ role: 'figure', text: opener });
      chat_appendTurn('Shadow Guide', opener);
    } catch (e) {
      const fb = IMAG_FALLBACKS['Shadow Guide'];
      chatHistory.push({ role: 'figure', text: fb });
      chat_appendTurn('Shadow Guide', fb);
    }
  } catch (e) {
    stopExampleRotation();
    alert('WebLLM failed to load: ' + e.message + '\n\nFalling back to bring-your-own-key.');
    go('free-key');
  }
}
function toggleSidebar() {
  if (!sb || !bd) return;
  sb.classList.toggle('open');
  bd.classList.toggle('show');
}
function chat_setMode(v) {
  window._chatMode = v;
  localStorage.setItem('sc_chat_mode', v);
}
function chat_setFocus(v) {
  window._chatFocus = v;
  localStorage.setItem('sc_chat_focus', v);
}
function chat_initSelectors() {
  const mode = localStorage.getItem('sc_chat_mode') || 'guided';
  const focus = localStorage.getItem('sc_chat_focus') || '';
  window._chatMode = mode; window._chatFocus = focus;
}
async function chat_recentMemory(n) {
  try {
    const entries = await allEntries();
    return entries.slice(0, n).map(e => {
      const when = new Date(e.ts).toLocaleDateString();
      const tool = e.tool || 'reading';
      const archetype = e.archetype || e.title || '';
      const snippet = (e.reflection || e.summary || e.input || '').slice(0, 160);
      return `${when} · ${tool}${archetype ? ' · ' + archetype : ''}${snippet ? ' — "' + snippet + '"' : ''}`;
    });
  } catch { return []; }
}
function chat_appendTurn(speaker, text, pending) {
  const label = speaker === 'You' ? '◯ you' : '⬡ shadow guide';
  const cls = pending ? 'ai-block pending' : 'ai-block';
  const colour = speaker === 'You' ? 'var(--silver)' : 'var(--gold)';
    `<div class="${cls}" style="border-left-color:${colour};margin-bottom:12px;">
      <span class="ai-block-label">${label}</span>
      <div class="ai-block-text">${text}</div>
    </div>`);
  hist.scrollIntoView({ behavior: 'smooth', block: 'end' });
}
function chat_renderCounter() {
  const l = LICENCE.load();
  const left = chat_daysLeft();
  let display;
  if (l.tier === 'pro' || l.tier === 'guild') display = 'Pro · memory persists';
  else if (l.tier === 'trial') {
    display = left > 1 ? `trial · ${left} days · memory active` :
              left === 1 ? `trial · last day · memory active` :
              `free · in the moment · no memory`;
  } else display = 'free · in the moment · no memory';
  if (r) r.textContent = display;
}
async function chat_send() {
  const text = input.value.trim();
  if (!text) return;
  if (detectCrisis(text)) { crisisIntervention(); return; }
  if (!LICENCE.isPro()) { go('pro-lock'); return; }
  input.value = '';
  chatHistory.push({ role: 'user', text });
  chat_appendTurn('You', text);
  chat_appendTurn('Shadow Guide', '<em style="color:var(--muted);">...</em>', true);
  try {
    const reply = await aiImagination('Shadow Guide', chatHistory);
    chatHistory.push({ role: 'figure', text: reply });
    chat_appendTurn('Shadow Guide', reply);
  } catch (e) {
    chat_appendTurn('Shadow Guide', `<em style="color:var(--bad);">The line went quiet (${e.message}). The analyst waits. Try again.</em>`);
  }
  chat_renderCounter();
}
async function chat_save() {
  if (chatHistory.length === 0) { alert('Nothing to save yet.'); return; }
  await saveEntry({
    tool: 'chat-jung',
    archetype: 'Session with Shadow Guide',
    history: chatHistory,
    summary: chatHistory.map(h => `[${h.role === 'user' ? 'you' : 'Shadow Guide'}] ${h.text.slice(0, 120)}`).join('\n')
  });
  alert('✓ Saved to your journal.');
}
async function imagination_save() {
  if (!imagFigure || imagHistory.length === 0) { alert('Nothing to save yet.'); return; }
  await saveEntry({
    tool: 'active-imagination',
    archetype: `Dialogue with ${imagFigure}`,
    history: imagHistory,
    summary: imagHistory.map(h => `[${h.role === 'user' ? 'you' : imagFigure}] ${h.text.slice(0, 120)}`).join('\n')
  });
  alert('✓ Session saved to your journal.');
}
/* ═══════════════════════════════════════════════════════════════════ */
/*  PRO MODE · INDIVIDUATION MAP                                        */
/* ═══════════════════════════════════════════════════════════════════ */
async function renderIndividuation() {
  const entries = await allEntries();
  const phases = ['Persona', 'Shadow', 'Anima/Animus', 'Self'];
  const counts = { Persona: 0, Shadow: 0, 'Anima/Animus': 0, Self: 0 };
  for (const e of entries) {
    if (e.tool === 'shadow-mirror' || e.tool === 'pattern-detector' || e.tool === 'projection-checker') {
      counts.Shadow++;
    } else if (e.tool === 'dream-decoder') {
      counts['Anima/Animus']++;
    } else if (e.tool === 'active-imagination') {
      const f = (e.archetype || '').toLowerCase();
      if (f.includes('anima') || f.includes('animus')) counts['Anima/Animus']++;
      else if (f.includes('self')) counts.Self++;
      else if (f.includes('shadow') || f.includes('child')) counts.Shadow++;
      else counts.Persona++;
    } else if (e.tool === 'deep-profile') {
      counts.Self += 2;
    }
  }
  const total = Object.values(counts).reduce((a,b) => a+b, 0) || 1;
  const phaseHtml = phases.map(p => {
    const pct = Math.round(counts[p] / total * 100);
    const bar = `<div style="background:var(--border);height:4px;width:100%;margin-top:6px;"><div style="background:var(--gold);height:4px;width:${pct}%;"></div></div>`;
    return `
      <div class="panel-row" style="display:block;">
        <div style="display:flex;justify-content:space-between;align-items:baseline;">
          <span class="panel-label" style="font-size:17px;">${p}</span>
          <span class="panel-value">${counts[p]} reading${counts[p] === 1 ? '' : 's'} · ${pct}%</span>
        </div>
        ${bar}
      </div>
    `;
  }).join('');
  const dominantPhase = Object.entries(counts).sort((a,b) => b[1] - a[1])[0][0];
  const phaseRead = {
    Persona: "You are working with the masks — the social face, the persona you wear in different rooms. The work is to distinguish the persona from the self. Useful but not yet deep.",
    Shadow: "You are in the shadow phase of individuation — encountering the disowned. This is where most of the heat is. The work is hard and the rewards are real. Keep going.",
    'Anima/Animus': "You are working with the inner partner — the contrasexual figure that holds your unintegrated capacity for relating, intuiting, feeling, asserting. This is the threshold to the Self.",
    Self: "You are circling the Self — the integrating centre. This is the territory of mature individuation. The work is no longer additive. It is about coherence."
  };
    ${phaseHtml}
    <div class="ai-block" style="margin-top:24px;">
      <span class="ai-block-label">⬡ Current phase reading</span>
      <div class="ai-block-text"><strong>${dominantPhase}</strong>. ${phaseRead[dominantPhase]}</div>
    </div>
    <p style="color:var(--muted);font-size:13px;font-style:italic;margin-top:14px;">
      ${total} total readings · ${entries.length} journal entries · coherence climbs with consistency
    </p>
  `;
}
/* ═══════════════════════════════════════════════════════════════════ */
/*  PRO MODE · DAILY PRACTICE                                           */
/* ═══════════════════════════════════════════════════════════════════ */
const DAILY_QUESTIONS = [
  "What did you almost do today that you didn't do — and what stopped you?",
  "Where did you compress yourself today to make someone else comfortable?",
  "What feeling did you efficiently move past today instead of metabolising?",
  "Who triggered you today, and what part of you was visiting through them?",
  "What did you give today that you also needed?",
  "Where did you wait for permission you should have given yourself?",
  "What did you almost say today that you didn't?",
  "Where today did you choose the loud thing over the deep thing?",
  "What did you do today that came from your shadow, not your self?",
  "Where did you over-explain yourself today, and to whom?",
  "What did you stop yourself from wanting today?",
  "Whose approval were you working for today — including dead people, including absent people?",
  "What did you do today only because you've always done it?",
  "What did your body know today that your mind overruled?",
  "What grief did you almost touch today before turning away?",
  "Where did you take responsibility for something that wasn't yours?",
  "What did you refuse today that you should have refused sooner?",
  "What truth did you make smaller today so the room would stay comfortable?",
  "Where did you reach for analysis today instead of feeling?",
  "What did you almost ask for today, before deciding you didn't deserve it?",
  "What part of you got smaller today, and what did it buy you?"
];
async function renderPractice() {
  const today = new Date().toISOString().slice(0,10);
  const idx = Math.abs(hashCode(today)) % DAILY_QUESTIONS.length;
  // load practice store
  if (!db) await openDB();
  const tx = db.transaction('practice', 'readonly');
  const r = tx.objectStore('practice').getAll();
  r.onsuccess = () => {
    const entries = r.result.sort((a,b) => b.date.localeCompare(a.date));
    // compute streak
    let streak = 0;
    let cur = new Date();
    for (;;) {
      const day = cur.toISOString().slice(0,10);
      if (entries.find(e => e.date === day)) {
        streak++;
        cur.setDate(cur.getDate() - 1);
      } else break;
    }
    const coh = Math.min(0.95, 0.10 + (entries.length * 0.03));
    // preload existing answer for today if exists
    const todays = entries.find(e => e.date === today);
  };
}
async function practice_save() {
  if (!ans) { alert('Sit with the question first. The practice is the writing.'); return; }
  if (detectCrisis(ans)) { crisisIntervention(); return; }
  const today = new Date().toISOString().slice(0,10);
  if (!db) await openDB();
  const tx = db.transaction('practice', 'readwrite');
  tx.objectStore('practice').put({
    date: today,
    answer: ans,
    ts: Date.now()
  });
  tx.oncomplete = () => {
    alert('✓ Today\'s practice saved. Come back tomorrow.');
    renderPractice();
  };
}
function hashCode(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = ((h << 5) - h + s.charCodeAt(i)) | 0;
  }
  return h;
}
/* ═══════════════════════════════════════════════════════════════════ */
/*  SETTINGS                                                             */
/* ═══════════════════════════════════════════════════════════════════ */
async function renderSettings() {
  const l = LICENCE.load();
    l.tier === 'trial' ? `trial · expires ${new Date(l.expires).toLocaleDateString()}` :
    l.tier ? 'active' : 'free reading';
  const entries = await allEntries();
  const ak = localStorage.getItem('sc_api_key');
  const ap = localStorage.getItem('sc_api_provider') || 'webllm';
  if (ap === 'webllm') {
  } else {
  }
  renderApiKeyField();
}
function renderApiKeyField() {
  if (p === 'webllm') {
    if (keyBlock) keyBlock.style.display = 'none';
    if (wInfo) {
      wInfo.style.display = 'block';
      if (sl) sl.textContent = _webllmEngine ? '✓ Engine loaded · ready' : 'Engine status: not loaded yet · loads on first chat use';
    }
  } else {
    if (keyBlock) keyBlock.style.display = 'block';
    if (wInfo) wInfo.style.display = 'none';
  }
}
async function webllm_clearCache() {
  if (!confirm('Clear the cached WebLLM model? Next chat will need to re-download (~1.5GB).')) return;
  // WebLLM uses Cache API · clear the @mlc-ai cache
  try {
    const keys = await caches.keys();
    for (const k of keys) {
      if (k.includes('webllm') || k.includes('mlc') || k.includes('llama')) {
        await caches.delete(k);
      }
    }
    _webllmEngine = null;
    _webllmModel = null;
    alert('✓ Cache cleared. The model will re-download on next chat use.');
    renderApiKeyField();
  } catch (e) {
    alert('Cache clear failed: ' + e.message);
  }
}
function saveApiKey() {
  // WebLLM doesn't need a key
  if (p === 'webllm') {
    localStorage.setItem('sc_api_provider', 'webllm');
    renderSettings();
    alert('✓ Provider set to WebLLM. Open the chat to load the engine (one-time ~1.5GB download).');
    return;
  }
  if (!k) { localStorage.removeItem('sc_api_key'); localStorage.removeItem('sc_api_provider'); renderSettings(); alert('Key removed.'); return; }
  // light shape validation per provider
  const shape = {
    anthropic:  /^sk-ant-/,
    openai:     /^sk-(?!or-|ant-)/,
    groq:       /^gsk_/,
    google:     /^AIza/,
    openrouter: /^sk-or-/,
    mistral:    /^[A-Za-z0-9]{20,}$/
  };
  if (shape[p] && !shape[p].test(k)) {
    if (!confirm(`That doesn't look like a ${PROVIDER_LABELS[p]} key.\n\n${PROVIDER_HINTS[p]}\n\nSave anyway?`)) return;
  }
  localStorage.setItem('sc_api_key', k);
  localStorage.setItem('sc_api_provider', p);
  renderSettings();
  alert('✓ Key saved locally. Stays in your browser only — calls go directly to ' + PROVIDER_LABELS[p] + '.');
}
async function testApiKey() {
  const provider = localStorage.getItem('sc_api_provider') || 'webllm';
  if (provider === 'webllm') {
    if (_webllmEngine) {
      status.textContent = '✓ WebLLM engine loaded · ready';
      return;
    }
    const gpu = await checkWebGPU();
    if (gpu.ok) status.textContent = '✓ WebGPU available · click chat to load engine (~1.5GB)';
    else status.textContent = '✗ ' + gpu.reason;
    return;
  }
  const ak = localStorage.getItem('sc_api_key');
  if (!ak) { alert('Save a key first.'); return; }
  status.textContent = 'testing...';
  try {
    const reply = await aiCall('Say only "ok" if you can hear me. No other words.', 'Reply with the single word "ok".', 50);
    status.textContent = reply.trim().toLowerCase().includes('ok') ? '✓ working · provider responded' : '⚠ connected · unexpected reply';
  } catch (e) {
    status.textContent = '✗ ' + e.message;
  }
}
/* ═══════════════════════════════════════════════════════════════════ */
/*  7 PILLARS + QUESTS · the original ShadowCompass Q-UBE               */
/* ═══════════════════════════════════════════════════════════════════ */
const PILLARS = {
  'shadow':        { name: 'Shadow',              glyph: '🌑', desc: 'The rejected, hidden, and exiled parts of self. What we cannot see in ourselves, we project onto the world. Shadow work is owning what we\'ve disowned.' },
  'persona':       { name: 'Persona',             glyph: '🎭', desc: 'The masks we wear for different rooms. The false self that exhausts us. Beneath the performance: the authentic presence that breathes.' },
  'anima-animus':  { name: 'Anima / Animus',      glyph: '⚖️', desc: 'The inner other — the contra-sexual soul image. In every person lives the opposite. Integration of these opposites births creativity and wholeness.' },
  'inner-child':   { name: 'Inner Child',         glyph: '🧸', desc: 'The wounded younger selves still asking for what they didn\'t receive. Reparenting reclaims aliveness, play, and the capacity for delight.' },
  'self':          { name: 'Self · Individuation', glyph: '🔴', desc: 'The journey toward wholeness. The Self is both centre and circumference — not perfection, but integration of all the scattered parts into a unified being.' },
  'void':          { name: 'Void · Nigredo',      glyph: '🕳️', desc: 'The dark night of the soul. The alchemical blackening. Emptiness, meaninglessness, dissolution. This is not the enemy — the void births the new.' },
  'dream-decoder': { name: 'Dream Decoder',       glyph: '🌙', desc: 'The royal road to the unconscious. Dreams speak in symbols, images, archetypal language. Learning to decode dreams reveals what the ego hides and the soul seeks to express.' }
};
// Quests written by Simon for the original Replit build · brought across verbatim
const QUESTS = [
  { id:'shadow-001', pillar:'shadow', icon:'🌑', title:'Dialogue with the Rejected Self', difficulty:'beginner', minutes:20, xp:120,
    hook:'What you exile in yourself returns as your world.',
    scene:'In the depths of your psyche lives a figure you\'ve been running from — the parts you cannot bear to see.',
    insights:['What we resist persists','Shadow contains unlived life','Integration brings wholeness'],
    reflections:['What quality do you judge most harshly in others?','When do you feel most ashamed or inadequate?','What part of yourself did you learn to hide early in life?'],
    mini:'Write a letter to the part of yourself you\'ve rejected. Ask it: What gift are you bringing me?',
    checkpoint:'You\'ve taken the first step toward owning your darkness. This is the path to light.' },
  { id:'shadow-002', pillar:'shadow', icon:'✨', title:'The Golden Shadow', difficulty:'intermediate', minutes:25, xp:140,
    hook:'You\'ve exiled your greatness along with your shame.',
    scene:'Not all shadow is darkness. Sometimes we bury our brilliance because it\'s too bright to bear.',
    insights:['We reject our light as much as our darkness','Disowned power seeks expression','Your gifts terrify you'],
    reflections:['What compliment makes you deeply uncomfortable?','When have you played small to fit in?','What greatness are you afraid to claim?'],
    mini:'Write down 3 qualities you admire in others. Recognise: these live in you too.',
    checkpoint:'You\'re learning to hold both your darkness and your light. This is the work.' },
  { id:'persona-001', pillar:'persona', icon:'🎭', title:'The Masks We Wear', difficulty:'beginner', minutes:15, xp:110,
    hook:'Who are you when nobody\'s watching?',
    scene:'You wear different faces for different rooms. Parent. Professional. Partner. Friend. But beneath the masks — who breathes?',
    insights:['The persona protects but also imprisons','Authenticity requires risk','The false self exhausts us'],
    reflections:['Which mask feels heaviest to wear?','When do you feel most like yourself?','What would you lose if you dropped the act?'],
    mini:'Notice when you shift personas today. Journal: "I put on the mask of ___ when ___."',
    checkpoint:'You\'re learning to distinguish performance from presence. This is freedom.' },
  { id:'anima-animus-001', pillar:'anima-animus', icon:'⚖️', title:'Meeting the Inner Other', difficulty:'intermediate', minutes:25, xp:150,
    hook:'You carry the opposite within you.',
    scene:'In every woman lives an inner masculine. In every man, an inner feminine. This is the contra-sexual soul image — your guide through the unconscious.',
    insights:['We project the inner other onto lovers','Integration births creativity','The anima/animus holds our unlived life'],
    reflections:['What qualities do you find magnetic in others?','What part of yourself feels foreign or forbidden?','How might you embody both strength and receptivity?'],
    mini:'Active imagination: Close your eyes. Meet a figure who embodies your opposite. Ask: What do you want me to know?',
    checkpoint:'You\'re learning to dance with your inner duality. This is the path to wholeness.' },
  { id:'inner-child-001', pillar:'inner-child', icon:'🧸', title:'A Letter to Your Younger Self', difficulty:'beginner', minutes:20, xp:120,
    hook:'The wound is still asking for love.',
    scene:'There\'s a child inside you who never got the response they needed. They\'re still waiting.',
    insights:['We cannot heal what we will not hold','The inner child holds your aliveness','Reparenting is a lifelong practice'],
    reflections:['What did you need most as a child?','When do you feel small or powerless now?','What would you say to your 7-year-old self?'],
    mini:'Write a letter to yourself at age 7. Tell them what they needed to hear. Then write their response.',
    checkpoint:'You just became the parent you needed. This is the deepest healing.' },
  { id:'inner-child-002', pillar:'inner-child', icon:'🎈', title:'Reclaiming Your Play', difficulty:'intermediate', minutes:15, xp:130,
    hook:'You learned to take life seriously. Now unlearn it.',
    scene:'Your inner child remembers how to be delighted. How to move without purpose. How to create without outcome.',
    insights:['Play is the inner child\'s native language','Joy is a form of resistance','Aliveness cannot be scheduled'],
    reflections:['What made you laugh as a child?','When was the last time you played without a goal?','What part of you has forgotten how to be silly?'],
    mini:'Do something purely for delight today. No productivity. No purpose. Just play.',
    checkpoint:'You remembered what it feels like to be alive without achieving. This is medicine.' },
  { id:'self-001', pillar:'self', icon:'🔴', title:'The Mandala of Your Life', difficulty:'advanced', minutes:30, xp:160,
    hook:'You are becoming what you already are.',
    scene:'Individuation is not becoming someone new. It\'s becoming whole — integrating all the scattered parts into a unified Self.',
    insights:['The Self is both centre and circumference','Wholeness includes the opposites','Your life is making you'],
    reflections:['What parts of yourself have you kept separate?','How are your wounds shaping your gifts?','What does your soul want you to become?'],
    mini:'Draw a circle. Divide it into sections representing different parts of your life. Notice what\'s missing. What wants integration?',
    checkpoint:'You\'re learning to hold the whole story. This is the journey home.' },
  { id:'void-001', pillar:'void', icon:'🕳️', title:'Sitting with the Emptiness', difficulty:'advanced', minutes:20, xp:150,
    hook:'Sometimes the only way forward is through nothing.',
    scene:'You\'ve arrived at the threshold of meaning\'s collapse. The dark night. The nigredo. The void that precedes rebirth.',
    insights:['Emptiness is not the enemy','The void births the new','Dissolution precedes transformation'],
    reflections:['What no longer makes sense?','Where do you feel most lost?','What if this emptiness is not a problem to solve?'],
    mini:'Sit in silence for 10 minutes. Don\'t fix. Don\'t fill. Don\'t flee. Just be with what is.',
    checkpoint:'You\'ve touched the place where transformation begins. This takes extraordinary courage.' },
  { id:'dream-001', pillar:'dream-decoder', icon:'🌙', title:'Capture the Image', difficulty:'beginner', minutes:10, xp:100,
    hook:'The unconscious wrote you a letter last night.',
    scene:'Before the day-mind buries it, the dream is still in the body. Capture what you can — image first, meaning later.',
    insights:['Dreams speak in symbol, not sentence','The feeling-tone carries the message','Capture, don\'t interpret yet'],
    reflections:['What single image stays?','What feeling did you wake with?','What did the dream NOT show you that feels missing?'],
    mini:'Open the Dream Decoder tool below. Write the dream as fast as you can — don\'t edit. Then sit for one minute with the feeling-tone before you read the decoder\'s output.',
    checkpoint:'You honoured the unconscious by listening. This is the start of the dream practice.' }
];
function questsForPillar(pillarId) { return QUESTS.filter(q => q.pillar === pillarId); }
let _currentPillarId = null;
let _currentQuest = null;
function go_pillar(pillarId) {
  const p = PILLARS[pillarId]; if (!p) return;
  _currentPillarId = pillarId;
  const quests = questsForPillar(pillarId);
  if (!quests.length) {
    list.innerHTML = '<p style="color:var(--muted);font-style:italic;font-size:16px;">More quests coming for this territory. In the meantime, sit with Shadow Guide and tell them you\'d like to work this territory directly.</p><div style="margin-top:14px;"><button class="btn btn-cta" onclick="chat_setFocus(\''+pillarId.replace('-',' ')+'\');go(\'chat\');">Work this with Shadow Guide →</button></div>';
    go('pillar'); return;
  }
  list.innerHTML = quests.map(q => `
    <div class="tool-card" style="margin-bottom:14px;cursor:pointer;" onclick="go_quest('${q.id}')">
      <span class="tool-card-glyph">${q.icon}</span>
      <h3>${q.title} <span style="font-family:'Courier Prime',monospace;font-size:10px;color:var(--muted);letter-spacing:0.15em;text-transform:uppercase;">· ${q.difficulty} · ${q.minutes}m</span></h3>
      <p style="font-style:italic;color:var(--gold);">${q.hook}</p>
      <span class="tool-card-meta">${q.xp} XP · click to begin</span>
    </div>
  `).join('');
  go('pillar');
}
function go_quest(questId) {
  const q = QUESTS.find(x => x.id === questId); if (!q) return;
  _currentQuest = q;
  const pillar = PILLARS[q.pillar];
  go('quest');
}
function goBackToPillar() {
  if (_currentPillarId) go_pillar(_currentPillarId);
  else go('hub');
}
function quest_checkpoint() {
  if (!_currentQuest) return;
  // record XP
  const tot = parseInt(localStorage.getItem('sc_xp') || '0', 10) + (_currentQuest.xp || 100);
  localStorage.setItem('sc_xp', String(tot));
  // mark complete
  const done = JSON.parse(localStorage.getItem('sc_quests_done') || '[]');
  if (!done.includes(_currentQuest.id)) { done.push(_currentQuest.id); localStorage.setItem('sc_quests_done', JSON.stringify(done)); }
}
function quest_workWithGuide() {
  if (!_currentQuest) return;
  // pre-seed the chat: set focus to the pillar + push a user message describing the quest as the topic
  chat_setFocus(_currentQuest.pillar.replace('-', ' '));
  localStorage.setItem('sc_quest_handoff', JSON.stringify({
    title: _currentQuest.title,
    hook: _currentQuest.hook,
    mini: _currentQuest.mini
  }));
  go('chat');
}
async function quest_save() {
  if (!_currentQuest) return;
  await saveEntry({
    tool: 'quest',
    archetype: PILLARS[_currentQuest.pillar].name + ' · ' + _currentQuest.title,
    title: _currentQuest.title,
    pillar: _currentQuest.pillar,
    hook: _currentQuest.hook,
    mini: _currentQuest.mini,
    checkpoint: _currentQuest.checkpoint
  });
  alert('✓ Quest saved to your journal.');
}
/* ═══════════════════════════════════════════════════════════════════ */
/*  MESH HOOK (fall-signal · prime 233)                                 */
/* ═══════════════════════════════════════════════════════════════════ */
let bc;
try {
  bc = new BroadcastChannel('fall-signal');
  bc.onmessage = (e) => {
    if (e.data?.kind === 'ping') {
      bc.postMessage({ kind: 'pong', from: 'shadowcompass', prime: PRIME, seed: SEED });
    }
  };
} catch (e) {}
function meshBroadcast(payload) {
  try { bc?.postMessage({ ...payload, from: 'shadowcompass', prime: PRIME, ts: Date.now() }); } catch {}
}
/* ═══════════════════════════════════════════════════════════════════ */
/*  INIT                                                                 */
/* ═══════════════════════════════════════════════════════════════════ */
renderTierTag();

// Named exports for the primary API surface
export { detectCrisis };
export { crisisIntervention };
export { showLegal };
export { go };
export { chat_renderXP };
export { licence_startTrial };
export { licence_enterKey };
export { licence_buy };
export { renderTierTag };
export { goPro };

export { VERSION };
export { PRIME };
export { SEED };
export { CRISIS_KEYWORDS };
export { LICENCE };
export { LEMON_LINKS };
export { DB_NAME };
export { DB_VER };
export { MIRROR_QUESTIONS };
export { MIRROR_RESULTS };
