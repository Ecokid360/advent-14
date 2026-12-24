// Locks, gifts, letters, monkey and notes. Art comes from art.js, motion from fx.js.
const ANNIVERSARY = 4, CHRISTMAS = 13;  // gift positions, counting from 0
const unlockAt = i => new Date(2026, 11, 12 + i, i === CHRISTMAS ? 6 : 0);  // midnight on her device, 6 am for Christmas
const isOpen = (i, now) => now >= unlockAt(i);

// ?today=2026-12-20 previews a date, only when run from your own computer
const local = ["", "localhost", "127.0.0.1"].includes(location.hostname);
const fake = local && new URLSearchParams(location.search).get("today");
const now = () => fake ? new Date(fake + "T12:00:00") : new Date();

if (local) {
  console.assert(!isOpen(0, new Date(2026, 11, 11, 23, 59)), "gift 1 early");
  console.assert(isOpen(0, new Date(2026, 11, 12)), "gift 1 midnight");
  console.assert(!isOpen(ANNIVERSARY, new Date(2026, 11, 15, 23, 59)) && isOpen(ANNIVERSARY, new Date(2026, 11, 16)), "16 Dec");
  console.assert(!isOpen(CHRISTMAS, new Date(2026, 11, 25, 5, 59)) && isOpen(CHRISTMAS, new Date(2026, 11, 25, 6)) && DAYS.length === 14, "25 Dec 6 am");
}

const $ = id => document.getElementById(id);
const el = (tag, props) => Object.assign(document.createElement(tag), props);
const pick = list => list[Math.floor(Math.random() * list.length)];
const longDate = i => unlockAt(i).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
const centreOf = node => { const r = node.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
const store = {
  get(key) { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} },
};
let opened = store.get("advent-opened");
if (!Array.isArray(opened)) opened = [];

// ---- Scene and headings ----
$("backdrop").innerHTML = Art.backdrop();
$("vine").innerHTML = Art.vine();
$("titleSmall").textContent = TITLE_SMALL;
$("titleBig").textContent = TITLE_BIG;
$("subtitle").textContent = SUBTITLE;
FX.snow($("snow"));

// ---- Gifts ----
const kindOf = i => i === ANNIVERSARY ? "heart" : i === CHRISTMAS ? "grand" : "normal";

const doors = DAYS.map((day, i) => {
  const door = el("button", { type: "button", className: "door " + kindOf(i) });
  door.innerHTML = `<span class="art">${Art.gift(i < ANNIVERSARY ? i : (i - 1) % 8, kindOf(i))}</span>
    <span class="tag" aria-hidden="true"><b>${unlockAt(i).getDate()}</b><small>Dec</small></span>
    <span class="state"></span>`;
  door.onclick = () => openDoor(i);
  $("grid").append(door);
  return door;
});

function render() {
  const t = now(), today = new Date(t.getFullYear(), t.getMonth(), t.getDate());
  doors.forEach((door, i) => {
    const open = isOpen(i, t), seen = open && opened.includes(i);
    door.classList.toggle("locked", !open);
    door.classList.toggle("ready", open && !seen);
    door.classList.toggle("seen", seen);
    const days = Math.round((unlockAt(i) - today) / 86400000);
    const text = seen ? "Opened" : open ? "Open me" : days < 1 ? "At 6 am" : days === 1 ? "Tomorrow" : `In ${days} days`;
    const extra = i === ANNIVERSARY ? "Seven months · " : i === CHRISTMAS ? "Christmas Day · " : "";
    const state = door.querySelector(".state");
    if (state.textContent !== extra + text) {
      state.textContent = extra + text;
      door.setAttribute("aria-label", `Gift for ${longDate(i)}. ${extra}${open ? text : "Locked. " + text}`);
    }
  });
  countdown(t);
}

function countdown(t) {
  const next = DAYS.findIndex((_, i) => !isOpen(i, t));
  $("countdown").hidden = next < 0;
  $("countLabel").textContent = next < 0 ? "Every gift is unlocked. Merry Christmas!" : "until your next gift";
  if (next < 0) return;
  const s = Math.max(0, Math.floor((unlockAt(next) - t) / 1000));
  const parts = [[Math.floor(s / 86400), "days"], [Math.floor(s / 3600) % 24, "hours"], [Math.floor(s / 60) % 60, "mins"], [s % 60, "secs"]];
  if (!parts[0][0]) parts.shift();
  $("countdown").replaceChildren(...parts.map(([value, unit]) => {
    const tile = el("span", { className: "tile" });
    tile.append(el("b", { textContent: String(value).padStart(2, "0") }), el("small", { textContent: unit }));
    return tile;
  }));
}

let opening = false;
function openDoor(i) {
  const door = doors[i];
  if (opening) return;
  if (!isOpen(i, now())) {
    door.classList.add("shake");
    setTimeout(() => door.classList.remove("shake"), 500);
    return;
  }
  const first = !opened.includes(i), special = i === ANNIVERSARY || i === CHRISTMAS;
  if (first) { opened.push(i); store.set("advent-opened", opened); }

  opening = true;
  door.classList.add("opening");
  FX.burst({ ...centreOf(door), count: special ? 140 : 60, power: special ? 1.5 : 1 });
  setTimeout(() => {
    opening = false;
    door.classList.remove("opening");
    showLetter(i);
    render();
  }, FX.calm ? 0 : 750);
}

function showLetter(i) {
  const day = DAYS[i], box = $("gift");
  const card = el("article", { className: "letter " + kindOf(i) });
  const seal = el("div", { className: "seal" });
  seal.innerHTML = Art.seal();
  card.append(seal, el("p", { className: "date", textContent: longDate(i) }), el("h2", { id: "giftTitle", textContent: day.title }));
  if (day.photo) {
    const frame = el("figure", { className: "polaroid" });
    frame.append(el("img", { src: day.photo, alt: day.title, onerror: () => frame.remove() }));
    card.append(frame);
  }
  card.append(el("p", { className: "message", textContent: day.message }), el("p", { className: "signature", textContent: SIGNATURE }));
  if (day.coupon) {
    const ticket = el("div", { className: "coupon" });
    ticket.append(el("small", { textContent: "A voucher for one Monkey" }), el("strong", { textContent: day.coupon }), el("small", { textContent: "Redeem any time" }));
    card.append(ticket);
  }
  if (day.youtube) {  // the song starts as the letter opens; some phones make her tap play once
    card.append(el("iframe", { className: "player", title: "Song", allow: "autoplay; encrypted-media", allowFullscreen: true,
      src: `https://www.youtube-nocookie.com/embed/${day.youtube}?autoplay=1&playsinline=1&rel=0` }));
  }
  if (day.audio) {  // starts as the letter opens; the controls are there if her phone blocks that
    const audio = el("audio", { className: "voice", src: day.audio, controls: true });
    card.append(audio);
    audio.play().catch(() => {});
  }
  if (day.link) {
    const link = el("a", { className: "record", href: day.link, target: "_blank", rel: "noopener" });
    link.append(el("span", { className: "disc", ariaHidden: "true" }), el("span", { textContent: day.linkText || "Open" }));
    card.append(link);
  }
  card.append(el("button", { type: "button", className: "btn", textContent: "Fold it back up", onclick: () => box.close() }));
  box.replaceChildren(card);
  box.addEventListener("close", () => { box.querySelector("audio")?.pause(); box.replaceChildren(); }, { once: true });  // folding the letter also stops its song
  box.showModal();
  box.scrollTop = 0;
  // Above the open letter; the big days get three waves
  if (i !== ANNIVERSARY && i !== CHRISTMAS) FX.burst({ y: innerHeight * .28, count: 50, power: .9 });
  else {
    [0, 500, 1100].forEach(delay => setTimeout(() => box.open &&
      FX.burst({ x: innerWidth * (.2 + Math.random() * .6), y: innerHeight * (.15 + Math.random() * .3), count: 80, power: 1.2 }), delay));
  }
}

// ---- Monkey and trees ----
const SPOTS = [19, 39, 61, 81];  // percent across the stage
const stage = $("stage"), hopper = $("hopper"), monkey = $("monkey"), bubble = $("bubble");
[0, 1, 2, 3, 1].forEach((variant, n) => {
  const tree = el("span", { className: "tree tree" + n });
  tree.innerHTML = Art.tree(variant);
  $("trees").append(tree);
});
monkey.innerHTML = Art.monkey();

let spot = 1;
hopper.style.left = SPOTS[spot] + "%";

function hop(height = 70) {
  const from = spot;
  spot = pick(SPOTS.map((_, n) => n).filter(n => n !== from && Math.abs(n - from) < 3));
  const dx = (SPOTS[spot] - SPOTS[from]) / 100 * stage.clientWidth;
  hopper.style.left = SPOTS[spot] + "%";
  if (FX.calm) return;
  // Crouch, fly on a true parabola with stretch, land with a squash
  const at = (x, y, sx, sy, offset) => ({ transform: `translate(${x}px,${y}px) scale(${sx},${sy})`, offset });
  const frames = [at(-dx, 0, 1, 1, 0), at(-dx, 0, 1.16, .82, .16)];
  for (let n = 1; n < 10; n++) {
    const t = n / 10, stretch = Math.abs(1 - 2 * t) * .12;
    frames.push(at(-dx * (1 - t), -4 * height * t * (1 - t), 1 - stretch * .6, 1 + stretch, .16 + .68 * t));
  }
  frames.push(at(0, 0, 1, 1.05, .84), at(0, 0, 1.18, .8, .91), at(0, 0, 1, 1, 1));
  hopper.animate(frames, { duration: 950 });
  setTimeout(() => hopper.classList.add("is-jumping"), 150);
  setTimeout(() => hopper.classList.remove("is-jumping"), 800);
}
setInterval(() => { if (!document.hidden && !document.querySelector("dialog[open]")) hop(); }, 2600);

let audioContext, sayNumber = 0;
const monkeySound = new Audio(MONKEY_SOUND);
function wakeAudio() {
  audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
  audioContext.resume();
}
function fakeMonkey() {
  [0, .22, .5, .68, .86].forEach((at, i) => {
    const osc = audioContext.createOscillator(), gain = audioContext.createGain(), t = audioContext.currentTime + at;
    osc.type = "triangle";
    osc.frequency.setValueAtTime(i < 2 ? 320 : 620, t);
    osc.frequency.exponentialRampToValueAtTime(i < 2 ? 520 : 900, t + .14);
    gain.gain.setValueAtTime(.18, t);
    gain.gain.exponentialRampToValueAtTime(.001, t + .17);
    osc.connect(gain).connect(audioContext.destination);
    osc.start(t);
    osc.stop(t + .18);
  });
}
monkey.onclick = () => {
  wakeAudio();
  monkeySound.currentTime = 0;
  monkeySound.play().catch(fakeMonkey);
  bubble.textContent = MONKEY_SAYS[sayNumber++ % MONKEY_SAYS.length];
  hopper.classList.add("is-talking");
  clearTimeout(monkey.quiet);
  monkey.quiet = setTimeout(() => hopper.classList.remove("is-talking"), 1400);
  FX.burst({ ...centreOf(monkey), count: 40, power: .8, kinds: ["heart", "flower"] });
  hop(95);
};

// ---- Floating love notes ----
let noteNumber = 0;
function popNote() {
  if (document.hidden || document.querySelector("dialog[open]") || $("note")) return;
  const note = el("button", { id: "note", type: "button" });
  note.innerHTML = Art.icon("heart");
  note.append(el("span", { textContent: NOTES[noteNumber++ % NOTES.length] }));
  note.onclick = () => { FX.burst({ ...centreOf(note), count: 30, power: .7, kinds: ["heart", "flower"] }); note.remove(); };
  document.body.append(note);
  setTimeout(() => note.remove(), 6500);
}
setTimeout(popNote, 8000);
setInterval(popNote, 20000);

// ---- Opening: tap, fly through the photos, burst into the calendar ----
const intro = $("intro"), gate = $("gate");
let flight, prepared, playing = false;
const prepare = () => prepared ||= FX.prepare(INTRO_PHOTOS);
$("gateArt").innerHTML = Art.gift(0, "heart");

async function fly() {
  if (playing) return;
  playing = true;
  wakeAudio();
  gate.hidden = true;
  await prepare();
  if (!intro.open) return;  // skipped while loading
  flight = FX.fly(intro);
  await flight.done;
  if (intro.open) intro.close();
}

intro.onclose = () => {
  flight?.stop();
  flight = null;
  playing = false;
  store.set("advent-intro", 1);
  scrollTo(0, 0);
  const w = innerWidth, h = innerHeight;
  FX.burst({ x: w / 2, y: h * .45, count: 180, power: 1.6 });
  setTimeout(() => FX.burst({ x: w * .15, y: h * .75, count: 70, power: 1.2 }), 250);
  setTimeout(() => FX.burst({ x: w * .85, y: h * .7, count: 70, power: 1.2 }), 450);
};
$("start").onclick = fly;
$("skip").onclick = () => intro.close();
$("replay").onclick = () => { intro.showModal(); fly(); };

render();
setInterval(render, 1000);

// First visit gets the full opening; later visits go straight to the calendar
if (!store.get("advent-intro") && !FX.calm) {
  gate.hidden = false;
  intro.showModal();
  prepare();
}
