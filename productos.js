(function () {
  const FALLBACK_PRODUCTS = [
    {
      sku: 'SLK-N620-PRO',
      category: 'paneles',
      badge: 'Panel Tier-1',
      stock: 'En stock',
      manufacturer: 'SOLARK, Serie Tier-1 TOPCon',
      title: 'Módulo Monocristalino N-Type 620W',
      desc: 'Celda TOPCon bifacial con doble vidrio templado antirreflejante para máxima producción en cubierta residencial e industrial.',
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80',
      imageAlt: 'Módulo fotovoltaico monocristalino sobre cubierta',
      primaryMetric: { icon: 'fa-solid fa-bolt', value: '620 Wp' },
      specs: [
        { k: 'Eficiencia', v: '22.8%' },
        { k: 'Potencia', v: '620 Wp' },
        { k: 'Garantía', v: '25 años' }
      ],
      datasheet: [
        ['Tecnología de celda', 'N-Type TOPCon Monocristalina Bifacial (132 medias celdas)'],
        ['Potencia nominal (STC)', '620 Wp (Tolerancia positiva 0 ~ +5W)'],
        ['Eficiencia del módulo', '22.8% / Bifacialidad 80% ± 5%'],
        ['Dimensiones y peso', '2382 × 1134 × 30 mm, 32.6 kg (Doble vidrio 2.0 mm)'],
        ['Temperatura operativa', '-40°C a +85°C, Coeficiente Pmax -0.29%/°C'],
        ['Grado de protección', 'IP68 caja de conexiones con 3 diodos bypass'],
        ['Certificaciones', 'IEC 61215, IEC 61730, UL 61730, FIDE y NOM-001-SEDE'],
        ['Garantía lineal', '12 años producto, 30 años potencia lineal (87.4% al año 30)']
      ],
      highlights: [
        'Degradación menor al 1% durante el primer año de operación.',
        'Resistencia certificada a carga de viento de 2400 Pa y granizo de 25 mm.',
        'Marco de aluminio anodizado negro de alta rigidez torsional.'
      ],
      compatibility: 'Compatible con inversores híbridos y de cadena de 1000V/1500V DC, así como microinversores de alta corriente de entrada (hasta 20A).',
      price: 4890,
      priceLabel: null
    }
  ];

  let catalogItems = FALLBACK_PRODUCTS.slice();

  function formatCatalogPrice(prod) {
    if (prod.priceLabel) return prod.priceLabel;
    if (typeof prod.price === 'number' && typeof formatMXN === 'function') {
      return formatMXN(prod.price);
    }
    if (typeof prod.price === 'number') {
      return `$${prod.price.toLocaleString('es-MX')} MXN`;
    }
    return 'POR COTIZAR';
  }

  function injectProductosStyles() {
    if (document.getElementById('prdIndustrialCatalogStyles')) return;
    const style = document.createElement('style');
    style.id = 'prdIndustrialCatalogStyles';
    style.textContent = `
      .prd-band {
        padding: 4.5rem 0;
        border-bottom: 1px solid var(--border);
      }
      .prd-band-light {
        background:
          radial-gradient(ellipse at 12% 10%, rgba(111, 158, 176, 0.24), transparent 55%),
          radial-gradient(ellipse at 88% 85%, rgba(212, 175, 55, 0.16), transparent 58%),
          linear-gradient(155deg, #f8fbfd 0%, #edf4f7 52%, #f7f4eb 100%);
        color: #0f172a;
      }
      .prd-band-light .prd-title {
        color: #0f172a;
      }
      .prd-band-light .prd-lead {
        color: #334155;
      }
      .prd-band-light .prd-kicker {
        color: #255263;
      }
      .prd-head {
        max-width: 740px;
        margin-bottom: 2rem;
      }
      .prd-kicker {
        display: inline-block;
        font-family: var(--font-mono);
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: #255263;
        margin-bottom: 0.6rem;
      }
      .prd-title {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: clamp(1.9rem, 3.6vw, 2.65rem);
        line-height: 1.06;
        letter-spacing: -0.01em;
        color: #0f172a;
        margin-bottom: 0.8rem;
      }
      .prd-lead {
        color: #334155;
        font-size: 0.98rem;
        line-height: 1.65;
        max-width: 64ch;
      }
      #productFilterTabs.filter-tabs {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin-bottom: 1.75rem;
      }
      #productFilterTabs .filter-tab {
        font-family: var(--font-mono);
        font-size: 0.74rem;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        padding: 0.55rem 0.95rem;
        border: 1px solid rgba(15, 23, 42, 0.18);
        background: #ffffff;
        color: #334155;
        cursor: pointer;
        transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
      }
      #productFilterTabs .filter-tab:hover:not(.active) {
        color: #0f172a;
        border-color: #255263;
        background: #edf4f7;
      }
      #productFilterTabs .filter-tab.active {
        background: linear-gradient(135deg, #255263 0%, #1b3d4a 100%);
        color: #ffffff;
        border-color: #255263;
      }
      #productsCatalogGrid.prd-ind-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 1.35rem;
      }
      .prd-ind-card {
        display: flex;
        flex-direction: column;
        background: linear-gradient(180deg, #ffffff 0%, #f4f8fa 100%);
        border: 1px solid rgba(15, 23, 42, 0.14);
        overflow: hidden;
        cursor: pointer;
        transition: transform 0.25s ease, border-color 0.25s ease;
      }
      .prd-ind-card:nth-child(3n + 1) {
        border-top: 3px solid #255263;
      }
      .prd-ind-card:nth-child(3n + 2) {
        border-top: 3px solid #b47d00;
      }
      .prd-ind-card:nth-child(3n) {
        border-top: 3px solid #9a6b00;
      }
      .prd-ind-card:hover {
        transform: translateY(-3px);
        border-color: #255263;
      }
      .prd-ind-card.hidden-card {
        display: none;
      }
      .prd-ind-media {
        position: relative;
        height: 165px;
        overflow: hidden;
        background: #edf4f7;
        border-bottom: 1px solid rgba(15, 23, 42, 0.12);
      }
      .prd-ind-media img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        transition: transform 0.5s ease;
      }
      .prd-ind-card:hover .prd-ind-media img {
        transform: scale(1.05);
      }
      .prd-media-scrim {
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.08) 0%, rgba(0, 0, 0, 0.68) 100%);
        pointer-events: none;
      }
      .prd-ind-body {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        flex: 1;
        padding: 1.15rem;
        gap: 1rem;
      }
      .prd-ind-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        margin-bottom: 0.55rem;
        padding-bottom: 0.5rem;
        border-bottom: 1px solid rgba(15, 23, 42, 0.12);
      }
      .prd-ind-tag {
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
        font-family: var(--font-mono);
        font-size: 0.68rem;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #255263;
      }
      .prd-ind-tag i {
        color: #9a6b00;
      }
      .prd-ind-sku {
        font-family: var(--font-mono);
        font-size: 0.66rem;
        color: #475569;
      }
      .prd-ind-title {
        font-family: var(--font-display);
        font-size: 1.12rem;
        font-weight: 700;
        color: #0f172a;
        margin-bottom: 0.35rem;
        line-height: 1.2;
      }
      .prd-ind-price {
        font-family: var(--font-mono);
        font-size: 1rem;
        font-weight: 700;
        color: #9a6b00;
        margin-bottom: 0.65rem;
      }
      .prd-ind-specs {
        list-style: none;
        padding: 0;
        margin: 0 0 0.65rem;
        display: flex;
        flex-direction: column;
        gap: 0.32rem;
      }
      .prd-ind-specs li {
        font-size: 0.82rem;
        color: #334155;
        padding-left: 0.85rem;
        position: relative;
        line-height: 1.38;
      }
      .prd-ind-specs li::before {
        content: '■';
        position: absolute;
        left: 0;
        top: 0.05rem;
        font-size: 0.55rem;
        color: #255263;
      }
      .prd-ind-desc {
        font-size: 0.82rem;
        color: #334155;
        line-height: 1.45;
      }
      .prd-mobile-metric {
        display: none;
      }
      .prd-ind-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        padding-top: 0.75rem;
        border-top: 1px solid rgba(15, 23, 42, 0.12);
      }
      .prd-ind-actions {
        display: flex;
        align-items: center;
        gap: 0.45rem;
      }
      .prd-ind-card .btn-spec-view {
        background: #ffffff;
        color: #0f172a;
        border: 1px solid rgba(15, 23, 42, 0.2);
      }
      .prd-ind-card .btn-spec-view:hover {
        border-color: #255263;
        color: #255263;
      }
      .prd-ind-card .btn-add-cart,
      .prd-ind-card .btn-add-cart span,
      .prd-ind-card .btn-add-cart i {
        color: #ffffff;
      }
      .prd-ind-card .btn-add-cart {
        background: linear-gradient(135deg, #255263 0%, #1b3d4a 100%);
        border: 1px solid rgba(37, 82, 99, 0.35);
      }
      .prd-ind-card .btn-add-cart:hover {
        background: linear-gradient(135deg, #b47d00 0%, #9a6b00 100%);
      }
      .prd-modal-media {
        position: relative;
        min-height: 195px;
        overflow: hidden;
        background: var(--bg-void);
        border: 1px solid var(--border);
      }
      .prd-modal-media img {
        width: 100%;
        height: 195px;
        object-fit: cover;
        display: block;
      }
      @media (max-width: 1024px) {
        #productsCatalogGrid.prd-ind-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      @media (max-width: 899px) {
        .bess-sub-hero .hero-content-layer {
          padding-left: 1.25rem;
          padding-right: 1.25rem;
        }
        .prd-band {
          padding: 3rem 0;
        }
        #productsCatalogGrid.prd-ind-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.75rem;
        }
        .prd-ind-media {
          height: 92px;
        }
        .prd-ind-body {
          padding: 0.65rem;
          gap: 0.55rem;
        }
        .prd-ind-top {
          flex-wrap: wrap;
          gap: 0.25rem;
        }
        .prd-ind-tag,
        .prd-ind-sku {
          font-size: 0.58rem;
        }
        .prd-ind-title {
          font-size: 0.88rem;
        }
        .prd-ind-price {
          font-size: 0.82rem;
          margin-bottom: 0.35rem;
        }
        .prd-ind-specs,
        .prd-ind-desc {
          display: none;
        }
        .prd-mobile-metric {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.24rem 0.45rem;
          background: #edf4f7;
          border: 1px solid rgba(37, 82, 99, 0.25);
          color: #9a6b00;
          font-family: var(--font-mono);
          font-size: 0.7rem;
          font-weight: 700;
        }
        .prd-ind-footer {
          flex-direction: column;
          align-items: stretch;
          gap: 0.4rem;
          padding-top: 0.45rem;
        }
        .prd-ind-actions {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 0.35rem;
        }
        .prd-ind-card .btn-spec-view,
        .prd-ind-card .btn-add-cart {
          padding: 0.38rem 0.42rem;
          font-size: 0.68rem;
          justify-content: center;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .prd-ind-media img,
        .prd-ind-card {
          transition: none;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function renderCatalogCard(prod) {
    const metric = prod.primaryMetric || { icon: 'fa-solid fa-bolt', value: prod.sku };
    const specList = (prod.specs || []).map((s) => `<li>${s.k}: ${s.v}</li>`).join('');
    const canAddToCart = typeof prod.price === 'number';

    return `
      <article class="prd-ind-card" data-category="${prod.category}" data-card-sku="${prod.sku}">
        <div class="prd-ind-media">
          <img src="${prod.image}" alt="${prod.imageAlt || prod.title}" loading="lazy">
          <div class="prd-media-scrim"></div>
          <span class="stock-pill"><span class="status-dot-static"></span>${prod.stock || 'Disponible'}</span>
        </div>
        <div class="prd-ind-body">
          <div>
            <div class="prd-ind-top">
              <span class="prd-ind-tag"><i class="${metric.icon}" aria-hidden="true"></i><span>${prod.badge}</span></span>
              <span class="prd-ind-sku">${prod.sku}</span>
            </div>
            <h3 class="prd-ind-title">${prod.title}</h3>
            <div class="prd-ind-price">${formatCatalogPrice(prod)}</div>
            <ul class="prd-ind-specs">${specList}</ul>
            <p class="prd-ind-desc">${prod.desc}</p>
            <div class="prd-mobile-metric">
              <i class="${metric.icon}" aria-hidden="true"></i>
              <span>${metric.value}</span>
            </div>
          </div>
          <div class="prd-ind-footer">
            <div class="prd-ind-actions" style="width: 100%; justify-content: space-between;">
              <button type="button" class="btn-spec-view" data-inspect-sku="${prod.sku}" title="Ver ficha técnica completa">
                <i class="fa-solid fa-file-lines" aria-hidden="true"></i>
                <span>Ficha</span>
              </button>
              ${
                canAddToCart
                  ? `<button type="button" class="btn-add-cart" data-prod-sku="${prod.sku}">
                      <i class="fa-solid fa-plus" aria-hidden="true"></i>
                      <span>Agregar</span>
                    </button>`
                  : `<a href="#cotizar" data-route="cotizar" class="btn-add-cart" data-quote-sku="${prod.sku}">
                      <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
                      <span>Cotizar</span>
                    </a>`
              }
            </div>
          </div>
        </div>
      </article>
    `;
  }

  async function loadProductosJson() {
    try {
      const response = await fetch('./productos.json', { cache: 'no-store' });
      if (!response.ok) return catalogItems;
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        catalogItems = data;
      }
    } catch (_) {
      return catalogItems;
    }
    return catalogItems;
  }

  window.SOLARK_CATALOG = {
    getAll() {
      return catalogItems.slice();
    },
    getKits() {
      return catalogItems.filter((item) => item.category === 'kits' && item.kitId);
    },
    getBySku(sku) {
      return catalogItems.find((item) => item.sku === sku) || null;
    },
    getByKitId(kitId) {
      return catalogItems.find((item) => item.kitId === kitId) || null;
    },
    load: loadProductosJson
  };

  registerPage('productos', {
    render() {
      injectProductosStyles();
      const featuredProd = catalogItems.find((p) => p.sku === 'SLK-KIT-8KWP') || catalogItems[0];
      return `
        <section class="monumental-hero bess-sub-hero">
          <img
            src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1800&q=80"
            alt="Catálogo de equipos fotovoltaicos y almacenamiento energético"
            class="bess-sub-hero-img"
          >
          <div class="bess-sub-hero-overlay bess-overlay-light"></div>

          <div class="container hero-content-layer">
            <div class="hero-main-row">
              <div>
                <h1 class="hero-title">Equipos, almacenamiento y kits</h1>
                <p class="hero-subtitle">
                  Inspecciona la ficha técnica de cada equipo o kit BESS y agrégalo a tu lista de cotización con subtotal e IVA del 16%.
                </p>
                <div class="hero-cta-row">
                  <button type="button" class="btn-primary" id="heroAddFeaturedProduct" data-sku="${featuredProd.sku}">
                    <i class="fa-solid fa-cart-plus"></i>
                    <span>Agregar kit 8.68 kWp</span>
                  </button>
                  <a href="#cotizar" data-route="cotizar" class="btn-secondary">
                    <i class="fa-solid fa-file-invoice-dollar"></i>
                    <span>Ir a cotizar</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="prd-band prd-band-light">
          <div class="container">
            <div class="prd-head">
              <span class="prd-kicker">Catálogo técnico</span>
              <h2 class="prd-title">Módulos, inversores, baterías y kits</h2>
              <p class="prd-lead">
                Filtra por categoría, revisa especificaciones completas o suma equipos al expediente con cálculo transparente de subtotal e IVA.
              </p>
            </div>

            <div class="filter-tabs" id="productFilterTabs" role="tablist">
              <button type="button" class="btn-primary active" data-filter="all">Todos</button>
              <button type="button" class="btn-primary" data-filter="paneles">Paneles Tier-1</button>
              <button type="button" class="btn-primary" data-filter="inversores">Inversores e híbridos</button>
              <button type="button" class="btn-primary" data-filter="baterias">Almacenamiento BESS</button>
              <button type="button" class="btn-primary" data-filter="kits">Estructuras y kits</button>
            </div>

            <div class="prd-ind-grid" id="productsCatalogGrid">
              ${catalogItems.map(renderCatalogCard).join('')}
            </div>
          </div>
        </section>
      `;
    },
    init() {
      const grid = document.getElementById('productsCatalogGrid');
      const productModalBackdrop = document.getElementById('productModalBackdrop');
      const productModalBody = document.getElementById('modalProductBody');

      function openProductModal(sku) {
        const product = catalogItems.find((p) => p.sku === sku);
        if (!product || !productModalBackdrop || !productModalBody) return;
        let modalQty = 1;
        const hasNumericPrice = typeof product.price === 'number';
        const priceDisplay = formatCatalogPrice(product);

        document.getElementById('modalProductTitle').textContent = product.title;
        productModalBody.innerHTML = `
          <div class="product-modal-grid">
            <div style="display: flex; flex-direction: column; gap: 1.25rem;">
              <div class="prd-modal-media">
                <img src="${product.image}" alt="${product.imageAlt || product.title}">
                <div class="prd-media-scrim"></div>
                <span class="hw-badge" style="position: absolute; top: 0.75rem; left: 0.75rem; z-index: 2;">${product.badge}</span>
                <span class="stock-pill" style="z-index: 2;">${product.stock || 'Disponible'}</span>
              </div>

              <div>
                <div class="summary-section-head">
                  <span>Identificación</span>
                  <span class="mono-code">${product.sku}</span>
                </div>
                <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 0.45rem;">${product.manufacturer || ''}</p>
                <p style="font-size: 0.88rem; color: var(--text-main);">${product.desc}</p>
              </div>

              <div>
                <div class="summary-section-head"><span>Destacados de ingeniería</span></div>
                <ul class="service-checklist" style="padding-top: 0.6rem; margin-bottom: 0;">
                  ${(product.highlights || []).map((item) => `<li><i class="fa-solid fa-circle" aria-hidden="true"></i><span>${item}</span></li>`).join('')}
                </ul>
              </div>
            </div>

            <div>
              <table class="datasheet-table">
                <tbody>
                  ${(product.datasheet || []).map((row) => `
                    <tr>
                      <td>${row[0]}</td>
                      <td>${row[1]}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>

              <div style="margin-bottom: 1.25rem; border-top: 1px solid var(--border); padding-top: 0.9rem;">
                <div class="summary-section-head"><span>Compatibilidad de sistema</span></div>
                <p style="font-size: 0.86rem; color: var(--text-muted);">${product.compatibility || ''}</p>
              </div>

              <div style="background: var(--bg-void); border: 1px solid var(--border-strong); padding: 1.15rem; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem;">
                <div>
                  <span style="font-size: 0.76rem; color: var(--text-muted); display: block;">${hasNumericPrice ? 'Precio unitario' : 'Esquema de cotización'}</span>
                  <strong class="panel-title" style="color: var(--gold-bright);">${priceDisplay}</strong>
                </div>

                ${
                  hasNumericPrice
                    ? `<div style="display: flex; align-items: center; gap: 0.75rem;">
                        <div class="qty-stepper">
                          <button type="button" id="modalQtyMinus" aria-label="Disminuir cantidad">-</button>
                          <span id="modalQtyValue">1</span>
                          <button type="button" id="modalQtyPlus" aria-label="Aumentar cantidad">+</button>
                        </div>
                        <button type="button" id="modalAddProductBtn" class="btn-primary">
                          <span>Agregar al expediente</span>
                        </button>
                      </div>`
                    : `<a href="#cotizar" data-route="cotizar" id="modalQuoteProductLink" class="btn-primary">
                        <span>Solicitar dimensionamiento</span>
                      </a>`
                }
              </div>
            </div>
          </div>
        `;

        if (hasNumericPrice) {
          const qtyValEl = document.getElementById('modalQtyValue');
          document.getElementById('modalQtyMinus').addEventListener('click', () => {
            modalQty = Math.max(1, modalQty - 1);
            qtyValEl.textContent = modalQty;
          });
          document.getElementById('modalQtyPlus').addEventListener('click', () => {
            modalQty += 1;
            qtyValEl.textContent = modalQty;
          });
          document.getElementById('modalAddProductBtn').addEventListener('click', () => {
            if (typeof addToCart === 'function') {
              addToCart(product.sku, product.title, product.price, modalQty);
            }
            productModalBackdrop.classList.remove('open');
          });
        } else {
          const quoteLink = document.getElementById('modalQuoteProductLink');
          if (quoteLink) {
            quoteLink.addEventListener('click', () => {
              productModalBackdrop.classList.remove('open');
            });
          }
        }

        productModalBackdrop.classList.add('open');
      }

      function bindCatalogEvents() {
        if (!grid) return;

        grid.querySelectorAll('.prd-ind-card').forEach((card) => {
          card.addEventListener('click', (e) => {
            if (e.target.closest('[data-prod-sku], [data-quote-sku]')) return;
            openProductModal(card.dataset.cardSku);
          });
        });

        grid.querySelectorAll('[data-inspect-sku]').forEach((btn) => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            openProductModal(btn.dataset.inspectSku);
          });
        });

        grid.querySelectorAll('[data-prod-sku]').forEach((btn) => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const product = catalogItems.find((p) => p.sku === btn.dataset.prodSku);
            if (product && typeof product.price === 'number' && typeof addToCart === 'function') {
              addToCart(product.sku, product.title, product.price, 1);
            }
          });
        });
      }

      const heroAddBtn = document.getElementById('heroAddFeaturedProduct');
      if (heroAddBtn) {
        heroAddBtn.addEventListener('click', () => {
          const product = catalogItems.find((p) => p.sku === heroAddBtn.dataset.sku) || catalogItems[0];
          if (product && typeof product.price === 'number' && typeof addToCart === 'function') {
            addToCart(product.sku, product.title, product.price, 1);
          }
        });
      }

      const tabs = document.querySelectorAll('#productFilterTabs .btn-primary');
      tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          tabs.forEach((t) => t.classList.remove('active'));
          tab.classList.add('active');
          const filter = tab.dataset.filter;
          if (!grid) return;
          grid.querySelectorAll('.prd-ind-card').forEach((card) => {
            card.classList.toggle('hidden-card', filter !== 'all' && card.dataset.category !== filter);
          });
        });
      });

      bindCatalogEvents();

      loadProductosJson().then((items) => {
        if (!grid) return;
        const activeFilter = document.querySelector('#productFilterTabs .filter-tab.active')?.dataset.filter || 'all';
        grid.innerHTML = items.map(renderCatalogCard).join('');
        grid.querySelectorAll('.prd-ind-card').forEach((card) => {
          card.classList.toggle('hidden-card', activeFilter !== 'all' && card.dataset.category !== activeFilter);
        });
        bindCatalogEvents();
      });
    }
  });
})();