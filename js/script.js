/**
 * APOLLO CLOTHING CO. — Interactive Luxury E-Commerce Engine
 * Vanilla JS + Bootstrap 5.3 Components (No external dependencies)
 */

(function () {
  'use strict';

  /* ==========================================================================
     1. PRODUCT CATALOG DATA (PRD Section 6 — APL-01..03 Featured First Row)
  ========================================================================== */
  const PRODUCTS = [
    {
      id: 'APL-01',
      name: 'APOLLO "God of Light" Oversized Tee — Cream',
      shortName: 'God of Light Tee — Cream',
      category: 'Oversized Tees',
      defaultColor: 'Cream',
      colors: ['Cream', 'Charcoal', 'Black'],
      primaryColors: ['Cream'],
      price: 485000,
      material: '100% Heavyweight Cotton 240gsm, Classical Back Print',
      description:
        'Cut in our signature drop-shoulder oversized block from breathable 240gsm combed cotton. Features a restrained gold wordmark on the chest and a high-definition marble Apollo sculpture print on the back.',
      hasBackImage: true,
      variants: {
        Cream: {
          front: 'images/depan baju putih.jpg',
          back: 'images/belakang baju putih.jpg',
          editorial: 'images/model cowo baju putih.jpg',
        },
        Charcoal: {
          front: 'images/atelier/charcoal-front.jpg',
          back: 'images/atelier/charcoal-back.jpg',
          editorial: 'images/model cowo baju hitam.jpg',
        },
        Black: {
          front: 'images/depan baju hitam.jpg',
          back: 'images/belakang baju hitam.jpg',
          editorial: 'images/model cewe baju hitam.jpg',
        },
      },
    },
    {
      id: 'APL-02',
      name: 'APOLLO "God of Light" Oversized Tee — Charcoal',
      shortName: 'God of Light Tee — Charcoal',
      category: 'Oversized Tees',
      defaultColor: 'Charcoal',
      colors: ['Charcoal', 'Cream', 'Black'],
      primaryColors: ['Charcoal'],
      price: 485000,
      material: '100% Washed Heavyweight Cotton 240gsm, Matte Finish',
      description:
        'Garment-washed to an architectural charcoal patina with subtle tonal depth. Tailored with a dense ribbed neckline, printed inner neck seal, and matte obsidian woven side tag.',
      hasBackImage: true,
      variants: {
        Charcoal: {
          front: 'images/atelier/charcoal-front.jpg',
          back: 'images/atelier/charcoal-back.jpg',
          editorial: 'images/model cowo baju hitam.jpg',
        },
        Cream: {
          front: 'images/depan baju putih.jpg',
          back: 'images/belakang baju putih.jpg',
          editorial: 'images/model cewe baju putih.jpg',
        },
        Black: {
          front: 'images/depan baju hitam.jpg',
          back: 'images/belakang baju hitam.jpg',
          editorial: 'images/model cewe baju hitam.jpg',
        },
      },
    },
    {
      id: 'APL-03',
      name: 'APOLLO "God of Light" Oversized Tee — Black',
      shortName: 'God of Light Tee — Black',
      category: 'Oversized Tees',
      defaultColor: 'Black',
      colors: ['Black', 'Charcoal', 'Cream'],
      primaryColors: ['Black'],
      price: 485000,
      material: '100% Deep Obsidian Cotton 240gsm, High-Definition Print',
      description:
        'Dyed in deep obsidian matte black to heighten the chiaroscuro contrast of the classical Apollo bust and antique-gold sunburst inscription across the back.',
      hasBackImage: true,
      variants: {
        Black: {
          front: 'images/depan baju hitam.jpg',
          back: 'images/belakang baju hitam.jpg',
          editorial: 'images/model cowo baju hitam.jpg',
        },
        Charcoal: {
          front: 'images/atelier/charcoal-front.jpg',
          back: 'images/atelier/charcoal-back.jpg',
          editorial: 'images/model cewe baju hitam.jpg',
        },
        Cream: {
          front: 'images/depan baju putih.jpg',
          back: 'images/belakang baju putih.jpg',
          editorial: 'images/model cowo baju putih.jpg',
        },
      },
    },
    {
      id: 'APL-04',
      name: 'APOLLO "Marble Silhouette" Boxy Tee',
      shortName: 'Marble Silhouette Boxy Tee',
      category: 'Oversized Tees',
      defaultColor: 'Cream',
      colors: ['Cream', 'Black'],
      primaryColors: ['Cream', 'Black'],
      price: 520000,
      material: 'Heavyweight Combed Cotton, Embroidered Starburst',
      description:
        'A cleaner architectural interpretation featuring an antique-gold embroidered 8-pointed starburst over the chest and a slightly cropped boxy proportion.',
      hasBackImage: true,
      variants: {
        Cream: {
          front: 'images/atelier/apl04-boxy-cream.jpg',
          back: 'images/belakang baju putih.jpg',
          editorial: 'images/model cewe baju putih.jpg',
        },
        Black: {
          front: 'images/depan baju hitam.jpg',
          back: 'images/belakang baju hitam.jpg',
          editorial: 'images/model cewe baju hitam.jpg',
        },
      },
    },
    {
      id: 'APL-05',
      name: 'APOLLO "Solstice" Heavyweight Hoodie',
      shortName: 'Solstice Heavyweight Hoodie',
      category: 'Outerwear & Essentials',
      defaultColor: 'Charcoal',
      colors: ['Charcoal', 'Black'],
      primaryColors: ['Charcoal', 'Black'],
      price: 1150000,
      material: '420gsm French Terry Cotton, Drop-Shoulder Cut',
      description:
        'Constructed from dense 420gsm loopback French terry with a structured double-layer hood free of drawstrings, dropped shoulders, and quiet Roman chest embroidery.',
      hasBackImage: false,
      variants: {
        Charcoal: {
          front: 'images/atelier/apl05-hoodie-charcoal.jpg',
          back: 'images/atelier/apl05-hoodie-charcoal.jpg',
        },
        Black: {
          front: 'images/atelier/apl05-hoodie-black.jpg',
          back: 'images/atelier/apl05-hoodie-black.jpg',
        },
      },
    },
    {
      id: 'APL-06',
      name: 'APOLLO "Atrium" Pleated Wide Trousers',
      shortName: 'Atrium Pleated Wide Trousers',
      category: 'Outerwear & Essentials',
      defaultColor: 'Black',
      colors: ['Black', 'Charcoal'],
      primaryColors: ['Black', 'Charcoal'],
      price: 980000,
      material: 'Structured Cotton Twill, Tailored Relaxed Drape',
      description:
        'Double front pleats and a fluid architectural wide leg engineered in crisp structured cotton twill—tailored to balance APOLLO oversized tops effortlessly.',
      hasBackImage: false,
      variants: {
        Black: {
          front: 'images/atelier/apl06-trousers-black.jpg',
          back: 'images/atelier/apl06-trousers-black.jpg',
        },
        Charcoal: {
          front: 'images/atelier/apl06-trousers-charcoal.jpg',
          back: 'images/atelier/apl06-trousers-charcoal.jpg',
        },
      },
    },
  ];

  const SIZES = ['S', 'M', 'L', 'XL'];
  const CART_STORAGE_KEY = 'apollo_clothing_bag_v1';

  /* ==========================================================================
     2. APPLICATION STATE
  ========================================================================== */
  const state = {
    category: 'all',
    color: 'all',
    cardViewState: {}, // { [productId]: { color, angle: 'front' | 'back' } }
    cart: loadCart(),
    quickView: {
      productId: null,
      color: null,
      size: 'L',
      qty: 1,
      angle: 'front',
    },
    returnToQuickViewAfterSizeGuide: false,
  };

  // Initialize card view state defaults
  PRODUCTS.forEach((product) => {
    state.cardViewState[product.id] = {
      color: product.defaultColor,
      angle: 'front',
    };
  });

  /* ==========================================================================
     3. HELPERS & FORMATTING
  ========================================================================== */
  function formatRupiah(amount) {
    return 'Rp ' + Number(amount).toLocaleString('id-ID');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function getProductById(id) {
    return PRODUCTS.find((p) => p.id === id) || null;
  }

  function getSwatchClass(colorName) {
    return 'swatch-' + colorName.toLowerCase();
  }

  function loadCart() {
    try {
      const raw = window.localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_err) {
      return [];
    }
  }

  function saveCart() {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
    } catch (_err) {
      // Ignore storage quota / privacy mode errors gracefully
    }
  }

  function generateOrderNumber() {
    const randomPart = Math.floor(1000 + Math.random() * 9000);
    return `APL-2026-${randomPart}`;
  }

  /* ==========================================================================
     4. DOM REFERENCES & BOOTSTRAP INSTANCES
  ========================================================================== */
  const els = {
    header: document.getElementById('siteHeader'),
    mobileMenuOffcanvas: document.getElementById('mobileMenuOffcanvas'),
    bagCount: document.getElementById('bagCount'),
    productGrid: document.getElementById('productGrid'),
    catalogCount: document.getElementById('catalogCount'),
    catalogEmptyState: document.getElementById('catalogEmptyState'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    categoryBtns: document.querySelectorAll('.filter-tab'),
    colorBtns: document.querySelectorAll('.color-filter-btn'),

    // Quick View Modal
    quickViewModal: document.getElementById('quickViewModal'),
    qvMainImage: document.getElementById('qvMainImage'),
    qvViewToggle: document.getElementById('qvViewToggle'),
    qvCategory: document.getElementById('qvCategory'),
    qvTitle: document.getElementById('qvTitle'),
    qvPrice: document.getElementById('qvPrice'),
    qvDescription: document.getElementById('qvDescription'),
    qvMaterial: document.getElementById('qvMaterial'),
    qvSelectedColorLabel: document.getElementById('qvSelectedColorLabel'),
    qvColorOptions: document.getElementById('qvColorOptions'),
    qvSizeOptions: document.getElementById('qvSizeOptions'),
    qvSizeGuideLink: document.getElementById('qvSizeGuideLink'),
    qvQtyMinus: document.getElementById('qvQtyMinus'),
    qvQtyPlus: document.getElementById('qvQtyPlus'),
    qvQtyValue: document.getElementById('qvQtyValue'),
    qvAddToBagBtn: document.getElementById('qvAddToBagBtn'),

    // Shopping Bag Offcanvas
    cartOffcanvas: document.getElementById('cartOffcanvas'),
    cartDrawerCount: document.getElementById('cartDrawerCount'),
    cartEmptyState: document.getElementById('cartEmptyState'),
    cartItemsList: document.getElementById('cartItemsList'),
    cartFooter: document.getElementById('cartFooter'),
    cartSubtotal: document.getElementById('cartSubtotal'),
    proceedCheckoutBtn: document.getElementById('proceedCheckoutBtn'),

    // Checkout Modal
    checkoutModal: document.getElementById('checkoutModal'),
    checkoutFormView: document.getElementById('checkoutFormView'),
    checkoutConfirmationView: document.getElementById('checkoutConfirmationView'),
    checkoutForm: document.getElementById('checkoutForm'),
    checkoutSummaryItems: document.getElementById('checkoutSummaryItems'),
    checkoutSubtotal: document.getElementById('checkoutSubtotal'),
    checkoutTotal: document.getElementById('checkoutTotal'),
    confirmOrderNumber: document.getElementById('confirmOrderNumber'),
    confirmCustomerName: document.getElementById('confirmCustomerName'),
    confirmWhatsapp: document.getElementById('confirmWhatsapp'),
    confirmPayment: document.getElementById('confirmPayment'),
    confirmTotal: document.getElementById('confirmTotal'),

    // Live Search Modal
    searchModal: document.getElementById('searchModal'),
    liveSearchInput: document.getElementById('liveSearchInput'),
    searchStatus: document.getElementById('searchStatus'),
    searchResultsList: document.getElementById('searchResultsList'),

    // Size Guide & Services Modals
    sizeGuideModal: document.getElementById('sizeGuideModal'),
    servicesModal: document.getElementById('servicesModal'),

    // Newsletter & Toast
    newsletterForm: document.getElementById('newsletterForm'),
    newsletterEmail: document.getElementById('newsletterEmail'),
    newsletterFeedback: document.getElementById('newsletterFeedback'),
    apolloToast: document.getElementById('apolloToast'),
    toastMessage: document.getElementById('toastMessage'),
    toastViewBagBtn: document.getElementById('toastViewBagBtn'),
  };

  function getModalInstance(el) {
    return bootstrap.Modal.getOrCreateInstance(el);
  }

  function getOffcanvasInstance(el) {
    return bootstrap.Offcanvas.getOrCreateInstance(el);
  }

  /* ==========================================================================
     5. HEADER SCROLL TRANSITION
  ========================================================================== */
  function updateHeaderState() {
    if (!els.header) return;
    if (window.scrollY > 56) {
      els.header.classList.add('is-scrolled');
    } else {
      els.header.classList.remove('is-scrolled');
    }
  }

  /* ==========================================================================
     6. CATALOG RENDERING, FILTERS, FRONT/BACK & COLOR SWATCHES
  ========================================================================== */
  function getFilteredProducts() {
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        state.category === 'all' || product.category === state.category;
      const matchesColor =
        state.color === 'all' || product.primaryColors.includes(state.color);
      return matchesCategory && matchesColor;
    });
  }

  function renderCatalog() {
    const filtered = getFilteredProducts();

    // Update live count
    els.catalogCount.textContent =
      filtered.length === 1 ? '1 Piece' : `${filtered.length} Pieces`;

    if (filtered.length === 0) {
      els.productGrid.innerHTML = '';
      els.catalogEmptyState.classList.remove('d-none');
      return;
    }

    els.catalogEmptyState.classList.add('d-none');

    els.productGrid.innerHTML = filtered
      .map((product) => {
        const view = state.cardViewState[product.id];
        const activeColor =
          state.color !== 'all' && product.variants[state.color]
            ? state.color
            : view.color;
        const activeAngle = view.angle || 'front';
        const variantAssets =
          product.variants[activeColor] || product.variants[product.defaultColor];

        const imageSrc =
          activeAngle === 'back' && product.hasBackImage
            ? variantAssets.back
            : variantAssets.front;

        const isDetailZoom = activeAngle === 'back' && !product.hasBackImage;
        const secondAngleLabel = product.hasBackImage ? 'BACK' : 'DETAIL';

        const swatchesHtml = product.colors
          .map((colorName) => {
            const isSelected = colorName === activeColor;
            return `
              <button
                type="button"
                class="card-swatch-btn ${isSelected ? 'active' : ''}"
                data-action="swatch"
                data-id="${product.id}"
                data-color="${colorName}"
                aria-label="Preview ${escapeHtml(product.shortName)} in ${colorName}"
                aria-pressed="${isSelected}"
                title="${colorName}"
              >
                <span class="swatch-dot ${getSwatchClass(colorName)}" aria-hidden="true"></span>
              </button>
            `;
          })
          .join('');

        return `
          <div class="col-12 col-sm-6 col-lg-4">
            <article class="product-card" data-product-id="${product.id}">
              <div class="product-stage" data-action="quickview" data-id="${product.id}">
                <div class="product-angle-switch" role="group" aria-label="View angle for ${escapeHtml(product.shortName)}">
                  <button
                    type="button"
                    class="angle-btn ${activeAngle === 'front' ? 'active' : ''}"
                    data-action="angle"
                    data-id="${product.id}"
                    data-angle="front"
                    aria-pressed="${activeAngle === 'front'}"
                  >FRONT</button>
                  <button
                    type="button"
                    class="angle-btn ${activeAngle === 'back' ? 'active' : ''}"
                    data-action="angle"
                    data-id="${product.id}"
                    data-angle="back"
                    aria-pressed="${activeAngle === 'back'}"
                  >${secondAngleLabel}</button>
                </div>

                <div class="product-img-layer">
                  <img
                    src="${encodeURI(imageSrc)}"
                    alt="${escapeHtml(product.name)} — ${activeAngle === 'back' ? secondAngleLabel : 'Front'} view in ${activeColor}"
                    class="product-img ${isDetailZoom ? 'is-detail-zoom' : ''}"
                    loading="lazy"
                  >
                </div>

                <div class="product-quick-actions">
                  <button
                    type="button"
                    class="card-action-btn"
                    data-action="quickview"
                    data-id="${product.id}"
                  >QUICK VIEW</button>
                  <button
                    type="button"
                    class="card-action-btn card-action-primary"
                    data-action="quickadd"
                    data-id="${product.id}"
                  >ADD TO BAG</button>
                </div>
              </div>

              <div class="product-meta">
                <div class="product-meta-top">
                  <span class="product-category-label">${escapeHtml(product.category)}</span>
                  <div class="card-swatch-group" role="group" aria-label="Available colorways">
                    ${swatchesHtml}
                  </div>
                </div>

                <button
                  type="button"
                  class="product-title-btn"
                  data-action="quickview"
                  data-id="${product.id}"
                >${escapeHtml(product.name)}</button>

                <p class="product-fabric-spec">${escapeHtml(product.material)}</p>

                <div class="d-flex align-items-baseline justify-content-between">
                  <span class="product-price">${formatRupiah(product.price)}</span>
                  <span class="small-caps text-muted-light">${escapeHtml(activeColor)}</span>
                </div>
              </div>
            </article>
          </div>
        `;
      })
      .join('');
  }

  function syncFilterUI() {
    els.categoryBtns.forEach((btn) => {
      const active = btn.dataset.category === state.category;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    els.colorBtns.forEach((btn) => {
      const active = btn.dataset.color === state.color;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  /* ==========================================================================
     7. QUICK VIEW MODAL
  ========================================================================== */
  function openQuickView(productId, preferredColor) {
    const product = getProductById(productId);
    if (!product) return;

    const cardView = state.cardViewState[product.id];
    const initialColor =
      preferredColor && product.variants[preferredColor]
        ? preferredColor
        : cardView && product.variants[cardView.color]
        ? cardView.color
        : product.defaultColor;

    state.quickView = {
      productId: product.id,
      color: initialColor,
      size: 'L',
      qty: 1,
      angle: 'front',
    };

    renderQuickView();
    getModalInstance(els.quickViewModal).show();
  }

  function renderQuickView() {
    const product = getProductById(state.quickView.productId);
    if (!product) return;

    const { color, size, qty, angle } = state.quickView;
    const variant = product.variants[color] || product.variants[product.defaultColor];

    els.qvCategory.textContent = product.category;
    els.qvTitle.textContent = product.name;
    els.qvPrice.textContent = formatRupiah(product.price);
    els.qvDescription.textContent = product.description;
    els.qvMaterial.textContent = product.material;
    els.qvSelectedColorLabel.textContent = color;
    els.qvQtyValue.textContent = String(qty);

    // Build view angle buttons (Front, Back/Detail, and Editorial if available)
    const angleOptions = [
      { key: 'front', label: 'FRONT' },
      { key: 'back', label: product.hasBackImage ? 'BACK' : 'DETAIL' },
    ];
    if (variant.editorial) {
      angleOptions.push({ key: 'editorial', label: 'LOOK' });
    }

    els.qvViewToggle.innerHTML = angleOptions
      .map(
        (opt) => `
          <button
            type="button"
            class="angle-btn ${angle === opt.key ? 'active' : ''}"
            data-qv-angle="${opt.key}"
            aria-pressed="${angle === opt.key}"
          >${opt.label}</button>
        `
      )
      .join('');

    // Update Main Image
    let imgSrc = variant.front;
    let isEditorial = false;
    let isDetailZoom = false;

    if (angle === 'back') {
      if (product.hasBackImage) {
        imgSrc = variant.back;
      } else {
        imgSrc = variant.front;
        isDetailZoom = true;
      }
    } else if (angle === 'editorial' && variant.editorial) {
      imgSrc = variant.editorial;
      isEditorial = true;
    }

    els.qvMainImage.src = encodeURI(imgSrc);
    els.qvMainImage.alt = `${product.name} — ${angle} view in ${color}`;
    els.qvMainImage.classList.toggle('is-editorial-photo', isEditorial);
    els.qvMainImage.classList.toggle('is-detail-zoom', isDetailZoom);

    // Render Colorway Chips
    els.qvColorOptions.innerHTML = product.colors
      .map((colorName) => {
        const isActive = colorName === color;
        return `
          <button
            type="button"
            class="qv-color-chip ${isActive ? 'active' : ''}"
            data-qv-color="${colorName}"
            aria-checked="${isActive}"
            role="radio"
          >
            <span class="swatch-dot ${getSwatchClass(colorName)}" aria-hidden="true"></span>
            <span>${colorName}</span>
          </button>
        `;
      })
      .join('');

    // Update Size Buttons
    els.qvSizeOptions.querySelectorAll('.size-option-btn').forEach((btn) => {
      const isSelected = btn.dataset.size === size;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-checked', String(isSelected));
    });
  }

  /* ==========================================================================
     8. SHOPPING BAG (STATE, LOCALSTORAGE, OFFCANVAS, TOAST)
  ========================================================================== */
  function addToBag(productId, color, size, quantity) {
    const product = getProductById(productId);
    if (!product) return;

    const chosenColor = product.variants[color] ? color : product.defaultColor;
    const chosenSize = SIZES.includes(size) ? size : 'L';
    const qtyToAdd = Math.max(1, Number(quantity) || 1);
    const lineKey = `${product.id}__${chosenColor}__${chosenSize}`;

    const existing = state.cart.find((item) => item.key === lineKey);
    if (existing) {
      existing.qty += qtyToAdd;
    } else {
      state.cart.push({
        key: lineKey,
        id: product.id,
        name: product.shortName,
        fullName: product.name,
        color: chosenColor,
        size: chosenSize,
        price: product.price,
        qty: qtyToAdd,
        image: product.variants[chosenColor].front,
      });
    }

    saveCart();
    renderCart();
    showToast(`${product.shortName} (${chosenColor}, ${chosenSize}) added to bag.`);
  }

  function updateCartItemQty(lineKey, delta) {
    const idx = state.cart.findIndex((item) => item.key === lineKey);
    if (idx === -1) return;

    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }

    saveCart();
    renderCart();
  }

  function removeCartItem(lineKey) {
    state.cart = state.cart.filter((item) => item.key !== lineKey);
    saveCart();
    renderCart();
  }

  function getCartTotals() {
    return state.cart.reduce(
      (acc, item) => {
        acc.count += item.qty;
        acc.subtotal += item.price * item.qty;
        return acc;
      },
      { count: 0, subtotal: 0 }
    );
  }

  function renderCart() {
    const { count, subtotal } = getCartTotals();

    els.bagCount.textContent = String(count);
    els.cartDrawerCount.textContent = String(count);
    els.cartSubtotal.textContent = formatRupiah(subtotal);

    if (state.cart.length === 0) {
      els.cartEmptyState.classList.remove('d-none');
      els.cartItemsList.classList.add('d-none');
      els.cartFooter.classList.add('d-none');
      els.cartItemsList.innerHTML = '';
      return;
    }

    els.cartEmptyState.classList.add('d-none');
    els.cartItemsList.classList.remove('d-none');
    els.cartFooter.classList.remove('d-none');

    els.cartItemsList.innerHTML = state.cart
      .map(
        (item) => `
          <div class="cart-item-row" data-cart-key="${escapeHtml(item.key)}">
            <div class="cart-item-thumb">
              <img src="${encodeURI(item.image)}" alt="${escapeHtml(item.name)}">
            </div>
            <div class="d-flex flex-column justify-content-between">
              <div>
                <div class="d-flex justify-content-between align-items-start gap-2">
                  <h3 class="cart-item-title mb-1">${escapeHtml(item.name)}</h3>
                  <span class="small-body fw-medium text-nowrap">${formatRupiah(item.price * item.qty)}</span>
                </div>
                <p class="cart-item-variant mb-2">
                  ${escapeHtml(item.color)} &middot; Size ${escapeHtml(item.size)} &middot; ${formatRupiah(item.price)}
                </p>
              </div>
              <div class="d-flex align-items-center justify-content-between">
                <div class="cart-qty-mini">
                  <button type="button" data-cart-action="dec" data-key="${escapeHtml(item.key)}" aria-label="Decrease quantity of ${escapeHtml(item.name)}">&minus;</button>
                  <span>${item.qty}</span>
                  <button type="button" data-cart-action="inc" data-key="${escapeHtml(item.key)}" aria-label="Increase quantity of ${escapeHtml(item.name)}">+</button>
                </div>
                <button type="button" class="cart-remove-btn" data-cart-action="remove" data-key="${escapeHtml(item.key)}">
                  Remove
                </button>
              </div>
            </div>
          </div>
        `
      )
      .join('');
  }

  function showToast(message) {
    if (!els.apolloToast) return;
    els.toastMessage.textContent = message;
    const toast = bootstrap.Toast.getOrCreateInstance(els.apolloToast, {
      delay: 3600,
    });
    toast.show();
  }

  /* ==========================================================================
     9. BOUTIQUE CHECKOUT SUMMARY & CONFIRMATION
  ========================================================================== */
  function openCheckout() {
    if (state.cart.length === 0) return;

    const { subtotal } = getCartTotals();

    // Reset views to Phase 1
    els.checkoutFormView.classList.remove('d-none');
    els.checkoutConfirmationView.classList.add('d-none');
    els.checkoutForm.classList.remove('was-validated');
    els.checkoutForm.querySelectorAll('.is-invalid').forEach((input) => {
      input.classList.remove('is-invalid');
    });

    // Populate Summary Items
    els.checkoutSummaryItems.innerHTML = state.cart
      .map(
        (item) => `
          <div class="checkout-mini-row">
            <div class="checkout-mini-thumb">
              <img src="${encodeURI(item.image)}" alt="${escapeHtml(item.name)}">
            </div>
            <div>
              <p class="mb-0 small-body fw-medium lh-sm">${escapeHtml(item.name)}</p>
              <p class="mb-0 cart-item-variant">${escapeHtml(item.color)} / ${escapeHtml(item.size)} &times; ${item.qty}</p>
            </div>
            <span class="small-body fw-medium text-nowrap">${formatRupiah(item.price * item.qty)}</span>
          </div>
        `
      )
      .join('');

    els.checkoutSubtotal.textContent = formatRupiah(subtotal);
    els.checkoutTotal.textContent = formatRupiah(subtotal);

    // Close Cart Offcanvas cleanly, then open Checkout Modal
    const offcanvasInstance = bootstrap.Offcanvas.getInstance(els.cartOffcanvas);
    if (offcanvasInstance) {
      els.cartOffcanvas.addEventListener(
        'hidden.bs.offcanvas',
        () => {
          getModalInstance(els.checkoutModal).show();
        },
        { once: true }
      );
      offcanvasInstance.hide();
    } else {
      getModalInstance(els.checkoutModal).show();
    }
  }

  function handleCheckoutSubmit(event) {
    event.preventDefault();

    const nameInput = document.getElementById('checkoutName');
    const waInput = document.getElementById('checkoutWhatsapp');
    const addressInput = document.getElementById('checkoutAddress');
    const paymentRadio = els.checkoutForm.querySelector('input[name="paymentMethod"]:checked');

    let isValid = true;

    const nameVal = nameInput.value.trim();
    const waDigits = waInput.value.replace(/\D/g, '');
    const addressVal = addressInput.value.trim();

    if (nameVal.length < 2) {
      nameInput.classList.add('is-invalid');
      isValid = false;
    } else {
      nameInput.classList.remove('is-invalid');
    }

    if (waDigits.length < 9) {
      waInput.classList.add('is-invalid');
      isValid = false;
    } else {
      waInput.classList.remove('is-invalid');
    }

    if (addressVal.length < 8) {
      addressInput.classList.add('is-invalid');
      isValid = false;
    } else {
      addressInput.classList.remove('is-invalid');
    }

    if (!isValid) {
      const firstInvalid = els.checkoutForm.querySelector('.is-invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const { subtotal } = getCartTotals();
    const orderRef = generateOrderNumber();

    els.confirmOrderNumber.textContent = orderRef;
    els.confirmCustomerName.textContent = nameVal;
    els.confirmWhatsapp.textContent = waInput.value.trim();
    els.confirmPayment.textContent = paymentRadio ? paymentRadio.value : 'Virtual Account';
    els.confirmTotal.textContent = formatRupiah(subtotal);

    // Switch to Confirmation Screen & Clear Cart Automatically
    els.checkoutFormView.classList.add('d-none');
    els.checkoutConfirmationView.classList.remove('d-none');

    state.cart = [];
    saveCart();
    renderCart();
    els.checkoutForm.reset();
  }

  /* ==========================================================================
     10. LIVE SEARCH OVERLAY
  ========================================================================== */
  function renderSearchResults(rawQuery) {
    const query = (rawQuery || '').trim().toLowerCase();

    const matches = query
      ? PRODUCTS.filter((product) => {
          const haystack = [
            product.name,
            product.category,
            product.material,
            product.description,
            ...product.colors,
          ]
            .join(' ')
            .toLowerCase();
          return haystack.includes(query);
        })
      : PRODUCTS;

    els.searchStatus.textContent = query
      ? `${matches.length} ${matches.length === 1 ? 'result' : 'results'} for "${rawQuery.trim()}"`
      : `Showing all ${matches.length} pieces in Collection 01`;

    if (matches.length === 0) {
      els.searchResultsList.innerHTML = `
        <div class="col-12 text-center py-4">
          <p class="font-editorial fst-italic fs-5 mb-1">No matching pieces found.</p>
          <p class="small-body text-muted-light mb-0">Try searching for "God of Light", "Cream", "Charcoal", "Hoodie", or "Trousers".</p>
        </div>
      `;
      return;
    }

    els.searchResultsList.innerHTML = matches
      .map((product) => {
        const thumb = product.variants[product.defaultColor].front;
        return `
          <div class="col-12 col-md-6">
            <button type="button" class="search-result-card" data-search-open-id="${product.id}">
              <div class="search-result-thumb">
                <img src="${encodeURI(thumb)}" alt="${escapeHtml(product.shortName)}">
              </div>
              <div class="flex-grow-1 min-w-0">
                <span class="product-category-label d-block mb-1">${escapeHtml(product.category)}</span>
                <p class="cart-item-title mb-1">${escapeHtml(product.name)}</p>
                <span class="small-body fw-medium">${formatRupiah(product.price)}</span>
              </div>
            </button>
          </div>
        `;
      })
      .join('');
  }

  /* ==========================================================================
     11. MEASUREMENT UNIT CONVERSION (CM <-> IN)
  ========================================================================== */
  function setMeasurementUnit(unit) {
    document.querySelectorAll('.unit-toggle-btn').forEach((btn) => {
      const isActive = btn.dataset.unit === unit;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    document.querySelectorAll('.unit-suffix').forEach((span) => {
      span.textContent = `(${unit})`;
    });

    document.querySelectorAll('td[data-cm]').forEach((cell) => {
      const cmVal = parseFloat(cell.dataset.cm);
      if (Number.isNaN(cmVal)) return;
      if (unit === 'in') {
        cell.textContent = (cmVal / 2.54).toFixed(1);
      } else {
        cell.textContent = String(cmVal);
      }
    });
  }

  /* ==========================================================================
     12. PRIVATE NEWSLETTER FORM
  ========================================================================== */
  function handleNewsletterSubmit(event) {
    event.preventDefault();
    const email = els.newsletterEmail.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      els.newsletterFeedback.textContent = 'Please enter a valid email address.';
      els.newsletterFeedback.classList.add('is-error');
      els.newsletterEmail.focus();
      return;
    }

    els.newsletterFeedback.classList.remove('is-error');
    els.newsletterFeedback.textContent =
      'Thank you. You have been registered to the APOLLO Private List.';
    els.newsletterForm.reset();
  }

  /* ==========================================================================
     13. EVENT LISTENERS & WIRING
  ========================================================================== */
  function bindEvents() {
    // Scroll Header State
    window.addEventListener('scroll', updateHeaderState, { passive: true });
    updateHeaderState();

    // Category Filters
    els.categoryBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = btn.dataset.category;
        syncFilterUI();
        renderCatalog();
      });
    });

    // Color Filters
    els.colorBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.color = btn.dataset.color;
        syncFilterUI();
        renderCatalog();
      });
    });

    // Reset Filters
    if (els.resetFiltersBtn) {
      els.resetFiltersBtn.addEventListener('click', () => {
        state.category = 'all';
        state.color = 'all';
        syncFilterUI();
        renderCatalog();
      });
    }

    // Delegated Product Grid Actions (Front/Back toggle, Swatch, Quick View, Quick Add)
    els.productGrid.addEventListener('click', (event) => {
      const target = event.target.closest('[data-action]');
      if (!target) return;

      const action = target.dataset.action;
      const productId = target.dataset.id;

      if (action === 'angle') {
        event.stopPropagation();
        state.cardViewState[productId].angle = target.dataset.angle;
        renderCatalog();
        return;
      }

      if (action === 'swatch') {
        event.stopPropagation();
        state.cardViewState[productId].color = target.dataset.color;
        renderCatalog();
        return;
      }

      if (action === 'quickadd') {
        event.stopPropagation();
        const cardView = state.cardViewState[productId];
        addToBag(productId, cardView ? cardView.color : null, 'L', 1);
        return;
      }

      if (action === 'quickview') {
        openQuickView(productId);
      }
    });

    // Lookbook "SHOP PIECE" triggers
    document.querySelectorAll('[data-quickview-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openQuickView(btn.dataset.quickviewId);
      });
    });

    // Quick View Internal Controls
    els.qvViewToggle.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-qv-angle]');
      if (!btn) return;
      state.quickView.angle = btn.dataset.qvAngle;
      renderQuickView();
    });

    els.qvColorOptions.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-qv-color]');
      if (!btn) return;
      state.quickView.color = btn.dataset.qvColor;
      renderQuickView();
    });

    els.qvSizeOptions.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-size]');
      if (!btn) return;
      state.quickView.size = btn.dataset.size;
      renderQuickView();
    });

    els.qvQtyMinus.addEventListener('click', () => {
      if (state.quickView.qty > 1) {
        state.quickView.qty -= 1;
        els.qvQtyValue.textContent = String(state.quickView.qty);
      }
    });

    els.qvQtyPlus.addEventListener('click', () => {
      if (state.quickView.qty < 20) {
        state.quickView.qty += 1;
        els.qvQtyValue.textContent = String(state.quickView.qty);
      }
    });

    els.qvAddToBagBtn.addEventListener('click', () => {
      const { productId, color, size, qty } = state.quickView;
      addToBag(productId, color, size, qty);
      getModalInstance(els.quickViewModal).hide();
    });

    // Transition from Quick View -> Size Guide (and return seamlessly on close)
    els.qvSizeGuideLink.addEventListener('click', () => {
      state.returnToQuickViewAfterSizeGuide = true;
      const qvInstance = getModalInstance(els.quickViewModal);
      els.quickViewModal.addEventListener(
        'hidden.bs.modal',
        () => {
          getModalInstance(els.sizeGuideModal).show();
        },
        { once: true }
      );
      qvInstance.hide();
    });

    els.sizeGuideModal.addEventListener('hidden.bs.modal', () => {
      if (state.returnToQuickViewAfterSizeGuide && state.quickView.productId) {
        state.returnToQuickViewAfterSizeGuide = false;
        getModalInstance(els.quickViewModal).show();
      }
    });

    // Cart Drawer Item Controls
    els.cartItemsList.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-cart-action]');
      if (!btn) return;

      const action = btn.dataset.cartAction;
      const key = btn.dataset.key;

      if (action === 'inc') updateCartItemQty(key, 1);
      if (action === 'dec') updateCartItemQty(key, -1);
      if (action === 'remove') removeCartItem(key);
    });

    // Smooth-scroll helper that prevents Bootstrap focus restoration from pulling page back to top
    function scrollToSectionSafely(targetEl) {
      if (!targetEl) return;

      if (document.activeElement && typeof document.activeElement.blur === 'function') {
        document.activeElement.blur();
      }

      if (!targetEl.hasAttribute('tabindex')) {
        targetEl.setAttribute('tabindex', '-1');
      }
      targetEl.focus({ preventScroll: true });

      const headerHeight = els.header ? els.header.getBoundingClientRect().height : 68;
      const targetTop = targetEl.getBoundingClientRect().top + window.pageYOffset - headerHeight - 8;
      const prefersReducedMotion =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }

    // Mobile Offcanvas navigation & modal handoff (waits strictly for 'hidden.bs.offcanvas')
    let pendingMobileOffcanvasAction = null;

    if (els.mobileMenuOffcanvas) {
      els.mobileMenuOffcanvas.addEventListener('hidden.bs.offcanvas', () => {
        if (typeof pendingMobileOffcanvasAction !== 'function') return;
        const action = pendingMobileOffcanvasAction;
        pendingMobileOffcanvasAction = null;

        // Wait 2 animation frames so body scroll lock & Bootstrap focus cleanup settle completely
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            action();
          });
        });
      });

      // Anchor links inside mobile offcanvas (#collection, #craftsmanship, #fit-guide, #the-maison, #lookbook)
      els.mobileMenuOffcanvas.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener('click', (event) => {
          const targetSelector = link.getAttribute('href');
          if (!targetSelector || targetSelector === '#') return;
          const targetEl = document.querySelector(targetSelector);
          if (!targetEl) return;

          event.preventDefault();
          pendingMobileOffcanvasAction = () => {
            scrollToSectionSafely(targetEl);
            if (window.history && typeof window.history.replaceState === 'function') {
              window.history.replaceState(null, '', targetSelector);
            }
          };

          const offcanvasInstance =
            bootstrap.Offcanvas.getInstance(els.mobileMenuOffcanvas) ||
            bootstrap.Offcanvas.getOrCreateInstance(els.mobileMenuOffcanvas);
          offcanvasInstance.hide();
        });
      });

      // Modal triggers inside mobile offcanvas (Size Guide & Search Archive)
      els.mobileMenuOffcanvas.querySelectorAll('[data-open-modal]').forEach((btn) => {
        btn.addEventListener('click', (event) => {
          const modalEl = document.querySelector(btn.dataset.openModal);
          if (!modalEl) return;

          event.preventDefault();
          pendingMobileOffcanvasAction = () => {
            getModalInstance(modalEl).show();
          };

          const offcanvasInstance =
            bootstrap.Offcanvas.getInstance(els.mobileMenuOffcanvas) ||
            bootstrap.Offcanvas.getOrCreateInstance(els.mobileMenuOffcanvas);
          offcanvasInstance.hide();
        });
      });
    }

    // Empty Cart "EXPLORE COLLECTION" scroll action (closes cart offcanvas cleanly first)
    document.querySelectorAll('[data-scroll-target]').forEach((btn) => {
      btn.addEventListener('click', (event) => {
        const targetSelector = btn.dataset.scrollTarget;
        const targetEl = targetSelector ? document.querySelector(targetSelector) : null;
        if (!targetEl) return;

        event.preventDefault();
        const parentOffcanvas = btn.closest('.offcanvas');
        if (parentOffcanvas) {
          parentOffcanvas.addEventListener(
            'hidden.bs.offcanvas',
            () => {
              window.requestAnimationFrame(() => {
                window.requestAnimationFrame(() => {
                  scrollToSectionSafely(targetEl);
                });
              });
            },
            { once: true }
          );
          const offcanvasInstance =
            bootstrap.Offcanvas.getInstance(parentOffcanvas) ||
            bootstrap.Offcanvas.getOrCreateInstance(parentOffcanvas);
          offcanvasInstance.hide();
        } else {
          scrollToSectionSafely(targetEl);
        }
      });
    });

    // Toast "VIEW BAG" shortcut
    els.toastViewBagBtn.addEventListener('click', () => {
      const toastInstance = bootstrap.Toast.getInstance(els.apolloToast);
      if (toastInstance) toastInstance.hide();
      getOffcanvasInstance(els.cartOffcanvas).show();
    });

    // Checkout Trigger & Form Submission
    els.proceedCheckoutBtn.addEventListener('click', openCheckout);
    els.checkoutForm.addEventListener('submit', handleCheckoutSubmit);

    // Clear invalid state while typing in checkout form
    els.checkoutForm.addEventListener('input', (event) => {
      if (event.target.classList.contains('is-invalid')) {
        event.target.classList.remove('is-invalid');
      }
    });

    // Live Search Overlay
    els.searchModal.addEventListener('shown.bs.modal', () => {
      els.liveSearchInput.focus();
      renderSearchResults(els.liveSearchInput.value);
    });

    els.liveSearchInput.addEventListener('input', () => {
      renderSearchResults(els.liveSearchInput.value);
    });

    document.querySelectorAll('.search-suggestion-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        els.liveSearchInput.value = btn.dataset.searchTerm;
        renderSearchResults(btn.dataset.searchTerm);
        els.liveSearchInput.focus();
      });
    });

    els.searchResultsList.addEventListener('click', (event) => {
      const card = event.target.closest('[data-search-open-id]');
      if (!card) return;
      const productId = card.dataset.searchOpenId;
      const searchInstance = getModalInstance(els.searchModal);
      els.searchModal.addEventListener(
        'hidden.bs.modal',
        () => {
          openQuickView(productId);
        },
        { once: true }
      );
      searchInstance.hide();
    });

    // Unit Toggle (CM / IN) synced across inline table & modal table
    document.querySelectorAll('.unit-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setMeasurementUnit(btn.dataset.unit);
      });
    });

    // Footer Collection Shortcuts
    document.querySelectorAll('[data-footer-filter]').forEach((link) => {
      link.addEventListener('click', () => {
        state.category = link.dataset.footerFilter;
        state.color = 'all';
        syncFilterUI();
        renderCatalog();
      });
    });

    // Footer Client Services Dossier Triggers
    document.querySelectorAll('[data-service-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const topic = btn.dataset.serviceTopic;
        const collapseEl = document.getElementById(`service-${topic}`);
        getModalInstance(els.servicesModal).show();
        if (collapseEl) {
          bootstrap.Collapse.getOrCreateInstance(collapseEl, { toggle: false }).show();
        }
      });
    });

    // Private Newsletter Form
    els.newsletterForm.addEventListener('submit', handleNewsletterSubmit);
  }

  /* ==========================================================================
     14. INITIALIZE
  ========================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    renderCatalog();
    renderCart();
    bindEvents();
  });
})();
