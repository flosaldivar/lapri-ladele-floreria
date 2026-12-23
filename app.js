/* La Pri & la Adele · catálogo y carrito
   Precios referenciales del Catálogo 2026 */

const WHATSAPP = '56956175168';
const FLOWERS = 'Su diseño varía según disponibilidad semanal entre lisianthus, gerberas, girasoles, lilium, rosas, astromelias, ranúnculos y maules.';

const PRODUCTS = [
  {
    id: 'isadora', name: 'Ramo Isadora', type: 'Ramo', cat: 'ramos', tag: 'Más conveniente',
    short: 'Mix de 3 flores protagonistas más follaje en combinación.',
    desc: 'Nuestra opción más conveniente en ramo de flores frescas. Mix de 3 flores protagonistas más follaje en combinación.',
    flowers: 'Su diseño varía según disponibilidad semanal entre lisianthus, gerberas, girasoles, lilium, rosas, astromelias, ranúnculos, maules y miniclaveles.',
    options: [
      { id: 'flores', label: 'Solo flores', price: 15500 },
      { id: 'ferrero', label: '+ 3 Ferrero Rocher', price: 19900 },
    ],
  },
  {
    id: 'rafaella', name: 'Ramo Rafaella', type: 'Ramo', cat: 'ramos',
    short: 'Mix de 5 flores protagonistas más follaje en combinación.',
    desc: 'Un ramo generoso y lleno de color: mix de 5 flores protagonistas más follaje en combinación.',
    flowers: FLOWERS,
    options: [
      { id: 'flores', label: 'Solo flores', price: 21900 },
      { id: 'ferrero', label: '+ 3 Ferrero Rocher', price: 26900 },
    ],
  },
  {
    id: 'amelie', name: 'Ramo Amelie', type: 'Ramo', cat: 'ramos', tag: 'El más abundante',
    short: 'Mix de 8 flores protagonistas más follaje en combinación.',
    desc: 'Nuestro ramo más abundante: mix de 8 flores protagonistas más follaje en combinación, para sorprender en grande.',
    flowers: FLOWERS,
    options: [
      { id: 'flores', label: 'Solo flores', price: 31900 },
      { id: 'ferrero', label: '+ 6 Ferrero Rocher', price: 40900 },
    ],
  },
  {
    id: 'sophia', name: 'Arreglo Sophia', type: 'Tazón de cerámica', cat: 'arreglos',
    short: 'Montaje de flores frescas en un bello tazón de cerámica.',
    desc: 'Montaje de flores frescas en un bello tazón de cerámica. Lo contemplas como arreglo floral lleno de color y luego ya es tu fiel compañero de tecito, cafecito o chocolate caliente.',
    flowers: '',
    options: [
      { id: 'flores', label: 'Solo flores', price: 25900 },
      { id: 'ferrero', label: '+ 3 Ferrero Rocher', price: 29900 },
    ],
  },
  {
    id: 'olivia', name: 'Arreglo Olivia', type: 'Cartera floral', cat: 'arreglos',
    short: 'Nuestra linda cartera floral con mix de flores protagonistas.',
    desc: 'Nuestra linda cartera floral con mix de flores protagonistas más follaje en combinación.',
    flowers: FLOWERS,
    options: [
      { id: 'flores', label: 'Solo flores', price: 21900 },
      { id: 'ferrero', label: '+ 3 Ferrero Rocher', price: 26900 },
    ],
  },
  {
    id: 'julieta', name: 'Arreglo Julieta', type: 'Box con bombones', cat: 'box', tag: 'Romántico',
    short: 'Box con rosas o girasoles y 3 bombones Ferrero Rocher.',
    desc: 'Romántico box con rosas o girasoles más follaje en combinación, acompañados de 3 bombones Ferrero Rocher. Una dupla imperdible para esa fecha tan especial.',
    flowers: '',
    options: [
      { id: 'rosas', label: 'Con rosas', price: 27900 },
      { id: 'girasoles', label: 'Con girasoles', price: 27900 },
    ],
  },
  {
    id: 'condolencias', name: 'Condolencias', type: 'Arreglo de condolencias', cat: 'condolencias', from: true, tag: 'Con tarjeta especial',
    short: 'Flores que transmiten paz y respeto, con tarjeta especial.',
    desc: 'Te acompañamos con flores que transmiten paz y respeto, aportando un gesto de consuelo y esperanza. Nos adecuamos al tamaño, colores y características que requieras según la ocasión y disponibilidad. Con tarjeta especial para este momento.',
    flowers: '',
    options: [{ id: 'base', label: 'Arreglo de condolencias', price: 21900 }],
  },
  {
    id: 'novias', name: 'Ramo de Novia', type: 'Novias', cat: 'novias', from: true, tag: 'A medida',
    short: 'Creamos la versión más auténtica de tu sueño, a partir de tus fotos inspo.',
    desc: 'Para ese día irrepetible, tú eres nuestro centro. Nos guiamos en tus fotos inspo para crear la más auténtica versión de tu sueño. También hacemos boutonniere, mini bouquet para damas de honor, corsages, centros de mesa y decoración de ceremonia.',
    flowers: '',
    options: [{ id: 'base', label: 'Ramo de novia', price: 55000 }],
  },
];
PRODUCTS.forEach(p => { p.images = [1, 2, 3, 4].map(n => `img/${p.id}-${n}.jpg`); });

/* ---------- Utilidades ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = n => '$' + n.toLocaleString('es-CL');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const byId = id => PRODUCTS.find(p => p.id === id);

/* ---------- Catálogo ---------- */
const productsEl = $('#products');
let currentFilter = 'todos';

function optionsHTML(p, name) {
  if (p.options.length < 2) return '';
  return `<div class="product__options" role="radiogroup" aria-label="Opciones de ${esc(p.name)}">
    ${p.options.map((o, i) => `
      <label class="opt-row">
        <span class="opt-row__label"><input type="radio" name="${name}" value="${o.id}" ${i === 0 ? 'checked' : ''}>${esc(o.label)}</span>
        <span class="opt-row__price">${money(o.price)}</span>
      </label>`).join('')}
  </div>`;
}

function priceHTML(p, price) {
  return `<span class="price">${p.from ? '<small>desde</small>' : ''}${money(price)}</span>`;
}

function renderProducts() {
  const list = PRODUCTS.filter(p => currentFilter === 'todos' || p.cat === currentFilter);
  productsEl.innerHTML = list.map((p, i) => `
    <article class="product" data-id="${p.id}" style="animation-delay:${i * 60}ms">
      <button class="product__media" data-quick="${p.id}" aria-label="Ver fotos y detalle de ${esc(p.name)}">
        ${p.tag ? `<span class="product__tag">${esc(p.tag)}</span>` : ''}
        <img src="${p.images[0]}" alt="${esc(p.name)}" loading="lazy">
        <img src="${p.images[1]}" alt="" loading="lazy">
        <span class="product__quick">Ver fotos</span>
      </button>
      <div class="product__body">
        <span class="product__type">${esc(p.type)}</span>
        <h3 class="product__name">${esc(p.name)}</h3>
        <p class="product__desc">${esc(p.short)}</p>
        ${optionsHTML(p, 'opt-' + p.id)}
        <div class="product__foot">
          <span data-price>${priceHTML(p, p.options[0].price)}</span>
          <button class="btn btn--primary add-btn" data-add="${p.id}">Agregar</button>
        </div>
      </div>
    </article>`).join('');
}

function selectedOption(p, scope) {
  const checked = scope.querySelector('input[type="radio"]:checked');
  return p.options.find(o => o.id === (checked ? checked.value : p.options[0].id));
}

productsEl.addEventListener('change', e => {
  const card = e.target.closest('.product');
  if (!card) return;
  const p = byId(card.dataset.id);
  $('[data-price]', card).innerHTML = priceHTML(p, selectedOption(p, card).price);
});

productsEl.addEventListener('click', e => {
  const add = e.target.closest('[data-add]');
  if (add) {
    const card = add.closest('.product');
    const p = byId(add.dataset.add);
    addToCart(p, selectedOption(p, card), 1);
    return;
  }
  const quick = e.target.closest('[data-quick]');
  if (quick) openQuickView(quick.dataset.quick);
});

function setFilter(f) {
  currentFilter = f;
  $$('.chip').forEach(c => {
    const on = c.dataset.filter === f;
    c.classList.toggle('is-active', on);
    c.setAttribute('aria-selected', on);
  });
  renderProducts();
}
$$('.chip').forEach(c => c.addEventListener('click', () => setFilter(c.dataset.filter)));
$$('.type-card').forEach(c => c.addEventListener('click', () => {
  setFilter(c.dataset.filter);
  $('#catalogo').scrollIntoView({ behavior: 'smooth' });
}));

/* ---------- Vista rápida ---------- */
const modal = $('#productModal');
let lastFocus = null;

function openQuickView(id) {
  const p = byId(id);
  let qty = 1;
  $('#modalBody').innerHTML = `
    <div class="qv">
      <div class="qv__gallery">
        <div class="qv__main"><img src="${p.images[0]}" alt="${esc(p.name)}" id="qvMain"></div>
        <div class="qv__thumbs">
          ${p.images.map((src, i) => `<button class="${i === 0 ? 'is-active' : ''}" data-src="${src}" aria-label="Foto ${i + 1}"><img src="${src}" alt=""></button>`).join('')}
        </div>
      </div>
      <div class="qv__info">
        <span class="product__type">${esc(p.type)}</span>
        <h3 id="modalTitle">${esc(p.name)}</h3>
        <div id="qvPrice">${priceHTML(p, p.options[0].price)}</div>
        <p>${esc(p.desc)}</p>
        ${p.flowers ? `<p class="qv__flowers">${esc(p.flowers)}</p>` : ''}
        ${p.from ? '<p class="qv__flowers">El valor final depende del tamaño y las flores elegidas; lo confirmamos contigo por WhatsApp.</p>' : ''}
        <p class="qv__note">Fotos referenciales, cada arreglo es único.</p>
        ${optionsHTML(p, 'qv-opt')}
        <div class="qv__actions">
          <div class="qty" aria-label="Cantidad">
            <button type="button" data-qty="-1" aria-label="Quitar uno">−</button>
            <span id="qvQty">1</span>
            <button type="button" data-qty="1" aria-label="Agregar uno">+</button>
          </div>
          <button class="btn btn--primary" id="qvAdd">Agregar al carrito</button>
        </div>
      </div>
    </div>`;

  const body = $('#modalBody');
  body.onclick = e => {
    const t = e.target.closest('[data-src]');
    if (t) {
      $('#qvMain').src = t.dataset.src;
      $$('.qv__thumbs button', body).forEach(b => b.classList.toggle('is-active', b === t));
    }
    const q = e.target.closest('[data-qty]');
    if (q) { qty = Math.max(1, Math.min(20, qty + Number(q.dataset.qty))); $('#qvQty').textContent = qty; }
    if (e.target.closest('#qvAdd')) {
      addToCart(p, selectedOption(p, body), qty);
      closeModal();
    }
  };
  body.onchange = () => { $('#qvPrice').innerHTML = priceHTML(p, selectedOption(p, body).price); };

  lastFocus = document.activeElement;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  $('.modal__close', modal).focus();
}

function closeModal() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  if (!drawer.classList.contains('is-open')) document.body.classList.remove('no-scroll');
  if (lastFocus) lastFocus.focus();
}
$$('[data-close]', modal).forEach(el => el.addEventListener('click', closeModal));

/* ---------- Carrito ---------- */
const STORAGE_KEY = 'lpla_cart_v1';
let cart = loadCart();

function loadCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    // Se descartan líneas de productos u opciones que ya no existen
    return raw.filter(l => byId(l.id) && byId(l.id).options.some(o => o.id === l.opt));
  } catch { return []; }
}
function saveCart() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch { /* sin almacenamiento */ }
}

function lineInfo(line) {
  const p = byId(line.id);
  const o = p.options.find(x => x.id === line.opt);
  return { p, o, subtotal: o.price * line.qty };
}

function addToCart(p, option, qty) {
  const existing = cart.find(l => l.id === p.id && l.opt === option.id);
  if (existing) existing.qty = Math.min(20, existing.qty + qty);
  else cart.push({ id: p.id, opt: option.id, qty });
  saveCart();
  renderCart(true);
  const label = p.options.length > 1 ? `${p.name} (${option.label.replace(/^\+ /, 'con ')})` : p.name;
  showToast(`${label} se agregó al carrito`);
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  else cart[index].qty = Math.min(20, cart[index].qty);
  saveCart();
  renderCart();
}

function cartTotals() {
  return cart.reduce((acc, l) => {
    const { p, subtotal } = lineInfo(l);
    acc.total += subtotal; acc.count += l.qty; if (p.from) acc.hasFrom = true;
    return acc;
  }, { total: 0, count: 0, hasFrom: false });
}

function renderCart(bump = false) {
  const { total, count, hasFrom } = cartTotals();
  ['#cartCount', '#cartCountMobile'].forEach(sel => {
    const el = $(sel);
    el.textContent = count;
    if (bump) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
  });

  $('#cartItems').innerHTML = cart.map((l, i) => {
    const { p, o, subtotal } = lineInfo(l);
    return `<li class="cart-item">
      <img src="${p.images[0]}" alt="">
      <div>
        <div class="cart-item__name">${esc(p.name)}</div>
        <div class="cart-item__opt">${p.options.length > 1 ? esc(o.label) : (p.from ? 'Precio desde' : '')}</div>
        <button class="cart-item__remove" data-remove="${i}">Quitar</button>
      </div>
      <div class="cart-item__right">
        <span class="cart-item__price">${p.from ? 'desde ' : ''}${money(subtotal)}</span>
        <div class="qty">
          <button type="button" data-line="${i}" data-delta="-1" aria-label="Quitar uno">−</button>
          <span>${l.qty}</span>
          <button type="button" data-line="${i}" data-delta="1" aria-label="Agregar uno">+</button>
        </div>
      </div>
    </li>`;
  }).join('');

  const empty = cart.length === 0;
  $('#cartEmpty').hidden = !empty;
  $('#cartFoot').hidden = empty;
  if (empty) showCartView();
  else renderTotals();
}

/* Totales del pie del carrito: en el paso de pago suma el envío */
function renderTotals() {
  const { total, hasFrom } = cartTotals();
  const from = hasFrom ? 'desde ' : '';
  const inCheckout = !form.hidden;
  const delivery = inCheckout && isDelivery();
  const shipPrice = delivery && shipping && shipping.ok ? shipping.price : 0;

  $('#shipRows').hidden = !delivery;
  $('#cartSubtotal').textContent = from + money(total);
  $('#cartShipping').textContent = !shipping ? (mapFailed ? 'A confirmar' : 'Marca en el mapa') : shipping.ok ? money(shipping.price) : 'Fuera de zona';
  $('#cartTotal').textContent = from + money(total + shipPrice);
  $('#cartHint').textContent = !inCheckout
    ? 'El envío se calcula en el siguiente paso según el sector. Coordinamos el pago contigo por WhatsApp.'
    : delivery
      ? 'El envío depende del sector marcado en el mapa. Coordinamos el pago contigo por WhatsApp.'
      : 'Retiro sin costo en Anfión Muñoz 409, Villarrica. Coordinamos el pago contigo por WhatsApp.';
}

$('#cartItems').addEventListener('click', e => {
  const q = e.target.closest('[data-delta]');
  if (q) changeQty(Number(q.dataset.line), Number(q.dataset.delta));
  const r = e.target.closest('[data-remove]');
  if (r) { cart.splice(Number(r.dataset.remove), 1); saveCart(); renderCart(); }
});

/* Panel del carrito */
const drawer = $('#cartDrawer');
function openCart() {
  lastFocus = document.activeElement;
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  $('.drawer__head .icon-btn').focus();
}
function closeCart() {
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
  if (lastFocus) lastFocus.focus();
}
$('#cartOpen').addEventListener('click', openCart);
$('#cartOpenMobile').addEventListener('click', openCart);
$$('[data-close-cart]').forEach(el => el.addEventListener('click', closeCart));

/* Checkout */
const form = $('#checkoutView');
const isDelivery = () => form.elements.entrega.value === 'Despacho a domicilio';

function showCartView() {
  $('#cartView').hidden = false; form.hidden = true;
  $('#checkoutBtn').hidden = false; $('#sendOrder').hidden = true;
  $('#cartTitle').textContent = 'Tu carrito';
  renderTotals();
}
function showCheckoutView() {
  $('#cartView').hidden = true; form.hidden = false;
  $('#checkoutBtn').hidden = true; $('#sendOrder').hidden = false;
  $('#cartTitle').textContent = 'Finalizar pedido';
  syncDateLimits();
  syncDeliveryFields();
  form.querySelector('input').focus();
}
$('#checkoutBtn').addEventListener('click', showCheckoutView);
$('#backToCart').addEventListener('click', showCartView);

function syncDeliveryFields() {
  const delivery = isDelivery();
  $('#deliveryFields').hidden = !delivery;
  form.elements.direccion.required = delivery;
  if (delivery && !form.hidden) initShipMap();
  renderTotals();
}
form.addEventListener('change', e => {
  if (e.target.name === 'entrega') syncDeliveryFields();
  if (e.target.name === 'fecha') syncHours();
});

/* ---------- Fecha y horario (9:00 a 20:00, cada 30 minutos) ---------- */
const dateInput = form.elements.fecha;
const horaSel = form.elements.hora;
const OPEN_MIN = 9 * 60, CLOSE_MIN = 20 * 60, STEP_MIN = 30;
const LEAD_MIN = 4 * 60; // margen de preparación para pedidos del mismo día
const pad = n => String(n).padStart(2, '0');
const localISO = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

for (let m = OPEN_MIN; m <= CLOSE_MIN; m += STEP_MIN) {
  const v = `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
  horaSel.add(new Option(`${v} hrs`, v));
}

function syncDateLimits() {
  const now = new Date();
  const min = new Date(now);
  // Si con el margen de preparación ya no alcanza ningún horario hoy, se parte desde mañana
  if (now.getHours() * 60 + now.getMinutes() + LEAD_MIN > CLOSE_MIN) min.setDate(min.getDate() + 1);
  dateInput.min = localISO(min);
  syncHours();
}

function syncHours() {
  const now = new Date();
  const isToday = dateInput.value === localISO(now);
  const nowMin = now.getHours() * 60 + now.getMinutes();
  let available = 0;
  [...horaSel.options].forEach(o => {
    if (!o.value) return;
    const [h, m] = o.value.split(':').map(Number);
    const past = isToday && h * 60 + m < nowMin + LEAD_MIN;
    o.disabled = past;
    o.hidden = past;
    if (!past) available++;
  });
  if (horaSel.selectedOptions[0] && horaSel.selectedOptions[0].disabled) horaSel.value = '';
  $('#horaNote').textContent = isToday && !available
    ? 'Para hoy ya no quedan horarios disponibles. Elige otra fecha.'
    : isToday || !dateInput.value
      ? 'Entregas y retiros entre 9:00 y 20:00 hrs. Para pedidos del mismo día necesitamos 4 horas de preparación.'
      : 'Entregas y retiros entre 9:00 y 20:00 hrs.';
}
syncDateLimits();

/* ---------- Mapa y costo de envío ---------- */
const LEAFLET = {
  css: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  js: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
};
let leafletLoading = null;
let shipMap = null, shipMarker = null;
let shipping = null;   // { ok, price, name, lat, lng }
let mapFailed = false;

function loadLeaflet() {
  if (window.L) return Promise.resolve(window.L);
  if (leafletLoading) return leafletLoading;
  leafletLoading = new Promise((resolve, reject) => {
    const css = document.createElement('link');
    css.rel = 'stylesheet'; css.href = LEAFLET.css;
    document.head.appendChild(css);
    const s = document.createElement('script');
    s.src = LEAFLET.js;
    s.onload = () => resolve(window.L);
    s.onerror = () => { leafletLoading = null; reject(new Error('leaflet')); };
    document.head.appendChild(s);
  });
  return leafletLoading;
}

const PIN_SVG = '<svg viewBox="0 0 32 42" width="32" height="42" aria-hidden="true"><path d="M16 41s13-14.2 13-24.5A13 13 0 0 0 3 16.5C3 26.8 16 41 16 41Z" fill="#9b4f5d" stroke="#fdf8f4" stroke-width="2"/><circle cx="16" cy="16.5" r="5" fill="#fdf8f4"/></svg>';
const SHOP_SVG = '<svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true"><circle cx="14" cy="14" r="12" fill="#4a2c25" stroke="#fdf8f4" stroke-width="2"/><path d="M14 8c-2 0-3.2 1.6-3.2 3.4 0 2.6 3.2 4.6 3.2 4.6s3.2-2 3.2-4.6C17.2 9.6 16 8 14 8Zm0 8v5" stroke="#fdf8f4" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>';

async function initShipMap() {
  if (shipMap) { setTimeout(() => shipMap.invalidateSize(), 60); return; }
  let L;
  try { L = await loadLeaflet(); } catch {
    mapFailed = true;
    $('#shipMap').hidden = true;
    $('#shipResult').textContent = 'No pudimos cargar el mapa. Escribe tu dirección y te confirmamos el valor del envío por WhatsApp.';
    renderTotals();
    return;
  }
  if (shipMap) return;

  shipMap = L.map('shipMap', { scrollWheelZoom: false, zoomSnap: 0.5 }).setView(ZONAS.SHOP, 13);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
  }).addTo(shipMap);

  // Capa de colores: pinta cada punto con el precio de su sector
  const ZoneLayer = L.GridLayer.extend({
    createTile(coords) {
      const tile = document.createElement('canvas');
      const size = this.getTileSize();
      tile.width = size.x; tile.height = size.y;
      const g = tile.getContext('2d');
      const step = 8;
      g.globalAlpha = 0.33;
      for (let y = 0; y < size.y; y += step) {
        for (let x = 0; x < size.x; x += step) {
          const ll = this._map.unproject([coords.x * size.x + x + step / 2, coords.y * size.y + y + step / 2], coords.z);
          if (ZONAS.inLake(ll.lat, ll.lng)) continue;
          const r = ZONAS.shippingFor(ll.lat, ll.lng);
          if (!r.ok) continue;
          g.fillStyle = ZONAS.COLORS[r.price] || '#999';
          g.fillRect(x, y, step, step);
        }
      }
      return tile;
    },
  });
  new ZoneLayer({ minZoom: 9, bounds: L.latLng(ZONAS.SHOP).toBounds(2 * 26000) }).addTo(shipMap);

  L.circle(ZONAS.SHOP, { radius: ZONAS.MAX_KM * 1000, color: '#9b4f5d', weight: 1.5, dashArray: '6 6', fill: false, interactive: false }).addTo(shipMap);
  L.marker(ZONAS.SHOP, {
    icon: L.divIcon({ className: 'map-shop', html: SHOP_SVG, iconSize: [28, 28], iconAnchor: [14, 14] }),
    keyboard: false, title: 'La Pri & la Adele · Anfión Muñoz 409',
  }).addTo(shipMap);

  shipMap.on('click', e => setShipPoint(e.latlng.lat, e.latlng.lng));
  if (shipping) setShipPoint(shipping.lat, shipping.lng, true);
  setTimeout(() => shipMap.invalidateSize(), 60);
}

function setShipPoint(lat, lng, center) {
  shipping = { ...ZONAS.shippingFor(lat, lng), lat, lng };
  if (shipMap) {
    if (!shipMarker) {
      shipMarker = L.marker([lat, lng], {
        draggable: true, autoPan: true, title: 'Lugar de entrega',
        icon: L.divIcon({ className: 'map-pin', html: PIN_SVG, iconSize: [32, 42], iconAnchor: [16, 41] }),
      }).addTo(shipMap);
      shipMarker.on('dragend', () => { const p = shipMarker.getLatLng(); setShipPoint(p.lat, p.lng); });
    } else {
      shipMarker.setLatLng([lat, lng]);
    }
    if (center) shipMap.setView([lat, lng], Math.max(shipMap.getZoom(), 15));
  }
  renderShipResult();
  renderTotals();
  $('#formError').textContent = '';
}

function renderShipResult(note) {
  const el = $('#shipResult');
  el.classList.toggle('is-ok', !!(shipping && shipping.ok));
  el.classList.toggle('is-out', !!(shipping && !shipping.ok));
  if (!shipping) { el.textContent = note || 'Marca la dirección en el mapa para calcular el envío.'; return; }
  el.innerHTML = shipping.ok
    ? `<span class="ship-result__zone"><small>Sector</small>${esc(shipping.name)}</span><strong>${money(shipping.price)}</strong>`
    : 'Esta ubicación está fuera de nuestra zona de despacho (más de 20 km de Villarrica). Puedes elegir retiro en tienda o escribirnos por WhatsApp.';
  if (note) el.insertAdjacentHTML('beforeend', `<small class="ship-result__note">${esc(note)}</small>`);
}

// Buscar la dirección escrita (OpenStreetMap)
async function geocode(q) {
  const url = 'https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=cl'
    + '&viewbox=-72.52,-39.08,-71.85,-39.50&bounded=1&q=' + encodeURIComponent(q);
  const res = await fetch(url, { headers: { 'Accept-Language': 'es' } });
  const data = await res.json();
  return data[0] || null;
}

$('#findAddress').addEventListener('click', async () => {
  const input = form.elements.direccion;
  const q = input.value.trim();
  if (!q) { input.focus(); return; }
  const btn = $('#findAddress');
  btn.disabled = true;
  if (!shipping) $('#shipResult').textContent = 'Buscando la dirección…';
  try {
    await initShipMap();
    if (mapFailed) return;
    let hit = await geocode(q);
    if (!hit && !/villarrica|puc[oó]n/i.test(q)) hit = await geocode(q + ', Villarrica');
    if (hit) {
      setShipPoint(Number(hit.lat), Number(hit.lon), true);
      renderShipResult('Revisa que el marcador quede justo en el lugar de entrega; puedes arrastrarlo.');
    } else {
      renderShipResult('No encontramos esa dirección. Marca el lugar directamente en el mapa.');
    }
  } catch {
    renderShipResult('No pudimos buscar la dirección. Marca el lugar directamente en el mapa.');
  } finally {
    btn.disabled = false;
  }
});
form.elements.direccion.addEventListener('keydown', e => {
  if (e.key === 'Enter') { e.preventDefault(); $('#findAddress').click(); }
});

/* Leyenda de precios */
$('#shipLegend').innerHTML = ZONAS.PRICE_LIST.map(([name, price]) =>
  `<li><span class="swatch" style="background:${ZONAS.COLORS[price]}"></span><span>${esc(name)}</span><strong>${money(price)}</strong></li>`
).join('');

syncDeliveryFields();

function formatDate(iso) {
  const [y, m, d] = iso.split('-');
  return `${d}-${m}-${y}`;
}

$('#sendOrder').addEventListener('click', () => {
  const els = form.elements;
  syncDateLimits();
  const required = [els.nombre, els.telefono, els.fecha, els.hora].concat(els.direccion.required ? [els.direccion] : []);
  let firstBad = null;
  required.forEach(el => {
    const bad = !el.value.trim() || (el.type === 'date' && el.value < el.min);
    el.classList.toggle('is-invalid', bad);
    if (bad && !firstBad) firstBad = el;
  });
  if (firstBad) {
    $('#formError').textContent = 'Por favor completa los campos marcados.';
    firstBad.focus();
    return;
  }

  const delivery = isDelivery();
  if (delivery && !mapFailed && (!shipping || !shipping.ok)) {
    $('#formError').textContent = !shipping
      ? 'Marca en el mapa el lugar de entrega para calcular el envío.'
      : 'El lugar marcado está fuera de nuestra zona de despacho. Elige retiro en tienda o escríbenos por WhatsApp.';
    $('#shipMap').scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  $('#formError').textContent = '';

  const { total, hasFrom } = cartTotals();
  const from = hasFrom ? 'desde ' : '';
  const lines = cart.map(l => {
    const { p, o, subtotal } = lineInfo(l);
    const opt = p.options.length > 1 ? ` (${o.label})` : '';
    return `• ${l.qty} x ${p.name}${opt} — ${p.from ? 'desde ' : ''}${money(subtotal)}`;
  });

  const shipKnown = delivery && shipping && shipping.ok;
  const shipPrice = shipKnown ? shipping.price : 0;
  const msg = [
    'Hola Pri y Adele 🌸 Quiero hacer este pedido:',
    '',
    ...lines,
    '',
    ...(delivery ? [
      `Productos: ${from}${money(total)}`,
      shipKnown ? `Envío (${shipping.name}): ${money(shipPrice)}` : 'Envío: a confirmar',
    ] : []),
    `Total referencial: ${from}${money(total + shipPrice)}`,
    '',
    `Nombre: ${els.nombre.value.trim()}`,
    `Teléfono: ${els.telefono.value.trim()}`,
    `Entrega: ${els.entrega.value}`,
    ...(delivery ? [
      `Dirección: ${els.direccion.value.trim()}`,
      ...(shipKnown ? [`Ubicación: https://www.google.com/maps?q=${shipping.lat.toFixed(6)},${shipping.lng.toFixed(6)}`] : []),
      ...(els.recibe.value.trim() ? [`Recibe: ${els.recibe.value.trim()}`] : []),
    ] : []),
    `Fecha: ${formatDate(els.fecha.value)}`,
    `Horario: ${els.hora.value} hrs`,
    ...(els.tarjeta.value.trim() ? [`Mensaje para la tarjeta: "${els.tarjeta.value.trim()}"`] : []),
    ...(els.notas.value.trim() ? [`Notas: ${els.notas.value.trim()}`] : []),
  ].join('\n');

  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
});

form.addEventListener('input', e => e.target.classList.remove('is-invalid'));
form.addEventListener('submit', e => e.preventDefault());

/* ---------- Toast ---------- */
let toastTimer;
function showToast(text) {
  const t = $('#toast');
  t.innerHTML = `<span>${esc(text)}</span><button type="button">Ver carrito</button>`;
  $('button', t).onclick = () => { t.classList.remove('is-show'); openCart(); };
  t.classList.add('is-show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('is-show'), 3200);
}

/* ---------- Menú móvil ---------- */
const menuBtn = $('#menuToggle');
const mobileNav = $('#mobileNav');
menuBtn.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('is-open');
  menuBtn.setAttribute('aria-expanded', open);
});
$$('a', mobileNav).forEach(a => a.addEventListener('click', () => {
  mobileNav.classList.remove('is-open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));

/* ---------- Teclado ---------- */
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (modal.classList.contains('is-open')) closeModal();
  else if (drawer.classList.contains('is-open')) closeCart();
});

/* ---------- Animaciones al hacer scroll ---------- */
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => io.observe(el));
} else {
  $$('.reveal').forEach(el => el.classList.add('is-visible'));
}

/* ---------- Inicio ---------- */
renderProducts();
renderCart();
