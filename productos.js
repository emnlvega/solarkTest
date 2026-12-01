(function () {
  const PRODUCTS_DATA = [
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
      price: 4890
    },
    {
      sku: 'SLK-BLK-550',
      category: 'paneles',
      badge: 'Full-Black',
      stock: 'En stock',
      manufacturer: 'SOLARK, Línea arquitectónica Obsidian',
      title: 'Panel Arquitectónico Full-Black 550W',
      desc: 'Acabado negro mate uniforme diseñado para residencias donde se prioriza integración arquitectónica y estética limpia.',
      image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=80',
      imageAlt: 'Panel solar arquitectónico en cubierta residencial',
      primaryMetric: { icon: 'fa-solid fa-solar-panel', value: '550 Wp' },
      specs: [
        { k: 'Eficiencia', v: '22.3%' },
        { k: 'Potencia', v: '550 Wp' },
        { k: 'Acabado', v: 'Mate' }
      ],
      datasheet: [
        ['Tecnología de celda', 'Monocristalina N-Type Full-Black (144 medias celdas)'],
        ['Potencia nominal (STC)', '550 Wp'],
        ['Eficiencia del módulo', '22.3% con recubrimiento antirreflejante AR'],
        ['Dimensiones y peso', '2278 × 1134 × 30 mm, 27.8 kg'],
        ['Temperatura operativa', '-40°C a +85°C, Coeficiente Pmax -0.30%/°C'],
        ['Grado de protección', 'IP68 sellado hermético con conectores MC4 EVO2'],
        ['Certificaciones', 'IEC 61215, IEC 61730, NOM-001-SEDE'],
        ['Garantía lineal', '15 años producto, 25 años potencia lineal']
      ],
      highlights: [
        'Backsheet y busbars oscurecidos para una superficie monolítica continua.',
        'Respuesta espectral estable en condiciones de baja irradiación matutina.',
        'Compatible con sistemas de montaje coplanar oculto.'
      ],
      compatibility: 'Ideal para cubiertas inclinadas residenciales y pérgolas arquitectónicas con microinversores o inversores híbridos.',
      price: 4620
    },
    {
      sku: 'SLK-HYB-12K',
      category: 'inversores',
      badge: 'Inversor híbrido',
      stock: 'En stock',
      manufacturer: 'SOLARK, Electrónica de potencia híbrida',
      title: 'Inversor Híbrido 12 kW Dual MPPT',
      desc: 'Operación interconectada y con respaldo en batería, conmutación rápida y monitoreo remoto continuo.',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80',
      imageAlt: 'Equipo de electrónica de potencia e inversión solar',
      primaryMetric: { icon: 'fa-solid fa-microchip', value: '12 kW' },
      specs: [
        { k: 'Eficiencia', v: '98.4%' },
        { k: 'MPPT', v: 'Dual 26A' },
        { k: 'Protección', v: 'IP65' }
      ],
      datasheet: [
        ['Potencia nominal AC', '12,000 W (Bifásico 120/240V o Trifásico 208/220V)'],
        ['Máxima entrada fotovoltaica', '15,600 Wp DC, 2 Seguidores MPPT independientes'],
        ['Eficiencia máxima', '98.4%, Eficiencia MPPT 99.9%'],
        ['Tiempo de transferencia', '< 10 ms (Grado UPS para cargas críticas)'],
        ['Dimensiones y peso', '460 × 680 × 220 mm, 34.5 kg'],
        ['Grado de protección', 'IP65 interior / exterior con disipación térmica'],
        ['Certificaciones', 'UL 1741 SA/SB, IEEE 1547, Interconexión CFE'],
        ['Garantía de fábrica', '10 años estándar']
      ],
      highlights: [
        'Opera con o sin banco de baterías e integra generador de respaldo.',
        'Gestión horaria programable para optimización de tarifas CFE.',
        'Telemetría en tiempo real vía Wi-Fi, RS485 y CAN.'
      ],
      compatibility: 'Compatible con baterías LiFePO4 de bajo y alto voltaje (48V / HV) y arreglos de paneles de hasta 650W por unidad.',
      price: 38500
    },
    {
      sku: 'SLK-MIC-2000',
      category: 'inversores',
      badge: 'Microinversor',
      stock: 'En stock',
      manufacturer: 'SOLARK, Electrónica a nivel módulo',
      title: 'Microinversor Quad MPPT 2000W',
      desc: 'Seguimiento independiente por módulo para cubiertas con distintas orientaciones o sombras parciales.',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80',
      imageAlt: 'Módulo de conversión y control fotovoltaico',
      primaryMetric: { icon: 'fa-solid fa-plug-circle-bolt', value: '2000W' },
      specs: [
        { k: 'Canales', v: '4 MPPT' },
        { k: 'Protección', v: 'IP67' },
        { k: 'Garantía', v: '25 años' }
      ],
      datasheet: [
        ['Potencia nominal salida', '2,000 VA (4 entradas independientes de hasta 670W c/u)'],
        ['Rango voltaje MPPT', '16V – 60V DC, Corriente máx. 20A por canal'],
        ['Eficiencia CEC', '96.7%'],
        ['Dimensiones y peso', '331 × 218 × 36.6 mm, 4.7 kg'],
        ['Temperatura operativa', '-40°C a +65°C'],
        ['Grado de protección', 'IP67 encapsulado contra humedad y polvo extremo'],
        ['Certificaciones', 'UL 1741, NEC 2020 Rapid Shutdown integrado'],
        ['Garantía de fábrica', '25 años']
      ],
      highlights: [
        'Elimina el punto único de falla al operar cada panel de forma autónoma.',
        'Cumple nativamente con apagado rápido (Rapid Shutdown) de seguridad eléctrica.',
        'Monitoreo individual panel por panel en plataforma móvil y web.'
      ],
      compatibility: 'Diseñado para módulos de 450W a 670W en redes monofásicas 127V o bifásicas 220/240V.',
      price: 7650
    },
    {
      sku: 'SLK-LFP-15KWH',
      category: 'baterias',
      badge: 'BESS LiFePO4',
      stock: 'En stock',
      manufacturer: 'SOLARK, Almacenamiento LiFePO4',
      title: 'Batería Modular LiFePO4 15.3 kWh',
      desc: 'Almacenamiento de fosfato de hierro y litio con gestión térmica y BMS integrado para respaldo de cargas.',
      image: 'https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&w=900&q=80',
      imageAlt: 'Gabinete modular de almacenamiento energético LiFePO4',
      primaryMetric: { icon: 'fa-solid fa-battery-full', value: '15.3 kWh' },
      specs: [
        { k: 'Ciclos', v: '8,000+' },
        { k: 'Profundidad', v: '95% DoD' },
        { k: 'Garantía', v: '10 años' }
      ],
      datasheet: [
        ['Química de celda', 'LiFePO4 (Fosfato de Hierro y Litio grado automotriz)'],
        ['Capacidad energética', '15.36 kWh nominales (14.59 kWh útiles al 95% DoD)'],
        ['Voltaje nominal', '51.2 V DC (Escalable en paralelo hasta 15 unidades)'],
        ['Ciclos de vida útil', '> 8,000 ciclos al 80% de retención de capacidad'],
        ['Dimensiones y peso', '580 × 760 × 195 mm, 128 kg (Montaje piso o muro)'],
        ['Grado de protección', 'IP65 con interruptor termomagnético integrado'],
        ['Certificaciones', 'UN38.3, UL 1973, UL 9540A, IEC 62619'],
        ['Garantía de fábrica', '10 años']
      ],
      highlights: [
        'Química térmicamente estable sin riesgo de embalamiento térmico.',
        'BMS inteligente con balanceo activo de celdas y protección contra sobrecorriente.',
        'Adecuada para respaldo residencial completo y recorte de picos de demanda.'
      ],
      compatibility: 'Comunicación directa CAN/RS485 con inversores híbridos SOLARK y principales marcas híbridas del mercado.',
      price: 64900
    },
    {
      sku: 'SLK-KIT-8KWP',
      category: 'kits',
      badge: 'Kit completo',
      stock: 'Disponible',
      manufacturer: 'SOLARK, Paquete integral pre-ingenierizado',
      title: 'Kit Residencial 8.68 kWp + Estructura',
      desc: '14 módulos N-Type 620W, inversor híbrido, rieles de aluminio anodizado, tornillería y protecciones DC/AC.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
      imageAlt: 'Sistema fotovoltaico residencial pre-ingenierizado',
      primaryMetric: { icon: 'fa-solid fa-layer-group', value: '8.68 kWp' },
      specs: [
        { k: 'Potencia', v: '8.68 kWp' },
        { k: 'Módulos', v: '14× 620W' },
        { k: 'Estructura', v: 'Aluminio' }
      ],
      datasheet: [
        ['Generación estimada', '1,250 – 1,520 kWh mensuales (según irradiación local)'],
        ['Módulos incluidos', '14 × Módulo Monocristalino N-Type 620W Tier-1'],
        ['Inversor incluido', '1 × Inversor Híbrido 10 kW Dual MPPT con monitoreo'],
        ['Sistema de montaje', 'Rieles aluminio 6005-T5 anodizado + tornillería inox 304'],
        ['Protecciones eléctricas', 'Gabinete IP65 con supresores SPD Tipo II y fusibles DC/AC'],
        ['Cableado fotovoltaico', '100 m cable solar calibre 10 AWG doble aislamiento UV'],
        ['Cumplimiento normativo', 'Diseñado conforme a NOM-001-SEDE-2012'],
        ['Garantía integral', '25 años en módulos, 10 años en inversor y estructura']
      ],
      highlights: [
        'Paquete pre-ingenierizado listo para reducir recibos CFE en tarifa DAC o 1F.',
        'Incluye memoria de cálculo básica y diagrama unifilar para trámite CFE.',
        'Preparado para agregar banco de baterías LiFePO4 en cualquier momento.'
      ],
      compatibility: 'Apto para losa de concreto plana o inclinada; incluye anclajes químicos y selladores poliuretánicos.',
      price: 168900
    }
  ];

  function injectProductosStyles() {
    if (document.getElementById('prdVariedStyles')) return;
    const style = document.createElement('style');
    style.id = 'prdVariedStyles';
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
      .prd-band-light .filter-tab {
        color: #334155;
        background: linear-gradient(180deg, #ffffff 0%, #eef4f7 100%);
        border-color: rgba(15, 23, 42, 0.18);
      }
      .prd-band-light .filter-tab:hover:not(.active) {
        background: #e2eef3;
        color: #0f172a;
      }
      .prd-band-light .filter-tab.active {
        background: linear-gradient(135deg, #255263 0%, #1b3d4a 100%);
        color: #ffffff;
        border-color: #255263;
      }
      .prd-band-elevated {
        background:
          radial-gradient(ellipse at top right, var(--gold-dim), transparent 64%),
          linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-surface) 100%);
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
        color: var(--grid-teal);
        margin-bottom: 0.6rem;
      }
      .prd-title {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: clamp(1.9rem, 3.6vw, 2.65rem);
        line-height: 1.06;
        letter-spacing: -0.01em;
        color: var(--text-main);
        margin-bottom: 0.8rem;
      }
      .prd-lead {
        color: var(--text-muted);
        font-size: 0.98rem;
        line-height: 1.65;
        max-width: 64ch;
      }

      .prd-media-box {
        position: relative;
        height: 155px;
        overflow: hidden;
        background: var(--bg-void);
      }
      .prd-media-box img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        transition: transform 0.55s cubic-bezier(0.2, 0.7, 0.2, 1);
      }
      .hw-card:hover .prd-media-box img {
        transform: scale(1.06);
      }
      .monumental-hero.bess-sub-hero .hero-content-layer { padding-left: 1.25rem; padding-right: 1.25rem; }
      .prd-media-scrim {
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.72) 100%);
        pointer-events: none;
      }

      .prd-mobile-metric {
        display: none;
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

      @media (max-width: 899px) {
        .bess-sub-hero .hero-content-layer {
          padding-left: 1.25rem;
          padding-right: 1.25rem;
        }
        .prd-band {
          padding: 3rem 0;
        }
        #productsCatalogGrid.hardware-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.75rem;
        }
        #productsCatalogGrid .hw-card {
          min-width: 0;
        }
        #productsCatalogGrid .hw-card-top {
          padding: 0.5rem 0.6rem;
          gap: 0.35rem;
          flex-wrap: wrap;
        }
        #productsCatalogGrid .hw-badge,
        #productsCatalogGrid .hw-sku {
          font-size: 0.6rem;
        }
        .prd-media-box {
          height: 86px;
        }
        #productsCatalogGrid .stock-pill {
          font-size: 0.58rem;
          padding: 0.16rem 0.38rem;
        }
        #productsCatalogGrid .hw-body {
          padding: 0.65rem;
          gap: 0.55rem;
        }
        #productsCatalogGrid .hw-title {
          font-size: 0.9rem;
          line-height: 1.15;
        }
        #productsCatalogGrid .hw-desc,
        #productsCatalogGrid .hw-specs {
          display: none;
        }
        .prd-mobile-metric {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          margin-top: 0.45rem;
          padding: 0.28rem 0.5rem;
          background: var(--bg-void);
          border: 1px solid var(--border-teal);
          color: var(--gold-bright);
          font-family: var(--font-mono);
          font-size: 0.74rem;
          font-weight: 700;
        }
        .prd-mobile-metric i {
          color: var(--grid-teal);
          font-size: 0.72rem;
        }
        #productsCatalogGrid .hw-footer {
          flex-direction: column;
          align-items: stretch;
          gap: 0.45rem;
          padding-top: 0.5rem;
        }
        #productsCatalogGrid .hw-price span {
          font-size: 0.9rem;
        }
        #productsCatalogGrid .hw-card-actions {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 0.35rem;
        }
        #productsCatalogGrid .btn-spec-view,
        #productsCatalogGrid .btn-add-cart {
          padding: 0.4rem 0.45rem;
          font-size: 0.7rem;
          justify-content: center;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .prd-media-box img { transition: none; }
      }
    `;
    document.head.appendChild(style);
  }

  registerPage('productos', {
    render() {
      injectProductosStyles();
      const featuredProd = PRODUCTS_DATA.find(p => p.sku === 'SLK-KIT-8KWP') || PRODUCTS_DATA[0];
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
                  Inspecciona la ficha técnica de cada equipo o agrégalo directamente a tu lista de cotización con subtotal e IVA del 16%.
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
              <h2 class="prd-title">Módulos, inversores y baterías</h2>
              <p class="prd-lead">
                Filtra por categoría, revisa especificaciones completas o suma equipos al expediente con cálculo transparente de subtotal e IVA.
              </p>
            </div>

            <div class="filter-tabs" id="productFilterTabs" role="tablist">
              <button type="button" class="filter-tab active" data-filter="all">Todos</button>
              <button type="button" class="filter-tab" data-filter="paneles">Paneles Tier-1</button>
              <button type="button" class="filter-tab" data-filter="inversores">Inversores e híbridos</button>
              <button type="button" class="filter-tab" data-filter="baterias">Almacenamiento BESS</button>
              <button type="button" class="filter-tab" data-filter="kits">Estructuras y kits</button>
            </div>

            <div class="hardware-grid" id="productsCatalogGrid">
              ${PRODUCTS_DATA.map(prod => `
                <article class="hw-card" data-category="${prod.category}" data-card-sku="${prod.sku}">
                  <div class="hw-card-top">
                    <span class="hw-badge ${prod.category === 'baterias' ? 'hw-badge-teal' : ''}">${prod.badge}</span>
                    <span class="hw-sku">${prod.sku}</span>
                  </div>
                  <div class="prd-media-box">
                    <img src="${prod.image}" alt="${prod.imageAlt}">
                    <div class="prd-media-scrim"></div>
                    <span class="stock-pill"><span class="status-dot-static"></span>${prod.stock}</span>
                  </div>
                  <div class="hw-body">
                    <div>
                      <h3 class="hw-title">${prod.title}</h3>
                      <p class="hw-desc">${prod.desc}</p>
                      <div class="prd-mobile-metric">
                        <i class="${prod.primaryMetric.icon}" aria-hidden="true"></i>
                        <span>${prod.primaryMetric.value}</span>
                      </div>
                      <div class="hw-specs">
                        ${prod.specs.map(s => `
                          <div class="spec-item">
                            <span class="spec-k">${s.k}</span>
                            <span class="spec-v">${s.v}</span>
                          </div>
                        `).join('')}
                      </div>
                    </div>
                    <div class="hw-footer">
                      <div class="hw-price">
                        <small>Precio MXN</small>
                        <span>${formatMXN(prod.price)}</span>
                      </div>
                      <div class="hw-card-actions">
                        <button type="button" class="btn-spec-view" data-inspect-sku="${prod.sku}" title="Ver ficha técnica completa">
                          <i class="fa-solid fa-file-lines" aria-hidden="true"></i>
                          <span>Ficha</span>
                        </button>
                        <button type="button" class="btn-add-cart" data-prod-sku="${prod.sku}">
                          <i class="fa-solid fa-plus" aria-hidden="true"></i>
                          <span>Agregar</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              `).join('')}
            </div>
          </div>
        </section>
      `;
    },
    init() {
      const grid = document.getElementById('productsCatalogGrid');
      const productModalBackdrop = document.getElementById('productModalBackdrop');
      const productModalBody = document.getElementById('modalProductBody');

      const heroAddBtn = document.getElementById('heroAddFeaturedProduct');
      if (heroAddBtn) {
        heroAddBtn.addEventListener('click', () => {
          const product = PRODUCTS_DATA.find(p => p.sku === heroAddBtn.dataset.sku) || PRODUCTS_DATA[0];
          if (product && typeof addToCart === 'function') {
            addToCart(product.sku, product.title, product.price, 1);
          }
        });
      }

      function openProductModal(sku) {
        const product = PRODUCTS_DATA.find(p => p.sku === sku);
        if (!product) return;
        let modalQty = 1;

        document.getElementById('modalProductTitle').textContent = product.title;
        productModalBody.innerHTML = `
          <div class="product-modal-grid">
            <div style="display: flex; flex-direction: column; gap: 1.25rem;">
              <div class="prd-modal-media">
                <img src="${product.image}" alt="${product.imageAlt}">
                <div class="prd-media-scrim"></div>
                <span class="hw-badge" style="position: absolute; top: 0.75rem; left: 0.75rem; z-index: 2;">${product.badge}</span>
                <span class="stock-pill" style="z-index: 2;">${product.stock}</span>
              </div>

              <div>
                <div class="summary-section-head">
                  <span>Identificación</span>
                  <span class="mono-code">${product.sku}</span>
                </div>
                <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 0.45rem;">${product.manufacturer}</p>
                <p style="font-size: 0.88rem; color: var(--text-main);">${product.desc}</p>
              </div>

              <div>
                <div class="summary-section-head"><span>Destacados de ingeniería</span></div>
                <ul class="service-checklist" style="padding-top: 0.6rem; margin-bottom: 0;">
                  ${product.highlights.map(item => `<li><i class="fa-solid fa-circle" aria-hidden="true"></i><span>${item}</span></li>`).join('')}
                </ul>
              </div>
            </div>

            <div>
              <table class="datasheet-table">
                <tbody>
                  ${product.datasheet.map(row => `
                    <tr>
                      <td>${row[0]}</td>
                      <td>${row[1]}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>

              <div style="margin-bottom: 1.25rem; border-top: 1px solid var(--border); padding-top: 0.9rem;">
                <div class="summary-section-head"><span>Compatibilidad de sistema</span></div>
                <p style="font-size: 0.86rem; color: var(--text-muted);">${product.compatibility}</p>
              </div>

              <div style="background: var(--bg-void); border: 1px solid var(--border-strong); padding: 1.15rem; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem;">
                <div>
                  <span style="font-size: 0.76rem; color: var(--text-muted); display: block;">Precio unitario</span>
                  <strong class="panel-title" style="color: var(--gold-bright);">${formatMXN(product.price)}</strong>
                </div>

                <div style="display: flex; align-items: center; gap: 0.75rem;">
                  <div class="qty-stepper">
                    <button type="button" id="modalQtyMinus" aria-label="Disminuir cantidad">-</button>
                    <span id="modalQtyValue">1</span>
                    <button type="button" id="modalQtyPlus" aria-label="Aumentar cantidad">+</button>
                  </div>
                  <button type="button" id="modalAddProductBtn" class="btn-primary">
                    <span>Agregar al expediente</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        `;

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
          addToCart(product.sku, product.title, product.price, modalQty);
          productModalBackdrop.classList.remove('open');
        });

        productModalBackdrop.classList.add('open');
      }

      grid.querySelectorAll('.hw-card').forEach(card => {
        card.addEventListener('click', (e) => {
          if (e.target.closest('[data-prod-sku]')) return;
          openProductModal(card.dataset.cardSku);
        });
      });

      grid.querySelectorAll('[data-inspect-sku]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          openProductModal(btn.dataset.inspectSku);
        });
      });

      grid.querySelectorAll('[data-prod-sku]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const product = PRODUCTS_DATA.find(p => p.sku === btn.dataset.prodSku);
          if (product) addToCart(product.sku, product.title, product.price, 1);
        });
      });

      const tabs = document.querySelectorAll('#productFilterTabs .filter-tab');
      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          tabs.forEach(t => t.classList.remove('active'));
          tab.classList.add('active');
          const filter = tab.dataset.filter;
          grid.querySelectorAll('.hw-card').forEach(card => {
            card.classList.toggle('hidden-card', filter !== 'all' && card.dataset.category !== filter);
          });
        });
      });
    }
  });
})();