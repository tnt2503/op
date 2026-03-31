// ============================================================
// SCRIPT.JS - One Piece Shop | Bootstrap 5
// ============================================================

// ===================== LOCALSTORAGE =====================
const LS_CART      = 'op_cart';
const LS_WISHLIST  = 'op_wishlist';
const LS_ORDERS    = 'op_orders';

const getLS = (k)       => JSON.parse(localStorage.getItem(k) || 'null');
const setLS = (k, v)    => localStorage.setItem(k, JSON.stringify(v));

if (!getLS(LS_CART))     setLS(LS_CART, []);
if (!getLS(LS_WISHLIST)) setLS(LS_WISHLIST, []);
if (!getLS(LS_ORDERS))   setLS(LS_ORDERS, []);

// ===================== TIỆN ÍCH =====================
const fmt = (n) => Number(n).toLocaleString('vi-VN') + ' ₫';

function showToast(msg, type = 'success') {
  const existing = document.getElementById('op-toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.id = 'op-toast';
  toast.className = `op-toast op-toast-${type}`;
  toast.innerHTML = `<span>${type === 'success' ? '✓' : '!'}</span> ${msg}`;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 400); }, 2500);
}

// ===================== CẬP NHẬT GIỎ HÀNG =====================
function updateCartBadge() {
  const count = (getLS(LS_CART) || []).reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('.cart-badge').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

// ===================== THÊM VÀO GIỎ =====================
function addToCart(productId, qty = 1, variant = {}) {
  const p = products.find(x => x.id === productId);
  if (!p) return;
  const cart = getLS(LS_CART) || [];
  const key  = productId + '::' + JSON.stringify(variant);
  const idx  = cart.findIndex(i => i.key === key);
  if (idx > -1) {
    cart[idx].qty = Math.min(p.stock, cart[idx].qty + qty);
  } else {
    cart.push({ key, productId: p.id, name: p.name, price: p.price, image: p.images[0], qty: Math.min(qty, p.stock), variant });
  }
  setLS(LS_CART, cart);
  updateCartBadge();
  showToast('Đã thêm vào giỏ hàng!');
}

// ===================== YÊU THÍCH =====================
function toggleWishlist(productId) {
  const wish = getLS(LS_WISHLIST) || [];
  const idx  = wish.indexOf(productId);
  if (idx > -1) { wish.splice(idx, 1); showToast('Đã bỏ yêu thích', 'info'); }
  else           { wish.push(productId); showToast('Đã thêm vào yêu thích ❤️'); }
  setLS(LS_WISHLIST, wish);
  return wish.includes(productId);
}

// ===================== MODAL CHỌN BIẾN THỂ =====================
function openVariantModal(product, onConfirm) {
  const modalEl = document.getElementById('variantModal');
  if (!modalEl) return;

  document.getElementById('variantModalTitle').textContent = product.name;
  document.getElementById('variantModalImg').src = product.images[0];
  document.getElementById('variantModalPrice').textContent = fmt(product.price);

  const colorWrap = document.getElementById('variantColorWrap');
  const sizeWrap  = document.getElementById('variantSizeWrap');
  colorWrap.innerHTML = '';
  sizeWrap.innerHTML  = '';

  if (product.variants?.color?.length) {
    colorWrap.closest('.mb-3').style.display = '';
    product.variants.color.forEach((c, i) => {
      const id  = 'color_' + i;
      colorWrap.innerHTML += `
        <input type="radio" class="btn-check" name="varColor" id="${id}" value="${c}" ${i === 0 ? 'checked' : ''}>
        <label class="btn btn-outline-secondary btn-sm" for="${id}">${c}</label>
      `;
    });
  } else {
    colorWrap.closest('.mb-3').style.display = 'none';
  }

  if (product.variants?.size?.length) {
    sizeWrap.closest('.mb-3').style.display = '';
    product.variants.size.forEach((s, i) => {
      const id = 'size_' + i;
      sizeWrap.innerHTML += `
        <input type="radio" class="btn-check" name="varSize" id="${id}" value="${s}" ${i === 0 ? 'checked' : ''}>
        <label class="btn btn-outline-secondary btn-sm" for="${id}">${s}</label>
      `;
    });
  } else {
    sizeWrap.closest('.mb-3').style.display = 'none';
  }

  document.getElementById('variantQty').value = 1;

  const confirmBtn = document.getElementById('variantConfirmBtn');
  const newBtn     = confirmBtn.cloneNode(true);
  confirmBtn.parentNode.replaceChild(newBtn, confirmBtn);
  newBtn.addEventListener('click', () => {
    const qty     = parseInt(document.getElementById('variantQty').value) || 1;
    const colEl   = document.querySelector('input[name="varColor"]:checked');
    const sizeEl  = document.querySelector('input[name="varSize"]:checked');
    const variant = {};
    if (colEl)  variant.color = colEl.value;
    if (sizeEl) variant.size  = sizeEl.value;
    if (typeof onConfirm === 'function') onConfirm(qty, variant);
    bootstrap.Modal.getInstance(modalEl).hide();
  });

  new bootstrap.Modal(modalEl).show();
}

// ===================== CARD SẢN PHẨM =====================
function createProductCard(p) {
  const wish    = getLS(LS_WISHLIST) || [];
  const inWish  = wish.includes(p.id);
  const col     = document.createElement('div');
  col.className = 'col';
  col.innerHTML = `
    <div class="product-card h-100" data-id="${p.id}">
      <div class="product-card__img-wrap">
        <a href="product-detail.html?id=${p.id}">
          <img src="${p.images[0]}" alt="${p.name}" class="product-card__img" loading="lazy">
          ${p.images[1] ? `<img src="${p.images[1]}" alt="${p.name}" class="product-card__img product-card__img--hover" loading="lazy">` : ''}
        </a>
        <button class="product-card__wish ${inWish ? 'active' : ''}" data-pid="${p.id}" title="Yêu thích">
          <i class="bi ${inWish ? 'bi-heart-fill' : 'bi-heart'}"></i>
        </button>
        ${p.featured ? '<span class="product-card__badge">Nổi bật</span>' : ''}
      </div>
      <div class="product-card__body">
        <div class="product-card__cat">${p.category}</div>
        <a href="product-detail.html?id=${p.id}" class="product-card__name">${p.name}</a>
        <div class="product-card__price">${fmt(p.price)}</div>
        <div class="product-card__colors">
          ${(p.variants?.color || []).map(c => `<span class="color-dot" title="${c}" style="background:${colorToHex(c)}"></span>`).join('')}
        </div>
        <button class="btn op-btn-primary w-100 mt-2 btn-add-cart" data-pid="${p.id}">
          <i class="bi bi-bag-plus me-1"></i>Thêm vào giỏ
        </button>
      </div>
    </div>
  `;

  col.querySelector('.btn-add-cart').addEventListener('click', () => {
    openVariantModal(p, (qty, variant) => addToCart(p.id, qty, variant));
  });

  col.querySelector('.product-card__wish').addEventListener('click', (e) => {
    const btn = e.currentTarget;
    const inW = toggleWishlist(p.id);
    btn.classList.toggle('active', inW);
    btn.querySelector('i').className = 'bi ' + (inW ? 'bi-heart-fill' : 'bi-heart');
  });

  return col;
}

// ===================== MÀU → HEX (đơn giản) =====================
function colorToHex(colorName) {
  const map = {
    'Đen': '#1a1a1a', 'Trắng': '#f5f5f0', 'Đỏ': '#c0392b', 'Xanh': '#1a5f9e',
    'Nâu': '#7d5b3c', 'Xám': '#8c8c8c', 'Xám ghi': '#a0a0a0', 'Xám chì': '#6b6b6b',
    'Vàng': '#e8b84b', 'Lục': '#4a7c59', 'Kem': '#ede8d0', 'Be': '#c8b99a',
  };
  return map[colorName] || '#ccc';
}

// ===================== RENDER FEATURED =====================
function renderFeatured(targetId) {
  const el = document.getElementById(targetId);
  if (!el) return;
  const featured = products.filter(p => p.featured);
  el.innerHTML = '';
  featured.forEach(p => el.appendChild(createProductCard(p)));
}

// ===================== RENDER DANH SÁCH SẢN PHẨM =====================
function renderProductsList(targetId) {
  const el = document.getElementById(targetId);
  if (!el) return;

  let list  = [...products];
  const q   = (document.getElementById('tnt_search_input')?.value || '').trim().toLowerCase();
  const cat = document.getElementById('tnt_cat_select')?.value || '';
  const sort= document.getElementById('tnt_sort_select')?.value || '';

  if (q)   list = list.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  if (cat) list = list.filter(p => p.category === cat);
  if (sort === 'price_asc')  list.sort((a, b) => a.price - b.price);
  if (sort === 'price_desc') list.sort((a, b) => b.price - a.price);
  if (sort === 'name_az')    list.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
  if (sort === 'name_za')    list.sort((a, b) => b.name.localeCompare(a.name, 'vi'));

  el.innerHTML = '';

  // Đếm kết quả
  const countEl = document.getElementById('product-count');
  if (countEl) countEl.textContent = list.length + ' sản phẩm';

  if (list.length === 0) {
    el.innerHTML = `<div class="col-12 text-center py-5">
      <i class="bi bi-search" style="font-size:3rem;color:var(--op-gold)"></i>
      <p class="mt-3 op-text-muted">Không tìm thấy sản phẩm phù hợp.</p>
    </div>`;
    return;
  }
  list.forEach(p => el.appendChild(createProductCard(p)));

  // Điền danh mục vào select (chỉ 1 lần)
  const sel = document.getElementById('tnt_cat_select');
  if (sel && sel.options.length <= 1) {
    const cats = [...new Set(products.map(p => p.category))];
    cats.forEach(c => sel.add(new Option(c, c)));
  }
}

// ===================== RENDER CHI TIẾT SẢN PHẨM =====================
function renderProductDetail() {
  const el = document.getElementById('tnt_product_detail');
  if (!el) return;
  const id = parseInt(new URLSearchParams(location.search).get('id'));
  const p  = products.find(x => x.id === id);
  if (!p) { el.innerHTML = '<p class="text-center py-5">Không tìm thấy sản phẩm.</p>'; return; }

  document.title = p.name + ' | OP Shop';

  let selectedColor = p.variants?.color?.[0] || '';
  let selectedSize  = p.variants?.size?.[0] || '';

  el.innerHTML = `
    <div class="row g-4">
      <!-- Gallery -->
      <div class="col-lg-6">
        <div class="detail-gallery">
          <div class="detail-main-img-wrap position-relative">
            <img id="detail-main-img" src="${p.images[0]}" alt="${p.name}" class="detail-main-img w-100">
          </div>
          <div class="detail-thumbs d-flex gap-2 mt-3 flex-wrap">
            ${p.images.map((img, i) => `
              <img src="${img}" alt="" class="detail-thumb ${i === 0 ? 'active' : ''}" data-idx="${i}" loading="lazy">
            `).join('')}
          </div>
        </div>
      </div>
      <!-- Info -->
      <div class="col-lg-6">
        <div class="detail-info">
          <span class="detail-cat">${p.category}</span>
          <h1 class="detail-name">${p.name}</h1>
          <div class="detail-price">${fmt(p.price)}</div>
          <p class="detail-desc">${p.description}</p>

          ${p.variants?.color?.length ? `
          <div class="detail-variant-group">
            <div class="detail-variant-label">Màu sắc: <strong id="selected-color">${selectedColor}</strong></div>
            <div class="d-flex flex-wrap gap-2" id="color-opts">
              ${p.variants.color.map((c, i) => `
                <button class="btn btn-variant-color ${i === 0 ? 'active' : ''}" data-color="${c}" title="${c}">
                  <span class="color-swatch" style="background:${colorToHex(c)}"></span>${c}
                </button>
              `).join('')}
            </div>
          </div>` : ''}

          ${p.variants?.size?.length ? `
          <div class="detail-variant-group mt-3">
            <div class="detail-variant-label">Size: <strong id="selected-size">${selectedSize}</strong></div>
            <div class="d-flex flex-wrap gap-2" id="size-opts">
              ${p.variants.size.map((s, i) => `
                <button class="btn btn-variant-size ${i === 0 ? 'active' : ''}" data-size="${s}">${s}</button>
              `).join('')}
            </div>
          </div>` : ''}

          <div class="detail-qty-wrap mt-4">
            <label class="detail-variant-label">Số lượng</label>
            <div class="qty-control">
              <button class="qty-btn" id="qty-minus">−</button>
              <input type="number" id="detail-qty" value="1" min="1" max="${p.stock}" class="qty-input">
              <button class="qty-btn" id="qty-plus">+</button>
            </div>
            <small class="op-text-muted">Còn ${p.stock} sản phẩm</small>
          </div>

          <div class="d-flex gap-3 mt-4">
            <button class="btn op-btn-primary flex-grow-1 py-3" id="detail-add-cart">
              <i class="bi bi-bag-plus me-2"></i>Thêm vào giỏ
            </button>
            <button class="btn op-btn-outline py-3 px-3" id="detail-wishlist" title="Yêu thích">
              <i class="bi bi-heart"></i>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Related -->
    <div class="mt-5">
      <h3 class="section-title">Sản phẩm liên quan</h3>
      <div class="row row-cols-2 row-cols-md-4 g-3" id="related-products"></div>
    </div>
  `;

  // Thumb click
  el.querySelectorAll('.detail-thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      el.querySelectorAll('.detail-thumb').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      document.getElementById('detail-main-img').src = p.images[parseInt(thumb.dataset.idx)];
    });
  });

  // Color
  el.querySelectorAll('#color-opts .btn-variant-color').forEach(btn => {
    btn.addEventListener('click', () => {
      el.querySelectorAll('#color-opts .btn-variant-color').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedColor = btn.dataset.color;
      document.getElementById('selected-color').textContent = selectedColor;
    });
  });

  // Size
  el.querySelectorAll('#size-opts .btn-variant-size').forEach(btn => {
    btn.addEventListener('click', () => {
      el.querySelectorAll('#size-opts .btn-variant-size').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedSize = btn.dataset.size;
      document.getElementById('selected-size').textContent = selectedSize;
    });
  });

  // Qty
  document.getElementById('qty-minus').addEventListener('click', () => {
    const inp = document.getElementById('detail-qty');
    if (parseInt(inp.value) > 1) inp.value = parseInt(inp.value) - 1;
  });
  document.getElementById('qty-plus').addEventListener('click', () => {
    const inp = document.getElementById('detail-qty');
    if (parseInt(inp.value) < p.stock) inp.value = parseInt(inp.value) + 1;
  });

  // Add to cart
  document.getElementById('detail-add-cart').addEventListener('click', () => {
    const qty = parseInt(document.getElementById('detail-qty').value) || 1;
    const variant = {};
    if (selectedColor) variant.color = selectedColor;
    if (selectedSize)  variant.size  = selectedSize;
    addToCart(p.id, qty, variant);
  });

  // Wishlist
  const wishBtn = document.getElementById('detail-wishlist');
  const initWish = (getLS(LS_WISHLIST) || []).includes(p.id);
  wishBtn.querySelector('i').className = 'bi ' + (initWish ? 'bi-heart-fill' : 'bi-heart');
  if (initWish) wishBtn.classList.add('active');
  wishBtn.addEventListener('click', () => {
    const inW = toggleWishlist(p.id);
    wishBtn.querySelector('i').className = 'bi ' + (inW ? 'bi-heart-fill' : 'bi-heart');
    wishBtn.classList.toggle('active', inW);
  });

  // Related products
  const related = products.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4);
  const relEl   = document.getElementById('related-products');
  related.forEach(r => relEl.appendChild(createProductCard(r)));
}

// ===================== RENDER GIỎ HÀNG =====================
function renderCart(targetId) {
  const el = document.getElementById(targetId);
  if (!el) return;

  const cart = getLS(LS_CART) || [];
  const summaryEl = document.getElementById('cart-summary');

  if (cart.length === 0) {
    el.innerHTML = `
      <div class="text-center py-5">
        <i class="bi bi-cart-x" style="font-size:4rem;color:var(--op-gold)"></i>
        <p class="mt-3 fs-5">Giỏ hàng của bạn đang trống</p>
        <a href="products.html" class="btn op-btn-primary mt-2">Khám phá sản phẩm</a>
      </div>`;
    if (summaryEl) summaryEl.innerHTML = '';
    return;
  }

  el.innerHTML = `
    <div class="cart-header d-flex justify-content-between align-items-center mb-3">
      <span class="fw-bold">${cart.reduce((s, i) => s + i.qty, 0)} sản phẩm</span>
      <button class="btn btn-sm btn-outline-danger" id="clear-cart">
        <i class="bi bi-trash me-1"></i>Xóa tất cả
      </button>
    </div>
  `;

  cart.forEach(item => {
    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <img src="${item.image || '../images/products/r1.jpg'}" alt="${item.name}" class="cart-item__img">
      <div class="cart-item__info">
        <div class="cart-item__name">${item.name}</div>
        <div class="cart-item__variant op-text-muted small">
          ${item.variant?.color ? 'Màu: ' + item.variant.color : ''}
          ${item.variant?.size  ? ' | Size: ' + item.variant.size : ''}
        </div>
        <div class="cart-item__price">${fmt(item.price)}</div>
      </div>
      <div class="cart-item__actions">
        <div class="qty-control qty-control--sm">
          <button class="qty-btn qty-dec">−</button>
          <input type="number" value="${item.qty}" min="1" class="qty-input qty-inp">
          <button class="qty-btn qty-inc">+</button>
        </div>
        <button class="btn btn-sm btn-link text-danger p-0 mt-2 btn-remove">
          <i class="bi bi-x-circle"></i>
        </button>
      </div>
    `;

    row.querySelector('.qty-dec').addEventListener('click', () => {
      let c = getLS(LS_CART) || [];
      const i = c.findIndex(x => x.key === item.key);
      if (i > -1) { if (c[i].qty > 1) { c[i].qty--; setLS(LS_CART, c); updateCartBadge(); renderCart(targetId); } }
    });
    row.querySelector('.qty-inc').addEventListener('click', () => {
      let c = getLS(LS_CART) || [];
      const i = c.findIndex(x => x.key === item.key);
      const p = products.find(x => x.id === item.productId);
      if (i > -1 && p) { c[i].qty = Math.min(p.stock, c[i].qty + 1); setLS(LS_CART, c); updateCartBadge(); renderCart(targetId); }
    });
    row.querySelector('.qty-inp').addEventListener('change', (e) => {
      let c = getLS(LS_CART) || [];
      const i = c.findIndex(x => x.key === item.key);
      if (i > -1) { c[i].qty = Math.max(1, parseInt(e.target.value) || 1); setLS(LS_CART, c); updateCartBadge(); renderCart(targetId); }
    });
    row.querySelector('.btn-remove').addEventListener('click', () => {
      let c = (getLS(LS_CART) || []).filter(x => x.key !== item.key);
      setLS(LS_CART, c); updateCartBadge(); renderCart(targetId);
    });

    el.appendChild(row);
  });

  document.getElementById('clear-cart')?.addEventListener('click', () => {
    if (confirm('Xóa toàn bộ giỏ hàng?')) { setLS(LS_CART, []); updateCartBadge(); renderCart(targetId); }
  });

  if (summaryEl) {
    const total = (getLS(LS_CART) || []).reduce((s, i) => s + i.qty * i.price, 0);
    summaryEl.innerHTML = `
      <div class="cart-summary-box">
        <h5 class="mb-3">Tóm tắt đơn hàng</h5>
        <div class="d-flex justify-content-between mb-2"><span>Tạm tính</span><span>${fmt(total)}</span></div>
        <div class="d-flex justify-content-between mb-2"><span>Vận chuyển</span><span class="text-success">Miễn phí</span></div>
        <hr>
        <div class="d-flex justify-content-between fw-bold fs-5"><span>Tổng cộng</span><span class="op-gold-text">${fmt(total)}</span></div>
        <a href="checkout.html" class="btn op-btn-primary w-100 mt-3 py-3">
          <i class="bi bi-credit-card me-2"></i>Tiến hành thanh toán
        </a>
        <a href="products.html" class="btn op-btn-outline w-100 mt-2">Tiếp tục mua sắm</a>
      </div>
    `;
  }
}

// ===================== RENDER ORDER SUMMARY (CHECKOUT) =====================
function renderOrderSummary(targetId) {
  const el = document.getElementById(targetId);
  if (!el) return;
  const cart = getLS(LS_CART) || [];
  if (cart.length === 0) { el.innerHTML = '<p>Giỏ hàng trống.</p>'; return; }
  const total = cart.reduce((s, i) => s + i.qty * i.price, 0);
  el.innerHTML = cart.map(item => `
    <div class="d-flex justify-content-between align-items-center mb-3">
      <div class="d-flex gap-3 align-items-center">
        <img src="${item.image || '../images/products/r1.jpg'}" style="width:60px;height:60px;object-fit:cover;border-radius:8px" alt="">
        <div>
          <div class="fw-semibold">${item.name}</div>
          <small class="op-text-muted">${item.variant?.color || ''} ${item.variant?.size ? '/ ' + item.variant.size : ''} × ${item.qty}</small>
        </div>
      </div>
      <span class="fw-bold">${fmt(item.price * item.qty)}</span>
    </div>
  `).join('') + `<hr><div class="d-flex justify-content-between fw-bold fs-5"><span>Tổng cộng</span><span class="op-gold-text">${fmt(total)}</span></div>`;
}

// ===================== INIT CHECKOUT =====================
function initCheckout() {
  const form = document.getElementById('tnt_checkout_form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const cart = getLS(LS_CART) || [];
    if (cart.length === 0) { showToast('Giỏ hàng trống!', 'error'); return; }
    const order = {
      id: Date.now(),
      fullname : document.getElementById('tnt_fullname').value.trim(),
      phone    : document.getElementById('tnt_phone').value.trim(),
      email    : document.getElementById('tnt_email').value.trim(),
      address  : document.getElementById('tnt_address').value.trim(),
      note     : document.getElementById('tnt_note')?.value.trim() || '',
      items    : cart,
      total    : cart.reduce((s, i) => s + i.price * i.qty, 0),
      date     : new Date().toLocaleString('vi-VN')
    };
    const orders = getLS(LS_ORDERS) || [];
    orders.push(order);
    setLS(LS_ORDERS, orders);
    setLS(LS_CART, []);
    updateCartBadge();
    window.location.href = `thankyou.html?order=${order.id}`;
  });
}

// ===================== INIT CONTACT =====================
function initContact() {
  const form = document.getElementById('tnt_contact_form');
  if (!form) return;
  const nameInp    = document.getElementById('tnt_c_name');
  const emailInp   = document.getElementById('tnt_c_email');
  const msgInp     = document.getElementById('tnt_c_content');
  const noticeEl   = document.getElementById('tnt_contact_notice');

  const validate = (inp, errId, fn) => {
    const err = document.getElementById(errId);
    const msg = fn(inp.value.trim());
    if (err) { err.textContent = msg; err.style.display = msg ? 'block' : 'none'; }
    inp.classList.toggle('is-invalid', !!msg);
    return !msg;
  };

  nameInp?.addEventListener('input',  () => validate(nameInp,  'err_name',    v => v.length < 2 ? 'Họ tên tối thiểu 2 ký tự' : ''));
  emailInp?.addEventListener('input', () => validate(emailInp, 'err_email',   v => /^\S+@\S+\.\S+$/.test(v) ? '' : 'Email không hợp lệ'));
  msgInp?.addEventListener('input',   () => validate(msgInp,   'err_content', v => v.length < 10 ? 'Nội dung tối thiểu 10 ký tự' : ''));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = [
      validate(nameInp,  'err_name',    v => v.length < 2 ? 'Họ tên tối thiểu 2 ký tự' : ''),
      validate(emailInp, 'err_email',   v => /^\S+@\S+\.\S+$/.test(v) ? '' : 'Email không hợp lệ'),
      validate(msgInp,   'err_content', v => v.length < 10 ? 'Nội dung tối thiểu 10 ký tự' : ''),
    ].every(Boolean);
    if (!ok) return;
    const btn = form.querySelector('[type=submit]');
    btn.disabled = true; btn.textContent = 'Đang gửi...';
    setTimeout(() => {
      noticeEl && (noticeEl.style.display = 'block');
      form.reset();
      btn.disabled = false; btn.textContent = 'Gửi liên hệ';
    }, 600);
  });
}

// ===================== THANKYOU PAGE =====================
function renderThankyou() {
  const el = document.getElementById('tnt_thankyou');
  if (!el) return;
  const orderId = new URLSearchParams(location.search).get('order');
  const orders  = getLS(LS_ORDERS) || [];
  const order   = orders.find(o => String(o.id) === orderId);
  if (!order) { el.innerHTML = '<p>Không tìm thấy đơn hàng.</p>'; return; }
  el.innerHTML = `
    <div class="text-center mb-4">
      <div class="thankyou-icon"><i class="bi bi-check-circle-fill"></i></div>
      <h2 class="mt-3">Cảm ơn bạn, <span class="op-gold-text">${order.fullname}</span>!</h2>
      <p class="op-text-muted">Đơn hàng #${order.id} đã được xác nhận.</p>
    </div>
    <div class="row g-4">
      <div class="col-md-6">
        <div class="info-box">
          <h6 class="mb-3"><i class="bi bi-person me-2"></i>Thông tin giao hàng</h6>
          <p><strong>Họ tên:</strong> ${order.fullname}</p>
          <p><strong>SĐT:</strong> ${order.phone}</p>
          <p><strong>Email:</strong> ${order.email}</p>
          <p><strong>Địa chỉ:</strong> ${order.address}</p>
          ${order.note ? `<p><strong>Ghi chú:</strong> ${order.note}</p>` : ''}
        </div>
      </div>
      <div class="col-md-6">
        <div class="info-box">
          <h6 class="mb-3"><i class="bi bi-bag-check me-2"></i>Sản phẩm đặt</h6>
          ${order.items.map(i => `
            <div class="d-flex justify-content-between mb-2">
              <span>${i.name} × ${i.qty}</span>
              <span>${fmt(i.price * i.qty)}</span>
            </div>
          `).join('')}
          <hr>
          <div class="d-flex justify-content-between fw-bold">
            <span>Tổng cộng</span><span class="op-gold-text">${fmt(order.total)}</span>
          </div>
        </div>
      </div>
    </div>
    <div class="text-center mt-4">
      <a href="index.html" class="btn op-btn-primary me-2">
        <i class="bi bi-house me-1"></i>Về trang chủ
      </a>
      <a href="products.html" class="btn op-btn-outline">
        <i class="bi bi-bag me-1"></i>Tiếp tục mua sắm
      </a>
    </div>
  `;
}

// ===================== NAVBAR SEARCH =====================
function initNavbarSearch() {
  const form   = document.getElementById('navbar-search-form');
  const input  = document.getElementById('navbar-search-input');
  if (!form || !input) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (q) window.location.href = `products.html?q=${encodeURIComponent(q)}`;
  });
}

// ===================== NAVBAR ACTIVE LINK =====================
function setActiveNav() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-nav .nav-link').forEach(a => {
    const href = a.getAttribute('href')?.split('/').pop();
    a.classList.toggle('active', href === page);
  });
}

// ===================== SCROLL TO TOP =====================
function initScrollTop() {
  const btn = document.getElementById('scroll-top-btn');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('show', window.scrollY > 400));
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ===================== DOMContentLoaded =====================
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  setActiveNav();
  initNavbarSearch();
  initScrollTop();

  // Handle URL search param (từ navbar search)
  const urlQ = new URLSearchParams(location.search).get('q');
  if (urlQ) {
    const inp = document.getElementById('tnt_search_input');
    if (inp) inp.value = urlQ;
  }

  // Bind filter events
  document.getElementById('tnt_search_input')?.addEventListener('input', () => renderProductsList('tnt_products_list'));
  document.getElementById('tnt_cat_select')?.addEventListener('change', () => renderProductsList('tnt_products_list'));
  document.getElementById('tnt_sort_select')?.addEventListener('change', () => renderProductsList('tnt_products_list'));

  // Page-specific renders
  if (document.getElementById('featured-grid'))       renderFeatured('featured-grid');
  if (document.getElementById('tnt_products_list'))   renderProductsList('tnt_products_list');
  if (document.getElementById('tnt_product_detail'))  renderProductDetail();
  if (document.getElementById('tnt_cart_list'))       renderCart('tnt_cart_list');
  if (document.getElementById('tnt_order_summary'))   renderOrderSummary('tnt_order_summary');
  if (document.getElementById('tnt_checkout_form'))   initCheckout();
  if (document.getElementById('tnt_contact_form'))    initContact();
  if (document.getElementById('tnt_thankyou'))        renderThankyou();

  // Navbar scroll effect
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 50));
  }
});
