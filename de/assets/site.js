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

/* De adrescheck, de keuzehulp en de rekenhulp staan niet op deze site. */

/* aanvraag */
const wz = null; // op de live site staat hier het contactblok of het formulier van de klantenapp

/* storing melden: de hulp bij een foutcode blijft; het formulier is op de live site het contactblok of het formulier van de klantenapp */
const st = $('#storing');
if (st) {
  const c = (DATA.codes || {})[hash()], uit = $('#storing-code', st);
  if (c && uit) uit.innerHTML = `<div class="uitslag" style="border:0"><span class="ernst laag">${veilig(c[0])} ${veilig(c[1])}</span><h3 style="margin-top:10px">${veilig(c[2])}</h3><p>${veilig(c[3])}</p></div>`;
}
window.addEventListener('hashchange', () => { if (wz || st || filter || veld) location.reload(); });

/* geen taalbalk op de live site */
})();
