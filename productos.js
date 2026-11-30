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
      svg: `
        <svg width="215" height="122" viewBox="0 0 215 122" fill="none">
          <rect x="22" y="12" width="171" height="98" fill="var(--bg-void)" stroke="var(--gold)" stroke-width="1.5" />
          <line x1="79" y1="12" x2="79" y2="110" stroke="var(--border-strong)" stroke-width="1" />
          <line x1="136" y1="12" x2="136" y2="110" stroke="var(--border-strong)" stroke-width="1" />
          <line x1="22" y1="45" x2="193" y2="45" stroke="var(--border)" stroke-width="1" />
          <line x1="22" y1="77" x2="193" y2="77" stroke="var(--border)" stroke-width="1" />
        </svg>
      `
    },
    {
      sku: 'SLK-BLK-550',
      category: 'paneles',
      badge: 'Full-Black',
      stock: 'En stock',
      manufacturer: 'SOLARK, Línea arquitectónica Obsidian',
      title: 'Panel Arquitectónico Full-Black 550W',
      desc: 'Acabado negro mate uniforme diseñado para residencias donde se prioriza integración arquitectónica y estética limpia.',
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
      price: 4620,
      svg: `
        <svg width="215" height="122" viewBox="0 0 215 122" fill="none">
          <rect x="28" y="14" width="159" height="94" fill="var(--bg-elevated)" stroke="var(--gold-bright)" stroke-width="1.5" />
          <polygon points="28,14 114,14 70,108 28,108" fill="var(--gold-dim)" />
        </svg>
      `
    },
    {
      sku: 'SLK-HYB-12K',
      category: 'inversores',
      badge: 'Inversor híbrido',
      stock: 'En stock',
      manufacturer: 'SOLARK, Electrónica de potencia híbrida',
      title: 'Inversor Híbrido 12 kW Dual MPPT',
      desc: 'Operación interconectada y con respaldo en batería, conmutación rápida y monitoreo remoto continuo.',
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
      price: 38500,
      svg: `
        <svg width="215" height="122" viewBox="0 0 215 122" fill="none">
          <rect x="60" y="12" width="95" height="98" fill="var(--bg-void)" stroke="var(--gold)" stroke-width="1.5" />
          <rect x="76" y="26" width="63" height="34" stroke="var(--grid-teal)" stroke-width="1.2" />
          <path d="M84 45 Q 95 33, 107.5 45 T 131 45" stroke="var(--gold-bright)" stroke-width="1.5" fill="none" />
          <circle cx="88" cy="84" r="4" fill="var(--gold)" />
          <circle cx="107.5" cy="84" r="4" fill="var(--gold-bright)" />
          <circle cx="127" cy="84" r="4" stroke="var(--grid-teal)" stroke-width="1.2" />
        </svg>
      `
    },
    {
      sku: 'SLK-MIC-2000',
      category: 'inversores',
      badge: 'Microinversor',
      stock: 'En stock',
      manufacturer: 'SOLARK, Electrónica a nivel módulo',
      title: 'Microinversor Quad MPPT 2000W',
      desc: 'Seguimiento independiente por módulo para cubiertas con distintas orientaciones o sombras parciales.',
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
      price: 7650,
      svg: `
        <svg width="215" height="122" viewBox="0 0 215 122" fill="none">
          <rect x="44" y="34" width="127" height="54" fill="var(--bg-void)" stroke="var(--gold)" stroke-width="1.5" />
          <line x1="20" y1="48" x2="44" y2="48" stroke="var(--gold-bright)" stroke-width="1.5" />
          <line x1="20" y1="74" x2="44" y2="74" stroke="var(--gold-bright)" stroke-width="1.5" />
          <line x1="171" y1="61" x2="195" y2="61" stroke="var(--grid-teal)" stroke-width="2" />
        </svg>
      `
    },
    {
      sku: 'SLK-LFP-15KWH',
      category: 'baterias',
      badge: 'BESS LiFePO4',
      stock: 'En stock',
      manufacturer: 'SOLARK, Almacenamiento LiFePO4',
      title: 'Batería Modular LiFePO4 15.3 kWh',
      desc: 'Almacenamiento de fosfato de hierro y litio con gestión térmica y BMS integrado para respaldo de cargas.',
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
      price: 64900,
      svg: `
        <svg width="215" height="122" viewBox="0 0 215 122" fill="none">
          <rect x="48" y="18" width="119" height="86" fill="var(--bg-void)" stroke="var(--grid-teal)" stroke-width="1.5" />
          <rect x="64" y="33" width="87" height="13" fill="var(--grid-teal-dim)" stroke="var(--grid-teal)" stroke-width="1" />
          <rect x="64" y="53" width="87" height="13" fill="var(--gold-dim)" stroke="var(--gold)" stroke-width="1" />
          <rect x="64" y="73" width="62" height="13" fill="var(--gold)" />
        </svg>
      `
    },
    {
      sku: 'SLK-KIT-8KWP',
      category: 'kits',
      badge: 'Kit completo',
      stock: 'Disponible',
      manufacturer: 'SOLARK, Paquete integral pre-ingenierizado',
      title: 'Kit Residencial 8.68 kWp + Estructura',
      desc: '14 módulos N-Type 620W, inversor híbrido, rieles de aluminio anodizado, tornillería y protecciones DC/AC.',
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
      price: 168900,
      svg: `
        <svg width="215" height="122" viewBox="0 0 215 122" fill="none">
          <polygon points="30,82 107.5,42 185,82 107.5,110" fill="var(--bg-void)" stroke="var(--gold)" stroke-width="1.5" />
          <polygon points="62,74 107.5,50 153,74 107.5,95" fill="var(--gold-dim)" stroke="var(--gold-bright)" stroke-width="1.2" />
        </svg>
      `
    }
  ];

  registerPage('productos', {
    render() {
      return `
        <section class="section">
          <div class="container">
            <div class="section-header">
              <div>
                <h2 class="section-title">Equipos, almacenamiento y kits</h2>
              </div>
              <p class="section-desc">
                Inspecciona la ficha técnica de cada equipo o agrégalo directamente a tu lista de cotización con subtotal e IVA del 16%.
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
                  <div class="hw-vector-stage">
                    <span class="stock-pill"><span class="status-dot-static"></span>${prod.stock}</span>
                    ${prod.svg}
                  </div>
                  <div class="hw-body">
                    <div>
                      <h3 class="hw-title">${prod.title}</h3>
                      <p class="hw-desc">${prod.desc}</p>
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

      function openProductModal(sku) {
        const product = PRODUCTS_DATA.find(p => p.sku === sku);
        if (!product) return;
        let modalQty = 1;

        document.getElementById('modalProductTitle').textContent = product.title;
        productModalBody.innerHTML = `
          <div class="product-modal-grid">
            <div style="display: flex; flex-direction: column; gap: 1.25rem;">
              <div style="background: var(--bg-void); border: 1px solid var(--border); padding: 1.5rem; display: flex; align-items: center; justify-content: center; min-height: 190px; position: relative;">
                <span class="hw-badge" style="position: absolute; top: 0.75rem; left: 0.75rem;">${product.badge}</span>
                <span class="stock-pill">${product.stock}</span>
                ${product.svg}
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
