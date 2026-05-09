/* ════════════════════════════════════════════════
   SCENTORIUM BD — PRODUCT PAGE JS
════════════════════════════════════════════════ */

const CURRENCY = { sym: '৳', code: 'BDT', rate: 1 };

function safeJSON(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
}
function fmt(price) {
  const v = Math.round(price * CURRENCY.rate);
  return `${CURRENCY.sym} ${v.toLocaleString()}`;
}
function showToast(msg, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const el = document.createElement('div');
  el.className = 'toast';
  const icons = { success: '✓', wish: '♥', remove: '✕' };
  el.innerHTML = `<span class="toast-icon ${type}">${icons[type] || '✓'}</span>${msg}`;
  container.appendChild(el);
  setTimeout(() => { el.classList.add('toast-out'); setTimeout(() => el.remove(), 320); }, 3000);
}

/* ── SCENT NOTES MAP ── */
const NOTES_MAP = {
  fresh:    { top: ['Bergamot','Citrus Zest','Green Leaves'],    heart: ['Lavender','Sage','Neroli'],           base: ['Cedar','Musk','Vetiver'] },
  oriental: { top: ['Saffron','Cinnamon','Cardamom'],            heart: ['Rose','Jasmine','Oud'],               base: ['Amber','Vanilla','Sandalwood'] },
  floral:   { top: ['Bergamot','Pink Pepper','Aldehydes'],       heart: ['Rose','Jasmine','Peony'],             base: ['Musk','Patchouli','Cedarwood'] },
  woody:    { top: ['Bergamot','Grapefruit','Green Accord'],     heart: ['Lavender','Geranium','Iris'],         base: ['Sandalwood','Cedar','Vetiver'] },
  gourmand: { top: ['Cherry','Rum','Bergamot'],                  heart: ['Vanilla','Tonka Bean','Praline'],     base: ['Benzoin','Patchouli','Amber Musk'] },
  citrus:   { top: ['Lemon','Bergamot','Blood Orange'],          heart: ['Neroli','Petitgrain','White Tea'],    base: ['Vetiver','Clean Musk','Cedarwood'] },
};

/* ── STATE ── */
function loadCart() {
  const raw = safeJSON('cart', []);
  if (!Array.isArray(raw)) return [];
  return raw.filter(i => i && Number(i.id) > 0 && Number(i.quantity || i.qty || 0) > 0)
    .map(i => ({
      id: Number(i.id), quantity: Math.max(1, Number(i.quantity || i.qty) || 1),
      name: i.name || '', brand: i.brand || '', desc: i.desc || '',
      price: Number(i.price || i.priceBDT || 0), img: i.img || ''
    }));
}

const state = {
  cart: loadCart(),
  wishlist: safeJSON('wishlist', []).map(Number).filter(n => Number.isFinite(n) && n > 0),
  product: null,
  qty: 1,
  selectedSize: '100ml',
  selectedConc: 'EDP'
};

/* ── FALLBACK PRODUCTS (related + search) ── */
const FALLBACK_PRODUCTS = [
  {id:2001,brand:'Dior',name:'Sauvage EDP',desc:'Bold fresh woods & bergamot',price:8500,orig:9800,badge:'bestseller',gender:'him',type:'designer',notes:'fresh',inStock:true,img:'photos/0051be7d-a23b-447c-a99e-7e6f0aace1de_613x.progressive.webp'},
  {id:2002,brand:'Chanel',name:'Bleu de Chanel EDP',desc:'Aromatic fresh & warm woods',price:9800,orig:11000,badge:'bestseller',gender:'him',type:'designer',notes:'woody',inStock:true,img:'photos/415ffeaf-f01c-49ee-bcec-5c034ac18689_3c95ef7e-0563-4951-b64c-16c82b163bdf_613x.progressive.webp'},
  {id:2003,brand:'Tom Ford',name:'Black Orchid',desc:'Dark luxurious & sensual',price:14200,orig:0,badge:'niche',gender:'unisex',type:'niche',notes:'oriental',inStock:true,img:'photos/035420c1-f24c-4bdb-9df7-3d79fd33e6b0_00be003d-28bb-4147-a112-ad67d1ff1236_613x.progressive.webp'},
  {id:2004,brand:'Kilian',name:"Angels' Share",desc:'Cognac, cinnamon & vanilla',price:28000,orig:0,badge:'premium',gender:'unisex',type:'niche',notes:'gourmand',inStock:true,img:'photos/1289377_613x.progressive.webp'},
  {id:2005,brand:'Creed',name:'Aventus',desc:'Pineapple, birch & musk',price:32000,orig:0,badge:'premium',gender:'him',type:'niche',notes:'fresh',inStock:true,img:'photos/1ea4def3-17b0-4c35-8177-81ac04788c90_613x.progressive.webp'},
  {id:2006,brand:'Amouage',name:'Interlude Black Iris',desc:'Iris, oud & smoky amber',price:22500,orig:0,badge:'premium',gender:'him',type:'niche',notes:'oriental',inStock:true,img:'photos/1289372_613x.progressive.webp'},
  {id:2007,brand:'Byredo',name:"Bal d'Afrique",desc:'Bergamot, violet & neroli',price:18500,orig:0,badge:'niche',gender:'unisex',type:'niche',notes:'floral',inStock:true,img:'photos/15485439-d441-4de6-8621-04c0d3ed8638_28172e54-c79a-4d38-8058-a4f212cb0ca1_613x.progressive.webp'},
  {id:2008,brand:'YSL',name:'Black Opium',desc:'Coffee, vanilla & white flowers',price:9200,orig:10500,badge:'bestseller',gender:'her',type:'designer',notes:'gourmand',inStock:true,img:'photos/0c98b391-bf8e-46d3-88ec-134d68d04b89_40a7d976-9a96-4ff1-be5b-bc36c1d07e5e_613x.progressive.webp'},
  {id:2009,brand:'Viktor & Rolf',name:'Spicebomb EDP',desc:'Cayenne, cinnamon & tobacco',price:7800,orig:10200,badge:'sale',gender:'him',type:'designer',notes:'oriental',inStock:true,img:'photos/0f0fd74e-4ac9-44d2-97e1-667d8f7de08c_d036cbb8-38a4-4402-8cec-6e77f33a77ed_613x.progressive.webp'},
  {id:2010,brand:'Parfums de Marly',name:'Layton',desc:'Apple, lavender & vanilla',price:15200,orig:0,badge:'premium',gender:'unisex',type:'niche',notes:'oriental',inStock:true,img:'photos/26ceef70-1a5c-497c-90ec-edc601855a86_613x.progressive.webp'},
  {id:2011,brand:'Versace',name:'Eros Energy EDP',desc:'Energetic citrus & woods',price:6800,orig:9000,badge:'sale',gender:'him',type:'designer',notes:'fresh',inStock:true,img:'photos/1111968_613x.progressive.webp'},
  {id:2012,brand:'Carolina Herrera',name:'Good Girl',desc:'Jasmine, tonka & cacao',price:9200,orig:12000,badge:'sale',gender:'her',type:'designer',notes:'oriental',inStock:true,img:'photos/1b6085f4-cbc5-41b8-83de-97c9e8b12bfc_613x.progressive.webp'},
  {id:2013,brand:'Armani',name:'Code Parfum',desc:'Tonka bean, violet & tobacco',price:9400,orig:0,badge:'',gender:'him',type:'designer',notes:'oriental',inStock:true,img:'photos/07ea68b1-f13e-46d8-a2f8-54b75622a3c6_8a04eae7-246a-48af-a6f2-ce56daed83e9_613x.progressive.webp'},
  {id:2014,brand:'Lancôme',name:'La Vie Est Belle',desc:'Iris, praline & sweet musk',price:9800,orig:11200,badge:'bestseller',gender:'her',type:'designer',notes:'gourmand',inStock:true,img:'photos/22bf3fe9-4d5d-40ee-9414-88e2929e3b4b_f1c84fe7-0c6a-4a08-9a80-c9a5d43e86c1_613x.progressive.webp'},
  {id:2015,brand:'Maison Margiela',name:'Replica Beach Walk',desc:'Bergamot, coconut & cedar',price:9800,orig:0,badge:'bestseller',gender:'unisex',type:'niche',notes:'fresh',inStock:true,img:'photos/adad304d-4d76-4bef-851c-d338b4807884_9fce4f69-112e-4fb7-8285-ff9bcd49bff2_613x.progressive.webp'},
];

let _searchResults = [];

/* ── RENDER PRODUCT ── */
function renderProduct() {
  const p = state.product;
  if (!p) return;

  const price = Number(p.price || p.priceBDT || 0);
  const orig  = Number(p.orig  || p.origBDT  || 0);

  document.title = `${p.name} — ${p.brand} | Scentorium BD`;

  document.getElementById('pdBrandCrumb').textContent = p.brand;
  document.getElementById('pdNameCrumb').textContent  = p.name;
  document.getElementById('pdBrandChip').textContent  = p.brand;
  document.getElementById('pdTitle').textContent      = p.name;
  document.getElementById('pdDesc').textContent       = p.desc;

  const mainImg = document.getElementById('pdMainImg');
  mainImg.src = p.img;
  mainImg.alt = `${p.brand} ${p.name}`;

  /* badge */
  const badge = document.getElementById('pdGalBadge');
  if (p.badge) {
    const labels = {bestseller:'Best Seller',new:'New',sale:'Sale',niche:'Niche',premium:'Premium',gift:'Gift'};
    badge.textContent = labels[p.badge.toLowerCase()] || p.badge;
    badge.className = `pd-gal-badge show ${p.badge.toLowerCase()}`;
  } else {
    badge.className = 'pd-gal-badge';
  }

  /* thumbnails — same image with subtle CSS filter variations */
  const filters = [
    'none',
    'brightness(1.06) saturate(1.12)',
    'brightness(.94) contrast(1.05)',
    'hue-rotate(5deg) saturate(.88)'
  ];
  document.getElementById('pdThumbs').innerHTML = filters.map((f, i) =>
    `<div class="pd-thumb${i===0?' active':''}" onclick="selectThumb(this,'${f}')">
      <img src="${p.img}" alt="${p.brand} ${p.name}" style="filter:${f}">
    </div>`).join('');

  /* price */
  document.getElementById('pdPrice').textContent = fmt(price);
  const origEl = document.getElementById('pdOrig');
  const saveEl = document.getElementById('pdSaveTag');
  if (orig > 0) {
    origEl.textContent = fmt(orig);
    origEl.style.display = '';
    const disc = Math.round((1 - price / orig) * 100);
    saveEl.textContent = `Save ${disc}%`;
    saveEl.style.display = '';
  } else {
    origEl.style.display = 'none';
    saveEl.style.display = 'none';
  }

  /* rating — deterministic from id */
  const ratings   = [4.7, 4.8, 4.9, 5.0, 4.6, 4.8, 4.9];
  const revCounts = [87, 142, 234, 58, 312, 445, 97, 183];
  const rating    = ratings[p.id % ratings.length];
  const revCount  = revCounts[p.id % revCounts.length];
  const fullStars = Math.floor(rating);
  document.getElementById('pdStars').textContent = '★'.repeat(fullStars) + (rating % 1 >= 0.5 ? '☆' : '') + '☆'.repeat(5 - fullStars - (rating % 1 >= 0.5 ? 1 : 0));
  document.getElementById('pdRatingVal').textContent = rating.toFixed(1);
  document.getElementById('pdReviewCt').textContent = `(${revCount} reviews)`;

  /* sizes */
  state.selectedSize = '100ml';
  document.getElementById('pdSizes').innerHTML =
    ['30ml','50ml','100ml','200ml'].map(s =>
      `<button class="pd-opt${s==='100ml'?' active':''}" onclick="selectOpt(this,'size','${s}')">${s}</button>`
    ).join('');

  /* concentrations */
  state.selectedConc = 'EDP';
  const concLabels = ['EDP', 'EDT', 'EDP Intense'];
  document.getElementById('pdConcs').innerHTML = concLabels.map(c =>
    `<button class="pd-opt${c==='EDP'?' active':''}" onclick="selectOpt(this,'conc','${c}')">${c}</button>`
  ).join('');

  /* about text */
  document.getElementById('pdAboutText').textContent = buildDescription(p);

  /* quick facts */
  const genderMap = {him:'Masculine',her:'Feminine',unisex:'Unisex'};
  const typeMap   = {designer:'Designer',niche:'Niche',luxury:'Luxury'};
  document.getElementById('pdQuickFacts').innerHTML = [
    ['Brand', p.brand],
    ['Gender', genderMap[p.gender] || p.gender || 'Unisex'],
    ['Type', typeMap[p.type] || p.type || 'Designer'],
    ['Family', (p.notes || 'woody').charAt(0).toUpperCase() + (p.notes || 'woody').slice(1)],
    ['Availability', p.inStock !== false ? '✓ In Stock' : '✕ Out of Stock'],
    ['Origin', 'Authentic Import'],
  ].map(([l, v]) => `<div class="pd-fact"><span class="pd-fact-lbl">${l}</span><span class="pd-fact-val">${v}</span></div>`).join('');

  /* scent notes */
  const notesKey = (p.notes || 'woody').toLowerCase();
  const n = NOTES_MAP[notesKey] || NOTES_MAP.woody;
  document.getElementById('notesTop').textContent   = n.top.join('\n');
  document.getElementById('notesHeart').textContent = n.heart.join('\n');
  document.getElementById('notesBase').textContent  = n.base.join('\n');

  /* OOS */
  const addBtn = document.getElementById('pdAddBtn');
  if (p.inStock === false) {
    addBtn.textContent = 'Out of Stock';
    addBtn.disabled = true;
  }

  refreshWishBtns();
  refreshAddBtn();
}

function buildDescription(p) {
  const price = Number(p.price || p.priceBDT || 0);
  const tier = price >= 20000 ? 'ultra-luxurious' : price >= 10000 ? 'exquisite' : 'captivating';
  const intros = [
    `${p.name} by ${p.brand} is a ${tier} olfactory composition that embodies the very essence of modern luxury perfumery.`,
    `An exceptional creation from the house of ${p.brand}, ${p.name} stands as a testament to the art of fine fragrance — ${tier} in every sense.`,
    `${p.brand} presents ${p.name}, a ${tier} fragrance that has quickly established itself as a cornerstone of any serious collection.`,
  ];
  const mids = [
    `Opening with ${p.desc.toLowerCase()}, this fragrance evolves gracefully on the skin, revealing new dimensions of character as the hours pass.`,
    `Masterfully crafted with ${p.desc.toLowerCase()}, it unfolds in three distinct acts — each more compelling than the last.`,
    `The composition opens on ${p.desc.toLowerCase()}, before drying down to a rich, lingering sillage that commands attention long after application.`,
  ];
  const ends = [
    `Equally suited to intimate evenings and commanding boardroom entrances, this is a fragrance that speaks before you do.`,
    `With exceptional longevity and a sillage worthy of its prestige, this is the fragrance investment every connoisseur deserves.`,
    `Sourced directly from authorised distributors and verified 100% authentic — the Scentorium BD guarantee.`,
  ];
  const i = p.id % 3;
  return `${intros[i]} ${mids[i]} ${ends[i]}`;
}

/* ── CARD ACTIONS ── */
function selectThumb(el, filter) {
  document.querySelectorAll('.pd-thumb').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('pdMainImg').style.filter = filter;
}

function selectOpt(el, type, val) {
  const groupId = type === 'size' ? 'pdSizes' : 'pdConcs';
  document.querySelectorAll(`#${groupId} .pd-opt`).forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  if (type === 'size') state.selectedSize = val;
  else state.selectedConc = val;
}

function changeQty(delta) {
  state.qty = Math.max(1, Math.min(10, state.qty + delta));
  document.getElementById('pdQtyNum').textContent = state.qty;
}

function addProductToCart() {
  const p = state.product;
  if (!p || p.inStock === false) return;
  const price = Number(p.price || p.priceBDT || 0);
  const ex = state.cart.find(c => c.id === p.id);
  if (ex) { ex.quantity += state.qty; }
  else { state.cart.push({ id: p.id, quantity: state.qty, name: p.name, brand: p.brand, desc: p.desc || '', price, img: p.img }); }
  localStorage.setItem('cart', JSON.stringify(state.cart));
  showToast(`${p.name} added to bag`, 'success');
  renderBadges();
  renderCartPanel();
  refreshAddBtn();
}

function toggleWish() {
  const p = state.product;
  if (!p) return;
  const idx = state.wishlist.indexOf(p.id);
  if (idx === -1) {
    state.wishlist.push(p.id);
    showToast('Added to wishlist', 'wish');
  } else {
    state.wishlist.splice(idx, 1);
    showToast('Removed from wishlist', 'remove');
  }
  localStorage.setItem('wishlist', JSON.stringify(state.wishlist));
  const price = Number(p.price || p.priceBDT || 0);
  const wishData = safeJSON('_wishData', {});
  if (state.wishlist.includes(p.id)) {
    wishData[p.id] = { id: p.id, name: p.name, brand: p.brand, price, img: p.img, desc: p.desc || '' };
  } else {
    delete wishData[p.id];
  }
  localStorage.setItem('_wishData', JSON.stringify(wishData));
  renderBadges();
  renderWishlistPanel();
  refreshWishBtns();
}

function refreshAddBtn() {
  const btn = document.getElementById('pdAddBtn');
  if (!btn || !state.product) return;
  if (state.product.inStock === false) { btn.textContent = 'Out of Stock'; btn.disabled = true; return; }
  const inCart = state.cart.some(c => c.id === state.product.id);
  btn.classList.toggle('added', inCart);
  btn.textContent = inCart ? '✓ In Bag' : 'Add to Bag';
  btn.disabled = false;
}

function refreshWishBtns() {
  if (!state.product) return;
  const wished = state.wishlist.includes(state.product.id);
  document.getElementById('pdGalWish')?.classList.toggle('wished', wished);
  document.getElementById('pdWishAction')?.classList.toggle('wished', wished);
  const galSvg = document.querySelector('#pdGalWish svg');
  const actSvg = document.querySelector('#pdWishAction svg');
  if (galSvg) galSvg.setAttribute('fill', wished ? '#f43f5e' : 'none');
  if (actSvg) actSvg.setAttribute('fill', wished ? '#f43f5e' : 'none');
}

/* ── TABS ── */
function switchTab(name) {
  document.querySelectorAll('.pd-tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.pd-tab-pane').forEach(p => p.classList.remove('active'));
  document.querySelector(`.pd-tab-btn[data-tab="${name}"]`)?.classList.add('active');
  document.getElementById(`tab-${name}`)?.classList.add('active');
  if (name === 'reviews') {
    setTimeout(() => {
      document.querySelector('.pd-tabs-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }
}

/* ── RELATED ── */
let relPage = 0;
let relProducts = [];

function renderRelated() {
  const p = state.product;
  if (!p) return;

  relProducts = FALLBACK_PRODUCTS.filter(x => x.id !== p.id &&
    (x.notes === (p.notes || 'woody') || x.type === (p.type || 'designer') || x.brand === p.brand)
  );
  if (relProducts.length < 5) {
    relProducts = FALLBACK_PRODUCTS.filter(x => x.id !== p.id).slice(0, 10);
  }

  const slider = document.getElementById('relSlider');
  if (!slider || !relProducts.length) return;

  const pages = Math.ceil(relProducts.length / 5);
  let html = '';
  for (let pg = 0; pg < pages; pg++) {
    const items = relProducts.slice(pg * 5, (pg + 1) * 5);
    html += `<div class="mw-page">${items.map(makeRelCard).join('')}</div>`;
  }
  slider.innerHTML = html;
  relPage = 0;
  updateRelPos();

  const dots = document.getElementById('relDots');
  if (dots) {
    dots.innerHTML = Array.from({length: pages}, (_, i) =>
      `<button class="mw-dot${i===0?' active':''}" onclick="relGoTo(${i})"></button>`).join('');
  }
}

function makeRelCard(p) {
  const price = Number(p.price || p.priceBDT || 0);
  const orig  = Number(p.orig  || p.origBDT  || 0);
  const wished = state.wishlist.includes(p.id);
  const inCart = state.cart.some(c => c.id === p.id);
  const badgeLabels = {bestseller:'Best Seller',new:'New',sale:'Sale',niche:'Niche',premium:'Premium'};
  const badgeHtml = p.badge ? `<span class="pcard-badge${p.badge==='sale'?' sale':''}">${badgeLabels[p.badge.toLowerCase()] || p.badge}</span>` : '';
  return `<div class="pcard" onclick="navToProduct(${p.id})" style="cursor:pointer">
    <div class="pcard-img-wrap">
      <img src="${p.img}" alt="${p.brand} ${p.name}" loading="lazy">
      ${badgeHtml}
      <button class="pcard-wish${wished?' wished':''}" onclick="event.stopPropagation();relToggleWish(${p.id})" title="Wishlist">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="${wished?'#f43f5e':'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      </button>
    </div>
    <div class="pcard-body">
      <div class="pcard-brand">${p.brand}</div>
      <div class="pcard-name">${p.name}</div>
      <div class="pcard-price-row">
        <span class="pprice">${fmt(price)}</span>
        ${orig > 0 ? `<span class="pcard-orig">${fmt(orig)}</span>` : ''}
      </div>
      <button class="pcard-add${inCart?' added':''}" onclick="event.stopPropagation();relAddToCart(${p.id})">${inCart?'✓ In Bag':'Add to Bag'}</button>
    </div>
  </div>`;
}

function navToProduct(id) {
  const p = FALLBACK_PRODUCTS.find(x => x.id === id);
  if (p) sessionStorage.setItem('viewProduct', JSON.stringify(p));
  window.location.href = 'product.html?id=' + id;
}

function relToggleWish(id) {
  const idx = state.wishlist.indexOf(id);
  if (idx === -1) { state.wishlist.push(id); showToast('Added to wishlist', 'wish'); }
  else { state.wishlist.splice(idx, 1); showToast('Removed from wishlist', 'remove'); }
  localStorage.setItem('wishlist', JSON.stringify(state.wishlist));
  // Keep _wishData in sync so the wishlist panel can display product details
  const wishData = safeJSON('_wishData', {});
  const relProduct = FALLBACK_PRODUCTS.find(x => x.id === id);
  if (state.wishlist.includes(id) && relProduct) {
    wishData[id] = { id: relProduct.id, name: relProduct.name, brand: relProduct.brand, price: Number(relProduct.price || 0), img: relProduct.img, desc: relProduct.desc || '' };
  } else {
    delete wishData[id];
  }
  localStorage.setItem('_wishData', JSON.stringify(wishData));
  renderBadges();
  renderRelated();
}

function relAddToCart(id) {
  const p = FALLBACK_PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const price = Number(p.price || 0);
  const ex = state.cart.find(c => c.id === id);
  if (ex) { ex.quantity += 1; } else { state.cart.push({ id, quantity: 1, name: p.name, brand: p.brand, desc: p.desc || '', price, img: p.img }); }
  localStorage.setItem('cart', JSON.stringify(state.cart));
  showToast(`${p.name} added to bag`, 'success');
  renderBadges();
  renderCartPanel();
  renderRelated();
}

function updateRelPos() {
  const slider = document.getElementById('relSlider');
  const outer  = document.querySelector('.rel-carousel-outer');
  if (!slider || !outer) return;
  slider.style.transform = `translateX(-${relPage * outer.offsetWidth}px)`;
  document.querySelectorAll('#relDots .mw-dot').forEach((d, i) =>
    d.classList.toggle('active', i === relPage));
}
function relNav(dir) {
  const pages = Math.ceil(relProducts.length / 5);
  relPage = Math.max(0, Math.min(pages - 1, relPage + dir));
  updateRelPos();
}
function relGoTo(i) { relPage = i; updateRelPos(); }

/* ── PANELS ── */
// openPanel replaced by openUnifiedPanel

/* ═══════════════════════════════════════
   UNIFIED PANEL (Wishlist / Account / Bag)
═══════════════════════════════════════ */
let _currentTab = 'bag';

function openUnifiedPanel(tab) {
  _currentTab = tab || 'bag';
  const overlay = document.getElementById('overlay');
  const panel   = document.getElementById('unifiedPanel');
  if (!overlay || !panel) return;
  closePanels();
  overlay.classList.add('show');
  panel.classList.add('open');
  document.body.style.overflow = 'hidden';
  switchPanelTab(_currentTab);
}

function switchPanelTab(tab) {
  _currentTab = tab;
  document.querySelectorAll('.upanel-tab').forEach(t =>
    t.classList.toggle('active', t.dataset.tab === tab)
  );
  const footer = document.getElementById('cartFooter');
  if (footer) footer.style.display = tab === 'bag' ? '' : 'none';
  if (tab === 'bag')           renderCartPanel();
  else if (tab === 'wishlist') renderWishlistPanel();
  else if (tab === 'account')  renderAccountPanel();
  else if (tab === 'notif')    renderNotifPanel();
}

function closePanels() {
  document.getElementById('overlay')?.classList.remove('show');
  document.getElementById('unifiedPanel')?.classList.remove('open');
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('open'));
  document.body.style.overflow = '';
}


function renderBadges() {
  const wb = document.getElementById('wishBadge');
  const cb = document.getElementById('cartBadge');
  if (wb) { wb.textContent = state.wishlist.length; wb.classList.toggle('visible', state.wishlist.length > 0); }
  if (cb) { const t = state.cart.reduce((s, c) => s + c.quantity, 0); cb.textContent = t; cb.classList.toggle('visible', t > 0); }

  const twc = document.getElementById('tabWishCount');
  const tbc = document.getElementById('tabBagCount');
  if (twc) twc.textContent = state.wishlist.length;
  if (tbc) tbc.textContent = state.cart.reduce((s,c) => s + c.quantity, 0);
}

function renderCartPanel() {
  const body = document.getElementById('upanelBody');
  const footer = document.getElementById('cartFooter');
  const totalEl = document.getElementById('cartTotal');
  if (!body) return;
  if (!state.cart.length) {
    body.innerHTML = `<div class="panel-empty"><div class="panel-empty-icon"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg></div><p class="panel-empty-text">Your bag is empty.<br>Discover our collection.</p></div>`;
    if (footer) footer.style.display = 'none';
    return;
  }
  body.innerHTML = `<div class="cart-items">${state.cart.map(c => `
    <div class="cart-item">
      <div class="cart-item-icon"><img src="${c.img}" alt="${c.name}"></div>
      <div class="cart-item-info">
        <div class="cart-item-brand">${c.brand}</div>
        <div class="cart-item-name">${c.name}</div>
        <div class="cart-qty-row">
          <button class="cart-qty-btn" onclick="pdChangeCartQty(${c.id},-1)">−</button>
          <span class="cart-qty-num">${c.quantity}</span>
          <button class="cart-qty-btn" onclick="pdChangeCartQty(${c.id},1)">+</button>
        </div>
      </div>
      <span class="cart-item-price">${fmt(c.price * c.quantity)}</span>
      <button class="cart-item-remove" onclick="pdRemoveFromCart(${c.id})">✕</button>
    </div>`).join('')}</div>`;
  const total = state.cart.reduce((s, c) => s + c.price * c.quantity, 0);
  if (totalEl) totalEl.textContent = fmt(total);
  if (footer) footer.style.display = 'block';
}
function pdChangeCartQty(id, delta) {
  const item = state.cart.find(c => c.id === id);
  if (!item) return;
  item.quantity = Math.max(1, item.quantity + delta);
  localStorage.setItem('cart', JSON.stringify(state.cart));
  renderCartPanel(); renderBadges();
}
function pdRemoveFromCart(id) {
  state.cart = state.cart.filter(c => c.id !== id);
  localStorage.setItem('cart', JSON.stringify(state.cart));
  renderCartPanel(); renderBadges(); refreshAddBtn();
}

function renderWishlistPanel() {
  const body = document.getElementById('upanelBody');
  if (!body) return;
  const wishData = safeJSON('_wishData', {});
  const items = state.wishlist.map(wid => {
    const stored = wishData[wid];
    if (stored) return stored;
    if (state.product?.id === wid) {
      const pr = Number(state.product.price || state.product.priceBDT || 0);
      return { id: wid, name: state.product.name, brand: state.product.brand, price: pr, img: state.product.img };
    }
    return null;
  }).filter(Boolean);
  if (!items.length) {
    body.innerHTML = `<div class="panel-empty"><div class="panel-empty-icon"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></div><p class="panel-empty-text">Your wishlist is empty.</p></div>`;
    return;
  }
  body.innerHTML = `<div class="wish-items">${items.map(p => `
    <div class="wish-item">
      <div class="wish-item-icon"><img src="${p.img}" alt="${p.name}" onerror="this.style.background='rgba(10,186,181,.08)'"></div>
      <div class="wish-item-info">
        <div class="wish-item-brand">${p.brand}</div>
        <div class="wish-item-name">${p.name}</div>
        <div class="wish-item-price">${fmt(p.price)}</div>
      </div>
      <button class="wish-remove-btn" onclick="relToggleWish(${p.id});renderWishlistPanel()">✕</button>
    </div>`).join('')}</div>`;
}

function renderNotifPanel() {
  const body = document.getElementById('upanelBody');
  if (!body) return;
  const read = localStorage.getItem('notifsRead') === 'true';
  const notifs = [
    {title:'🎉 Welcome to Scentorium BD!', body:'Discover over 360 authentic luxury fragrances curated just for you.', unread:true},
    {title:'💸 Flash Sale Live Now', body:'Up to 30% off on selected fragrances. Limited time!', unread:true},
    {title:'📦 Free Shipping Unlocked', body:'Orders above BDT 3,000 ship free nationwide.', unread:true},
    {title:'🎁 Gift Wrapping Available', body:'Every order ships in premium packaging at no extra cost.', unread:false},
  ];
  body.innerHTML = notifs.map(n => {
    const isUnread = !read && n.unread;
    return `<div class="notif-item${isUnread?' unread':''}"><div class="notif-item-title">${isUnread?'<span class="notif-dot"></span>':''}${n.title}</div><div class="notif-item-body">${n.body}</div></div>`;
  }).join('');
}
function renderNotifBadge() {
  const badge = document.getElementById('notifBadge');
  if (!badge) return;
  const read = localStorage.getItem('notifsRead') === 'true';
  const count = read ? 0 : 3;
  badge.textContent = count;
  badge.classList.toggle('visible', count > 0);
}

function renderAccountPanel() {
  const body = document.getElementById('upanelBody');
  if (!body) return;
  const profile = safeJSON('accountProfile', null);
  if (profile?.name) {
    body.innerHTML = `<div class="notif-item"><div class="notif-item-title">Signed In</div><div class="notif-item-body"><strong>${profile.name}</strong><br>${profile.email}</div></div><button class="cart-checkout-btn" onclick="pdLogout()" style="margin-top:14px">Sign Out</button>`;
  } else {
    body.innerHTML = `<div class="panel-empty-text" style="margin-bottom:14px;font-size:.82rem;color:var(--ink-muted)">Sign in to sync your bag &amp; wishlist.</div>
    <input id="acctName" class="footer-nl-in" placeholder="Your name" style="margin-bottom:10px;width:100%;border-radius:10px">
    <input id="acctEmail" class="footer-nl-in" placeholder="Your email" style="margin-bottom:14px;width:100%;border-radius:10px">
    <button class="cart-checkout-btn" onclick="pdSaveAccount()">Sign In</button>`;
  }
}
function pdSaveAccount() {
  const name = document.getElementById('acctName')?.value.trim();
  const email = document.getElementById('acctEmail')?.value.trim();
  if (!name || !email) { showToast('Please enter name and email'); return; }
  localStorage.setItem('accountProfile', JSON.stringify({name, email}));
  renderAccountPanel();
  showToast('Welcome, ' + name + '!', 'success');
}
function pdLogout() {
  localStorage.removeItem('accountProfile');
  renderAccountPanel();
  showToast('Signed out');
}

/* ── SEARCH ── */
function setupSearch() {
  const input = document.getElementById('srchIn');
  const drop  = document.getElementById('srchDrop');
  if (!input || !drop) return;
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    drop.classList.remove('open'); drop.innerHTML = '';
    if (!q) return;
    _searchResults = FALLBACK_PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)
    ).slice(0, 6);
    if (!_searchResults.length) return;
    drop.innerHTML = _searchResults.map((p, idx) => `
      <div class="srch-item" onclick="searchGoTo(${idx})">
        <img class="srch-item-img" src="${p.img}" alt="${p.name}">
        <div class="srch-item-info">
          <div class="srch-item-brand">${p.brand}</div>
          <div class="srch-item-name">${p.name}</div>
          <div class="srch-item-price">${fmt(p.price || 0)}</div>
        </div>
      </div>`).join('');
    drop.classList.add('open');
  });
  document.getElementById('srchClear')?.addEventListener('click', () => {
    input.value = ''; drop.classList.remove('open'); drop.innerHTML = '';
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.srch-wrap') && !e.target.closest('.srch-drop')) drop.classList.remove('open');
  });
}
function searchGoTo(idx) {
  const p = _searchResults[idx];
  if (p) { sessionStorage.setItem('viewProduct', JSON.stringify(p)); window.location.href = 'product.html?id=' + p.id; }
}

/* ── CURRENCY ── */
function setupCurrency() {
  const saved = safeJSON('currency', null);
  if (saved) {
    CURRENCY.sym = saved.symbol || '৳';
    CURRENCY.code = saved.code || 'BDT';
    CURRENCY.rate = saved.rate || 1;
    const symEl = document.getElementById('cvSym');
    const lblEl = document.getElementById('cvLabel');
    if (symEl) symEl.textContent = CURRENCY.sym;
    if (lblEl) lblEl.textContent = CURRENCY.code;
  }
  const trigger = document.getElementById('cvTrigger');
  const drop = document.getElementById('cvDrop');
  trigger?.addEventListener('click', e => { e.stopPropagation(); drop?.classList.toggle('open'); });
  document.addEventListener('click', () => drop?.classList.remove('open'));
  document.querySelectorAll('.cv-opt').forEach(btn => {
    btn.classList.toggle('selected', btn.dataset.cv === CURRENCY.code);
    btn.addEventListener('click', () => {
      CURRENCY.sym = btn.dataset.sym;
      CURRENCY.code = btn.dataset.cv;
      CURRENCY.rate = parseFloat(btn.dataset.rate);
      localStorage.setItem('currency', JSON.stringify({ code: CURRENCY.code, symbol: CURRENCY.sym, rate: CURRENCY.rate }));
      document.querySelectorAll('.cv-opt').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      document.getElementById('cvSym').textContent = CURRENCY.sym;
      document.getElementById('cvLabel').textContent = CURRENCY.code;
      drop?.classList.remove('open');
      renderProduct();
    });
  });
}

/* ── FOOTER ── */
function setupFooter() {
  const yr = document.getElementById('fyear');
  if (yr) yr.textContent = new Date().getFullYear();
  document.getElementById('nlBtn')?.addEventListener('click', () => {
    const val = document.getElementById('nlEmail')?.value.trim();
    if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) { showToast('Please enter a valid email'); return; }
    showToast('Subscribed! Check your email.', 'success');
    if (document.getElementById('nlEmail')) document.getElementById('nlEmail').value = '';
  });
}

/* ── HEADER ACTIONS ── */
function setupHeaderActions() {
  document.getElementById('acctBtn')?.addEventListener('click', () => { renderAccountPanel(); openUnifiedPanel('account'); });
  document.getElementById('wishlistBtn')?.addEventListener('click', () => { renderWishlistPanel(); openUnifiedPanel('wishlist'); });
  document.getElementById('cartBtn')?.addEventListener('click', () => { renderCartPanel(); openUnifiedPanel('bag'); });
  document.getElementById('notifBtn')?.addEventListener('click', () => {
    localStorage.setItem('notifsRead', 'true');
    renderNotifBadge();
    openUnifiedPanel('notif');
  });
  document.getElementById('overlay')?.addEventListener('click', closePanels);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closePanels(); });
}

/* ── STORAGE SYNC ── */
function setupStorageSync() {
  window.addEventListener('storage', e => {
    if (e.key === 'cart') { state.cart = loadCart(); renderBadges(); renderCartPanel(); refreshAddBtn(); }
    if (e.key === 'wishlist') { state.wishlist = safeJSON('wishlist', []).map(Number); renderBadges(); refreshWishBtns(); renderWishlistPanel(); }
  });
}

/* ══════════════════════════════════════════════
   REVIEWS SYSTEM
══════════════════════════════════════════════ */

/* Seeded reviewer names and review texts */
const SEED_NAMES = [
  'Rafiq H.', 'Ayesha T.', 'Tanvir M.', 'Nusrat K.', 'Sabbir R.',
  'Fahmida B.', 'Asif U.', 'Mithila S.', 'Imran C.', 'Priya D.',
  'Zahir F.', 'Ripa L.', 'Kamal N.', 'Sadia E.', 'Omar P.'
];
const SEED_TEXTS = [
  'Absolutely love this fragrance — the longevity is incredible, easily 8+ hours. Got so many compliments the first day I wore it.',
  'Arrived beautifully packaged and 100% authentic. The sillage is perfect, not overwhelming but noticeable in the best way.',
  'This has become my signature scent. Ordered twice already. Scentorium BD is now my go-to for authentic imports.',
  'The dry-down is where this really shines. Opens sharp but settles into something warm and smooth. Excellent value.',
  'Great for evening wear. Projection is strong for the first 3 hours then becomes a lovely skin scent. Very impressed.',
  'Was skeptical ordering online but the bottle and packaging are exactly as pictured. Smells divine, will definitely reorder.',
  'Perfect for gifting. My partner was thrilled. The fragrance itself is stunning — complex and long-lasting.',
  "I've tried many fragrances but this one stands out. The balance of notes is exceptional. 5 stars without hesitation.",
  "Received within 2 days, carefully wrapped. Authentic seal intact. The scent is even better in person than described.",
  "Outstanding performance for the price point. I wear this to work and the compliments don't stop. Highly recommend."
];

function getSeededReviews(product) {
  if (!product) return [];
  const id = product.id;
  const ratings = [5, 5, 4, 5, 5, 4, 5, 4, 5, 5, 4, 5, 5, 4, 5];
  const count = [4, 6, 5, 7, 5, 6, 4, 5, 6, 5][id % 10]; // 4–7 seeded reviews
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const reviews = [];
  for (let i = 0; i < count; i++) {
    const nameIdx  = (id * 3 + i * 7) % SEED_NAMES.length;
    const textIdx  = (id * 5 + i * 3) % SEED_TEXTS.length;
    const ratingIdx = (id + i * 2) % ratings.length;
    const day   = ((id + i * 13) % 28) + 1;
    const month = (id + i * 4) % 12;
    const year  = 2024 + (i % 2 === 0 ? 0 : 1);
    reviews.push({
      name: SEED_NAMES[nameIdx],
      rating: ratings[ratingIdx],
      text: SEED_TEXTS[textIdx],
      date: `${day} ${months[month]} ${year}`,
      verified: i % 3 !== 1,
      seeded: true
    });
  }
  return reviews;
}

function loadProductReviews() {
  if (!state.product) return [];
  const seeded = getSeededReviews(state.product);
  const userReviews = safeJSON(`reviews_${state.product.id}`, []);
  return [...seeded, ...userReviews];
}

function calcReviewStats(reviews) {
  if (!reviews.length) return { avg: 0, counts: [0,0,0,0,0] };
  const counts = [0,0,0,0,0];
  let sum = 0;
  reviews.forEach(r => {
    sum += r.rating;
    if (r.rating >= 1 && r.rating <= 5) counts[r.rating - 1]++;
  });
  return { avg: sum / reviews.length, counts };
}

function renderStarsStr(rating) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return '★'.repeat(full) + (half ? '☆' : '') + '☆'.repeat(empty);
}

function renderReviews() {
  const reviews = loadProductReviews();
  const stats   = calcReviewStats(reviews);
  const total   = reviews.length;

  // Update tab badge
  const badge = document.getElementById('tabReviewCount');
  if (badge) badge.textContent = total;

  // Update header rating to include user reviews
  const avgEl     = document.getElementById('pdRatingVal');
  const starsEl   = document.getElementById('pdStars');
  const countEl   = document.getElementById('pdReviewCt');
  if (avgEl && starsEl && countEl && total > 0) {
    const disp = stats.avg.toFixed(1);
    avgEl.textContent   = disp;
    starsEl.textContent = renderStarsStr(stats.avg);
    countEl.textContent = `(${total} reviews)`;
  }

  // Big score
  const bigScore  = document.getElementById('rvBigScore');
  const bigStars  = document.getElementById('rvBigStars');
  const bigCount  = document.getElementById('rvBigCount');
  if (bigScore) bigScore.textContent = stats.avg.toFixed(1);
  if (bigStars) bigStars.textContent = renderStarsStr(stats.avg);
  if (bigCount) bigCount.textContent = `${total} review${total !== 1 ? 's' : ''}`;

  // Bars (5→1)
  const barsEl = document.getElementById('rvBars');
  if (barsEl) {
    barsEl.innerHTML = [5,4,3,2,1].map(star => {
      const cnt = stats.counts[star - 1];
      const pct = total ? Math.round((cnt / total) * 100) : 0;
      return `
        <div class="rv-bar-row">
          <span class="rv-bar-lbl">${star}</span>
          <span style="color:#f59e0b;font-size:.75rem;">★</span>
          <div class="rv-bar-track"><div class="rv-bar-fill" style="width:${pct}%"></div></div>
          <span class="rv-bar-pct">${pct}%</span>
        </div>`;
    }).join('');
  }

  // Review list — show first 5 initially
  const listEl = document.getElementById('rvList');
  if (!listEl) return;

  const SHOW_INIT = 5;
  const sorted = [...reviews].reverse(); // newest first (user reviews first)

  function renderCards(items) {
    return items.map(r => `
      <div class="rv-card">
        <div class="rv-card-head">
          <div class="rv-card-meta">
            <span class="rv-card-name">${r.name}</span>
            <span class="rv-card-date">${r.date}</span>
          </div>
          <span class="rv-card-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span>
        </div>
        <div class="rv-card-body">${r.text}</div>
        ${r.verified ? `<div class="rv-verified-badge">✓ Verified Purchase</div>` : ''}
      </div>`).join('');
  }

  listEl.innerHTML = renderCards(sorted.slice(0, SHOW_INIT));

  // Load more button
  const existing = document.getElementById('rvLoadMore');
  if (existing) existing.remove();
  if (sorted.length > SHOW_INIT) {
    const btn = document.createElement('button');
    btn.className = 'rv-load-more';
    btn.id = 'rvLoadMore';
    btn.textContent = `Show all ${sorted.length} reviews`;
    btn.onclick = () => { listEl.innerHTML = renderCards(sorted); btn.remove(); };
    listEl.after(btn);
  }
}

/* Star picker interaction */
function setupStarPicker() {
  const wrap = document.getElementById('rvStarPick');
  if (!wrap) return;
  const stars = wrap.querySelectorAll('.rv-star-btn');
  stars.forEach(star => {
    star.addEventListener('mouseenter', () => {
      const v = Number(star.dataset.v);
      stars.forEach(s => s.classList.toggle('lit', Number(s.dataset.v) <= v));
    });
    star.addEventListener('click', () => {
      const v = Number(star.dataset.v);
      wrap.dataset.rating = v;
      stars.forEach(s => s.classList.toggle('lit', Number(s.dataset.v) <= v));
    });
  });
  wrap.addEventListener('mouseleave', () => {
    const cur = Number(wrap.dataset.rating);
    stars.forEach(s => s.classList.toggle('lit', Number(s.dataset.v) <= cur));
  });
}

function submitReview() {
  if (!state.product) return;

  // Validate
  const name   = (document.getElementById('rvName')?.value || '').trim();
  const rating = Number(document.getElementById('rvStarPick')?.dataset.rating || 0);
  const text   = (document.getElementById('rvText')?.value || '').trim();
  const verified = document.getElementById('rvVerified')?.checked || false;

  let ok = true;
  const nameErr   = document.getElementById('rvNameErr');
  const ratingErr = document.getElementById('rvRatingErr');
  const textErr   = document.getElementById('rvTextErr');

  if (nameErr)   nameErr.textContent   = '';
  if (ratingErr) ratingErr.textContent = '';
  if (textErr)   textErr.textContent   = '';
  document.getElementById('rvName')?.classList.remove('error');
  document.getElementById('rvText')?.classList.remove('error');

  if (!name) {
    if (nameErr) nameErr.textContent = 'Please enter your name.';
    document.getElementById('rvName')?.classList.add('error');
    ok = false;
  }
  if (rating === 0) {
    if (ratingErr) ratingErr.textContent = 'Please select a star rating.';
    ok = false;
  }
  if (!text || text.length < 20) {
    if (textErr) textErr.textContent = 'Review must be at least 20 characters.';
    document.getElementById('rvText')?.classList.add('error');
    ok = false;
  }
  if (!ok) return;

  // Save
  const now    = new Date();
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const review = {
    name,
    rating,
    text,
    verified,
    date: `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`,
    seeded: false
  };

  const existing = safeJSON(`reviews_${state.product.id}`, []);
  existing.push(review);
  localStorage.setItem(`reviews_${state.product.id}`, JSON.stringify(existing));

  // Reset form
  document.getElementById('rvName').value    = '';
  document.getElementById('rvText').value    = '';
  document.getElementById('rvVerified').checked = false;
  const wrap = document.getElementById('rvStarPick');
  if (wrap) {
    wrap.dataset.rating = '0';
    wrap.querySelectorAll('.rv-star-btn').forEach(s => s.classList.remove('lit'));
  }

  renderReviews();
  showToast('Review submitted — thank you!', 'success');

  // Scroll to their new review
  setTimeout(() => {
    document.getElementById('rvList')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 200);
}

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  /* 1. Try sessionStorage first */
  const raw = sessionStorage.getItem('viewProduct');
  if (raw) { try { state.product = JSON.parse(raw); } catch {} }

  /* 2. Fallback: URL id + fallback list */
  if (!state.product) {
    const urlId = parseInt(new URLSearchParams(location.search).get('id') || '0', 10);
    state.product = FALLBACK_PRODUCTS.find(p => p.id === urlId) || null;
  }

  const pdMain = document.getElementById('pdMain');
  const pdNotFound = document.getElementById('pdNotFound');

  if (!state.product) {
    if (pdNotFound) pdNotFound.style.display = 'block';
    if (pdMain) pdMain.style.display = 'none';
  } else {
    renderProduct();
    renderRelated();
    renderReviews();
    setupStarPicker();
  }

  setupHeaderActions();
  setupCurrency();
  setupSearch();
  setupFooter();
  setupStorageSync();
  renderBadges();
  renderNotifBadge();
  renderCartPanel();
  renderWishlistPanel();
  renderAccountPanel();
});
