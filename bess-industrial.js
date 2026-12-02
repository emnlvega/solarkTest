(function () {
  const IND_ITEM = {
    sku: 'BESS-GDMTH-300',
    name: 'Sistema BESS Industrial 300 kW (Alianza Grupo 6 × SolarK)',
    price: 3885000
  };

  const IND_KITS = [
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

  const MEDIA_GALLERY = {
    'wall-10': {
      eyebrow: 'Equipo real · Opción de pared',
      title: 'Kit 01 · SPE6000US + 2 × HOPE5.0L-B1',
      img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
      note: 'Aprox. 10 kWh nominales (9.98/10.24 kWh según revisión; 10.0 kWh útiles DC en ficha 5.12 kWh/unidad) + 2 kits de montaje. Inversor 6 kW y banco sujetos a validación de revisión, firmware, BMS y acometida; instalación, paneles y accesorios se cotizan aparte.'
    },
    'floor-14': {
      eyebrow: 'Equipo real · Opción de piso',
      title: 'Kit 02 · SPE6000US + HOPE14.3L-A1',
      img: 'https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&w=1200&q=80',
      note: '14.3 kWh nominales / 13.3 kWh útiles DC antes de pérdidas AC + kit de ruedas del anuncio. La edición exacta y accesorios de montaje deben aprobarse; no incluye instalación, paneles ni materiales de conexión.'
    },
    'dl5-5kwh': {
      eyebrow: 'Catálogo Dyness · Por cotizar',
      title: 'Dyness DL5.0F · 5.12 kWh LFP',
      img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
      note: '51.2 V DC · 4.864 kWh útiles DC por módulo antes de pérdidas AC · CAN / RS485 · IP20 uso interior (pared, rack o suelo según ficha). Imagen original de catálogo Dyness, no es instalación de SolarK; no hereda precios de kits HOPE.'
    },
    'brick-16kwh': {
      eyebrow: 'Catálogo Dyness · Por cotizar',
      title: 'Dyness PowerBrick SC · 16.08 kWh LFP',
      img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
      note: '16.076 kWh en ficha / 15.272 kWh útiles DC · 51.2 V DC · Pantalla LCD · CAN / RS485. Ruedas y accesorios según edición y cotización; no se anuncian incluidos ni se trasladan precios de kits Growatt/HOPE.'
    },
    'flyer-qr': {
      eyebrow: 'Material con QR · WhatsApp',
      title: 'Volantes y evaluación por QR',
      img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
      note: 'Los volantes y códigos QR preparan un mensaje hacia WhatsApp para revisión y envío por el usuario; no agendan citas por sí solos, y las escenas ilustrativas no sustituyen dimensionamiento en planta.'
    }
  };

  let indExecRole = 'ceo';
  let indOpMode = 'charging';
  let indMediaKey = 'wall-10';
  let indEstLoadW = 4500;
  let indEstHours = 6;
  let indEstPvWp = 0;
  let indEstPsh = 5;
  let indEstSurgeW = 9000;
  let indEstReservePct = 5;
  let indEstEffPct = 90;
  let indEstIdleW = 75;
  let indAnimId = null;

  const OP_MODES = {
    charging: {
      label: 'CARGA',
      modeText: 'Carga en horario económico',
      desc: 'El banco BESS se carga en ventanas de 3 a 5 horas desde la red o energía solar disponible, elevando el estado de carga de las celdas.'
    },
    discharging: {
      label: 'DESCARGA',
      modeText: 'Descarga y respaldo activo',
      desc: 'Las baterías entregan corriente regulada y onda pura hacia la planta y el centro de carga principal ante picos o cortes de red, cuidando cargas seleccionadas y picos de arranque.'
    },
    standby: {
      label: 'ESPERA',
      modeText: 'Modo espera / vigilancia',
      desc: 'El sistema permanece listo en espera vigilando la red local para actuar en milisegundos vía transfer switch cuando se requiera.'
    }
  };

  const ROLE_COPY = {
    ceo: {
      badge: 'Dirección General · CEO',
      title: 'Ventaja competitiva de costo regional',
      text: 'Convierte un gasto eléctrico variable e impredecible en ventaja de costo frente a otras plantas de la región, respaldado por la alianza SolarK × Grupo 6 (G6 Ventures LLC).'
    },
    ops: {
      badge: 'Operaciones · Continuidad',
      title: 'Cero paros por apagón en planta y línea',
      text: 'Respalda carga industrial incluyendo líneas de producción, carga en ventanas de 3 a 5 horas, entrega corriente regulada y entra en milisegundos vía transfer switch.'
    },
    cfo: {
      badge: 'Finanzas · CFO / Controller',
      title: 'ROI medible y esquemas flexibles',
      text: 'Presupuesto de energía predecible y retorno medible contra historial real CFE, con compra directa (CAPEX), PPA sin inversión inicial o financiamiento directo con fianza (70% anticipo).'
    }
  };

  function resolveColorToken(tokenName, fallback) {
    const root = getComputedStyle(document.documentElement);
    const val = root.getPropertyValue(tokenName).trim();
    return val || fallback;
  }

  function injectBessIndStyles() {
    if (document.getElementById('bessIndVariedStyles')) return;
    const style = document.createElement('style');
    style.id = 'bessIndVariedStyles';
    style.textContent = `
      .ind-band {
        padding: 4.5rem 0;
        border-bottom: 1px solid var(--border);
      }
      .ind-band-teal {
        background:
          radial-gradient(ellipse at top left, var(--grid-teal-dim), transparent 62%),
          linear-gradient(180deg, var(--bg-surface) 0%, var(--bg-void) 100%);
      }
      .ind-band-light {
        background:
          radial-gradient(ellipse at 12% 10%, rgba(111, 158, 176, 0.24), transparent 55%),
          radial-gradient(ellipse at 88% 82%, rgba(212, 175, 55, 0.16), transparent 58%),
          linear-gradient(155deg, #f8fbfd 0%, #edf4f7 52%, #f7f4eb 100%);
        color: #0f172a;
      }
      .ind-band-light h2,
      .ind-band-light h3,
      .ind-band-light strong {
        color: #0f172a;
      }
      .ind-band-light p,
      .ind-band-light span,
      .ind-band-light li,
      .ind-band-light th,
      .ind-band-light td,
      .ind-band-light label,
      .ind-band-light .bess-note,
      .ind-band-light .bess-table th,
      .ind-band-light .bess-table td,
      .ind-band-light .ind-matrix-list li {
        color: #334155;
      }
      .ind-band-light .ind-kicker {
        color: #255263;
      }
      .ind-band-light .ind-kicker-gold,
      .ind-band-light .ind-matrix-metric,
      .ind-band-light .bess-step-num {
        color: #9a6b00;
      }
      .ind-band-light .ind-matrix-cell {
        background: linear-gradient(160deg, #ffffff 0%, #eef5f8 65%, #f9f6ee 100%);
        border: 1px solid rgba(37, 82, 99, 0.18);
      }
      .ind-band-light .ind-card-teal {
        background: linear-gradient(155deg, #e8f2f6 0%, #f7fbfd 55%, #ffffff 100%);
        border: 1px solid rgba(37, 82, 99, 0.22);
      }
      .ind-band-light .ind-card-gold {
        background: linear-gradient(155deg, #fbf5e4 0%, #f4f8fa 55%, #ffffff 100%);
        border: 1px solid #b47d00;
      }
      .ind-band-light .ind-card-neutral {
        background: linear-gradient(165deg, #ffffff 0%, #f1f6f9 60%, #faf6ec 100%);
        border: 1px solid rgba(15, 23, 42, 0.14);
      }
      .ind-band-light .ind-role-panel {
        background: linear-gradient(140deg, rgba(111, 158, 176, 0.2) 0%, rgba(244, 248, 250, 0.92) 55%, rgba(212, 175, 55, 0.14) 100%);
        border: 1px solid rgba(37, 82, 99, 0.18);
      }
      .ind-band-light .bess-table tr.highlight-row td {
        color: #0f172a;
        background: linear-gradient(90deg, rgba(180, 125, 0, 0.12) 0%, transparent 100%);
      }
      .ind-band-light .add-kit-sku,
      .ind-band-light .add-kit-sku span,
      .ind-band-light .add-kit-sku i {
        color: #ffffff;
      }
      .ind-band-light .add-kit-sku {
        background: linear-gradient(135deg, #255263 0%, #1b3d4a 100%);
        border: 1px solid rgba(37, 82, 99, 0.35);
      }
      .ind-band-light .add-kit-sku:hover {
        background: linear-gradient(135deg, #b47d00 0%, #9a6b00 100%);
      }
      .ind-band-elevated {
        background:
          radial-gradient(ellipse at top right, var(--gold-dim), transparent 64%),
          linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-surface) 100%);
      }
      .ind-band-void {
        background:
          radial-gradient(ellipse at bottom left, var(--grid-teal-dim), transparent 58%),
          var(--bg-void);
      }

      .ind-head {
        max-width: 740px;
        margin-bottom: 2.5rem;
      }
      .ind-head.is-split {
        max-width: none;
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }
      @media (min-width: 840px) {
        .ind-head.is-split {
          flex-direction: row;
          align-items: flex-end;
          justify-content: space-between;
        }
        .ind-head.is-split > div:first-child { max-width: 640px; }
      }
      .ind-kicker {
        display: inline-block;
        font-family: var(--font-mono);
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: var(--grid-teal);
        margin-bottom: 0.6rem;
      }
      .ind-kicker-gold {
        color: var(--gold-bright);
      }
      .ind-title {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: clamp(1.9rem, 3.6vw, 2.65rem);
        line-height: 1.06;
        letter-spacing: -0.01em;
        color: var(--text-main);
        margin-bottom: 0.8rem;
      }
      .ind-lead {
        color: var(--text-muted);
        font-size: 0.98rem;
        line-height: 1.65;
        max-width: 64ch;
      }
      .ind-catalog-strip {
        display: grid;
        grid-template-columns: 1fr;
        gap: 0.9rem;
        margin-top: 1.25rem;
      }
      @media (min-width: 820px) {
        .ind-catalog-strip { grid-template-columns: repeat(3, 1fr); }
      }
      .ind-catalog-pill {
        background: linear-gradient(155deg, rgba(255, 255, 255, 0.92) 0%, rgba(237, 244, 247, 0.92) 100%);
        border: 1px solid #255263;
        padding: 0.9rem 1rem;
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
      }
      .ind-catalog-pill:nth-child(2) {
        border: 1px solid #b47d00;
      }
      .ind-catalog-pill:nth-child(3) {
        border: 1px solid #255263;
      }
      .ind-catalog-pill strong {
        font-family: var(--font-mono);
        font-size: 0.74rem;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #0f172a;
      }
      .ind-catalog-pill span {
        font-size: 0.82rem;
        line-height: 1.45;
        color: #334155;
      }

      .ind-op-stage {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.5rem;
        align-items: stretch;
      }
      @media (min-width: 980px) {
        .ind-op-stage { grid-template-columns: 1.35fr 0.65fr; }
      }
      .ind-canvas-wrap {
        background: radial-gradient(circle at 60% 45%, var(--grid-teal-dim), transparent 65%), var(--bg-void);
        border: 1px solid var(--border-teal);
        overflow: hidden;
      }
      .ind-op-canvas {
        width: 100%;
        height: 290px;
        display: block;
      }
      .ind-op-controls {
        background: linear-gradient(150deg, color-mix(in srgb, var(--grid-teal) 12%, var(--bg-elevated)) 0%, var(--bg-surface) 100%);
        padding: 1.75rem;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 1.25rem;
      }
      .com-op-group {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        border: 1px solid var(--border-strong);
        background: var(--bg-void);
      }
      .com-op-btn {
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
      .com-op-btn.active {
        background-color: var(--bg-void);
        background-image: linear-gradient(155deg, var(--gold-dim) 0%, transparent 85%);
        color: var(--gold-bright);
        border: none !important;
        outline: none !important;
      }
      .com-op-btn:not(.active):hover {
        background-image: linear-gradient(155deg, var(--gold-dim) 0%, transparent 85%);
        color: var(--gold);
        border: none !important;
        outline: none !important;
      }
      .ind-op-status {
        font-family: var(--font-display);
        font-size: 1.35rem;
        font-weight: 700;
        color: var(--gold-bright);
      }

      .ind-grid-2 {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }
      @media (min-width: 960px) {
        .ind-grid-2 { grid-template-columns: 1fr 1fr; }
      }

      .ind-matrix-3 {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.25rem;
      }
      @media (min-width: 920px) {
        .ind-matrix-3 { grid-template-columns: repeat(3, 1fr); }
      }
      .ind-matrix-cell {
        background: linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-surface) 100%);
        border: 1px solid var(--border);
        padding: 1.55rem 1.65rem;
        display: flex;
        flex-direction: column;
        gap: 0.65rem;
      }
      .ind-matrix-cell:nth-child(2) {
        border-color: var(--border-teal);
      }
      .ind-matrix-cell:nth-child(3) {
        border-color: var(--border-gold);
      }
      .ind-matrix-metric {
        font-family: var(--font-display);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--gold-bright);
      }
      .ind-matrix-list {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 0.45rem;
      }
      .ind-matrix-list li {
        font-size: 0.85rem;
        color: var(--text-muted);
        line-height: 1.48;
        padding-left: 1rem;
        position: relative;
      }
      .ind-matrix-list li::before {
        content: "";
        position: absolute;
        left: 0;
        top: 0.55em;
        width: 5px;
        height: 5px;
        background: var(--grid-teal);
      }

      .ind-card-teal {
        background: linear-gradient(155deg, color-mix(in srgb, var(--grid-teal) 14%, var(--bg-elevated)) 0%, var(--bg-surface) 100%);
        padding: 1.85rem;
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }
      .ind-card-gold {
        background: linear-gradient(155deg, color-mix(in srgb, var(--gold) 14%, var(--bg-elevated)) 0%, var(--bg-surface) 100%);
        border: 1px solid var(--border-gold);
        padding: 1.85rem;
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }
      .ind-card-neutral {
        background: linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-surface) 100%);
        padding: 1.85rem;
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }

      .ind-photo-banner {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.25rem;
        margin-bottom: 1.75rem;
      }
      @media (min-width: 900px) {
        .ind-photo-banner { grid-template-columns: repeat(2, 1fr); }
      }
      .ind-photo-box {
        position: relative;
        aspect-ratio: 4 / 3;
        min-height: 290px;
        overflow: hidden;
        background: var(--bg-void);
      }
      .ind-photo-box img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        transition: transform 0.55s cubic-bezier(0.2, 0.7, 0.2, 1);
      }
      .ind-photo-box:hover img {
        transform: scale(1.06);
      }
      .ind-photo-label {
        position: absolute;
        inset: auto 0 0 0;
        padding: 1.35rem 1.3rem 1rem;
        background: linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.9) 100%);
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 0.75rem;
      }
      .ind-photo-label strong {
        font-family: var(--font-display);
        font-size: 1.15rem;
        color: var(--text-main);
      }
      .ind-photo-label span {
        font-family: var(--font-mono);
        font-size: 0.74rem;
        color: var(--gold-bright);
      }

      .ind-hw-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.35rem;
      }
      @media (min-width: 920px) {
        .ind-hw-grid { grid-template-columns: repeat(3, 1fr); }
      }
      .ind-hw-item {
        background: linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-surface) 100%);
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }
      .ind-hw-item:nth-child(1) { border-top: 3px solid var(--grid-teal); }
      .ind-hw-item:nth-child(2) { border-top: 3px solid var(--gold); }
      .ind-hw-item:nth-child(3) { border-top: 3px solid var(--gold-bright); }

      .ind-hw-media {
        aspect-ratio: 4 / 3;
        min-height: 220px;
        overflow: hidden;
        background: var(--bg-void);
      }
      .ind-hw-media img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        transition: transform 0.5s ease;
      }
      .ind-hw-item:hover .ind-hw-media img {
        transform: scale(1.06);
      }
      .ind-hw-body {
        padding: 1.45rem 1.55rem 1.65rem;
        display: flex;
        flex-direction: column;
        gap: 0.7rem;
      }
      .ind-hw-body h3 {
        font-family: var(--font-display);
        font-size: 1.38rem;
        font-weight: 700;
        color: var(--text-main);
      }

      .ind-role-panel {
        background: linear-gradient(135deg, var(--grid-teal-dim) 0%, var(--bg-void) 100%);
        padding: 1.35rem;
        display: flex;
        flex-direction: column;
        gap: 0.55rem;
      }

      .ind-kit-price {
        font-family: var(--font-display);
        font-size: 1.5rem;
        font-weight: 700;
        color: var(--gold-bright);
      }
      .ind-viewer-box {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.25rem;
        align-items: center;
      }
      @media (min-width: 820px) {
        .ind-viewer-box { grid-template-columns: 0.95fr 1.05fr; }
      }
      .ind-viewer-frame {
        aspect-ratio: 4 / 3;
        overflow: hidden;
        background: var(--bg-void);
        border: 1px solid var(--border-teal);
      }
      .ind-viewer-frame img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .ind-media-strip {
        display: flex;
        flex-wrap: wrap;
        gap: 0.45rem;
        padding: 0.35rem;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.85) 0%, rgba(232, 242, 246, 0.95) 100%);
        border: 1px solid rgba(37, 82, 99, 0.22);
      }
      .ind-media-chip {
        flex: 1 1 auto;
        min-width: 105px;
        background: transparent;
        border: none;
        border-bottom: 2px solid transparent;
        color: #1e293b;
        font-family: var(--font-mono);
        font-size: 0.72rem;
        font-weight: 700;
        padding: 0.58rem 0.7rem;
        cursor: pointer;
        text-align: center;
        transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
      }
      .ind-media-chip.active {
        background: linear-gradient(135deg, #255263 0%, #1b3d4a 100%);
        border-bottom-color: #b47d00;
        color: #ffffff;
      }
      .ind-media-chip:not(.active):hover {
        background: rgba(37, 82, 99, 0.1);
        border-bottom-color: #b47d00;
        color: #0f172a;
      }

      .ind-est-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.5rem;
        align-items: start;
      }
      @media (min-width: 960px) {
        .ind-est-grid { grid-template-columns: 1.15fr 0.85fr; }
      }
      .ind-slider-row {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
      }
      .ind-slider-top {
        display: flex;
        justify-content: space-between;
        font-family: var(--font-mono);
        font-size: 0.78rem;
      }
      .ind-slider-inputs {
        display: grid;
        grid-template-columns: 1fr 86px;
        gap: 0.65rem;
        align-items: center;
      }
      .ind-num-input {
        background: var(--bg-void);
        color: var(--text-main);
        border: 1px solid var(--border-strong);
        padding: 0.38rem 0.5rem;
        font-family: var(--font-mono);
        font-size: 0.82rem;
      }
      .ind-est-metrics {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 0.85rem;
      }
      .ind-est-kpi {
        background: var(--bg-void);
        border: 1px solid var(--border);
        padding: 0.85rem;
      }
      .ind-est-kpi strong {
        display: block;
        font-family: var(--font-display);
        font-size: 1.25rem;
        color: var(--gold-bright);
      }

      .ind-img-cta-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.25rem;
      }
      @media (min-width: 900px) {
        .ind-img-cta-grid { grid-template-columns: repeat(3, 1fr); }
      }

      .ind-photo-btn {
        position: relative;
        display: flex;
        align-items: flex-end;
        min-height: 270px;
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
      .ind-photo-btn:hover {
        border-color: var(--gold-bright);
        box-shadow: var(--shadow-elevation);
      }
      .ind-photo-btn-img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: 0.44;
        filter: saturate(0.85) contrast(1.05);
        transition: transform 0.55s cubic-bezier(0.2, 0.7, 0.2, 1), opacity 0.35s ease, filter 0.35s ease;
        z-index: 0;
      }
      .ind-photo-btn:hover .ind-photo-btn-img {
        transform: scale(1.08);
        opacity: 0.64;
        filter: saturate(1.12) contrast(1.1);
      }
      .ind-photo-btn-scrim {
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.9) 100%);
        transition: background 0.3s ease;
        z-index: 1;
      }
      .ind-photo-btn:hover .ind-photo-btn-scrim {
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.12) 0%, rgba(0, 0, 0, 0.84) 100%);
      }
      .ind-photo-btn-content {
        position: relative;
        z-index: 2;
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 0.45rem;
        transform: translateY(0);
        transition: transform 0.3s cubic-bezier(0.2, 0.7, 0.2, 1);
      }
      .ind-photo-btn:hover .ind-photo-btn-content {
        transform: translateY(-4px);
      }
      .ind-photo-btn-eyebrow {
        font-family: var(--font-mono);
        font-size: 0.7rem;
        font-weight: 700;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--gold-bright);
      }
      .ind-photo-btn-title {
        font-family: var(--font-display);
        font-size: 1.42rem;
        font-weight: 700;
        line-height: 1.12;
        color: var(--text-main);
      }
      .ind-photo-btn-desc {
        font-size: 0.85rem;
        color: var(--text-muted);
        line-height: 1.45;
      }
      .ind-photo-btn-cta {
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
      .ind-photo-btn-cta i {
        transition: transform 0.28s cubic-bezier(0.2, 0.7, 0.2, 1);
      }
      .ind-photo-btn:hover .ind-photo-btn-cta {
        color: var(--text-main);
      }
      .ind-photo-btn:hover .ind-photo-btn-cta i {
        transform: translateX(6px) scale(1.12);
      }

      @media (max-width: 899px) {
        .bess-sub-hero .hero-content-layer {
          padding-left: 1.25rem;
          padding-right: 1.25rem;
        }
        .ind-band {
          padding: 3rem 0;
        }
        .ind-op-canvas {
          height: 205px;
        }
        .ind-op-controls {
          padding: 1.2rem;
          gap: 0.9rem;
        }
        .ind-photo-banner {
          display: flex;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          gap: 0.85rem;
          padding-bottom: 0.4rem;
          margin-bottom: 1.4rem;
          scrollbar-width: none;
        }
        .ind-photo-banner::-webkit-scrollbar {
          display: none;
        }
        .ind-photo-box {
          flex: 0 0 82%;
          aspect-ratio: 4 / 3;
          min-height: 215px;
          scroll-snap-align: start;
        }
        .ind-grid-2 {
          gap: 1rem;
        }
        .ind-card-teal,
        .ind-card-gold,
        .ind-card-neutral,
        .ind-matrix-cell {
          padding: 1.15rem;
          gap: 0.75rem;
        }
        .ind-card-teal .bess-table,
        .ind-card-gold .bess-table {
          font-size: 0.78rem;
        }
        .ind-card-teal .bess-table th,
        .ind-card-teal .bess-table td,
        .ind-card-gold .bess-table th,
        .ind-card-gold .bess-table td {
          padding: 0.5rem 0.4rem;
        }
        .ind-hw-grid {
          display: flex;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          gap: 0.85rem;
          padding-bottom: 0.4rem;
          scrollbar-width: none;
        }
        .ind-hw-grid::-webkit-scrollbar {
          display: none;
        }
        .ind-hw-item {
          flex: 0 0 82%;
          scroll-snap-align: start;
        }
        .ind-hw-media {
          aspect-ratio: 4 / 3;
          min-height: 185px;
        }
        .ind-hw-body {
          padding: 1.15rem 1.2rem 1.3rem;
          gap: 0.55rem;
        }
        .ind-hw-body h3 {
          font-size: 1.18rem;
        }
        .ind-img-cta-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.85rem;
        }
        .ind-img-cta-grid .ind-photo-btn:last-child {
          grid-column: 1 / -1;
          min-height: 205px;
        }
        .ind-photo-btn {
          min-height: 205px;
          padding: 1.1rem;
        }
        .ind-photo-btn-title {
          font-size: 1.12rem;
        }
        .ind-photo-btn-desc {
          font-size: 0.78rem;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .ind-photo-box img,
        .ind-hw-media img,
        .ind-photo-btn-img,
        .ind-photo-btn-content,
        .ind-photo-btn-cta i { transition: none; }
      }
    `;
    document.head.appendChild(style);
  }

  function drawFactoryStructure(ctx, fx, fy, fw, fh, isActiveLoad, accentColor, timeMs) {
    const bayH = fh * 0.68;
    const bayY = fy + fh - bayH;
    const sawtoothTopY = fy;
    const wallFill = resolveColorToken('--house-wall-fill', resolveColorToken('--bg-surface', '#121212'));
    const roofFill = resolveColorToken('--house-roof-fill', resolveColorToken('--bg-elevated', '#1c1c1c'));
    const doorFill = resolveColorToken('--house-door-fill', resolveColorToken('--bg-void', '#080808'));
    const doorStroke = resolveColorToken('--house-door-stroke', resolveColorToken('--border-strong', '#444444'));
    const goldBright = resolveColorToken('--gold-bright', resolveColorToken('--gold', '#f5b82e'));
    const gridTeal = resolveColorToken('--grid-teal', resolveColorToken('--gold', '#14b8a6'));
    const bgSurface = resolveColorToken('--bg-surface', resolveColorToken('--bg-void', '#121212'));

    const stackW = Math.max(6, fw * 0.12);
    const stackH = fh * 0.42;
    const stackX = fx + fw * 0.74;
    const stackY = sawtoothTopY - stackH * 0.55;

    ctx.fillStyle = roofFill;
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 1.4;
    ctx.fillRect(stackX, stackY, stackW, stackH);
    ctx.strokeRect(stackX, stackY, stackW, stackH);

    if (isActiveLoad) {
      const puffAlpha = 0.25 + 0.15 * Math.sin(timeMs * 0.005);
      ctx.fillStyle = `color-mix(in srgb, ${gridTeal} ${Math.round(puffAlpha * 100)}%, transparent)`;
      ctx.beginPath();
      ctx.arc(stackX + stackW * 0.5, stackY - 6, Math.max(4, stackW * 0.55), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = wallFill;
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 1.6;
    ctx.fillRect(fx, bayY, fw, bayH);
    ctx.strokeRect(fx, bayY, fw, bayH);

    const teeth = 2;
    const toothW = fw / teeth;
    ctx.fillStyle = roofFill;
    ctx.beginPath();
    ctx.moveTo(fx, bayY);
    for (let t = 0; t < teeth; t++) {
      const x0 = fx + t * toothW;
      const xMid = x0 + toothW * 0.72;
      const x1 = x0 + toothW;
      ctx.lineTo(xMid, sawtoothTopY);
      ctx.lineTo(x1, bayY);
    }
    ctx.lineTo(fx, bayY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    const winW = fw * 0.16;
    const winH = bayH * 0.24;
    const winY = bayY + bayH * 0.18;
    const glow = isActiveLoad ? (0.35 + 0.25 * Math.sin(timeMs * 0.005)) : 0.08;

    [0.1, 0.32, 0.54].forEach((rx) => {
      const wx = fx + fw * rx;
      ctx.fillStyle = isActiveLoad
        ? `color-mix(in srgb, ${goldBright} ${Math.round(glow * 100)}%, transparent)`
        : `color-mix(in srgb, ${bgSurface} 75%, transparent)`;
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 1;
      ctx.fillRect(wx, winY, winW, winH);
      ctx.strokeRect(wx, winY, winW, winH);
    });

    const bayDoorW = fw * 0.28;
    const bayDoorH = bayH * 0.42;
    const bayDoorX = fx + fw * 0.12;
    const bayDoorY = bayY + bayH - bayDoorH;
    ctx.fillStyle = doorFill;
    ctx.strokeStyle = doorStroke;
    ctx.fillRect(bayDoorX, bayDoorY, bayDoorW, bayDoorH);
    ctx.strokeRect(bayDoorX, bayDoorY, bayDoorW, bayDoorH);

    const slats = 4;
    for (let s = 1; s < slats; s++) {
      const sy = bayDoorY + (bayDoorH / slats) * s;
      ctx.beginPath();
      ctx.moveTo(bayDoorX, sy);
      ctx.lineTo(bayDoorX + bayDoorW, sy);
      ctx.stroke();
    }
  }

  function renderIndCycleCanvas(timeMs) {
    const canvas = document.getElementById('indCycleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth || 720;
    const h = canvas.clientHeight || 290;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const stateKey = indOpMode;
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
    const factoryAccentDischarge = resolveColorToken('--canvas-home-accent-discharge', goldBright);
    const factoryAccentDefault = resolveColorToken('--canvas-home-accent-default', gridTeal);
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

    const floorY = h * 0.73;
    const unitCount = 4;
    const unitW = isCompact ? Math.max(36, Math.min(52, w * 0.09)) : Math.min(84, w * 0.095);
    const unitH = isCompact ? Math.min(115, h * 0.42) : Math.min(165, h * 0.52);
    const gap = isCompact ? 6 : 14;
    const totalW = unitCount * unitW + (unitCount - 1) * gap;

    const factoryW = isCompact ? Math.max(58, Math.min(78, w * 0.15)) : Math.min(118, w * 0.135);
    const factoryH = isCompact ? Math.min(60, h * 0.22) : Math.min(86, h * 0.27);
    const factoryGap = isCompact ? 18 : 38;

    const startX = Math.max(24 + factoryW + factoryGap, Math.min(w - totalW - 20, coreX - totalW * 0.35));
    const topY = floorY - unitH;

    const chargeProgress = (timeMs * 0.00018) % 1;
    const socRatio = stateKey === 'discharging'
      ? Math.max(0.25, 0.85 - ((timeMs * 0.00004) % 0.55))
      : stateKey === 'charging'
        ? 0.22 + 0.76 * chargeProgress
        : 0.72;

    const busY = Math.max(18, topY - 22);
    const factoryX = Math.max(16, startX - factoryGap - factoryW);
    const factoryY = floorY - factoryH;
    const factoryAccent = stateKey === 'discharging' ? factoryAccentDischarge : factoryAccentDefault;
    const factoryLineY = factoryY + factoryH * 0.52;

    ctx.strokeStyle = factoryAccent;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(factoryX + factoryW, factoryLineY);
    ctx.lineTo(startX, factoryLineY);
    ctx.stroke();

    if (flowDir !== 0) {
      const factoryPulsePos = flowDir < 0 ? (1 - phase) : phase;
      const factoryPulseX = (factoryX + factoryW) + factoryPulsePos * (startX - (factoryX + factoryW));
      ctx.fillStyle = stateKey === 'discharging' ? goldBright : gridTeal;
      ctx.fillRect(factoryPulseX - 6, factoryLineY - 2.5, 12, 5);
    }

    drawFactoryStructure(
      ctx,
      factoryX,
      factoryY,
      factoryW,
      factoryH,
      stateKey === 'discharging' || stateKey === 'standby',
      factoryAccent,
      timeMs
    );

    ctx.fillStyle = labelMuted;
    ctx.font = `600 ${isCompact ? '8.5px' : '10px'} ${fontBody}`;
    ctx.textAlign = 'left';
    ctx.fillText('PLANTA / NAVE', factoryX, floorY + 13);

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

    const busLeft = Math.max(12, factoryX + factoryW);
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

    const modeInfo = OP_MODES[stateKey] || OP_MODES.charging;
    ctx.fillStyle = labelMuted;
    ctx.font = `600 10px ${fontBody}`;
    ctx.textAlign = 'left';
    ctx.fillText(`CARGA: ${Math.round(socRatio * 100)}%`, railX, railY + 20);
    ctx.textAlign = 'right';
    ctx.fillStyle = stateKey === 'charging' ? gridTeal : goldBright;
    ctx.fillText(modeInfo.label, railX + railW, railY + 20);
    ctx.textAlign = 'left';
  }

  function loopIndCycleCanvas(now) {
    renderIndCycleCanvas(now || 0);
    if (window.state && window.state.activeRoute === 'bess-industrial') {
      indAnimId = requestAnimationFrame(loopIndCycleCanvas);
    }
  }

  function updateOpMode(modeKey) {
    indOpMode = OP_MODES[modeKey] ? modeKey : 'charging';
    const info = OP_MODES[indOpMode];
    const titleEl = document.getElementById('indOpModeTitle');
    const descEl = document.getElementById('indOpModeDesc');
    if (titleEl) titleEl.textContent = info.modeText;
    if (descEl) descEl.textContent = info.desc;
    document.querySelectorAll('.com-op-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.op === indOpMode);
    });
  }

  function updateExecRole(roleKey) {
    indExecRole = ROLE_COPY[roleKey] ? roleKey : 'ceo';
    const box = document.getElementById('indRoleCard');
    if (box) {
      const data = ROLE_COPY[indExecRole];
      box.innerHTML = `
        <span class="bess-tag-teal">${data.badge}</span>
        <h3 class="card-title-md">${data.title}</h3>
        <p class="bess-note">${data.text}</p>
      `;
    }
    document.querySelectorAll('.com-op-btn[data-role]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.role === indExecRole);
    });
  }

  function updateMediaViewer(mediaKey) {
    indMediaKey = MEDIA_GALLERY[mediaKey] ? mediaKey : 'wall-10';
    const item = MEDIA_GALLERY[indMediaKey];
    const imgEl = document.getElementById('indViewerImg');
    const eyeEl = document.getElementById('indViewerEyebrow');
    const titleEl = document.getElementById('indViewerTitle');
    const noteEl = document.getElementById('indViewerNote');
    if (imgEl) {
      imgEl.src = item.img;
      imgEl.alt = item.title;
    }
    if (eyeEl) eyeEl.textContent = item.eyebrow;
    if (titleEl) titleEl.textContent = item.title;
    if (noteEl) noteEl.textContent = item.note;
    document.querySelectorAll('.ind-media-chip').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.media === indMediaKey);
    });
  }

  function computeEstimator() {
    const usableBaseKwh = 10;
    const reserveFactor = Math.max(0, Math.min(0.9, indEstReservePct / 100));
    const effFactor = Math.max(0.5, Math.min(1, indEstEffPct / 100));
    const netUsableKwh = +(usableBaseKwh * (1 - reserveFactor)).toFixed(2);
    const dcLoadW = indEstLoadW / effFactor;
    const totalDcW = dcLoadW + indEstIdleW;
    const estHours = totalDcW > 0 ? +((netUsableKwh * 1000) / totalDcW).toFixed(1) : 0;
    const dailyAcKwh = +((indEstLoadW * indEstHours) / 1000).toFixed(1);
    const dailyPvKwh = +(((indEstPvWp / 1000) * indEstPsh) * effFactor).toFixed(1);

    const dcAvailEl = document.getElementById('indEstDcAvail');
    const dcDemandEl = document.getElementById('indEstDcDemand');
    const hoursOutEl = document.getElementById('indEstHoursOut');
    const pvOutEl = document.getElementById('indEstPvOut');
    if (dcAvailEl) dcAvailEl.textContent = `${netUsableKwh} kWh`;
    if (dcDemandEl) dcDemandEl.textContent = `${Math.round(totalDcW)} W`;
    if (hoursOutEl) hoursOutEl.textContent = `${estHours} h`;
    if (pvOutEl) pvOutEl.textContent = `${dailyPvKwh} kWh/d (${dailyAcKwh} kWh uso)`;
  }

  function syncEstimatorInputs() {
    const pairs = [
      ['load', indEstLoadW],
      ['hours', indEstHours],
      ['pv', indEstPvWp],
      ['psh', indEstPsh],
      ['surge', indEstSurgeW],
      ['reserve', indEstReservePct],
      ['eff', indEstEffPct],
      ['idle', indEstIdleW]
    ];
    pairs.forEach(([key, val]) => {
      const rangeEl = document.querySelector(`.ind-est-range[data-est="${key}"]`);
      const numEl = document.querySelector(`.ind-est-num[data-est="${key}"]`);
      if (rangeEl) rangeEl.value = val;
      if (numEl) numEl.value = val;
    });
    computeEstimator();
  }

  function applyEstimatorPreset(presetKey) {
    if (presetKey === 'cedis') {
      indEstLoadW = 4500;
      indEstHours = 6;
      indEstPvWp = 0;
      indEstPsh = 5;
      indEstSurgeW = 9000;
    } else if (presetKey === 'cold') {
      indEstLoadW = 2800;
      indEstHours = 8;
      indEstPvWp = 6000;
      indEstPsh = 5;
      indEstSurgeW = 6500;
    } else {
      indEstLoadW = 1200;
      indEstHours = 10;
      indEstPvWp = 4000;
      indEstPsh = 5;
      indEstSurgeW = 2800;
    }
    syncEstimatorInputs();
  }

  function buildEstimatorSummary() {
    return [
      `Estimación de referencia (supuestos no medidos): carga ${indEstLoadW} W, ${indEstHours} h/día, solar ${indEstPvWp} Wp (${indEstPsh} h sol), arranque ${indEstSurgeW} W.`,
      `Parámetros: reserva ${indEstReservePct}%, eficiencia ${indEstEffPct}%, autoconsumo ${indEstIdleW} W DC. Sujeto a validación de BMS, corriente, transfer switch y visita en Tijuana.`
    ].join(' ');
  }

  registerPage('bess-industrial', {
    render() {
      injectBessIndStyles();
      return `
        <section class="monumental-hero bess-sub-hero">
          <img
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1800&q=80"
            alt="Planta y nave industrial en operación continua"
            class="bess-sub-hero-img"
          >
          <div class="bess-sub-hero-overlay bess-overlay-light"></div>

          <div class="container hero-content-layer">
            <div class="hero-main-row">
              <div>
                <h1 class="hero-title">BESS Industrial: controlar el costo, proteger la continuidad</h1>
                <p class="hero-subtitle">
                  Almacenamiento trifásico y escalable en Tijuana y Playas de Tijuana para plantas, motores, bombas, compresores y subtableros en tarifa GDMTH: carga económica, respaldo local, evaluación previa en sitio y respaldo de SOLARKPOWERBANK.MANUS.SPACE, POWERED BY GRUPO 6 CONSTRUCTORA (constructorag6.com) y ConstruyeBC (construyebc.replit.app).
                </p>
                <div class="hero-cta-row">
                  <button type="button" class="btn-primary add-ind-sku">
                    <i class="fa-solid fa-cart-plus"></i>
                    <span>Agregar BESS 300 kW</span>
                  </button>
                  <a href="#cotizar" data-route="cotizar" class="btn-secondary">
                    <i class="fa-solid fa-file-invoice-dollar"></i>
                    <span>Enviar 12 meses CFE</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="ind-band ind-band-void">
          <div class="container">
            <div class="ind-head">
              <span class="ind-kicker">Operación del banco BESS</span>
              <h2 class="ind-title">Carga, descarga y modo espera en planta</h2>
              <p class="ind-lead">
                Todo proyecto exige medición de consumos, validación de compatibilidad y cálculo específico: visualiza cómo el banco carga en ventanas de 3 a 5 horas sin prometer tiempos universales, entrega corriente regulada ante picos o cortes de red y vigila la red local.
              </p>
            </div>

            <div class="ind-op-stage">
              <div class="ind-canvas-wrap">
                <canvas id="indCycleCanvas" class="ind-op-canvas"></canvas>
              </div>
              <div class="ind-op-controls">
                <div>
                  <div class="com-op-group" role="group" aria-label="Estado operativo del BESS">
                    <button type="button" class="com-op-btn active" data-op="charging">CARGA</button>
                    <button type="button" class="com-op-btn" data-op="discharging">DESCARGA</button>
                    <button type="button" class="com-op-btn" data-op="standby">ESPERA</button>
                  </div>
                </div>
                <div>
                  <div class="ind-op-status" id="indOpModeTitle">Carga en horario económico</div>
                  <p class="bess-note" id="indOpModeDesc" style="margin-top: 0.5rem;">
                    El banco BESS se carga en ventanas de 3 a 5 horas desde la red o energía solar disponible, elevando el estado de carga de las celdas.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="ind-band ind-band-light">
          <div class="container">
            <div class="ind-head is-split">
              <div>
                <span class="ind-kicker">Contexto operativo y financiero</span>
                <h2 class="ind-title">Red aislada en Baja California y caso nave 10,000 m²</h2>
                <p class="ind-lead">
                  Baja California operó como sistema independiente con enlace a Estados Unidos y su primera línea hacia el resto del sistema nacional iniciando operación en 2026; un BESS propio absorbe variaciones y recorta cargos en GDMTH.
                </p>
              </div>
            </div>

            <div class="ind-photo-banner">
              <div class="ind-photo-box">
                <img
                  src="https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=1200&q=80"
                  alt="Infraestructura industrial y logística en corredor manufacturero"
                >
                <div class="ind-photo-label">
                  <strong>Corredor Pacífico · Otay · Natura</strong>
                  <span>Naves 8,000–18,400 m²</span>
                </div>
              </div>
              <div class="ind-photo-box">
                <img
                  src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80"
                  alt="Operación continua de maquinaria y líneas industriales"
                >
                <div class="ind-photo-label">
                  <strong>Arbitraje + Peak Shaving</strong>
                  <span>≈ $70k–$75k MXN/mes ref.</span>
                </div>
              </div>
            </div>

            <div class="ind-grid-2">
              <div class="ind-card-teal">
                <div class="bess-panel-header">
                  <h3 class="card-title-md">Costo oculto por perfil industrial</h3>
                  <span class="bess-tag-teal">Red BC · GDMTH</span>
                </div>
                <p class="bess-note">
                  Un banco BESS dimensionado para planta respalda carga industrial, incluidas líneas de producción, carga en ventanas de 3 a 5 horas (con recarga desde red limitada por corrientes del banco, inversor y circuito, sin traslados automáticos de otra tecnología) y entra en milisegundos vía transfer switch; en refrigeración sanitaria o de conservación crítica no se prueba producto sensible ni se alteran protocolos, y el respaldo no sustituye monitoreo de temperatura ni planes de contingencia.
                </p>
                <table class="bess-table">
                  <thead>
                    <tr>
                      <th>Perfil industrial</th>
                      <th>Riesgo compartido</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Propietarios de parques</td>
                      <td>Consumo en punta eleva factura consolidada más rápido que la renta</td>
                    </tr>
                    <tr>
                      <td>Arrendadores de naves</td>
                      <td>Caídas de tensión y paros generan riesgo reputacional y contractual</td>
                    </tr>
                    <tr>
                      <td>Maquiladoras</td>
                      <td>Cargos por demanda contratada, factor de potencia y energía de punta</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div class="ind-card-gold">
                <div class="bess-panel-header">
                  <h3 class="card-title-md">Caso ilustrativo: nave de 10,000 m²</h3>
                  <span class="bess-tag-gold">Modelo paramétrico</span>
                </div>
                <table class="bess-table">
                  <thead>
                    <tr>
                      <th>Parámetro / Concepto</th>
                      <th class="num">Referencia</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Demanda contratada / operación</td>
                      <td class="num">900–1,100 kVA / 500–650 kW</td>
                    </tr>
                    <tr>
                      <td>Consumo estimado / Recibo CFE</td>
                      <td class="num">180,000 kWh / ≈ $358,000 MXN</td>
                    </tr>
                    <tr>
                      <td>BESS 300 kW ($700 USD/kW · $18.50)</td>
                      <td class="num">$210,000 USD / ≈ $3,885,000 MXN</td>
                    </tr>
                    <tr>
                      <td>Arbitraje + Peak Shaving + Distribución</td>
                      <td class="num">≈ $70,000–$75,000 MXN/mes</td>
                    </tr>
                    <tr class="highlight-row">
                      <td>Payback simple estimado</td>
                      <td class="num">≈ 54 meses (≈ 4.5 años)</td>
                    </tr>
                  </tbody>
                </table>
                <p class="bess-note">
                  Esquemas: compra directa (CAPEX), PPA (financiado e instalado, sin inversión inicial) o financiamiento directo con fianza (70% anticipo). En verano aplica Punta (14:00–18:00) y en invierno la operación se ajusta al perfil estacional de la red local.
                </p>
              </div>
            </div>

            <div class="ind-matrix-3" style="margin-top: 1.5rem;">
              <div class="ind-matrix-cell">
                <span class="ind-kicker">Potencia · Etapas · MPPT</span>
                <div class="ind-matrix-metric">kW ≠ kWh · Escalamiento</div>
                <ul class="ind-matrix-list">
                  <li>Los kW definen potencia continua y picos de arranque de motores, bombas o compresores; la entrega real depende de corriente de batería, BMS, fase, temperatura, pérdidas y autoconsumo (~75 W DC ref. SPE US).</li>
                  <li>Al escalar por etapas (01 6 kWh, 02 10 kWh, 03 16 kWh por cotizar y validar), sumar batería agrega energía (kWh), no kW del inversor; en esquema con doble MPPT (ref. SPE 6000 US), PV recomendado de 9 kWp no implica paneles incluidos, sin inyección a CFE por cuenta propia y seguimiento remoto sujeto a conectividad/internet.</li>
                </ul>
              </div>

              <div class="ind-matrix-cell">
                <span class="ind-kicker">Operación solar + isla</span>
                <div class="ind-matrix-metric">Aislamiento y circuitos críticos</div>
                <ul class="ind-matrix-list">
                  <li>El EMS decide cada 15 minutos entre autoconsumo, carga de batería o exportación de excedentes según el contrato vigente, sin depender de promesas de electricidad gratuita.</li>
                  <li>Durante un corte de CFE, la transferencia debe aislar de la red para alimentar solo circuitos críticos definidos; con sol y equipo preparado para isla, los paneles apoyan cargas y recargan el banco.</li>
                </ul>
              </div>

              <div class="ind-matrix-cell">
                <span class="ind-kicker ind-kicker-gold">Revisión en sitio</span>
                <div class="ind-matrix-metric">01 Distancia · 02 Circuitos · 03 Conexión · 04 Solar</div>
                <ul class="ind-matrix-list">
                  <li>Acometida 127 V y/o 220 V (frente a 120/240 V ref. US), fases, fabricante y familia de breakers, conductores, neutro, puesta a tierra continua y selector o bypass manual I–0–II (aislamiento o mantenimiento, no ATS automático por sí solo) con subtablero de cargas críticas, sin fuentes en paralelo ni puentes entre fuentes.</li>
                  <li>La visita verifica 01 Distancia, 02 Circuitos (qué entra, qué arranca junto y qué queda fuera), 03 Conexión y 04 Solar (paneles, estructura, orientación, cableado y sombras) antes de cotizar por separado.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section class="ind-band ind-band-elevated">
          <div class="container">
            <div class="ind-head">
              <span class="ind-kicker ind-kicker-gold">Arquitectura trifásica C&amp;I</span>
              <h2 class="ind-title">Growatt WIT Serie HU y bancos Dyness</h2>
              <p class="ind-lead">
                Plataforma escalable desde gabinetes All-in-One hasta contenedores multi-MW con química LFP, monitoreo remoto sujeto a conectividad y gestión inteligente de energía.
              </p>
            </div>

            <div class="ind-hw-grid">
              <div class="ind-hw-item">
                <div class="ind-hw-media">
                  <img
                    src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80"
                    alt="Electrónica de potencia y conversión trifásica"
                  >
                </div>
                <div class="ind-hw-body">
                  <span class="bess-tag-teal">PCS Trifásico</span>
                  <h3>Growatt WIT Serie HU</h3>
                  <p class="bess-note">
                    50, 63, 75 y 100 kW, paralelo hasta 300 kW, carga desbalanceada trifásica 100%, UPS, arranque en negro, hasta 98.2% eficiencia e IP66.
                  </p>
                </div>
              </div>

              <div class="ind-hw-item">
                <div class="ind-hw-media">
                  <img
                    src="https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&w=900&q=80"
                    alt="Gabinetes modulares de almacenamiento energético LFP"
                  >
                </div>
                <div class="ind-hw-body">
                  <span class="bess-tag-gold">Gabinetes All-in-One</span>
                  <h3>Dyness DH200F / DH200Y</h3>
                  <p class="bess-note">
                    DH200F: 100 kW / 215 kWh (aire). DH200Y: 100 kW / 232 kWh (líquido, hasta 10 gabinetes / 2.3 MWh). Trifásica 400 V AC, LFP.
                  </p>
                </div>
              </div>

              <div class="ind-hw-item">
                <div class="ind-hw-media">
                  <img
                    src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80"
                    alt="Sistemas contenerizados de alta capacidad para parques y plantas"
                  >
                </div>
                <div class="ind-hw-body">
                  <span class="bess-tag-gold">Contenedor</span>
                  <h3>Dyness DH800Y</h3>
                  <p class="bess-note">
                    420 kW / 836 kWh por unidad, escalable a 4.2 MW / 16.7 MWh en contenedor de 10, 20 o 40 pies para plantas y parques de alta demanda.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="ind-band ind-band-light">
          <div class="container">
            <div class="ind-head">
              <span class="ind-kicker">Kits con precio aprobado · Growatt + HOPE</span>
              <h2 class="ind-title">Opciones de respaldo modular y catálogo de referencia</h2>
              <div class="ind-catalog-strip">
                <div class="ind-catalog-pill">
                  <strong>Kits 01 y 02 (6 kW ref.)</strong>
                  <span>Solo equipo en MXN; sin instalación, paneles ni materiales de conexión.</span>
                </div>
                <div class="ind-catalog-pill">
                  <strong>Etapas 01–03 y HOPE</strong>
                  <span>01 6 kWh, 02 10 kWh y 03 16 kWh por cotizar; HOPE5.0L-B1 y HOPE14.3L-A1 por validar.</span>
                </div>
                <div class="ind-catalog-pill">
                  <strong>Fichas Dyness LFP</strong>
                  <span>DL5.0F (5.12 kWh / 4.864 kWh DC, 51.2 V, CAN/RS485, IP20) y PowerBrick SC (16.08 / 16.076 kWh, 15.272 kWh DC, 51.2 V, LCD).</span>
                </div>
              </div>
            </div>

            <div class="ind-grid-2">
              <div class="ind-card-teal">
                <div class="bess-panel-header">
                  <h3 class="card-title-md">KIT 01 · Opción de pared</h3>
                  <span class="bess-tag-teal">≈ 10 kWh ref.</span>
                </div>
                <div class="ind-kit-price">$72,430.40 MXN</div>
                <p class="bess-note">
                  Growatt SPE 6000 US (6 kW · conjunto por validar; PV recomendado 9 kWp no incluido; MPPT doble) + 2 × HOPE5.0L-B1 + 2 kits de montaje (≈ 10 kWh nominales / 9.98–10.24 kWh según revisión; 10.0 kWh útiles DC en ficha 5.12 kWh/unidad).
                </p>
                <button type="button" class="btn-primary add-kit-sku" data-kit-index="0">
                  <i class="fa-solid fa-cart-plus"></i>
                  <span>Agregar Kit 01</span>
                </button>
              </div>

              <div class="ind-card-gold">
                <div class="bess-panel-header">
                  <h3 class="card-title-md">KIT 02 · Opción de piso</h3>
                  <span class="bess-tag-gold">14.3 kWh ref.</span>
                </div>
                <div class="ind-kit-price">$93,525.09 MXN</div>
                <p class="bess-note">
                  Growatt SPE 6000 US (6 kW · conjunto por validar) + HOPE14.3L-A1 + kit de ruedas del anuncio (14.3 kWh nominales / 13.3 kWh útiles DC antes de pérdidas AC; edición exacta y accesorios por aprobar).
                </p>
                <button type="button" class="btn-primary add-kit-sku" data-kit-index="1">
                  <i class="fa-solid fa-cart-plus"></i>
                  <span>Agregar Kit 02</span>
                </button>
              </div>
            </div>

            <div class="ind-card-neutral" style="margin-top: 1.5rem;">
              <div class="bess-panel-header">
                <h3 class="card-title-md">Visor de fichas, kits y volantes QR</h3>
                <span class="bess-tag-gold">Catálogo y campo</span>
              </div>
              <div class="ind-media-strip" role="group" aria-label="Ficha o kit en visor">
                <button type="button" class="ind-media-chip active" data-media="wall-10">Kit 01 Pared</button>
                <button type="button" class="ind-media-chip" data-media="floor-14">Kit 02 Piso</button>
                <button type="button" class="ind-media-chip" data-media="dl5-5kwh">Dyness DL5.0F</button>
                <button type="button" class="ind-media-chip" data-media="brick-16kwh">PowerBrick SC</button>
                <button type="button" class="ind-media-chip" data-media="flyer-qr">Volantes QR</button>
              </div>
              <div class="ind-viewer-box">
                <div class="ind-viewer-frame">
                  <img id="indViewerImg" src="" alt="">
                </div>
                <div class="ind-role-panel">
                  <span class="bess-tag-teal" id="indViewerEyebrow"></span>
                  <h3 class="card-title-md" id="indViewerTitle"></h3>
                  <p class="bess-note" id="indViewerNote"></p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="ind-band ind-band-elevated">
          <div class="container">
            <div class="ind-head">
              <span class="ind-kicker ind-kicker-gold">Estimador educativo · No es autonomía confirmada</span>
              <h2 class="ind-title">Simula horas orientativas y supuestos de modelado</h2>
              <p class="ind-lead">
                Cálculo local educativo sobre 10 kWh útiles DC de referencia (no medido en sitio): ajusta carga, horas, campo solar, picos de arranque y supuestos editables antes de medir en planta.
              </p>
            </div>

            <div class="ind-est-grid">
              <div class="ind-card-neutral">
                <div class="bess-panel-header">
                  <h3 class="card-title-md">Perfiles y variables de carga</h3>
                  <span class="bess-tag-teal">Supuestos editables</span>
                </div>
                <div class="com-op-group" role="group" aria-label="Perfil de carga">
                  <button type="button" class="com-op-btn ind-preset-btn active" data-preset="cedis">Cargas críticas</button>
                  <button type="button" class="com-op-btn ind-preset-btn" data-preset="cold">Refrigeración / PV</button>
                  <button type="button" class="com-op-btn ind-preset-btn" data-preset="comms">Control / Red</button>
                </div>

                <div class="ind-slider-row">
                  <div class="ind-slider-top">
                    <label for="indLoadRange">Carga promedio (W)</label>
                    <span>50 W – 12,000 W</span>
                  </div>
                  <div class="ind-slider-inputs">
                    <input id="indLoadRange" type="range" min="50" max="12000" step="50" class="ind-est-range" data-est="load">
                    <input type="number" min="50" max="12000" step="50" class="ind-num-input ind-est-num" data-est="load">
                  </div>
                </div>

                <div class="ind-slider-row">
                  <div class="ind-slider-top">
                    <label for="indHoursRange">Horas de uso por día (h/día)</label>
                    <span>1 h – 24 h</span>
                  </div>
                  <div class="ind-slider-inputs">
                    <input id="indHoursRange" type="range" min="1" max="24" step="1" class="ind-est-range" data-est="hours">
                    <input type="number" min="1" max="24" step="1" class="ind-num-input ind-est-num" data-est="hours">
                  </div>
                </div>

                <div class="ind-slider-row">
                  <div class="ind-slider-top">
                    <label for="indPvRange">Paneles conectados (Wp)</label>
                    <span>0 W – 18,000 Wp</span>
                  </div>
                  <div class="ind-slider-inputs">
                    <input id="indPvRange" type="range" min="0" max="18000" step="250" class="ind-est-range" data-est="pv">
                    <input type="number" min="0" max="18000" step="250" class="ind-num-input ind-est-num" data-est="pv">
                  </div>
                </div>

                <div class="ind-slider-row">
                  <div class="ind-slider-top">
                    <label for="indPshRange">Horas solares pico al día (h)</label>
                    <span>1 h – 8 h</span>
                  </div>
                  <div class="ind-slider-inputs">
                    <input id="indPshRange" type="range" min="1" max="8" step="0.5" class="ind-est-range" data-est="psh">
                    <input type="number" min="1" max="8" step="0.5" class="ind-num-input ind-est-num" data-est="psh">
                  </div>
                </div>

                <div class="ind-slider-row">
                  <div class="ind-slider-top">
                    <label for="indSurgeRange">Pico de arranque estimado (W)</label>
                    <span>0 W – 20,000 W</span>
                  </div>
                  <div class="ind-slider-inputs">
                    <input id="indSurgeRange" type="range" min="0" max="20000" step="100" class="ind-est-range" data-est="surge">
                    <input type="number" min="0" max="20000" step="100" class="ind-num-input ind-est-num" data-est="surge">
                  </div>
                </div>

                <div class="ind-grid-2">
                  <div class="ind-slider-row">
                    <label for="indResNum">Reserva adicional (%)</label>
                    <input id="indResNum" type="number" min="0" max="60" step="1" class="ind-num-input ind-est-num" data-est="reserve">
                  </div>
                  <div class="ind-slider-row">
                    <label for="indEffNum">Eficiencia AC (%)</label>
                    <input id="indEffNum" type="number" min="70" max="98" step="1" class="ind-num-input ind-est-num" data-est="eff">
                  </div>
                </div>

                <div class="ind-slider-row">
                  <label for="indIdleNum">Autoconsumo supuesto (W DC · ref. ~75 W SPE US)</label>
                  <input id="indIdleNum" type="number" min="0" max="500" step="5" class="ind-num-input ind-est-num" data-est="idle">
                </div>
              </div>

              <div class="ind-card-teal">
                <div class="bess-panel-header">
                  <h3 class="card-title-md">Batería sola · Escenario matemático</h3>
                  <span class="bess-tag-teal">Supuestos 100%</span>
                </div>
                <div class="ind-est-metrics">
                  <div class="ind-est-kpi">
                    <span class="bess-note">Autonomía orientativa</span>
                    <strong id="indEstHoursOut">0 h</strong>
                  </div>
                  <div class="ind-est-kpi">
                    <span class="bess-note">DC tras reserva</span>
                    <strong id="indEstDcAvail">9.5 kWh</strong>
                  </div>
                  <div class="ind-est-kpi">
                    <span class="bess-note">Demanda DC supuesta</span>
                    <strong id="indEstDcDemand">5075 W</strong>
                  </div>
                  <div class="ind-est-kpi">
                    <span class="bess-note">Solar / uso diario</span>
                    <strong id="indEstPvOut">0 kWh/d</strong>
                  </div>
                </div>
                <p class="bess-note">
                  Batería inicial y capacidad conservada supuestas al 100%; no se garantiza entrega de toda la potencia nominal ni se modelan clima horario, sombras o recarga simultánea.
                </p>
                <div class="hero-cta-row">
                  <button type="button" class="btn-secondary" id="indCopySummaryBtn">
                    <i class="fa-regular fa-copy"></i>
                    <span>Copiar resumen</span>
                  </button>
                  <a href="https://wa.me/526643623051" target="_blank" rel="noopener noreferrer" class="btn-primary" id="indWaSummaryLink">
                    <i class="fa-brands fa-whatsapp"></i>
                    <span>Revisar en WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="ind-band ind-band-light">
          <div class="container">
            <div class="ind-grid-2">
              <div class="ind-card-teal">
                <div class="bess-panel-header">
                  <h3 class="card-title-md">Aprobación ejecutiva por rol</h3>
                  <span class="bess-tag-teal">Dirección · Planta · Finanzas</span>
                </div>
                <div class="com-op-group" role="group" aria-label="Rol ejecutivo">
                  <button type="button" class="com-op-btn active" data-role="ceo">CEO</button>
                  <button type="button" class="com-op-btn" data-role="ops">Operaciones</button>
                  <button type="button" class="com-op-btn" data-role="cfo">CFO</button>
                </div>
                <div class="ind-role-panel" id="indRoleCard"></div>
              </div>

              <div class="ind-card-neutral">
                <div class="bess-panel-header">
                  <h3 class="card-title-md">Ruta de implementación</h3>
                  <span class="bess-tag-teal">Grupo 6 × SolarK</span>
                </div>
                <ol class="bess-step-list">
                  <li>
                    <span class="bess-step-num">01</span>
                    <span><strong>Análisis de facturación:</strong> 12 meses de historial CFE y curva de carga de 15 minutos.</span>
                  </li>
                  <li>
                    <span class="bess-step-num">02</span>
                    <span><strong>Dimensionamiento:</strong> Dyness DH200/DH800Y y PCS Growatt WIT para Peak Shaving real, validando compatibilidad, firmware, BMS, arranques y simultaneidad en sitio.</span>
                  </li>
                  <li>
                    <span class="bess-step-num">03</span>
                    <span><strong>Propuesta económica:</strong> ROI y recuperación sobre ahorro real con condiciones de garantía en cotización y póliza. Ricardo Lara Ferreiro · +52 664 362 3051 · rlara@constructorag6.com.</span>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section class="ind-band ind-band-elevated">
          <div class="container">
            <div class="ind-head">
              <span class="ind-kicker">Siguiente paso</span>
              <h2 class="ind-title">Inicia tu proyecto industrial</h2>
              <p class="ind-lead">
                Agrega una referencia BESS 300 kW o solicita un levantamiento técnico sobre tu facturación CFE, zona de Tijuana y perfil de carga; la visita y su fecha se confirman contigo.
              </p>
            </div>

            <div class="ind-img-cta-grid">
              <button type="button" class="ind-photo-btn add-ind-sku">
                <img
                  src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=80"
                  alt="Energía solar y almacenamiento industrial"
                  class="ind-photo-btn-img"
                >
                <div class="ind-photo-btn-scrim"></div>
                <div class="ind-photo-btn-content">
                  <span class="ind-photo-btn-eyebrow">Referencia · ≈ $3,885,000 MXN</span>
                  <span class="ind-photo-btn-title">Agregar BESS 300 kW</span>
                  <span class="ind-photo-btn-desc">Configuración base de 300 kW para arbitraje horario y peak shaving.</span>
                  <span class="ind-photo-btn-cta">
                    <i class="fa-solid fa-cart-plus"></i>
                    <span>Agregar a la lista</span>
                  </span>
                </div>
              </button>

              <a href="#cotizar" data-route="cotizar" class="ind-photo-btn">
                <img
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80"
                  alt="Análisis de consumo y facturación eléctrica industrial"
                  class="ind-photo-btn-img"
                >
                <div class="ind-photo-btn-scrim"></div>
                <div class="ind-photo-btn-content">
                  <span class="ind-photo-btn-eyebrow">Diagnóstico CFE · 12 meses</span>
                  <span class="ind-photo-btn-title">Enviar recibos CFE</span>
                  <span class="ind-photo-btn-desc">Evalúa curva de 15 minutos, demanda facturable y retorno real.</span>
                  <span class="ind-photo-btn-cta">
                    <i class="fa-solid fa-arrow-right"></i>
                    <span>Solicitar diagnóstico</span>
                  </span>
                </div>
              </a>

              <a href="tel:+526643623051" class="ind-photo-btn">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80"
                  alt="Alianza técnica Grupo 6 y SolarK en Tijuana"
                  class="ind-photo-btn-img"
                >
                <div class="ind-photo-btn-scrim"></div>
                <div class="ind-photo-btn-content">
                  <span class="ind-photo-btn-eyebrow">SolarK × Grupo 6 · Tijuana</span>
                  <span class="ind-photo-btn-title">Hablar con ingeniería</span>
                  <span class="ind-photo-btn-desc">Ricardo Lara Ferreiro · +52 664 362 3051 · rlara@constructorag6.com</span>
                  <span class="ind-photo-btn-cta">
                    <i class="fa-solid fa-phone"></i>
                    <span>Llamar ahora</span>
                  </span>
                </div>
              </a>
            </div>
          </div>
        </section>
      `;
    },
    init() {
      document.querySelectorAll('.com-op-btn[data-op]').forEach((btn) => {
        btn.addEventListener('click', () => updateOpMode(btn.dataset.op));
      });
      document.querySelectorAll('.com-op-btn[data-role]').forEach((btn) => {
        btn.addEventListener('click', () => updateExecRole(btn.dataset.role));
      });
      document.querySelectorAll('.ind-media-chip').forEach((btn) => {
        btn.addEventListener('click', () => updateMediaViewer(btn.dataset.media));
      });
      document.querySelectorAll('.ind-preset-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.ind-preset-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          applyEstimatorPreset(btn.dataset.preset);
        });
      });

      const handleEstChange = (el) => {
        const key = el.dataset.est;
        const val = Number(el.value);
        if (!Number.isFinite(val)) return;
        if (key === 'load') indEstLoadW = val;
        if (key === 'hours') indEstHours = val;
        if (key === 'pv') indEstPvWp = val;
        if (key === 'psh') indEstPsh = val;
        if (key === 'surge') indEstSurgeW = val;
        if (key === 'reserve') indEstReservePct = val;
        if (key === 'eff') indEstEffPct = val;
        if (key === 'idle') indEstIdleW = val;
        syncEstimatorInputs();
      };

      document.querySelectorAll('.ind-est-range, .ind-est-num').forEach((el) => {
        el.addEventListener('input', () => handleEstChange(el));
      });

      const copyBtn = document.getElementById('indCopySummaryBtn');
      if (copyBtn && navigator.clipboard) {
        copyBtn.addEventListener('click', () => {
          navigator.clipboard.writeText(buildEstimatorSummary()).catch(() => {});
        });
      }

      const waLink = document.getElementById('indWaSummaryLink');
      if (waLink) {
        waLink.addEventListener('click', (e) => {
          e.preventDefault();
          const text = encodeURIComponent(buildEstimatorSummary());
          window.open(`https://wa.me/526643623051?text=${text}`, '_blank', 'noopener,noreferrer');
        });
      }

      document.querySelectorAll('.add-ind-sku').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (typeof addToCart === 'function') {
            addToCart(IND_ITEM.sku, IND_ITEM.name, IND_ITEM.price, 1);
          }
        });
      });

      document.querySelectorAll('.add-kit-sku').forEach((btn) => {
        btn.addEventListener('click', () => {
          const kit = IND_KITS[Number(btn.dataset.kitIndex)];
          if (kit && typeof addToCart === 'function') {
            addToCart(kit.sku, kit.name, kit.price, 1);
          }
        });
      });

      updateOpMode(indOpMode);
      updateExecRole(indExecRole);
      updateMediaViewer(indMediaKey);
      syncEstimatorInputs();
      if (indAnimId) cancelAnimationFrame(indAnimId);
      indAnimId = requestAnimationFrame(loopIndCycleCanvas);
    }
  });
})();