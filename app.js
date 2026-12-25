import { svgFor, artSvg, customArt, SHAPES } from './art.js';
import { DEFAULT_CATEGORIES, DEFAULT_INGREDIENTS, UNITS, STEP } from './data.js';

// ——— Tallennus ———
const KEY = 'smoothiet.v1';
const blank = () => ({ v: 1, cats: [], ings: [], recipes: [] });
let db;
try { db = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || 'null') || {}); } catch { db = blank(); }
const save = () => localStorage.setItem(KEY, JSON.stringify(db));

const cats = () => [...DEFAULT_CATEGORIES, ...db.cats];
const ings = () => [...DEFAULT_INGREDIENTS, ...db.ings];
const ingById = id => ings().find(i => i.id === id);
const catName = id => (cats().find(c => c.id === id) || {}).name || 'Muut';
const newId = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

// ——— Apurit ———
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const FRAC = { 0.25: '¼', 0.5: '½', 0.75: '¾' };
function fmtQty(q) {
  const w = Math.floor(q), f = Math.round((q - w) * 100) / 100;
  if (FRAC[f]) return (w || '') + FRAC[f];
  return String(Math.round(q * 100) / 100).replace('.', ',');
}
const lc = s => s.charAt(0).toLowerCase() + s.slice(1);
function autoName(items) {
  const names = items.map(it => ingById(it.id)).filter(i => i && i.cat !== 'nesteet').slice(0, 3).map(i => i.name);
  if (!names.length) return 'Nimetön smoothie';
  return names.map((n, i) => i ? lc(n) : n).join(' + ');
}
const recipeName = r => r.name?.trim() || autoName(r.items);

const UNIT_W = { kpl: 1, dl: 1, rkl: .15, tl: .05, g: .01, cm: .1, kourallinen: .6, oksa: .05, mitta: .3, pallo: .6, ripaus: .02 };
function blend(items) {
  let r = 0, g = 0, b = 0, t = 0;
  for (const it of items) {
    const ing = ingById(it.id); if (!ing) continue;
    const n = parseInt((ing.c || ing.color || '#cccccc').slice(1), 16);
    const R = (n >> 16) & 255, G = (n >> 8) & 255, B = n & 255;
    // Voimakkaat, tummat värit (marjat, punajuuri, pinaatti) värjäävät enemmän kuin vaaleat.
    const mx = Math.max(R, G, B), mn = Math.min(R, G, B);
    const strength = .2 + 4 * ((mx - mn) / 255) * Math.pow(1 - (mx + mn) / 510, 1.5);
    const w = Math.max(.02, it.qty * (UNIT_W[it.unit] ?? .5)) * strength;
    r += R * w; g += G * w; b += B * w; t += w;
  }
  if (!t) return '#F4E9D6';
  // hieman tummempi ja kylläisempi, jotta sekoitus näyttää smoothielta
  const k = .93;
  return `rgb(${Math.round(r / t * k)},${Math.round(g / t * k)},${Math.round(b / t * k)})`;
}

let glassN = 0;
const glassTop = items => 101 - (items.length ? Math.min(1, .45 + items.length * .1) : 0) * 80;
function glassSvg(items, ice, big = false) {
  const col = blend(items);
  const top = glassTop(items);
  const cid = 'gl' + (++glassN);
  return `<svg class="glass${big ? ' big' : ''}" viewBox="0 0 100 110" aria-hidden="true">
    <ellipse cx="50" cy="104" rx="30" ry="4.5" fill="#2A1A1F" opacity=".15"/>
    <path class="straw" style="opacity:${items.length ? 1 : 0}" d="M58 40L70 2L77 2" fill="none" stroke="#E8336B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <clipPath id="${cid}"><path d="M22 14L78 14L70 96Q69 101 64 101L36 101Q31 101 30 96Z"/></clipPath>
    <path d="M22 14L78 14L70 96Q69 101 64 101L36 101Q31 101 30 96Z" fill="#F5FBFD"/>
    <g clip-path="url(#${cid})">
      <g class="lvl" style="transform:translateY(${top}px)">
        <rect class="liquid" x="0" y="0" width="100" height="110" style="fill:${col}"/>
        <ellipse cx="50" cy="0" rx="40" ry="4" fill="#fff" opacity=".35"/>
        <rect x="58" y="0" width="30" height="110" fill="#000" opacity=".08"/>
        <g class="cubes" style="opacity:${ice ? 1 : 0}">
          <rect x="34" y="2" width="14" height="14" rx="3" fill="#E6F8FD" stroke="#2A1A1F" stroke-width="2.5" transform="rotate(-14 41 9)"/>
          <rect x="52" y="0" width="13" height="13" rx="3" fill="#E6F8FD" stroke="#2A1A1F" stroke-width="2.5" transform="rotate(18 58 6)"/>
        </g>
      </g>
    </g>
    <path d="M30 20L35 90" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/>
    <path d="M22 14L78 14L70 96Q69 101 64 101L36 101Q31 101 30 96Z" fill="none" stroke="#2A1A1F" stroke-width="4" stroke-linejoin="round"/>
  </svg>`;
}

const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.8 6 6.5.7-4.9 4.4 1.4 6.4L12 16.8 6.2 20.1l1.4-6.4L2.7 9.3l6.5-.7z"/></svg>';
function starsRO(n) {
  return `<span class="stars ro" aria-label="${n ? n + ' / 5 tähteä' : 'ei arvosteltu'}">${[1, 2, 3, 4, 5].map(i => `<span class="${i <= n ? 'on' : ''}">${STAR}</span>`).join('')}</span>`;
}
function starsRW(n, act) {
  return `<div class="stars rw" role="radiogroup" aria-label="Arvosana">${[1, 2, 3, 4, 5].map(i =>
    `<button type="button" role="radio" aria-checked="${i === n}" aria-label="${i} tähteä" class="${i <= n ? 'on' : ''}" data-act="${act}" data-v="${i}">${STAR}</button>`).join('')}</div>`;
}

let toastT;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200);
}

// ——— Tila ———
const ui = {
  view: 'list',       // list | edit | view | ings
  id: null,           // valittu resepti
  sort: localStorage.getItem('smoothiet.sort') || 'best',
  filter: [],
  cat: 'hedelmat',
  q: '',
  draft: null,
};
const wide = () => matchMedia('(min-width: 700px)').matches;

function go(view, id = null) {
  ui.view = view; ui.id = id;
  if (view === 'edit') {
    const r = id && db.recipes.find(x => x.id === id);
    ui.draft = r ? structuredClone(r) : { id: null, name: '', items: [], ice: false, rating: 0 };
    ui.q = '';
  }
  render();
  const main = $('.main'); if (main) main.scrollTop = 0;
}

// ——— Näkymät ———
function sortedRecipes() {
  let list = db.recipes.slice();
  if (ui.filter.length) list = list.filter(r => ui.filter.every(f => r.items.some(it => it.id === f)));
  list.sort(ui.sort === 'best'
    ? (a, b) => (b.rating || 0) - (a.rating || 0) || b.created.localeCompare(a.created)
    : (a, b) => b.created.localeCompare(a.created));
  return list;
}

function listView() {
  const list = sortedRecipes();
  const used = [...new Set(db.recipes.flatMap(r => r.items.map(i => i.id)))].map(ingById).filter(Boolean);
  const cards = list.map((r, n) => `
    <button class="card${ui.id === r.id && ui.view !== 'list' ? ' sel' : ''}" style="--d:${Math.min(n, 12) * 45}ms" data-act="open" data-id="${r.id}">
      <span class="card-glass">${glassSvg(r.items, r.ice)}</span>
      <span class="card-body">
        <span class="card-name">${esc(recipeName(r))}</span>
        ${starsRO(r.rating || 0)}
        <span class="card-ings">${r.items.slice(0, 7).map(it => { const i = ingById(it.id); return i ? `<span class="mini" title="${esc(i.name)}">${svgFor(i)}</span>` : ''; }).join('')}
          ${r.items.length > 7 ? `<span class="more">+${r.items.length - 7}</span>` : ''}
          ${r.ice ? `<span class="mini ice" title="Jäät">${artSvg('jaat')}</span>` : ''}</span>
      </span>
    </button>`).join('');
  return `
    <section class="list-pane">
      <div class="list-head">
        <div class="seg" role="group" aria-label="Järjestys">
          <button class="${ui.sort === 'best' ? 'on' : ''}" data-act="sort" data-v="best">Parhaat</button>
          <button class="${ui.sort === 'new' ? 'on' : ''}" data-act="sort" data-v="new">Uusimmat</button>
        </div>
        <span class="count">${db.recipes.length} ${db.recipes.length === 1 ? 'resepti' : 'reseptiä'}</span>
      </div>
      ${used.length > 1 ? `<div class="filter" role="group" aria-label="Suodata ainesosan mukaan">
        ${used.map(i => `<button class="fchip${ui.filter.includes(i.id) ? ' on' : ''}" data-act="filter" data-id="${i.id}" aria-pressed="${ui.filter.includes(i.id)}" title="${esc(i.name)}">${svgFor(i)}<span>${esc(i.name)}</span></button>`).join('')}
        ${ui.filter.length ? `<button class="fclear" data-act="filter-clear">Tyhjennä</button>` : ''}
      </div>` : ''}
      <div class="cards">
        ${cards || (db.recipes.length
          ? `<p class="empty">Yksikään resepti ei sisällä kaikkia valittuja aineksia.</p>`
          : `<div class="empty first">${glassSvg([], false, true)}<p>Ensimmäinen smoothie odottaa.</p><button class="btn primary" data-act="new">Uusi resepti</button></div>`)}
      </div>
    </section>`;
}

function editView() {
  const d = ui.draft;
  return `
    <section class="editor">
      <div class="ed-top">
        <div class="ed-glass" id="edGlass">${glassSvg(d.items, d.ice, true)}</div>
        <div class="ed-meta">
          <label class="field"><span>Nimi</span>
            <input id="edName" type="text" maxlength="60" value="${esc(d.name)}" placeholder="${esc(autoName(d.items))}" autocomplete="off"></label>
          <div id="edStars">${starsRW(d.rating, 'rate')}</div>
          <div class="ice-pick" role="radiogroup" aria-label="Jäät">
            <button type="button" role="radio" aria-checked="${d.ice}" class="${d.ice ? 'on' : ''}" data-act="ice" data-v="1">${artSvg('jaat')}<span>Jäillä</span></button>
            <button type="button" role="radio" aria-checked="${!d.ice}" class="${!d.ice ? 'on' : ''}" data-act="ice" data-v="0">${artSvg('eijaita')}<span>Ilman jäitä</span></button>
          </div>
        </div>
      </div>
      <div id="edSel">${selectedList()}</div>
      <div class="picker">
        <div class="picker-head">
          <h2>Valitse ainekset</h2>
          <input id="edQ" class="search" type="search" placeholder="Hae" value="${esc(ui.q)}" aria-label="Hae ainesosaa">
        </div>
        <div class="catbar" role="tablist">${catChips()}</div>
        <div class="grid" id="edGrid">${gridTiles()}</div>
      </div>
      <div class="savebar">
        <button class="btn ghost" data-act="cancel">Peru</button>
        <button class="btn primary" data-act="save-recipe">${d.id ? 'Tallenna muutokset' : 'Tallenna resepti'}</button>
      </div>
    </section>`;
}

function catChips() {
  const first = c => ings().find(i => i.cat === c.id);
  return cats().map(c => { const f = first(c);
    return `<button role="tab" aria-selected="${ui.cat === c.id && !ui.q}" class="cat${ui.cat === c.id && !ui.q ? ' on' : ''}" data-act="cat" data-id="${c.id}">${f ? svgFor(f) : ''}<span>${esc(c.name)}</span></button>`; }).join('');
}

function gridTiles() {
  const q = ui.q.trim().toLowerCase();
  const list = q ? ings().filter(i => i.name.toLowerCase().includes(q)) : ings().filter(i => i.cat === ui.cat);
  const tiles = list.map(i => {
    const it = ui.draft.items.find(x => x.id === i.id);
    return `<button class="tile${it ? ' on' : ''}" data-act="toggle" data-id="${i.id}" aria-pressed="${!!it}">
      <span class="pic">${svgFor(i)}</span><span class="nm">${esc(i.name)}</span>
      ${it ? `<span class="badge">${fmtQty(it.qty)} ${esc(it.unit)}</span>` : ''}</button>`;
  }).join('');
  const add = q ? '' : `<button class="tile add" data-act="add-ing" data-cat="${ui.cat}"><span class="pic plus">+</span><span class="nm">Lisää oma</span></button>`;
  return tiles + add || `<p class="empty">Ei osumia.</p>`;
}

function selectedList() {
  const d = ui.draft;
  if (!d.items.length) return `<p class="hint-row">Napauta kuvia alla, niin ainekset tulevat tähän.</p>`;
  return `<ul class="sel-list">${d.items.map((it, idx) => { const i = ingById(it.id); if (!i) return '';
    return `<li class="sel-item">
      <span class="pic">${svgFor(i)}</span>
      <span class="nm">${esc(i.name)}</span>
      <span class="qty">
        <button class="rnd" data-act="dec" data-i="${idx}" aria-label="Vähemmän ${esc(i.name)}">−</button>
        <b>${fmtQty(it.qty)}</b>
        <button class="rnd" data-act="inc" data-i="${idx}" aria-label="Enemmän ${esc(i.name)}">+</button>
        <select data-act="unit" data-i="${idx}" aria-label="Yksikkö">${UNITS.map(u => `<option${u === it.unit ? ' selected' : ''}>${u}</option>`).join('')}</select>
      </span>
      <button class="x" data-act="remove" data-i="${idx}" aria-label="Poista ${esc(i.name)}">×</button>
    </li>`; }).join('')}</ul>`;
}

function detailView() {
  const r = db.recipes.find(x => x.id === ui.id);
  if (!r) return welcome();
  return `
    <section class="detail">
      <div class="dt-hero">
        ${glassSvg(r.items, r.ice, true)}
        <div>
          <h2 class="dt-name">${esc(recipeName(r))}</h2>
          ${starsRW(r.rating || 0, 'rate-saved')}
          <p class="dt-ice">${artSvg(r.ice ? 'jaat' : 'eijaita')}<span>${r.ice ? 'Jäillä' : 'Ilman jäitä'}</span></p>
        </div>
      </div>
      <ul class="dt-list">${r.items.map(it => { const i = ingById(it.id);
        return `<li>${i ? `<span class="pic">${svgFor(i)}</span>` : '<span class="pic"></span>'}<span class="nm">${esc(i ? i.name : 'Poistettu aines')}</span><b>${fmtQty(it.qty)} ${esc(it.unit)}</b></li>`; }).join('')}</ul>
      <div class="dt-actions">
        <button class="btn primary" data-act="edit" data-id="${r.id}">Muokkaa</button>
        <button class="btn" data-act="copy" data-id="${r.id}">Kokeile muunnelmaa</button>
        <button class="btn danger" data-act="delete" data-id="${r.id}">Poista</button>
      </div>
    </section>`;
}

function ingsView() {
  const custom = db.ings;
  return `
    <section class="manage">
      <h2>Omat ainekset</h2>
      ${custom.length ? `<ul class="own">${custom.map(i => `<li><span class="pic">${svgFor(i)}</span><span class="nm">${esc(i.name)}<small>${esc(catName(i.cat))} · ${esc(i.unit)}</small></span>
        <button class="btn small" data-act="edit-ing" data-id="${i.id}">Muokkaa</button><button class="x" data-act="del-ing" data-id="${i.id}" aria-label="Poista ${esc(i.name)}">×</button></li>`).join('')}</ul>`
        : `<p class="muted">Et ole vielä lisännyt omia aineksia.</p>`}
      <button class="btn primary" data-act="add-ing">Lisää aines</button>

      <h2>Kategoriat</h2>
      <ul class="catlist">${cats().map(c => `<li><span>${esc(c.name)}</span><small>${ings().filter(i => i.cat === c.id).length} kpl</small>
        ${db.cats.some(x => x.id === c.id) ? `<button class="x" data-act="del-cat" data-id="${c.id}" aria-label="Poista kategoria ${esc(c.name)}">×</button>` : ''}</li>`).join('')}</ul>
      <form class="addcat" data-form="cat"><input name="name" type="text" maxlength="30" placeholder="Uuden kategorian nimi" required aria-label="Uuden kategorian nimi"><button class="btn">Lisää</button></form>

      <h2>Varmuuskopio</h2>
      <p class="muted">Reseptit ovat vain tällä laitteella. Tallenna kopio tiedostoon, niin voit siirtää ne toiseen puhelimeen.</p>
      <div class="row">
        <button class="btn" data-act="export">Vie tiedostoon</button>
        <label class="btn">Tuo tiedostosta<input type="file" accept="application/json,.json" id="importFile" hidden></label>
      </div>
    </section>`;
}

function welcome() {
  return `<section class="welcome"><img class="welcome-logo" src="icons/logo.png" alt="" width="200" height="200"><p>Valitse resepti listasta tai sekoita uusi.</p><button class="btn primary" data-act="new">Uusi resepti</button></section>`;
}

function header() {
  const back = !wide() && ui.view !== 'list';
  const title = { list: 'Smoothiet', edit: ui.draft?.id ? 'Muokkaa' : 'Uusi resepti', view: 'Resepti', ings: 'Ainekset' }[ui.view];
  return `<header class="top">
    ${back ? `<button class="iconbtn" data-act="back" aria-label="Takaisin"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button>` : ''}
    ${back ? '' : `<img class="logo" src="icons/logo.png" alt="" width="52" height="52">`}
    <h1 class="${back ? 'sub' : ''}">${wide() ? 'Smoothiet' : title}</h1>
    <nav class="top-act">
      ${ui.view !== 'ings' ? `<button class="btn small ghost" data-act="ings">Ainekset</button>` : ''}
      ${ui.view !== 'edit' ? `<button class="btn small primary" data-act="new">+ Uusi</button>` : ''}
    </nav>
  </header>`;
}

function render() {
  const app = $('#app');
  const right = { edit: editView, view: detailView, ings: ingsView, list: welcome }[ui.view]();
  app.className = 'app ' + (wide() ? 'wide' : 'narrow') + ' v-' + ui.view;
  app.innerHTML = header() + (wide()
    ? `<div class="panes"><aside class="side">${listView()}</aside><main class="main">${right}</main></div>`
    : `<main class="main">${ui.view === 'list' ? listView() : right}</main>`);
}

// ——— Muokkaimen osapäivitykset (ei hypi skrollissa) ———
function refreshEditor({ grid = false, sel = true, glass = true } = {}) {
  if (glass) {
    // Päivitetään olemassa olevaa lasia, jotta väri ja pinta liukuvat CSS-siirtymällä.
    const g = $('#edGlass'), it = ui.draft.items;
    g.querySelector('.liquid').style.fill = blend(it);
    g.querySelector('.lvl').style.transform = `translateY(${glassTop(it)}px)`;
    g.querySelector('.cubes').style.opacity = ui.draft.ice ? 1 : 0;
    g.querySelector('.straw').style.opacity = it.length ? 1 : 0;
    g.classList.remove('pop'); void g.offsetWidth; g.classList.add('pop');
    $('#edName').placeholder = autoName(ui.draft.items);
  }
  if (sel) $('#edSel').innerHTML = selectedList();
  if (grid) $('#edGrid').innerHTML = gridTiles();
}

function updateTile(id) {
  const btn = document.querySelector(`.tile[data-id="${CSS.escape(id)}"]`);
  if (!btn) return;
  const it = ui.draft.items.find(x => x.id === id);
  btn.classList.toggle('on', !!it); btn.setAttribute('aria-pressed', !!it);
  btn.querySelector('.badge')?.remove();
  if (it) btn.insertAdjacentHTML('beforeend', `<span class="badge">${fmtQty(it.qty)} ${esc(it.unit)}</span>`);
}

function defaultQty(unit) { return unit === 'g' ? 100 : 1; }

// ——— Ainesosadialogi ———
const SWATCHES = ['#E63946', '#FF7AA2', '#FF9F1C', '#FFD23F', '#C6DE4A', '#5DBB3F', '#2E7D4F', '#4A6FD4', '#6A3FA0', '#8C5A3C', '#F4E3C3', '#FFFFFF'];
function ingDialog(existing, presetCat) {
  const dlg = $('#dlg');
  const st = existing ? { ...existing } : { name: '', cat: presetCat || ui.cat || 'hedelmat', shape: 'hedelma', color: '#E63946', unit: 'kpl' };
  const draw = () => {
    dlg.innerHTML = `<form method="dialog" class="dlg-in" data-form="ing">
      <h2>${existing ? 'Muokkaa ainesta' : 'Uusi aines'}</h2>
      <div class="dlg-preview">${`<svg viewBox="0 0 100 100">${customArt(st.shape, st.color)}</svg>`}</div>
      <label class="field"><span>Nimi</span><input name="name" type="text" maxlength="30" required value="${esc(st.name)}" autocomplete="off"></label>
      <label class="field"><span>Kategoria</span><select name="cat">${cats().map(c => `<option value="${c.id}"${c.id === st.cat ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}<option value="__new">Uusi kategoria…</option></select></label>
      <label class="field newcat" hidden><span>Uuden kategorian nimi</span><input name="newcat" type="text" maxlength="30"></label>
      <fieldset class="field"><legend>Muoto</legend><div class="shapes">${Object.entries(SHAPES).map(([k, n]) =>
        `<button type="button" class="shape${k === st.shape ? ' on' : ''}" data-shape="${k}" aria-pressed="${k === st.shape}"><svg viewBox="0 0 100 100">${customArt(k, st.color)}</svg><span>${n}</span></button>`).join('')}</div></fieldset>
      <fieldset class="field"><legend>Väri</legend><div class="swatches">${SWATCHES.map(c =>
        `<button type="button" class="sw${c === st.color ? ' on' : ''}" data-color="${c}" style="background:${c}" aria-label="Väri ${c}"></button>`).join('')}
        <label class="sw pick" aria-label="Oma väri"><input type="color" value="${st.color}" data-colorpick></label></div></fieldset>
      <label class="field"><span>Oletusyksikkö</span><select name="unit">${UNITS.map(u => `<option${u === st.unit ? ' selected' : ''}>${u}</option>`).join('')}</select></label>
      <div class="dlg-btns"><button type="button" class="btn ghost" data-close>Peru</button><button class="btn primary" value="ok">Tallenna</button></div>
    </form>`;
  };
  draw();
  const keep = () => { const f = dlg.querySelector('form'); st.name = f.name.value; st.cat = f.cat.value === '__new' ? st.cat : f.cat.value; st.unit = f.unit.value; };
  dlg.onclick = e => {
    const s = e.target.closest('[data-shape]'), c = e.target.closest('[data-color]');
    if (s) { keep(); st.shape = s.dataset.shape; draw(); }
    else if (c) { keep(); st.color = c.dataset.color; draw(); }
    else if (e.target.closest('[data-close]') || e.target === dlg) dlg.close();
  };
  dlg.oninput = e => { if (e.target.matches('[data-colorpick]')) { st.color = e.target.value; dlg.querySelector('.dlg-preview').innerHTML = `<svg viewBox="0 0 100 100">${customArt(st.shape, st.color)}</svg>`; } };
  dlg.onchange = e => {
    if (e.target.matches('[data-colorpick]')) { keep(); draw(); }
    if (e.target.name === 'cat') dlg.querySelector('.newcat').hidden = e.target.value !== '__new';
  };
  dlg.onsubmit = e => {
    e.preventDefault();
    const f = e.target; const name = f.name.value.trim(); if (!name) return;
    let cat = f.cat.value;
    if (cat === '__new') {
      const cn = f.newcat.value.trim(); if (!cn) { f.newcat.focus(); return; }
      cat = newId('c'); db.cats.push({ id: cat, name: cn });
    }
    const rec = { id: existing?.id || newId('i'), name, cat, shape: st.shape, color: st.color, c: st.color, unit: f.unit.value };
    if (existing) db.ings[db.ings.findIndex(i => i.id === existing.id)] = rec; else db.ings.push(rec);
    save(); dlg.close();
    toast(existing ? 'Aines päivitetty' : `${name} lisätty`);
    if (ui.view === 'edit') { ui.cat = cat; ui.q = ''; $('#edQ').value = ''; document.querySelector('.catbar').innerHTML = catChips(); refreshEditor({ grid: true, sel: true, glass: false }); }
    else render();
  };
  dlg.showModal();
}

function confirmDlg(text, okLabel = 'Poista') {
  return new Promise(res => {
    const dlg = $('#dlg');
    dlg.innerHTML = `<form method="dialog" class="dlg-in small"><p>${esc(text)}</p><div class="dlg-btns"><button value="no" class="btn ghost">Peru</button><button value="yes" class="btn danger">${esc(okLabel)}</button></div></form>`;
    dlg.onclick = e => { if (e.target === dlg) dlg.close('no'); };
    dlg.onsubmit = dlg.oninput = dlg.onchange = null;
    dlg.addEventListener('close', () => res(dlg.returnValue === 'yes'), { once: true });
    dlg.returnValue = ''; dlg.showModal();
  });
}

// ——— Tapahtumat ———
document.addEventListener('click', async e => {
  const el = e.target.closest('[data-act]'); if (!el || el.closest('dialog')) return;
  const a = el.dataset.act, d = ui.draft;
  switch (a) {
    case 'new': go('edit'); break;
    case 'back': case 'cancel': go(ui.view === 'edit' && d?.id ? 'view' : 'list', d?.id || null); break;
    case 'ings': go('ings'); break;
    case 'open': go('view', el.dataset.id); break;
    case 'edit': go('edit', el.dataset.id); break;
    case 'sort': ui.sort = el.dataset.v; localStorage.setItem('smoothiet.sort', ui.sort); render(); break;
    case 'filter': { const id = el.dataset.id; ui.filter = ui.filter.includes(id) ? ui.filter.filter(x => x !== id) : [...ui.filter, id]; render(); break; }
    case 'filter-clear': ui.filter = []; render(); break;
    case 'cat': ui.cat = el.dataset.id; ui.q = ''; $('#edQ').value = ''; document.querySelector('.catbar').innerHTML = catChips(); refreshEditor({ grid: true, sel: false, glass: false }); break;
    case 'toggle': {
      const id = el.dataset.id, ix = d.items.findIndex(x => x.id === id);
      if (ix >= 0) d.items.splice(ix, 1);
      else { const ing = ingById(id); d.items.push({ id, qty: defaultQty(ing.unit), unit: ing.unit }); }
      updateTile(id); refreshEditor(); break;
    }
    case 'inc': case 'dec': {
      const it = d.items[+el.dataset.i], s = STEP[it.unit] || 1;
      it.qty = Math.max(s, Math.round((it.qty + (a === 'inc' ? s : -s)) * 100) / 100);
      updateTile(it.id); refreshEditor(); break;
    }
    case 'remove': { const [it] = d.items.splice(+el.dataset.i, 1); updateTile(it.id); refreshEditor(); break; }
    case 'ice': d.ice = el.dataset.v === '1';
      document.querySelectorAll('.ice-pick button').forEach(b => { const on = (b.dataset.v === '1') === d.ice; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); });
      refreshEditor({ sel: false }); break;
    case 'rate': d.rating = d.rating === +el.dataset.v ? 0 : +el.dataset.v; $('#edStars').innerHTML = starsRW(d.rating, 'rate'); break;
    case 'rate-saved': {
      const r = db.recipes.find(x => x.id === ui.id); r.rating = +el.dataset.v; save(); render(); toast(`${r.rating} / 5 tähteä`); break;
    }
    case 'save-recipe': {
      if (!d.items.length) { toast('Valitse vähintään yksi aines'); return; }
      d.name = $('#edName').value.trim();
      if (d.id) db.recipes[db.recipes.findIndex(r => r.id === d.id)] = d;
      else { d.id = newId('r'); d.created = new Date().toISOString(); db.recipes.push(d); }
      save(); toast(d.rating ? 'Resepti tallennettu' : 'Tallennettu. Muista antaa tähdet maistamisen jälkeen.');
      go('view', d.id); break;
    }
    case 'copy': {
      const r = db.recipes.find(x => x.id === el.dataset.id);
      ui.view = 'edit'; ui.id = null; ui.q = '';
      ui.draft = { id: null, name: '', items: structuredClone(r.items), ice: r.ice, rating: 0 };
      render(); toast('Muuta aineksia ja tallenna uutena'); break;
    }
    case 'delete': {
      const r = db.recipes.find(x => x.id === el.dataset.id);
      if (await confirmDlg(`Poistetaanko ”${recipeName(r)}”? Tätä ei voi perua.`)) {
        db.recipes = db.recipes.filter(x => x.id !== r.id); save(); go('list'); toast('Resepti poistettu');
      } break;
    }
    case 'add-ing': ingDialog(null, el.dataset.cat); break;
    case 'edit-ing': ingDialog(db.ings.find(i => i.id === el.dataset.id)); break;
    case 'del-ing': {
      const i = db.ings.find(x => x.id === el.dataset.id);
      const n = db.recipes.filter(r => r.items.some(it => it.id === i.id)).length;
      if (n) { toast(`${i.name} on käytössä ${n} reseptissä, joten sitä ei voi poistaa`); return; }
      if (await confirmDlg(`Poistetaanko aines ${i.name}?`)) { db.ings = db.ings.filter(x => x.id !== i.id); save(); render(); }
      break;
    }
    case 'del-cat': {
      const c = db.cats.find(x => x.id === el.dataset.id);
      if (ings().some(i => i.cat === c.id)) { toast('Kategoriassa on aineksia. Siirrä tai poista ne ensin.'); return; }
      db.cats = db.cats.filter(x => x.id !== c.id); save(); render(); break;
    }
    case 'export': {
      const blob = new Blob([JSON.stringify(db, null, 1)], { type: 'application/json' });
      const file = new File([blob], `smoothiet-${new Date().toISOString().slice(0, 10)}.json`, { type: 'application/json' });
      if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file], title: 'Smoothiet' }); } catch { } }
      else { const u = URL.createObjectURL(blob); const link = Object.assign(document.createElement('a'), { href: u, download: file.name }); link.click(); setTimeout(() => URL.revokeObjectURL(u), 2000); }
      break;
    }
  }
});

document.addEventListener('input', e => {
  if (e.target.id === 'edQ') {
    ui.q = e.target.value;
    document.querySelector('.catbar').innerHTML = catChips();
    $('#edGrid').innerHTML = gridTiles();
  }
});
document.addEventListener('change', async e => {
  if (e.target.matches('select[data-act="unit"]')) {
    const it = ui.draft.items[+e.target.dataset.i]; it.unit = e.target.value;
    if (it.unit === 'g' && it.qty < 10) it.qty = 100; else if (it.unit !== 'g' && it.qty >= 10) it.qty = 1;
    updateTile(it.id); refreshEditor();
  }
  if (e.target.id === 'importFile' && e.target.files[0]) {
    try {
      const data = JSON.parse(await e.target.files[0].text());
      if (!Array.isArray(data.recipes)) throw 0;
      if (await confirmDlg(`Tiedostossa on ${data.recipes.length} reseptiä. Korvataanko nykyiset tiedot?`, 'Korvaa')) {
        db = Object.assign(blank(), data); save(); go('list'); toast('Varmuuskopio tuotu');
      }
    } catch { toast('Tiedostoa ei voitu lukea'); }
    e.target.value = '';
  }
});
document.addEventListener('submit', e => {
  if (e.target.dataset.form === 'cat') {
    e.preventDefault();
    const name = e.target.name.value.trim(); if (!name) return;
    db.cats.push({ id: newId('c'), name }); save(); render(); toast(`Kategoria ${name} lisätty`);
  }
});

let lastWide = wide();
addEventListener('resize', () => { if (wide() !== lastWide) { lastWide = wide(); const nm = $('#edName'); if (nm && ui.draft) ui.draft.name = nm.value; render(); } });

render();
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js');
