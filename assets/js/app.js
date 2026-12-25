/* Black Diamond: cijela logika stranice, bez biblioteka i bez builda */
(() => {
'use strict';
const T = (n, m, p) => ({ n, m, p });
const PRICES = {
  'Masaže': [T('Medicinska masaža',60,80),T('Medicinska masaža, parcijalna',30,50),T('Relaks masaža cijelog tijela',80,80),T('Relaks masaža, parcijalna',30,50),T('Sportska masaža cijelog tijela',60,90),T('Terapijska masaža, parcijalna',30,50),T('Kraljevska masaža cijelog tijela',60,100),T('Kraljevska masaža, parcijalna',30,60),T('Aroma terapijska masaža',60,80),T('Masaža za trudnice',60,70),T('Anticelulit masaža',60,60),T('Refleksologija stopala',40,50),T('Masaža pištoljem, cijelo tijelo',60,45),T('Masaža pištoljem, parcijalna',30,30)],
  'Fizikalna terapija': [T('Kineziterapija',30,20),T('Kineziterapija',60,40),T('Ultrazvučna terapija',5,15),T('Ultrazvučna terapija',15,25),T('Elektrostimulacija mišića',15,20),T('Magnetoterapija',15,40),T('Interferentna struja',15,20),T('Dijadinamska struja',15,20),T('Galvanska struja',15,30),T('Hot Pac termoterapija',20,30),T('Krioterapija',5,15)],
  'Hidžama i kiropraktika': [T('Hidžama',45,70),T('Kiropraktika',30,70),T('Visceralna manipulacija (namještanje želuca)',30,70)]
};
const HALF = {
  glava: ['200,8 232,22 200,58','232,22 246,62 200,58','246,62 234,98 200,58','234,98 200,112 200,58','200,112 231,102 237,136','200,112 237,136 200,154','237,136 200,154 200,200','237,136 286,162 200,200'],
  ramena: ['286,162 200,200 262,236','286,162 330,178 262,236','330,178 352,222 302,262','330,178 262,236 302,262','200,200 262,236 200,270'],
  sredina: ['262,236 302,262 292,326','262,236 200,270 240,320','262,236 292,326 240,320','200,270 240,320 200,340'],
  krsta: ['292,326 240,320 280,384','240,320 280,384 200,400','240,320 200,340 200,400','280,384 298,440 200,400','298,440 200,400 200,454'],
  ruke: ['352,222 304,264 366,300','304,264 366,300 328,312','366,300 328,312 374,380','328,312 374,380 346,386','374,380 346,386 372,430','346,386 372,430 360,462'],
  noge: ['298,440 203,456 304,520','203,456 304,520 214,548','304,520 214,548 288,616','214,548 288,616 226,620','288,616 226,620 292,680','226,620 292,680 232,690','292,680 232,690 264,770','232,690 264,770 238,774']
};
const DARK = ['#1B2429','#2C3A42','#3B4C55','#222E34','#4A5D67','#303F48','#263239','#41545E'];
const GOLD = ['#E3AC2F','#F0C255','#CF9720','#E9B843','#D8A029','#F4CE72','#DDA52B','#C78F1B'];
const ZONES = [
  ['glava','Glava i vrat','Ukočen vrat, težina u glavi','Najčešće dolazi od sjedenja za računarom i telefonom.',[T('Parcijalna terapijska masaža',30,50),T('Kiropraktika',30,70),T('Parcijalna relaks masaža',30,50)]],
  ['ramena','Ramena i lopatice','Zategnuta ramena','Radi se cijela regija, a onda mjesto koje najviše boli.',[T('Medicinska masaža, parcijalna',30,50),T('Masaža pištoljem, parcijalna',30,30),T('Hidžama',45,70)]],
  ['sredina','Sredina leđa','Umorna, tvrda leđa','Za leđa koja cijeli dan nose posao, stolicu ili volan.',[T('Medicinska masaža',60,80),T('Kiropraktika',30,70),T('Hot Pac termoterapija',20,30)]],
  ['krsta','Krsta','Bol u krstima','Reci kad je počelo i kod kojeg pokreta zaboli. To je Minelu najvažnije.',[T('Parcijalna terapijska masaža',30,50),T('Kiropraktika',30,70),T('Interferentna struja',15,20)]],
  ['ruke','Ruke','Lakat, podlaktica, šaka','Za ruke koje rade isti pokret po cijeli dan.',[T('Parcijalna terapijska masaža',30,50),T('Ultrazvučna terapija',15,25),T('Krioterapija',5,15)]],
  ['noge','Noge i stopala','Teške noge','Nakon treninga, stajanja ili dugog hodanja.',[T('Sportska masaža cijelog tijela',60,90),T('Refleksologija stopala',40,50),T('Masaža pištoljem, parcijalna',30,30)]],
  ['sve','Cijelo tijelo','Masaža cijelog tijela','Od laganog opuštanja do jakog, dubokog rada na mišićima.',[T('Relaks masaža',80,80),T('Medicinska masaža',60,80),T('Sportska masaža',60,90),T('Kraljevska masaža',60,100),T('Aroma terapijska masaža',60,80)]]
];
const OPTS = [
  ['bol','Nešto me boli','Pokaži gdje','w1','178px','','',[]],
  ['masaza','Masaža','Za leđa, vrat, noge ili cijelo tijelo','w3','212px','','',[]],
  ['hidzama','Hidžama','Čašice','w4','160px','Hidžama','Tretman vakuumskim čašicama. Radi ga licencirani hidžam.',[T('Hidžama',45,70)]],
  ['kiro','Kiropraktika','Kičma i zglobovi','w2','190px','Kiropraktika','Rad rukama na kičmi i zglobovima. Prvo ide razgovor o tome šta te muči i šta si dosad radio.',[T('Kiropraktika',30,70)]],
  ['fizio','Fizikalna terapija','Struje, ultrazvuk, vježbe','w1','226px','Fizikalna terapija','Za oporavak nakon povrede, operacije ili dužih bolova. Ponesi nalaze ako ih imaš.',[T('Kineziterapija',60,40),T('Ultrazvučna terapija',15,25),T('Interferentna struja',15,20),T('Magnetoterapija',15,40)]],
  ['zeludac','Namještanje želuca','Visceralna manipulacija','w3','182px','Namještanje želuca','Visceralna manipulacija, lagani rad rukama na stomaku. Ako imaš jake bolove, povraćanje ili temperaturu, prvo idi ljekaru.',[T('Visceralna manipulacija',30,70)]],
  ['relaks','Samo opuštanje','Da se odmoriš','w4','152px','Samo opuštanje','Ništa te ne boli, samo ti treba sat mira.',[T('Relaks masaža cijelog tijela',80,80),T('Aroma terapijska masaža',60,80),T('Kraljevska masaža cijelog tijela',60,100),T('Refleksologija stopala',40,50)]]
];
const SVE = ["Medicinska masaža (60 min, 80 KM)", "Medicinska masaža, parcijalna (30 min, 50 KM)", "Relaks masaža cijelog tijela (80 min, 80 KM)", "Relaks masaža, parcijalna (30 min, 50 KM)", "Sportska masaža cijelog tijela (60 min, 90 KM)", "Terapijska masaža, parcijalna (30 min, 50 KM)", "Kraljevska masaža cijelog tijela (60 min, 100 KM)", "Kraljevska masaža, parcijalna (30 min, 60 KM)", "Aroma terapijska masaža (60 min, 80 KM)", "Masaža za trudnice (60 min, 70 KM)", "Anticelulit masaža (60 min, 60 KM)", "Refleksologija stopala (40 min, 50 KM)", "Masaža pištoljem, cijelo tijelo (60 min, 45 KM)", "Masaža pištoljem, parcijalna (30 min, 30 KM)", "Kineziterapija (30 min, 20 KM)", "Kineziterapija (60 min, 40 KM)", "Ultrazvučna terapija (5 min, 15 KM)", "Ultrazvučna terapija (15 min, 25 KM)", "Elektrostimulacija mišića (15 min, 20 KM)", "Magnetoterapija (15 min, 40 KM)", "Interferentna struja (15 min, 20 KM)", "Dijadinamska struja (15 min, 20 KM)", "Galvanska struja (15 min, 30 KM)", "Hot Pac termoterapija (20 min, 30 KM)", "Krioterapija (5 min, 15 KM)", "Hidžama (45 min, 70 KM)", "Kiropraktika (30 min, 70 KM)", "Visceralna manipulacija (namještanje želuca) (30 min, 70 KM)"];
const pad = (n) => String(n).padStart(2, '0');
const DANI = ['nedjelja','ponedjeljak','utorak','srijeda','četvrtak','petak','subota'];
// tretman iz prijedloga -> ista stavka u formi (isto trajanje i cijena, najsličniji naziv)
const nadji = (t) => {
  const st = (s) => s.toLowerCase().split(/[^a-zčćžšđ]+/).filter((w) => w.length > 3).map((w) => w.slice(0, 6));
  let best = '', top = 0;
  SVE.filter((o) => o.includes('(' + t.m + ' min, ' + t.p + ' KM)')).forEach((o) => { const n = st(t.n).filter((w) => st(o).includes(w)).length; if (n > top) { top = n; best = o; } });
  return best;
};

const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const mobitel = () => window.innerWidth <= 760;
const mirno = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// lista tretmana: prvi red iz HTML-a služi kao uzorak
const lista = (ul) => {
  const red = ul.children[0].cloneNode(true);
  return (items) => ul.replaceChildren(...items.map((t) => {
    const li = red.cloneNode(true);
    [t.n, t.m + ' min', t.p + ' KM'].forEach((x, i) => { li.children[i].textContent = x; });
    return li;
  }));
};

/* traka na vrhu: providna, pa sve tamnija i tanja kroz prvih 400px skrolanja */
const nb = $('.nb');
const traka = () => {
  const t = Math.min(1, Math.max(0, window.scrollY / 400));
  nb.style.setProperty('--t', t.toFixed(3));
  nb.style.setProperty('--a', ((1 - (1 - t) ** 3) * .99).toFixed(3));
};
window.addEventListener('scroll', traka, { passive: true });
traka();

/* meni na telefonu */
const tri = $('.tri'), meni = $('#meni');
const otvoriMeni = (da) => {
  tri.classList.toggle('otv', da); meni.classList.toggle('otv', da);
  tri.setAttribute('aria-expanded', da); tri.setAttribute('aria-label', da ? 'Zatvori meni' : 'Otvori meni');
};
tri.addEventListener('click', () => otvoriMeni(!meni.classList.contains('otv')));
meni.addEventListener('click', (e) => { if (e.target.closest('a')) otvoriMeni(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') otvoriMeni(false); });

/* letvice, tretmani i tijelo */
const tretman = $('.tretman'), tijelo = $('.bp');
const curLista = lista($('#cur-lista')), bzLista = lista($('#bz-lista'));
let prviTretman = null, prviZona = null;

const zona = (k) => {
  const z = ZONES.find((a) => a[0] === k);
  $$('.poly').forEach((p) => { p.setAttribute('fill', (p.dataset.z === k || k === 'sve' ? GOLD : DARK)[p.dataset.i]); });
  $$('.bpz button').forEach((b) => {
    const on = b.dataset.z === k;
    b.setAttribute('aria-pressed', on);
    b.style.background = on ? '#1B2429' : 'transparent';
    b.style.color = on ? '#FFFFFF' : '#1B2429';
  });
  $('#bz-naslov').textContent = z[2]; $('#bz-tekst').textContent = z[3];
  bzLista(z[4]); prviZona = z[4][0];
};

const prikazi = (o) => {
  const bol = o === 'bol' || o === 'masaza';
  $$('.plank').forEach((b) => { const on = b.dataset.opt === o; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  tretman.hidden = !o || bol; tijelo.hidden = !bol;
  if (bol) { $('#bz-pitanje').textContent = o === 'masaza' ? 'Koju masažu hoćeš?' : 'Gdje te boli?'; zona(o === 'masaza' ? 'sve' : 'krsta'); }
  else if (o) {
    const c = OPTS.find((a) => a[0] === o);
    $$('.tslika').forEach((i) => { i.style.opacity = i.dataset.opt === o ? 1 : 0; });
    $('#cur-naslov').textContent = c[5]; $('#cur-tekst').textContent = c[6];
    curLista(c[7]); prviTretman = c[7][0];
  }
};
const izaberi = (o) => {
  prikazi(o);
  // na telefonu se stranica sama spusti do otvorenog dijela
  if (mobitel()) setTimeout(() => $('#izbor').scrollIntoView({ block: 'start', behavior: mirno() ? 'auto' : 'smooth' }), 80);
};
$$('.plank').forEach((b) => b.addEventListener('click', () => izaberi(b.dataset.opt)));
$$('.poly, .bpz button').forEach((b) => b.addEventListener('click', () => zona(b.dataset.z)));
$('#otvori-bol').addEventListener('click', () => izaberi('bol'));
prikazi(mobitel() ? '' : 'relaks');

/* cjenovnik */
const cijene = lista($('#cijene-lista'));
$$('[data-tab]').forEach((b) => b.addEventListener('click', () => {
  $$('[data-tab]').forEach((x) => { x.setAttribute('aria-pressed', x === b); x.style.borderBottomColor = x === b ? '#E3AC2F' : 'transparent'; });
  cijene(PRICES[b.dataset.tab]);
}));

/* zakazivanje: stranica samo sastavi poruku, šalje je posjetilac */
const forma = $('#forma'), gotovo = $('#gotovo'), greska = $('#f-greska');
const usluga = $('#f-usluga'), datum = $('#f-datum'), ime = $('#f-ime'), tel = $('#f-tel'), nap = $('#f-nap');
const sutra = () => { const d = new Date(); d.setDate(d.getDate() + 1); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
const uDan = () => { const [y, m, d] = datum.value.split('-').map(Number); return { y, m, d, dan: new Date(y, m - 1, d).getDay() }; };
let vrijeme = '';
datum.min = sutra();

const slobodno = () => {
  if (!datum.value || datum.value < sutra()) return [];
  const { dan } = uDan();
  if (dan === 0) return [];
  const od = dan === 6 ? 10 : 9, kraj = dan === 6 ? 14 : 17;
  const tr = Number((usluga.value.match(/\((\d+) min/) || [0, 30])[1]);
  const r = [];
  for (let t = od * 60; t + tr <= kraj * 60; t += 60) r.push(pad(t / 60) + ':00');
  return r;
};
const termini = () => {
  const sl = slobodno();
  if (!sl.includes(vrijeme)) vrijeme = '';
  const h = !datum.value ? 'Prvo izaberi dan.' : sl.length ? '' : datum.value < sutra() ? 'Izaberi dan od sutra pa nadalje. Za danas nazovi studio.' : 'Nedjeljom ne radimo. Izaberi drugi dan.';
  $('#f-uputa').textContent = h; $('#f-uputa').hidden = !h;
  $('#f-termini').replaceChildren(...sl.map((t) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'slot' + (t === vrijeme ? ' on' : ''); b.textContent = t;
    b.setAttribute('aria-pressed', t === vrijeme);
    b.addEventListener('click', () => {
      vrijeme = t; greska.textContent = '';
      $$('#f-termini .slot').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    });
    return b;
  }));
};
[usluga, datum].forEach((e) => e.addEventListener('change', () => { greska.textContent = ''; termini(); }));
[ime, tel, nap].forEach((e) => e.addEventListener('input', () => { greska.textContent = ''; }));
termini();

const zakazi = (t) => { forma.hidden = false; gotovo.hidden = true; usluga.value = t ? nadji(t) : ''; vrijeme = ''; greska.textContent = ''; termini(); };
$('#cur-zakazi').addEventListener('click', () => zakazi(prviTretman));
$('#bz-zakazi').addEventListener('click', () => zakazi(prviZona));

forma.addEventListener('submit', (e) => {
  e.preventDefault();
  const err = !usluga.value ? 'Izaberi tretman.' : !datum.value ? 'Izaberi dan.' : !vrijeme ? 'Izaberi vrijeme.' : ime.value.trim().length < 2 ? 'Upiši ime.' : tel.value.replace(/\D/g, '').length < 8 ? 'Upiši broj telefona na koji te možemo dobiti.' : '';
  greska.textContent = err;
  if (err) return;
  const { y, m, d, dan } = uDan(), kad = DANI[dan] + ', ' + d + '. ' + m + '. ' + y + '. u ' + vrijeme;
  const poruka = 'Zahtjev za termin\nTretman: ' + usluga.value + '\nKad: ' + kad + '\nIme: ' + ime.value + '\nTelefon: ' + tel.value + (nap.value ? '\nNapomena: ' + nap.value : '');
  $('#g-ime').textContent = ime.value.trim().split(' ')[0]; $('#g-usluga').textContent = usluga.value; $('#g-kad').textContent = kad;
  $('#g-sms').href = 'sms:+38765252207?&body=' + encodeURIComponent(poruka);
  $('#g-mail').href = 'mailto:mr.dudominel@outlook.com?subject=' + encodeURIComponent('Termin: ' + usluga.value) + '&body=' + encodeURIComponent(poruka);
  forma.hidden = true; gotovo.hidden = false;
});
$('#g-nazad').addEventListener('click', () => { gotovo.hidden = true; forma.hidden = false; });
})();
