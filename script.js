/* ════════════════════════════════════════════════
   SCENTORIUM BD — HOME PAGE JS
════════════════════════════════════════════════ */

/* ── DATA ── */
const CURRENCY = { sym:'৳', code:'BDT', rate:1 };

const PRODUCTS = [
  { id:1,  brand:'Dior',  name:"Sauvage Eau de Parfum",  desc:'Bold, fresh, raw woods',  priceBDT:8500,  badge:'Best Seller', icon:'✦', cat:'him', img:'photos/0051be7d-a23b-447c-a99e-7e6f0aace1de_613x.progressive.webp' },
  { id:2,  brand:'Dior',  name:"Sauvage Elixir",  desc:'Rich spices & smoky amber',  priceBDT:11200,  badge:'New', icon:'◈', cat:'him', img:'photos/0051be7d-a23b-447c-a99e-7e6f0aace1de_613x.progressive.webp' },
  { id:3,  brand:'Tom Ford',  name:"Black Orchid",  desc:'Luxurious, dark, sensual',  priceBDT:14200,  badge:'Niche', icon:'◇', cat:'niche', img:'photos/035420c1-f24c-4bdb-9df7-3d79fd33e6b0_00be003d-28bb-4147-a112-ad67d1ff1236_613x.progressive.webp' },
  { id:4,  brand:'Tom Ford',  name:"Beau de Jour",  desc:'Lavender, herbs, woody musk',  priceBDT:12900,  badge:'', icon:'✧', cat:'him', img:'photos/06284794-f695-4292-aa0d-877fb21b8f22_af76eea4-80e0-4040-a86b-d7a0ada96d6f_613x.progressive.webp' },
  { id:5,  brand:'Armani',  name:"Code Parfum",  desc:'Tonka, violet, tobacco',  priceBDT:9400,  badge:'', icon:'◆', cat:'him', img:'photos/07ea68b1-f13e-46d8-a2f8-54b75622a3c6_8a04eae7-246a-48af-a6f2-ce56daed83e9_613x.progressive.webp' },
  { id:6,  brand:'YSL',  name:"L'Homme Le Parfum",  desc:'Ginger, basil & cedar',  priceBDT:10500,  badge:'', icon:'◉', cat:'him', img:'photos/0c98b391-bf8e-46d3-88ec-134d68d04b89_40a7d976-9a96-4ff1-be5b-bc36c1d07e5e_613x.progressive.webp' },
  { id:7,  brand:'Viktor & Rolf',  name:"Spicebomb",  desc:'Cayenne, cinnamon & tobacco',  priceBDT:7800,  badge:'Sale', icon:'✦', cat:'him', origBDT:10200, img:'photos/0f0fd74e-4ac9-44d2-97e1-667d8f7de08c_d036cbb8-38a4-4402-8cec-6e77f33a77ed_613x.progressive.webp' },
  { id:8,  brand:'Versace',  name:"Eros Energy EDP",  desc:'Energetic citrus & woods',  priceBDT:6800,  badge:'Sale', icon:'◈', cat:'him', origBDT:9000, img:'photos/1111968_613x.progressive.webp' },
  { id:9,  brand:'Rasasi',  name:"Hawas Ice",  desc:'Cool aquatic & fresh woods',  priceBDT:3200,  badge:'Sale', icon:'◇', cat:'him', origBDT:4500, img:'photos/1112170_613x.progressive.webp' },
  { id:10, brand:'Amouage',  name:"Interlude Black Iris",  desc:'Iris, oud & smoky amber',  priceBDT:22500,  badge:'Premium', icon:'✧', cat:'niche', img:'photos/1289372_613x.progressive.webp' },
  { id:11, brand:'Kilian',  name:"Angels' Share",  desc:'Cognac, cinnamon & vanilla',  priceBDT:28000,  badge:'Niche', icon:'◆', cat:'niche', img:'photos/1289377_613x.progressive.webp' },
  { id:12, brand:'Byredo',  name:"Bal d'Afrique",  desc:'Bergamot, violet, neroli',  priceBDT:18500,  badge:'', icon:'◉', cat:'niche', img:'photos/15485439-d441-4de6-8621-04c0d3ed8638_28172e54-c79a-4d38-8058-a4f212cb0ca1_613x.progressive.webp' },
  { id:13, brand:'Ariana Grande',  name:"Cloud EDP",  desc:'Juicy coconut & praline musk',  priceBDT:4200,  badge:'Sale', icon:'✦', cat:'her', origBDT:5800, img:'photos/17156895-4edc-4001-b4b5-dd6f8216b677_613x.progressive.webp' },
  { id:14, brand:'Carolina Herrera',  name:"Good Girl",  desc:'Jasmine, tonka & cacao',  priceBDT:9200,  badge:'Sale', icon:'◈', cat:'her', origBDT:12000, img:'photos/1b6085f4-cbc5-41b8-83de-97c9e8b12bfc_613x.progressive.webp' },
  { id:15, brand:'Chanel',  name:"Coco Mademoiselle",  desc:'Rose, jasmine, patchouli',  priceBDT:10500,  badge:'', icon:'✦', cat:'her', img:'photos/1dc4d109-6944-427e-b7ab-b615f26a9801_19a1621c-0f2b-4ea7-8524-b44a0d500ea5_613x.progressive.webp' },
  { id:16, brand:'Creed',  name:"Aventus",  desc:'Pineapple, birch & musk',  priceBDT:32000,  badge:'Premium', icon:'◇', cat:'niche', img:'photos/1ea4def3-17b0-4c35-8177-81ac04788c90_613x.progressive.webp' },
  { id:17, brand:'Guerlain',  name:"Mon Guerlain",  desc:'Lavender, almond, vanilla',  priceBDT:8800,  badge:'New', icon:'◆', cat:'her', img:'photos/20c44979-8db2-441a-8b87-fe95fc061c4e_77a52d15-42a8-470f-adc3-08caf90cb04e_613x.progressive.webp' },
  { id:18, brand:'Lancôme',  name:"La Vie Est Belle",  desc:'Iris, praline & sweet musk',  priceBDT:9800,  badge:'', icon:'◉', cat:'her', img:'photos/22bf3fe9-4d5d-40ee-9414-88e2929e3b4b_f1c84fe7-0c6a-4a08-9a80-c9a5d43e86c1_613x.progressive.webp' },
  { id:19, brand:'Prada',  name:"L'Homme EDP",  desc:'Iris, amber & cedarwood',  priceBDT:8900,  badge:'', icon:'✧', cat:'him', img:'photos/237d62e1-86e2-47ef-887b-3d9ccde9876e_909545d7-e0d7-4978-badf-e342de135904_613x.progressive.webp' },
  { id:20, brand:'Parfums de Marly',  name:"Layton",  desc:'Apple, lavender & vanilla',  priceBDT:15200,  badge:'Premium', icon:'◈', cat:'niche', img:'photos/26ceef70-1a5c-497c-90ec-edc601855a86_613x.progressive.webp' },
];

/* ════════════════════════
   UTILS
════════════════════════ */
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

function scrollToSection(selector) {
  const el = document.querySelector(selector);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ════════════════════════
   CART & WISHLIST STATE
════════════════════════ */
function loadCart() {
  const raw = safeJSON('cart', []);
  if (!Array.isArray(raw)) return [];
  return raw.filter(i => i && Number(i.id) > 0 && Number(i.quantity || i.qty || 0) > 0)
    .map(i => ({
      id:       Number(i.id),
      quantity: Math.max(1, Math.floor(Number(i.quantity || i.qty) || 1)),
      name:     i.name  || '',
      brand:    i.brand || '',
      desc:     i.desc  || '',
      price:    Number(i.price || i.priceBDT || 0),
      img:      i.img   || i.image || ''
    }));
}

function saveCart(items) {
  localStorage.setItem('cart', JSON.stringify(
    items.filter(i => i && i.id && i.quantity > 0)
  ));
}

function loadWishlist() {
  const raw = safeJSON('wishlist', []);
  if (Array.isArray(raw)) return raw.map(Number).filter(n => Number.isFinite(n) && n > 0);
  return [];
}

function saveWishlist(list) {
  localStorage.setItem('wishlist', JSON.stringify(list));
}

const state = {
  cart: loadCart(),
  wishlist: loadWishlist()
};

/* ════════════════════════
   BADGES
════════════════════════ */
function renderBadges() {
  const wishBadge = document.getElementById('wishBadge');
  const cartBadge = document.getElementById('cartBadge');
  if (wishBadge) {
    wishBadge.textContent = state.wishlist.length;
    wishBadge.classList.toggle('visible', state.wishlist.length > 0);
  }
  if (cartBadge) {
    const total = state.cart.reduce((s, c) => s + c.quantity, 0);
    cartBadge.textContent = total;
    cartBadge.classList.toggle('visible', total > 0);
  }

  const twc = document.getElementById('tabWishCount');
  const tbc = document.getElementById('tabBagCount');
  if (twc) twc.textContent = state.wishlist.length;
  if (tbc) tbc.textContent = state.cart.reduce((s,c) => s + c.quantity, 0);
}

/* ════════════════════════
   CART ACTIONS
════════════════════════ */
function addToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const ex = state.cart.find(c => c.id === id);
  if (ex) {
    ex.quantity += 1;
  } else {
    state.cart.push({
      id: p.id, quantity: 1,
      name: p.name, brand: p.brand, desc: p.desc,
      price: p.priceBDT, img: p.img
    });
  }
  saveCart(state.cart);
  showToast(`${p.name} added to bag`, 'success');
  renderBadges();
  renderCartPanel();
  refreshCardStates();
}

function changeQty(id, delta) {
  const item = state.cart.find(c => c.id === id);
  if (!item) return;
  item.quantity = Math.max(1, item.quantity + delta);
  saveCart(state.cart);
  renderCartPanel();
  renderBadges();
}

function removeFromCart(id) {
  state.cart = state.cart.filter(c => c.id !== id);
  saveCart(state.cart);
  renderCartPanel();
  renderBadges();
  refreshCardStates();
}

/* ════════════════════════
   WISHLIST ACTIONS
════════════════════════ */
function toggleWishlist(id) {
  const idx = state.wishlist.indexOf(id);
  if (idx === -1) {
    state.wishlist.push(id);
    showToast('Added to wishlist', 'wish');
  } else {
    state.wishlist.splice(idx, 1);
    showToast('Removed from wishlist', 'remove');
  }
  saveWishlist(state.wishlist);
  // Store full product data for cross-page wishlist display
  const wishData = safeJSON('_wishData', {});
  state.wishlist.forEach(wid => {
    const wp = PRODUCTS.find(x => x.id === wid);
    if (wp) wishData[wid] = { id: wp.id, name: wp.name, brand: wp.brand, price: wp.priceBDT, img: wp.img, desc: wp.desc };
  });
  // Remove deselected items from wishData
  Object.keys(wishData).forEach(k => {
    if (!state.wishlist.includes(Number(k))) delete wishData[k];
  });
  localStorage.setItem('_wishData', JSON.stringify(wishData));
  renderBadges();
  renderWishlistPanel();
  refreshCardStates();
}

/* ════════════════════════
   PANELS
════════════════════════ */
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
  else if (tab === 'notif')    renderNotificationsPanel();
}

function closePanels() {
  document.getElementById('overlay')?.classList.remove('show');
  document.getElementById('unifiedPanel')?.classList.remove('open');
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('open'));
  document.body.style.overflow = '';
}


function renderCartPanel() {
  const body = document.getElementById('upanelBody');
  const footer = document.getElementById('cartFooter');
  const totalEl = document.getElementById('cartTotal');
  if (!body) return;

  if (!state.cart.length) {
    body.innerHTML = `<div class="panel-empty">
      <div class="panel-empty-icon"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg></div>
      <p class="panel-empty-text">Your bag is empty.<br>Discover our collection.</p>
    </div>`;
    if (footer) footer.style.display = 'none';
    return;
  }

  body.innerHTML = `<div class="cart-items">${state.cart.map(c => `
    <div class="cart-item">
      <div class="cart-item-icon"><img src="${c.img}" alt="${c.name}" onerror="this.style.background='rgba(10,186,181,.08)'"></div>
      <div class="cart-item-info">
        <div class="cart-item-brand">${c.brand}</div>
        <div class="cart-item-name">${c.name}</div>
        <div class="cart-qty-row">
          <button class="cart-qty-btn" onclick="changeQty(${c.id},-1)">−</button>
          <span class="cart-qty-num">${c.quantity}</span>
          <button class="cart-qty-btn" onclick="changeQty(${c.id},1)">+</button>
        </div>
      </div>
      <span class="cart-item-price">${fmt(c.price * c.quantity)}</span>
      <button class="cart-item-remove" onclick="removeFromCart(${c.id})">✕</button>
    </div>`).join('')}</div>`;

  const total = state.cart.reduce((s, c) => s + c.price * c.quantity, 0);
  if (totalEl) totalEl.textContent = fmt(total);
  if (footer) footer.style.display = 'block';
}

function renderWishlistPanel() {
  const body = document.getElementById('upanelBody');
  if (!body) return;

  // Gather wishlist items: first try local PRODUCTS, then _wishData for items from catalog
  const wishData = safeJSON('_wishData', {});
  const items = state.wishlist.map(wid => {
    const local = PRODUCTS.find(x => x.id === wid);
    if (local) return { id: local.id, name: local.name, brand: local.brand, price: local.priceBDT, img: local.img };
    const stored = wishData[wid];
    if (stored) return stored;
    return null;
  }).filter(Boolean);

  if (!items.length) {
    body.innerHTML = `<div class="panel-empty">
      <div class="panel-empty-icon"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></div>
      <p class="panel-empty-text">Your wishlist is empty.</p>
    </div>`;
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
      <button class="wish-add-btn" onclick="addToCartById(${p.id});renderWishlistPanel()">Add to Bag</button>
      <button class="wish-remove-btn" onclick="toggleWishlist(${p.id})">✕</button>
    </div>`).join('')}</div>`;
}

function addToCartById(id) {
  const local = PRODUCTS.find(x => x.id === id);
  if (local) { addToCart(id); return; }
  // Item from catalog/product page — look up stored wishData by ID
  const wishData = safeJSON('_wishData', {});
  const stored = wishData[id];
  if (!stored) return;
  const ex = state.cart.find(c => c.id === id);
  if (ex) { ex.quantity += 1; } else {
    state.cart.push({ id: Number(id), quantity: 1, name: stored.name || '', brand: stored.brand || '', desc: stored.desc || '', price: Number(stored.price || 0), img: stored.img || '' });
  }
  saveCart(state.cart);
  showToast(`${stored.name || 'Item'} added to bag`, 'success');
  renderBadges();
  renderCartPanel();
}

/* ════════════════════════
   NOTIFICATIONS PANEL
════════════════════════ */
const HOME_NOTIFS = [
  {title:'🎉 Welcome to Scentorium BD!', body:'Discover over 360 authentic luxury fragrances curated just for you.', unread:true},
  {title:'💸 Flash Sale Live Now', body:'Up to 30% off on selected designer & niche fragrances. Limited time!', unread:true},
  {title:'📦 Free Shipping Unlocked', body:'Orders above BDT 3,000 now ship free nationwide across Bangladesh.', unread:true},
  {title:'🎁 Gift Wrapping Available', body:'Every order ships in premium gift-ready packaging at no extra cost.', unread:false},
  {title:'⭐ Leave a Review, Get 20% Off', body:'Share your experience and earn an exclusive discount on your next order.', unread:false},
];

function renderNotifBadge() {
  const badge = document.getElementById('notifBadge');
  if (!badge) return;
  const read = localStorage.getItem('notifsRead') === 'true';
  const unread = read ? 0 : HOME_NOTIFS.filter(n => n.unread).length;
  badge.textContent = unread;
  badge.classList.toggle('visible', unread > 0);
}

function renderNotificationsPanel() {
  const body = document.getElementById('upanelBody');
  if (!body) return;
  const read = localStorage.getItem('notifsRead') === 'true';
  body.innerHTML = HOME_NOTIFS.map(n => {
    const isUnread = !read && n.unread;
    return `<div class="notif-item${isUnread ? ' unread' : ''}"><div class="notif-item-title">${isUnread ? '<span class="notif-dot"></span>' : ''}${n.title}</div><div class="notif-item-body">${n.body}</div></div>`;
  }).join('');
}

/* ════════════════════════
   ACCOUNT PANEL
════════════════════════ */
function renderAccountPanel() {
  const body = document.getElementById('upanelBody');
  if (!body) return;
  const profile = safeJSON('accountProfile', null);
  if (profile?.name) {
    body.innerHTML = `<div class="notif-item"><div class="notif-item-title">Signed In</div><div class="notif-item-body"><strong>${profile.name}</strong><br>${profile.email}</div></div><button class="cart-checkout-btn" onclick="logoutAccount()" style="margin-top:14px">Sign Out</button>`;
  } else {
    body.innerHTML = `<div class="panel-empty-text" style="margin-bottom:14px;font-size:.82rem;color:var(--ink-muted)">Sign in to sync your bag &amp; wishlist.</div>
    <input id="acctName" class="footer-nl-in" placeholder="Your name" style="margin-bottom:10px;width:100%;border-radius:10px">
    <input id="acctEmail" class="footer-nl-in" placeholder="Your email" style="margin-bottom:14px;width:100%;border-radius:10px">
    <button class="cart-checkout-btn" onclick="saveAccount()">Sign In</button>`;
  }
}

function saveAccount() {
  const name = document.getElementById('acctName')?.value.trim();
  const email = document.getElementById('acctEmail')?.value.trim();
  if (!name || !email) { showToast('Please enter name and email'); return; }
  localStorage.setItem('accountProfile', JSON.stringify({name, email}));
  renderAccountPanel();
  showToast('Welcome, ' + name + '!', 'success');
}

function logoutAccount() {
  localStorage.removeItem('accountProfile');
  renderAccountPanel();
  showToast('Signed out');
}

/* ════════════════════════
   HEADER ACTIONS
════════════════════════ */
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

/* ════════════════════════
   CURRENCY
════════════════════════ */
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
    document.querySelectorAll('.cv-opt').forEach(btn => {
      btn.classList.toggle('selected', btn.dataset.cv === CURRENCY.code);
    });
  }

  const trigger = document.getElementById('cvTrigger');
  const drop = document.getElementById('cvDrop');
  trigger?.addEventListener('click', e => { e.stopPropagation(); drop?.classList.toggle('open'); });
  document.addEventListener('click', () => drop?.classList.remove('open'));

  document.querySelectorAll('.cv-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      CURRENCY.sym = btn.dataset.sym;
      CURRENCY.code = btn.dataset.cv;
      CURRENCY.rate = parseFloat(btn.dataset.rate);
      localStorage.setItem('currency', JSON.stringify({ code: CURRENCY.code, symbol: CURRENCY.sym, rate: CURRENCY.rate }));
      document.querySelectorAll('.cv-opt').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      const symEl = document.getElementById('cvSym');
      const lblEl = document.getElementById('cvLabel');
      if (symEl) symEl.textContent = CURRENCY.sym;
      if (lblEl) lblEl.textContent = CURRENCY.code;
      drop?.classList.remove('open');
      renderAllPrices();
    });
  });
}

function renderAllPrices() {
  // Re-render all carousels/grids whose prices are embedded at render time
  renderMostWanted();
  renderFlash();
  renderDeals();
  renderGiftGrid();
  renderTrending();
  // Update any standalone [data-price] elements
  document.querySelectorAll('[data-price]').forEach(el => {
    el.textContent = fmt(Number(el.dataset.price));
  });
  // Update panels
  renderCartPanel();
  renderWishlistPanel();
}

/* ════════════════════════
   SEARCH
════════════════════════ */
function setupSearch() {
  const input = document.getElementById('srchIn');
  const drop = document.getElementById('srchDrop');
  const clear = document.getElementById('srchClear');
  if (!input || !drop) return;

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { drop.classList.remove('open'); drop.innerHTML = ''; return; }
    const results = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)
    ).slice(0, 6);
    if (!results.length) { drop.classList.remove('open'); drop.innerHTML = ''; return; }
    drop.innerHTML = results.map(p => `
      <div class="srch-item" onclick="addToCart(${p.id});document.getElementById('srchIn').value='';document.getElementById('srchDrop').classList.remove('open')">
        <img class="srch-item-img" src="${p.img}" alt="${p.name}">
        <div class="srch-item-info">
          <div class="srch-item-brand">${p.brand}</div>
          <div class="srch-item-name">${p.name}</div>
          <div class="srch-item-price">${fmt(p.priceBDT)}</div>
        </div>
      </div>`).join('');
    drop.classList.add('open');
  });

  clear?.addEventListener('click', () => {
    input.value = '';
    drop.classList.remove('open');
    drop.innerHTML = '';
    input.focus();
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.srch-wrap') && !e.target.closest('.srch-drop')) {
      drop.classList.remove('open');
    }
  });
}

/* ════════════════════════
   PRODUCT CARDS HELPERS
════════════════════════ */
function refreshCardStates() {
  document.querySelectorAll('[data-pid]').forEach(card => {
    const id = Number(card.dataset.pid);
    const wished = state.wishlist.includes(id);
    const inCart = state.cart.some(c => c.id === id);
    const wishBtn = card.querySelector('.pcard-wish');
    const addBtn = card.querySelector('.pcard-add');
    if (wishBtn) {
      wishBtn.classList.toggle('wished', wished);
      const svg = wishBtn.querySelector('svg');
      if (svg) svg.setAttribute('fill', wished ? '#f43f5e' : 'none');
    }
    if (addBtn) {
      addBtn.classList.toggle('added', inCart);
      addBtn.textContent = inCart ? '✓ In Bag' : 'Add to Bag';
    }
  });
}

/* Standard pcard — used for Most Wanted, Trending */
function goToProduct(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (p) sessionStorage.setItem('viewProduct', JSON.stringify({
    id: p.id, brand: p.brand, name: p.name, desc: p.desc,
    price: p.priceBDT, orig: p.origBDT || 0, badge: p.badge || '',
    gender: p.cat || 'unisex', type: p.type || 'designer',
    notes: p.notes || 'woody', inStock: true, img: p.img
  }));
  window.location.href = 'product.html?id=' + id;
}

function makeCard(p) {
  const wished = state.wishlist.includes(p.id);
  const inCart = state.cart.some(c => c.id === p.id);
  const disc = p.origBDT > 0 ? Math.round((1 - p.priceBDT / p.origBDT) * 100) : 0;
  const badgeClass = (p.badge || '').toLowerCase() === 'sale' ? ' sale' : '';
  const badgeHtml = p.badge ? `<span class="pcard-badge${badgeClass}">${p.badge}</span>` : '';
  return `<div class="pcard" data-pid="${p.id}" onclick="goToProduct(${p.id})" style="cursor:pointer">
    <div class="pcard-img-wrap">
      <img src="${p.img}" alt="${p.brand} ${p.name}" loading="lazy">
      ${badgeHtml}
      <button class="pcard-wish${wished ? ' wished' : ''}" onclick="event.stopPropagation();toggleWishlist(${p.id})" title="Wishlist">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="${wished ? '#f43f5e' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      </button>
    </div>
    <div class="pcard-body">
      <div class="pcard-brand">${p.brand}</div>
      <div class="pcard-name">${p.name}</div>
      <div class="pcard-desc">${p.desc}</div>
      <div class="pcard-price-row">
        <span class="pprice">${fmt(p.priceBDT)}</span>
        ${p.origBDT > 0 ? `<span class="pcard-orig">${fmt(p.origBDT)}</span>` : ''}
      </div>
      <button class="pcard-add${inCart ? ' added' : ''}" onclick="event.stopPropagation();addToCart(${p.id})">${inCart ? '✓ In Bag' : 'Add to Bag'}</button>
    </div>
  </div>`;
}

/* Flash pcard — same inner structure, different outer class */
function makeFlashCard(p) {
  const wished = state.wishlist.includes(p.id);
  const inCart = state.cart.some(c => c.id === p.id);
  const disc = p.origBDT > 0 ? Math.round((1 - p.priceBDT / p.origBDT) * 100) : 0;
  return `<div class="flash-pcard" data-pid="${p.id}" onclick="goToProduct(${p.id})" style="cursor:pointer">
    <div class="pcard-img-wrap">
      <img src="${p.img}" alt="${p.brand} ${p.name}" loading="lazy">
      ${p.badge ? `<span class="pcard-badge sale">${p.badge}</span>` : ''}
      <button class="pcard-wish${wished ? ' wished' : ''}" onclick="event.stopPropagation();toggleWishlist(${p.id})" title="Wishlist">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="${wished ? '#f43f5e' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      </button>
    </div>
    <div class="pcard-body">
      <div class="pcard-brand">${p.brand}</div>
      <div class="pcard-name">${p.name}</div>
      <div class="pcard-price-row">
        <span class="pprice">${fmt(p.priceBDT)}</span>
        ${p.origBDT > 0 ? `<span class="pcard-orig">${fmt(p.origBDT)}</span>` : ''}
      </div>
      ${disc > 0 ? `<div class="flash-stock-bar"><div class="flash-stock-fill" style="width:${40+Math.random()*50|0}%"></div></div><div class="flash-stock-text">-${disc}% off · Limited stock</div>` : ''}
      <button class="pcard-add${inCart ? ' added' : ''}" onclick="event.stopPropagation();addToCart(${p.id})">${inCart ? '✓ In Bag' : 'Add to Bag'}</button>
    </div>
  </div>`;
}

/* Deal card */
function makeDealCard(p) {
  const disc = p.origBDT > 0 ? Math.round((1 - p.priceBDT / p.origBDT) * 100) : 0;
  return `<div class="deal-card" data-pid="${p.id}" onclick="goToProduct(${p.id})" style="cursor:pointer">
    <div class="deal-card-img">
      <img src="${p.img}" alt="${p.brand} ${p.name}" loading="lazy" style="width:100%;height:100%;object-fit:cover;">
      ${disc > 0 ? `<span class="deal-discount-badge">-${disc}%</span>` : ''}
    </div>
    <div class="deal-body">
      <div class="deal-brand">${p.brand}</div>
      <div class="deal-name">${p.name}</div>
      <div class="deal-prices">
        <span class="deal-now">${fmt(p.priceBDT)}</span>
        ${p.origBDT > 0 ? `<span class="deal-was">${fmt(p.origBDT)}</span><span class="deal-save">Save ${fmt(p.origBDT - p.priceBDT)}</span>` : ''}
      </div>
    </div>
  </div>`;
}

/* ════════════════════════
   CATEGORIES
════════════════════════ */
function renderCategories() {
  const grid = document.getElementById('catGrid');
  if (!grid) return;
  const cats = [
    { label:'For Him',   q:'gender=him',    img: PRODUCTS.find(p=>p.cat==='him')?.img },
    { label:'For Her',   q:'gender=her',    img: PRODUCTS.find(p=>p.cat==='her')?.img },
    { label:'Unisex',    q:'gender=unisex', img: PRODUCTS[11]?.img },
    { label:'Niche',     q:'type=niche',    img: PRODUCTS.find(p=>p.cat==='niche')?.img },
    { label:'Designer',  q:'type=designer', img: PRODUCTS[4]?.img },
    { label:'On Sale',   q:'badge=sale',    img: PRODUCTS.find(p=>p.badge==='Sale')?.img },
  ];
  grid.innerHTML = cats.map(c => `
    <a href="catalog.html?${c.q}" class="cat-card">
      <div class="cat-img-wrap">
        ${c.img ? `<img src="${c.img}" alt="${c.label}" loading="lazy">` : ''}
      </div>
      <div class="cat-name">${c.label}</div>
    </a>`).join('');
}

/* ════════════════════════
   BRAND MARQUEE
════════════════════════ */
function renderBrandMarquee() {
  const track = document.getElementById('blmTrack');
  if (!track) return;
  const brands = ['Dior','Chanel','Tom Ford','Guerlain','Versace','Prada','Armani','YSL','Kilian','Amouage','Byredo','Creed','Rasasi','Viktor & Rolf','Hermès','Lancôme','Givenchy','Burberry','Parfums de Marly','Maison Margiela'];
  const html = brands.map(b => `<a href="catalog.html?brand=${encodeURIComponent(b)}" class="blm-item"><span class="blm-fb">${b}</span></a>`).join('');
  track.innerHTML = html + html;
}

/* ════════════════════════
   MOST WANTED CAROUSEL
   Page-based: mw-page grid of 5 per page
════════════════════════ */
let mwPage = 0;
const MW_ITEMS = PRODUCTS.filter(p => ['Best Seller','New','Niche','Premium'].includes(p.badge) || p.priceBDT >= 10000);
const MW_PER_PAGE = 5;

function renderMostWanted() {
  const slider = document.getElementById('mwSlider');
  const dots = document.getElementById('mwDots');
  if (!slider) return;
  const pages = Math.ceil(MW_ITEMS.length / MW_PER_PAGE);
  let html = '';
  for (let pg = 0; pg < pages; pg++) {
    const items = MW_ITEMS.slice(pg * MW_PER_PAGE, (pg + 1) * MW_PER_PAGE);
    html += `<div class="mw-page">${items.map(makeCard).join('')}</div>`;
  }
  slider.innerHTML = html;
  mwPage = 0;
  updateMwPos();
  if (dots) {
    dots.innerHTML = Array.from({length: pages}, (_, i) =>
      `<button class="mw-dot${i===0?' active':''}" onclick="mwGoTo(${i})"></button>`).join('');
  }
}

function updateMwPos() {
  const slider = document.getElementById('mwSlider');
  const outer = document.querySelector('.mw-carousel-outer');
  if (!slider || !outer) return;
  slider.style.transform = `translateX(-${mwPage * outer.offsetWidth}px)`;
  document.querySelectorAll('#mwDots .mw-dot').forEach((d, i) =>
    d.classList.toggle('active', i === mwPage));
}

function mwNav(dir) {
  const pages = Math.ceil(MW_ITEMS.length / MW_PER_PAGE);
  mwPage = Math.max(0, Math.min(pages - 1, mwPage + dir));
  updateMwPos();
}

function mwGoTo(i) { mwPage = i; updateMwPos(); }

/* ════════════════════════
   FLASH SALE CAROUSEL
   Page-based: flash-page grid of 5 per page
════════════════════════ */
let flashPage = 0;
const FLASH_ITEMS = PRODUCTS.filter(p => p.badge === 'Sale' || p.origBDT > 0);
const FLASH_PER_PAGE = 5;

function renderFlash() {
  const slider = document.getElementById('flashSlider');
  const dots = document.getElementById('flashDots');
  if (!slider) return;
  const pages = Math.ceil(FLASH_ITEMS.length / FLASH_PER_PAGE);
  let html = '';
  for (let pg = 0; pg < pages; pg++) {
    const items = FLASH_ITEMS.slice(pg * FLASH_PER_PAGE, (pg + 1) * FLASH_PER_PAGE);
    html += `<div class="flash-page">${items.map(makeFlashCard).join('')}</div>`;
  }
  slider.innerHTML = html;
  flashPage = 0;
  updateFlashPos();
  if (dots) {
    dots.innerHTML = Array.from({length: pages}, (_, i) =>
      `<button class="mw-dot${i===0?' active':''}" onclick="flashGoTo(${i})"></button>`).join('');
  }
}

function updateFlashPos() {
  const slider = document.getElementById('flashSlider');
  const outer = document.querySelector('.flash-carousel-outer');
  if (!slider || !outer) return;
  slider.style.transform = `translateX(-${flashPage * outer.offsetWidth}px)`;
  document.querySelectorAll('#flashDots .mw-dot').forEach((d, i) =>
    d.classList.toggle('active', i === flashPage));
}

function flashNav(dir) {
  const pages = Math.ceil(FLASH_ITEMS.length / FLASH_PER_PAGE);
  flashPage = Math.max(0, Math.min(pages - 1, flashPage + dir));
  updateFlashPos();
}

function flashGoTo(i) { flashPage = i; updateFlashPos(); }

/* ════════════════════════
   DEALS CAROUSEL
   Page-based: deals-page grid of 5 per page
════════════════════════ */
let dealsPage = 0;
const DEALS_ITEMS = PRODUCTS.filter(p => p.origBDT > 0);
const DEALS_PER_PAGE = 5;

function renderDeals() {
  const slider = document.getElementById('dealsSlider');
  const dots = document.getElementById('dealsDots');
  if (!slider) return;
  const pages = Math.ceil(DEALS_ITEMS.length / DEALS_PER_PAGE);
  let html = '';
  for (let pg = 0; pg < pages; pg++) {
    const items = DEALS_ITEMS.slice(pg * DEALS_PER_PAGE, (pg + 1) * DEALS_PER_PAGE);
    html += `<div class="deals-page">${items.map(makeDealCard).join('')}</div>`;
  }
  slider.innerHTML = html;
  dealsPage = 0;
  updateDealsPos();
  if (dots) {
    dots.innerHTML = Array.from({length: pages}, (_, i) =>
      `<button class="mw-dot${i===0?' active':''}" onclick="dealsGoTo(${i})"></button>`).join('');
  }
}

function updateDealsPos() {
  const slider = document.getElementById('dealsSlider');
  const outer = document.querySelector('.deals-carousel-outer');
  if (!slider || !outer) return;
  slider.style.transform = `translateX(-${dealsPage * outer.offsetWidth}px)`;
  document.querySelectorAll('#dealsDots .mw-dot').forEach((d, i) =>
    d.classList.toggle('active', i === dealsPage));
}

function dealsNav(dir) {
  const pages = Math.ceil(DEALS_ITEMS.length / DEALS_PER_PAGE);
  dealsPage = Math.max(0, Math.min(pages - 1, dealsPage + dir));
  updateDealsPos();
}

function dealsGoTo(i) { dealsPage = i; updateDealsPos(); }

/* ════════════════════════
   GIFT GRID
════════════════════════ */
function renderGiftGrid() {
  const grid = document.getElementById('giftScroll');
  if (!grid) return;
  const gifts = PRODUCTS.filter(p => p.badge === 'Niche' || p.badge === 'Premium').slice(0, 5);
  grid.innerHTML = gifts.map(p => `
    <a href="catalog.html" class="gift-card">
      <div class="gift-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy" style="width:100%;height:100%;object-fit:cover;position:absolute;inset:0;">
        <span class="gift-ribbon">Gift Set</span>
      </div>
      <div class="gift-body">
        <div class="gift-name">${p.brand} — ${p.name}</div>
        <div class="gift-items">${p.desc}</div>
        <div class="gift-price-row">
          <span class="gift-price">${fmt(p.priceBDT)}</span>
          ${p.origBDT > 0 ? `<span class="gift-value">${fmt(p.origBDT)}</span>` : ''}
        </div>
      </div>
    </a>`).join('');
}

/* ════════════════════════
   FEATURED BRANDS BY GENDER
════════════════════════ */
function renderFeaturedBrands() {
  const grid = document.getElementById('fbgGrid');
  if (!grid) return;
  const groups = [
    {
      mod: 'him', q: 'gender=him',
      title: 'For <em>Him</em>', sub: 'Bold, fresh & woody masculines',
      avatar: PRODUCTS.find(p => p.cat === 'him')?.img,
      brands: ['Dior','Tom Ford','Armani','YSL','Versace']
    },
    {
      mod: 'uni', q: 'type=niche',
      title: '<em>Niche</em> & Unisex', sub: 'Rare, artistic & boundary-free',
      avatar: PRODUCTS.find(p => p.cat === 'niche')?.img,
      brands: ['Byredo','Kilian','Amouage','Creed','Parfums de Marly']
    },
    {
      mod: 'her', q: 'gender=her',
      title: 'For <em>Her</em>', sub: 'Floral, oriental & feminine elegance',
      avatar: PRODUCTS.find(p => p.cat === 'her')?.img,
      brands: ['Chanel','Lancôme','Guerlain','Carolina Herrera','Ariana Grande']
    },
  ];
  grid.innerHTML = groups.map(g => `
    <div class="fbg-col fbg-col--${g.mod}">
      <div class="fbg-avatar">
        ${g.avatar ? `<img src="${g.avatar}" alt="${g.title}">` : ''}
      </div>
      <div class="fbg-title">${g.title}</div>
      <div class="fbg-sub">${g.sub}</div>
      <div class="fbg-chips">
        ${g.brands.map(b => `<a href="catalog.html?brand=${encodeURIComponent(b)}" class="fbg-chip">${b} <span class="fbg-chip-arrow">→</span></a>`).join('')}
      </div>
      <a href="catalog.html?${g.q}" class="fbg-cta">Shop Now →</a>
    </div>`).join('');
}

/* ════════════════════════
   TRENDING GRID
════════════════════════ */
function renderTrending() {
  const grid = document.getElementById('trendingGrid');
  if (!grid) return;
  const trending = [...PRODUCTS].sort(() => Math.random() - 0.5).slice(0, 5);
  grid.innerHTML = trending.map(makeCard).join('');
}

/* ════════════════════════
   REVIEWS
════════════════════════ */
function renderReviews() {
  const reviews = [
    {name:'Rafi Islam', stars:5, text:'Best perfume shop in Dhaka. Got Aventus and it\'s 100% authentic. Fast delivery!'},
    {name:'Nadia Hossain', stars:5, text:'The packaging was stunning. Ordered Good Girl for my anniversary — she loved it!'},
    {name:'Tanvir Ahmed', stars:5, text:'Great price on Sauvage EDP. Highly recommend Scentorium BD.'},
    {name:'Priya Das', stars:5, text:'My Cloud EDP arrived perfectly wrapped. Love this store!'},
    {name:'Karim Uddin', stars:5, text:'Ordered Spicebomb for Eid. It arrived same day in Dhaka. Brilliant!'},
    {name:'Sadia Malik', stars:4, text:'Very helpful team. They helped me pick the perfect fragrance for my husband.'},
    {name:'Jahangir Khan', stars:5, text:'Amouage was delivered in pristine condition. Will order again!'},
    {name:'Farhana Begum', stars:5, text:'Finally found Angels Share in Bangladesh. Authentic and gorgeous!'},
  ];
  const starHtml = (n) => '★'.repeat(n) + '☆'.repeat(5-n);
  const cardHtml = (r) => `<div class="review-card">
    <div class="review-stars">${starHtml(r.stars)}</div>
    <p class="review-text">"${r.text}"</p>
    <div class="review-author">
      <div class="review-avatar">${r.name[0]}</div>
      <div><div class="review-name">${r.name}</div><div class="review-location">Dhaka, BD</div></div>
      <span class="review-verified">Verified</span>
    </div>
  </div>`;
  const ltr = document.getElementById('reviewsLtr');
  const rtl = document.getElementById('reviewsRtl');
  if (ltr) ltr.innerHTML = reviews.map(cardHtml).join('') + reviews.map(cardHtml).join('');
  if (rtl) rtl.innerHTML = [...reviews].reverse().map(cardHtml).join('') + [...reviews].reverse().map(cardHtml).join('');
}

/* ════════════════════════
   FLASH TIMER
════════════════════════ */
function setupTimer() {
  const end = Date.now() + 5 * 3600 * 1000 + 59 * 60 * 1000 + 59 * 1000;
  function tick() {
    const diff = Math.max(0, end - Date.now());
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const pad = n => String(n).padStart(2, '0');
    const hEl = document.getElementById('ftHrs');
    const mEl = document.getElementById('ftMin');
    const sEl = document.getElementById('ftSec');
    if (hEl) hEl.textContent = pad(h);
    if (mEl) mEl.textContent = pad(m);
    if (sEl) sEl.textContent = pad(s);
  }
  tick();
  setInterval(tick, 1000);
}

/* ════════════════════════
   FOOTER
════════════════════════ */
function setupFooter() {
  const yr = document.getElementById('fyear');
  if (yr) yr.textContent = new Date().getFullYear();
  const nlBtn = document.getElementById('nlBtn');
  const nlInput = document.getElementById('nlEmail');
  nlBtn?.addEventListener('click', () => {
    const val = nlInput?.value.trim();
    if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) { showToast('Please enter a valid email'); return; }
    if (nlInput) nlInput.value = '';
    nlBtn.textContent = 'Subscribed!';
    nlBtn.style.background = '#22c55e';
    showToast('Subscribed! Check your email for the 20% off code.', 'success');
    setTimeout(() => { nlBtn.textContent = 'Subscribe'; nlBtn.style.background = ''; }, 3000);
  });
}

/* ════════════════════════
   MARQUEE
════════════════════════ */
function setupMarquee() {
  const track = document.getElementById('marqueeTrack');
  if (!track) return;
  // Animation is CSS-driven; just ensure content is duplicated
}

/* ════════════════════════
   CROSS-TAB SYNC
════════════════════════ */
function setupStorageSync() {
  window.addEventListener('storage', e => {
    if (e.key === 'cart') {
      state.cart = loadCart();
      renderBadges();
      renderCartPanel();
    }
    if (e.key === 'wishlist') {
      state.wishlist = loadWishlist();
      renderBadges();
      renderWishlistPanel();
      refreshCardStates();
    }
    if (e.key === 'notifsRead') {
      renderNotifBadge();
    }
  });
}

/* ════════════════════════
   FADE IN ON SCROLL
════════════════════════ */
function setupFadeIn() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.08 });
  document.querySelectorAll('.fade-up').forEach(el => obs.observe(el));
}

/* ════════════════════════
   INIT
════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  renderCategories();
  renderBrandMarquee();
  renderMostWanted();
  renderFlash();
  renderDeals();
  renderGiftGrid();
  renderFeaturedBrands();
  renderTrending();
  renderReviews();
  setupTimer();
  setupHeaderActions();
  setupCurrency();
  setupSearch();
  setupFooter();
  setupMarquee();
  setupStorageSync();
  setupFadeIn();
  renderBadges();
  renderNotifBadge();
  renderCartPanel();
  renderWishlistPanel();
  renderAccountPanel();
});
