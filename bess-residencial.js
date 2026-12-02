(function () {
  const RES_PRODUCTS = [
    {
      sku: 'BESS-RES-SPE6K',
      name: 'Respaldo Residencial Growatt SPE 6000 US + Banco LFP',
      price: 165000
    },
    {
      sku: 'BESS-RES-HYB10',
      name: 'Sistema Residencial Híbrido Solar + Almacenamiento 15 kWh',
      price: 248000
    },
    {
      sku: 'KIT-HOPE-WALL-10',
      name: 'Kit 01 · Growatt SPE 6000 US + 2× HOPE5.0L-B1 (Opción de pared)',
      price: 72430.40
    },
    {
      sku: 'KIT-HOPE-FLOOR-14',
      name: 'Kit 02 · Growatt SPE 6000 US + HOPE14.3L-A1 (Opción de piso)',
      price: 93525.09
    }
  ];

  const RES_MODES = {
    respaldo: {
      badge: 'Respaldo continuo',
      note: 'Prioriza continuidad ante cortes o inestabilidad en la red aislada de Baja California, manteniendo refrigeración, iluminación, Wi-Fi y circuitos clave encendidos sin alimentar toda la propiedad.'
    },
    hibrido: {
      badge: 'Solar + batería',
      note: 'Combina generación solar diurna con almacenamiento LFP para aprovechar energía limpia y mantener respaldo estable cuando falla CFE o sube el recibo, aislando de la red durante el corte.'
    }
  };

  const RES_OP_MODES = {
    charging: {
      label: 'CARGA',
      modeText: 'Carga solar y de red en casa',
      desc: 'Las celdas del banco residencial se cargan durante el día o en ventanas programadas según el modelo, con corriente limitada al banco, al inversor y al circuito.'
    },
    discharging: {
      label: 'DESCARGA',
      modeText: 'Respaldo activo en vivienda',
      desc: 'El banco alimenta refrigeración, clima ligero, iluminación y Wi-Fi con onda pura cuando hay corte o pico de consumo, sin asumir que toda la casa entra al respaldo.'
    },
    standby: {
      label: 'ESPERA',
      modeText: 'Modo espera silencioso',
      desc: 'El sistema vigila la red de forma silenciosa y sin emisiones, listo para actuar en milisegundos vía transferencia adecuada cuando se requiera.'
    }
  };

  const RES_VIEWER_ITEMS = {
    'kit-01': {
      eyebrow: 'Equipo real · Opción de pared · ≈ 10 kWh ref.',
      title: 'Kit 01 · SPE6000US + 2 × HOPE5.0L-B1',
      img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
      detail: 'Precio de equipo $72,430.40 MXN + 2 kits de montaje (9.98/10.24 kWh según revisión; 10.0 kWh útiles DC en ficha 5.12 kWh/unidad). Inversor 6 kW y banco sujetos a validación de revisión, firmware, BMS y acometida; instalación, paneles y accesorios se cotizan aparte.'
    },
    'kit-02': {
      eyebrow: 'Equipo real · Opción de piso · 14.3 kWh ficha',
      title: 'Kit 02 · SPE6000US + HOPE14.3L-A1',
      img: 'https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&w=1200&q=80',
      detail: 'Precio de equipo $93,525.09 MXN + kit de ruedas del anuncio (14.3 kWh nominales / 13.3 kWh útiles DC antes de pérdidas AC). La edición exacta y accesorios de montaje deben aprobarse; no incluye instalación, paneles ni materiales de conexión.'
    },
    'dl5': {
      eyebrow: 'Catálogo Dyness · Por cotizar · 5.12 kWh LFP',
      title: 'Dyness DL5.0F · Pared, rack o suelo',
      img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
      detail: '51.2 V DC · 4.864 kWh útiles DC por módulo antes de pérdidas AC · CAN / RS485 · IP20 uso interior. Imagen original de catálogo Dyness, no es instalación de SolarK; ampliar batería suma energía, no potencia al inversor, y no hereda precios de kits HOPE.'
    },
    'brick': {
      eyebrow: 'Catálogo Dyness · Por cotizar · 16.08 kWh LFP',
      title: 'Dyness PowerBrick SC · Formato de piso',
      img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
      detail: '16.076 kWh en ficha / 15.272 kWh útiles DC · 51.2 V DC · Pantalla LCD · CAN / RS485. Ruedas y accesorios según edición y cotización; no se anuncian incluidos ni se trasladan precios de kits Growatt/HOPE.'
    },
    'qr-flyer': {
      eyebrow: 'Material con QR · Tijuana, B.C.',
      title: 'Volantes y evaluación por WhatsApp',
      img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
      detail: 'Al escanear el QR o usar WhatsApp se prepara el mensaje para que tú lo revises y confirmes; no agenda citas por sí solo, y las escenas ilustrativas no sustituyen la revisión de cargas, tablero y distancias en el inmueble.'
    }
  };

  let resLoadKw = 3.0;
  let activeResMode = 'respaldo';
  let activeResOpMode = 'charging';
  let activeViewerKey = 'kit-01';
  let resFlowAnimId = null;

  function resolveColorToken(tokenName, fallback) {
    const root = getComputedStyle(document.documentElement);
    const val = root.getPropertyValue(tokenName).trim();
    return val || fallback;
  }

  function injectBessResStyles() {
    if (document.getElementById('bessResVariedStyles')) return;
    const style = document.createElement('style');
    style.id = 'bessResVariedStyles';
    style.textContent = `
      .res-section {
        padding: 4.5rem 0;
        border-bottom: 1px solid var(--border);
      }
      .res-section-teal {
        background:
          radial-gradient(ellipse at top left, var(--grid-teal-dim), transparent 62%),
          linear-gradient(180deg, var(--bg-surface) 0%, var(--bg-void) 100%);
      }
      .res-section-light-teal {
        background:
          radial-gradient(ellipse at top right, rgba(111, 158, 176, 0.16), transparent 60%),
          linear-gradient(160deg, #ffffff 0%, #f4f8fa 100%);
        color: #0f172a;
      }
      .res-section-light-teal h2,
      .res-section-light-teal h3,
      .res-section-light-teal strong,
      .res-section-light-teal .calc-big-readout {
        color: #0f172a;
      }
      .res-section-light-teal p,
      .res-section-light-teal span,
      .res-section-light-teal label {
        color: #334155;
      }
      .res-section-light-teal .res-eyebrow,
      .res-section-light-teal .res-sim-sub {
        color: #255263;
      }
      .res-section-light-teal .res-sim-hours,
      .res-section-light-teal .bess-tag-gold {
        color: #9a6b00;
      }
      .res-section-light-teal .res-sim-console {
        background: linear-gradient(155deg, #ffffff 0%, #f4f8fa 100%);
        border: 1px solid rgba(15, 23, 42, 0.14);
      }
      .res-section-light-teal .res-sim-hero-readout,
      .res-section-light-teal .res-sim-mode-note {
        border-color: rgba(15, 23, 42, 0.14);
      }
      .res-section-light-teal .res-mode-toggle {
        background: #ffffff;
        border-color: rgba(15, 23, 42, 0.18);
      }
      .res-section-light-teal .res-mode-btn {
        color: #334155;
      }
      .res-section-light-teal .res-mode-btn.active {
        background: #255263;
        color: #ffffff;
      }
      .res-section-light-teal .res-mode-btn:not(.active):hover {
        background: #e2eef3;
        color: #0f172a;
      }
      .res-section-light-teal .res-meter-track {
        background: rgba(15, 23, 42, 0.16);
      }
      .res-section-light-teal .res-flow-card {
        background: linear-gradient(160deg, #ffffff 0%, #f4f8fa 100%);
        border-color: rgba(15, 23, 42, 0.14);
      }
      .res-section-light-teal .schematic-header {
        border-color: rgba(15, 23, 42, 0.14);
      }
      .res-section-light-teal .schematic-eff {
        color: #255263;
      }
      .res-section-light-teal input[type="range"] {
        background: rgba(15, 23, 42, 0.22);
      }
      .res-section-light-teal input[type="range"]::-webkit-slider-thumb {
        background: #b47d00;
        border-color: #ffffff;
      }
      .res-section-light-teal input[type="range"]::-moz-range-thumb {
        background: #b47d00;
        border-color: #ffffff;
      }
      .res-section-light-void {
        background:
          radial-gradient(ellipse at bottom left, rgba(111, 158, 176, 0.14), transparent 58%),
          linear-gradient(180deg, #f4f8fa 0%, #ffffff 100%);
        color: #0f172a;
      }
      .res-section-light-void .res-heading {
        color: #0f172a;
      }
      .res-section-light-void .res-lead {
        color: #334155;
      }
      .res-section-light-void .res-eyebrow {
        color: #255263;
      }
      .res-section-light-void .res-img-btn {
        background: linear-gradient(145deg, #ffffff 0%, #e8eff3 100%);
        border-color: rgba(15, 23, 42, 0.16);
      }
      .res-section-light-void .res-img-btn:hover {
        border-color: #b47d00;
      }
      .res-section-light-void .res-cta-meta {
        border-color: rgba(15, 23, 42, 0.14);
        color: #334155;
      }
      .res-section-light-void .res-cta-meta a {
        color: #9a6b00;
      }
      .res-section-light-void .res-cta-meta a:hover {
        color: #255263;
      }
      .res-section-elevated {
        background:
          radial-gradient(ellipse at top right, var(--gold-dim), transparent 64%),
          linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-surface) 100%);
      }
      .res-section-void {
        background:
          radial-gradient(ellipse at bottom left, var(--grid-teal-dim), transparent 58%),
          var(--bg-void);
      }

      .res-section-head {
        max-width: 720px;
        margin-bottom: 2.5rem;
      }
      .res-section-head.is-split {
        max-width: none;
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }
      @media (min-width: 820px) {
        .res-section-head.is-split {
          flex-direction: row;
          align-items: flex-end;
          justify-content: space-between;
        }
        .res-section-head.is-split > div:first-child { max-width: 640px; }
      }
      .res-eyebrow {
        display: inline-block;
        font-family: var(--font-mono);
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: var(--grid-teal);
        margin-bottom: 0.6rem;
      }
      .res-eyebrow-gold {
        color: var(--gold-bright);
      }
      .res-heading {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: clamp(1.85rem, 3.5vw, 2.55rem);
        line-height: 1.06;
        letter-spacing: -0.01em;
        color: var(--text-main);
        margin-bottom: 0.8rem;
      }
      .res-lead {
        color: var(--text-muted);
        font-size: 0.98rem;
        line-height: 1.65;
        max-width: 62ch;
      }

      .res-mode-toggle {
        display: inline-flex;
        flex-wrap: wrap;
        border: 1px solid var(--border-teal);
        background: var(--bg-void);
        align-self: flex-start;
      }
      .res-mode-btn {
        background: transparent;
        border: none;
        color: var(--text-muted);
        font-family: var(--font-body);
        font-size: 0.82rem;
        font-weight: 600;
        padding: 0.6rem 1.05rem;
        cursor: pointer;
        transition: background-color 0.2s ease, color 0.2s ease;
      }
      .res-mode-btn.active {
        background: var(--grid-teal);
        color: var(--btn-text);
      }
      .res-mode-btn:not(.active):hover {
        background: var(--bg-elevated);
        color: var(--text-main);
      }

      .res-op-stage {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.5rem;
        align-items: stretch;
      }
      @media (min-width: 980px) {
        .res-op-stage { grid-template-columns: 1.35fr 0.65fr; }
      }
      .res-canvas-wrap {
        background: radial-gradient(circle at 60% 45%, var(--gold-dim), transparent 65%), var(--bg-void);
        border: 1px solid var(--border-gold);
        overflow: hidden;
      }
      .res-op-canvas {
        width: 100%;
        height: 290px;
        display: block;
      }
      .res-op-controls {
        background: linear-gradient(150deg, color-mix(in srgb, var(--grid-teal) 12%, var(--bg-elevated)) 0%, var(--bg-surface) 100%);
        padding: 1.75rem;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 1.25rem;
      }
      .res-op-group {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        border: 1px solid var(--border-strong);
        background: var(--bg-void);
      }
      .res-op-btn {
        background: transparent;
        border: none;
        color: var(--text-muted);
        font-family: var(--font-mono);
        font-size: 0.74rem;
        font-weight: 700;
        padding: 0.65rem 0.5rem;
        cursor: pointer;
        transition: background-color 0.2s ease, color 0.2s ease;
      }
      .res-op-btn.active {
        background: var(--gold);
        color: var(--btn-text);
      }
      .res-op-btn:not(.active):hover {
        background: var(--bg-elevated);
        color: var(--text-main);
      }
      .res-op-status {
        font-family: var(--font-display);
        font-size: 1.35rem;
        font-weight: 700;
        color: var(--gold-bright);
      }

      .res-sim-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.5rem;
        align-items: stretch;
      }
      @media (min-width: 960px) {
        .res-sim-grid { grid-template-columns: 1.05fr 0.95fr; }
      }

      .res-sim-console {
        background: linear-gradient(155deg, color-mix(in srgb, var(--grid-teal) 14%, var(--bg-elevated)) 0%, var(--bg-surface) 100%);
        padding: 2rem;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 1.25rem;
      }
      .res-sim-hero-readout {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 1rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid var(--border);
      }
      .res-sim-hours {
        font-family: var(--font-display);
        font-weight: 800;
        font-size: clamp(2.6rem, 5vw, 3.8rem);
        line-height: 0.95;
        color: var(--gold-bright);
      }
      .res-sim-hours.pulse {
        animation: resHoursPulse 0.45s ease;
      }
      @keyframes resHoursPulse {
        0% { transform: scale(1); }
        40% { transform: scale(1.04); color: var(--text-main); }
        100% { transform: scale(1); }
      }
      .res-sim-sub {
        font-family: var(--font-mono);
        font-size: 0.76rem;
        color: var(--grid-teal);
        text-transform: uppercase;
        letter-spacing: 0.1em;
      }
      .res-meter-track {
        width: 100%;
        height: 6px;
        background: var(--color-range-track);
        overflow: hidden;
      }
      .res-meter-fill {
        height: 100%;
        background: linear-gradient(90deg, var(--grid-teal), var(--gold));
        transition: width 0.35s cubic-bezier(0.2, 0.7, 0.2, 1);
      }
      .res-sim-mode-note {
        font-size: 0.84rem;
        color: var(--text-muted);
        line-height: 1.55;
        padding-top: 0.75rem;
        border-top: 1px solid var(--border);
      }

      .res-flow-card {
        background: linear-gradient(160deg, var(--bg-elevated) 0%, var(--bg-void) 100%);
        border: 1px solid var(--border-teal);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .res-flow-canvas {
        width: 100%;
        height: 250px;
        display: block;
      }

      .res-visual-showcase {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.25rem;
        margin-bottom: 1.5rem;
      }
      @media (min-width: 900px) {
        .res-visual-showcase { grid-template-columns: repeat(2, 1fr); }
      }
      .res-photo-frame {
        position: relative;
        aspect-ratio: 4 / 3;
        min-height: 280px;
        overflow: hidden;
        background: var(--bg-surface);
      }
      .res-photo-frame img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        transition: transform 0.55s cubic-bezier(0.2, 0.7, 0.2, 1), filter 0.4s ease;
      }
      .res-photo-frame:hover img {
        transform: scale(1.05);
      }
      .res-photo-caption {
        position: absolute;
        inset: auto 0 0 0;
        padding: 1.5rem 1.35rem 1.1rem;
        background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.88) 100%);
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 1rem;
      }
      .res-photo-caption strong {
        font-family: var(--font-display);
        font-size: 1.15rem;
        color: var(--text-main);
      }
      .res-photo-caption span {
        font-family: var(--font-mono);
        font-size: 0.74rem;
        color: var(--gold-bright);
      }

      .res-compare-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.25rem;
        margin-bottom: 1.25rem;
      }
      @media (min-width: 900px) {
        .res-compare-grid { grid-template-columns: 1fr 1fr; }
      }
      .res-compare-card {
        background: linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-surface) 100%);
        padding: 1.85rem;
        display: flex;
        flex-direction: column;
        gap: 0.8rem;
      }
      .res-compare-card.is-featured {
        border: 1px solid var(--border-gold);
        background: linear-gradient(155deg, color-mix(in srgb, var(--gold) 14%, var(--bg-elevated)) 0%, var(--bg-surface) 100%);
      }
      .res-card-label {
        font-family: var(--font-mono);
        font-size: 0.7rem;
        font-weight: 700;
        color: var(--grid-teal);
        text-transform: uppercase;
        letter-spacing: 0.15em;
      }
      .res-compare-card h3 {
        font-family: var(--font-display);
        font-size: 1.38rem;
        font-weight: 700;
        color: var(--text-main);
        line-height: 1.15;
      }
      .res-compare-card h3 i {
        color: var(--gold-bright);
        margin-right: 0.5rem;
      }
      .res-compare-card p {
        color: var(--text-muted);
        font-size: 0.9rem;
        line-height: 1.65;
      }

      .res-strip-3 {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1rem;
      }
      @media (min-width: 720px) {
        .res-strip-3 { grid-template-columns: repeat(3, 1fr); }
      }
      .res-strip-3 > div {
        background: linear-gradient(150deg, color-mix(in srgb, var(--grid-teal) 12%, var(--bg-elevated)) 0%, var(--bg-surface) 100%);
        padding: 1.25rem 1.35rem;
        font-size: 0.86rem;
        color: var(--text-muted);
        line-height: 1.55;
      }
      .res-strip-3 strong {
        display: block;
        color: var(--text-main);
        font-family: var(--font-display);
        font-size: 0.98rem;
        font-weight: 700;
        margin-bottom: 0.35rem;
      }
      .res-strip-3 strong i {
        color: var(--gold);
        margin-right: 0.45rem;
      }

      .res-home-ledger {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.5rem;
        margin-top: 1.5rem;
        border-top: 1px solid var(--border);
        padding-top: 1.75rem;
      }
      @media (min-width: 900px) {
        .res-home-ledger { grid-template-columns: 1fr 1fr; }
      }
      .res-ledger-col {
        background: var(--bg-surface);
        border: 1px solid var(--border);
        padding: 1.5rem 1.6rem;
      }
      .res-ledger-rows {
        list-style: none;
        display: flex;
        flex-direction: column;
        margin-top: 0.75rem;
      }
      .res-ledger-rows li {
        display: grid;
        grid-template-columns: 2.2rem 1fr;
        gap: 0.6rem;
        padding: 0.7rem 0;
        border-top: 1px solid var(--border);
        font-size: 0.86rem;
        color: var(--text-muted);
        line-height: 1.5;
      }
      .res-ledger-idx {
        font-family: var(--font-mono);
        font-size: 0.75rem;
        font-weight: 700;
        color: var(--gold-bright);
      }

      .res-hw-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.25rem;
      }
      @media (min-width: 900px) {
        .res-hw-grid { grid-template-columns: repeat(3, 1fr); }
      }
      .res-hw-card {
        background: linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-surface) 100%);
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }
      .res-hw-card:nth-child(1) { border-top: 3px solid var(--grid-teal); }
      .res-hw-card:nth-child(2) { border-top: 3px solid var(--gold); }
      .res-hw-card:nth-child(3) { border-top: 3px solid var(--gold-bright); }
      .res-hw-thumb {
        aspect-ratio: 4 / 3;
        min-height: 210px;
        overflow: hidden;
        background: var(--bg-void);
      }
      .res-hw-thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        transition: transform 0.5s ease;
      }
      .res-hw-card:hover .res-hw-thumb img {
        transform: scale(1.06);
      }
      .res-hw-content {
        padding: 1.5rem 1.65rem 1.75rem;
        display: flex;
        flex-direction: column;
        gap: 0.95rem;
        flex: 1;
      }
      .res-hw-head {
        display: flex;
        align-items: center;
        gap: 0.7rem;
        padding-bottom: 0.75rem;
        border-bottom: 1px solid var(--border);
        font-family: var(--font-mono);
        font-size: 0.72rem;
        font-weight: 700;
        color: var(--grid-teal);
        text-transform: uppercase;
        letter-spacing: 0.12em;
      }
      .res-hw-head i {
        color: var(--gold-bright);
        font-size: 1.05rem;
      }
      .res-hw-card h3 {
        font-family: var(--font-display);
        font-size: 1.38rem;
        font-weight: 700;
        color: var(--text-main);
        line-height: 1.15;
      }
      .res-hw-specs {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 0.55rem;
      }
      .res-hw-specs li {
        font-size: 0.86rem;
        color: var(--text-muted);
        line-height: 1.5;
        padding-left: 1.05rem;
        position: relative;
      }
      .res-hw-specs li::before {
        content: "";
        position: absolute;
        left: 0;
        top: 0.55em;
        width: 5px;
        height: 5px;
        background: var(--gold);
      }

      .res-viewer-wrap {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.25rem;
        align-items: center;
      }
      @media (min-width: 820px) {
        .res-viewer-wrap { grid-template-columns: 0.95fr 1.05fr; }
      }
      .res-viewer-media {
        aspect-ratio: 4 / 3;
        overflow: hidden;
        background: var(--bg-void);
        border: 1px solid var(--border-teal);
      }
      .res-viewer-media img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .res-kit-amount {
        font-family: var(--font-display);
        font-size: 1.45rem;
        font-weight: 700;
        color: var(--gold-bright);
      }

      .res-photo-cta-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.25rem;
      }
      @media (min-width: 900px) {
        .res-photo-cta-grid { grid-template-columns: repeat(3, 1fr); }
      }

      .res-img-btn {
        position: relative;
        display: flex;
        align-items: flex-end;
        min-height: 265px;
        width: 100%;
        padding: 1.65rem;
        text-align: left;
        text-decoration: none;
        overflow: hidden;
        cursor: pointer;
        background: linear-gradient(145deg, var(--bg-elevated) 0%, var(--bg-void) 100%);
        border: 1px solid var(--border-gold);
        transition: border-color 0.28s ease, box-shadow 0.28s ease;
      }
      .res-img-btn:hover {
        border-color: var(--gold-bright);
        box-shadow: var(--shadow-elevation);
      }
      .res-img-btn-bg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: 0.46;
        filter: saturate(0.85) contrast(1.05);
        transition: transform 0.55s cubic-bezier(0.2, 0.7, 0.2, 1), opacity 0.35s ease, filter 0.35s ease;
        z-index: 0;
      }
      .res-img-btn:hover .res-img-btn-bg {
        transform: scale(1.08);
        opacity: 0.62;
        filter: saturate(1.1) contrast(1.1);
      }
      .res-img-btn-scrim {
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.28) 0%, rgba(0, 0, 0, 0.9) 100%);
        transition: background 0.3s ease;
        z-index: 1;
      }
      .res-img-btn:hover .res-img-btn-scrim {
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.14) 0%, rgba(0, 0, 0, 0.84) 100%);
      }
      .res-img-btn-body {
        position: relative;
        z-index: 2;
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 0.45rem;
        transform: translateY(0);
        transition: transform 0.3s cubic-bezier(0.2, 0.7, 0.2, 1);
      }
      .res-img-btn:hover .res-img-btn-body {
        transform: translateY(-4px);
      }
      .res-img-btn-tag {
        font-family: var(--font-mono);
        font-size: 0.7rem;
        font-weight: 700;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--gold-bright);
      }
      .res-img-btn-title {
        font-family: var(--font-display);
        font-size: 1.42rem;
        font-weight: 700;
        line-height: 1.12;
        color: var(--text-main);
      }
      .res-img-btn-sub {
        font-size: 0.85rem;
        color: var(--text-muted);
        line-height: 1.45;
      }
      .res-img-btn-action {
        margin-top: 0.45rem;
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        font-family: var(--font-mono);
        font-size: 0.76rem;
        font-weight: 700;
        color: var(--gold-bright);
        transition: color 0.25s ease;
      }
      .res-img-btn-action i {
        transition: transform 0.28s cubic-bezier(0.2, 0.7, 0.2, 1);
      }
      .res-img-btn:hover .res-img-btn-action {
        color: var(--text-main);
      }
      .res-img-btn:hover .res-img-btn-action i {
        transform: translateX(6px) scale(1.1);
      }

      .res-cta-meta {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        margin-top: 1.5rem;
        padding-top: 1.15rem;
        border-top: 1px solid var(--border);
        font-size: 0.84rem;
        color: var(--text-muted);
      }
      .res-cta-meta a {
        color: var(--gold-bright);
        text-decoration: none;
        font-weight: 600;
      }
      .res-cta-meta a:hover {
        color: var(--grid-teal);
      }

      @media (max-width: 899px) {
        .bess-sub-hero .hero-content-layer {
          padding-left: 1.25rem;
          padding-right: 1.25rem;
        }
        .res-section {
          padding: 3rem 0;
        }
        .res-op-canvas {
          height: 205px;
        }
        .res-op-controls {
          padding: 1.2rem;
          gap: 0.9rem;
        }
        .res-sim-console {
          padding: 1.3rem;
          gap: 1rem;
        }
        .res-flow-canvas {
          height: 205px;
        }
        .res-visual-showcase {
          display: flex;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          gap: 0.85rem;
          padding-bottom: 0.4rem;
          margin-bottom: 1.1rem;
          scrollbar-width: none;
        }
        .res-visual-showcase::-webkit-scrollbar {
          display: none;
        }
        .res-photo-frame {
          flex: 0 0 82%;
          aspect-ratio: 4 / 3;
          min-height: 210px;
          scroll-snap-align: start;
        }
        .res-compare-grid {
          gap: 1rem;
          margin-bottom: 1rem;
        }
        .res-compare-card {
          padding: 1.15rem;
          gap: 0.65rem;
        }
        .res-strip-3 {
          grid-template-columns: repeat(2, 1fr);
          gap: 0.85rem;
        }
        .res-strip-3 > div:last-child {
          grid-column: 1 / -1;
        }
        .res-strip-3 > div {
          padding: 1rem 1.1rem;
        }
        .res-ledger-col {
          padding: 1.15rem;
        }
        .res-hw-grid {
          display: flex;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          gap: 0.85rem;
          padding-bottom: 0.4rem;
          scrollbar-width: none;
        }
        .res-hw-grid::-webkit-scrollbar {
          display: none;
        }
        .res-hw-card {
          flex: 0 0 82%;
          scroll-snap-align: start;
        }
        .res-hw-thumb {
          aspect-ratio: 4 / 3;
          min-height: 180px;
        }
        .res-hw-content {
          padding: 1.15rem 1.2rem 1.3rem;
          gap: 0.7rem;
        }
        .res-hw-card h3 {
          font-size: 1.18rem;
        }
        .res-photo-cta-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.85rem;
        }
        .res-photo-cta-grid .res-img-btn:last-child {
          grid-column: 1 / -1;
          min-height: 205px;
        }
        .res-img-btn {
          min-height: 205px;
          padding: 1.1rem;
        }
        .res-img-btn-title {
          font-size: 1.12rem;
        }
        .res-img-btn-sub {
          font-size: 0.78rem;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .res-sim-hours.pulse { animation: none; }
        .res-meter-fill,
        .res-photo-frame img,
        .res-hw-thumb img,
        .res-img-btn-bg,
        .res-img-btn-body,
        .res-img-btn-action i { transition: none; }
      }
    `;
    document.head.appendChild(style);
  }

  function updateResSim(kw) {
    resLoadKw = Math.max(1, Math.min(6, Number(kw) || 3.0));
    const usableKwh = 14.4;
    const hours = usableKwh / resLoadKw;
    const pct = ((resLoadKw - 1) / (6 - 1)) * 100;

    const slider = document.getElementById('resLoadSlider');
    const kwEl = document.getElementById('resKwDisplay');
    const hrEl = document.getElementById('resHoursDisplay');
    const msgEl = document.getElementById('resSimNote');
    const fillEl = document.getElementById('resLoadMeterFill');

    if (slider && Number(slider.value) !== resLoadKw) slider.value = String(resLoadKw);
    if (kwEl) kwEl.textContent = `${resLoadKw.toFixed(1)} kW`;
    if (hrEl) {
      const nextText = `${hours.toFixed(1)} h`;
      if (hrEl.textContent !== nextText) {
        hrEl.textContent = nextText;
        hrEl.classList.remove('pulse');
        void hrEl.offsetWidth;
        hrEl.classList.add('pulse');
      }
    }
    if (fillEl) fillEl.style.width = `${Math.max(8, Math.min(100, pct))}%`;
    if (msgEl) {
      msgEl.textContent = hours >= 4.5
        ? 'Cubre refrigeración seleccionada, iluminación, Wi-Fi y seguridad durante la noche o un corte prolongado (estimación educativa, no autonomía confirmada).'
        : 'Ideal para cargas críticas seleccionadas (refrigerador, clima ligero y circuitos clave) sin apagones, cuidando picos de arranque y sin asumir toda la casa.';
    }
  }

  function renderResMode(mode) {
    activeResMode = RES_MODES[mode] ? mode : 'respaldo';
    const cfg = RES_MODES[activeResMode];
    const badgeEl = document.getElementById('resModeBadge');
    const noteEl = document.getElementById('resModeNote');
    if (badgeEl) badgeEl.textContent = cfg.badge;
    if (noteEl) noteEl.textContent = cfg.note;
  }

  function updateResOpMode(modeKey) {
    activeResOpMode = RES_OP_MODES[modeKey] ? modeKey : 'charging';
    const info = RES_OP_MODES[activeResOpMode];
    const titleEl = document.getElementById('resOpModeTitle');
    const descEl = document.getElementById('resOpModeDesc');
    if (titleEl) titleEl.textContent = info.modeText;
    if (descEl) descEl.textContent = info.desc;
    document.querySelectorAll('.res-op-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.op === activeResOpMode);
    });
  }

  function updateResViewer(key) {
    activeViewerKey = RES_VIEWER_ITEMS[key] ? key : 'kit-01';
    const item = RES_VIEWER_ITEMS[activeViewerKey];
    const imgEl = document.getElementById('resViewerImg');
    const eyeEl = document.getElementById('resViewerEyebrow');
    const titleEl = document.getElementById('resViewerTitle');
    const detailEl = document.getElementById('resViewerDetail');
    if (imgEl) {
      imgEl.src = item.img;
      imgEl.alt = item.title;
    }
    if (eyeEl) eyeEl.textContent = item.eyebrow;
    if (titleEl) titleEl.textContent = item.title;
    if (detailEl) detailEl.textContent = item.detail;
    document.querySelectorAll('.res-viewer-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.viewer === activeViewerKey);
    });
  }

  function drawHomeStructure(ctx, hx, hy, hw, hh, isActiveLoad, accentColor, timeMs) {
    const roofPeakY = hy - hh * 0.45;
    const roofOverhang = Math.max(8, hw * 0.14);
    const wallFill = resolveColorToken('--house-wall-fill', resolveColorToken('--bg-surface', '#121212'));
    const roofFill = resolveColorToken('--house-roof-fill', resolveColorToken('--bg-elevated', '#1c1c1c'));
    const doorFill = resolveColorToken('--house-door-fill', resolveColorToken('--bg-void', '#080808'));
    const doorStroke = resolveColorToken('--house-door-stroke', resolveColorToken('--border-strong', '#444444'));
    const goldBright = resolveColorToken('--gold-bright', resolveColorToken('--gold', '#f5b82e'));
    const bgSurface = resolveColorToken('--bg-surface', resolveColorToken('--bg-void', '#121212'));

    ctx.fillStyle = wallFill;
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.rect(hx, hy, hw, hh);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = roofFill;
    ctx.beginPath();
    ctx.moveTo(hx - roofOverhang, hy);
    ctx.lineTo(hx + hw * 0.5, roofPeakY);
    ctx.lineTo(hx + hw + roofOverhang, hy);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    const winW = hw * 0.24;
    const winH = hh * 0.28;
    const winY = hy + hh * 0.24;
    const win1X = hx + hw * 0.16;
    const win2X = hx + hw * 0.6;
    const glow = isActiveLoad ? (0.35 + 0.25 * Math.sin(timeMs * 0.005)) : 0.08;

    [win1X, win2X].forEach((wx) => {
      ctx.fillStyle = isActiveLoad
        ? `color-mix(in srgb, ${goldBright} ${Math.round(glow * 100)}%, transparent)`
        : `color-mix(in srgb, ${bgSurface} 75%, transparent)`;
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 1.1;
      ctx.fillRect(wx, winY, winW, winH);
      ctx.strokeRect(wx, winY, winW, winH);
    });

    const doorW = hw * 0.22;
    const doorH = hh * 0.36;
    ctx.fillStyle = doorFill;
    ctx.strokeStyle = doorStroke;
    ctx.fillRect(hx + hw * 0.39, hy + hh - doorH, doorW, doorH);
    ctx.strokeRect(hx + hw * 0.39, hy + hh - doorH, doorW, doorH);
  }

  function renderResCycleCanvas(timeMs) {
    const canvas = document.getElementById('resCycleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth || 720;
    const h = canvas.clientHeight || 290;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const stateKey = activeResOpMode;
    const flowDir = stateKey === 'charging' ? 1 : stateKey === 'discharging' ? -1 : 0;
    const phase = (timeMs * 0.00065) % 1;
    const pulseWave = 0.5 + 0.5 * Math.sin(timeMs * 0.005);
    const isCompact = w < 640;

    const bgDeep = resolveColorToken('--canvas-bg-deep', resolveColorToken('--bg-void', '#080808'));
    const bgDischarge = resolveColorToken('--canvas-bg-discharge', resolveColorToken('--bg-elevated', '#1c1c1c'));
    const bgCharge = resolveColorToken('--canvas-bg-charge', resolveColorToken('--bg-surface', '#121212'));
    const bgPeak = resolveColorToken('--canvas-bg-peak', resolveColorToken('--bg-surface', '#121212'));
    const goldBright = resolveColorToken('--gold-bright', resolveColorToken('--gold', '#f5b82e'));
    const gridTeal = resolveColorToken('--grid-teal', resolveColorToken('--gold', '#14b8a6'));
    const gold = resolveColorToken('--gold', resolveColorToken('--gold-bright', '#eab308'));
    const glowEnd = resolveColorToken('--canvas-glow-end', 'transparent');
    const homeAccentDischarge = resolveColorToken('--canvas-home-accent-discharge', goldBright);
    const homeAccentDefault = resolveColorToken('--canvas-home-accent-default', gridTeal);
    const labelMuted = resolveColorToken('--canvas-label-muted', resolveColorToken('--text-muted', '#a3a3a3'));
    const fontBody = resolveColorToken('--font-body', 'sans-serif');
    const wallFill = resolveColorToken('--house-wall-fill', resolveColorToken('--bg-surface', '#121212'));
    const unitStrokeDischarge = resolveColorToken('--canvas-unit-stroke-discharge', goldBright);
    const unitStrokeCharging = resolveColorToken('--canvas-unit-stroke-charging', gridTeal);
    const unitStrokePeak = resolveColorToken('--canvas-unit-stroke-peak', gold);
    const unitTrimStroke = resolveColorToken('--canvas-unit-trim-stroke', resolveColorToken('--border-strong', '#444444'));
    const cellTopCharge = resolveColorToken('--canvas-cell-top-charge', gridTeal);
    const cellTopDischarge = resolveColorToken('--canvas-cell-top-discharge', goldBright);
    const cellActiveDischarge = resolveColorToken('--canvas-cell-active-discharge', resolveColorToken('--gold-dim', '#7c5812'));
    const cellActiveCharge = resolveColorToken('--canvas-cell-active-charge', resolveColorToken('--grid-teal-dim', '#115e59'));
    const cellInactiveFill = resolveColorToken('--canvas-cell-inactive-fill', resolveColorToken('--bg-surface', '#121212'));
    const cellActiveStrokeDischarge = resolveColorToken('--canvas-cell-active-stroke-discharge', goldBright);
    const cellActiveStrokeCharge = resolveColorToken('--canvas-cell-active-stroke-charge', gridTeal);
    const cellInactiveStroke = resolveColorToken('--canvas-cell-inactive-stroke', resolveColorToken('--border', '#2a2a2a'));
    const busLineCharge = resolveColorToken('--canvas-bus-line-charge', gridTeal);
    const busLineDischarge = resolveColorToken('--canvas-bus-line-discharge', goldBright);
    const busMainCharge = resolveColorToken('--canvas-bus-main-charge', gridTeal);
    const busMainDischarge = resolveColorToken('--canvas-bus-main-discharge', goldBright);
    const railStroke = resolveColorToken('--canvas-rail-stroke', resolveColorToken('--border', '#2a2a2a'));
    const railFillCharge = resolveColorToken('--canvas-rail-fill-charge', resolveColorToken('--grid-teal-dim', '#115e59'));
    const railFillDefault = resolveColorToken('--canvas-rail-fill-default', resolveColorToken('--gold-dim', '#7c5812'));

    ctx.clearRect(0, 0, w, h);

    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, bgDeep);
    bgGrad.addColorStop(0.5, stateKey === 'discharging' ? bgDischarge : stateKey === 'charging' ? bgCharge : bgPeak);
    bgGrad.addColorStop(1, bgDeep);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    const coreX = w * 0.56;
    const coreY = h * 0.45;
    const glowPct = Math.round((0.2 + pulseWave * 0.12) * 100);
    const glowColor = stateKey === 'discharging'
      ? `color-mix(in srgb, ${goldBright} ${glowPct}%, transparent)`
      : stateKey === 'charging'
        ? `color-mix(in srgb, ${gridTeal} ${glowPct}%, transparent)`
        : `color-mix(in srgb, ${gold} 16%, transparent)`;
    const coreBloom = ctx.createRadialGradient(coreX, coreY, 14, coreX, coreY, Math.max(w, h) * 0.55);
    coreBloom.addColorStop(0, glowColor);
    coreBloom.addColorStop(1, glowEnd);
    ctx.fillStyle = coreBloom;
    ctx.fillRect(0, 0, w, h);

    const floorY = h * 0.72;
    const unitCount = 4;
    const unitW = isCompact ? Math.max(36, Math.min(52, w * 0.09)) : Math.min(84, w * 0.095);
    const unitH = isCompact ? Math.min(115, h * 0.42) : Math.min(165, h * 0.52);
    const gap = isCompact ? 6 : 14;
    const totalW = unitCount * unitW + (unitCount - 1) * gap;

    const homeW = isCompact ? Math.max(48, Math.min(64, w * 0.12)) : Math.min(96, w * 0.11);
    const homeH = isCompact ? Math.min(54, h * 0.2) : Math.min(76, h * 0.24);
    const homeGap = isCompact ? 18 : 38;

    const startX = Math.max(24 + homeW + homeGap, Math.min(w - totalW - 20, coreX - totalW * 0.35));
    const topY = floorY - unitH;

    const chargeProgress = (timeMs * 0.00018) % 1;
    const socRatio = stateKey === 'discharging'
      ? Math.max(0.25, 0.85 - ((timeMs * 0.00004) % 0.55))
      : stateKey === 'charging'
        ? 0.22 + 0.76 * chargeProgress
        : 0.72;

    const busY = Math.max(18, topY - 22);
    const homeX = Math.max(16, startX - homeGap - homeW);
    const homeY = floorY - homeH;
    const homeAccent = stateKey === 'discharging' ? homeAccentDischarge : homeAccentDefault;
    const homeLineY = homeY + homeH * 0.45;

    ctx.strokeStyle = homeAccent;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(homeX + homeW, homeLineY);
    ctx.lineTo(startX, homeLineY);
    ctx.stroke();

    if (flowDir !== 0) {
      const homePulsePos = flowDir < 0 ? (1 - phase) : phase;
      const homePulseX = (homeX + homeW) + homePulsePos * (startX - (homeX + homeW));
      ctx.fillStyle = stateKey === 'discharging' ? goldBright : gridTeal;
      ctx.fillRect(homePulseX - 6, homeLineY - 2.5, 12, 5);
    }

    drawHomeStructure(
      ctx,
      homeX,
      homeY,
      homeW,
      homeH,
      stateKey === 'discharging' || stateKey === 'standby',
      homeAccent,
      timeMs
    );

    ctx.fillStyle = labelMuted;
    ctx.font = `600 ${isCompact ? '8.5px' : '10px'} ${fontBody}`;
    ctx.textAlign = 'left';
    ctx.fillText('CASA / CARGA', homeX, floorY + 13);

    const cells = 6;
    const padX = isCompact ? 4 : 7;
    const headerPad = isCompact ? 20 : 28;
    const cellAreaTop = topY + headerPad;
    const cellAreaH = Math.max(24, unitH - headerPad - 8);
    const cellGap = isCompact ? 3 : 4;
    const cellH = (cellAreaH - cellGap * (cells - 1)) / cells;
    const activeCells = Math.max(1, Math.min(cells, Math.round(cells * socRatio)));
    const topActiveIndex = activeCells - 1;

    for (let i = 0; i < unitCount; i++) {
      const ux = startX + i * (unitW + gap);

      ctx.fillStyle = wallFill;
      ctx.strokeStyle = stateKey === 'discharging'
        ? unitStrokeDischarge
        : stateKey === 'charging'
          ? unitStrokeCharging
          : unitStrokePeak;
      ctx.lineWidth = 1.6;
      ctx.fillRect(ux, topY, unitW, unitH);
      ctx.strokeRect(ux, topY, unitW, unitH);

      ctx.strokeStyle = unitTrimStroke;
      ctx.lineWidth = 1;
      ctx.strokeRect(ux + padX, topY + 6, unitW - padX * 2, isCompact ? 10 : 16);

      for (let c = 0; c < cells; c++) {
        const cellIndexFromBottom = cells - 1 - c;
        const cy = cellAreaTop + c * (cellH + cellGap);
        const isActive = cellIndexFromBottom < activeCells;
        const isTopActive = isActive && cellIndexFromBottom === topActiveIndex && (stateKey === 'charging' || stateKey === 'discharging');

        ctx.fillStyle = isTopActive
          ? (stateKey === 'charging' ? cellTopCharge : cellTopDischarge)
          : isActive
            ? (stateKey === 'discharging' ? cellActiveDischarge : cellActiveCharge)
            : cellInactiveFill;
        ctx.strokeStyle = (isTopActive || isActive)
          ? (stateKey === 'discharging' ? cellActiveStrokeDischarge : cellActiveStrokeCharge)
          : cellInactiveStroke;
        ctx.lineWidth = 1;
        ctx.fillRect(ux + padX, cy, unitW - padX * 2, cellH);
        ctx.strokeRect(ux + padX, cy, unitW - padX * 2, cellH);
      }

      ctx.strokeStyle = stateKey === 'charging' ? busLineCharge : busLineDischarge;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(ux + unitW * 0.5, topY);
      ctx.lineTo(ux + unitW * 0.5, busY);
      ctx.stroke();

      if (stateKey === 'charging' || stateKey === 'discharging') {
        const travel = topY - busY;
        const dropY = stateKey === 'charging' ? busY + phase * travel : topY - phase * travel;
        ctx.fillStyle = stateKey === 'charging' ? gridTeal : goldBright;
        ctx.fillRect(ux + unitW * 0.5 - 2.5, dropY - 2.5, 5, 5);
      }
    }

    const busLeft = Math.max(12, homeX + homeW);
    const busRight = Math.min(w - 16, startX + totalW);
    ctx.strokeStyle = stateKey === 'charging' ? busMainCharge : busMainDischarge;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(busLeft, busY);
    ctx.lineTo(busRight, busY);
    ctx.stroke();

    if (stateKey === 'charging' || stateKey === 'discharging') {
      for (let p = 0; p < 3; p++) {
        const pPhase = (phase + p / 3) % 1;
        const dirPos = flowDir >= 0 ? pPhase : (1 - pPhase);
        const pulseX = busLeft + dirPos * (busRight - busLeft);
        ctx.fillStyle = stateKey === 'charging' ? gridTeal : goldBright;
        ctx.fillRect(pulseX - 7, busY - 2.5, 14, 5);
      }
    } else {
      const capX = (busLeft + busRight) * 0.5 + Math.sin(timeMs * 0.004) * 14;
      ctx.fillStyle = goldBright;
      ctx.fillRect(capX - 6, busY - 2.5, 12, 5);
    }

    const railY = floorY + 18;
    const railW = Math.min(totalW + 24, w * 0.72);
    const railX = Math.max(16, Math.min(w - railW - 16, startX + totalW * 0.5 - railW * 0.5));
    ctx.strokeStyle = railStroke;
    ctx.lineWidth = 1;
    ctx.strokeRect(railX, railY, railW, 8);

    const barFillW = railW * socRatio;
    ctx.fillStyle = stateKey === 'charging' ? railFillCharge : railFillDefault;
    ctx.fillRect(railX, railY, barFillW, 8);

    for (let t = 1; t < 4; t++) {
      const tx = railX + (railW / 4) * t;
      ctx.beginPath();
      ctx.moveTo(tx, railY - 2);
      ctx.lineTo(tx, railY + 10);
      ctx.stroke();
    }

    const modeInfo = RES_OP_MODES[stateKey] || RES_OP_MODES.charging;
    ctx.fillStyle = labelMuted;
    ctx.font = `600 10px ${fontBody}`;
    ctx.textAlign = 'left';
    ctx.fillText(`CARGA: ${Math.round(socRatio * 100)}%`, railX, railY + 20);
    ctx.textAlign = 'right';
    ctx.fillStyle = stateKey === 'charging' ? gridTeal : goldBright;
    ctx.fillText(modeInfo.label, railX + railW, railY + 20);
    ctx.textAlign = 'left';
  }

  function renderResCanvas(timeMs) {
    const canvas = document.getElementById('resFlowCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth || 560;
    const h = canvas.clientHeight || 250;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const bgVoid = '#ffffff';
    const goldBright = '#b47d00';
    const teal = '#255263';
    const textMain = '#ffffff';
    const textMuted = 'rgba(255, 255, 255, 0.88)';
    const fontBody = resolveColorToken('--font-body', 'sans-serif');

    const goldGradTop = ctx.createLinearGradient(24, 36, 169, 110);
    goldGradTop.addColorStop(0, '#c48900');
    goldGradTop.addColorStop(1, '#8c5e00');

    const tealGradBot = ctx.createLinearGradient(24, 134, 169, 208);
    tealGradBot.addColorStop(0, '#366f85');
    tealGradBot.addColorStop(1, '#1d4352');

    const goldGradMid = ctx.createLinearGradient(222, 70, 382, 174);
    goldGradMid.addColorStop(0, '#c48900');
    goldGradMid.addColorStop(1, '#8c5e00');

    const tealGradRight = ctx.createLinearGradient(432, 70, 540, 174);
    tealGradRight.addColorStop(0, '#366f85');
    tealGradRight.addColorStop(1, '#1d4352');

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = bgVoid;
    ctx.fillRect(0, 0, w, h);

    const pulse = (timeMs * 0.0008) % 1;
    const scaleX = w / 560;
    const scaleY = h / 250;

    ctx.save();
    ctx.scale(scaleX, scaleY);

    ctx.fillStyle = goldGradTop;
    ctx.fillRect(24, 36, 145, 74);

    ctx.fillStyle = tealGradBot;
    ctx.fillRect(24, 134, 145, 74);

    ctx.fillStyle = goldGradMid;
    ctx.fillRect(222, 70, 160, 104);

    ctx.fillStyle = tealGradRight;
    ctx.fillRect(432, 70, 108, 104);

    ctx.strokeStyle = goldBright;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(169, 73);
    ctx.lineTo(222, 104);
    ctx.stroke();

    ctx.strokeStyle = teal;
    ctx.beginPath();
    ctx.moveTo(169, 171);
    ctx.lineTo(222, 140);
    ctx.moveTo(382, 122);
    ctx.lineTo(432, 122);
    ctx.stroke();

    const dotX = 169 + pulse * (222 - 169);
    const dotY = 73 + pulse * (104 - 73);
    ctx.fillStyle = goldBright;
    ctx.fillRect(dotX - 4, dotY - 4, 8, 8);

    const outX = 382 + pulse * (432 - 382);
    ctx.fillStyle = teal;
    ctx.fillRect(outX - 4, 118, 8, 8);

    ctx.font = `600 11px ${fontBody}`;
    ctx.fillStyle = textMain;
    ctx.fillText('SOL / TECHO', 36, 62);
    ctx.fillStyle = textMuted;
    ctx.fillText('Carga diurna', 36, 86);

    ctx.fillStyle = textMain;
    ctx.fillText('RED / CFE', 36, 160);
    ctx.fillStyle = textMuted;
    ctx.fillText('Respaldo automático', 36, 184);

    ctx.fillStyle = textMain;
    ctx.fillText('INVERSOR + BESS', 234, 98);
    ctx.fillStyle = textMain;
    ctx.fillText('Onda pura < 3% THD', 234, 122);
    ctx.fillStyle = textMuted;
    ctx.fillText('6 kW · 5.12–16.08 kWh', 234, 146);

    ctx.fillStyle = textMain;
    ctx.fillText('HOGAR', 444, 98);
    ctx.fillStyle = textMain;
    ctx.fillText('Sin apagones', 444, 122);
    ctx.fillStyle = textMuted;
    ctx.fillText('Clima · Luz · Red', 444, 146);

    ctx.restore();
  }

  function loopResCanvases(now) {
    const t = now || 0;
    renderResCanvas(t);
    renderResCycleCanvas(t);
    if (window.state && window.state.activeRoute === 'bess-residencial') {
      resFlowAnimId = requestAnimationFrame(loopResCanvases);
    }
  }

  registerPage('bess-residencial', {
    render() {
      injectBessResStyles();
      return `
        <section class="monumental-hero bess-sub-hero">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80"
            alt="Residencia moderna con energía solar y respaldo"
            class="bess-sub-hero-img"
          >
          <div class="bess-sub-hero-overlay bess-overlay-light"></div>

          <div class="container hero-content-layer">
            <div class="hero-main-row">
              <div>
                <h1 class="hero-title">BESS Residencial: tu casa encendida sin cortes ni sobresaltos</h1>
                <p class="hero-subtitle">
                  Que un apagón no detenga lo importante en Tijuana y Baja California: respaldamos refrigeración, iluminación, internet y seguridad con baterías Dyness/HOPE e inversores Growatt según tus cargas y horas buscadas.
                </p>
                <div class="hero-cta-row">
                  <button type="button" class="btn-primary add-res-sku" data-sku="BESS-RES-SPE6K">
                    <i class="fa-solid fa-cart-plus"></i>
                    <span>Agregar kit residencial</span>
                  </button>
                  <a href="#cotizar" data-route="cotizar" class="btn-secondary">
                    <i class="fa-solid fa-file-invoice-dollar"></i>
                    <span>Pedir diagnóstico hogar</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="res-section res-section-elevated">
          <div class="container">
            <div class="res-section-head">
              <span class="res-eyebrow res-eyebrow-gold">Ciclo del banco en casa</span>
              <h2 class="res-heading">Carga, descarga y modo espera residencial</h2>
              <p class="res-lead">
                Observa cómo las celdas del banco residencial se cargan, entregan energía a la vivienda y permanecen en espera vigilando la red local; recarga desde CFE y opción solar, con autonomía, conexión e instalación cotizada aparte.
              </p>
            </div>

            <div class="res-op-stage">
              <div class="res-canvas-wrap">
                <canvas id="resCycleCanvas" class="res-op-canvas"></canvas>
              </div>
              <div class="res-op-controls">
                <div>
                  <div class="res-op-group" role="group" aria-label="Estado operativo del BESS residencial">
                    <button type="button" class="res-op-btn active" data-op="charging">CARGA</button>
                    <button type="button" class="res-op-btn" data-op="discharging">DESCARGA</button>
                    <button type="button" class="res-op-btn" data-op="standby">ESPERA</button>
                  </div>
                </div>
                <div>
                  <div class="res-op-status" id="resOpModeTitle">Carga solar y de red en casa</div>
                  <p class="bess-note" id="resOpModeDesc" style="margin-top: 0.5rem;">
                    Las celdas del banco residencial se cargan durante el día o en ventanas programadas según el modelo, con corriente limitada al banco, al inversor y al circuito.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="res-section res-section-light-teal">
          <div class="container">
            <div class="res-section-head is-split">
              <div>
                <span class="res-eyebrow">Autonomía doméstica</span>
                <h2 class="res-heading">Simulador de respaldo en casa</h2>
                <p class="res-lead">
                  Ajusta el consumo simultáneo de tu vivienda para estimar horas orientativas (supuesto educativo, no autonomía confirmada) y observa el flujo entre sol, red y batería.
                </p>
              </div>
              <div class="res-mode-toggle" role="tablist" aria-label="Modo residencial">
                <button type="button" class="res-mode-btn active" data-mode="respaldo" role="tab">Modo Respaldo</button>
                <button type="button" class="res-mode-btn" data-mode="hibrido" role="tab">Solar + BESS</button>
              </div>
            </div>

            <div class="res-sim-grid">
              <div class="res-sim-console">
                <div>
                  <div class="res-sim-hero-readout">
                    <div>
                      <span class="res-sim-sub" id="resModeBadge">Respaldo continuo</span>
                      <div class="res-sim-hours" id="resHoursDisplay">4.8 h</div>
                    </div>
                    <strong class="calc-big-readout" id="resKwDisplay">3.0 kW</strong>
                  </div>

                  <div class="calc-group" style="margin-top: 1.25rem; margin-bottom: 1rem;">
                    <div class="calc-label-header">
                      <label for="resLoadSlider">Consumo simultáneo en hogar</label>
                      <span class="bess-tag-gold">Ref. 6 kW · 5.12–16.08 kWh</span>
                    </div>
                    <input type="range" id="resLoadSlider" min="1" max="6" step="0.5" value="${resLoadKw}">
                  </div>

                  <div class="res-meter-track">
                    <div class="res-meter-fill" id="resLoadMeterFill" style="width: 40%;"></div>
                  </div>
                </div>

                <div>
                  <p class="bess-note" id="resSimNote" style="margin-bottom: 0.75rem;">
                    Ideal para cargas críticas seleccionadas (refrigerador, clima ligero y circuitos clave) sin apagones.
                  </p>
                  <p class="res-sim-mode-note" id="resModeNote">
                    Prioriza continuidad ante cortes o inestabilidad en la red aislada de Baja California, manteniendo refrigeración, iluminación, Wi-Fi y circuitos clave encendidos sin alimentar toda la propiedad.
                  </p>
                </div>
              </div>

              <div class="res-flow-card">
                <div class="schematic-header">
                  <span>Flujo residencial en vivo</span>
                  <span class="schematic-eff">Onda senoidal pura &lt; 3%</span>
                </div>
                <div class="schematic-viewport">
                  <canvas id="resFlowCanvas" class="res-flow-canvas"></canvas>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="res-section res-section-void">
          <div class="container">
            <div class="res-section-head">
              <span class="res-eyebrow">Continuidad y recibo</span>
              <h2 class="res-heading">Paneles con CFE vs. BESS en casa</h2>
              <p class="res-lead">
                Si ya cuentas con paneles, un inversor híbrido compatible puede almacenar energía en batería; para respaldar en un corte se requiere transferencia que aísle de CFE hacia circuitos críticos definidos, sin inyección propia ni descuento nocturno garantizado en tarifas domésticas.
              </p>
            </div>

            <div class="res-visual-showcase">
              <div class="res-photo-frame">
                <img
                  src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80"
                  alt="Paneles solares residenciales bajo cielo despejado"
                >
                <div class="res-photo-caption">
                  <strong>Cuando hay sol y en isla</strong>
                  <span>Apoyo y recarga según diseño</span>
                </div>
              </div>
              <div class="res-photo-frame">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
                  alt="Interior residencial iluminado con arquitectura contemporánea"
                >
                <div class="res-photo-caption">
                  <strong>Cuando falla CFE</strong>
                  <span>Solo circuitos críticos elegidos</span>
                </div>
              </div>
            </div>

            <div class="res-compare-grid">
              <article class="res-compare-card">
                <span class="res-card-label">Interconexión / Net Metering</span>
                <h3><i class="fa-solid fa-solar-panel"></i>Compensación en el recibo</h3>
                <p>
                  Resta kWh en el medidor de CFE según las reglas del contrato vigente, pero no almacena energía y por seguridad se detiene cuando se va la luz; las tarifas domésticas se rigen por consumo y condiciones de tarifa, sin electricidad gratuita nocturna garantizada.
                </p>
              </article>

              <article class="res-compare-card is-featured">
                <span class="res-card-label">Almacenamiento · Recomendado para respaldo</span>
                <h3><i class="fa-solid fa-battery-three-quarters"></i>Respaldo real ante cortes</h3>
                <p>
                  Mantiene encendidos los circuitos seleccionados con onda senoidal pura estable; si el corte se prolonga y hay sol con equipo preparado para isla, los paneles apoyan cargas y recargan el banco según diseño y clima.
                </p>
              </article>
            </div>

            <div class="res-strip-3">
              <div>
                <strong><i class="fa-solid fa-snowflake"></i>Refrigeración y clima</strong>
                Protege refrigerador elegido y confort térmico, cuidando picos de arranque y sin asumir toda la cocina o climatización.
              </div>
              <div>
                <strong><i class="fa-solid fa-wifi"></i>Home office, luz y seguridad</strong>
                Conserva internet, iluminación esencial y seguridad activas cuando falla la red local.
              </div>
              <div>
                <strong><i class="fa-solid fa-volume-xmark"></i>Silencioso y sin puentes</strong>
                Litio ferrofosfato (LFP) sin gases; integración sin puentes entre fuentes ni inyección por cuenta propia, con seguimiento remoto sujeto a conectividad e internet.
              </div>
            </div>

            <div class="res-home-ledger">
              <div class="res-ledger-col">
                <span class="res-card-label">Potencia y picos en casa</span>
                <h3 class="card-title-md" style="margin-top: 0.35rem;">kW para arranque, kWh para horas</h3>
                <ul class="res-ledger-rows">
                  <li>
                    <span class="res-ledger-idx">01</span>
                    <span>Los <strong>kW</strong> determinan qué aparatos corren a la vez y el pico de arranque de motores, compresores o bombas; corriente de batería, BMS y fase también limitan la salida.</span>
                  </li>
                  <li>
                    <span class="res-ledger-idx">02</span>
                    <span>Los <strong>kWh</strong> determinan cuántas horas dura el respaldo; sumar batería o considerar opciones de 6/10/16 kWh agrega horas, no potencia del inversor.</span>
                  </li>
                </ul>
              </div>

              <div class="res-ledger-col">
                <span class="res-card-label">Conexión y revisión en sitio</span>
                <h3 class="card-title-md" style="margin-top: 0.35rem;">Tablero, transfer y cotización</h3>
                <ul class="res-ledger-rows">
                  <li>
                    <span class="res-ledger-idx">03</span>
                    <span>Se revisan acometida 127 V y/o 220 V, fases, familia de breakers, conductor, neutro, puesta a tierra, distancias, solar y selector/bypass manual I–0–II (aislamiento o mantenimiento; la transferencia automática depende del modelo/configuración).</span>
                  </li>
                  <li>
                    <span class="res-ledger-idx">04</span>
                    <span>Instalación, paneles (ej. PV recomendado 9 kWp del SPE 6000 US no incluido), protecciones y materiales se cotizan por separado tras evaluar el inmueble.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section class="res-section res-section-elevated">
          <div class="container">
            <div class="res-section-head">
              <span class="res-eyebrow res-eyebrow-gold">Kits, catálogo y hardware</span>
              <h2 class="res-heading">Equipos base, kits aprobados y fichas</h2>
              <p class="res-lead">
                Precios de equipo en MXN exclusivos de los kits identificados abajo; opciones de 6/10/16 kWh y modelos Dyness se cotizan y validan aparte sin heredar precios de kits Growatt/HOPE.
              </p>
            </div>

            <div class="res-hw-grid">
              <div class="res-hw-card">
                <div class="res-hw-thumb">
                  <img
                    src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80"
                    alt="Kit 01 pared Growatt SPE 6000 US y baterías HOPE"
                  >
                </div>
                <div class="res-hw-content">
                  <div class="res-hw-head">
                    <i class="fa-solid fa-wall-brick"></i>
                    <span>Kit 01 · Pared · ≈ 10 kWh</span>
                  </div>
                  <h3>SPE6000US + 2× HOPE5.0L-B1</h3>
                  <div class="res-kit-amount">$72,430.40 MXN</div>
                  <ul class="res-hw-specs">
                    <li>Incluye 2 kits de montaje (9.98/10.24 kWh según revisión; 10.0 kWh útiles DC en ficha 5.12 kWh/unidad)</li>
                    <li>Inversor 6 kW con doble MPPT; conjunto, firmware, BMS y acometida por validar</li>
                    <li>Instalación, paneles y materiales de conexión cotizados aparte</li>
                  </ul>
                  <button type="button" class="btn-primary add-res-sku" data-sku="KIT-HOPE-WALL-10">
                    <i class="fa-solid fa-cart-plus"></i>
                    <span>Agregar Kit 01</span>
                  </button>
                </div>
              </div>

              <div class="res-hw-card">
                <div class="res-hw-thumb">
                  <img
                    src="https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&w=900&q=80"
                    alt="Kit 02 piso Growatt SPE 6000 US y batería HOPE 14.3 kWh"
                  >
                </div>
                <div class="res-hw-content">
                  <div class="res-hw-head">
                    <i class="fa-solid fa-battery-full"></i>
                    <span>Kit 02 · Piso · 14.3 kWh ficha</span>
                  </div>
                  <h3>SPE6000US + HOPE14.3L-A1</h3>
                  <div class="res-kit-amount">$93,525.09 MXN</div>
                  <ul class="res-hw-specs">
                    <li>Incluye kit de ruedas del anuncio (14.3 kWh nominales / 13.3 kWh útiles DC antes de pérdidas AC)</li>
                    <li>Edición exacta y accesorios de montaje por aprobar antes de suministro</li>
                    <li>Instalación, paneles y materiales cotizados aparte</li>
                  </ul>
                  <button type="button" class="btn-primary add-res-sku" data-sku="KIT-HOPE-FLOOR-14">
                    <i class="fa-solid fa-cart-plus"></i>
                    <span>Agregar Kit 02</span>
                  </button>
                </div>
              </div>

              <div class="res-hw-card">
                <div class="res-hw-thumb">
                  <img
                    src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=900&q=80"
                    alt="Alternativas Dyness DL5.0F y PowerBrick SC por cotizar"
                  >
                </div>
                <div class="res-hw-content">
                  <div class="res-hw-head">
                    <i class="fa-solid fa-house-bolt"></i>
                    <span>Por cotizar · Dyness LFP</span>
                  </div>
                  <h3>DL5.0F (5.12) / PowerBrick SC (16.08)</h3>
                  <ul class="res-hw-specs">
                    <li>DL5.0F: 51.2 V DC · 4.864 kWh útiles DC · CAN/RS485 · IP20 interior (pared/rack/suelo)</li>
                    <li>PowerBrick SC: 16.076 kWh ficha / 15.272 kWh útiles DC · LCD · CAN/RS485; ruedas y montaje según edición</li>
                    <li>Evaluación 01 cargas críticas → 02 diseño → 03 instalación cotizada aparte</li>
                  </ul>
                </div>
              </div>
            </div>

            <div class="res-compare-card" style="margin-top: 1.5rem;">
              <div class="bess-panel-header">
                <h3 class="card-title-md">Visor de fichas, kits y volantes QR</h3>
                <div class="res-mode-toggle" role="group" aria-label="Seleccionar ficha o volante">
                  <button type="button" class="res-mode-btn res-viewer-btn active" data-viewer="kit-01">Kit 01 Pared</button>
                  <button type="button" class="res-mode-btn res-viewer-btn" data-viewer="kit-02">Kit 02 Piso</button>
                  <button type="button" class="res-mode-btn res-viewer-btn" data-viewer="dl5">Dyness DL5.0F</button>
                  <button type="button" class="res-mode-btn res-viewer-btn" data-viewer="brick">PowerBrick SC</button>
                  <button type="button" class="res-mode-btn res-viewer-btn" data-viewer="qr-flyer">Volantes QR</button>
                </div>
              </div>
              <div class="res-viewer-wrap">
                <div class="res-viewer-media">
                  <img id="resViewerImg" src="" alt="">
                </div>
                <div>
                  <span class="res-card-label" id="resViewerEyebrow"></span>
                  <h3 id="resViewerTitle" style="margin-top: 0.35rem;"></h3>
                  <p id="resViewerDetail" style="margin-top: 0.5rem;"></p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="res-section res-section-light-void">
          <div class="container">
            <div class="res-section-head">
              <span class="res-eyebrow">Siguiente paso</span>
              <h2 class="res-heading">Elige cómo equipar tu hogar</h2>
              <p class="res-lead">
                Cuéntanos qué necesitas respaldar, en qué zona de Tijuana estás y las horas que buscas; la visita y su fecha se confirman contigo, y los mensajes por WhatsApp solo se envían si tú los confirmas.
              </p>
            </div>

            <div class="res-photo-cta-grid">
              <button type="button" class="res-img-btn add-res-sku" data-sku="BESS-RES-SPE6K">
                <img
                  src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80"
                  alt="Sala residencial iluminada con respaldo continuo"
                  class="res-img-btn-bg"
                >
                <div class="res-img-btn-scrim"></div>
                <div class="res-img-btn-body">
                  <span class="res-img-btn-tag">Kit base · $165,000 MXN</span>
                  <span class="res-img-btn-title">Growatt SPE 6000 US + LFP</span>
                  <span class="res-img-btn-sub">Respaldo monofásico silencioso de 6 kW para cargas esenciales.</span>
                  <span class="res-img-btn-action">
                    <i class="fa-solid fa-cart-plus"></i>
                    <span>Agregar a la lista</span>
                  </span>
                </div>
              </button>

              <button type="button" class="res-img-btn add-res-sku" data-sku="BESS-RES-HYB10">
                <img
                  src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1000&q=80"
                  alt="Arreglo solar residencial al atardecer"
                  class="res-img-btn-bg"
                >
                <div class="res-img-btn-scrim"></div>
                <div class="res-img-btn-body">
                  <span class="res-img-btn-tag">Híbrido · $248,000 MXN</span>
                  <span class="res-img-btn-title">Solar + Almacenamiento 15 kWh</span>
                  <span class="res-img-btn-sub">Mayor autonomía residencial con integración solar y banco LFP.</span>
                  <span class="res-img-btn-action">
                    <i class="fa-solid fa-cart-plus"></i>
                    <span>Agregar a la lista</span>
                  </span>
                </div>
              </button>

              <a href="#cotizar" data-route="cotizar" class="res-img-btn">
                <img
                  src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80"
                  alt="Fachada residencial moderna con energía limpia"
                  class="res-img-btn-bg"
                >
                <div class="res-img-btn-scrim"></div>
                <div class="res-img-btn-body">
                  <span class="res-img-btn-tag">Evaluación y QR WhatsApp</span>
                  <span class="res-img-btn-title">Pedir diagnóstico hogar</span>
                  <span class="res-img-btn-sub">Revisa tu consumo, cargas críticas y condiciones de garantía en cotización y póliza.</span>
                  <span class="res-img-btn-action">
                    <i class="fa-solid fa-arrow-right"></i>
                    <span>Ir a cotizar</span>
                  </span>
                </div>
              </a>
            </div>

            <div class="res-cta-meta">
              <span>SolarK × Grupo 6 · Tijuana, B.C. · Garantía en cotización y póliza</span>
              <a href="tel:+526643623051">+52 664 362 3051 · rlara@constructorag6.com</a>
            </div>
          </div>
        </section>
      `;
    },
    init() {
      const slider = document.getElementById('resLoadSlider');
      if (slider) {
        slider.addEventListener('input', (e) => updateResSim(e.target.value));
        slider.addEventListener('change', (e) => updateResSim(e.target.value));
      }

      document.querySelectorAll('.res-mode-btn:not(.res-viewer-btn)').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.res-mode-btn:not(.res-viewer-btn)').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          renderResMode(btn.dataset.mode);
        });
      });

      document.querySelectorAll('.res-viewer-btn').forEach((btn) => {
        btn.addEventListener('click', () => updateResViewer(btn.dataset.viewer));
      });

      document.querySelectorAll('.res-op-btn').forEach((btn) => {
        btn.addEventListener('click', () => updateResOpMode(btn.dataset.op));
      });

      document.querySelectorAll('.add-res-sku').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = RES_PRODUCTS.find((p) => p.sku === btn.dataset.sku) || RES_PRODUCTS[0];
          if (typeof addToCart === 'function') {
            addToCart(item.sku, item.name, item.price, 1);
          }
        });
      });

      updateResSim(resLoadKw);
      renderResMode(activeResMode);
      updateResOpMode(activeResOpMode);
      updateResViewer(activeViewerKey);
      if (resFlowAnimId) cancelAnimationFrame(resFlowAnimId);
      resFlowAnimId = requestAnimationFrame(loopResCanvases);
    }
  });
})();