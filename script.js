{
const $ = id => document.getElementById(id);
const el = (tag, text) => { const e = document.createElement(tag); if (text) e.textContent = text; return e; };

// ---- Work filter ----
const own = {
  '.NET': [], 'WCF': [], 'Azure': [], 'AWS': [], 'Microservices': [], 'React': [], 'Node.js': [], 'Python': ['Social media analysis tool'], 'PHP': ['ID card automation tool'], 'SQL': [], 'C4 model': [],
  'Kotlin': ['Road Vigil'], 'Firebase': ['Road Vigil'], 'Java': ['Event Company', 'Troll Company'],
  'Unity': ['Glass Smasher', 'Astrorush', 'Robo Run'], 'Flutter': ['ScreenPilot', 'Shop app', 'Video calling app']
};
const jobs = [...document.querySelectorAll('.jobs>li')];
let on = '';
const pick = t => {
  on = on === t ? '' : t;
  for (const b of $('chips').children) b.setAttribute('aria-pressed', b.textContent === on);
  let n = 0;
  for (const j of jobs) { const hit = !on || j.dataset.t.split(',').includes(on); j.classList.toggle('off', !hit); if (on && hit) n++; }
  const mine = on ? own[on] : [];
  $('mine').classList.toggle('on', mine.length > 0);
  $('tech').textContent = on; $('minelist').textContent = mine.join(', ');
  $('count').textContent = !on ? '' : n ? `${on}: used in ${n} of ${jobs.length} jobs${mine.length ? ', and in my own projects below' : ''}. Pick it again to clear.` : `${on}: used in my own projects, listed below.`;
};
for (const t in own) { const b = el('button', t); b.type = 'button'; b.setAttribute('aria-pressed', false); b.onclick = () => pick(t); $('chips').append(b); }

// ---- Road Vigil demo ----
const log = [{ p: 'KL 00 B 2002', w: 'Job, bank, official', c: 'A' }];
let post = 'A';
const draw = () => {
  $('feed').replaceChildren(...log.slice(-4).reverse().map(r => {
    const past = log.slice(0, log.indexOf(r)).filter(x => x.p === r.p);
    const li = el('li'); li.append(el('b', r.p), document.createTextNode(`${r.w}, checkpoint ${r.c}`));
    if (past.length) {
      li.className = 'warn';
      const same = past.some(x => x.w === r.w);
      li.append(el('em', `Stopped ${past.length + 1} times. ${same ? 'Same reason given before.' : 'Reason has changed.'}`));
    }
    return li;
  }));
};
$('post').onsubmit = e => {
  e.preventDefault();
  log.push({ p: $('plate').value, w: $('why').value, c: post });
  $('wire').classList.remove('go'); void $('wire').offsetWidth; $('wire').classList.add('go');
  setTimeout(draw, matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 560);
};
$('move').onclick = () => { const was = post; post = post === 'A' ? 'B' : 'A'; $('here').textContent = 'Checkpoint ' + post; $('move').textContent = 'Move to checkpoint ' + was; };
draw();

// ---- Earlier projects ----
const old = [
  ['Robo Run', 'roborun', 4, 'Endless running game in Unity, 2020', 'A running game made in Unity with C#, with 3D models built in Blender.'],
  ['Blood Bank Kerala', 'bloodbankkerala', 4, 'Android app for finding donors, 2018', 'My first self-taught Android app, made in my college days. People register as donors or ask for blood by group and district.'],
  ['Help Kerala', 'helpkerala', 2, 'Android app for the 2018 floods', 'Made to help people in Kerala during the floods.'],
  ['Car Pool', 'carpool', 3, 'Car wash booking app, 2018', 'An Android app for booking a car wash.'],
  ['Event Company', 'eventcompany', 3, 'Event booking app in Java, 2018', 'An open source event booking app for Android, with a web admin panel in JavaScript.'],
  ['Troll Company', 'trollcompany', 0, 'Android app in Java, 2018', 'An Android app written in Java. No longer active.'],
  ['Trolls Full Time', 'trollsfulltime', 0, 'Malayalam trolls app, 2018', 'All-in-one Malayalam trolls for Android. No longer active.']
];
const open = (title, text, imgs) => {
  $('boxt').textContent = title; $('boxp').textContent = text;
  $('boxi').className = imgs.length === 1 ? 'one' : '';
  $('boxi').replaceChildren(...imgs.map(([src, alt]) => { const i = el('img'); i.src = src; i.alt = alt; return i; }));
  $('box').showModal();
};
for (const [name, key, n, line, text] of old) {
  const li = el('li'), b = el('button'), f = el('i'), i = el('img');
  li.id = key; b.type = 'button'; i.src = `img/${key}.webp`; i.alt = ''; i.loading = 'lazy';
  f.append(i); b.append(f, el('b', name), el('span', line)); li.append(b); $('old').append(li);
  b.onclick = () => open(name, text, n ? Array.from({ length: n }, (_, k) => [`img/${key}-${k + 1}.webp`, `${name} screenshot ${k + 1}`]) : [[`img/${key}.webp`, name + ' logo']]);
}
const jump = () => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant', block: old.some(o => o[1] === location.hash.slice(1)) ? 'center' : 'start' });
if (location.hash) { jump(); addEventListener('load', () => { jump(); setTimeout(jump, 50); }, { once: true }); }
$('news').onclick = () => open('City police follow Varkala model, adopt Road Vigil app', 'Times News Network, 2020.', [['img/news.webp', 'Newspaper report about the Road Vigil app']]);
$('shut').onclick = () => $('box').close();
$('box').onclick = e => { if (e.target === $('box')) $('box').close(); };
$('print').onclick = () => print();
}
