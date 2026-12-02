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
      detail: 'Precio de equipo $72,430.40 MXN + 2 kits de montaje (9.98/10.24 kWh según revisión; 10.0 kWh útiles DC en ficha 5.12 kWh/unidad). Inversor 6 kW y banco sujetos a validación de revisión, firmware, BMS y acometida; instalación fija, paneles y materiales de conexión cotizados aparte.'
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
      eyebrow: 'Material con QR · Tijuana y Playas de Tijuana',
      title: 'Volantes y evaluación por WhatsApp',
      img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
      detail: 'Al escanear el QR o usar WhatsApp (+52 664 329 9742) se prepara el mensaje para que tú lo revises y confirmes; no agenda citas por sí solo, y las escenas ilustrativas no sustituyen la revisión de cargas, tablero y distancias en el inmueble.'
    }
  };

  let resLoadKw = 0.35;
  let resHoursDay = 8;
  let resPvWp = 0;
  let resPeakSunH = 5;
  let resSurgeW = 700;
  let resReservePct = 5;
  let resEffPct = 90;
  let resSelfW = 75;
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

      .res-section-light-teal .btn-primary,
      .res-section-light-teal .btn-primary span,
      .res-section-light-teal .btn-secondary,
      .res-section-light-teal .btn-secondary span {
        color: var(--text-main);
      }
      .res-section-light-teal .btn-primary:hover,
      .res-section-light-teal .btn-primary:hover span {
        color: var(--grid-teal);
      }
      .res-section-light-teal .btn-secondary:hover,
      .res-section-light-teal .btn-secondary:hover span {
        color: var(--gold);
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
        background: transparent;
      }
      .res-section-light-teal .res-mode-btn {
        color: var(--text-main);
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
        gap: 0.45rem;
        background: transparent;
        align-self: flex-start;
      }
.res-mode-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  background-color: var(--bg-void);
  background-image: linear-gradient(155deg, var(--grid-teal-dim) 0%, transparent 85%);
  color: var(--text-main);
  font-family: var(--font-body);
  font-size: 0.82rem;
  font-weight: 600;
  padding: 0.62rem 1.1rem;
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease, background-image 0.2s ease, color 0.2s ease;
  border: 1px solid var(--grid-teal);
}
.res-mode-btn.active {
  background-color: var(--bg-void);
  background-image: linear-gradient(155deg, var(--gold-dim) 0%, transparent 85%);
  color: var(--gold-bright);
  font-weight: 700;
  border-color: var(--gold-bright);
}
.res-mode-btn:not(.active):hover {
  background-image: linear-gradient(155deg, var(--gold-dim) 0%, transparent 85%);
  color: var(--gold);
  border-color: var(--gold);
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
        gap: 0.45rem;
        background: transparent;
      }
      .res-op-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background-color: var(--bg-void);
        background-image: linear-gradient(155deg, var(--grid-teal-dim) 0%, transparent 85%);
        color: var(--text-main);
        font-family: var(--font-mono);
        font-size: 0.74rem;
        font-weight: 700;
        padding: 0.65rem 0.55rem;
        cursor: pointer;
        transition: background-color 0.2s ease, background-image 0.2s ease, color 0.2s ease;
        border: none !important;
        outline: none !important;
      }
      .res-op-btn.active {
        background-color: var(--bg-void);
        background-image: linear-gradient(155deg, var(--gold-dim) 0%, transparent 85%);
        color: var(--gold-bright);
        border: none !important;
        outline: none !important;
      }
      .res-op-btn:not(.active):hover {
        background-image: linear-gradient(155deg, var(--gold-dim) 0%, transparent 85%);
        color: var(--gold);
        border: none !important;
        outline: none !important;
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

      .res-extra-inputs {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 0.75rem;
        margin-top: 0.9rem;
      }
      .res-mini-field {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        font-family: var(--font-mono);
        font-size: 0.72rem;
      }
      .res-mini-field input {
        width: 100%;
        padding: 0.42rem 0.55rem;
        background: var(--bg-void);
        color: var(--text-main);
        border: 1px solid var(--border-strong);
        font-family: var(--font-mono);
        font-size: 0.8rem;
      }
      .res-section-light-teal .res-mini-field input {
        background: #ffffff;
        color: #0f172a;
        border-color: rgba(15, 23, 42, 0.22);
      }
      .res-sim-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 0.65rem;
        margin-top: 0.85rem;
      }
      .res-copy-feedback {
        font-family: var(--font-mono);
        font-size: 0.74rem;
        color: var(--gold-bright);
        margin-top: 0.4rem;
        min-height: 1rem;
      }

      .res-flow-card {
  background: linear-gradient(160deg, var(--bg-elevated) 0%, var(--bg-void) 100%);
  border: 1px solid var(--border-teal);
  display: flex;
  flex-direction: column;
}
.res-flow-card .schematic-viewport {
  flex: 1;
  display: flex;
  padding: 0.4rem;
}
.res-flow-canvas {
  width: 100%;
  height: 100%;
  min-height: 360px;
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

  function computeResHours() {
    const baseUsableKwh = 10.0;
    const reserveFactor = Math.max(0, Math.min(0.9, 1 - resReservePct / 100));
    const netDcKwh = baseUsableKwh * reserveFactor;
    const eff = Math.max(0.5, Math.min(1, resEffPct / 100));
    const loadKw = Math.max(0.05, resLoadKw);
    const acKw = loadKw;
    const dcDrawKw = acKw / eff + resSelfW / 1000;
    const solarBonusKwh = activeResMode === 'hibrido'
      ? (resPvWp / 1000) * resPeakSunH * 0.65
      : 0;
    const totalDcKwh = netDcKwh + solarBonusKwh;
    const hours = dcDrawKw > 0 ? totalDcKwh / dcDrawKw : 0;
    return {
      hours,
      netDcKwh,
      dcDrawKw,
      dailyAcKwh: acKw * resHoursDay
    };
  }

  function buildSummaryText() {
    const calc = computeResHours();
    return `SOLARK Residencial (Tijuana / Playas de Tijuana) · Modo: ${activeResMode} · Carga prom: ${(resLoadKw * 1000).toFixed(0)} W · Pico arranque: ${resSurgeW} W · Uso: ${resHoursDay} h/día (${calc.dailyAcKwh.toFixed(2)} kWh/día AC) · Solar: ${resPvWp} Wp / ${resPeakSunH} h pico · Supuestos: reserva ${resReservePct}%, ef. ${resEffPct}%, autoconsumo ${resSelfW} W DC · Estimación orientativa: ${calc.hours.toFixed(1)} h (${calc.netDcKwh.toFixed(2)} kWh DC disp., ${calc.dcDrawKw.toFixed(1)} W DC).`;
  }

  function updateResSim(kw) {
    resLoadKw = Math.max(0.05, Math.min(12, Number(kw) || 0.35));
    const calc = computeResHours();
    const pct = ((resLoadKw - 0.05) / (12 - 0.05)) * 100;

    const slider = document.getElementById('resLoadSlider');
    const kwEl = document.getElementById('resKwDisplay');
    const hrEl = document.getElementById('resHoursDisplay');
    const msgEl = document.getElementById('resSimNote');
    const fillEl = document.getElementById('resLoadMeterFill');
    const waLink = document.getElementById('resWaSummaryLink');

    if (slider && Math.abs(Number(slider.value) - resLoadKw) > 0.001) {
      slider.value = String(resLoadKw);
    }
    if (kwEl) kwEl.textContent = `${(resLoadKw * 1000).toFixed(0)} W (${resLoadKw.toFixed(2)} kW)`;
    if (hrEl) {
      const nextText = `${calc.hours.toFixed(1)} h`;
      if (hrEl.textContent !== nextText) {
        hrEl.textContent = nextText;
        hrEl.classList.remove('pulse');
        void hrEl.offsetWidth;
        hrEl.classList.add('pulse');
      }
    }
    if (fillEl) fillEl.style.width = `${Math.max(8, Math.min(100, pct))}%`;
    if (msgEl) {
      msgEl.textContent = `Escenario matemático orientativo (no autonomía confirmada): ${calc.dailyAcKwh.toFixed(2)} kWh/día AC · ${calc.netDcKwh.toFixed(2)} kWh DC tras reserva · ${calc.dcDrawKw.toFixed(1)} W DC · Pico ${resSurgeW} W. Revisar kW (arranque/fases/BMS) y kWh (horas); las opciones 6/10/16 kWh se cotizan aparte.`;
    }
    if (waLink) {
      const txt = encodeURIComponent(buildSummaryText());
      waLink.href = `https://wa.me/526643299742?text=${txt}`;
    }
  }

  function renderResMode(mode) {
    activeResMode = RES_MODES[mode] ? mode : 'respaldo';
    const cfg = RES_MODES[activeResMode];
    const badgeEl = document.getElementById('resModeBadge');
    const noteEl = document.getElementById('resModeNote');
    if (badgeEl) badgeEl.textContent = cfg.badge;
    if (noteEl) noteEl.textContent = cfg.note;
    updateResSim(resLoadKw);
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

  const coreX = w * 0.5;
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

  const chargeProgress = (timeMs * 0.00018) % 1;
  const socRatio = stateKey === 'discharging'
    ? Math.max(0.25, 0.85 - ((timeMs * 0.00004) % 0.55))
    : stateKey === 'charging'
      ? 0.22 + 0.76 * chargeProgress
      : 0.72;

  const topBoxW = isCompact ? Math.min(130, w * 0.4) : Math.min(185, w * 0.24);
  const topBoxH = isCompact ? 34 : 40;
  const topBoxGap = isCompact ? 16 : 36;
  const topBoxY = isCompact ? 14 : 18;
  const leftBoxX = w * 0.5 - topBoxGap * 0.5 - topBoxW;
  const rightBoxX = w * 0.5 + topBoxGap * 0.5;

  const unitCount = 4;
  const unitW = isCompact ? Math.max(32, Math.min(46, w * 0.085)) : Math.min(72, w * 0.085);
  const unitH = isCompact ? 58 : 76;
  const gap = isCompact ? 6 : 12;
  const totalW = unitCount * unitW + (unitCount - 1) * gap;
  const startX = w * 0.5 - totalW * 0.5;
  const topY = isCompact ? 74 : 92;
  const floorY = topY + unitH;

  const homeW = isCompact ? 54 : 74;
  const homeH = isCompact ? 38 : 50;
  const homeX = w * 0.5 - homeW * 0.5;
  const homeY = Math.min(h - homeH - 28, floorY + (isCompact ? 34 : 46));

  const busY = topY - 12;
  const leftCenterX = leftBoxX + topBoxW * 0.5;
  const rightCenterX = rightBoxX + topBoxW * 0.5;

  ctx.strokeStyle = gridTeal;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(leftCenterX, topBoxY + topBoxH);
  ctx.lineTo(leftCenterX, busY);
  ctx.moveTo(rightCenterX, topBoxY + topBoxH);
  ctx.lineTo(rightCenterX, busY);
  ctx.moveTo(leftCenterX, busY);
  ctx.lineTo(rightCenterX, busY);
  ctx.stroke();

  if (stateKey === 'charging') {
    const pY = topBoxY + topBoxH + phase * (busY - (topBoxY + topBoxH));
    ctx.fillStyle = gridTeal;
    ctx.fillRect(leftCenterX - 3, pY - 3, 6, 6);
    ctx.fillRect(rightCenterX - 3, pY - 3, 6, 6);
  }

  ctx.fillStyle = wallFill;
  ctx.strokeStyle = gold;
  ctx.lineWidth = 1.4;
  ctx.fillRect(leftBoxX, topBoxY, topBoxW, topBoxH);
  ctx.strokeRect(leftBoxX, topBoxY, topBoxW, topBoxH);

  ctx.fillStyle = wallFill;
  ctx.strokeStyle = gridTeal;
  ctx.lineWidth = 1.4;
  ctx.fillRect(rightBoxX, topBoxY, topBoxW, topBoxH);
  ctx.strokeRect(rightBoxX, topBoxY, topBoxW, topBoxH);

  ctx.fillStyle = goldBright;
  ctx.font = `700 ${isCompact ? '9px' : '10.5px'} ${fontBody}`;
  ctx.textAlign = 'left';
  ctx.fillText('SOL / TECHO', leftBoxX + 8, topBoxY + 15);
  ctx.fillStyle = labelMuted;
  ctx.font = `500 ${isCompact ? '8px' : '9.5px'} ${fontBody}`;
  ctx.fillText('Carga diurna', leftBoxX + 8, topBoxY + 28);

  ctx.fillStyle = gridTeal;
  ctx.font = `700 ${isCompact ? '9px' : '10.5px'} ${fontBody}`;
  ctx.fillText('RED / CFE', rightBoxX + 8, topBoxY + 15);
  ctx.fillStyle = labelMuted;
  ctx.font = `500 ${isCompact ? '8px' : '9.5px'} ${fontBody}`;
  ctx.fillText('Respaldo automático', rightBoxX + 8, topBoxY + 28);

  const cells = 6;
  const padX = isCompact ? 4 : 6;
  const headerPad = isCompact ? 12 : 16;
  const cellAreaTop = topY + headerPad;
  const cellAreaH = Math.max(20, unitH - headerPad - 6);
  const cellGap = isCompact ? 2 : 3;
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
    ctx.lineWidth = 1.5;
    ctx.fillRect(ux, topY, unitW, unitH);
    ctx.strokeRect(ux, topY, unitW, unitH);

    ctx.strokeStyle = unitTrimStroke;
    ctx.lineWidth = 1;
    ctx.strokeRect(ux + padX, topY + 4, unitW - padX * 2, isCompact ? 6 : 8);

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
    ctx.lineWidth = 1.4;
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

  ctx.strokeStyle = stateKey === 'charging' ? busMainCharge : busMainDischarge;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(startX, busY);
  ctx.lineTo(startX + totalW, busY);
  ctx.stroke();

  if (stateKey === 'charging' || stateKey === 'discharging') {
    for (let p = 0; p < 3; p++) {
      const pPhase = (phase + p / 3) % 1;
      const dirPos = flowDir >= 0 ? pPhase : (1 - pPhase);
      const pulseX = startX + dirPos * totalW;
      ctx.fillStyle = stateKey === 'charging' ? gridTeal : goldBright;
      ctx.fillRect(pulseX - 6, busY - 2.5, 12, 5);
    }
  } else {
    const capX = startX + totalW * 0.5 + Math.sin(timeMs * 0.004) * 14;
    ctx.fillStyle = goldBright;
    ctx.fillRect(capX - 6, busY - 2.5, 12, 5);
  }

  ctx.fillStyle = labelMuted;
  ctx.font = `700 ${isCompact ? '8px' : '9.5px'} ${fontBody}`;
  ctx.textAlign = 'center';
  ctx.fillText('INVERSOR + BESS', w * 0.5, floorY + 12);

  const homeAccent = stateKey === 'discharging' ? homeAccentDischarge : homeAccentDefault;
  const lineStartY = floorY + 16;
  const lineEndY = homeY - homeH * 0.45;

  ctx.strokeStyle = homeAccent;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(w * 0.5, lineStartY);
  ctx.lineTo(w * 0.5, lineEndY);
  ctx.stroke();

  if (flowDir !== 0) {
    const homePulsePos = flowDir < 0 ? phase : (1 - phase);
    const homePulseY = lineStartY + homePulsePos * (lineEndY - lineStartY);
    ctx.fillStyle = stateKey === 'discharging' ? goldBright : gridTeal;
    ctx.fillRect(w * 0.5 - 3, homePulseY - 5, 6, 10);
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

  const railY = homeY + homeH + 8;
  const railW = Math.min(totalW + 24, w * 0.68);
  const railX = w * 0.5 - railW * 0.5;
  ctx.strokeStyle = railStroke;
  ctx.lineWidth = 1;
  ctx.strokeRect(railX, railY, railW, 7);

  const barFillW = railW * socRatio;
  ctx.fillStyle = stateKey === 'charging' ? railFillCharge : railFillDefault;
  ctx.fillRect(railX, railY, barFillW, 7);

  for (let t = 1; t < 4; t++) {
    const tx = railX + (railW / 4) * t;
    ctx.beginPath();
    ctx.moveTo(tx, railY - 2);
    ctx.lineTo(tx, railY + 9);
    ctx.stroke();
  }

  const modeInfo = RES_OP_MODES[stateKey] || RES_OP_MODES.charging;
  ctx.fillStyle = labelMuted;
  ctx.font = `600 9.5px ${fontBody}`;
  ctx.textAlign = 'left';
  ctx.fillText(`CARGA: ${Math.round(socRatio * 100)}%`, railX, railY + 17);
  ctx.textAlign = 'right';
  ctx.fillStyle = stateKey === 'charging' ? gridTeal : goldBright;
  ctx.fillText(modeInfo.label, railX + railW, railY + 17);
  ctx.textAlign = 'left';
}

  function renderResCanvas(timeMs) {
  const canvas = document.getElementById('resFlowCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth || 560;
  const h = canvas.clientHeight || 380;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const goldBright = '#b47d00';
  const teal = '#255263';
  const textMain = '#ffffff';
  const textMuted = 'rgba(255, 255, 255, 0.88)';
  const fontBody = resolveColorToken('--font-body', 'sans-serif');

  const padX = Math.max(14, w * 0.05);
  const padY = Math.max(14, h * 0.05);
  const usableW = Math.max(120, w - padX * 2);
  const usableH = Math.max(160, h - padY * 2);

  const topGap = Math.max(12, usableW * 0.04);
  const boxW = Math.min(210, Math.max(64, (usableW - topGap) * 0.44));
  const topRowW = boxW * 2 + topGap;
  const leftX = w * 0.5 - topRowW * 0.5;
  const rightX = leftX + boxW + topGap;

  const gapY = Math.max(18, usableH * 0.085);
  const totalGaps = gapY * 2;
  const availBoxH = Math.max(90, usableH - totalGaps);
  const topH = Math.min(64, availBoxH * 0.28);
  const midH = Math.min(82, availBoxH * 0.38);
  const botH = Math.min(72, availBoxH * 0.34);

  const stackH = topH + midH + botH + totalGaps;
  const topY = padY + Math.max(0, (usableH - stackH) * 0.5);
  const midY = topY + topH + gapY;
  const botY = midY + midH + gapY;

  const midW = Math.min(290, Math.max(boxW, usableW * 0.72));
  const midX = w * 0.5 - midW * 0.5;

  const botW = Math.min(230, Math.max(boxW, usableW * 0.58));
  const botX = w * 0.5 - botW * 0.5;

  const goldGradTop = ctx.createLinearGradient(leftX, topY, leftX + boxW, topY + topH);
  goldGradTop.addColorStop(0, '#c48900');
  goldGradTop.addColorStop(1, '#8c5e00');

  const tealGradTop = ctx.createLinearGradient(rightX, topY, rightX + boxW, topY + topH);
  tealGradTop.addColorStop(0, '#366f85');
  tealGradTop.addColorStop(1, '#1d4352');

  const goldGradMid = ctx.createLinearGradient(midX, midY, midX + midW, midY + midH);
  goldGradMid.addColorStop(0, '#c48900');
  goldGradMid.addColorStop(1, '#8c5e00');

  const tealGradBot = ctx.createLinearGradient(botX, botY, botX + botW, botY + botH);
  tealGradBot.addColorStop(0, '#366f85');
  tealGradBot.addColorStop(1, '#1d4352');

  ctx.clearRect(0, 0, w, h);

  const pulse = (timeMs * 0.0008) % 1;

  ctx.fillStyle = goldGradTop;
  ctx.fillRect(leftX, topY, boxW, topH);

  ctx.fillStyle = tealGradTop;
  ctx.fillRect(rightX, topY, boxW, topH);

  ctx.fillStyle = goldGradMid;
  ctx.fillRect(midX, midY, midW, midH);

  ctx.fillStyle = tealGradBot;
  ctx.fillRect(botX, botY, botW, botH);

  const leftCenterX = leftX + boxW * 0.5;
  const rightCenterX = rightX + boxW * 0.5;
  const midTopY = midY;
  const midBotY = midY + midH;

  ctx.strokeStyle = goldBright;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(leftCenterX, topY + topH);
  ctx.lineTo(leftCenterX, midTopY);
  ctx.stroke();

  ctx.strokeStyle = teal;
  ctx.beginPath();
  ctx.moveTo(rightCenterX, topY + topH);
  ctx.lineTo(rightCenterX, midTopY);
  ctx.moveTo(w * 0.5, midBotY);
  ctx.lineTo(w * 0.5, botY);
  ctx.stroke();

  const leftDotY = (topY + topH) + pulse * (midTopY - (topY + topH));
  ctx.fillStyle = goldBright;
  ctx.fillRect(leftCenterX - 4, leftDotY - 4, 8, 8);

  const rightDotY = (topY + topH) + pulse * (midTopY - (topY + topH));
  ctx.fillStyle = teal;
  ctx.fillRect(rightCenterX - 4, rightDotY - 4, 8, 8);

  const outY = midBotY + pulse * (botY - midBotY);
  ctx.fillStyle = teal;
  ctx.fillRect(w * 0.5 - 4, outY - 4, 8, 8);

  const fontSize = Math.max(9.5, Math.min(11, usableW * 0.022));
  ctx.font = `600 ${fontSize}px ${fontBody}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const topLine1 = topY + topH * 0.36;
  const topLine2 = topY + topH * 0.66;
  ctx.fillStyle = textMain;
  ctx.fillText('SOL / TECHO', leftCenterX, topLine1);
  ctx.fillStyle = textMuted;
  ctx.fillText('Carga diurna', leftCenterX, topLine2);

  ctx.fillStyle = textMain;
  ctx.fillText('RED / CFE', rightCenterX, topLine1);
  ctx.fillStyle = textMuted;
  ctx.fillText('Respaldo automático', rightCenterX, topLine2);

  const midCenterX = midX + midW * 0.5;
  const midLine1 = midY + midH * 0.25;
  const midLine2 = midY + midH * 0.52;
  const midLine3 = midY + midH * 0.79;
  ctx.fillStyle = textMain;
  ctx.fillText('INVERSOR + BESS', midCenterX, midLine1);
  ctx.fillStyle = textMain;
  ctx.fillText('Onda pura < 3% THD', midCenterX, midLine2);
  ctx.fillStyle = textMuted;
  ctx.fillText('6 kW · 5.12–16.08 kWh', midCenterX, midLine3);

  const botCenterX = botX + botW * 0.5;
  const botLine1 = botY + botH * 0.26;
  const botLine2 = botY + botH * 0.53;
  const botLine3 = botY + botH * 0.8;
  ctx.fillStyle = textMain;
  ctx.fillText('HOGAR', botCenterX, botLine1);
  ctx.fillStyle = textMain;
  ctx.fillText('Sin apagones', botCenterX, botLine2);
  ctx.fillStyle = textMuted;
  ctx.fillText('Clima · Luz · Red', botCenterX, botLine3);

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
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
                  SOLARK (SOLARK.MX y SOLARK Power Bank en solarkpowerbank.manus.space) respalda viviendas en Tijuana y Playas de Tijuana, Baja California, con baterías Dyness/HOPE e inversores Growatt según lo que necesites encender y las horas buscadas.
                </p>
                <div class="hero-cta-row">
                  <button type="button" class="btn-primary add-res-sku" data-sku="BESS-RES-SPE6K">
                    <i class="fa-solid fa-cart-plus"></i>
                    <span>Agregar kit residencial</span>
                  </button>
                  <a href="https://wa.me/526643299742" target="_blank" rel="noopener noreferrer" class="btn-secondary">
                    <i class="fa-brands fa-whatsapp"></i>
                    <span>Evaluación WhatsApp · +52 664 329 9742</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="res-section res-section-elevated">
          <div class="container">
            <div class="res-section-head">
              <span class="res-eyebrow res-eyebrow-gold">Etapas 01–03 y ciclo en casa</span>
              <h2 class="res-heading">Evaluación, diseño, instalación y ciclo del banco</h2>
              <p class="res-lead">
                01 Evaluación de cargas críticas → 02 Diseño para tu inmueble → 03 Instalación cotizada por separado (instalación, paneles y materiales de conexión cotizados aparte según centro de carga, espacio, distancias y mejoras; autonomía, conexión, compatibilidad, disponibilidad y vigencia sujetas a evaluación y cotización).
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
                <span class="res-eyebrow">Autonomía doméstica · Estimador local</span>
                <h2 class="res-heading">Simulador de respaldo en casa</h2>
                <p class="res-lead">
                  Preset Hogar esencial (350 W carga promedio, 8 h/día, 0 Wp paneles, 5 h solares pico, 700 W arranque, reserva 5%, eficiencia AC 90% y autoconsumo 75 W DC de referencia publicada; 20.5 h orientativas en batería sola sobre 2.8 kWh/día AC, 9.5 kWh DC tras reserva y 463.9 W DC). Estimación educativa, no autonomía confirmada.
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
                      <div class="res-sim-hours" id="resHoursDisplay">20.5 h</div>
                    </div>
                    <strong class="calc-big-readout" id="resKwDisplay">350 W (0.35 kW)</strong>
                  </div>

                  <div class="calc-group" style="margin-top: 1.25rem; margin-bottom: 0.75rem;">
                    <div class="calc-label-header">
                      <label for="resLoadSlider">Carga promedio en hogar (preset Hogar esencial: 350 W)</label>
                      <span class="bess-tag-gold">Ref. 10 kWh útiles DC · 5% res · 90% AC</span>
                    </div>
                    <input type="range" id="resLoadSlider" min="0.05" max="12" step="0.05" value="${resLoadKw}">
                  </div>

                  <div class="res-extra-inputs">
                    <label class="res-mini-field">
                      <span>Horas uso/día</span>
                      <input type="number" id="resHoursInput" min="1" max="24" step="1" value="${resHoursDay}">
                    </label>
                    <label class="res-mini-field">
                      <span>Pico arranque (W)</span>
                      <input type="number" id="resSurgeInput" min="0" max="25000" step="50" value="${resSurgeW}">
                    </label>
                    <label class="res-mini-field">
                      <span>Paneles (Wp) · H solar pico</span>
                      <input type="number" id="resPvInput" min="0" max="25000" step="100" value="${resPvWp}">
                    </label>
                    <label class="res-mini-field">
                      <span>Reserva % · Ef. % · Autocons. W DC</span>
                      <input type="number" id="resSelfInput" min="0" max="500" step="5" value="${resSelfW}">
                    </label>
                  </div>

                  <div class="res-meter-track" style="margin-top: 0.85rem;">
                    <div class="res-meter-fill" id="resLoadMeterFill" style="width: 12%;"></div>
                  </div>
                </div>

                <div>
                  <p class="bess-note" id="resSimNote" style="margin-bottom: 0.6rem;"></p>
                  <p class="res-sim-mode-note" id="resModeNote"></p>
                  <div class="res-sim-actions">
                    <button type="button" class="btn-secondary" id="resCopySummaryBtn">
                      <i class="fa-solid fa-copy"></i>
                      <span>Copiar mi resumen de cargas</span>
                    </button>
                    <a id="resWaSummaryLink" href="https://wa.me/526643299742" target="_blank" rel="noopener noreferrer" class="btn-primary">
                      <i class="fa-brands fa-whatsapp"></i>
                      <span>Enviar mi resumen a SOLARK por WhatsApp</span>
                    </a>
                  </div>
                  <div class="res-copy-feedback" id="resCopyFeedback"></div>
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
              <span class="res-eyebrow">Continuidad, cargas críticas y paneles</span>
              <h2 class="res-heading">Cargas del hogar, solares y red CFE</h2>
              <p class="res-lead">
                En el perfil 01 Hogar, las cargas críticas de referencia son refrigerador, iluminación, internet y seguridad: no todo entra automáticamente al respaldo ni pueden respaldarse todos los circuitos sin coincidir potencia, tensión y transferencia aprobada, ni garantizar depender indefinidamente de CFE durante semanas solo con batería sin considerar generación solar, clima, sombras, orientación y temporada.
              </p>
            </div>

            <div class="res-visual-showcase">
              <div class="res-photo-frame">
                <img
                  src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80"
                  alt="Paneles solares residenciales bajo cielo despejado"
                >
                <div class="res-photo-caption">
                  <strong>01 Cuando hay sol y 03 Corte prolongado</strong>
                  <span>Apoyo y recarga en isla según diseño</span>
                </div>
              </div>
              <div class="res-photo-frame">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
                  alt="Interior residencial iluminado con arquitectura contemporánea"
                >
                <div class="res-photo-caption">
                  <strong>02 Cuando falla CFE</strong>
                  <span>Aísla de CFE · Solo circuitos críticos</span>
                </div>
              </div>
            </div>

            <div class="res-compare-grid">
              <article class="res-compare-card">
                <span class="res-card-label">Paneles con CFE · Tarifas 1/1A–1F y DAC</span>
                <h3><i class="fa-solid fa-solar-panel"></i>Compensación sin descuento nocturno general</h3>
                <p>
                  Quienes ya tienen paneles pueden almacenar energía en banco con inversor híbrido compatible y, con función de respaldo y transferencia adecuada que aísle de CFE en un corte, alimentar solo circuitos críticos definidos (revisando inversor existente, compatibilidad, transferencia, tablero y cargas). En tarifas domésticas CFE (1/1A–1F y DAC) no hay descuento nocturno general ni ahorro garantizado por cargar de noche, y no se autoriza inyección a CFE por cuenta propia.
                </p>
              </article>

              <article class="res-compare-card is-featured">
                <span class="res-card-label">Growatt SPE 6000 US + MPPT · Operación en isla</span>
                <h3><i class="fa-solid fa-battery-three-quarters"></i>Recarga CFE y doble MPPT</h3>
                <p>
                  Admite recarga desde CFE y doble MPPT para opción solar (el PV recomendado de 9 kWp no implica que incluya paneles ni se autoriza inyección por cuenta propia). En 01 Cuando hay sol atiende cargas y carga batería; en 02 Cuando falla CFE aísla y respalda circuitos elegidos; en 03 Si el corte se prolonga, con sol y equipo en isla apoya cargas y recarga el banco según clima, sombras, orientación y temporada.
                </p>
              </article>
            </div>

            <div class="res-strip-3">
              <div>
                <strong><i class="fa-solid fa-snowflake"></i>Refrigerador, luz, internet y seguridad</strong>
                Cargas de referencia del perfil 01 Hogar: no todo entra de forma automática ni se respaldan todos los circuitos sin coincidencia técnica.
              </div>
              <div>
                <strong><i class="fa-solid fa-sliders"></i>01 Distancia · 02 Circuitos · 03 Conexión · 04 Solar</strong>
                Antes de instalar se revisan distancias, circuitos y arranques simultáneos, conexión (127 V / 220 V vs. ref. US 120/240 V, fases, breakers, conductor, neutro, puesta a tierra y selector/bypass manual I–0–II) y solar (paneles, estructura, orientación, cableado y sombras).
              </div>
              <div>
                <strong><i class="fa-solid fa-shield-halved"></i>Aislamiento I–0–II y sin puentes</strong>
                El selector/bypass manual I–0–II sirve para aislamiento o mantenimiento (no es ATS automático por sí solo). Sin puentes entre fuentes ni inyección propia.
              </div>
            </div>

            <div class="res-home-ledger">
              <div class="res-ledger-col">
                <span class="res-card-label">Potencia (kW), energía (kWh) y escalamiento</span>
                <h3 class="card-title-md" style="margin-top: 0.35rem;">kW para arranque, kWh para horas · 6 / 10 / 16 kWh</h3>
                <ul class="res-ledger-rows">
                  <li>
                    <span class="res-ledger-idx">01</span>
                    <span><strong>kW</strong> es la potencia continua del inversor para cargas simultáneas y picos de arranque (refrigeradores, bombas, compresores o aire acondicionado), limitada también por corriente de batería, BMS y fase.</span>
                  </li>
                  <li>
                    <span class="res-ledger-idx">02</span>
                    <span><strong>kWh</strong> es el "tanque" que define las horas de respaldo: sumar batería compatible agrega energía, no sube los kW del inversor (más potencia exige otra arquitectura de inversores). Opciones de <strong>6 / 10 / 16 kWh</strong> por cotizar y validar en diseño y compatibilidad, escalables hasta alimentar todo el consumo local si cumplen potencia, compatibilidad y dimensionamiento.</span>
                  </li>
                </ul>
              </div>

              <div class="res-ledger-col">
                <span class="res-card-label">Arquitectura de conexión y preguntas clave</span>
                <h3 class="card-title-md" style="margin-top: 0.35rem;">Revisión en inmueble y claridad técnica</h3>
                <ul class="res-ledger-rows">
                  <li>
                    <span class="res-ledger-idx">03</span>
                    <span>Integración: entrada CFE protegida → inversor + batería/BMS → salida protegida con selector/bypass manual I–0–II → subtablero de cargas críticas, validando acometida 127 V / 220 V (frente a 120/240 V ref. US), fases, familia de breakers, conductor, neutro y puesta a tierra continua.</span>
                  </li>
                  <li>
                    <span class="res-ledger-idx">04</span>
                    <span>Aclara antes de decidir: 3 kW y 3 kWh no son lo mismo; la autonomía real depende de cargas, picos y pérdidas; no se garantiza autosuficiencia por semanas solo con batería ni carga nocturna más barata en tarifas domésticas; instalación, paneles y todos los circuitos requieren validación y cotización aparte.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section class="res-section res-section-elevated">
          <div class="container">
            <div class="res-section-head">
              <span class="res-eyebrow res-eyebrow-gold">Kits cotizados, Dyness y hardware</span>
              <h2 class="res-heading">Equipos base, kits GROWATT + HOPE y alternativas Dyness</h2>
              <p class="res-lead">
                Instalación fija (no estación portátil); instalación, paneles y materiales de conexión no incluidos en los precios publicados. Las opciones Dyness (LFP / LiFePO4 51.2 V DC, CAN / RS485) se cotizan aparte y no heredan precios de los kits Growatt + HOPE.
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
                    <span>KIT 01 · Opción de pared · ≈ 10 kWh</span>
                  </div>
                  <h3>SPE6000US + 2× HOPE5.0L-B1</h3>
                  <div class="res-kit-amount">$72,430.40 MXN</div>
                  <ul class="res-hw-specs">
                    <li>Incluye 2 kits de montaje (9.98/10.24 kWh nominales según revisión; 10.0 kWh útiles DC en ficha 5.12 kWh/unidad antes de pérdidas AC)</li>
                    <li>Inversor Growatt SPE 6000 US (6 kW ref., conjunto por validar); visita para confirmar consumo, arranque, simultaneidad, ficha, firmware y acometida</li>
                    <li>Para refrigerador seleccionado, iluminación, internet y seguridad; instalación, paneles y conexión cotizados aparte</li>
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
                    <span>KIT 02 · Opción de piso · 14.3 kWh ficha</span>
                  </div>
                  <h3>SPE6000US + HOPE14.3L-A1</h3>
                  <div class="res-kit-amount">$93,525.09 MXN</div>
                  <ul class="res-hw-specs">
                    <li>Incluye kit de ruedas del anuncio (14.3 kWh nominales y 13.3 kWh útiles DC en ficha consultada antes de pérdidas AC)</li>
                    <li>Inversor Growatt SPE 6000 US (6 kW ref., conjunto por validar); edición exacta y accesorios de montaje sujetos a aprobación</li>
                    <li>Mayor reserva en formato de piso; instalación, paneles y materiales de conexión no incluidos</li>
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
                    <span>Por cotizar · Dyness LFP (51.2 V DC)</span>
                  </div>
                  <h3>DL5.0F (5.12) / PowerBrick SC (16.08)</h3>
                  <ul class="res-hw-specs">
                    <li><strong>Dyness DL5.0F:</strong> 5.12 kWh nominales/módulo (4.864 kWh útiles DC antes de pérdidas AC), CAN/RS485, IP20 interior; pared, rack o suelo confirmando accesorios y límites de montaje</li>
                    <li><strong>Dyness PowerBrick SC:</strong> formato de piso 16.08 kWh nominales (16.076 kWh ficha), 15.272 kWh útiles DC, pantalla LCD, CAN/RS485; ruedas/accesorios según edición y cotización</li>
                    <li>Requieren validar modelos, firmware, BMS, capacidad, potencia y disponibilidad; no heredan precios de kits Growatt + HOPE</li>
                  </ul>
                </div>
              </div>
            </div>

            <div class="res-compare-card" style="margin-top: 1.5rem;">
              <div class="bess-panel-header">
                <h3 class="card-title-md">Visor de kits, fichas Dyness y volantes QR</h3>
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
              <span class="res-eyebrow">Siguiente paso · Tijuana y Playas de Tijuana</span>
              <h2 class="res-heading">Elige cómo equipar tu hogar</h2>
              <p class="res-lead">
                Explora Nuestros equipos, Soluciones y precios, Paneles + batería, Alerta de red, Volantes con QR, Calcula tu respaldo y App de servicios ConstruyeBC; los QR y botones preparan mensaje por WhatsApp (+52 664 329 9742) que tú revisas y confirmas antes de enviar.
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

              <a href="https://wa.me/526643299742" target="_blank" rel="noopener noreferrer" class="res-img-btn">
                <img
                  src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80"
                  alt="Fachada residencial moderna con energía limpia"
                  class="res-img-btn-bg"
                >
                <div class="res-img-btn-scrim"></div>
                <div class="res-img-btn-body">
                  <span class="res-img-btn-tag">WhatsApp +52 664 329 9742</span>
                  <span class="res-img-btn-title">Pedir diagnóstico hogar</span>
                  <span class="res-img-btn-sub">Indica cargas, zona en Tijuana / Playas de Tijuana y horas buscadas; tú confirmas el envío.</span>
                  <span class="res-img-btn-action">
                    <i class="fa-solid fa-arrow-right"></i>
                    <span>Abrir WhatsApp</span>
                  </span>
                </div>
              </a>
            </div>

            <div class="res-cta-meta">
              <span>SOLARK.MX · SOLARK Power Bank (solarkpowerbank.manus.space) · Tijuana y Playas de Tijuana, B.C. · App de servicios ConstruyeBC</span>
              <a href="tel:+526643299742">+52 664 329 9742 · +52 664 362 3051 · rlara@constructorag6.com</a>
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

      const hoursInput = document.getElementById('resHoursInput');
      if (hoursInput) {
        hoursInput.addEventListener('input', (e) => {
          resHoursDay = Math.max(1, Math.min(24, Number(e.target.value) || 8));
          updateResSim(resLoadKw);
        });
      }

      const surgeInput = document.getElementById('resSurgeInput');
      if (surgeInput) {
        surgeInput.addEventListener('input', (e) => {
          resSurgeW = Math.max(0, Math.min(25000, Number(e.target.value) || 700));
          updateResSim(resLoadKw);
        });
      }

      const pvInput = document.getElementById('resPvInput');
      if (pvInput) {
        pvInput.addEventListener('input', (e) => {
          resPvWp = Math.max(0, Math.min(25000, Number(e.target.value) || 0));
          updateResSim(resLoadKw);
        });
      }

      const selfInput = document.getElementById('resSelfInput');
      if (selfInput) {
        selfInput.addEventListener('input', (e) => {
          resSelfW = Math.max(0, Math.min(500, Number(e.target.value) || 75));
          updateResSim(resLoadKw);
        });
      }

      const copyBtn = document.getElementById('resCopySummaryBtn');
      if (copyBtn) {
        copyBtn.addEventListener('click', () => {
          const text = buildSummaryText();
          const fb = document.getElementById('resCopyFeedback');
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(() => {
              if (fb) fb.textContent = 'Resumen copiado al portapapeles.';
            }).catch(() => {
              if (fb) fb.textContent = text;
            });
          } else if (fb) {
            fb.textContent = text;
          }
        });
      }

      document.querySelectorAll('.res-mode-btn:not(.res-viewer-btn)').forEach((btn) => {
        if (!btn.dataset.mode) return;
        btn.addEventListener('click', () => {
          document.querySelectorAll('.res-mode-btn[data-mode]').forEach((b) => b.classList.remove('active'));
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