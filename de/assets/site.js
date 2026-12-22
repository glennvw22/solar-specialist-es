(() => {
'use strict';
const P = window.P || '', DATA = window.DATA || {};
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const veilig = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const hash = () => decodeURIComponent(location.hash.slice(1));
const DIENSTEN = DATA.diensten || { zonnepanelen: 'Solarmodule', thuisbatterij: 'Batteriespeicher', warmtepomp: 'Wärmepumpe', airco: 'Klimaanlage', laadpaal: 'Ladestation für Elektroautos' };

/* menu en kleur */
const menu = $('#menu'), ham = $('.hamburger');
ham?.addEventListener('click', () => {
  const open = !menu.classList.contains('open');
  document.documentElement.style.setProperty('--menutop', $('.kopbalk').getBoundingClientRect().bottom + 'px');
  menu.classList.toggle('open', open); ham.setAttribute('aria-expanded', open); document.body.style.overflow = open ? 'hidden' : '';
});
$$('.menu>li>button').forEach(b => b.addEventListener('click', () => {
  const li = b.parentElement, open = !li.classList.contains('open');
  $$('.menu>li.open').forEach(x => x.classList.remove('open')); li.classList.toggle('open', open); b.setAttribute('aria-expanded', open);
}));
document.addEventListener('keydown', e => { if (e.key === 'Escape') { $$('.menu>li.open').forEach(x => x.classList.remove('open')); $('.kijk')?.classList.remove('aan'); document.activeElement?.blur(); } });
document.addEventListener('click', e => { if (!e.target.closest('.menu,.hamburger')) $$('.menu>li.open').forEach(x => x.classList.remove('open')); });
const thema = t => { document.documentElement.dataset.thema = t; $$('[data-thema-knop]').forEach(b => b.setAttribute('aria-pressed', b.dataset.themaKnop === t)); try { localStorage.setItem('ug-thema', t); } catch (e) {} };
$$('[data-thema-knop]').forEach(b => b.addEventListener('click', () => thema(b.dataset.themaKnop)));
thema(document.documentElement.dataset.thema || 'donker');

/* grote foto */
const kijk = $('.kijk');
$$('[data-groot]').forEach(t => { t.tabIndex = 0; const open = () => { $('img', kijk).src = t.dataset.groot; $('img', kijk).alt = t.dataset.tekst; $('p', kijk).textContent = t.dataset.tekst; kijk.classList.add('aan'); }; t.addEventListener('click', open); t.addEventListener('keydown', e => e.key === 'Enter' && open()); });
kijk?.addEventListener('click', e => { if (e.target.tagName !== 'IMG') kijk.classList.remove('aan'); });

/* filters op projecten */
$$('[data-filter]').forEach(b => b.addEventListener('click', () => {
  $$('[data-filter]').forEach(x => x.setAttribute('aria-pressed', x === b));
  $$('#projecten>a').forEach(a => a.hidden = !!b.dataset.filter && a.dataset.dienst !== b.dataset.filter);
}));

/* foutcodes */
$('[data-codezoek]')?.addEventListener('submit', e => { e.preventDefault(); location.href = P + 'foutcodes/index.html#' + encodeURIComponent(e.target.code.value.trim()); });
const filter = $('#codefilter');
if (filter) {
  let merk = '';
  const toon = () => {
    const woorden = filter.value.toLowerCase().trim().split(/\s+/).filter(Boolean); let n = 0;
    $$('.codelijst>a').forEach(a => { const ok = (!merk || a.dataset.merk === merk) && woorden.every(w => a.dataset.zoek.includes(w)); a.style.display = ok ? '' : 'none'; if (ok) n++; });
    $('#codeteller').textContent = n ? `${n} ${n === 1 ? 'Code' : 'Codes'}` : 'Diesen Code kennen wir nicht. Melden Sie ihn uns gern, mit einem Foto der Anzeige.';
  };
  filter.addEventListener('input', toon);
  $$('[data-merkfilter]').forEach(b => b.addEventListener('click', () => { merk = b.dataset.merkfilter; $$('[data-merkfilter]').forEach(x => x.setAttribute('aria-pressed', x === b)); toon(); }));
  filter.value = hash(); toon();
}

/* zoeken */
const veld = $('#zoekveld');
if (veld) {
  const toon = () => {
    const woorden = veld.value.toLowerCase().trim().split(/\s+/).filter(Boolean), uit = $('#treffers');
    if (!woorden.length) { uit.innerHTML = ''; return; }
    const LOS = /^(de|het|een|en|of|wat|hoe|mijn|uw|van|bij|voor|met|is|in|op|the|a|an|and|or|what|how|my|your|of|for|with|in|on|el|la|los|las|un|una|y|o|qué|que|cómo|como|mi|su|de|del|para|con|en|der|die|das|den|dem|des|ein|eine|einen|einem|und|oder|was|wie|mein|meine|ihr|ihre|von|bei|für|mit|ist|im|am|auf|zu)$/;
    const score = (p, streng) => { const t = p.t.toLowerCase(), alles = `${t} ${p.x.toLowerCase()} ${p.w}`, hier = woorden.filter(w => alles.includes(w)); if (streng ? hier.length < woorden.length : !hier.some(w => w.length > 2 && !LOS.test(w))) return null; return [hier.length * 10 + hier.reduce((s, w) => s + (t.includes(w) ? 3 : 1), 0), p]; };
    let raak = (window.ZOEK || []).map(p => score(p, true)).filter(Boolean), bijna = false;
    if (!raak.length && woorden.length > 1) { raak = (window.ZOEK || []).map(p => score(p, false)).filter(Boolean); bijna = raak.length > 0; }
    raak = raak.sort((a, b) => b[0] - a[0]).slice(0, 40);
    uit.innerHTML = raak.length ? (bijna ? '<p style="color:var(--zacht);margin:0 0 6px">Keine Seite enthält alle diese Wörter. Das kommt dem am nächsten:</p>' : '') + raak.map(([, p]) => `<a href="${P}${p.u}"><small>${veilig(p.s)}</small><b>${veilig(p.t)}</b><span>${veilig(p.x)}</span></a>`).join('') : '<p style="text-align:center;color:var(--zacht)">Wir haben nichts gefunden. Rufen Sie uns an oder schreiben Sie uns, unverbindlich.</p>';
  };
  veld.addEventListener('input', toon); veld.value = hash(); toon(); veld.focus();
}

/* adres opzoeken (PDOK / BAG) */
async function zoekAdres(pc, nr) {
  const post = pc.replace(/\s/g, '').toUpperCase();
  const l = await (await fetch(`https://api.pdok.nl/bzk/locatieserver/search/v3_1/free?q=${encodeURIComponent(post + ' ' + nr)}&fq=type:adres&rows=1&fl=weergavenaam,adresseerbaarobject_id,postcode,huisnummer`)).json();
  const a = l.response.docs[0];
  if (!a || a.postcode !== post || String(a.huisnummer) !== String(parseInt(nr, 10))) return null;
  const f = `<Filter><PropertyIsEqualTo><PropertyName>identificatie</PropertyName><Literal>${a.adresseerbaarobject_id.replace(/\D/g, '')}</Literal></PropertyIsEqualTo></Filter>`;
  const p = new URLSearchParams({ service: 'WFS', version: '2.0.0', request: 'GetFeature', typeName: 'bag:verblijfsobject', outputFormat: 'application/json', count: '1', filter: f });
  let bag = {}; try { bag = (await (await fetch('https://service.pdok.nl/lv/bag/wfs/v2_0?' + p)).json()).features[0].properties; } catch (e) {}
  return { naam: a.weergavenaam, bouwjaar: bag.bouwjaar, opp: bag.oppervlakte };
}
const bewaarAdres = r => { try { sessionStorage.setItem('ug-adres', JSON.stringify(r)); } catch (e) {} };
const oudAdres = () => { try { return JSON.parse(sessionStorage.getItem('ug-adres')) || null; } catch (e) { return null; } };
const adresform = $('#adresform');
adresform?.addEventListener('submit', async e => {
  e.preventDefault(); const uit = $('#adresuit'); uit.innerHTML = '<div class="uitslag">Un momento, buscando…</div>';
  try {
    const r = await zoekAdres(adresform.pc.value, adresform.nr.value);
    if (!r) { uit.innerHTML = '<div class="uitslag">No hemos encontrado esta dirección. Compruebe el código postal y el número de la casa.</div>'; return; }
    bewaarAdres(r);
    const oud = r.bouwjaar && r.bouwjaar < 1975;
    uit.innerHTML = `<div class="uitslag"><h3>${veilig(r.naam)}</h3><div class="cijfers">${r.bouwjaar ? `<div><b>${veilig(r.bouwjaar)}</b><i>año de construcción</i></div>` : ''}${r.opp ? `<div><b>${veilig(r.opp)} m²</b><i>superficie</i></div>` : ''}</div>
    <p>${oud ? 'Una vivienda anterior a 1975 suele estar peor aislada, salvo que se haya mejorado después. Si piensa en una bomba de calor, revise primero el aislamiento.' : 'Durante la visita técnica comprobaremos lo bien aislada que está su vivienda.'}</p>
    <div class="knoppen" style="margin-top:16px"><a class="knop" href="${P}aanvraag.html">Solicitud con esta dirección</a><a class="knop rand" href="${P}zelf/keuzehulp.html">Ir al asistente de elección</a></div>
    <p style="font-size:12px;color:var(--zacht);margin-top:14px">Fuente: Basisregistratie Adressen en Gebouwen, el registro oficial de direcciones y edificios (Kadaster, vía PDOK).</p></div>`;
  } catch (err) { uit.innerHTML = '<div class="uitslag">Ahora no podemos hacer la búsqueda. Puede seguir adelante con su solicitud sin problema.</div>'; }
});

/* keuzehulp */
const kh = $('#keuzehulp');
if (kh) {
  const V = [
    ['woning', '¿En qué tipo de vivienda vive?', ['Casa adosada intermedia', 'Casa adosada de esquina', 'Casa pareada', 'Casa independiente', 'Piso'], false],
    ['panelen', '¿Ya tiene paneles solares?', ['Sí', 'No'], false],
    ['doel', '¿Qué desea conseguir? Puede elegir varias opciones.', ['Factura de luz más baja', 'Menos gas', 'Fresco en verano', 'Cargar el coche en casa', 'Electricidad si hay un corte'], true],
    ['warmte', '¿Cómo calienta su vivienda ahora?', ['Caldera de gas', 'Calefacción urbana', 'Eléctrica', 'No lo sé'], false]
  ];
  const A = {}; let i = 0;
  const teken = () => {
    if (i >= V.length) return uitslag();
    const [sleutel, vraag, keuzes, meer] = V[i]; const gekozen = A[sleutel] || (meer ? [] : '');
    kh.innerHTML = `<div class="voortgang">${V.map((_, n) => `<i class="${n <= i ? 'aan' : ''}"></i>`).join('')}</div><div class="stap"><h3>${vraag}</h3><div class="chips">${keuzes.map(k => `<button type="button" class="chip" aria-pressed="${meer ? gekozen.includes(k) : gekozen === k}">${k}</button>`).join('')}</div><div class="navknoppen">${i ? '<button type="button" class="knop rand" data-terug>Atrás</button>' : '<span></span>'}${meer ? '<button type="button" class="knop" data-verder>Siguiente</button>' : ''}</div></div>`;
    $$('.chip', kh).forEach(c => c.addEventListener('click', () => {
      if (meer) { const l = A[sleutel] || []; A[sleutel] = l.includes(c.textContent) ? l.filter(x => x !== c.textContent) : [...l, c.textContent]; teken(); }
      else { A[sleutel] = c.textContent; i++; teken(); }
    }));
    $('[data-terug]', kh)?.addEventListener('click', () => { i--; teken(); });
    $('[data-verder]', kh)?.addEventListener('click', () => { i++; teken(); });
  };
  const uitslag = () => {
    const doel = A.doel || [], r = [], app = A.woning === 'Piso';
    const zet = (d, waarom) => r.some(x => x[0] === d) || r.push([d, waarom]);
    if (doel.includes('Electricidad si hay un corte')) zet('thuisbatterij', 'Solo con una batería y un inversor adecuados seguirá teniendo electricidad si falla la red.');
    if (doel.includes('Menos gas')) zet('warmtepomp', A.warmte === 'Calefacción urbana' ? 'Tiene calefacción urbana. Primero comprobamos si en ese caso tiene sentido una bomba de calor.' : 'Una bomba de calor sustituye a la calefacción de gas en gran parte o por completo.');
    if (doel.includes('Factura de luz más baja')) { if (A.panelen === 'No') zet('zonnepanelen', app ? 'En un piso suele necesitar el permiso de la comunidad de propietarios (VvE).' : 'Generar su propia electricidad es el primer paso.'); else zet('thuisbatterij', 'Ya genera electricidad. Almacenarla ayuda a consumir más de la propia, sobre todo ahora que la compensación de excedentes (salderen) termina el 1 de enero de 2027.'); }
    if (doel.includes('Cargar el coche en casa')) zet('laadpaal', app ? 'En un piso depende de su plaza de aparcamiento y de la comunidad de propietarios (VvE).' : 'Recarga en casa, adaptada a su conexión a la red.');
    if (doel.includes('Fresco en verano')) zet('airco', 'Refresca en verano y en las estaciones intermedias también puede calentar.');
    if (!r.length) zet('zonnepanelen', 'Una reunión de asesoramiento aclara enseguida qué es lo que más le conviene.');
    kh.innerHTML = `<div class="stap"><h3>Aquí es donde empezaríamos</h3><div class="punten" style="grid-template-columns:1fr">${r.map(([d, w], n) => `<a href="${P}diensten/${d}.html"><span><b>${n + 1}. ${DIENSTEN[d]}</b><span class="t">${w}</span></span></a>`).join('')}</div><p style="margin-top:14px;font-size:14px;color:var(--zacht)">Es una primera orientación, no un asesoramiento a medida. Este llega después de la visita técnica.</p><div class="navknoppen"><button type="button" class="knop rand" data-opnieuw>Empezar de nuevo</button><a class="knop" href="${P}aanvraag.html#${r[0][0]}">Solicitar asesoramiento</a></div></div>`;
    $('[data-opnieuw]', kh).addEventListener('click', () => { i = 0; Object.keys(A).forEach(k => delete A[k]); teken(); });
  };
  teken();
}

/* rekenhulp */
const rh = $('#rekenhulp');
if (rh) {
  const R = DATA.reken;
  if (!R) rh.innerHTML = '<p>Todavía estamos revisando los valores de cálculo.</p>';
  else {
    const pct = x => x > 1 ? x / 100 : x;
    rh.innerHTML = `<div class="rij"><label class="veld">Su consumo anual (kWh)<input type="number" id="rv" value="3500" min="0" step="100"></label><label class="veld">Número de paneles<input type="number" id="rp" value="10" min="0"></label><label class="veld">Potencia por panel (Wp)<input type="number" id="rw" value="430" min="100" step="5"></label></div><div class="uitslag" id="ru"></div>`;
    const n = x => Math.round(x).toLocaleString('nl-NL');
    const reken = () => {
      const verbruik = +$('#rv').value || 0, opwek = (+$('#rp').value || 0) * (+$('#rw').value || 0) * R.kwh_per_wp.waarde;
      const zonder = Math.min(verbruik, opwek * pct(R.eigen_verbruik_zonder.waarde)), met = Math.min(verbruik, opwek * pct(R.eigen_verbruik_met.waarde));
      const staaf = (t, v) => `<div class="staaf">${t}: <b>${n(v)} kWh</b><i><u style="width:${opwek ? Math.min(100, v / opwek * 100) : 0}%"></u></i></div>`;
      $('#ru').innerHTML = `<div class="cijfers"><div><b>${n(opwek)} kWh</b><i>generación anual estimada</i></div></div><div class="staven">${staaf('Autoconsumo sin batería', zonder)}${staaf('Autoconsumo con batería', met)}</div><p style="font-size:13.5px;color:var(--zacht)">Calculado con ${String(R.kwh_per_wp.waarde).replace('.', ',')} kWh por Wp al año, un ${Math.round(pct(R.eigen_verbruik_zonder.waarde) * 100)}% de autoconsumo sin batería y un ${Math.round(pct(R.eigen_verbruik_met.waarde) * 100)}% con batería. Su tejado, la sombra y sus hábitos influyen mucho: es solo una estimación.</p>`;
    };
    $$('input', rh).forEach(x => x.addEventListener('input', reken)); reken();
  }
}

/* aanvraag */
const wz = null; // op de live site staat hier het contactblok of het formulier van de klantenapp

/* storing melden: de hulp bij een foutcode blijft; het formulier is op de live site het contactblok of het formulier van de klantenapp */
const st = $('#storing');
if (st) {
  const c = (DATA.codes || {})[hash()], uit = $('#storing-code', st);
  if (c && uit) uit.innerHTML = `<div class="uitslag" style="border:0"><span class="ernst laag">${veilig(c[0])} ${veilig(c[1])}</span><h3 style="margin-top:10px">${veilig(c[2])}</h3><p>${veilig(c[3])}</p></div>`;
}
window.addEventListener('hashchange', () => { if (wz || st || filter || veld) location.reload(); });

/* TAALHINT (niet vertalen): bezoekers met een andere browsertaal krijgen eenmalig de vraag of ze de site in het Engels of Spaans willen lezen. */
try {
  $$('.taal a').forEach(a => a.addEventListener('click', () => localStorage.setItem('ug-taal', a.lang)));
  const tekstenHint = { es: ['¿Prefiere leer esta web en español?', 'Español', 'Seguir en neerlandés'], en: ['Prefer to read this website in English?', 'English', 'Stay on Dutch'] };
  const taal = (navigator.language || '').slice(0, 2).toLowerCase(), doel = taal === 'es' ? 'es' : taal && taal !== 'nl' ? 'en' : '';
  const link = doel && $(`.taal a[lang="${doel}"]`);
  if (document.documentElement.lang === 'nl' && link && !localStorage.getItem('ug-taal')) {
    const [vraag, ja, nee] = tekstenHint[doel], balk = document.createElement('div');
    balk.className = 'taalhint';
    balk.innerHTML = `<div class="breed"><span>${vraag}</span><a class="knop" href="${link.getAttribute('href')}" lang="${doel}">${ja}</a><button type="button" class="knop rand">${nee}</button></div>`;
    $('button', balk).addEventListener('click', () => { localStorage.setItem('ug-taal', 'nl'); balk.hidden = true; });
    $('a', balk).addEventListener('click', () => localStorage.setItem('ug-taal', doel));
    document.body.prepend(balk);
  }
} catch (e) { /* zonder opslag geen hint */ }
})();
