// Product rows from Natpak's own listings: type, code, material, size in mm, size in inches, pieces per 20-foot container, photo.
const PRODUCTS = [
  ["Cardboard & Paper Box","C0W008739","Polyurethane",[76,82,98],"3 × 3-1/4 × 3-7/8","","c0w008739.jpg"],
  ["Cardboard & Paper Box","C0W00R337","Polyurethane",[100,100,50],"3-15/16 × 3-15/16 × 1-15/16","","c0w00r337.jpg"],
  ["Cardboard & Paper Box","C0W00R339","Polyurethane",[70,80,90],"2-3/4 × 3-1/8 × 3-9/16","","c0w00r339.jpg"],
  ["Cardboard & Paper Box","C0W00R397","Polyurethane",[70,80,90],"2-3/4 × 3-1/8 × 3-9/16","","c0w00r397.jpg"],
  ["Cardboard & Paper Box","C0W-00R861","Fabric Cloth",[70,90,60],"2-3/4 × 3-9/16 × 2-3/8","","c0w00r861.jpg"],
  ["Cardboard & Paper Box","C0W-00R991","Fabric Cloth",[75,75,90],"2-15/16 × 2-15/16 × 3-9/16","","c0w00r991.jpg"],
  ["Cardboard & Paper Box","BC0W-00U369","Leatherette Coated Paper",[100,100,83],"3-15/16 × 3-15/16 × 3-1/4","","bc0w00u369f.jpg"],
  ["Wooden Box","PUSP0W-000383","Polyurethane",[80,100,65],"3-1/8 × 3-15/16 × 2-9/16","45,600","pusp0w000383.jpg"],
  ["Wooden Box","PUSP0W-000389","Polyurethane",[89,110,69],"3-5/8 × 4-3/8 × 2-11/16","37,000","pusp0w000389.jpg"],
  ["Wooden Box","PUSP0W-000841","Polyurethane",[92,92,72],"3-5/8 × 3-5/8 × 2-13/16","42,000","pusp0w000841.jpg"],
  ["Wooden Box","PUSP0W-001067","Polyurethane",[90,111,75],"3-5/8 × 4-3/8 × 2-15/16","34,000","pusp0w001067.jpg"],
  ["Wrapped Box","B0W-000132","Beautex",[121,106,63],"4-3/4 × 4-3/16 × 2-1/2","29,500","b0w00013202.jpg"],
  ["Wrapped Box","B0W-000390","Beautex",[94,113,57],"3-11/16 × 4-7/16 × 2-1/4","38,500","b0w000390.jpg"],
  ["Wrapped Box","B0W-000391","Beautex",[93,111,66],"3-11/16 × 4-3/8 × 2-5/8","23,300","b0w000391.jpg"],
  ["Wrapped Box","B0W-000392","Beautex",[94,112,74],"3-11/16 × 4-7/16 × 2-15/16","22,500","b0w000392.jpg"],
  ["Wrapped Box","B0W-000837","Beautex",[245,59,31],"9-5/8 × 2-5/16 × 1-1/4","52,800","b0w000837.jpg"],
  ["Wrapped Box","B0W-000862","Beautex",[106,120,48],"4-3/16 × 4-3/4 × 1-7/8","34,000","b0w000862.jpg"],
  ["Wrapped Box","B0W-000863","Beautex",[105,120,50],"4-1/8 × 4-3/4 × 1-15/16","34,500","b0w000863.jpg"],
  ["Wrapped Box","B0W-000864","Beautex",[106,120,54],"4-3/16 × 4-3/4 × 2-1/8","29,700","b0w000864.jpg"]
].map(([type, code, material, mm, inch, ship, photo]) => ({ type, code, material, mm, inch, ship, photo: 'img/products/' + photo }));

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const typeName = t => ({ 'Cardboard & Paper Box': 'Cardboard and paper box', 'Wooden Box': 'Wooden box', 'Wrapped Box': 'Wrapped box' }[t]);
const materialName = m => m[0] + m.slice(1).toLowerCase();
const nameOf = p => `${typeName(p.type)}, ${p.material === 'Beautex' ? 'Beautex' : p.material.toLowerCase()}`;
const mmText = mm => mm.join(' × ') + ' mm';
const plain = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');

// Nearest sixteenth of an inch, written the way Natpak writes it: 121 mm is 4-3/4.
function toInch(mm) {
  let n = Math.round(mm / 25.4 * 16), d = 16;
  const whole = Math.floor(n / d); n %= d;
  while (n && n % 2 === 0) { n /= 2; d /= 2; }
  return n ? `${whole ? whole + '-' : ''}${n}/${d}` : String(whole);
}

const photoAlt = p => p.photo.includes('bc0w00u369') ? `Technical drawing of ${p.code}` : `${nameOf(p)}, item ${p.code}`;
const card = p => `<li><a class="card" href="product.html#${p.code}">
  <div class="pic"><img class="shot" src="${p.photo}" alt="" width="472" height="472" loading="lazy"></div>
  <h3>${nameOf(p)}</h3><p class="num">${p.code}<br>${mmText(p.mm)}</p></a></li>`;

// Phone menu
{
  const btn = $('.menu'), nav = $('#nav'), head = $('.head');
  const set = open => { nav.classList.toggle('show', open); btn.setAttribute('aria-expanded', open); btn.textContent = open ? 'Close' : 'Menu'; };
  btn.addEventListener('click', () => set(!nav.classList.contains('show')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  head.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('show')) { set(false); btn.focus(); } });
  head.addEventListener('focusout', e => { if (e.relatedTarget && !head.contains(e.relatedTarget)) set(false); });
}

// Home: hero choice and enquiry form
if ($('.hero')) {
  const hero = $('.hero');
  const show = v => {
    hero.dataset.show = v;
    $$('.stage img').forEach(i => { const on = i.dataset.for === v; i.classList.toggle('on', on); i.setAttribute('aria-hidden', !on); });
  };
  hero.addEventListener('change', e => show(e.target.value));
  addEventListener('pageshow', () => show($('.pick input:checked').value)); // browsers restore the choice on Back

  const form = $('#enquiry');
  const item = PRODUCTS.find(p => p.code === new URLSearchParams(location.search).get('item'));
  if (item) $('#f-message').value = `Item ${item.code}: ${nameOf(item)}, ${mmText(item.mm)}\nQuantity: `;
  form.addEventListener('submit', e => { e.preventDefault(); $('.said', form).textContent = 'Concept only: this form does not send.'; });
}

// Catalog: filters
if ($('#filters')) {
  const form = $('#filters'), q = $('#q');
  const groups = { type: typeName, material: materialName };
  for (const key in groups) {
    const values = [...new Set(PRODUCTS.map(p => p[key]))];
    $(`[data-key="${key}"]`).insertAdjacentHTML('beforeend', values.map(v =>
      `<label class="opt"><input type="checkbox" name="${key}" value="${v.replace('&', '&amp;')}"><span class="t">${groups[key](v)}</span><span class="n num"></span></label>`).join(''));
  }
  const passes = (p, skip) => {
    const word = plain(q.value);
    return Object.keys(groups).every(k => {
      const on = $$(`input[name="${k}"]:checked`).map(i => i.value);
      return k === skip || !on.length || on.includes(p[k]);
    }) && (plain(p.code).includes(word) || plain(p.material).includes(word));
  };
  const update = () => {
    const list = PRODUCTS.filter(p => passes(p));
    const used = $$('input:checked', form).length;
    $('#grid').innerHTML = list.map(card).join('');
    $('#count').textContent = `${list.length} of ${PRODUCTS.length} products`;
    $('#none').hidden = list.length > 0;
    $('#clear').hidden = !list.length || !(used || q.value);
    $('.open', form).textContent = used ? `Filters (${used})` : 'Filters';
    // the number beside each option is what ticking it would give, with the other filters kept
    $$('.opt', form).forEach(o => { const i = $('input', o); $('.n', o).textContent = PRODUCTS.filter(p => p[i.name] === i.value && passes(p, i.name)).length; });
  };
  const clear = () => { form.reset(); update(); q.focus(); };
  form.addEventListener('input', update);
  form.addEventListener('submit', e => e.preventDefault());
  $('#clear').addEventListener('click', clear);
  $('#clear2').addEventListener('click', clear);
  $('.open', form).addEventListener('click', e => e.target.setAttribute('aria-expanded', $('#panel').classList.toggle('show')));
  update();
  addEventListener('pageshow', update); // browsers restore ticked boxes on Back
}

// Product page, with the editing demo
if ($('#p-name')) {
  const demo = $('#demo'), edit = $('#edit'), note = $('#e-note'), photo = $('#p-photo'), noteText = note.textContent;
  let item, blob;
  const threeNumbers = text => { const n = (text.match(/\d+(\.\d+)?/g) || []).map(Number); return n.length === 3 && n.every(x => x > 0) ? n : null; };
  const setPhoto = (src, alt, own) => { photo.src = src; photo.alt = alt; photo.classList.toggle('own', !!own); };
  const dropBlob = () => { if (blob) URL.revokeObjectURL(blob); blob = null; };
  const say = (text, bad) => { note.textContent = text; note.classList.toggle('bad', !!bad); };

  const fill = (name, material, mm, inch) => {
    $('#p-name').textContent = name;
    document.title = `${name} | Natpak`;
    $('#p-material').textContent = material;
    $('#p-mm').textContent = mm;
    $('#p-inch').textContent = inch;
    $('#p-inch').parentElement.hidden = !inch;
  };
  const original = () => {
    dropBlob(); edit.reset(); say(noteText);
    fill(nameOf(item), materialName(item.material), mmText(item.mm), item.inch);
    setPhoto(item.photo, photoAlt(item));
    $('#e-name').value = nameOf(item); $('#e-material').value = materialName(item.material); $('#e-size').value = item.mm.join(' x ');
  };
  const load = () => {
    const code = location.hash.slice(1).toUpperCase();
    item = PRODUCTS.find(p => p.code === code) || PRODUCTS[0];
    original();
    $('#p-code').textContent = 'Item ' + item.code;
    $('#p-type').textContent = typeName(item.type);
    $('#p-ship').textContent = item.ship + ' pcs';
    $('#p-ship').parentElement.hidden = !item.ship;
    $('#p-quote').href = `index.html?item=${item.code}#quote`;
    const same = PRODUCTS.filter(p => p.type === item.type), at = same.indexOf(item);
    $('#kin').innerHTML = [1, 2, 3].map(i => card(same[(at + i) % same.length])).join('');
  };

  demo.addEventListener('click', () => {
    edit.hidden = !edit.hidden;
    demo.setAttribute('aria-expanded', !edit.hidden);
    demo.textContent = edit.hidden ? 'Show how your team would edit this page' : 'Close the demo and restore the page';
    if (edit.hidden) original(); else $('#e-name').focus();
  });
  edit.addEventListener('submit', e => e.preventDefault());
  edit.addEventListener('input', e => {
    if (e.target.type === 'file') return;
    const size = $('#e-size').value.trim(), n = threeNumbers(size);
    fill($('#e-name').value.trim() || 'Untitled product', $('#e-material').value.trim() || 'Not set', n ? mmText(n) : size || 'Not set', n ? n.map(toInch).join(' × ') : '');
  });
  $('#e-photo').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file), test = new Image();
    test.onload = () => { dropBlob(); blob = url; setPhoto(url, $('#p-name').textContent, true); say(noteText); };
    test.onerror = () => { URL.revokeObjectURL(url); e.target.value = ''; say('That file is not a picture. Choose a JPG, PNG or WebP.', true); };
    test.src = url;
  });
  addEventListener('hashchange', () => {
    if (location.hash === '#main') return; // the skip link
    load(); scrollTo(0, 0); $('#p-name').focus({ preventScroll: true });
  });
  load();
}
