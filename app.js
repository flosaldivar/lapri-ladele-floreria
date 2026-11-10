/* La Pri & la Adele · catálogo y carrito
   Precios referenciales del Catálogo 2026 */

const WHATSAPP = '56994512041';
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
  $('#cartTotal').textContent = (hasFrom ? 'desde ' : '') + money(total);
  if (empty) showCartView();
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
function showCartView() {
  $('#cartView').hidden = false; form.hidden = true;
  $('#checkoutBtn').hidden = false; $('#sendOrder').hidden = true;
  $('#cartTitle').textContent = 'Tu carrito';
}
function showCheckoutView() {
  $('#cartView').hidden = true; form.hidden = false;
  $('#checkoutBtn').hidden = true; $('#sendOrder').hidden = false;
  $('#cartTitle').textContent = 'Finalizar pedido';
  form.querySelector('input').focus();
}
$('#checkoutBtn').addEventListener('click', showCheckoutView);
$('#backToCart').addEventListener('click', showCartView);

const dateInput = form.elements.fecha;
const today = new Date();
dateInput.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

function syncDeliveryFields() {
  const delivery = form.elements.entrega.value === 'Despacho a domicilio';
  $('#deliveryFields').hidden = !delivery;
  form.elements.direccion.required = delivery;
}
form.addEventListener('change', e => { if (e.target.name === 'entrega') syncDeliveryFields(); });
syncDeliveryFields();

function formatDate(iso) {
  const [y, m, d] = iso.split('-');
  return `${d}-${m}-${y}`;
}

$('#sendOrder').addEventListener('click', () => {
  const els = form.elements;
  const required = [els.nombre, els.telefono, els.fecha].concat(els.direccion.required ? [els.direccion] : []);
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
  $('#formError').textContent = '';

  const { total, hasFrom } = cartTotals();
  const lines = cart.map(l => {
    const { p, o, subtotal } = lineInfo(l);
    const opt = p.options.length > 1 ? ` (${o.label})` : '';
    return `• ${l.qty} x ${p.name}${opt} — ${p.from ? 'desde ' : ''}${money(subtotal)}`;
  });

  const delivery = els.entrega.value === 'Despacho a domicilio';
  const msg = [
    'Hola Pri y Adele 🌸 Quiero hacer este pedido:',
    '',
    ...lines,
    '',
    `Total referencial: ${hasFrom ? 'desde ' : ''}${money(total)}`,
    '',
    `Nombre: ${els.nombre.value.trim()}`,
    `Teléfono: ${els.telefono.value.trim()}`,
    `Entrega: ${els.entrega.value}`,
    ...(delivery ? [
      `Dirección: ${els.direccion.value.trim()}, ${els.comuna.value}`,
      ...(els.recibe.value.trim() ? [`Recibe: ${els.recibe.value.trim()}`] : []),
    ] : []),
    `Fecha: ${formatDate(els.fecha.value)}`,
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
