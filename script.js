/* ==========================================================================
   VÉRTO — Men's Fashion Boutique Interactive Engine (Vanilla ES6+)
   Handles Catalog, Filtering, Sorting, Search, Quick View, Wishlist,
   Cart Drawer, Demo Checkout, Newsletter, Scroll Reveal, & Storage.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEYS = {
    CART: 'verto_cart_v1',
    WISHLIST: 'verto_wishlist_v1',
    ANNOUNCEMENT_DISMISSED: 'verto_announcement_closed_v1'
  };

  const FALLBACK_IMAGE =
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80';

  const ALL_CLOTHING_SIZES = ['S', 'M', 'L', 'XL', 'XXL'];
  const FOOTWEAR_SIZES = ['40', '41', '42', '43', '44'];

  const CATALOG_CATEGORIES = [
    'Barchasi',
    'Kostyumlar',
    'Ko‘ylaklar',
    'Futbolkalar',
    'Shimlar',
    'Kurtkalar',
    'Poyabzallar',
    'Aksessuarlar'
  ];

  // 16 Unique Menswear Products with Real Unsplash Photography
  const PRODUCTS = [
    {
      id: 'vrt-01',
      name: 'Milano Ikki Bortli Jun Kostyum',
      category: 'Kostyumlar',
      price: 2850000,
      oldPrice: 3200000,
      isNew: true,
      isBestSeller: true,
      releaseOrder: 16,
      stockStatus: 'Mavjud',
      requiresSize: true,
      sizeType: 'clothing',
      availableSizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Chuqur ko‘mir', hex: '#171817' },
        { name: 'Zaytun', hex: '#777A65' }
      ],
      description:
        'Yuqori burilishli sof jun matodan tikilgan zamonaviy ikki bortli kostyum. Rasmiy uchrashuvlar va kechki tadbirlar uchun aniq yelka chizig‘i bilan.',
      image:
        'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'vrt-02',
      name: 'Torino Klassik Kulrang Kostyum',
      category: 'Kostyumlar',
      price: 2490000,
      oldPrice: null,
      isNew: true,
      isBestSeller: false,
      releaseOrder: 15,
      stockStatus: 'Mavjud',
      requiresSize: true,
      sizeType: 'clothing',
      availableSizes: ['M', 'L', 'XL', 'XXL'],
      colors: [
        { name: 'Tosh kulrang', hex: '#8E8B82' },
        { name: 'Qora', hex: '#101110' }
      ],
      description:
        'Kun davomida g‘ijimlanishga chidamli matodan tayyorlangan klassik kostyum. Ichki astarli va mukammal o‘tiradigan siluetga ega.',
      image:
        'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'vrt-03',
      name: 'Como Oq Poplin Ko‘ylak',
      category: 'Ko‘ylaklar',
      price: 640000,
      oldPrice: 750000,
      isNew: true,
      isBestSeller: true,
      releaseOrder: 14,
      stockStatus: 'Mavjud',
      requiresSize: true,
      sizeType: 'clothing',
      availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: [
        { name: 'Fil suyagi', hex: '#F3F0E9' },
        { name: 'Yumshoq bej', hex: '#D6CBB9' }
      ],
      description:
        '100% uzun tolali paxta poplindan tikilgan nafis ko‘ylak. Klassik yoqa va puxta ishlov berilgan manjetlar bilan ajralib turadi.',
      image:
        'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'vrt-04',
      name: 'Verona Zaytun Zig‘ir Ko‘ylak',
      category: 'Ko‘ylaklar',
      price: 590000,
      oldPrice: null,
      isNew: true,
      isBestSeller: false,
      releaseOrder: 13,
      stockStatus: 'Kam qoldi',
      requiresSize: true,
      sizeType: 'clothing',
      availableSizes: ['S', 'M', 'L'],
      colors: [
        { name: 'Zaytun', hex: '#777A65' },
        { name: 'Qum rang', hex: '#C8B9A2' }
      ],
      description:
        'Nafas oluvchi tabiiy zig‘ir tolali ko‘ylak. Erkin va bosiq uslubni yoqtiruvchi erkaklar uchun kundalik hamda smart-casual tanlov.',
      image:
        'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'vrt-05',
      name: 'Bologna Og‘ir Paxta Futbolka',
      category: 'Futbolkalar',
      price: 340000,
      oldPrice: null,
      isNew: true,
      isBestSeller: true,
      releaseOrder: 12,
      stockStatus: 'Mavjud',
      requiresSize: true,
      sizeType: 'clothing',
      availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: [
        { name: 'Qora', hex: '#101110' },
        { name: 'Fil suyagi', hex: '#F3F0E9' },
        { name: 'Zaytun', hex: '#777A65' }
      ],
      description:
        '260 gsm zichlikdagi premium paxta trikotajdan tikilgan minimalist futbolka. Shaklini saqlaydi va kurtka yoki ko‘ylak ostida ajoyib ko‘rinadi.',
      image:
        'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'vrt-06',
      name: 'Parma Bej Minimalist Futbolka',
      category: 'Futbolkalar',
      price: 320000,
      oldPrice: 390000,
      isNew: false,
      isBestSeller: false,
      releaseOrder: 11,
      stockStatus: 'Mavjud',
      requiresSize: true,
      sizeType: 'clothing',
      availableSizes: ['M', 'L', 'XL'],
      colors: [
        { name: 'Yumshoq bej', hex: '#D6CBB9' },
        { name: 'Ko‘mir', hex: '#171817' }
      ],
      description:
        'Silliq yuzali organik paxtadan ishlangan kundalik futbolka. Issiq mavsum va qatlamli obrazlar uchun universal asos.',
      image:
        'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'vrt-07',
      name: 'Modena Buklama Shim',
      category: 'Shimlar',
      price: 780000,
      oldPrice: null,
      isNew: true,
      isBestSeller: false,
      releaseOrder: 10,
      stockStatus: 'Mavjud',
      requiresSize: true,
      sizeType: 'clothing',
      availableSizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Ko‘mir', hex: '#171817' },
        { name: 'Tosh kulrang', hex: '#A7A59E' }
      ],
      description:
        'To‘g‘ri va ozoda tushuvchi klassik buklama shim. Ko‘ylak, sviter va loafers bilan mukammal mutanosiblik yaratadi.',
      image:
        'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'vrt-08',
      name: 'Bergamo Chino Shim',
      category: 'Shimlar',
      price: 690000,
      oldPrice: 820000,
      isNew: false,
      isBestSeller: false,
      releaseOrder: 9,
      stockStatus: 'Mavjud',
      requiresSize: true,
      sizeType: 'clothing',
      availableSizes: ['M', 'L', 'XL', 'XXL'],
      colors: [
        { name: 'Yumshoq bej', hex: '#D6CBB9' },
        { name: 'Zaytun', hex: '#777A65' }
      ],
      description:
        'Yengil elastiklikka ega paxta chino shim. Kundalik yurish va safarlar davomida maksimal qulaylik taqdim etadi.',
      image:
        'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'vrt-09',
      name: 'Genuya Zamsh Bomber Kurtka',
      category: 'Kurtkalar',
      price: 2150000,
      oldPrice: 2450000,
      isNew: true,
      isBestSeller: true,
      releaseOrder: 8,
      stockStatus: 'Kam qoldi',
      requiresSize: true,
      sizeType: 'clothing',
      availableSizes: ['M', 'L', 'XL'],
      colors: [
        { name: 'Tosh jigarrang', hex: '#6E6254' },
        { name: 'Qora', hex: '#101110' }
      ],
      description:
        'Yumshoq zamsh fakturali zamonaviy bomber kurtka. Nafis metall furnitura va ixcham yon cho‘ntaklar bilan jihozlangan.',
      image:
        'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'vrt-10',
      name: 'Treviso Jun Palto-Kurtka',
      category: 'Kurtkalar',
      price: 2680000,
      oldPrice: null,
      isNew: false,
      isBestSeller: false,
      releaseOrder: 7,
      stockStatus: 'Mavjud',
      requiresSize: true,
      sizeType: 'clothing',
      availableSizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Chuqur ko‘mir', hex: '#171817' }
      ],
      description:
        'Salqin ob-havo uchun qalin jun aralashmasidan tikilgan qisqa palto-kurtka. Minimalist siluet va issiq izolyatsiya.',
      image:
        'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'vrt-11',
      name: 'Siena Charm Loafers',
      category: 'Poyabzallar',
      price: 1480000,
      oldPrice: null,
      isNew: true,
      isBestSeller: false,
      releaseOrder: 6,
      stockStatus: 'Mavjud',
      requiresSize: true,
      sizeType: 'footwear',
      availableSizes: ['41', '42', '43', '44'],
      colors: [
        { name: 'Qora charm', hex: '#101110' },
        { name: 'Konyak', hex: '#7A4B2A' }
      ],
      description:
        'Tabiiy silliq charmdan ishlangan klassik loafers. Yumshoq ichki qism va mustahkam taglik uzoq yurishda qulaylik beradi.',
      image:
        'https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'vrt-12',
      name: 'Padua Derby Tufli',
      category: 'Poyabzallar',
      price: 1390000,
      oldPrice: 1620000,
      isNew: false,
      isBestSeller: false,
      releaseOrder: 5,
      stockStatus: 'Mavjud',
      requiresSize: true,
      sizeType: 'footwear',
      availableSizes: ['40', '41', '42', '43'],
      colors: [
        { name: 'To‘q jigarrang', hex: '#4A3222' }
      ],
      description:
        'Rasmiy va yarim rasmiy obrazlar uchun ochiq bog‘ichli charmdan tikilgan Derby tufli.',
      image:
        'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'vrt-13',
      name: 'VÉRTO Kronograf Soat',
      category: 'Aksessuarlar',
      price: 1850000,
      oldPrice: null,
      isNew: false,
      isBestSeller: false,
      releaseOrder: 4,
      stockStatus: 'Mavjud',
      requiresSize: false,
      sizeType: 'none',
      availableSizes: [],
      colors: [
        { name: 'Kumush / Qora', hex: '#2B2C2A' },
        { name: 'Bej kamar', hex: '#D6CBB9' }
      ],
      description:
        'Minimalist siferblat va mustahkam korpusga ega klassik erkaklar soati. Har qanday uslubni nafis yakunlaydi.',
      image:
        'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'vrt-14',
      name: 'Rim Charm Kamar',
      category: 'Aksessuarlar',
      price: 460000,
      oldPrice: 540000,
      isNew: false,
      isBestSeller: false,
      releaseOrder: 3,
      stockStatus: 'Mavjud',
      requiresSize: false,
      sizeType: 'none',
      availableSizes: [],
      colors: [
        { name: 'Qora', hex: '#101110' },
        { name: 'Zaytun', hex: '#777A65' }
      ],
      description:
        'Mat qoplamali to‘qaga ega tabiiy charm kamar. Kostyum va kundalik shimlar bilan uyg‘unlashadi.',
      image:
        'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'vrt-15',
      name: 'Florensiya Kashmer Sharf',
      category: 'Aksessuarlar',
      price: 720000,
      oldPrice: null,
      isNew: false,
      isBestSeller: false,
      releaseOrder: 2,
      stockStatus: 'Mavjud',
      requiresSize: false,
      sizeType: 'none',
      availableSizes: [],
      colors: [
        { name: 'Fil suyagi', hex: '#F3F0E9' },
        { name: 'Tosh kulrang', hex: '#A7A59E' }
      ],
      description:
        'Mayin kashmer aralashmasidan to‘qilgan sharf. Sovuq kunlarda qo‘shimcha iliqlik va nafislik bag‘ishlaydi.',
      image:
        'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'vrt-16',
      name: 'Neapol Charm Sumka',
      category: 'Aksessuarlar',
      price: 1620000,
      oldPrice: null,
      isNew: false,
      isBestSeller: false,
      releaseOrder: 1,
      stockStatus: 'Mavjud',
      requiresSize: false,
      sizeType: 'none',
      availableSizes: [],
      colors: [
        { name: 'Qora', hex: '#101110' }
      ],
      description:
        'Noutbuk va kundalik hujjatlar uchun qulay bo‘linmalarga ega minimalist charm sumka.',
      image:
        'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80'
    }
  ];

  // Application State
  const state = {
    cart: loadStorage(STORAGE_KEYS.CART, []),
    wishlist: loadStorage(STORAGE_KEYS.WISHLIST, []),
    selectedCategory: 'Barchasi',
    sortBy: 'newest',
    searchQuery: '',
    activeQuickViewId: null,
    selectedSize: null,
    selectedColor: null,
    qvQuantity: 1
  };

  // Safe localStorage helpers
  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // Ignore storage quota or private mode errors gracefully
    }
  }

  // Format currency in Uzbek so'm (UZS)
  function formatUZS(amount) {
    const safeAmount = Number.isFinite(Number(amount)) ? Math.round(Number(amount)) : 0;
    const formatted = safeAmount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return `${formatted} so‘m`;
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // DOM References
  const dom = {
    announcementBar: document.getElementById('announcementBar'),
    closeAnnouncementBtn: document.getElementById('closeAnnouncementBtn'),
    siteHeader: document.getElementById('siteHeader'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileDrawer: document.getElementById('mobileDrawer'),
    closeMobileDrawerBtn: document.getElementById('closeMobileDrawerBtn'),
    backdrop: document.getElementById('globalBackdrop'),

    wishlistCount: document.getElementById('wishlistCount'),
    cartCount: document.getElementById('cartCount'),

    newArrivalsGrid: document.getElementById('newArrivalsGrid'),
    bestSellersGrid: document.getElementById('bestSellersGrid'),
    catalogGrid: document.getElementById('catalogGrid'),
    categoryFilterBar: document.getElementById('categoryFilterBar'),
    catalogSearchInput: document.getElementById('catalogSearchInput'),
    catalogSortSelect: document.getElementById('catalogSortSelect'),
    clearFiltersBtn: document.getElementById('clearFiltersBtn'),
    resetFromEmptyBtn: document.getElementById('resetFromEmptyBtn'),
    catalogCountLabel: document.getElementById('catalogCountLabel'),
    catalogEmptyState: document.getElementById('catalogEmptyState'),

    openSearchBtn: document.getElementById('openSearchBtn'),
    closeSearchBtn: document.getElementById('closeSearchBtn'),
    searchModal: document.getElementById('searchModal'),
    overlaySearchInput: document.getElementById('overlaySearchInput'),
    searchResultsContainer: document.getElementById('searchResultsContainer'),

    quickViewModal: document.getElementById('quickViewModal'),
    closeQuickViewBtn: document.getElementById('closeQuickViewBtn'),
    quickViewContent: document.getElementById('quickViewContent'),

    openWishlistBtn: document.getElementById('openWishlistBtn'),
    closeWishlistBtn: document.getElementById('closeWishlistBtn'),
    wishlistDrawer: document.getElementById('wishlistDrawer'),
    wishlistItemsContainer: document.getElementById('wishlistItemsContainer'),
    wishlistClearBtn: document.getElementById('wishlistClearBtn'),

    openCartBtn: document.getElementById('openCartBtn'),
    closeCartBtn: document.getElementById('closeCartBtn'),
    cartDrawer: document.getElementById('cartDrawer'),
    cartItemsContainer: document.getElementById('cartItemsContainer'),
    cartSubtotal: document.getElementById('cartSubtotal'),
    cartTotal: document.getElementById('cartTotal'),
    openCheckoutBtn: document.getElementById('openCheckoutBtn'),

    checkoutModal: document.getElementById('checkoutModal'),
    closeCheckoutBtn: document.getElementById('closeCheckoutBtn'),
    checkoutForm: document.getElementById('checkoutForm'),
    checkoutItemsList: document.getElementById('checkoutItemsList'),
    checkoutItemCount: document.getElementById('checkoutItemCount'),
    checkoutTotalAmount: document.getElementById('checkoutTotalAmount'),
    checkoutConfirmation: document.getElementById('checkoutConfirmation'),

    newsletterForm: document.getElementById('newsletterForm'),
    newsletterEmail: document.getElementById('newsletterEmail'),
    newsletterMessage: document.getElementById('newsletterMessage'),

    toastContainer: document.getElementById('toastContainer'),
    backToTopBtn: document.getElementById('backToTopBtn'),
    currentYear: document.getElementById('currentYear')
  };

  // Toast Notification Helper
  function showToast(message) {
    if (!dom.toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast-item';
    toast.textContent = message;
    dom.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 250ms ease';
      setTimeout(() => toast.remove(), 260);
    }, 2800);
  }

  // Image Fallback Handler
  function applyImageFallbacks(root = document) {
    const imgs = root.querySelectorAll('img');
    imgs.forEach((img) => {
      img.addEventListener(
        'error',
        function handleImgError() {
          if (img.dataset.fallbackApplied) return;
          img.dataset.fallbackApplied = 'true';
          img.src = img.dataset.fallback || FALLBACK_IMAGE;
        },
        { once: true }
      );
    });
  }

  // Overlay & Modal Management
  function closeAllOverlays() {
    [
      dom.searchModal,
      dom.quickViewModal,
      dom.wishlistDrawer,
      dom.cartDrawer,
      dom.checkoutModal,
      dom.mobileDrawer
    ].forEach((el) => {
      if (el) {
        el.classList.add('hidden');
        el.classList.remove('is-open');
        el.setAttribute('aria-hidden', 'true');
      }
    });
    if (dom.mobileMenuBtn) {
      dom.mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
    if (dom.backdrop) {
      dom.backdrop.classList.add('hidden');
    }
    document.body.classList.remove('no-scroll');
  }

  function openOverlay(panelEl) {
    closeAllOverlays();
    if (!panelEl) return;
    if (dom.backdrop) {
      dom.backdrop.classList.remove('hidden');
    }
    panelEl.classList.remove('hidden');
    if (panelEl === dom.mobileDrawer) {
      panelEl.classList.add('is-open');
      if (dom.mobileMenuBtn) dom.mobileMenuBtn.setAttribute('aria-expanded', 'true');
    }
    panelEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  // Render Product Card HTML
  function renderProductCard(product) {
    const isWished = state.wishlist.includes(product.id);
    const hasDiscount = Number.isFinite(product.oldPrice) && product.oldPrice > product.price;
    const discountPercent = hasDiscount
      ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
      : 0;

    const swatchesHTML =
      Array.isArray(product.colors) && product.colors.length > 0
        ? `<div class="product-swatches" aria-label="Rang variantlari">
            ${product.colors
              .map(
                (c) =>
                  `<span class="swatch-dot" style="background-color:${escapeHTML(c.hex)}" title="${escapeHTML(c.name)}"></span>`
              )
              .join('')}
          </div>`
        : '';

    return `
      <article class="product-card reveal-item is-visible" role="listitem" data-product-id="${escapeHTML(product.id)}">
        <div class="product-media-box" data-action="quick-view" data-id="${escapeHTML(product.id)}">
          <img
            src="${escapeHTML(product.image)}"
            alt="${escapeHTML(product.name)}"
            class="product-image"
            loading="lazy"
          />
          <div class="product-badges">
            ${product.isNew ? `<span class="badge-pill badge-new">Yangi</span>` : ''}
            ${hasDiscount ? `<span class="badge-pill badge-sale">-${discountPercent}%</span>` : ''}
          </div>
          <button
            type="button"
            class="wishlist-toggle-btn ${isWished ? 'is-active' : ''}"
            data-action="toggle-wishlist"
            data-id="${escapeHTML(product.id)}"
            aria-label="${isWished ? 'Sevimlilardan olib tashlash' : 'Sevimlilarga qo‘shish'}: ${escapeHTML(product.name)}"
            aria-pressed="${isWished}"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="${isWished ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>

        <div class="product-info">
          <div class="product-meta-top">
            <span class="product-category-label">${escapeHTML(product.category)}</span>
            <span class="product-stock-label">${escapeHTML(product.stockStatus)}</span>
          </div>

          <h3 class="product-name" data-action="quick-view" data-id="${escapeHTML(product.id)}">
            ${escapeHTML(product.name)}
          </h3>

          ${swatchesHTML}

          <div class="product-price-row">
            <span class="product-price">${formatUZS(product.price)}</span>
            ${hasDiscount ? `<span class="product-price-old">${formatUZS(product.oldPrice)}</span>` : ''}
          </div>

          <div class="product-card-actions">
            <button
              type="button"
              class="card-action-btn card-add-btn"
              data-action="card-add"
              data-id="${escapeHTML(product.id)}"
            >
              Savatchaga
            </button>
            <button
              type="button"
              class="card-action-btn card-qv-btn"
              data-action="quick-view"
              data-id="${escapeHTML(product.id)}"
            >
              Ko‘rish
            </button>
          </div>
        </div>
      </article>
    `;
  }

  // Render New Arrivals (8 items)
  function renderNewArrivals() {
    if (!dom.newArrivalsGrid) return;
    const arrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 8);
    dom.newArrivalsGrid.innerHTML = arrivals.map(renderProductCard).join('');
    applyImageFallbacks(dom.newArrivalsGrid);
  }

  // Render Best Sellers (4 items)
  function renderBestSellers() {
    if (!dom.bestSellersGrid) return;
    const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);
    dom.bestSellersGrid.innerHTML = bestSellers.map(renderProductCard).join('');
    applyImageFallbacks(dom.bestSellersGrid);
  }

  // Render Category Filter Pills
  function renderCategoryPills() {
    if (!dom.categoryFilterBar) return;
    dom.categoryFilterBar.innerHTML = CATALOG_CATEGORIES.map((category) => {
      const activeClass = state.selectedCategory === category ? 'is-active' : '';
      return `
        <button
          type="button"
          role="tab"
          aria-selected="${state.selectedCategory === category}"
          class="filter-pill ${activeClass}"
          data-category="${escapeHTML(category)}"
        >
          ${escapeHTML(category)}
        </button>
      `;
    }).join('');
  }

  // Filtered & Sorted Catalog Products
  function getFilteredCatalogProducts() {
    const query = state.searchQuery.trim().toLowerCase();

    const filtered = PRODUCTS.filter((item) => {
      const matchesCategory =
        state.selectedCategory === 'Barchasi' || item.category === state.selectedCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    const sorted = [...filtered];
    if (state.sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (state.sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else {
      sorted.sort((a, b) => b.releaseOrder - a.releaseOrder);
    }

    return sorted;
  }

  // Render Interactive Catalog
  function renderCatalog() {
    if (!dom.catalogGrid) return;
    renderCategoryPills();

    const items = getFilteredCatalogProducts();
    if (dom.catalogCountLabel) {
      dom.catalogCountLabel.textContent = `${items.length} ta model ko‘rsatilmoqda`;
    }

    if (items.length === 0) {
      dom.catalogGrid.innerHTML = '';
      if (dom.catalogEmptyState) dom.catalogEmptyState.classList.remove('hidden');
      return;
    }

    if (dom.catalogEmptyState) dom.catalogEmptyState.classList.add('hidden');
    dom.catalogGrid.innerHTML = items.map(renderProductCard).join('');
    applyImageFallbacks(dom.catalogGrid);
  }

  // Reset Catalog Filters
  function clearCatalogFilters() {
    state.selectedCategory = 'Barchasi';
    state.sortBy = 'newest';
    state.searchQuery = '';
    if (dom.catalogSearchInput) dom.catalogSearchInput.value = '';
    if (dom.catalogSortSelect) dom.catalogSortSelect.value = 'newest';
    renderCatalog();
    showToast('Filtrlar tozalandi');
  }

  // Quick View Modal Logic
  function openQuickView(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product || !dom.quickViewContent) return;

    state.activeQuickViewId = product.id;
    state.selectedSize = null;
    state.selectedColor =
      Array.isArray(product.colors) && product.colors.length > 0 ? product.colors[0].name : null;
    state.qvQuantity = 1;

    const allSizes = product.sizeType === 'footwear' ? FOOTWEAR_SIZES : ALL_CLOTHING_SIZES;
    const sizeSectionHTML = product.requiresSize
      ? `
        <div>
          <span class="option-group-label">O‘lchamni tanlang *</span>
          <div class="size-options-row" id="qvSizeOptions">
            ${allSizes
              .map((sz) => {
                const isAvailable = product.availableSizes.includes(sz);
                return `
                  <button
                    type="button"
                    class="size-option-btn"
                    data-size="${escapeHTML(sz)}"
                    ${isAvailable ? '' : 'disabled aria-disabled="true" title="Hozirda mavjud emas"'}
                  >
                    ${escapeHTML(sz)}
                  </button>
                `;
              })
              .join('')}
          </div>
          <p id="qvSizeError" class="size-validation-msg" role="alert"></p>
        </div>
      `
      : `<p class="drawer-item-meta">O‘lcham: Universal (Aksessuar)</p>`;

    const colorSectionHTML =
      Array.isArray(product.colors) && product.colors.length > 0
        ? `
          <div>
            <span class="option-group-label">Rang</span>
            <div class="color-options-row" id="qvColorOptions">
              ${product.colors
                .map((c, idx) => {
                  const selectedCls = idx === 0 ? 'is-selected' : '';
                  return `
                    <button
                      type="button"
                      class="color-option-btn ${selectedCls}"
                      data-color="${escapeHTML(c.name)}"
                    >
                      <span class="swatch-dot" style="background-color:${escapeHTML(c.hex)}"></span>
                      <span>${escapeHTML(c.name)}</span>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>
        `
        : '';

    dom.quickViewContent.innerHTML = `
      <div class="quickview-img-wrap">
        <img
          src="${escapeHTML(product.image)}"
          alt="${escapeHTML(product.name)}"
          class="quickview-img"
        />
      </div>
      <div class="quickview-details">
        <span class="eyebrow-label">${escapeHTML(product.category)} • ${escapeHTML(product.stockStatus)}</span>
        <h2 id="qvTitle" class="quickview-title">${escapeHTML(product.name)}</h2>
        <div class="product-price-row">
          <span class="quickview-price">${formatUZS(product.price)}</span>
          ${
            product.oldPrice
              ? `<span class="product-price-old">${formatUZS(product.oldPrice)}</span>`
              : ''
          }
        </div>
        <p class="quickview-desc">${escapeHTML(product.description)}</p>

        ${sizeSectionHTML}
        ${colorSectionHTML}

        <div>
          <span class="option-group-label">Miqdor</span>
          <div class="qty-stepper">
            <button type="button" id="qvQtyDec" class="qty-btn" aria-label="Miqdorni kamaytirish">&minus;</button>
            <span id="qvQtyVal" class="qty-value">1</span>
            <button type="button" id="qvQtyInc" class="qty-btn" aria-label="Miqdorni oshirish">+</button>
          </div>
        </div>

        <button type="button" id="qvAddToCartBtn" class="btn btn-primary btn-full">
          Savatchaga qo‘shish
        </button>
      </div>
    `;

    applyImageFallbacks(dom.quickViewContent);
    bindQuickViewEvents(product);
    openOverlay(dom.quickViewModal);
  }

  function bindQuickViewEvents(product) {
    const sizeContainer = document.getElementById('qvSizeOptions');
    const sizeErrorEl = document.getElementById('qvSizeError');
    if (sizeContainer) {
      sizeContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.size-option-btn');
        if (!btn || btn.disabled) return;
        sizeContainer.querySelectorAll('.size-option-btn').forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        state.selectedSize = btn.dataset.size;
        if (sizeErrorEl) sizeErrorEl.textContent = '';
      });
    }

    const colorContainer = document.getElementById('qvColorOptions');
    if (colorContainer) {
      colorContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.color-option-btn');
        if (!btn) return;
        colorContainer.querySelectorAll('.color-option-btn').forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        state.selectedColor = btn.dataset.color;
      });
    }

    const decBtn = document.getElementById('qvQtyDec');
    const incBtn = document.getElementById('qvQtyInc');
    const qtyValEl = document.getElementById('qvQtyVal');

    if (decBtn && qtyValEl) {
      decBtn.addEventListener('click', () => {
        if (state.qvQuantity > 1) {
          state.qvQuantity -= 1;
          qtyValEl.textContent = String(state.qvQuantity);
        }
      });
    }

    if (incBtn && qtyValEl) {
      incBtn.addEventListener('click', () => {
        if (state.qvQuantity < 10) {
          state.qvQuantity += 1;
          qtyValEl.textContent = String(state.qvQuantity);
        }
      });
    }

    const addBtn = document.getElementById('qvAddToCartBtn');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        if (product.requiresSize && !state.selectedSize) {
          if (sizeErrorEl) {
            sizeErrorEl.textContent = 'Iltimos, savatchaga qo‘shishdan oldin o‘lchamni tanlang.';
          }
          showToast('O‘lchamni tanlang');
          return;
        }
        addToCart(product, state.selectedSize, state.selectedColor, state.qvQuantity);
        closeAllOverlays();
      });
    }
  }

  // Cart Operations
  function addToCart(product, size = null, color = null, quantity = 1) {
    const safeQty = Math.max(1, Math.min(10, Number(quantity) || 1));
    const chosenSize = size || (product.requiresSize ? product.availableSizes[0] || 'L' : 'Standard');
    const chosenColor = color || (product.colors && product.colors[0] ? product.colors[0].name : null);

    const existingIndex = state.cart.findIndex(
      (item) => item.id === product.id && item.size === chosenSize && item.color === chosenColor
    );

    if (existingIndex > -1) {
      state.cart[existingIndex].quantity = Math.min(10, state.cart[existingIndex].quantity + safeQty);
    } else {
      state.cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size: chosenSize,
        color: chosenColor,
        quantity: safeQty
      });
    }

    saveStorage(STORAGE_KEYS.CART, state.cart);
    updateCartUI();
    showToast(`“${product.name}” savatchaga qo‘shildi`);
  }

  function updateCartQuantity(index, delta) {
    const item = state.cart[index];
    if (!item) return;
    const nextQty = item.quantity + delta;
    if (nextQty <= 0) {
      removeCartItem(index);
      return;
    }
    item.quantity = Math.min(10, nextQty);
    saveStorage(STORAGE_KEYS.CART, state.cart);
    updateCartUI();
  }

  function removeCartItem(index) {
    if (index < 0 || index >= state.cart.length) return;
    const removed = state.cart[index];
    state.cart.splice(index, 1);
    saveStorage(STORAGE_KEYS.CART, state.cart);
    updateCartUI();
    if (removed) {
      showToast(`“${removed.name}” savatchadan olib tashlandi`);
    }
  }

  function getCartSubtotal() {
    return state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  function getCartTotalCount() {
    return state.cart.reduce((sum, item) => sum + item.quantity, 0);
  }

  function updateCartUI() {
    const totalCount = getCartTotalCount();
    const subtotal = getCartSubtotal();

    if (dom.cartCount) {
      dom.cartCount.textContent = String(totalCount);
    }
    if (dom.cartSubtotal) {
      dom.cartSubtotal.textContent = formatUZS(subtotal);
    }
    if (dom.cartTotal) {
      dom.cartTotal.textContent = formatUZS(subtotal);
    }

    if (!dom.cartItemsContainer) return;

    if (state.cart.length === 0) {
      dom.cartItemsContainer.innerHTML = `
        <div class="empty-state">
          <h3 class="empty-state-title">Savatchangiz bo‘sh</h3>
          <p class="empty-state-copy">Katalogdan o‘zingizga mos kiyim yoki aksessuar tanlang.</p>
          <a href="#catalog" id="emptyCartShopLink" class="btn btn-primary">Katalogga o‘tish</a>
        </div>
      `;
      const shopLink = document.getElementById('emptyCartShopLink');
      if (shopLink) {
        shopLink.addEventListener('click', closeAllOverlays);
      }
      if (dom.openCheckoutBtn) {
        dom.openCheckoutBtn.disabled = true;
      }
      return;
    }

    if (dom.openCheckoutBtn) {
      dom.openCheckoutBtn.disabled = false;
    }

    dom.cartItemsContainer.innerHTML = state.cart
      .map((item, idx) => {
        const metaParts = [];
        if (item.size && item.size !== 'Standard') metaParts.push(`O‘lcham: ${item.size}`);
        if (item.color) metaParts.push(`Rang: ${item.color}`);
        return `
          <div class="drawer-item">
            <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" class="drawer-item-img" />
            <div>
              <h3 class="drawer-item-title">${escapeHTML(item.name)}</h3>
              <p class="drawer-item-meta">${escapeHTML(metaParts.join(' • ') || 'Standart')}</p>
              <p class="drawer-item-price">${formatUZS(item.price * item.quantity)}</p>
              <div class="drawer-item-controls">
                <div class="qty-stepper">
                  <button type="button" class="qty-btn" data-cart-dec="${idx}" aria-label="Kamaytirish">&minus;</button>
                  <span class="qty-value">${item.quantity}</span>
                  <button type="button" class="qty-btn" data-cart-inc="${idx}" aria-label="Oshirish">+</button>
                </div>
                <button type="button" class="remove-item-btn" data-cart-remove="${idx}">O‘chirish</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    applyImageFallbacks(dom.cartItemsContainer);
  }

  // Wishlist Operations
  function toggleWishlist(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const index = state.wishlist.indexOf(productId);
    if (index > -1) {
      state.wishlist.splice(index, 1);
      showToast(`“${product.name}” sevimlilardan olib tashlandi`);
    } else {
      state.wishlist.push(productId);
      showToast(`“${product.name}” sevimlilarga qo‘shildi`);
    }

    saveStorage(STORAGE_KEYS.WISHLIST, state.wishlist);
    updateWishlistUI();
    renderNewArrivals();
    renderBestSellers();
    renderCatalog();
  }

  function updateWishlistUI() {
    if (dom.wishlistCount) {
      dom.wishlistCount.textContent = String(state.wishlist.length);
    }

    if (!dom.wishlistItemsContainer) return;

    if (state.wishlist.length === 0) {
      dom.wishlistItemsContainer.innerHTML = `
        <div class="empty-state">
          <h3 class="empty-state-title">Sevimlilar ro‘yxati bo‘sh</h3>
          <p class="empty-state-copy">Yoqtirgan modellaringizni yurakcha belgisi orqali saqlab qo‘ying.</p>
        </div>
      `;
      return;
    }

    const wishedProducts = state.wishlist
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter(Boolean);

    dom.wishlistItemsContainer.innerHTML = wishedProducts
      .map(
        (prod) => `
          <div class="drawer-item">
            <img src="${escapeHTML(prod.image)}" alt="${escapeHTML(prod.name)}" class="drawer-item-img" />
            <div>
              <h3 class="drawer-item-title">${escapeHTML(prod.name)}</h3>
              <p class="drawer-item-meta">${escapeHTML(prod.category)}</p>
              <p class="drawer-item-price">${formatUZS(prod.price)}</p>
              <div class="drawer-item-controls">
                <button type="button" class="btn btn-primary btn-sm" data-wish-qv="${escapeHTML(prod.id)}">
                  Tanlash
                </button>
                <button type="button" class="remove-item-btn" data-wish-remove="${escapeHTML(prod.id)}">
                  O‘chirish
                </button>
              </div>
            </div>
          </div>
        `
      )
      .join('');

    applyImageFallbacks(dom.wishlistItemsContainer);
  }

  // Instant Search Overlay Logic
  function renderSearchResults(query) {
    if (!dom.searchResultsContainer) return;
    const trimmed = query.trim().toLowerCase();

    if (!trimmed) {
      const featured = PRODUCTS.slice(0, 4);
      dom.searchResultsContainer.innerHTML = featured
        .map(
          (p) => `
            <div class="search-result-card">
              <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}" class="search-result-img" />
              <div>
                <div class="drawer-item-title">${escapeHTML(p.name)}</div>
                <div class="drawer-item-meta">${escapeHTML(p.category)} • ${formatUZS(p.price)}</div>
              </div>
              <button type="button" class="btn btn-outline-dark btn-sm" data-search-qv="${escapeHTML(p.id)}">
                Ko‘rish
              </button>
            </div>
          `
        )
        .join('');
      applyImageFallbacks(dom.searchResultsContainer);
      return;
    }

    const matches = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.category.toLowerCase().includes(trimmed) ||
        p.description.toLowerCase().includes(trimmed)
    );

    if (matches.length === 0) {
      dom.searchResultsContainer.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3 class="empty-state-title">“${escapeHTML(query)}” bo‘yicha natija topilmadi</h3>
          <p class="empty-state-copy">Boshqa kalit so‘z (masalan: kostyum, ko‘ylak, loafers) bilan urinib ko‘ring.</p>
        </div>
      `;
      return;
    }

    dom.searchResultsContainer.innerHTML = matches
      .map(
        (p) => `
          <div class="search-result-card">
            <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}" class="search-result-img" />
            <div>
              <div class="drawer-item-title">${escapeHTML(p.name)}</div>
              <div class="drawer-item-meta">${escapeHTML(p.category)} • ${formatUZS(p.price)}</div>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-search-qv="${escapeHTML(p.id)}">
              Ko‘rish
            </button>
          </div>
        `
      )
      .join('');
    applyImageFallbacks(dom.searchResultsContainer);
  }

  // Checkout Demo Modal Logic
  function openCheckoutDemo() {
    if (state.cart.length === 0) {
      showToast('Savatchangiz bo‘sh');
      return;
    }

    if (dom.checkoutForm) {
      dom.checkoutForm.classList.remove('hidden');
      dom.checkoutForm.reset();
    }
    if (dom.checkoutConfirmation) {
      dom.checkoutConfirmation.classList.add('hidden');
      dom.checkoutConfirmation.innerHTML = '';
    }

    ['customerNameError', 'customerPhoneError', 'deliveryAddressError'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = '';
    });

    if (dom.checkoutItemsList) {
      dom.checkoutItemsList.innerHTML = state.cart
        .map(
          (item) => `
            <div class="checkout-line-item">
              <span>${escapeHTML(item.name)} (${escapeHTML(item.size)}) &times; ${item.quantity}</span>
              <strong>${formatUZS(item.price * item.quantity)}</strong>
            </div>
          `
        )
        .join('');
    }

    if (dom.checkoutItemCount) {
      dom.checkoutItemCount.textContent = `${getCartTotalCount()} dona`;
    }
    if (dom.checkoutTotalAmount) {
      dom.checkoutTotalAmount.textContent = formatUZS(getCartSubtotal());
    }

    openOverlay(dom.checkoutModal);
  }

  function handleCheckoutSubmit(e) {
    e.preventDefault();
    const nameInput = document.getElementById('customerName');
    const phoneInput = document.getElementById('customerPhone');
    const addressInput = document.getElementById('deliveryAddress');

    const nameErr = document.getElementById('customerNameError');
    const phoneErr = document.getElementById('customerPhoneError');
    const addressErr = document.getElementById('deliveryAddressError');

    if (nameErr) nameErr.textContent = '';
    if (phoneErr) phoneErr.textContent = '';
    if (addressErr) addressErr.textContent = '';

    const nameVal = nameInput ? nameInput.value.trim() : '';
    const phoneVal = phoneInput ? phoneInput.value.trim() : '';
    const addressVal = addressInput ? addressInput.value.trim() : '';

    let isValid = true;
    if (nameVal.length < 2) {
      if (nameErr) nameErr.textContent = 'Iltimos, ism va familiyangizni kiriting.';
      isValid = false;
    }
    if (phoneVal.replace(/\D/g, '').length < 9) {
      if (phoneErr) phoneErr.textContent = 'Iltimos, to‘g‘ri telefon raqamini kiriting.';
      isValid = false;
    }
    if (addressVal.length < 5) {
      if (addressErr) addressErr.textContent = 'Iltimos, yetkazib berish manzilini kiriting.';
      isValid = false;
    }

    if (!isValid) return;

    const demoCode = `VRT-DEMO-${Math.floor(100000 + Math.random() * 900000)}`;
    const totalPaidDemo = formatUZS(getCartSubtotal());

    state.cart = [];
    saveStorage(STORAGE_KEYS.CART, state.cart);
    updateCartUI();

    if (dom.checkoutForm) dom.checkoutForm.classList.add('hidden');
    if (dom.checkoutConfirmation) {
      dom.checkoutConfirmation.classList.remove('hidden');
      dom.checkoutConfirmation.innerHTML = `
        <span class="demo-badge">Frontend Namoyish Yakunlandi</span>
        <h3>Demo Buyurtma Qabul Qilindi</h3>
        <p class="drawer-item-meta" style="margin-block: 10px;">
          Kod: <strong>${escapeHTML(demoCode)}</strong> • Mijoz: ${escapeHTML(nameVal)} • Summa: <strong>${escapeHTML(totalPaidDemo)}</strong>
        </p>
        <p class="checkout-disclaimer" style="margin-bottom: 18px;">
          Bu faqat frontend namoyish (demo). Haqiqiy to‘lov amalga oshirilmadi va serverga buyurtma yuborilmadi.
        </p>
        <button type="button" id="finishDemoCheckoutBtn" class="btn btn-primary">Yopish</button>
      `;

      const finishBtn = document.getElementById('finishDemoCheckoutBtn');
      if (finishBtn) {
        finishBtn.addEventListener('click', closeAllOverlays);
      }
    }

    showToast('Demo buyurtma tasdiqlandi');
  }

  // Newsletter Validation
  function handleNewsletterSubmit(e) {
    e.preventDefault();
    if (!dom.newsletterEmail || !dom.newsletterMessage) return;

    const email = dom.newsletterEmail.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    dom.newsletterMessage.classList.remove('is-success', 'is-error');

    if (!email || !emailPattern.test(email)) {
      dom.newsletterMessage.textContent = 'Iltimos, yaroqli elektron pochta manzilini kiriting.';
      dom.newsletterMessage.classList.add('is-error');
      return;
    }

    dom.newsletterMessage.textContent =
      'Tabriklaymiz! Siz VÉRTO yangiliklar ro‘yxatiga muvaffaqiyatli qo‘shildingiz (Demo).';
    dom.newsletterMessage.classList.add('is-success');
    dom.newsletterForm.reset();
    showToast('Obuna rasmiylashtirildi (Demo)');
  }

  // Product Grid Delegation (Add to cart, Quick view, Wishlist)
  function handleProductGridClick(e) {
    const wishBtn = e.target.closest('[data-action="toggle-wishlist"]');
    if (wishBtn) {
      e.stopPropagation();
      toggleWishlist(wishBtn.dataset.id);
      return;
    }

    const addBtn = e.target.closest('[data-action="card-add"]');
    if (addBtn) {
      e.stopPropagation();
      const prod = PRODUCTS.find((p) => p.id === addBtn.dataset.id);
      if (!prod) return;
      if (prod.requiresSize) {
        showToast('Iltimos, o‘lchamni tanlang');
        openQuickView(prod.id);
      } else {
        addToCart(prod, 'Standard', prod.colors && prod.colors[0] ? prod.colors[0].name : null, 1);
      }
      return;
    }

    const qvTrigger = e.target.closest('[data-action="quick-view"]');
    if (qvTrigger) {
      openQuickView(qvTrigger.dataset.id);
    }
  }

  // Scroll Effects & IntersectionObserver Reveal
  function initScrollBehaviors() {
    window.addEventListener(
      'scroll',
      () => {
        const y = window.scrollY || window.pageYOffset;
        if (dom.siteHeader) {
          dom.siteHeader.classList.toggle('is-scrolled', y > 24);
        }
        if (dom.backToTopBtn) {
          dom.backToTopBtn.classList.toggle('hidden', y < 480);
        }
      },
      { passive: true }
    );

    if (dom.backToTopBtn) {
      dom.backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    const revealEls = document.querySelectorAll('.reveal-item');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }
  }

  // Bind All Global Events
  function bindGlobalEvents() {
    // Announcement bar dismissal
    if (loadStorage(STORAGE_KEYS.ANNOUNCEMENT_DISMISSED, [])[0] === true && dom.announcementBar) {
      dom.announcementBar.classList.add('hidden');
    }
    if (dom.closeAnnouncementBtn && dom.announcementBar) {
      dom.closeAnnouncementBtn.addEventListener('click', () => {
        dom.announcementBar.classList.add('hidden');
        saveStorage(STORAGE_KEYS.ANNOUNCEMENT_DISMISSED, [true]);
      });
    }

    // Mobile drawer
    if (dom.mobileMenuBtn) {
      dom.mobileMenuBtn.addEventListener('click', () => openOverlay(dom.mobileDrawer));
    }
    if (dom.closeMobileDrawerBtn) {
      dom.closeMobileDrawerBtn.addEventListener('click', closeAllOverlays);
    }

    // Category filter jump links
    document.addEventListener('click', (e) => {
      const filterJump = e.target.closest('[data-filter-category]');
      if (filterJump) {
        const cat = filterJump.dataset.filterCategory;
        if (CATALOG_CATEGORIES.includes(cat)) {
          state.selectedCategory = cat;
          renderCatalog();
        }
        closeAllOverlays();
      }
    });

    // Category card click jump
    const categoryGrid = document.querySelector('.category-grid');
    if (categoryGrid) {
      categoryGrid.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        const card = e.target.closest('.category-card');
        if (!card) return;
        const targetCat = card.dataset.categoryJump;
        if (targetCat && CATALOG_CATEGORIES.includes(targetCat)) {
          state.selectedCategory = targetCat;
          renderCatalog();
        }
        const catalogEl = document.getElementById('catalog');
        if (catalogEl) catalogEl.scrollIntoView({ behavior: 'smooth' });
      });
    }

    // Product grid delegations
    [dom.newArrivalsGrid, dom.bestSellersGrid, dom.catalogGrid].forEach((grid) => {
      if (grid) grid.addEventListener('click', handleProductGridClick);
    });

    // Catalog filter pills, search, sort, clear
    if (dom.categoryFilterBar) {
      dom.categoryFilterBar.addEventListener('click', (e) => {
        const pill = e.target.closest('.filter-pill');
        if (!pill) return;
        state.selectedCategory = pill.dataset.category || 'Barchasi';
        renderCatalog();
      });
    }

    if (dom.catalogSearchInput) {
      dom.catalogSearchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        renderCatalog();
      });
    }

    if (dom.catalogSortSelect) {
      dom.catalogSortSelect.addEventListener('change', (e) => {
        state.sortBy = e.target.value;
        renderCatalog();
      });
    }

    if (dom.clearFiltersBtn) {
      dom.clearFiltersBtn.addEventListener('click', clearCatalogFilters);
    }
    if (dom.resetFromEmptyBtn) {
      dom.resetFromEmptyBtn.addEventListener('click', clearCatalogFilters);
    }

    // Search modal
    if (dom.openSearchBtn) {
      dom.openSearchBtn.addEventListener('click', () => {
        openOverlay(dom.searchModal);
        renderSearchResults(dom.overlaySearchInput ? dom.overlaySearchInput.value : '');
        if (dom.overlaySearchInput) {
          setTimeout(() => dom.overlaySearchInput.focus(), 60);
        }
      });
    }
    if (dom.closeSearchBtn) {
      dom.closeSearchBtn.addEventListener('click', closeAllOverlays);
    }
    if (dom.overlaySearchInput) {
      dom.overlaySearchInput.addEventListener('input', (e) => {
        renderSearchResults(e.target.value);
      });
    }
    if (dom.searchResultsContainer) {
      dom.searchResultsContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-search-qv]');
        if (btn) openQuickView(btn.dataset.searchQv);
      });
    }

    // Quick view close
    if (dom.closeQuickViewBtn) {
      dom.closeQuickViewBtn.addEventListener('click', closeAllOverlays);
    }

    // Wishlist drawer
    if (dom.openWishlistBtn) {
      dom.openWishlistBtn.addEventListener('click', () => {
        updateWishlistUI();
        openOverlay(dom.wishlistDrawer);
      });
    }
    if (dom.closeWishlistBtn) {
      dom.closeWishlistBtn.addEventListener('click', closeAllOverlays);
    }
    if (dom.wishlistClearBtn) {
      dom.wishlistClearBtn.addEventListener('click', () => {
        state.wishlist = [];
        saveStorage(STORAGE_KEYS.WISHLIST, state.wishlist);
        updateWishlistUI();
        renderNewArrivals();
        renderBestSellers();
        renderCatalog();
        showToast('Sevimlilar ro‘yxati tozalandi');
      });
    }
    if (dom.wishlistItemsContainer) {
      dom.wishlistItemsContainer.addEventListener('click', (e) => {
        const qvBtn = e.target.closest('[data-wish-qv]');
        if (qvBtn) {
          openQuickView(qvBtn.dataset.wishQv);
          return;
        }
        const remBtn = e.target.closest('[data-wish-remove]');
        if (remBtn) {
          toggleWishlist(remBtn.dataset.wishRemove);
        }
      });
    }

    // Cart drawer
    if (dom.openCartBtn) {
      dom.openCartBtn.addEventListener('click', () => {
        updateCartUI();
        openOverlay(dom.cartDrawer);
      });
    }
    if (dom.closeCartBtn) {
      dom.closeCartBtn.addEventListener('click', closeAllOverlays);
    }
    if (dom.cartItemsContainer) {
      dom.cartItemsContainer.addEventListener('click', (e) => {
        const decBtn = e.target.closest('[data-cart-dec]');
        if (decBtn) {
          updateCartQuantity(Number(decBtn.dataset.cartDec), -1);
          return;
        }
        const incBtn = e.target.closest('[data-cart-inc]');
        if (incBtn) {
          updateCartQuantity(Number(incBtn.dataset.cartInc), 1);
          return;
        }
        const remBtn = e.target.closest('[data-cart-remove]');
        if (remBtn) {
          removeCartItem(Number(remBtn.dataset.cartRemove));
        }
      });
    }

    // Checkout demo modal
    if (dom.openCheckoutBtn) {
      dom.openCheckoutBtn.addEventListener('click', openCheckoutDemo);
    }
    if (dom.closeCheckoutBtn) {
      dom.closeCheckoutBtn.addEventListener('click', closeAllOverlays);
    }
    if (dom.checkoutForm) {
      dom.checkoutForm.addEventListener('submit', handleCheckoutSubmit);
    }

    // Newsletter
    if (dom.newsletterForm) {
      dom.newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }

    // Backdrop click & Escape key dismissal
    if (dom.backdrop) {
      dom.backdrop.addEventListener('click', closeAllOverlays);
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllOverlays();
      }
    });
  }

  // Initialize Boutique
  function init() {
    if (dom.currentYear) {
      dom.currentYear.textContent = String(new Date().getFullYear());
    }
    applyImageFallbacks(document);
    renderNewArrivals();
    renderBestSellers();
    renderCatalog();
    updateCartUI();
    updateWishlistUI();
    bindGlobalEvents();
    initScrollBehaviors();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();