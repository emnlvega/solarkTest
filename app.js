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

function bindRouteLinks(root = document) {
  root.querySelectorAll('[data-route]').forEach(el => {
    if (el.dataset.routeBound === '1') return;
    el.dataset.routeBound = '1';
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const route = el.dataset.route;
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
  }

  const bessDropdown = document.getElementById('bessDropdownItem');
  if (bessDropdown) {
    bessDropdown.classList.remove('is-open');
  }

  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileDrawer) {
    mobileDrawer.classList.remove('open');
  }

  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}

function initBessDropdown() {
  const dropdown = document.getElementById('bessDropdownItem');
  if (!dropdown) return;
  const trigger = dropdown.querySelector('.nav-dropdown-trigger');
  const menu = dropdown.querySelector('.nav-dropdown-menu');

  const setOpen = (open) => {
    dropdown.classList.toggle('is-open', open);
    if (trigger) {
      trigger.setAttribute('aria-expanded', String(open));
    }
  };

  dropdown.addEventListener('pointerenter', () => setOpen(true));
  dropdown.addEventListener('pointerleave', () => {
    setOpen(false);
    if (trigger && document.activeElement === trigger) {
      trigger.blur();
    }
  });

  if (menu) {
    menu.addEventListener('click', () => {
      setOpen(false);
      if (trigger) trigger.blur();
    });
  }
}

window.addEventListener('DOMContentLoaded', () => {
  initPinnedHeaderScroll();
  initMobileMenu();
  initBessDropdown();
  initCartDrawer();
  initModals();
  initRouter();
});

function initRouter() {
  bindRouteLinks(document);

  window.addEventListener('hashchange', () => {
    const hashRoute = window.location.hash.replace('#', '') || 'inicio';
    navigateToRoute(hashRoute);
  });

  const initialHash = window.location.hash.replace('#', '') || 'inicio';
  navigateToRoute(initialHash);
}

function initMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  if (!btn || !drawer) return;
  btn.addEventListener('click', () => {
    drawer.classList.toggle('open');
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
  const { count, subtotal, iva, total } = getCartTotals();
  const badge = document.getElementById('cartCountBadge');
  if (badge) badge.textContent = count;

  const drawerBody = document.getElementById('cartDrawerBody');
  if (drawerBody) {
    if (state.cart.size === 0) {
      drawerBody.innerHTML = `
        <div style="text-align: center; padding: 2.5rem 1rem; color: var(--text-muted);">
          <i class="fa-solid fa-layer-group" style="font-size: 1.75rem; color: var(--gold); margin-bottom: 0.9rem;" aria-hidden="true"></i>
          <p style="font-size: 0.88rem;">Tu lista de cotización está vacía. Selecciona equipos en Productos, servicios o transfiere tu cálculo CFE.</p>
        </div>
      `;
    } else {
      drawerBody.innerHTML = Array.from(state.cart.values()).map(item => `
        <div class="cart-item-row">
          <div class="cart-item-top">
            <div>
              <span class="mono-code" style="font-size: 0.72rem; color: var(--gold);">${item.sku}</span>
              <div style="font-weight: 600; font-size: 0.88rem;">${item.name}</div>
            </div>
            <button type="button" data-remove-sku="${item.sku}" style="background: none; border: none; color: var(--text-muted); cursor: pointer;" aria-label="Eliminar partida">
              <i class="fa-solid fa-trash-can" aria-hidden="true"></i>
            </button>
          </div>
          <div class="cart-item-controls">
            <div class="qty-stepper">
              <button type="button" data-step-sku="${item.sku}" data-delta="-1" aria-label="Disminuir cantidad">-</button>
              <span>${item.qty}</span>
              <button type="button" data-step-sku="${item.sku}" data-delta="1" aria-label="Aumentar cantidad">+</button>
            </div>
            <span style="font-size: 0.86rem; color: var(--gold-bright); font-weight: 600;">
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
  if (!drawer || !backdrop) return;

  function openCart() {
    drawer.classList.add('open');
    backdrop.classList.add('open');
  }

  function closeCart() {
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
  }

  document.getElementById('openCartBtn').addEventListener('click', openCart);
  document.getElementById('closeCartBtn').addEventListener('click', closeCart);
  backdrop.addEventListener('click', closeCart);

  document.getElementById('proceedToQuoteBtn').addEventListener('click', () => {
    closeCart();
    history.pushState(null, '', '#cotizar');
    navigateToRoute('cotizar');
  });

  updateCartUI();
}

function initModals() {
  const projectModalBackdrop = document.getElementById('projectModalBackdrop');
  const closeProjectBtn = document.getElementById('closeProjectModalBtn');
  if (closeProjectBtn && projectModalBackdrop) {
    closeProjectBtn.addEventListener('click', () => projectModalBackdrop.classList.remove('open'));
    projectModalBackdrop.addEventListener('click', (e) => {
      if (e.target === projectModalBackdrop) projectModalBackdrop.classList.remove('open');
    });
  }

  const productModalBackdrop = document.getElementById('productModalBackdrop');
  const closeProductBtn = document.getElementById('closeProductModalBtn');
  if (closeProductBtn && productModalBackdrop) {
    closeProductBtn.addEventListener('click', () => productModalBackdrop.classList.remove('open'));
    productModalBackdrop.addEventListener('click', (e) => {
      if (e.target === productModalBackdrop) productModalBackdrop.classList.remove('open');
    });
  }
}

function initPinnedHeaderScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const updateScrollState = () => {
    navbar.classList.toggle('is-scrolled', window.scrollY > 24);
  };

  window.addEventListener('scroll', updateScrollState, { passive: false });
  updateScrollState();
}

window.addEventListener('DOMContentLoaded', () => {
  initPinnedHeaderScroll();
  initMobileMenu();
  initCartDrawer();
  initModals();
  initRouter();
});
