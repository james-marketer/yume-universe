(() => {
'use strict';

/* ───────── helpers ───────── */
const $ = s => document.querySelector(s);
const cv = $('#sky'), ctx = cv.getContext('2d');
const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeIO = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOut = t => 1 - Math.pow(1 - t, 3);
const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const mix = (c, k) => [(255 + c[0] * k) / (1 + k) | 0, (255 + c[1] * k) / (1 + k) | 0, (255 + c[2] * k) / (1 + k) | 0];
const rnd = (a, b) => a + Math.random() * (b - a);
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ───────── content ───────── */
const FB = 'https://www.facebook.com/yumesanctuarydigos';
const INFO = {
  about: { name: 'Yume Sanctuary', kind: 'The home star', img: 'img/yume-logo.png',
    text: 'A non-profit community in Digos City: a safe place to keep your dreams. Every star in this Yumeverse began here.',
    links: [['Visit Yume on Facebook', FB]] },
  reading: { name: 'Bringing Stories to Life', kind: 'School visit · Nov 26, 2026', cover: 'img/posts/reading-2.jpg',
    facts: [['When', 'Thursday, November 26, 2026'], ['Where', 'Digos Central Elementary School (DCCES)'], ['What', 'National Reading Month story visit']],
    paras: [
      'In celebration of National Reading Month, Yume Sanctuary visited Digos Central Elementary School (DCCES) to spend a fun-filled day with the pupils. The team read books aloud, mingled with the kids, snapped plenty of photos and handed out stickers.',
      'The visit was originally planned for just one class, but it grew: the team ended up reading to four classes. Both the kids and the adults were excited to meet the cosplayers, especially because one of them is an alumnus of the school.',
      'Yume thanked DCCES for the invitation and for letting the team share a love of reading and cosplay with the next generation. In the comments, the school thanked Yume for sharing short stories with their little learners.'],
    gallery: [['img/posts/reading-1.jpg', 'Cosplayers reading a picture book to seated pupils'], ['img/posts/reading-3.jpg', 'A class of pupils in red uniforms posing with the team and their stickers'], ['img/posts/reading-4.jpg', 'Pupils gathering around a cosplayer with a teal wig']],
    links: [['See the post on Facebook', 'https://www.facebook.com/share/p/1A6ofQ7Qqt/']] },
  avengers: { name: 'Avengers: Doomsday Screening', kind: 'Fundraiser screening · Dec 19, 2026', cover: 'img/posts/avengers-1.jpg',
    facts: [['When', 'December 19, 2026 · 4:30 PM'], ['Where', 'Gmall of Digos Cinema'], ['Tickets', '₱340 each, with barkada bundles']],
    paras: [
      'Yume Sanctuary is bringing the community together to watch Avengers: Doomsday on the big screen, with perks you won’t get anywhere else. The post went up on November 20.',
      'Every ticket includes exclusive souvenir items, photo ops with the community cosplayers and a guaranteed entry to the exclusive raffle, with a chance to win more prizes.',
      'Rates: 1 ticket ₱340 · 5-ticket barkada bundle ₱1,530 (₱306 per head, saving ₱170) · 7-ticket bundle ₱2,026 (under ₱290 per head, saving ₱354).',
      'Every ticket supports Yume Sanctuary’s mission to build safe spaces and future community events in Digos. Cinema seats are limited, so Yume asks everyone to tag their squad and lock in their slots before tickets sell out. To register, use the ticket link in the first comment or message the Yume page.'],
    gallery: [['img/posts/avengers-2.jpg', 'Ticket incentives poster: souvenirs, cosplayer photo ops and a raffle entry']],
    links: [['Get tickets', 'https://tinyurl.com/yume-doomsday-screening'], ['See the post', 'https://www.facebook.com/share/p/1Fnj4L7g6U/', 1]] },
  cookie: { name: 'Cookie Run TCG Tutorial', kind: 'Learn-to-play · Nov 29, 2026', cover: 'img/posts/cookie-3.jpg',
    facts: [['When', 'Sunday, November 29, 2026'], ['Where', 'Gmall Digos'], ['Entry', 'Free to play · no experience needed']],
    paras: [
      'Yume Sanctuary hosted a free-to-play Cookie Run TCG tutorial at Gmall Digos: a little curiosity, a few cards and a whole lot of community. The cards on the tables were Cookie Run: Braverse.',
      'The Learn-to-Play activity was initiated by Yeti Plays by i Screamery, giving Yume the chance to introduce Cookie Run: Braverse to more people in the community. Fellow players generously shared their time teaching curious passersby, and others simply dropped by to show their support.',
      'Yume said moments like this are why it started: a space where anyone can discover new hobbies, share their passions and find a community they can call home. No experience, no judgment, just good company and the joy of playing together.',
      'The post closes by asking the community whether they want more Cookie Run sessions, or another game they have always wanted to try.'],
    gallery: [['img/posts/cookie-1.jpg', 'Cookie Run: Braverse cards laid out on a play mat'], ['img/posts/cookie-2.jpg', 'A laughing player holding his hand of cards at the table'], ['img/posts/cookie-4.jpg', 'Two players in a match with a deck box beside them']],
    links: [['See the post on Facebook', 'https://www.facebook.com/share/p/19wqfTsbGn/']] },
  cosplay: { name: 'Digos Cosplay Guild', kind: 'A distant star · Public group', img: 'img/cosplay-guild-digos.jpg',
    text: 'Cosplayers, crafters and costume dreamers of Digos. Share your builds, plan shoots and find your crew. Meet the Dreamers, Yume’s cosplay roster, on their own site.',
    links: [['Meet the Dreamers', 'https://james-marketer.github.io/dreamers-digos-cosplayers/'], ['Facebook group', 'https://www.facebook.com/groups/1070149355560552', 1], ['Events', 'https://www.facebook.com/groups/1070149355560552/events', 1]] },
  pogo: { name: 'Pokémon GO Digos', kind: 'A distant star · Public group', img: 'img/pokemon-go-digos.jpg',
    text: 'Trainers of Digos gathering for raids, Community Days and battle leagues.',
    links: [['Join the group', 'https://www.facebook.com/groups/pokemongodigos'], ['Events', 'https://www.facebook.com/groups/pokemongodigos/events', 1]] },
  ygo: { name: 'Yu-Gi-Oh!', kind: 'TCG constellation',
    text: 'Duelists of Digos: build your deck, trade, and meet your next rival. Follow Yume for meetups.',
    links: [['Follow Yume for meetups', FB]] },
  vanguard: { name: 'Cardfight!! Vanguard', kind: 'TCG constellation · Facebook page', img: 'img/vanguard-digos.jpg',
    text: 'Fellow Vanguard fighters of Digos, unite. Find fights, trades and news here.',
    links: [['Visit the page', 'https://www.facebook.com/profile.php?id=61594421705362']] },
  pokemon: { name: 'Pokémon TCG', kind: 'TCG constellation',
    text: 'Collect, trade and battle with Pokémon cards across Digos. Follow Yume for meetups.',
    links: [['Follow Yume for meetups', FB]] },
  fab: { name: 'Flesh and Blood', kind: 'TCG constellation · Facebook page', img: 'img/flesh-and-blood-digos.jpg',
    text: 'Heroes of Rathe, ready your decks. News and games for Flesh and Blood players in Digos.',
    links: [['Visit the page', 'https://www.facebook.com/profile.php?id=61594425155221']] },
};

const S = {
  yume:   { id: 'yume',   name: 'Yume',   sub: 'Home star',           col: [255, 226, 150], r: 8,   depth: 1,   appear: 1, delay: 0 },
  tcg:    { id: 'tcg',    name: 'TCG',    sub: 'Trading card games',  col: [196, 160, 255], r: 6.5, depth: .9,  appear: 0, delay: .2 },
  cosplay:{ id: 'cosplay',name: 'Cosplay',sub: 'A distant star',      col: [255, 130, 200], r: 5.5, depth: .62, appear: 0, delay: 1.0 },
  pogo:   { id: 'pogo',   name: 'Pokémon GO', sub: 'A distant star',  col: [110, 235, 200], r: 5.5, depth: .62, appear: 0, delay: 1.8 },
};
const mains = [S.yume, S.tcg, S.cosplay, S.pogo];
// Each parent star opens a constellation: its child stars, the lines between them (last one dashed) and the title.
const CONS = {
  tcg: { eyebrow: 'Trading Card Games', heading: 'The TCG Constellation',
    edges: [[0, 1], [1, 2], [2, 3], [1, 3]],
    kids: [
      { id: 'ygo',      name: 'Yu-Gi-Oh!',  col: [255, 190, 110], ox: -.95, oy:  .25 },
      { id: 'vanguard', name: 'Vanguard',   col: [140, 190, 255], ox: -.30, oy: -.65 },
      { id: 'pokemon',  name: 'Pokémon',    col: [255, 120, 130], ox:  .55, oy: -.25 },
      { id: 'fab',      name: 'Flesh and Blood', col: [255, 150, 90], ox: .15, oy: .70 },
    ] },
  yume: { eyebrow: 'Yume Sanctuary · Recent stories', heading: 'The Yume Constellation',
    edges: [[0, 1], [1, 2], [2, 3], [3, 0], [1, 3]],
    kids: [
      { id: 'reading',  name: 'Story Visit', sub: 'Nov 26 · DCCES', col: [255, 214, 140], ox: -.95, oy:  .15 },
      { id: 'avengers', name: 'Avengers: Doomsday',       sub: 'Dec 19 · Upcoming',     col: [130, 235, 160], ox:  .30, oy: -.72 },
      { id: 'cookie',   name: 'Cookie Run TCG',           sub: 'Nov 29 · Learn to play', col: [255, 160, 110], ox:  .95, oy:  .25 },
      { id: 'about',    name: 'About Yume',               sub: 'The home star',          col: [255, 232, 168], ox: -.10, oy:  .78 },
    ] },
};
const KID = {}; Object.values(CONS).forEach(c => c.kids.forEach(k => KID[k.id] = k));
let active = 'tcg';

/* ───────── state ───────── */
let W = 0, H = 0, DPR = 1, portrait = false, base = 1, clusterS = 1, R = 200;
const home = { x: 0, y: 0 };
const cam = { x: 0, y: 0, s: 1 };
let tween = null, state = 'intro', time = 0, introT = 0, pulled = false, revealAt = -1;
let p = 0;                 // constellation progress 0..1
let hover = null, sel = null, uiOn = false;
let hits = [], neb = null, bg = [], shoot = [], bursts = [];
let nextShoot = 7, capIdx = 0;
const BLINK = 5, PULL = 5.6, ZOOM0 = 16;

const caps = [[.9, 'In the beginning, there was a single light.'], [4.4, ''], [6.4, 'And the dark was never empty.'], [10.2, '']];

/* ───────── layout ───────── */
function layout() {
  portrait = H > W * 1.05;
  if (!portrait) {
    S.yume.x = 0;    S.yume.y = 0;
    S.tcg.x = -430;  S.tcg.y = -150;
    S.cosplay.x = 720; S.cosplay.y = -300;
    S.pogo.x = 330;  S.pogo.y = 330;
  } else {
    S.yume.x = 0;    S.yume.y = 0;
    S.tcg.x = -170;  S.tcg.y = -330;
    S.cosplay.x = 190; S.cosplay.y = 470;
    S.pogo.x = -170; S.pogo.y = 800;
  }
  let a = 1e9, b = -1e9, c = 1e9, d = -1e9;
  mains.forEach(s => { a = Math.min(a, s.x); b = Math.max(b, s.x); c = Math.min(c, s.y); d = Math.max(d, s.y); });
  home.x = (a + b) / 2; home.y = (c + d) / 2;
  const bw = b - a, bh = d - c;
  base = Math.min(W / (bw + 380), H / (bh + 420));
  home.bounds = [a - 140, b + 140, c - 140, d + 140];
  R = 200;
  clusterS = Math.min(W * .3 / (R * .95), H * .4 / (R * .8));   // constellation fills the screen on any shape
}

function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  if (!W || !H) return;
  cv.width = W * DPR; cv.height = H * DPR;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  layout();
  buildNebula();
  buildStars();
  if (state === 'intro' && !pulled) { cam.x = S.yume.x; cam.y = S.yume.y; cam.s = base * ZOOM0; }
  else if (!tween) {
    if (state === 'cluster') { const t = camTarget(S[active], clusterS, !!sel); cam.x = t.x; cam.y = t.y; cam.s = t.s; }
    else { const t = sel ? camTarget(S[sel], base * 1.7, true) : { x: home.x, y: home.y, s: base }; cam.x = t.x; cam.y = t.y; cam.s = t.s; }
  }
}

/* ───────── background (nebula + star layers) ───────── */
function buildNebula() {
  const nw = Math.ceil(W * 1.3), nh = Math.ceil(H * 1.3);
  neb = document.createElement('canvas'); neb.width = nw; neb.height = nh;
  const g = neb.getContext('2d');
  const bgG = g.createRadialGradient(nw / 2, nh * 1.15, 0, nw / 2, nh * 1.15, nh * 1.2);
  bgG.addColorStop(0, '#2a1458'); bgG.addColorStop(.45, '#120a2e'); bgG.addColorStop(1, '#050312');
  g.fillStyle = bgG; g.fillRect(0, 0, nw, nh);
  g.globalCompositeOperation = 'lighter';
  const blobs = [[90, 40, 170], [40, 70, 190], [170, 50, 140], [30, 110, 150], [120, 60, 200], [200, 90, 120]];
  for (let i = 0; i < 9; i++) {
    const c = blobs[i % blobs.length], x = rnd(0, nw), y = rnd(0, nh), r = rnd(.25, .6) * Math.max(nw, nh);
    const gg = g.createRadialGradient(x, y, 0, x, y, r);
    gg.addColorStop(0, rgba(c, rnd(.12, .22))); gg.addColorStop(.5, rgba(c, .05)); gg.addColorStop(1, rgba(c, 0));
    g.fillStyle = gg; g.fillRect(0, 0, nw, nh);
  }
  // milky way band
  g.save(); g.translate(nw / 2, nh / 2); g.rotate(-.5);
  const len = Math.hypot(nw, nh);
  const band = g.createLinearGradient(0, -nh * .22, 0, nh * .22);
  band.addColorStop(0, 'rgba(180,150,255,0)'); band.addColorStop(.5, 'rgba(190,165,255,.10)'); band.addColorStop(1, 'rgba(180,150,255,0)');
  g.fillStyle = band; g.fillRect(-len / 2, -nh * .22, len, nh * .44);
  const n = Math.min(9000, nw * nh / 180 | 0);
  for (let i = 0; i < n; i++) {
    const x = rnd(-len / 2, len / 2);
    const y = (Math.random() + Math.random() + Math.random() - 1.5) * nh * .2;
    const warm = Math.random() < .25;
    g.fillStyle = warm ? `rgba(255,225,190,${rnd(.05, .4)})` : `rgba(200,200,255,${rnd(.05, .45)})`;
    const s = Math.random() < .03 ? 1.6 : rnd(.4, 1);
    g.fillRect(x, y, s, s);
  }
  g.restore();
}

function buildStars() {
  const n = Math.min(900, W * H / 2300 | 0);
  bg = [];
  const pars = [.2, .45, .8];
  for (let i = 0; i < n; i++) {
    const layer = i % 3, par = pars[layer];
    const k = Math.random();
    bg.push({ x: Math.random(), y: Math.random(), par, r: rnd(.35, 1.1) + par * (k > .96 ? 1.2 : .3),
      a: rnd(.35, 1), sp: rnd(.6, 2.6), ph: rnd(0, TAU), c: k < .15 ? [255, 214, 170] : k < .3 ? [170, 200, 255] : [255, 255, 255] });
  }
}

/* ───────── camera ───────── */
function flyTo(x, y, s, dur, ease = easeIO, done) {
  tween = { x0: cam.x, y0: cam.y, l0: Math.log(cam.s), x1: x, y1: y, l1: Math.log(s), t: 0, dur, ease, done, k: 0 };
}
function camTarget(star, s, withCard) {
  let ox = 0, oy = 0;
  if (withCard) { if (matchMedia('(max-width:720px)').matches) oy = H * .2 / s; else ox = W * .17 / s; }  // same breakpoint as the card CSS
  return { x: star.x + ox, y: star.y + oy, s };
}
const toScreen = (x, y) => [(x - cam.x) * cam.s + W / 2, (y - cam.y) * cam.s + H / 2];
const sizeK = () => Math.pow(cam.s / base, .55);

/* ───────── drawing primitives ───────── */
function drawStar(x, y, rp, col, a, spike = 1) {
  if (a <= .003) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(x, y);
  let g = ctx.createRadialGradient(0, 0, 0, 0, 0, rp * 7);
  g.addColorStop(0, rgba(col, .55 * a)); g.addColorStop(.18, rgba(col, .22 * a)); g.addColorStop(.5, rgba(col, .05 * a)); g.addColorStop(1, rgba(col, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rp * 7, 0, TAU); ctx.fill();
  const L = rp * 9 * spike, w = [255, 255, 255];
  for (let k = 0; k < 2; k++) {
    ctx.save(); ctx.rotate(k * Math.PI / 2); ctx.scale(1, .035);
    const gg = ctx.createRadialGradient(0, 0, 0, 0, 0, L);
    gg.addColorStop(0, rgba(w, .95 * a)); gg.addColorStop(.25, rgba(col, .4 * a)); gg.addColorStop(1, rgba(col, 0));
    ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(0, 0, L, 0, TAU); ctx.fill(); ctx.restore();
  }
  if (spike > .8) {  // faint diagonal flare
    for (let k = 0; k < 2; k++) {
      ctx.save(); ctx.rotate(Math.PI / 4 + k * Math.PI / 2); ctx.scale(1, .03);
      const gg = ctx.createRadialGradient(0, 0, 0, 0, 0, L * .5);
      gg.addColorStop(0, rgba(w, .5 * a)); gg.addColorStop(1, rgba(col, 0));
      ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(0, 0, L * .5, 0, TAU); ctx.fill(); ctx.restore();
    }
  }
  g = ctx.createRadialGradient(0, 0, 0, 0, 0, rp);
  g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(.5, rgba(mix(col, .4), .95 * a)); g.addColorStop(1, rgba(col, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rp, 0, TAU); ctx.fill();
  ctx.restore();
}

function drawRing(x, y, rp, a) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(-.38); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 3; i++) {
    const rx = rp * (4.4 + i * 1.8), ry = rx * .26;
    ctx.strokeStyle = `rgba(255,226,150,${(.26 - i * .07) * a})`; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, TAU); ctx.stroke();
  }
  ctx.restore();
}

function drawPulse(x, y, rp, col, a, ph) {
  const k = (time * .38 + ph) % 1;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.strokeStyle = rgba(col, (1 - k) * .45 * a); ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(x, y, rp * (1.6 + k * 5), 0, TAU); ctx.stroke(); ctx.restore();
}

function label(txt, sub, x, y, a, hot, col) {
  if (a <= .01) return;
  const fs = clamp(W / 85, 12, 17) * (hot ? 1.08 : 1);
  ctx.save(); ctx.textAlign = 'center'; ctx.globalAlpha = a;
  if ('letterSpacing' in ctx) ctx.letterSpacing = '3px';
  ctx.font = `600 ${fs}px Cinzel, serif`;
  ctx.shadowColor = rgba(col, .95); ctx.shadowBlur = hot ? 20 : 11;
  ctx.fillStyle = hot ? '#ffffff' : '#efe6ff'; ctx.fillText(txt.toUpperCase(), x, y);
  if (sub) {
    if ('letterSpacing' in ctx) ctx.letterSpacing = '1.5px';
    ctx.font = `500 ${fs * .72}px Quicksand, sans-serif`; ctx.shadowBlur = 6;
    ctx.fillStyle = 'rgba(200,190,235,.9)'; ctx.fillText(sub, x, y + fs * 1.15);
  }
  ctx.restore();
}

/* ───────── update ───────── */
function setCaption(t) {
  const el = $('#caption');
  if (!t) { el.classList.remove('show'); return; }
  el.classList.remove('show');
  setTimeout(() => { el.textContent = t; el.classList.add('show'); }, 250);
}

function showUI() {
  if (uiOn) return; uiOn = true;
  $('#title').classList.add('show'); $('#hint').classList.add('show');
  $('#skip').style.opacity = 0; setTimeout(() => $('#skip').hidden = true, 600);
}

function finishPull() {
  state = 'universe'; revealAt = time; showUI();
}

function skipIntro() {
  if (state !== 'intro') return;
  tween = null; pulled = true; introT = 99; capIdx = caps.length; setCaption('');
  cam.x = home.x; cam.y = home.y; cam.s = base;
  mains.forEach(s => s.appear = 1);
  finishPull();
}

function update(dt) {
  time += dt;
  if (state === 'intro') {
    introT += dt;
    while (capIdx < caps.length && introT >= caps[capIdx][0]) { setCaption(caps[capIdx][1]); capIdx++; }
    if (!pulled && introT >= BLINK) { pulled = true; flyTo(home.x, home.y, base, PULL, easeIO, finishPull); }
  }
  if (tween) {
    tween.t += dt; const k = clamp(tween.t / tween.dur, 0, 1), e = tween.ease(k);
    cam.x = lerp(tween.x0, tween.x1, e); cam.y = lerp(tween.y0, tween.y1, e); cam.s = Math.exp(lerp(tween.l0, tween.l1, e));
    tween.k = k;
    if (k >= 1) { const d = tween.done; tween = null; d && d(); }
  }
  p += ((state === 'cluster' ? 1 : 0) - p) * (1 - Math.exp(-dt * 2.2));
  if (revealAt >= 0) {
    [S.tcg, S.cosplay, S.pogo].forEach(s => { if (time >= revealAt + s.delay) s.appear = Math.min(1, s.appear + dt * .65); });
  }
  if (state !== 'intro') {
    nextShoot -= dt;
    if (nextShoot <= 0 && !reduceMotion) {
      nextShoot = rnd(4, 9);
      shoot.push({ x: rnd(0, W * .8), y: rnd(0, H * .45), a: rnd(.45, .75), v: rnd(900, 1400), life: 0, max: rnd(.7, 1.1) });
    }
  }
  shoot.forEach(s => { s.life += dt; s.x += Math.cos(s.a) * s.v * dt; s.y += Math.sin(s.a) * s.v * dt; });
  shoot = shoot.filter(s => s.life < s.max);
  bursts.forEach(b => b.t += dt);
  bursts = bursts.filter(b => b.t < 1.4);
}

/* ───────── draw ───────── */
function draw() {
  hits = [];
  const zr = cam.s / base;
  const introBg = state === 'intro' ? (pulled && tween ? .08 + .92 * easeOut(tween.k) : .06) : 1;

  // nebula
  const zn = Math.pow(zr, .08), ox = (cam.x - home.x) * cam.s * .05, oy = (cam.y - home.y) * cam.s * .05;
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#050312'; ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = introBg;
  ctx.drawImage(neb, W / 2 - neb.width * zn / 2 - ox, H / 2 - neb.height * zn / 2 - oy, neb.width * zn, neb.height * zn);

  // stars
  for (const s of bg) {
    const zl = Math.pow(zr, s.par * .3);
    const x0 = (((s.x * W - (cam.x - home.x) * base * s.par * .6) % W) + W) % W;
    const y0 = (((s.y * H - (cam.y - home.y) * base * s.par * .6) % H) + H) % H;
    const x = W / 2 + (x0 - W / 2) * zl, y = H / 2 + (y0 - H / 2) * zl;
    if (x < -4 || y < -4 || x > W + 4 || y > H + 4) continue;
    const tw = .62 + .38 * Math.sin(time * s.sp + s.ph);
    ctx.globalAlpha = s.a * tw * introBg;
    ctx.fillStyle = rgba(s.c, 1);
    if (s.r < 1) ctx.fillRect(x, y, s.r + .3, s.r + .3);
    else { ctx.beginPath(); ctx.arc(x, y, s.r, 0, TAU); ctx.fill(); }
  }
  ctx.globalAlpha = 1;

  // shooting stars
  shoot.forEach(s => {
    const k = s.life / s.max, a = Math.sin(k * Math.PI), len = 170;
    const dx = Math.cos(s.a), dy = Math.sin(s.a);
    const g = ctx.createLinearGradient(s.x, s.y, s.x - dx * len, s.y - dy * len);
    g.addColorStop(0, `rgba(255,255,255,${.9 * a})`); g.addColorStop(1, 'rgba(180,160,255,0)');
    ctx.strokeStyle = g; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - dx * len, s.y - dy * len); ctx.stroke();
  });

  const sk = sizeK();
  const others = 1 - p * .88;

  // constellation lines + kids
  if (p > .02) {
    const kids = CONS[active].kids, EDGES = CONS[active].edges;
    const [tx, ty] = toScreen(S[active].x, S[active].y);
    const pos = kids.map(k => { const e = easeOut(p); return [tx + k.ox * R * cam.s * e, ty + k.oy * R * cam.s * e]; });
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    EDGES.forEach(([i, j], n) => {
      const q = clamp((p - .3 - n * .1) / .35, 0, 1); if (q <= 0) return;
      const [x1, y1] = pos[i], [x2, y2] = pos[j];
      const g = ctx.createLinearGradient(x1, y1, x2, y2);
      g.addColorStop(0, rgba(kids[i].col, .65)); g.addColorStop(1, rgba(kids[j].col, .65));
      ctx.strokeStyle = g; ctx.lineWidth = 1.3; ctx.setLineDash(n === EDGES.length - 1 ? [4, 7] : []);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(lerp(x1, x2, easeOut(q)), lerp(y1, y2, easeOut(q))); ctx.stroke();
    });
    ctx.restore(); ctx.setLineDash([]);
    kids.forEach((k, i) => {
      const [x, y] = pos[i], a = clamp((p - .12) / .5, 0, 1), hot = hover === k.id || sel === k.id;
      const rp = 6.2 * sk * (hot ? 1.18 : 1) * (1 + .06 * Math.sin(time * 2 + i));
      drawStar(x, y, rp, k.col, a * (.85 + .15 * Math.sin(time * 1.7 + i * 2)), 1.1);
      if (sel === k.id) { ctx.save(); ctx.strokeStyle = rgba(k.col, .8); ctx.lineWidth = 1; ctx.setLineDash([3, 6]); ctx.translate(x, y); ctx.rotate(time * .6); ctx.beginPath(); ctx.arc(0, 0, rp * 3.4, 0, TAU); ctx.stroke(); ctx.restore(); }
      label(k.name, k.sub, x, y + rp * 2.6 + 16, a, hot, k.col);
      if (p > .8 && state === 'cluster') hits.push({ id: k.id, x, y, r: Math.max(30, rp * 3.5) });
    });
  }

  // main stars
  mains.forEach((s, i) => {
    const [x, y] = toScreen(s.x, s.y);
    if (x < -300 || y < -300 || x > W + 300 || y > H + 300) return;
    const isP = s.id === active, aOth = isP ? 1 : others;   // the opened parent star stays; the rest dim
    let a = s.appear * aOth;
    const rp = s.r * sk * s.depth;
    const hot = hover === s.id || sel === s.id;
    if (s.id === 'yume') {
      let al;
      if (state === 'intro') {
        if (!pulled) {
          const t = introT, fade = clamp(t / 1.0, 0, 1);
          const bl = .1 + .9 * Math.pow(.5 + .5 * Math.sin(t * 3.0 - 1.2), 2.2);
          al = fade * bl * (.88 + .12 * Math.sin(t * 19));
        } else al = lerp(.7, 1, clamp((introT - BLINK) / 1.2, 0, 1));
      } else al = .93 + .07 * Math.sin(time * 1.3);
      al *= aOth * (isP ? 1 - p * .55 : 1);
      drawRing(x, y, rp, clamp(al, 0, 1) * (state === 'intro' && !pulled ? .55 : 1));
      drawStar(x, y, rp * (hot ? 1.15 : 1), s.col, clamp(al, 0, 1), 1.25);
      if (sel === s.id) { ctx.save(); ctx.strokeStyle = rgba(s.col, .8); ctx.lineWidth = 1; ctx.setLineDash([3, 6]); ctx.translate(x, y); ctx.rotate(time * .6); ctx.beginPath(); ctx.arc(0, 0, rp * 3.6, 0, TAU); ctx.stroke(); ctx.restore(); }
      if (uiOn) label(s.name, s.sub, x, y + rp * 2.4 + 20, isP ? 1 - p : others, hot, s.col);
      if (uiOn && (isP ? p < .3 : others > .5)) hits.push({ id: s.id, x, y, r: Math.max(34, rp * 3) });
      return;
    }
    if (a <= .01) return;
    const tw = .9 + .1 * Math.sin(time * 1.6 + i * 1.7);
    if (a > .4 && state === 'universe') drawPulse(x, y, rp, s.col, a, i * .27);
    drawStar(x, y, rp * (hot ? 1.2 : 1) * (1 + .5 * (1 - a)), s.col, a * tw * (isP ? 1 - p * .6 : 1), s.id === 'tcg' ? 1.1 : .9);
    if (sel === s.id) { ctx.save(); ctx.strokeStyle = rgba(s.col, .8); ctx.lineWidth = 1; ctx.setLineDash([3, 6]); ctx.translate(x, y); ctx.rotate(time * .6); ctx.beginPath(); ctx.arc(0, 0, rp * 3.6, 0, TAU); ctx.stroke(); ctx.restore(); }
    const la = a * (isP ? 1 - p : 1) * (s.depth < .7 ? .85 : 1);
    label(s.name, s.sub, x, y + rp * 2.5 + 20, la, hot, s.col);
    if (a > .6 && (isP ? p < .3 : others > .5)) hits.push({ id: s.id, x, y, r: Math.max(32, rp * 3.2) });
  });

  // click bursts
  bursts.forEach(b => {
    const k = b.t / 1.4;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    b.pts.forEach(q => {
      const d = easeOut(k) * q.d;
      ctx.fillStyle = rgba(b.col, (1 - k) * .9);
      ctx.beginPath(); ctx.arc(b.x + Math.cos(q.a) * d, b.y + Math.sin(q.a) * d, q.r * (1 - k * .6), 0, TAU); ctx.fill();
    });
    ctx.strokeStyle = rgba(b.col, (1 - k) * .6); ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(b.x, b.y, easeOut(k) * 70, 0, TAU); ctx.stroke(); ctx.restore();
  });

  // vignette
  const vg = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .35, W / 2, H / 2, Math.max(W, H) * .8);
  vg.addColorStop(0, 'rgba(3,1,12,0)'); vg.addColorStop(1, 'rgba(3,1,12,.55)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
}

/* ───────── interaction ───────── */
function setTitle(eb, h) { $('#eyebrow').textContent = eb; $('#heading').textContent = h; }

function openCard(id) {
  const d = INFO[id]; if (!d) return;
  $('#cardName').textContent = d.name; $('#cardKind').textContent = d.kind;
  const tx = $('#cardText'); tx.textContent = d.text || ''; tx.hidden = !d.text;
  // No picture in the data = no picture element at all (no placeholder, no leftover from the previous card)
  const im = $('#cardImg'); if (d.img) { im.src = d.img; im.hidden = false; } else { im.removeAttribute('src'); im.hidden = true; }
  const cov = $('#cardCover'); if (d.cover) { cov.src = d.cover; cov.alt = d.name; cov.hidden = false; } else { cov.removeAttribute('src'); cov.hidden = true; }
  const fx = $('#cardFacts'); fx.textContent = '';
  (d.facts || []).forEach(([k, v]) => { const li = document.createElement('li'), b = document.createElement('b'); b.textContent = k; li.appendChild(b); li.appendChild(document.createTextNode(v)); fx.appendChild(li); });
  const ps = $('#cardParas'); ps.textContent = '';
  (d.paras || []).forEach(t => { const q = document.createElement('p'); q.textContent = t; ps.appendChild(q); });
  const gl = $('#cardGallery'); gl.textContent = ''; gl.hidden = !(d.gallery && d.gallery.length);
  (d.gallery || []).forEach(([src, alt]) => {
    const b = document.createElement('button'), g = document.createElement('img');
    b.type = 'button'; b.setAttribute('aria-label', 'Enlarge photo: ' + alt); g.src = src; g.alt = alt; g.loading = 'lazy';
    b.addEventListener('click', () => openLightbox(src, alt)); b.appendChild(g); gl.appendChild(b);
  });
  $('#card').classList.toggle('post', !!d.paras); $('#card').scrollTop = 0;
  const L = $('#cardLinks'); L.textContent = '';
  d.links.forEach(([t, u, alt]) => {
    const a = document.createElement('a'); a.className = 'btn' + (alt ? ' alt' : ''); a.textContent = t; a.href = u; a.target = '_blank'; a.rel = 'noopener';
    L.appendChild(a);
  });
  const c = $('#card'); c.classList.add('open'); c.setAttribute('aria-hidden', 'false');
}
function openLightbox(src, alt) {
  const lb = $('#lightbox'); $('#lightboxImg').src = src; $('#lightboxImg').alt = alt; lb.classList.add('open');
}
function closeLightbox() { $('#lightbox').classList.remove('open'); }
function closeCardUI() { const c = $('#card'); c.classList.remove('open'); c.setAttribute('aria-hidden', 'true'); }

function burst(x, y, col) {
  const pts = []; for (let i = 0; i < 26; i++) pts.push({ a: rnd(0, TAU), d: rnd(30, 110), r: rnd(.8, 2.2) });
  bursts.push({ x, y, col, t: 0, pts });
}

function select(id, sx, sy) {
  const col = (S[id] || KID[id]).col;
  burst(sx, sy, col);
  sel = id; openCard(id); $('#hint').classList.remove('show');
  if (state === 'universe') { const t = camTarget(S[id], base * 1.7, true); flyTo(t.x, t.y, t.s, 1.7); }
  else if (state === 'cluster') { const t = camTarget(S[active], clusterS * .97, true); flyTo(t.x, t.y, t.s, 1.3); }
}

function deselect() {
  if (!sel) return;
  sel = null; closeCardUI();
  if (state === 'universe') flyTo(home.x, home.y, base, 1.6);
  else if (state === 'cluster') flyTo(S[active].x, S[active].y, clusterS, 1.3);
  setHint();
}

function setHint() {
  const h = $('#hint'); h.textContent = state === 'cluster' ? 'Choose a star in the constellation' : 'Touch a star';
  h.classList.add('show');
}

function enterCluster(id, sx, sy) {
  burst(sx, sy, S[id].col);
  if (id !== active) { active = id; p = 0; }
  state = 'cluster'; sel = null; closeCardUI();
  flyTo(S[id].x, S[id].y, clusterS, 2.4);
  $('#back').hidden = false; setTitle(CONS[id].eyebrow, CONS[id].heading); setHint();
}

function leaveCluster() {
  state = 'universe'; sel = null; closeCardUI();
  flyTo(home.x, home.y, base, 2.0);
  $('#back').hidden = true; setTitle('Yume Sanctuary · Digos City', 'The Yumeverse'); setHint();
}

function pick(x, y) {
  let best = null, bd = 1e9;
  hits.forEach(h => { const d = Math.hypot(h.x - x, h.y - y); if (d < h.r && d < bd) { best = h; bd = d; } });
  return best;
}

function activate(id, x, y) {
  if (CONS[id] && state === 'universe') return enterCluster(id, x, y);
  if (id === sel) return deselect();
  if (state === 'intro' || (state === 'universe' && !S[id])) return;
  select(id, x, y);
}

let down = null;
cv.addEventListener('pointerdown', e => {
  if (state === 'intro') return;
  down = { x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y, moved: false };
  cv.setPointerCapture(e.pointerId);
});
cv.addEventListener('pointermove', e => {
  if (down) {
    const dx = e.clientX - down.x, dy = e.clientY - down.y;
    if (!down.moved && Math.hypot(dx, dy) > 7) down.moved = true;
    if (down.moved && state === 'universe' && !sel) {
      tween = null; const b = home.bounds;
      cam.x = clamp(down.cx - dx / cam.s, b[0], b[1]); cam.y = clamp(down.cy - dy / cam.s, b[2], b[3]);
    }
    return;
  }
  const h = pick(e.clientX, e.clientY);
  hover = h ? h.id : null; cv.style.cursor = h ? 'pointer' : 'default';
});
cv.addEventListener('pointerup', e => {
  const d = down; down = null; if (!d || d.moved) return;
  const h = pick(e.clientX, e.clientY);
  if (h) activate(h.id, h.x, h.y); else deselect();
});
cv.addEventListener('pointerleave', () => { hover = null; });

$('#cardClose').addEventListener('click', deselect);
$('#lightbox').addEventListener('click', closeLightbox);
$('#back').addEventListener('click', leaveCluster);
$('#skip').addEventListener('click', skipIntro);
addEventListener('keydown', e => {
  if (e.key === 'Escape') { if ($('#lightbox').classList.contains('open')) closeLightbox(); else if (sel) deselect(); else if (state === 'cluster') leaveCluster(); }
  else if (e.key === ' ' || e.key === 'Enter') { if (state === 'intro') skipIntro(); }
});
addEventListener('resize', resize);

// keyboard / screen-reader access
(function buildSR() {
  const ul = $('#sr');
  [['yume', 'Yume constellation'], ['tcg', 'TCG constellation'], ['cosplay', 'Cosplay Guild'], ['pogo', 'Pokémon GO Digos']].forEach(([id, n]) => {
    const li = document.createElement('li'), b = document.createElement('button'); b.textContent = n;
    b.addEventListener('click', () => { if (state === 'intro') return; const s = S[id]; const [x, y] = toScreen(s.x, s.y); if (state === 'universe') activate(id, x, y); });
    li.appendChild(b); ul.appendChild(li);
  });
})();

/* ───────── go ───────── */
resize();
let last = performance.now();
const SPEED = clamp(+new URLSearchParams(location.search).get('speed') || 1, 1, 30);   // ?speed=10 plays faster (for testing slow machines)
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(.05 * SPEED, (now - last) / 1000 * SPEED); last = now;
  if (innerWidth !== W || innerHeight !== H) resize();   // pane may report 0×0 at load
  if (!W || !H || !neb || !neb.width) return;
  update(dt); draw();
}
if (reduceMotion) { skipIntro(); }
requestAnimationFrame(frame);
})();

