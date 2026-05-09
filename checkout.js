/* ══════════════════════════════════════════════
   CHECKOUT.JS — SCENTORIUM BD
   One-page checkout: validate all → place order
══════════════════════════════════════════════ */

(() => {
  'use strict';

  /* ── HELPERS ── */
  function safeJSON(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
  }

  /* ── STATE ── */
  const state = {
    cart: [],
    subtotal: 0,
    deliveryFee: 80,
    discount: 0,
    promoApplied: false,
    payMethod: 'card',
  };

  /* ── PROMO CODES ── */
  const PROMOS = {
    'SCENTORIUM15': { type: 'percent', value: 15, label: '15% off applied.' },
    'WELCOME10':    { type: 'percent', value: 10, label: '10% welcome discount applied.' },
    'FLAT200':      { type: 'flat',    value: 200, label: 'BDT 200 discount applied.' },
  };

  const $ = id => document.getElementById(id);
  const val = id => ($(id) ? $(id).value.trim() : '');
  const isValidPhone = p => /^01[3-9]\d{8}$/.test(p.replace(/\s/g, ''));
  const isValidEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

  /* ════════════════════════════════════════════
     CART — Load from localStorage
  ════════════════════════════════════════════ */
  function loadCart() {
    try {
      const raw = localStorage.getItem('cart');
      const parsed = raw ? JSON.parse(raw) : [];
      state.cart = Array.isArray(parsed)
        ? parsed
            .filter(i => i && Number(i.id) > 0)
            .map(i => ({
              id:    Number(i.id),
              name:  i.name  || '',
              brand: i.brand || '',
              size:  i.size  || '',
              qty:   Math.max(1, Number(i.quantity || i.qty) || 1),
              price: Number(i.price || i.priceBDT || 0),
              img:   i.img   || i.image || '',
            }))
        : [];
    } catch {
      state.cart = [];
    }
    renderSummary();
  }

  /* ════════════════════════════════════════════
     ORDER SUMMARY RENDER
  ════════════════════════════════════════════ */
  function renderSummary() {
    const list  = $('sumItemsList');
    const empty = $('sumEmpty');
    if (!state.cart.length) {
      if (empty) {
        empty.style.display = 'block';
        empty.innerHTML = `<div style="text-align:center;padding:20px 0">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--tiffany)" stroke-width="1.2" style="opacity:.45;margin-bottom:10px"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          <p style="color:var(--ink-muted);font-size:.8rem;margin-bottom:14px">Your cart is empty.</p>
          <a href="catalog.html" style="font-size:.76rem;font-weight:600;color:var(--tiffany-deep);text-decoration:none;border:1.5px solid var(--tiffany);padding:7px 18px;border-radius:100px;">Browse Fragrances</a>
        </div>`;
      }
      return;
    }
    if (empty) empty.style.display = 'none';

    list.innerHTML = state.cart.map(item => {
      const lineTotal = item.price * (item.qty || 1);
      return `
        <div class="co-sum-item">
          <div class="co-sum-item-img">
            ${item.img
              ? `<img src="${item.img}" alt="${item.name}" loading="lazy">`
              : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--tiffany)" stroke-width="1.5" opacity=".5"><path d="M12 2C8 2 5 5.5 5 10c0 6 7 12 7 12s7-6 7-12c0-4.5-3-8-7-8z"/><circle cx="12" cy="10" r="2.5"/></svg>`
            }
          </div>
          <div class="co-sum-item-info">
            <div class="co-sum-item-brand">${item.brand || ''}</div>
            <div class="co-sum-item-name">${item.name}</div>
            <div class="co-sum-item-meta">${item.size ? item.size + ' · ' : ''}Qty ${item.qty || 1}</div>
          </div>
          <div class="co-sum-item-price">৳ ${lineTotal.toLocaleString('en-BD')}</div>
        </div>`;
    }).join('');

    recalcTotals();
  }

  function recalcTotals() {
    state.subtotal = state.cart.reduce((s, i) => s + i.price * (i.qty || 1), 0);

    // Show free delivery option
    const freeCard = $('dt-free');
    if (state.subtotal >= 3000) {
      if (freeCard) freeCard.style.display = 'flex';
    } else {
      if (freeCard) freeCard.style.display = 'none';
      if (state.deliveryFee === 0 && state.subtotal < 3000) state.deliveryFee = 80;
    }

    updateTotalsUI();
  }

  function updateTotalsUI() {
    const discountAmt = calcDiscount();
    const grand = state.subtotal - discountAmt + state.deliveryFee;

    $('sumSubtotal').textContent = '৳ ' + state.subtotal.toLocaleString('en-BD');
    $('sumDelivery').textContent = state.deliveryFee === 0 ? 'Free' : '৳ ' + state.deliveryFee.toLocaleString('en-BD');
    $('sumTotal').textContent    = '৳ ' + grand.toLocaleString('en-BD');

    const discLine = $('discountLine');
    if (discountAmt > 0) {
      discLine.style.display = 'flex';
      $('sumDiscount').textContent = '— ৳ ' + discountAmt.toLocaleString('en-BD');
    } else {
      discLine.style.display = 'none';
    }
  }

  function calcDiscount() {
    if (!state.promoApplied) return 0;
    const p = PROMOS[state.promoApplied];
    if (!p) return 0;
    if (p.type === 'percent') return Math.round(state.subtotal * p.value / 100);
    return Math.min(p.value, state.subtotal);
  }

  /* ════════════════════════════════════════════
     PROMO CODE
  ════════════════════════════════════════════ */
  $('applyPromo').addEventListener('click', applyPromo);
  $('promoInput').addEventListener('keydown', e => { if (e.key === 'Enter') applyPromo(); });

  function applyPromo() {
    const code = ($('promoInput').value || '').trim().toUpperCase();
    if (!code) { showPromoMsg('Enter a promo code.', 'error'); return; }
    if (PROMOS[code]) {
      state.promoApplied = code;
      $('promoInput').disabled = true;
      $('applyPromo').textContent = 'Applied ✓';
      $('applyPromo').disabled = true;
      showPromoMsg(PROMOS[code].label, 'success');
      updateTotalsUI();
    } else {
      state.promoApplied = false;
      showPromoMsg('Invalid promo code.', 'error');
      updateTotalsUI();
    }
  }

  function showPromoMsg(text, type) {
    const el = $('promoMsg');
    el.textContent = text;
    el.className = 'co-promo-msg ' + type;
  }

  /* ════════════════════════════════════════════
     DELIVERY TYPE SELECTION
  ════════════════════════════════════════════ */
  document.querySelectorAll('[name="deliveryType"]').forEach(radio => {
    radio.addEventListener('change', function () {
      document.querySelectorAll('.co-dt-card').forEach(c => c.classList.remove('active'));
      this.closest('.co-dt-card').classList.add('active');
      const v = this.value;
      state.deliveryFee = v === 'express' ? 150 : v === 'free' ? 0 : 80;
      updateTotalsUI();
    });
  });

  document.querySelectorAll('.co-dt-card').forEach(card => {
    card.addEventListener('click', function () {
      const radio = this.querySelector('input[type="radio"]');
      if (radio) { radio.checked = true; radio.dispatchEvent(new Event('change', { bubbles: true })); }
    });
  });

  /* ════════════════════════════════════════════
     PAYMENT METHOD SELECTION
  ════════════════════════════════════════════ */
  document.querySelectorAll('[name="payMethod"]').forEach(radio => {
    radio.addEventListener('change', function () {
      document.querySelectorAll('.co-pay-card').forEach(c => c.classList.remove('active'));
      this.closest('.co-pay-card').classList.add('active');
      state.payMethod = this.value;
    });
  });

  document.querySelectorAll('.co-pay-card').forEach(card => {
    card.addEventListener('click', function () {
      const radio = this.querySelector('input[type="radio"]');
      if (radio) { radio.checked = true; radio.dispatchEvent(new Event('change', { bubbles: true })); }
    });
  });

  /* ════════════════════════════════════════════
     CARD NUMBER & EXPIRY FORMATTING
  ════════════════════════════════════════════ */
  const cardNumInput = $('cardNumber');
  if (cardNumInput) {
    cardNumInput.addEventListener('input', function () {
      let v = this.value.replace(/\D/g, '').slice(0, 16);
      this.value = v.replace(/(.{4})/g, '$1 ').trim();
      const icon = $('cardTypeIcon');
      if (icon) {
        if (/^4/.test(v))        { icon.textContent = 'VISA'; icon.style.color = '#1a1f71'; }
        else if (/^5[1-5]/.test(v)) { icon.textContent = 'MC';   icon.style.color = '#eb001b'; }
        else if (/^3[47]/.test(v))  { icon.textContent = 'AMEX'; icon.style.color = '#007bc1'; }
        else                        { icon.textContent = ''; }
      }
    });
  }

  const cardExpInput = $('cardExpiry');
  if (cardExpInput) {
    cardExpInput.addEventListener('input', function () {
      let v = this.value.replace(/\D/g, '').slice(0, 4);
      if (v.length >= 3) v = v.slice(0, 2) + ' / ' + v.slice(2);
      this.value = v;
    });
  }

  const cardCvvInput = $('cardCvv');
  if (cardCvvInput) {
    cardCvvInput.addEventListener('input', function () {
      this.value = this.value.replace(/\D/g, '').slice(0, 4);
    });
  }

  /* ════════════════════════════════════════════
     VALIDATION HELPERS
  ════════════════════════════════════════════ */
  function showErr(fieldId, msg) {
    const input = $(fieldId);
    const err   = $('err-' + fieldId);
    if (input) input.classList.add('error');
    if (err) { err.textContent = msg; err.classList.add('show'); }
    const wrap = input && input.closest('.co-phone-wrap');
    if (wrap) wrap.classList.add('error');
  }

  function clearErr(fieldId) {
    const input = $(fieldId);
    const err   = $('err-' + fieldId);
    if (input) input.classList.remove('error');
    if (err) { err.textContent = ''; err.classList.remove('show'); }
    const wrap = input && input.closest('.co-phone-wrap');
    if (wrap) wrap.classList.remove('error');
  }

  /* ── Contact validation ── */
  function validateContact() {
    let ok = true;
    ['firstName', 'lastName', 'email', 'phone'].forEach(clearErr);
    if (!val('firstName')) { showErr('firstName', 'First name is required.'); ok = false; }
    if (!val('lastName'))  { showErr('lastName',  'Last name is required.'); ok = false; }
    const email = val('email');
    if (email && !isValidEmail(email)) { showErr('email', 'Enter a valid email address.'); ok = false; }
    const phone = val('phone');
    if (!phone) { showErr('phone', 'Mobile number is required.'); ok = false; }
    else if (!isValidPhone(phone)) { showErr('phone', 'Enter a valid Bangladeshi number (01XXXXXXXXX).'); ok = false; }
    return ok;
  }

  /* ── Delivery validation ── */
  function validateDelivery() {
    let ok = true;
    ['address', 'city', 'area'].forEach(clearErr);
    if (!val('address')) { showErr('address', 'Street address is required.'); ok = false; }
    if (!val('city'))    { showErr('city',    'Please select a city.'); ok = false; }
    if (!val('area'))    { showErr('area',    'Area is required.'); ok = false; }
    return ok;
  }

  /* ── Payment validation ── */
  function validatePayment() {
    const method = state.payMethod;
    let ok = true;

    if (method === 'card') {
      ['cardName', 'cardNumber', 'cardExpiry', 'cardCvv'].forEach(clearErr);
      if (!val('cardName')) { showErr('cardName', 'Cardholder name is required.'); ok = false; }
      if (!val('cardNumber') || val('cardNumber').replace(/\s/g, '').length < 16) {
        showErr('cardNumber', 'Enter a valid 16-digit card number.'); ok = false;
      }
      if (!val('cardExpiry') || val('cardExpiry').length < 7) {
        showErr('cardExpiry', 'Enter a valid expiry date.'); ok = false;
      }
      if (!val('cardCvv') || val('cardCvv').length < 3) {
        showErr('cardCvv', 'Enter a valid CVV.'); ok = false;
      }
    }

    if (method === 'bkash') {
      clearErr('bkashNumber');
      const num = val('bkashNumber');
      if (!num) { showErr('bkashNumber', 'bKash number is required.'); ok = false; }
      else if (!isValidPhone(num)) { showErr('bkashNumber', 'Enter a valid bKash number (01XXXXXXXXX).'); ok = false; }
    }

    if (method === 'nagad') {
      clearErr('nagadNumber');
      const num = val('nagadNumber');
      if (!num) { showErr('nagadNumber', 'Nagad number is required.'); ok = false; }
      else if (!isValidPhone(num)) { showErr('nagadNumber', 'Enter a valid Nagad number (01XXXXXXXXX).'); ok = false; }
    }

    return ok;
  }

  /* ── Scroll to first error ── */
  function scrollToFirstError() {
    const firstErr = document.querySelector('.co-field-err.show');
    if (firstErr) {
      const field = firstErr.closest('.co-field, .co-section');
      if (field) field.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  /* ════════════════════════════════════════════
     PLACE ORDER — validate all then submit
  ════════════════════════════════════════════ */
  $('placeOrder').addEventListener('click', placeOrder);

  function placeOrder() {
    const c1 = validateContact();
    const c2 = validateDelivery();
    const c3 = validatePayment();

    if (!c1 || !c2 || !c3) {
      scrollToFirstError();
      return;
    }

    const btn  = $('placeOrder');
    const txt  = $('placeOrderText');
    const spin = $('placeSpinner');

    btn.disabled = true;
    if (txt)  txt.style.display  = 'none';
    if (spin) spin.style.display = 'block';

    setTimeout(() => {
      btn.disabled = false;
      if (txt)  txt.style.display  = '';
      if (spin) spin.style.display = 'none';

      const ref = generateOrderRef();
      $('orderRef').textContent = ref;

      // ── Save order to history so product pages can prompt reviews ──
      const orderRecord = {
        ref,
        date: new Date().toISOString(),
        items: state.cart.map(i => ({ id: i.id, name: i.name, brand: i.brand, img: i.img })),
        total: state.subtotal - calcDiscount() + state.deliveryFee,
      };
      const history = safeJSON('orderHistory', []);
      history.unshift(orderRecord);
      if (history.length > 10) history.length = 10; // keep last 10 orders
      localStorage.setItem('orderHistory', JSON.stringify(history));
      localStorage.setItem('lastOrder', JSON.stringify(orderRecord));

      // ── Build review links for purchased products ──
      const reviewLinks = orderRecord.items.slice(0, 3).map(item =>
        `<a href="product.html?id=${item.id}" class="co-review-link" title="Review ${item.brand} ${item.name}">
           <img src="${item.img}" alt="${item.name}" onerror="this.style.display='none'">
           <span>${item.brand}<br><strong>${item.name}</strong></span>
         </a>`
      ).join('');

      const reviewBox = $('successReviewBox');
      if (reviewBox && reviewLinks) {
        reviewBox.innerHTML = `
          <p class="co-review-prompt-lbl">Leave a review &amp; get 20% off your next order</p>
          <div class="co-review-links">${reviewLinks}</div>`;
        reviewBox.style.display = 'block';
      }

      $('successOverlay').style.display = 'flex';

      try { localStorage.removeItem('cart'); } catch {}
    }, 1800);
  }

  function generateOrderRef() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let r = 'SB-';
    for (let i = 0; i < 8; i++) r += chars[Math.floor(Math.random() * chars.length)];
    return r;
  }

  /* ════════════════════════════════════════════
     LIVE FIELD CLEAR ON INPUT
  ════════════════════════════════════════════ */
  [
    'firstName', 'lastName', 'email', 'phone',
    'address', 'city', 'area',
    'cardName', 'cardNumber', 'cardExpiry', 'cardCvv',
    'bkashNumber', 'nagadNumber',
  ].forEach(id => {
    const el = $(id);
    if (el) {
      el.addEventListener('input',  () => clearErr(id));
      el.addEventListener('change', () => clearErr(id));
    }
  });

  /* ════════════════════════════════════════════
     MARQUEE DUPLICATE
  ════════════════════════════════════════════ */
  (function initMarquee() {
    const track = $('marqueeTrack');
    if (!track) return;
    const clone = track.cloneNode(true);
    track.parentNode.appendChild(clone);
  })();

  /* ════════════════════════════════════════════
     INIT
  ════════════════════════════════════════════ */
  loadCart();

  // Set footer year
  const fyear = $('fyear');
  if (fyear) fyear.textContent = new Date().getFullYear();

})();
