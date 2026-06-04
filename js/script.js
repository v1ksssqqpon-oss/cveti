/* ============================================================
   Floréva — interactions
   ============================================================ */
(function () {
  'use strict';

  /* ---------- backend API ---------- */
  const API = (location.origin.startsWith('http') ? '' : 'http://localhost:3000') + '/api';

  /* ---------- product data (fallback if API offline) ---------- */
  let PRODUCTS = [
    { id: 1, name: 'Аврора', desc: 'Пионовидные розы и эвкалипт', price: 6900, cat: 'roses', tag: 'Хит', img: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=600&q=80' },
    { id: 2, name: 'Нежность', desc: 'Розовые пионы и гипсофила', price: 7500, cat: 'peony', tag: 'New', img: 'https://images.unsplash.com/photo-1455659817273-f96807779a8a?auto=format&fit=crop&w=600&q=80' },
    { id: 3, name: 'Лавандовый сон', desc: 'Лаванда, лизиантус, зелень', price: 5400, cat: 'mono', img: 'https://images.unsplash.com/photo-1468327768560-75b778cbb551?auto=format&fit=crop&w=600&q=80' },
    { id: 4, name: 'Розовое утро', desc: 'Кустовые розы в шляпной коробке', price: 8200, cat: 'box', tag: 'Premium', img: 'https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=600&q=80' },
    { id: 5, name: 'Белый ангел', desc: 'Белые розы и фрезия', price: 6300, cat: 'roses', img: 'https://images.unsplash.com/photo-1606041008023-472dfb5e530f?auto=format&fit=crop&w=600&q=80' },
    { id: 6, name: 'Пионовый рай', desc: 'Коралловые пионы premium', price: 9100, cat: 'peony', tag: 'Premium', img: 'https://images.unsplash.com/photo-1591886960571-74d43a9d4166?auto=format&fit=crop&w=600&q=80' },
    { id: 7, name: 'Тюльпановое поле', desc: 'Свежие весенние тюльпаны', price: 4200, cat: 'mono', tag: 'Сезон', img: 'https://images.unsplash.com/photo-1520903074185-8eca362b3dce?auto=format&fit=crop&w=600&q=80' },
    { id: 8, name: 'Сладкий комплимент', desc: 'Микс роз в дизайнерской коробке', price: 7800, cat: 'box', img: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=600&q=80' },
  ];

  let POPULAR = [
    { id: 9, name: 'Французский шик', desc: 'Авторская сборка из 51 розы', price: 12500, tag: 'Бестселлер', img: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=700&q=80' },
    { id: 10, name: 'Романтика', desc: 'Пионовидные розы и эвкалипт', price: 5950, old: 8500, tag: '−30%', img: 'https://images.unsplash.com/photo-1457089328109-e5d9bd499191?auto=format&fit=crop&w=700&q=80' },
    { id: 11, name: 'Букет невесты', desc: 'Изысканная свадебная композиция', price: 11200, tag: 'Premium', img: 'https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?auto=format&fit=crop&w=700&q=80' },
  ];

  const REVIEWS = [
    { name: 'Анна Соколова', role: 'Постоянный клиент', stars: 5, text: '«Заказывала букет маме на юбилей — привезли точно в срок, цветы свежайшие. Простояли две недели! Это лучший флористический салон в городе.»' },
    { name: 'Дмитрий Орлов', role: 'Клиент', stars: 5, text: '«Сделал сюрприз жене. Букет превзошёл все ожидания — упаковка, открытка, аромат. Floréva, спасибо за эмоции!»' },
    { name: 'Елена Морозова', role: 'Невеста', stars: 5, text: '«Оформляли свадьбу — флористы воплотили мечту в реальность. Гости были в восторге, всё нежно и стильно.»' },
  ];

  const money = n => n.toLocaleString('ru-RU') + ' ₽';

  /* ---------- render catalog ---------- */
  const cardTpl = p => `
    <article class="card" data-cat="${p.cat || ''}" data-id="${p.id}">
      <div class="card__media">
        ${p.tag ? `<span class="card__tag">${p.tag}</span>` : ''}
        <button class="card__fav" aria-label="В избранное">♡</button>
        <img src="${p.img}" alt="Букет ${p.name}" loading="lazy">
      </div>
      <div class="card__body">
        <h3 class="card__name">${p.name}</h3>
        <p class="card__desc">${p.desc}</p>
        <div class="card__foot">
          <div class="card__price">${money(p.price)}${p.old ? `<small>${money(p.old)}</small>` : ''}</div>
          <button class="card__add" data-add="${p.id}">＋ В корзину</button>
        </div>
      </div>
    </article>`;

  const cardsEl = document.getElementById('cards');
  if (cardsEl) cardsEl.innerHTML = PRODUCTS.map(cardTpl).join('');

  const popEl = document.getElementById('popular-grid');
  if (popEl) popEl.innerHTML = POPULAR.map(cardTpl).join('');

  const reviewsEl = document.getElementById('reviews-grid');
  if (reviewsEl) reviewsEl.innerHTML = REVIEWS.map(r => `
    <article class="review reveal">
      <div class="review__stars">${'★'.repeat(r.stars)}</div>
      <p class="review__text">${r.text}</p>
      <div class="review__author">
        <div class="review__avatar">${r.name[0]}</div>
        <div><div class="review__name">${r.name}</div><div class="review__role">${r.role}</div></div>
      </div>
    </article>`).join('');

  let ALL = [...PRODUCTS, ...POPULAR];

  /* ---------- hydrate catalog from backend API (graceful fallback) ---------- */
  (async function hydrate() {
    try {
      const res = await fetch(API + '/products');
      if (!res.ok) return;
      const data = await res.json();
      if (!Array.isArray(data) || !data.length) return;
      // normalize API shape -> website shape
      const norm = data.map(p => ({
        id: p.id, name: p.name, desc: p.desc, price: p.price,
        old: p.oldPrice || null, cat: p.category, tag: (p.tags && p.tags[0]) || null, img: p.img,
      }));
      PRODUCTS = norm;
      POPULAR = norm.filter(p => ['Бестселлер', 'Хит', 'Premium'].includes(p.tag)).slice(0, 3);
      if (POPULAR.length < 3) POPULAR = norm.slice(0, 3);
      ALL = norm;
      if (cardsEl) cardsEl.innerHTML = PRODUCTS.map(cardTpl).join('');
      if (popEl) popEl.innerHTML = POPULAR.map(cardTpl).join('');
      // re-observe freshly rendered cards for reveal animation
      document.querySelectorAll('.card').forEach((c, i) => {
        if (!c.classList.contains('reveal')) { c.classList.add('reveal'); c.style.transitionDelay = (i % 4) * 0.07 + 's'; }
        c.classList.add('in');
      });
    } catch (_) { /* API offline — keep static fallback */ }
  })();

  /* ---------- header scroll ---------- */
  const header = document.getElementById('header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 30);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    nav.classList.toggle('open');
  });
  nav.querySelectorAll('.nav__link').forEach(l =>
    l.addEventListener('click', () => { burger.classList.remove('open'); nav.classList.remove('open'); })
  );

  /* ---------- filters ---------- */
  const filters = document.getElementById('filters');
  if (filters) filters.addEventListener('click', e => {
    const btn = e.target.closest('.filter');
    if (!btn) return;
    filters.querySelectorAll('.filter').forEach(f => f.classList.remove('is-active'));
    btn.classList.add('is-active');
    const f = btn.dataset.filter;
    cardsEl.querySelectorAll('.card').forEach(c => {
      const show = f === 'all' || c.dataset.cat === f;
      c.style.display = show ? '' : 'none';
      if (show) { c.style.animation = 'none'; void c.offsetWidth; c.style.animation = 'cardFloat .01s'; c.classList.add('in'); }
    });
  });

  /* ---------- favourite ---------- */
  document.body.addEventListener('click', e => {
    const fav = e.target.closest('.card__fav');
    if (fav) { fav.classList.toggle('active'); fav.textContent = fav.classList.contains('active') ? '♥' : '♡'; }
  });

  /* ---------- CART ---------- */
  const cart = {};
  const cartCount = document.getElementById('cartCount');
  const drawer = document.getElementById('drawer');
  const overlay = document.getElementById('drawerOverlay');
  const drawerBody = document.getElementById('drawerBody');
  const drawerTotal = document.getElementById('drawerTotal');

  const findProduct = id => ALL.find(p => p.id === id);

  function renderCart() {
    const ids = Object.keys(cart);
    const count = ids.reduce((s, id) => s + cart[id], 0);
    cartCount.textContent = count;
    cartCount.classList.toggle('show', count > 0);

    if (!ids.length) {
      drawerBody.innerHTML = '<div class="drawer__empty"><span>🌸</span>Корзина пуста.<br>Выберите букет из каталога!</div>';
      drawerTotal.textContent = money(0);
      return;
    }
    let total = 0;
    drawerBody.innerHTML = ids.map(id => {
      const p = findProduct(+id); const qty = cart[id]; total += p.price * qty;
      return `<div class="cart-item">
        <img src="${p.img}" alt="${p.name}">
        <div class="cart-item__info">
          <div class="cart-item__name">${p.name}</div>
          <div class="cart-item__price">${money(p.price)}</div>
          <div class="cart-item__qty">
            <button data-dec="${id}">−</button><span>${qty}</span><button data-inc="${id}">＋</button>
          </div>
        </div>
        <button class="cart-item__remove" data-rm="${id}" aria-label="Удалить">✕</button>
      </div>`;
    }).join('');
    drawerTotal.textContent = money(total);
  }

  function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    renderCart();
    showToast(`«${findProduct(id).name}» добавлен в корзину`);
    cartCount.animate([{ transform: 'scale(1.4)' }, { transform: 'scale(1)' }], { duration: 350, easing: 'cubic-bezier(.22,.61,.36,1)' });
  }

  document.body.addEventListener('click', e => {
    const add = e.target.closest('[data-add]');
    if (add) { addToCart(+add.dataset.add); return; }
    const inc = e.target.closest('[data-inc]'); if (inc) { cart[inc.dataset.inc]++; renderCart(); return; }
    const dec = e.target.closest('[data-dec]'); if (dec) { const k = dec.dataset.dec; if (--cart[k] <= 0) delete cart[k]; renderCart(); return; }
    const rm = e.target.closest('[data-rm]'); if (rm) { delete cart[rm.dataset.rm]; renderCart(); return; }
  });

  const openDrawer = () => { drawer.classList.add('open'); overlay.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const closeDrawer = () => { drawer.classList.remove('open'); overlay.classList.remove('open'); document.body.style.overflow = ''; };
  document.getElementById('cartBtn').addEventListener('click', openDrawer);
  document.getElementById('drawerClose').addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);

  /* ---------- checkout: send order to backend API ---------- */
  const checkoutBtn = document.getElementById('checkoutBtn');
  if (checkoutBtn) checkoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const ids = Object.keys(cart);
    if (!ids.length) { showToast('Корзина пуста 🌸'); return; }
    drawerBody.innerHTML = `
      <form id="orderForm" class="order-form">
        <h4 class="order-form__title">Оформление заказа</h4>
        <label>Имя получателя<input name="customerName" required></label>
        <label>Телефон<input name="phone" type="tel" placeholder="+7 …" required></label>
        <label>Адрес доставки<input name="address" placeholder="Город, улица, дом" required></label>
        <label>Промокод<input name="promo" placeholder="FLOREVA15"></label>
        <label>Комментарий<textarea name="comment" rows="2" placeholder="Открытка, время доставки…"></textarea></label>
        <button type="submit" class="btn btn--primary btn--block">Подтвердить заказ</button>
        <button type="button" class="btn btn--ghost btn--block" id="backToCart" style="margin-top:8px">← Назад в корзину</button>
      </form>`;
    document.getElementById('backToCart').addEventListener('click', renderCart);
    document.getElementById('orderForm').addEventListener('submit', submitOrder);
  });

  async function submitOrder(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    const payload = Object.fromEntries(f);
    payload.items = Object.entries(cart).map(([id, qty]) => ({ productId: +id, qty }));
    payload.source = 'website';
    try {
      const res = await fetch(API + '/orders', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error((await res.json()).error || 'Ошибка');
      const { order } = await res.json();
      Object.keys(cart).forEach(k => delete cart[k]);
      drawerBody.innerHTML = `<div class="drawer__empty"><span>🎉</span><b>Заказ #${order.id} оформлен!</b><br>Сумма: ${money(order.total)}<br><br>Мы свяжемся с вами для подтверждения. Спасибо!</div>`;
      drawerTotal.textContent = money(0);
      cartCount.textContent = '0'; cartCount.classList.remove('show');
      showToast(`Заказ #${order.id} принят! 🌸`);
    } catch (err) {
      // API offline → fallback to WhatsApp order
      const text = encodeURIComponent('Здравствуйте! Хочу заказать: ' + Object.keys(cart).map(id => findProduct(+id).name + ' ×' + cart[id]).join(', '));
      window.open('https://wa.me/79001234567?text=' + text, '_blank');
      showToast('Оформляем через WhatsApp');
    }
  }

  /* ---------- toast ---------- */
  const toast = document.getElementById('toast');
  let toastT;
  function showToast(msg) {
    toast.textContent = msg; toast.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  renderCart();

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  // cards get reveal too
  document.querySelectorAll('.card').forEach((c, i) => { c.classList.add('reveal'); c.style.transitionDelay = (i % 4) * 0.07 + 's'; io.observe(c); });

  /* ---------- floating petals ---------- */
  const petalLayer = document.querySelector('.petals');
  const PETALS = ['🌸', '🌷', '❀', '✿', '🌺'];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (petalLayer && !reduce) {
    const N = window.innerWidth < 600 ? 7 : 14;
    for (let i = 0; i < N; i++) {
      const s = document.createElement('span');
      s.textContent = PETALS[i % PETALS.length];
      s.style.left = Math.random() * 100 + '%';
      s.style.fontSize = (0.9 + Math.random() * 1.1) + 'rem';
      s.style.animationDuration = (10 + Math.random() * 12) + 's';
      s.style.animationDelay = (-Math.random() * 15) + 's';
      petalLayer.appendChild(s);
    }
  }
})();
