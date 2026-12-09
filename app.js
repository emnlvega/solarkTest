window.state = window.state || {
  activeRoute: 'inicio',
  sunPercent: 52,
  pointerOffsetX: 0,
  pointerOffsetY: 0,
  cfeBill: 12500,
  tariffFactor: 1.0,
  tariffName: 'Tarifa DAC',
  zoneHsp: 6.2,
  zoneName: 'Noroeste / Baja California',
  calcKwp: 9.3,
  calcPanels: 15,
  calcEstCost: 202740,
  calcCo2: '6.7',
  cart: new Map()
};

const state = window.state;
const PAGE_REGISTRY = {};

function registerPage(routeKey, pageModule) {
  PAGE_REGISTRY[routeKey] = pageModule;
}

function formatMXN(value) {
  return `$${Math.round(value).toLocaleString('es-MX')} MXN`;
}

function showToast(message) {
  const banner = document.getElementById('toastBanner');
  const textEl = document.getElementById('toastText');
  if (!banner || !textEl) return;
  textEl.textContent = message;
  banner.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    banner.classList.remove('show');
  }, 2600);
}

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function closeMobileDrawer() {
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  if (mobileDrawer) {
    mobileDrawer.classList.remove('open');
  }
  if (mobileBtn) {
    mobileBtn.setAttribute('aria-expanded', 'false');
  }
}

function bindRouteLinks(root = document) {
  root.querySelectorAll('[data-route]').forEach(el => {
    if (el.dataset.routeBound === '1') return;
    el.dataset.routeBound = '1';
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const route = el.dataset.route;
      closeMobileDrawer();
      if (window.location.hash !== `#${route}`) {
        history.pushState(null, '', `#${route}`);
      }
      navigateToRoute(route);
    });
  });
}

function navigateToRoute(routeKey) {
  const validRoutes = [
    'inicio',
    'bess-residencial',
    'bess-comercial',
    'bess-industrial',
    'productos',
    'servicios',
    'proyectos',
    'calculadora',
    'cotizar'
  ];
  const target = validRoutes.includes(routeKey) ? routeKey : 'inicio';
  state.activeRoute = target;

  const mainContainer = document.getElementById('appMain');
  const pageModule = PAGE_REGISTRY[target];

  if (mainContainer && pageModule) {
    mainContainer.innerHTML = `<div id="view-${target}" class="spa-view active-view">${pageModule.render()}</div>`;
    bindRouteLinks(mainContainer);
    if (typeof pageModule.init === 'function') {
      pageModule.init();
    }
  }

  document.querySelectorAll('[data-route]').forEach(link => {
    link.classList.toggle('active', link.dataset.route === target);
  });

  const bessTrigger = document.querySelector('.nav-dropdown-trigger');
  if (bessTrigger) {
    bessTrigger.classList.toggle('active', target.startsWith('bess-'));
    bessTrigger.setAttribute('aria-expanded', 'false');
    if (document.activeElement === bessTrigger) {
      bessTrigger.blur();
    }
  }

  const bessDropdown = document.getElementById('bessDropdownItem');
  if (bessDropdown) {
    bessDropdown.classList.remove('is-open');
  }

  closeMobileDrawer();

  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}

function initBessDropdown() {
  const dropdown = document.getElementById('bessDropdownItem');
  if (!dropdown || dropdown.dataset.dropdownBound === '1') return;
  dropdown.dataset.dropdownBound = '1';

  const trigger = dropdown.querySelector('.nav-dropdown-trigger');
  const menu = dropdown.querySelector('.nav-dropdown-menu');

  const setOpen = (open, blurTrigger = false) => {
    dropdown.classList.toggle('is-open', open);
    if (trigger) {
      trigger.setAttribute('aria-expanded', String(open));
      if (blurTrigger && document.activeElement === trigger) {
        trigger.blur();
      }
    }
  };

  dropdown.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') {
      setOpen(true, false);
    }
  });

  dropdown.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse') {
      setOpen(false, true);
    }
  });

  if (trigger) {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = !dropdown.classList.contains('is-open');
      setOpen(willOpen, !willOpen);
    });
  }

  if (menu) {
    menu.addEventListener('click', () => {
      setOpen(false, true);
    }, true);
  }

  document.addEventListener('pointerdown', (e) => {
    if (!dropdown.contains(e.target)) {
      setOpen(false, true);
    }
  });
}

function initMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  if (!btn || !drawer || btn.dataset.menuBound === '1') return;
  btn.dataset.menuBound = '1';

  btn.setAttribute('aria-expanded', 'false');
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = drawer.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('pointerdown', (e) => {
    if (drawer.classList.contains('open') && !drawer.contains(e.target) && !btn.contains(e.target)) {
      closeMobileDrawer();
    }
  });
}

function addToCart(sku, name, price, qty = 1) {
  if (state.cart.has(sku)) {
    state.cart.get(sku).qty += qty;
  } else {
    state.cart.set(sku, { sku, name, price, qty });
  }
  updateCartUI();
  showToast(`Agregado: ${name}`);
}

function updateCartQuantity(sku, delta) {
  if (!state.cart.has(sku)) return;
  const item = state.cart.get(sku);
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart.delete(sku);
  }
  updateCartUI();
}

function getCartTotals() {
  let count = 0;
  let subtotal = 0;
  state.cart.forEach(item => {
    count += item.qty;
    subtotal += item.price * item.qty;
  });
  const iva = subtotal * 0.16;
  const total = subtotal + iva;
  return { count, subtotal, iva, total };
}

function updateCartUI() {
  const { count, subtotal,iva, total } = getCartTotals();
  document.querySelectorAll('#cartCountBadge, .js-cart-count').forEach(badge => {
    badge.textContent = count;
  });

  const drawerBody = document.getElementById('cartDrawerBody');
  if (drawerBody) {
    if (state.cart.size === 0) {
      drawerBody.innerHTML = `
        <div class="cart-empty-state">
          <i class="fa-solid fa-layer-group cart-empty-icon" aria-hidden="true"></i>
          <p class="cart-empty-text">Tu lista de cotización está vacía. Selecciona equipos en Productos, servicios o transfiere tu cálculo CFE.</p>
        </div>
      `;
    } else {
      drawerBody.innerHTML = Array.from(state.cart.values()).map(item => `
        <div class="cart-item-row">
          <div class="cart-item-top">
            <div>
              <span class="mono-code cart-item-sku">${item.sku}</span>
              <div class="cart-item-name">${item.name}</div>
            </div>
            <button type="button" data-remove-sku="${item.sku}" class="cart-remove-btn" aria-label="Eliminar partida">
              <i class="fa-solid fa-trash-can" aria-hidden="true"></i>
            </button>
          </div>
          <div class="cart-item-controls">
            <div class="qty-stepper">
              <button type="button" data-step-sku="${item.sku}" data-delta="-1" aria-label="Disminuir cantidad">-</button>
              <span>${item.qty}</span>
              <button type="button" data-step-sku="${item.sku}" data-delta="1" aria-label="Aumentar cantidad">+</button>
            </div>
            <span class="cart-item-subtotal">
              ${formatMXN(item.price * item.qty)}
            </span>
          </div>
        </div>
      `).join('');

      drawerBody.querySelectorAll('[data-step-sku]').forEach(btn => {
        btn.addEventListener('click', () => updateCartQuantity(btn.dataset.stepSku, Number(btn.dataset.delta)));
      });

      drawerBody.querySelectorAll('[data-remove-sku]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.cart.delete(btn.dataset.removeSku);
          updateCartUI();
        });
      });
    }
  }

  const drawerSub = document.getElementById('drawerSubtotal');
  const drawerIva = document.getElementById('drawerIva');
  const drawerTot = document.getElementById('drawerTotal');
  if (drawerSub) drawerSub.textContent = formatMXN(subtotal);
  if (drawerIva) drawerIva.textContent = formatMXN(iva);
  if (drawerTot) drawerTot.textContent = formatMXN(total);

  if (state.activeRoute === 'cotizar' && typeof renderQuotePageItems === 'function') {
    renderQuotePageItems();
  }
}

function initCartDrawer() {
  const drawer = document.getElementById('cartDrawer');
  const backdrop = document.getElementById('cartBackdrop');
  const openBtns = document.querySelectorAll('#openCartBtn, .js-open-cart');
  const closeBtn = document.getElementById('closeCartBtn');
  const quoteBtn = document.getElementById('proceedToQuoteBtn');
  if (!drawer || !backdrop || drawer.dataset.drawerBound === '1') return;
  drawer.dataset.drawerBound = '1';

  function openCart() {
    closeMobileDrawer();
    drawer.classList.add('open');
    backdrop.classList.add('open');
  }

  function closeCart() {
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
  }

  openBtns.forEach(btn => btn.addEventListener('click', openCart));
  if (closeBtn) closeBtn.addEventListener('click', closeCart);
  backdrop.addEventListener('click', closeCart);

  if (quoteBtn) {
    quoteBtn.addEventListener('click', () => {
      closeCart();
      history.pushState(null, '', '#cotizar');
      navigateToRoute('cotizar');
    });
  }

  updateCartUI();
}

function initModals() {
  const projectModalBackdrop = document.getElementById('projectModalBackdrop');
  const closeProjectBtn = document.getElementById('closeProjectModalBtn');
  if (closeProjectBtn && projectModalBackdrop && projectModalBackdrop.dataset.modalBound !== '1') {
    projectModalBackdrop.dataset.modalBound = '1';
    closeProjectBtn.addEventListener('click', () => projectModalBackdrop.classList.remove('open'));
    projectModalBackdrop.addEventListener('click', (e) => {
      if (e.target === projectModalBackdrop) projectModalBackdrop.classList.remove('open');
    });
  }

  const productModalBackdrop = document.getElementById('productModalBackdrop');
  const closeProductBtn = document.getElementById('closeProductModalBtn');
  if (closeProductBtn && productModalBackdrop && productModalBackdrop.dataset.modalBound !== '1') {
    productModalBackdrop.dataset.modalBound = '1';
    closeProductBtn.addEventListener('click', () => productModalBackdrop.classList.remove('open'));
    productModalBackdrop.addEventListener('click', (e) => {
      if (e.target === productModalBackdrop) productModalBackdrop.classList.remove('open');
    });
  }
}

function initPinnedHeaderScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar || navbar.dataset.scrollBound === '1') return;
  navbar.dataset.scrollBound = '1';

  const updateScrollState = () => {
    navbar.classList.toggle('is-scrolled', window.scrollY > 24);
    navbar.classList.toggle('is-gradient-200', window.scrollY > 200);
  };

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();
}


function initScrollTopPin() {
  const btn = document.getElementById('scrollTopPinBtn');
  if (!btn || btn.dataset.scrollPinBound === '1') return;
  btn.dataset.scrollPinBound = '1';

  const syncPinVisibility = () => {
    btn.classList.toggle('is-visible', window.scrollY > 320);
  };

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  });

  window.addEventListener('scroll', syncPinVisibility, { passive: true });
  syncPinVisibility();
}

function injectUniversalHeaderBgStyles() {
  if (document.getElementById('universalHeaderBgStyles')) return;
  const style = document.createElement('style');
  style.id = 'universalHeaderBgStyles';
  style.textContent = `
    header,
    .site-header,
    .navbar,
    .top-bar,
    .app-header {
      background: linear-gradient(160deg, rgba(18, 28, 34, 0.94) 0%, rgba(10, 15, 19, 0.96) 100%) !important;
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
    }
    header a,
    header button,
    .site-header a,
    .site-header button,
    .navbar a,
    .navbar button,
    .top-bar a,
    .top-bar button,
    .app-header a,
    .app-header button {
      color: #f8fafc;
    }
  `;
  document.head.appendChild(style);
}

function updateScrollHeaderBg() {
  const header = document.querySelector('header.navbar');
  if (!header) return;
  header.classList.toggle('is-scrolled-200', window.scrollY >= 200);
}

function initScrollHeaderBg() {
  updateScrollHeaderBg();
  window.addEventListener('scroll', updateScrollHeaderBg, { passive: true });
}

function initRouter() {
  bindRouteLinks(document);

  if (document.body.dataset.routerBound !== '1') {
    document.body.dataset.routerBound = '1';
    window.addEventListener('hashchange', () => {
      const hashRoute = window.location.hash.replace('#', '') || 'inicio';
      navigateToRoute(hashRoute);
    });
  }

  const initialHash = window.location.hash.replace('#', '') || 'inicio';
  navigateToRoute(initialHash);
}

window.addEventListener('DOMContentLoaded', () => {
  initPinnedHeaderScroll();
  initScrollHeaderBg();
  initMobileMenu();
  initBessDropdown();
  initCartDrawer();
  initModals();
  initScrollTopPin();
  initRouter();
});