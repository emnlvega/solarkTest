(function () {
  const COM_ITEM = {
    sku: 'BESS-COM-DH200F',
    name: 'Sistema BESS Comercial Dyness DH200F (100 kW / 215 kWh) + Growatt WIT',
    price: 1680000
  };

  let comTier = 100;
  let activeSeason = 'verano';
  let activeComOpMode = 'charging';
  let comCycleAnimId = null;

  const TIER_ROWS = [
    { uso: 25, kwh: 5000, ahorro: 3020, efecto: 'Cargas críticas y respaldo básico' },
    { uso: 50, kwh: 10000, ahorro: 6040, efecto: 'Gestión parcial de demanda punta' },
    { uso: 75, kwh: 15000, ahorro: 9060, efecto: 'Optimización avanzada de costos' },
    { uso: 100, kwh: 20000, ahorro: 12080, efecto: 'Arbitraje total del periodo punta' }
  ];

  const COM_OP_MODES = {
    charging: {
      label: 'CARGA',
      modeText: 'Carga en horario Base económico',
      desc: 'El banco comercial carga a menor costo tarifario para acumular energía antes de los bloques de mayor precio.'
    },
    discharging: {
      label: 'DESCARGA',
      modeText: 'Descarga en Punta y respaldo comercial',
      desc: 'Suministra energía regulada a punto de venta, cobro, CCTV, comunicación, iluminación esencial y refrigeración o cadena fría seleccionada para frenar el costo de punta.'
    },
    standby: {
      label: 'ESPERA',
      modeText: 'Modo espera y vigilancia de red',
      desc: 'Mantiene el banco listo en espera vigilando calidad de energía y picos de demanda; los circuitos críticos y transferencia se validan según acometida, tablero y arranques.'
    }
  };

  const SEASON_SCHEDULES = {
    verano: {
      label: 'Verano (1 de mayo a octubre)',
      note: 'Punta de 14:00 a 18:00 a $1.2850/kWh. Carga en horario económico y descarga en Punta.',
      hours: Array.from({ length: 24 }, (_, h) => {
        if (h >= 14 && h < 18) return { h, period: 'punta', action: 'discharge', level: 100, price: 1.2850 };
        if (h >= 1 && h < 6) return { h, period: 'base', action: 'charge', level: 48, price: 0.6129 };
        return { h, period: 'intermedio', action: 'standby', level: 66, price: 0.8500 };
      })
    },
    invierno: {
      label: 'Invierno (noviembre a abril)',
      note: 'Sin Punta formal en Baja California; carga en Base y cubre Intermedio (17:00–22:00).',
      hours: Array.from({ length: 24 }, (_, h) => {
        if (h >= 17 && h < 22) return { h, period: 'intermedio', action: 'discharge', level: 78, price: 0.8500 };
        if (h >= 1 && h < 6) return { h, period: 'base', action: 'charge', level: 48, price: 0.6129 };
        return { h, period: 'base', action: 'standby', level: 48, price: 0.6129 };
      })
    }
  };

  function resolveColorToken(tokenName, fallback) {
    const root = getComputedStyle(document.documentElement);
    const val = root.getPropertyValue(tokenName).trim();
    return val || fallback;
  }

  function injectBessComStyles() {
    if (document.getElementById('bessComVariedStyles')) return;
    const style = document.createElement('style');
    style.id = 'bessComVariedStyles';
    style.textContent = `
      .com-section {
        padding: 4.5rem 0;
        border-bottom: 1px solid var(--border);
      }
      .com-section-teal {
        background:
          radial-gradient(ellipse at top left, var(--grid-teal-dim), transparent 62%),
          linear-gradient(180deg, var(--bg-surface) 0%, var(--bg-void) 100%);
      }
      .com-section-light {
        background:
          radial-gradient(ellipse at top right, rgba(111, 158, 176, 0.16), transparent 60%),
          linear-gradient(160deg, #ffffff 0%, #f4f8fa 100%);
        color: #0f172a;
      }
      .com-section-light h2,
      .com-section-light h3,
      .com-section-light strong {
        color: #0f172a;
      }
      .com-section-light p,
      .com-section-light span,
      .com-section-light label {
        color: #334155;
      }
      .com-section-light .com-eyebrow {
        color: #255263;
      }
      .com-section-light .com-dual-label {
        color: #255263;
      }
      .com-section-light .com-season-toggle {
        background: var(--bg-void);
        border: 1px solid var(--border-strong);
      }
      .com-section-light .com-season-btn {
        color: var(--text-main);
      }
      .com-section-light .com-season-btn.active {
        color: var(--gold-bright);
      }
      .com-section-light .com-season-btn:not(.active):hover {
        color: var(--gold);
      }
      .com-section-light .com-chart-card {
        background: linear-gradient(160deg, #ffffff 0%, #f4f8fa 100%);
        border-color: rgba(15, 23, 42, 0.14);
      }
      .com-section-light .com-chart-note,
      .com-section-light .com-chart-legend,
      .com-section-light .com-chart-actions {
        color: #334155;
      }
      .com-section-light .com-chart-legend i.is-mid {
        background: rgba(15, 23, 42, 0.28);
      }
      .com-section-light .com-reloj-track {
        border-bottom-color: rgba(15, 23, 42, 0.2);
      }
      .com-section-light .com-reloj-bar.period-base {
        background: linear-gradient(180deg, rgba(37, 82, 99, 0.72), rgba(37, 82, 99, 0.24));
      }
      .com-section-light .com-reloj-bar.period-intermedio {
        background: linear-gradient(180deg, rgba(15, 23, 42, 0.34), rgba(15, 23, 42, 0.12));
      }
      .com-section-light .com-reloj-bar.period-punta {
        background: linear-gradient(180deg, #b47d00, #9a6b00);
        box-shadow: 0 0 14px rgba(180, 125, 0, 0.24);
      }
      .com-section-light .com-reloj-action {
        background: #ffffff;
        color: #0f172a;
      }
      .com-section-light .com-reloj-bar.period-punta .com-reloj-action {
        background: #ffffff;
        color: #9a6b00;
      }
      .com-section-light .com-reloj-hour {
        color: #334155;
      }
      .com-section-light .com-chart-actions strong {
        color: #0f172a;
      }
      .com-section-light .com-dual-grid .com-dual-card {
        background: linear-gradient(180deg, #ffffff 0%, #f4f8fa 100%);
        border: 1px solid rgba(15, 23, 42, 0.14);
      }
      .com-section-light .com-dual-grid .com-dual-card.is-primary {
        background: linear-gradient(155deg, #ffffff 0%, #f4f8fa 100%);
        border-color: #b47d00;
      }
      .com-section-light .com-dual-grid .com-dual-card .com-dual-label {
        color: #255263;
      }
      .com-section-light .com-dual-grid .com-dual-card h3 {
        color: #0f172a;
      }
      .com-section-light .com-dual-grid .com-dual-card h3 i {
        color: #9a6b00;
      }
      .com-section-light .com-dual-grid .com-dual-card p {
        color: #334155;
      }
      .com-section-light .com-dual-benefits > div {
        background: linear-gradient(150deg, #ffffff 0%, #f4f8fa 100%);
        border: 1px solid rgba(15, 23, 42, 0.12);
        color: #334155;
      }
      .com-section-light .com-dual-benefits > div strong {
        color: #0f172a;
      }
      .com-section-light .com-dual-benefits > div strong i {
        color: #9a6b00;
      }
      .com-section-light .com-cat-card {
        background: linear-gradient(180deg, #ffffff 0%, #f4f8fa 100%);
        border: 1px solid rgba(15, 23, 42, 0.14);
      }
      .com-section-light .com-cat-meta {
        color: #9a6b00;
      }
      .com-section-light .com-cat-card h3 {
        color: #0f172a;
      }
      .com-section-light .com-cat-card p {
        color: #334155;
      }
      .com-section-light .com-cat-note {
        border-top-color: rgba(15, 23, 42, 0.12);
        color: #475569;
      }
      .com-section-light .com-cat-metrics {
        border-color: rgba(15, 23, 42, 0.12);
      }
      .com-section-light .com-cat-metrics > div strong {
        color: #0f172a;
      }
      .com-section-light .com-cat-metrics > div span {
        color: #475569;
      }
      .com-section-light .com-cat-tags span {
        background: #e2eef3;
        color: #0f172a;
        border-color: rgba(15, 23, 42, 0.14);
      }
      .com-section-light .com-cat-link {
        color: #255263;
      }
      .com-section-light .com-cat-banner {
        background: #ffffff;
        border-color: rgba(15, 23, 42, 0.14);
        color: #334155;
      }
      .com-section-light .com-sector-chip {
        background: linear-gradient(155deg, rgba(37, 82, 99, 0.08) 0%, #ffffff 100%);
        border-color: rgba(37, 82, 99, 0.24);
        color: #334155;
      }
      .com-section-light .com-sector-chip strong {
        color: #0f172a;
      }
      .com-section-elevated {
        background:
          radial-gradient(ellipse at top right, var(--gold-dim), transparent 64%),
          linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-surface) 100%);
      }
      .com-section-void {
        background:
          radial-gradient(ellipse at bottom left, var(--grid-teal-dim), transparent 58%),
          var(--bg-void);
      }

      .com-section-head {
        max-width: 720px;
        margin-bottom: 2.5rem;
      }
      .com-section-head.is-split {
        max-width: none;
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }
      @media (min-width: 820px) {
        .com-section-head.is-split {
          flex-direction: row;
          align-items: flex-end;
          justify-content: space-between;
        }
        .com-section-head.is-split > div:first-child { max-width: 640px; }
      }
      .com-eyebrow {
        display: inline-block;
        font-family: var(--font-mono);
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: var(--grid-teal);
        margin-bottom: 0.6rem;
      }
      .com-eyebrow-gold {
        color: var(--gold-bright);
      }
      .com-heading {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: clamp(1.85rem, 3.6vw, 2.6rem);
        line-height: 1.06;
        letter-spacing: -0.01em;
        color: var(--text-main);
        margin-bottom: 0.85rem;
      }
      .com-lead {
        color: var(--text-muted);
        font-size: 1rem;
        line-height: 1.65;
        max-width: 62ch;
      }

      .com-op-stage {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.5rem;
        align-items: stretch;
        margin-bottom: 2rem;
      }
      @media (min-width: 980px) {
        .com-op-stage { grid-template-columns: 1.35fr 0.65fr; }
      }
      .com-canvas-wrap {
        background: radial-gradient(circle at 60% 45%, var(--grid-teal-dim), transparent 65%), var(--bg-void);
        border: 1px solid var(--border-teal);
        overflow: hidden;
      }
      .com-op-canvas {
        width: 100%;
        height: 290px;
        display: block;
      }
      .com-op-controls {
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
      .com-op-status {
        font-family: var(--font-display);
        font-size: 1.35rem;
        font-weight: 700;
        color: var(--gold-bright);
      }

      .com-photo-pair {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.25rem;
        margin-bottom: 1.75rem;
      }
      @media (min-width: 900px) {
        .com-photo-pair { grid-template-columns: repeat(2, 1fr); }
      }
      .com-photo-card {
        position: relative;
        height: 235px;
        overflow: hidden;
        background: var(--bg-void);
      }
      .com-photo-card img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        transition: transform 0.55s cubic-bezier(0.2, 0.7, 0.2, 1);
      }
      .com-photo-card:hover img {
        transform: scale(1.06);
      }
      .com-photo-caption {
        position: absolute;
        inset: auto 0 0 0;
        padding: 1.4rem 1.3rem 1rem;
        background: linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.9) 100%);
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 0.75rem;
      }
      .com-photo-caption strong {
        font-family: var(--font-display);
        font-size: 1.15rem;
        color: var(--text-main);
      }
      .com-photo-caption span {
        font-family: var(--font-mono);
        font-size: 0.74rem;
        color: var(--gold-bright);
      }

      .com-cycle-track {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.25rem;
      }
      @media (min-width: 900px) {
        .com-cycle-track { grid-template-columns: repeat(3, 1fr); }
      }
      .com-cycle-step {
        background: linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-surface) 100%);
        padding: 1.85rem 1.75rem;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
      }
      .com-cycle-step:nth-child(1) { border-top: 3px solid var(--grid-teal); }
      .com-cycle-step:nth-child(2) { border-top: 3px solid var(--gold); }
      .com-cycle-step:nth-child(3) { border-top: 3px solid var(--gold-bright); }
      .com-cycle-marker {
        display: flex;
        align-items: center;
        gap: 0.85rem;
      }
      .com-cycle-num {
        font-family: var(--font-mono);
        font-size: 0.76rem;
        font-weight: 700;
        color: var(--gold);
        padding: 0.3rem 0.55rem;
        background: var(--gold-dim);
      }
      .com-cycle-marker i {
        color: var(--grid-teal);
        font-size: 1.35rem;
      }
      .com-cycle-phase {
        font-family: var(--font-mono);
        font-size: 0.7rem;
        font-weight: 700;
        color: var(--grid-teal);
        text-transform: uppercase;
        letter-spacing: 0.14em;
      }
      .com-cycle-step h3 {
        font-family: var(--font-display);
        font-size: 1.32rem;
        font-weight: 700;
        color: var(--text-main);
        line-height: 1.18;
      }
      .com-cycle-step p {
        font-size: 0.88rem;
        color: var(--text-muted);
        line-height: 1.6;
        flex-grow: 1;
      }
      .com-cycle-stat {
        margin-top: 0.4rem;
        padding-top: 0.9rem;
        border-top: 1px solid var(--border);
        display: flex;
        align-items: baseline;
        gap: 0.4rem;
      }
      .com-cycle-stat span {
        font-family: var(--font-display);
        font-size: 1.7rem;
        font-weight: 700;
        color: var(--gold-bright);
        line-height: 1;
      }
      .com-cycle-stat small {
        font-size: 0.78rem;
        color: var(--text-muted);
      }

      .com-flow-013 {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1rem;
        margin-top: 1.5rem;
      }
      @media (min-width: 900px) {
        .com-flow-013 { grid-template-columns: repeat(3, 1fr); }
      }
      .com-flow-card {
        background: linear-gradient(155deg, color-mix(in srgb, var(--grid-teal) 14%, var(--bg-elevated)) 0%, var(--bg-surface) 100%);
        border: 1px solid var(--border-teal);
        border-top: 3px solid var(--grid-teal);
        padding: 1.3rem 1.4rem;
        box-shadow: var(--shadow-elevation);
      }
      .com-flow-card:nth-child(2) {
        border-color: var(--border-gold);
        border-top: 3px solid var(--gold);
        background: linear-gradient(155deg, color-mix(in srgb, var(--gold) 12%, var(--bg-elevated)) 0%, var(--bg-surface) 100%);
      }
      .com-flow-card:nth-child(3) {
        border-color: var(--border-gold);
        border-top: 3px solid var(--gold-bright);
        background: linear-gradient(155deg, color-mix(in srgb, var(--gold-bright) 12%, var(--bg-elevated)) 0%, var(--bg-surface) 100%);
      }
      .com-flow-card strong {
        display: block;
        font-family: var(--font-display);
        font-size: 1.05rem;
        color: var(--gold-bright);
        margin-bottom: 0.4rem;
      }
      .com-flow-card p {
        font-size: 0.85rem;
        color: var(--text-muted);
        line-height: 1.55;
      }

      .com-season-toggle {
        display: inline-flex;
        border: 1px solid var(--border-strong);
        background: var(--bg-void);
        align-self: flex-start;
      }
      .com-season-btn {
        background-color: var(--bg-void);
        background-image: linear-gradient(155deg, var(--grid-teal-dim) 0%, transparent 85%);
        border: none !important;
        outline: none !important;
        color: var(--text-main);
        font-family: var(--font-body);
        font-size: 0.82rem;
        font-weight: 600;
        padding: 0.6rem 1.1rem;
        cursor: pointer;
        transition: background-color 0.2s ease, background-image 0.2s ease, color 0.2s ease;
      }
      .com-season-btn.active {
        background-color: var(--bg-void);
        background-image: linear-gradient(155deg, var(--gold-dim) 0%, transparent 85%);
        color: var(--gold-bright);
        font-weight: 700;
      }
      .com-season-btn:not(.active):hover {
        background-image: linear-gradient(155deg, var(--gold-dim) 0%, transparent 85%);
        color: var(--gold);
      }

      .com-chart-card {
        background: linear-gradient(160deg, var(--bg-elevated) 0%, var(--bg-surface) 100%);
        border: 1px solid var(--border-gold);
        padding: 1.75rem 1.75rem 1.35rem;
      }
      .com-chart-note {
        font-size: 0.86rem;
        color: var(--text-muted);
        margin-bottom: 1.25rem;
        max-width: 72ch;
        line-height: 1.6;
      }
      .com-chart-legend {
        display: flex;
        flex-wrap: wrap;
        gap: 1.25rem;
        margin-bottom: 1rem;
        font-size: 0.76rem;
        color: var(--text-muted);
      }
      .com-chart-legend span {
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
      }
      .com-chart-legend i {
        width: 8px;
        height: 12px;
        display: inline-block;
      }
      .com-chart-legend i.is-base { background: var(--grid-teal); }
      .com-chart-legend i.is-mid { background: rgba(255,255,255,0.34); }
      .com-chart-legend i.is-punta { background: var(--gold-bright); }

      .com-chart-wrapper { position: relative; }
      .com-reloj-track {
        display: grid;
        grid-template-columns: repeat(24, minmax(0, 1fr));
        gap: 3px;
        align-items: stretch;
        height: 210px;
        border-bottom: 1px solid var(--border-strong);
        padding: 0.75rem 0 0;
        overflow: visible;
      }
      .com-reloj-col {
        display: flex;
        flex-direction: column;
        height: 100%;
        min-height: 0;
        position: relative;
      }
      .com-reloj-bar-wrap {
        flex: 1;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        width: 100%;
        padding-bottom: 3px;
        min-height: 0;
      }
      .com-reloj-bar {
        width: 100%;
        max-width: 18px;
        min-height: 4px;
        position: relative;
        display: flex;
        align-items: flex-start;
        justify-content: center;
        padding-top: 0.2rem;
        transition: height 0.5s cubic-bezier(0.2, 0.7, 0.2, 1);
      }
      .com-reloj-bar.period-base {
        background: linear-gradient(180deg, rgba(111, 158, 176, 0.62), rgba(111, 158, 176, 0.18));
      }
      .com-reloj-bar.period-intermedio {
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.34), rgba(255, 255, 255, 0.08));
      }
      .com-reloj-bar.period-punta {
        background: linear-gradient(180deg, var(--gold-bright), var(--gold));
        box-shadow: 0 0 18px rgba(240, 215, 140, 0.32);
      }
      .com-reloj-action {
        font-size: 0.6rem;
        font-weight: 700;
        color: var(--bg-void);
        background: var(--text-main);
        width: 13px;
        height: 13px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .com-reloj-bar.period-punta .com-reloj-action {
        background: var(--bg-void);
        color: var(--gold-bright);
      }
      .com-reloj-hour {
        position: absolute;
        bottom: -20px;
        left: 50%;
        transform: translateX(-50%);
        font-family: var(--font-mono);
        font-size: 0.62rem;
        color: var(--text-muted);
        white-space: nowrap;
      }
      .com-chart-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 1.5rem;
        margin-top: 1.75rem;
        font-size: 0.76rem;
        color: var(--text-muted);
      }
      .com-chart-actions strong {
        color: var(--text-main);
        margin-right: 0.3rem;
        font-family: var(--font-mono);
      }

      .com-calc-dashboard {
        display: grid;
        grid-template-columns: 1fr;
        background: linear-gradient(160deg, var(--bg-elevated) 0%, var(--bg-surface) 100%);
        border: 1px solid var(--border-gold);
        margin-bottom: 2rem;
      }
      @media (min-width: 900px) {
        .com-calc-dashboard { grid-template-columns: 1.15fr 0.85fr; }
      }
      .com-calc-hero {
        padding: 2.25rem;
        background: radial-gradient(ellipse at top left, rgba(212, 175, 55, 0.14), transparent 62%);
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
      }
      .com-calc-label {
        font-family: var(--font-mono);
        font-size: 0.7rem;
        font-weight: 700;
        color: var(--grid-teal);
        text-transform: uppercase;
        letter-spacing: 0.16em;
      }
      .com-calc-number-row {
        display: flex;
        align-items: baseline;
        gap: 0.35rem;
        flex-wrap: wrap;
        margin: 0.35rem 0 0.65rem;
      }
      .com-calc-currency {
        font-family: var(--font-display);
        font-size: clamp(1.75rem, 3vw, 2.5rem);
        font-weight: 600;
        color: var(--gold);
        line-height: 1;
      }
      .com-calc-number {
        font-family: var(--font-display);
        font-weight: 800;
        font-size: clamp(3.25rem, 7vw, 5.25rem);
        line-height: 0.92;
        color: var(--gold-bright);
        letter-spacing: -0.02em;
        display: inline-block;
      }
      .com-calc-number.pulse {
        animation: comNumberPulse 0.5s ease;
      }
      @keyframes comNumberPulse {
        0% { transform: scale(1); }
        40% { transform: scale(1.045); color: var(--text-main); }
        100% { transform: scale(1); }
      }
      .com-calc-per {
        font-family: var(--font-body);
        font-size: 0.95rem;
        font-weight: 500;
        color: var(--text-muted);
      }
      .com-calc-annual {
        font-size: 1rem;
        color: var(--text-main);
        font-weight: 600;
        margin-top: 0.25rem;
      }
      .com-calc-kwh {
        font-family: var(--font-mono);
        font-size: 0.82rem;
        color: var(--grid-teal);
        margin-top: 0.35rem;
      }

      .com-calc-control {
        padding: 2.25rem;
        background: linear-gradient(150deg, var(--grid-teal-dim) 0%, transparent 70%);
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 1.1rem;
      }
      .com-calc-control-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 0.86rem;
        color: var(--text-muted);
      }
      .com-calc-tag {
        font-family: var(--font-mono);
        font-weight: 700;
        color: var(--gold-bright);
        font-size: 0.9rem;
      }
      .com-tier-buttons {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 0.5rem;
      }
      .com-tier-btn {
        background: var(--bg-void);
        border: 1px solid var(--border-strong);
        color: var(--text-muted);
        font-family: var(--font-mono);
        font-weight: 700;
        font-size: 0.86rem;
        padding: 0.72rem 0;
        cursor: pointer;
        transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
      }
      .com-tier-btn:hover {
        border-color: var(--gold);
        color: var(--text-main);
      }
      .com-tier-btn.active {
        background: var(--gold);
        border-color: var(--gold-bright);
        color: var(--btn-text);
      }
      .com-tier-meter {
        width: 100%;
        height: 10px;
        background: var(--bg-void);
        border: 1px solid var(--border-strong);
        position: relative;
        overflow: hidden;
      }
      .com-tier-meter-fill {
        height: 100%;
        background: linear-gradient(90deg, var(--grid-teal) 0%, var(--gold) 65%, var(--gold-bright) 100%);
        box-shadow: 0 0 12px color-mix(in srgb, var(--gold-bright) 35%, transparent);
        transition: width 0.4s cubic-bezier(0.2, 0.7, 0.2, 1);
      }
      .com-calc-readout {
        font-size: 0.84rem;
        color: var(--text-muted);
        line-height: 1.55;
      }
      .com-calc-readout i {
        color: var(--gold);
        margin-right: 0.4rem;
      }

      .com-split-panels {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }
      @media (min-width: 980px) {
        .com-split-panels { grid-template-columns: 1fr 1fr; }
      }
      .com-info-panel {
        background: linear-gradient(155deg, color-mix(in srgb, var(--grid-teal) 12%, var(--bg-elevated)) 0%, var(--bg-surface) 100%);
        padding: 1.65rem;
      }
      .com-info-panel:last-child {
        background: linear-gradient(155deg, color-mix(in srgb, var(--gold) 12%, var(--bg-elevated)) 0%, var(--bg-surface) 100%);
        border: 1px solid var(--border-gold);
      }
      .com-info-panel .bess-panel-header {
        border-bottom: 1px solid var(--border);
        padding-bottom: 0.85rem;
        margin-bottom: 1.1rem;
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 1rem;
      }
      .com-info-panel .card-title-md {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: 1.25rem;
        line-height: 1.15;
      }

      .com-dual-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.25rem;
        margin-bottom: 1.25rem;
      }
      @media (min-width: 900px) {
        .com-dual-grid { grid-template-columns: 1fr 1fr; }
      }
      .com-dual-card {
        background: linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-surface) 100%);
        padding: 1.9rem;
        display: flex;
        flex-direction: column;
        gap: 0.85rem;
      }
      .com-dual-card.is-primary {
        border: 1px solid var(--border-gold);
        background: linear-gradient(155deg, color-mix(in srgb, var(--gold) 14%, var(--bg-elevated)) 0%, var(--bg-surface) 100%);
      }
      .com-dual-label {
        font-family: var(--font-mono);
        font-size: 0.7rem;
        font-weight: 700;
        color: var(--grid-teal);
        text-transform: uppercase;
        letter-spacing: 0.16em;
      }
      .com-dual-card h3 {
        font-family: var(--font-display);
        font-size: 1.4rem;
        font-weight: 700;
        color: var(--text-main);
        line-height: 1.15;
      }
      .com-dual-card h3 i {
        color: var(--gold-bright);
        margin-right: 0.5rem;
      }
      .com-dual-card p {
        color: var(--text-muted);
        font-size: 0.9rem;
        line-height: 1.65;
      }

      .com-dual-benefits {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1rem;
      }
      @media (min-width: 720px) {
        .com-dual-benefits { grid-template-columns: repeat(3, 1fr); }
      }
      .com-dual-benefits > div {
        background: linear-gradient(150deg, color-mix(in srgb, var(--grid-teal) 12%, var(--bg-elevated)) 0%, var(--bg-surface) 100%);
        padding: 1.25rem 1.35rem;
        font-size: 0.86rem;
        color: var(--text-muted);
        line-height: 1.55;
      }
      .com-dual-benefits strong {
        display: block;
        color: var(--text-main);
        font-family: var(--font-display);
        font-size: 0.98rem;
        font-weight: 700;
        margin-bottom: 0.35rem;
      }
      .com-dual-benefits strong i {
        color: var(--gold);
        margin-right: 0.45rem;
      }

      .com-hw-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.25rem;
      }
      @media (min-width: 900px) {
        .com-hw-grid { grid-template-columns: repeat(3, 1fr); }
      }
      .com-hw-card {
        background: linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-surface) 100%);
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }
      .com-hw-card:nth-child(1) { border-top: 3px solid var(--grid-teal); }
      .com-hw-card:nth-child(2) { border-top: 3px solid var(--gold); }
      .com-hw-card:nth-child(3) { border-top: 3px solid var(--gold-bright); }
      .com-hw-thumb {
        height: 145px;
        overflow: hidden;
        background: var(--bg-void);
      }
      .com-hw-thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        transition: transform 0.5s ease;
      }
      .com-hw-card:hover .com-hw-thumb img {
        transform: scale(1.06);
      }
      .com-hw-body {
        padding: 1.5rem 1.65rem 1.75rem;
        display: flex;
        flex-direction: column;
        gap: 0.9rem;
      }
      .com-hw-card-head {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding-bottom: 0.75rem;
        border-bottom: 1px solid var(--border);
        font-family: var(--font-mono);
        font-size: 0.72rem;
        font-weight: 700;
        color: var(--grid-teal);
        text-transform: uppercase;
        letter-spacing: 0.12em;
      }
      .com-hw-card-head i {
        color: var(--gold-bright);
        font-size: 1.1rem;
      }
      .com-hw-card h3 {
        font-family: var(--font-display);
        font-size: 1.4rem;
        font-weight: 700;
        color: var(--text-main);
        line-height: 1.15;
      }
      .com-hw-specs {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 0.55rem;
      }
      .com-hw-specs li {
        font-size: 0.86rem;
        color: var(--text-muted);
        line-height: 1.5;
        padding-left: 1.05rem;
        position: relative;
      }
      .com-hw-specs li::before {
        content: "";
        position: absolute;
        left: 0;
        top: 0.55em;
        width: 5px;
        height: 5px;
        background: var(--gold);
      }

      .com-cat-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.35rem;
      }
      @media (min-width: 900px) {
        .com-cat-grid { grid-template-columns: repeat(2, 1fr); }
      }
      .com-cat-card {
        background: linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-surface) 100%);
        border: 1px solid var(--border);
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }
      .com-cat-media {
        aspect-ratio: 4 / 3;
        min-height: 290px;
        overflow: hidden;
        background: var(--bg-void);
      }
      .com-cat-media img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .com-cat-body {
        padding: 1.55rem 1.65rem 1.7rem;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        flex-grow: 1;
      }
      .com-cat-meta {
        font-family: var(--font-mono);
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--gold-bright);
      }
      .com-cat-card h3 {
        font-family: var(--font-display);
        font-size: 1.36rem;
        font-weight: 700;
        color: var(--text-main);
        line-height: 1.15;
      }
      .com-cat-card p {
        font-size: 0.88rem;
        color: var(--text-muted);
        line-height: 1.6;
      }
      .com-cat-metrics {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 0.75rem;
        padding: 0.85rem 0;
        border-top: 1px solid var(--border);
        border-bottom: 1px solid var(--border);
      }
      .com-cat-metrics > div strong {
        display: block;
        font-family: var(--font-display);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--gold-bright);
        line-height: 1.1;
      }
      .com-cat-metrics > div span {
        display: block;
        font-family: var(--font-mono);
        font-size: 0.68rem;
        color: var(--text-muted);
        margin-top: 0.2rem;
      }
      .com-cat-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 0.45rem;
      }
      .com-cat-tags span {
        font-family: var(--font-mono);
        font-size: 0.7rem;
        font-weight: 600;
        padding: 0.25rem 0.55rem;
        background: var(--bg-void);
        border: 1px solid var(--border-strong);
        color: var(--text-main);
      }
      .com-cat-note {
        font-size: 0.8rem;
        color: var(--text-muted);
        border-top: 1px solid var(--border);
        padding-top: 0.7rem;
        margin-top: auto;
      }
      .com-cat-link {
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
        font-family: var(--font-mono);
        font-size: 0.76rem;
        font-weight: 700;
        color: var(--gold-bright);
        text-decoration: none;
      }
      .com-cat-link:hover {
        color: var(--grid-teal);
      }
      .com-cat-banner {
        margin-top: 1.35rem;
        padding: 1.15rem 1.35rem;
        background: var(--bg-elevated);
        border: 1px solid var(--border-teal);
        font-size: 0.85rem;
        color: var(--text-muted);
        line-height: 1.6;
      }

      .com-sector-chips {
        display: grid;
        grid-template-columns: 1fr;
        gap: 0.85rem;
        margin-top: 1.5rem;
      }
      @media (min-width: 720px) {
        .com-sector-chips { grid-template-columns: repeat(5, 1fr); }
      }
      .com-sector-chip {
        background: linear-gradient(155deg, color-mix(in srgb, var(--grid-teal) 14%, var(--bg-elevated)) 0%, var(--bg-surface) 100%);
        border: 1px solid var(--border-teal);
        border-top: 2px solid var(--gold);
        padding: 1rem 1.05rem;
        font-size: 0.82rem;
        color: var(--text-muted);
        line-height: 1.48;
      }
      .com-sector-chip strong {
        display: block;
        font-family: var(--font-display);
        font-size: 0.98rem;
        color: var(--gold-bright);
        margin-bottom: 0.3rem;
      }

      .com-photo-cta-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.25rem;
      }
      @media (min-width: 900px) {
        .com-photo-cta-grid { grid-template-columns: repeat(3, 1fr); }
      }
      .com-img-btn {
        position: relative;
        display: flex;
        align-items: flex-end;
        min-height: 230px;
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
      .com-img-btn:hover {
        border-color: var(--gold-bright);
        box-shadow: var(--shadow-elevation);
      }
      .com-img-btn-bg {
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
      .com-img-btn:hover .com-img-btn-bg {
        transform: scale(1.08);
        opacity: 0.62;
        filter: saturate(1.12) contrast(1.1);
      }
      .com-img-btn-scrim {
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.9) 100%);
        transition: background 0.3s ease;
        z-index: 1;
      }
      .com-img-btn:hover .com-img-btn-scrim {
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.12) 0%, rgba(0, 0, 0, 0.84) 100%);
      }
      .com-img-btn-content {
        position: relative;
        z-index: 2;
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 0.45rem;
        transform: translateY(0);
        transition: transform 0.3s cubic-bezier(0.2, 0.7, 0.2, 1);
      }
      .com-img-btn:hover .com-img-btn-content {
        transform: translateY(-4px);
      }
      .com-img-btn-eyebrow {
        font-family: var(--font-mono);
        font-size: 0.7rem;
        font-weight: 700;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--gold-bright);
      }
      .com-img-btn-title {
        font-family: var(--font-display);
        font-size: 1.42rem;
        font-weight: 700;
        line-height: 1.12;
        color: var(--text-main);
      }
      .com-img-btn-desc {
        font-size: 0.85rem;
        color: var(--text-muted);
        line-height: 1.45;
      }
      .com-img-btn-cta {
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
      .com-img-btn-cta i {
        transition: transform 0.28s cubic-bezier(0.2, 0.7, 0.2, 1);
      }
      .com-img-btn:hover .com-img-btn-cta {
        color: var(--text-main);
      }
      .com-img-btn:hover .com-img-btn-cta i {
        transform: translateX(6px) scale(1.12);
      }

      .com-cta-contacts {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        margin-top: 1.5rem;
        padding-top: 1.25rem;
        border-top: 1px solid var(--border);
        font-size: 0.84rem;
        color: var(--text-muted);
      }
      .com-cta-contacts a {
        color: var(--gold-bright);
        text-decoration: none;
        font-weight: 600;
        transition: color 0.2s ease;
      }
      .com-cta-contacts a:hover {
        color: var(--grid-teal);
      }

      @media (max-width: 899px) {
        .bess-sub-hero .hero-content-layer {
          padding-left: 1.25rem;
          padding-right: 1.25rem;
        }
        .com-section {
          padding: 3rem 0;
        }
        .com-op-canvas {
          height: 205px;
        }
        .com-op-controls {
          padding: 1.2rem;
          gap: 0.9rem;
        }
        .com-photo-pair {
          display: flex;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          gap: 0.85rem;
          padding-bottom: 0.4rem;
          margin-bottom: 1.4rem;
          scrollbar-width: none;
        }
        .com-photo-pair::-webkit-scrollbar {
          display: none;
        }
        .com-photo-card {
          flex: 0 0 80%;
          height: 170px;
          scroll-snap-align: start;
        }
        .com-cycle-track {
          display: flex;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          gap: 0.85rem;
          padding-bottom: 0.4rem;
          scrollbar-width: none;
        }
        .com-cycle-track::-webkit-scrollbar {
          display: none;
        }
        .com-cycle-step {
          flex: 0 0 82%;
          padding: 1.35rem 1.2rem;
          gap: 0.6rem;
          scroll-snap-align: start;
        }
        .com-chart-card {
          padding: 1.15rem 1rem 1.1rem;
        }
        .com-reloj-track {
          gap: 2px;
          height: 165px;
        }
        .com-reloj-hour {
          font-size: 0.56rem;
        }
        .com-calc-hero,
        .com-calc-control {
          padding: 1.35rem;
        }
        .com-split-panels {
          gap: 1rem;
        }
        .com-info-panel {
          padding: 1.15rem;
        }
        .com-info-panel .bess-table {
          font-size: 0.78rem;
        }
        .com-info-panel .bess-table th,
        .com-info-panel .bess-table td {
          padding: 0.5rem 0.4rem;
        }
        .com-dual-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.85rem;
          margin-bottom: 0.85rem;
        }
        .com-dual-card {
          padding: 1.15rem 1rem;
          gap: 0.55rem;
        }
        .com-dual-card h3 {
          font-size: 1.08rem;
        }
        .com-dual-card p {
          font-size: 0.8rem;
          line-height: 1.48;
        }
        .com-dual-benefits {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.65rem;
        }
        .com-dual-benefits > div {
          padding: 0.85rem 0.75rem;
          font-size: 0.76rem;
          line-height: 1.4;
        }
        .com-dual-benefits strong {
          font-size: 0.84rem;
        }
        .com-hw-grid {
          display: flex;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          gap: 0.85rem;
          padding-bottom: 0.4rem;
          scrollbar-width: none;
        }
        .com-hw-grid::-webkit-scrollbar {
          display: none;
        }
        .com-hw-card {
          flex: 0 0 82%;
          scroll-snap-align: start;
        }
        .com-hw-thumb {
          height: 115px;
        }
        .com-hw-body {
          padding: 1.15rem 1.2rem 1.3rem;
          gap: 0.7rem;
        }
        .com-hw-card h3 {
          font-size: 1.18rem;
        }
        .com-cat-grid {
          display: flex;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          gap: 0.85rem;
          padding-bottom: 0.4rem;
          scrollbar-width: none;
        }
        .com-cat-grid::-webkit-scrollbar {
          display: none;
        }
        .com-cat-card {
          flex: 0 0 84%;
          scroll-snap-align: start;
        }
        .com-cat-media {
          aspect-ratio: 4 / 3;
          min-height: 220px;
        }
        .com-cat-body {
          padding: 1.15rem 1.2rem 1.3rem;
        }
        .com-sector-chips {
          grid-template-columns: repeat(2, 1fr);
        }
        .com-photo-cta-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.85rem;
        }
        .com-photo-cta-grid .com-img-btn:last-child {
          grid-column: 1 / -1;
          min-height: 170px;
        }
        .com-img-btn {
          min-height: 165px;
          padding: 1.1rem;
        }
        .com-img-btn-title {
          font-size: 1.12rem;
        }
        .com-img-btn-desc {
          font-size: 0.78rem;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .com-calc-number.pulse { animation: none; }
        .com-reloj-bar,
        .com-photo-card img,
        .com-hw-thumb img,
        .com-img-btn-bg,
        .com-img-btn-content,
        .com-img-btn-cta i { transition: none; }
      }
    `;
    document.head.appendChild(style);
  }

  function drawStoreStructure(ctx, sx, sy, sw, sh, isActiveLoad, accentColor, timeMs) {
    const awningH = sh * 0.28;
    const awningY = sy + sh * 0.14;
    const bodyY = awningY + awningH * 0.65;
    const bodyH = sy + sh - bodyY;
    const wallFill = resolveColorToken('--house-wall-fill', resolveColorToken('--bg-surface', '#121212'));
    const roofFill = resolveColorToken('--house-roof-fill', resolveColorToken('--bg-elevated', '#1c1c1c'));
    const doorFill = resolveColorToken('--house-door-fill', resolveColorToken('--bg-void', '#080808'));
    const doorStroke = resolveColorToken('--house-door-stroke', resolveColorToken('--border-strong', '#444444'));
    const goldBright = resolveColorToken('--gold-bright', resolveColorToken('--gold', '#f5b82e'));
    const gridTeal = resolveColorToken('--grid-teal', resolveColorToken('--gold', '#14b8a6'));
    const bgSurface = resolveColorToken('--bg-surface', resolveColorToken('--bg-void', '#121212'));

    ctx.fillStyle = roofFill;
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 1.5;
    ctx.fillRect(sx, sy, sw, awningY - sy + 2);
    ctx.strokeRect(sx, sy, sw, awningY - sy + 2);

    ctx.fillStyle = wallFill;
    ctx.fillRect(sx, bodyY, sw, bodyH);
    ctx.strokeRect(sx, bodyY, sw, bodyH);

    const overhang = Math.max(5, sw * 0.08);
    ctx.beginPath();
    ctx.moveTo(sx - overhang * 0.4, awningY);
    ctx.lineTo(sx + sw + overhang * 0.4, awningY);
    ctx.lineTo(sx + sw + overhang, awningY + awningH);
    ctx.lineTo(sx - overhang, awningY + awningH);
    ctx.closePath();
    ctx.fillStyle = roofFill;
    ctx.fill();
    ctx.stroke();

    const stripes = 6;
    const stripeW = (sw + overhang * 2) / stripes;
    for (let i = 0; i < stripes; i++) {
      const x0 = sx - overhang + i * stripeW;
      ctx.fillStyle = i % 2 === 0
        ? `color-mix(in srgb, ${accentColor} 38%, transparent)`
        : `color-mix(in srgb, ${bgSurface} 65%, transparent)`;
      ctx.fillRect(x0, awningY + 1, stripeW, awningH - 2);
    }

    const glow = isActiveLoad ? (0.35 + 0.25 * Math.sin(timeMs * 0.005)) : 0.08;
    const winW = sw * 0.36;
    const winH = bodyH * 0.44;
    const winY = bodyY + awningH * 0.45 + bodyH * 0.08;
    const winX = sx + sw * 0.1;

    ctx.fillStyle = isActiveLoad
      ? `color-mix(in srgb, ${goldBright} ${Math.round(glow * 100)}%, transparent)`
      : `color-mix(in srgb, ${gridTeal} 12%, transparent)`;
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 1.1;
    ctx.fillRect(winX, winY, winW, winH);
    ctx.strokeRect(winX, winY, winW, winH);

    const doorW = sw * 0.24;
    const doorH = bodyH * 0.62;
    const doorX = sx + sw * 0.58;
    const doorY = bodyY + bodyH - doorH;
    ctx.fillStyle = doorFill;
    ctx.strokeStyle = doorStroke;
    ctx.fillRect(doorX, doorY, doorW, doorH);
    ctx.strokeRect(doorX, doorY, doorW, doorH);
  }

  function renderComCycleCanvas(timeMs) {
    const canvas = document.getElementById('comCycleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth || 720;
    const h = canvas.clientHeight || 290;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const stateKey = activeComOpMode;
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
    const storeAccentDischarge = resolveColorToken('--canvas-home-accent-discharge', goldBright);
    const storeAccentDefault = resolveColorToken('--canvas-home-accent-default', gridTeal);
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

    const storeW = isCompact ? Math.max(54, Math.min(72, w * 0.14)) : Math.min(108, w * 0.125);
    const storeH = isCompact ? Math.min(56, h * 0.21) : Math.min(80, h * 0.25);
    const storeGap = isCompact ? 18 : 38;

    const startX = Math.max(24 + storeW + storeGap, Math.min(w - totalW - 20, coreX - totalW * 0.35));
    const topY = floorY - unitH;

    const chargeProgress = (timeMs * 0.00018) % 1;
    const socRatio = stateKey === 'discharging'
      ? Math.max(0.25, 0.85 - ((timeMs * 0.00004) % 0.55))
      : stateKey === 'charging'
        ? 0.22 + 0.76 * chargeProgress
        : 0.72;

    const busY = Math.max(18, topY - 22);
    const storeX = Math.max(16, startX - storeGap - storeW);
    const storeY = floorY - storeH;
    const storeAccent = stateKey === 'discharging' ? storeAccentDischarge : storeAccentDefault;
    const storeLineY = storeY + storeH * 0.55;

    ctx.strokeStyle = storeAccent;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(storeX + storeW, storeLineY);
    ctx.lineTo(startX, storeLineY);
    ctx.stroke();

    if (flowDir !== 0) {
      const storePulsePos = flowDir < 0 ? (1 - phase) : phase;
      const storePulseX = (storeX + storeW) + storePulsePos * (startX - (storeX + storeW));
      ctx.fillStyle = stateKey === 'discharging' ? goldBright : gridTeal;
      ctx.fillRect(storePulseX - 6, storeLineY - 2.5, 12, 5);
    }

    drawStoreStructure(
      ctx,
      storeX,
      storeY,
      storeW,
      storeH,
      stateKey === 'discharging' || stateKey === 'standby',
      storeAccent,
      timeMs
    );

    ctx.fillStyle = labelMuted;
    ctx.font = `600 ${isCompact ? '8.5px' : '10px'} ${fontBody}`;
    ctx.textAlign = 'left';
    ctx.fillText('COMERCIO / LOCAL', storeX, floorY + 13);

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

    const busLeft = Math.max(12, storeX + storeW);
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

    const modeInfo = COM_OP_MODES[stateKey] || COM_OP_MODES.charging;
    ctx.fillStyle = labelMuted;
    ctx.font = `600 10px ${fontBody}`;
    ctx.textAlign = 'left';
    ctx.fillText(`CARGA: ${Math.round(socRatio * 100)}%`, railX, railY + 20);
    ctx.textAlign = 'right';
    ctx.fillStyle = stateKey === 'charging' ? gridTeal : goldBright;
    ctx.fillText(modeInfo.label, railX + railW, railY + 20);
    ctx.textAlign = 'left';
  }

  function loopComCycleCanvas(now) {
    renderComCycleCanvas(now || 0);
    if (window.state && window.state.activeRoute === 'bess-comercial') {
      comCycleAnimId = requestAnimationFrame(loopComCycleCanvas);
    }
  }

  function updateComOpMode(modeKey) {
    activeComOpMode = COM_OP_MODES[modeKey] ? modeKey : 'charging';
    const info = COM_OP_MODES[activeComOpMode];
    const titleEl = document.getElementById('comOpModeTitle');
    const descEl = document.getElementById('comOpModeDesc');
    if (titleEl) titleEl.textContent = info.modeText;
    if (descEl) descEl.textContent = info.desc;
    document.querySelectorAll('.com-op-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.op === activeComOpMode);
    });
  }

  function renderHourlyChart(season) {
    activeSeason = SEASON_SCHEDULES[season] ? season : 'verano';
    const current = SEASON_SCHEDULES[activeSeason];
    const barsEl = document.getElementById('comHourlyBars');
    const noteEl = document.getElementById('comSeasonNote');
    if (noteEl) noteEl.textContent = current.note;
    if (!barsEl) return;

    barsEl.innerHTML = current.hours
      .map((slot) => {
        const hh = String(slot.h).padStart(2, '0');
        const tick = slot.h % 3 === 0 ? hh : '';
        const actionIcon =
          slot.action === 'charge' ? '↓' :
          slot.action === 'discharge' ? '↑' : '';
        const actionLabel =
          slot.action === 'charge' ? 'Carga' :
          slot.action === 'discharge' ? 'Descarga' : 'Standby';
        const priceLabel = slot.price ? ` · $${slot.price.toFixed(4)}/kWh` : '';
        return `
          <div class="com-reloj-col" title="${hh}:00 · ${slot.period.toUpperCase()}${priceLabel} · ${actionLabel}">
            <div class="com-reloj-bar-wrap">
              <div class="com-reloj-bar period-${slot.period}" style="height:${slot.level}%">
                ${actionIcon ? `<span class="com-reloj-action">${actionIcon}</span>` : ''}
              </div>
            </div>
            <span class="com-reloj-hour">${tick}</span>
          </div>
        `;
      })
      .join('');
  }

  function renderComProjection(pct) {
    comTier = Number(pct) || 100;
    const active = TIER_ROWS.find((r) => r.uso === comTier) || TIER_ROWS[3];
    const annual = active.ahorro * 12;

    const bigMonthly = document.getElementById('comBigMonthly');
    if (bigMonthly) {
      const next = active.ahorro.toLocaleString('es-MX');
      if (bigMonthly.textContent !== next) {
        bigMonthly.textContent = next;
        bigMonthly.classList.remove('pulse');
        void bigMonthly.offsetWidth;
        bigMonthly.classList.add('pulse');
      }
    }
    const bigAnnual = document.getElementById('comBigAnnual');
    if (bigAnnual) {
      bigAnnual.textContent = `$${annual.toLocaleString('es-MX')} MXN anuales`;
    }
    const bigKwh = document.getElementById('comBigKwh');
    if (bigKwh) {
      bigKwh.textContent = `${active.kwh.toLocaleString('es-MX')} kWh desplazados al mes`;
    }

    const noteEl = document.getElementById('comSelectedReadout');
    if (noteEl) {
      noteEl.innerHTML = `<i class="fa-solid fa-bolt"></i>${active.efecto} · ${active.kwh.toLocaleString('es-MX')} kWh desplazados`;
    }

    const fillEl = document.getElementById('bessComTierMeter');
    if (fillEl) fillEl.style.width = `${active.uso}%`;

    const tag = document.getElementById('comTierTag');
    if (tag) tag.textContent = `${active.uso}%`;

    document.querySelectorAll('#comTierTable tbody tr').forEach((tr) => {
      tr.classList.toggle('highlight-row', Number(tr.dataset.uso) === comTier);
    });
  }

  registerPage('bess-comercial', {
    render() {
      injectBessComStyles();
      return `
        <section class="monumental-hero bess-sub-hero">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=80"
            alt="Edificio comercial y centro de negocios en Tijuana"
            class="bess-sub-hero-img"
          >
          <div class="bess-sub-hero-overlay bess-overlay-light"></div>

          <div class="container hero-content-layer">
            <div class="hero-main-row">
              <div>
                <h1 class="hero-title">BESS Comercial: frena la hora cara en tu negocio</h1>
                <p class="hero-subtitle">
                  SOLARK (SOLARK.MX y SOLARK Power Bank en solarkpowerbank.manus.space) respalda negocios y cargas críticas en Tijuana y Playas de Tijuana, Baja California, con baterías Dyness e inversores Growatt según lo que necesites encender y las horas buscadas.
                </p>
                <div class="hero-cta-row">
                  <button type="button" class="btn-primary add-com-sku">
                    <i class="fa-solid fa-cart-plus"></i>
                    <span>Agregar DH200F 215 kWh</span>
                  </button>
                  <a href="#cotizar" data-route="cotizar" class="btn-secondary">
                    <i class="fa-solid fa-file-invoice-dollar"></i>
                    <span>Mandar recibos CFE</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="com-section com-section-teal">
          <div class="container">
            <div class="com-section-head">
              <span class="com-eyebrow">Operativa diaria · Etapas 01–03</span>
              <h2 class="com-heading">Cómo opera un BESS en tarifa GDMTH</h2>
              <p class="com-lead">
                En Tijuana, un corte de energía puede detener simultáneamente refrigeración, cobro, comunicación y seguridad; no toda la cocina, maquinaria o climatización entra automáticamente al respaldo y cada proyecto avanza de evaluación a diseño e instalación cotizada por separado.
              </p>
            </div>

            <div class="com-op-stage">
              <div class="com-canvas-wrap">
                <canvas id="comCycleCanvas" class="com-op-canvas"></canvas>
              </div>
              <div class="com-op-controls">
                <div>
                  <div class="com-op-group" role="group" aria-label="Estado operativo comercial">
                    <button type="button" class="com-op-btn active" data-op="charging">CARGA</button>
                    <button type="button" class="com-op-btn" data-op="discharging">DESCARGA</button>
                    <button type="button" class="com-op-btn" data-op="standby">ESPERA</button>
                  </div>
                </div>
                <div>
                  <div class="com-op-status" id="comOpModeTitle">Carga en horario Base económico</div>
                  <p class="bess-note" id="comOpModeDesc" style="margin-top: 0.5rem;">
                    El banco comercial carga a menor costo tarifario para acumular energía antes de los bloques de mayor precio.
                  </p>
                </div>
              </div>
            </div>

            <div class="com-photo-pair">
              <div class="com-photo-card">
                <img
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80"
                  alt="Punto de venta y operación comercial activa"
                >
                <div class="com-photo-caption">
                  <strong>Comercio, cafeterías y farmacias</strong>
                  <span>Cobro, POS, comunicación y refrigeración o cadena fría elegida</span>
                </div>
              </div>
              <div class="com-photo-card">
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
                  alt="Oficinas corporativas y climatización comercial"
                >
                <div class="com-photo-caption">
                  <strong>Restaurantes, veterinarias y plazas</strong>
                  <span>Arbitraje + Peak Shaving en cargas seleccionadas</span>
                </div>
              </div>
            </div>

            <div class="com-cycle-track">
              <div class="com-cycle-step">
                <div class="com-cycle-marker">
                  <span class="com-cycle-num">01</span>
                  <i class="fa-solid fa-plug-circle-bolt"></i>
                </div>
                <span class="com-cycle-phase">Horario base</span>
                <h3>Carga económica</h3>
                <p>El banco se carga de red CFE o desde paneles solares durante horas de baja tarifa, acumulando energía cuando el costo por kWh es menor; la corriente se limita al banco, al inversor y al circuito.</p>
                <div class="com-cycle-stat">
                  <span>$0.61</span><small>MXN / kWh</small>
                </div>
              </div>

              <div class="com-cycle-step">
                <div class="com-cycle-marker">
                  <span class="com-cycle-num">02</span>
                  <i class="fa-solid fa-shield-halved"></i>
                </div>
                <span class="com-cycle-phase">Filtrado continuo</span>
                <h3>Energía limpia y respaldo</h3>
                <p>El inversor entrega onda senoidal pura constante para punto de venta, internet, CCTV, iluminación esencial y refrigeración o cadena fría seleccionada; en refrigeración sanitaria o veterinaria no se prueba producto sensible ni se alteran protocolos, y el respaldo no sustituye monitoreo de temperatura ni planes de contingencia.</p>
                <div class="com-cycle-stat">
                  <span>98.2%</span><small>eficiencia</small>
                </div>
              </div>

              <div class="com-cycle-step">
                <div class="com-cycle-marker">
                  <span class="com-cycle-num">03</span>
                  <i class="fa-solid fa-battery-three-quarters"></i>
                </div>
                <span class="com-cycle-phase">Horario punta</span>
                <h3>Descarga y Peak Shaving</h3>
                <p>De 14:00 a 18:00 en verano evita comprar energía a $1.2850/kWh y recorta picos de demanda facturable, reduciendo consumo caro y cargos por demanda y distribución.</p>
                <div class="com-cycle-stat">
                  <span>$1.28</span><small>MXN / kWh evitado</small>
                </div>
              </div>
            </div>

            <div class="com-sector-chips">
              <div class="com-sector-chip">
                <strong>02 Comercio</strong>
                Cobro, comunicación, seguridad y refrigeración elegida.
              </div>
              <div class="com-sector-chip">
                <strong>03 Restaurantes</strong>
                Refrigeración elegida, iluminación, cobro e internet.
              </div>
              <div class="com-sector-chip">
                <strong>04 Veterinarias</strong>
                Conservación seleccionada, recepción y seguridad.
              </div>
              <div class="com-sector-chip">
                <strong>05 Cafeterías</strong>
                Refrigeración de leche, cobro e iluminación esencial.
              </div>
              <div class="com-sector-chip">
                <strong>06 Farmacias</strong>
                Cadena fría seleccionada, punto de venta y comunicación.
              </div>
            </div>

            <div class="com-flow-013">
              <div class="com-flow-card">
                <strong>01 Evaluación de cargas críticas</strong>
                <p>Revisión de qué consumos y equipos del negocio son indispensables durante una falla eléctrica, junto con contexto de alerta de red y plan de preparación para 7 días en Tijuana.</p>
              </div>
              <div class="com-flow-card">
                <strong>02 Diseño para tu inmueble</strong>
                <p>Definición de la configuración acorde a cargas, horas de respaldo, espacio disponible, distancias de cableado y condiciones eléctricas del establecimiento.</p>
              </div>
              <div class="com-flow-card">
                <strong>03 Instalación cotizada por separado</strong>
                <p>Instalación, paneles solares y materiales de conexión no vienen incluidos en el precio del equipo y se cotizan aparte; autonomía, conexión, compatibilidad, disponibilidad y vigencia se confirman al cotizar.</p>
              </div>
            </div>
          </div>
        </section>

        <section class="com-section com-section-light">
          <div class="container">
            <div class="com-section-head is-split">
              <div>
                <span class="com-eyebrow">Tarifa horaria</span>
                <h2 class="com-heading">Reloj tarifario GDMTH en Tijuana (24h)</h2>
                <p class="com-lead">
                  La altura de cada barra representa el costo por kWh del bloque. Las horas Punta se disparan y ahí es donde el BESS descarga para evitar el recibo caro.
                </p>
              </div>
              <div class="com-season-toggle" role="tablist" aria-label="Estación tarifaria">
                <button type="button" class="com-season-btn active" data-season="verano" role="tab">Verano · May–Oct</button>
                <button type="button" class="com-season-btn" data-season="invierno" role="tab">Invierno · Nov–Abr</button>
              </div>
            </div>

            <div class="com-chart-card">
              <p class="com-chart-note" id="comSeasonNote"></p>
              <div class="com-chart-legend">
                <span><i class="is-base"></i> Base · $0.6129/kWh</span>
                <span><i class="is-mid"></i> Intermedio · ~$0.85/kWh</span>
                <span><i class="is-punta"></i> Punta · $1.2850/kWh</span>
              </div>
              <div class="com-chart-wrapper">
                <div class="com-reloj-track" id="comHourlyBars"></div>
              </div>
              <div class="com-chart-actions">
                <span><strong>↓</strong> Carga en Base</span>
                <span><strong>↑</strong> Descarga en Punta</span>
              </div>
            </div>
          </div>
        </section>

        <section class="com-section com-section-elevated">
          <div class="container">
            <div class="com-section-head">
              <span class="com-eyebrow com-eyebrow-gold">Calculadora interactiva</span>
              <h2 class="com-heading">Proyecta tu ahorro mensual</h2>
              <p class="com-lead">
                Ajusta el nivel de uso del BESS sobre tu consumo en Punta. El número grande es lo que dejas de pagar cada mes con el diferencial tarifario GDMTH.
              </p>
            </div>

            <div class="com-calc-dashboard">
              <div class="com-calc-hero">
                <span class="com-calc-label">Ahorro proyectado</span>
                <div class="com-calc-number-row">
                  <span class="com-calc-currency">$</span>
                  <span class="com-calc-number" id="comBigMonthly">12,080</span>
                  <span class="com-calc-per">MXN/mes</span>
                </div>
                <p class="com-calc-annual" id="comBigAnnual">$144,960 MXN anuales</p>
                <p class="com-calc-kwh" id="comBigKwh">20,000 kWh desplazados al mes</p>
              </div>

              <div class="com-calc-control">
                <div class="com-calc-control-head">
                  <span>Nivel de uso del BESS</span>
                  <span class="com-calc-tag" id="comTierTag">100%</span>
                </div>
                <div class="com-tier-buttons" role="group" aria-label="Nivel de uso">
                  <button type="button" class="com-tier-btn" data-pct="25">25%</button>
                  <button type="button" class="com-tier-btn" data-pct="50">50%</button>
                  <button type="button" class="com-tier-btn" data-pct="75">75%</button>
                  <button type="button" class="com-tier-btn active" data-pct="100">100%</button>
                </div>
                <div class="com-tier-meter">
                  <div class="com-tier-meter-fill" id="bessComTierMeter" style="width:100%"></div>
                </div>
                <p class="com-calc-readout" id="comSelectedReadout">
                  <i class="fa-solid fa-bolt"></i>Arbitraje total del periodo punta · 20,000 kWh desplazados
                </p>
              </div>
            </div>

            <div class="com-split-panels">
              <div class="com-info-panel">
                <div class="bess-panel-header">
                  <h2 class="card-title-md">Economía del arbitraje GDMTH</h2>
                  <span class="bess-tag-gold">Tijuana · $0.6040/kWh neto</span>
                </div>
                <table class="bess-table">
                  <thead>
                    <tr>
                      <th>Concepto</th>
                      <th class="num">Valor</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Costo por kWh en Punta (verano)</td>
                      <td class="num">$1.2850 MXN</td>
                    </tr>
                    <tr>
                      <td>Costo por kWh en Base (carga BESS)</td>
                      <td class="num">$0.6129 MXN</td>
                    </tr>
                    <tr>
                      <td>Diferencial bruto</td>
                      <td class="num">$0.6721 / kWh</td>
                    </tr>
                    <tr>
                      <td>Eficiencia de ciclo round-trip</td>
                      <td class="num">90%</td>
                    </tr>
                    <tr>
                      <td>Costo real de carga (Base / 0.9)</td>
                      <td class="num">$0.6810</td>
                    </tr>
                    <tr class="highlight-row">
                      <td>Ahorro neto directo</td>
                      <td class="num">$0.6040 / kWh</td>
                    </tr>
                  </tbody>
                </table>
                <p class="bess-note">
                  En Tijuana, bajo tarifa GDMTH, Punta (14:00–18:00) aplica en verano (mayo a octubre) y en invierno (noviembre a abril) el beneficio se concentra en Base (00:00–17:00 y 22:00–24:00); en tarifas domésticas CFE (1/1A–1F y DAC) no hay descuento nocturno general ni ahorro garantizado por cargar de noche.
                </p>
              </div>

              <div class="com-info-panel">
                <div class="bess-panel-header">
                  <h2 class="card-title-md">kW vs. kWh · Etapas 6 / 10 / 16 kWh</h2>
                  <span class="bess-tag-teal">Base $0.604 MXN/kWh</span>
                </div>
                <table class="bess-table" id="comTierTable">
                  <thead>
                    <tr>
                      <th>Uso BESS</th>
                      <th class="num">kWh</th>
                      <th class="num">Ahorro</th>
                      <th>Impacto</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr data-uso="25">
                      <td>25%</td>
                      <td class="num">5,000</td>
                      <td class="num">$3,020</td>
                      <td>Cargas críticas y respaldo básico</td>
                    </tr>
                    <tr data-uso="50">
                      <td>50%</td>
                      <td class="num">10,000</td>
                      <td class="num">$6,040</td>
                      <td>Gestión parcial de demanda punta</td>
                    </tr>
                    <tr data-uso="75">
                      <td>75%</td>
                      <td class="num">15,000</td>
                      <td class="num">$9,060</td>
                      <td>Optimización avanzada de costos</td>
                    </tr>
                    <tr data-uso="100" class="highlight-row">
                      <td>100%</td>
                      <td class="num">20,000</td>
                      <td class="num">$12,080</td>
                      <td>Arbitraje total del periodo punta</td>
                    </tr>
                  </tbody>
                </table>
                <p class="bess-note">
                  Los <strong>kW</strong> definen qué puede encenderse a la vez (arranques de refrigeradores, bombas y compresores, corriente de batería, BMS y fase) y los <strong>kWh</strong> definen el tiempo de respaldo; sumar batería agrega energía pero no sube los kW del inversor, y las etapas de 6 / 10 / 16 kWh se cotizan aparte tras validar diseño y compatibilidad.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section class="com-section com-section-light">
          <div class="container">
            <div class="com-section-head">
              <span class="com-eyebrow">Arquitectura · Red + Solar</span>
              <h2 class="com-heading">Solar + BESS: dos estrategias que se suman</h2>
              <p class="com-lead">
                No compiten entre sí: el EMS decide cada 15 minutos si conviene autoconsumir, cargar la batería o exportar el excedente bajo el contrato vigente, y el diseño con transferencia adecuada aísla de CFE para alimentar solo los circuitos críticos definidos; no se autoriza inyectar a CFE por cuenta propia ni hacer puentes entre fuentes.
              </p>
            </div>

            <div class="com-dual-grid">
              <article class="com-dual-card">
                <span class="com-dual-label">Estrategia A</span>
                <h3><i class="fa-solid fa-solar-panel"></i>Cogeneración con CFE</h3>
                <p>
                  Los paneles se conectan al medidor de CFE: autoconsumes al instante y el excedente se acredita bajo las reglas del contrato vigente. Reduce el consumo neto mes a mes, aunque no almacena energía.
                </p>
              </article>
              <article class="com-dual-card is-primary">
                <span class="com-dual-label">Estrategia B · Recomendada</span>
                <h3><i class="fa-solid fa-car-battery"></i>Solar dedicado a cargar BESS</h3>
                <p>
                  Un arreglo solar carga las baterías durante el día y el BESS descarga en horario Punta sin depender del crédito de excedentes. El EMS decide cada 15 minutos entre sol, red Base o ambos.
                </p>
              </article>
            </div>

            <div class="com-dual-benefits">
              <div>
                <strong><i class="fa-solid fa-sun"></i>Sol a autoconsumo</strong>
                Cubre carga en tiempo real sin pasar por el medidor.
              </div>
              <div>
                <strong><i class="fa-solid fa-bolt"></i>Sol a batería</strong>
                Guarda energía limpia para descargar en Punta.
              </div>
              <div>
                <strong><i class="fa-solid fa-plug"></i>Excedente a CFE</strong>
                Se inyecta y acredita según el contrato vigente.
              </div>
            </div>
          </div>
        </section>

        <section class="com-section com-section-teal">
          <div class="container">
            <div class="com-section-head">
              <span class="com-eyebrow">Hardware</span>
              <h2 class="com-heading">Growatt WIT · Dyness DH200F</h2>
              <p class="com-lead">
                Plataforma C&amp;I trifásica, LFP y escalable: del gabinete DH200F de 100 kW / 215 kWh hasta configuraciones multi-MW con DH800Y; más batería suma energía pero no incrementa la potencia en kW del inversor, y la instalación se cotiza por separado.
              </p>
            </div>

            <div class="com-hw-grid">
              <div class="com-hw-card">
                <div class="com-hw-thumb">
                  <img
                    src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80"
                    alt="Inversores y electrónica trifásica comercial"
                  >
                </div>
                <div class="com-hw-body">
                  <div class="com-hw-card-head">
                    <i class="fa-solid fa-microchip"></i>
                    <span>Inversor · Growatt</span>
                  </div>
                  <h3>WIT Serie HU</h3>
                  <ul class="com-hw-specs">
                    <li>Híbrido trifásico 50–100 kW</li>
                    <li>Escalable hasta 300 kW</li>
                    <li>Carga desbalanceada al 100%</li>
                    <li>UPS, arranque en negro</li>
                    <li>98.2% eficiencia · IP66</li>
                  </ul>
                </div>
              </div>

              <div class="com-hw-card">
                <div class="com-hw-thumb">
                  <img
                    src="https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&w=900&q=80"
                    alt="Gabinete comercial de baterías LFP"
                  >
                </div>
                <div class="com-hw-body">
                  <div class="com-hw-card-head">
                    <i class="fa-solid fa-battery-full"></i>
                    <span>Batería · Dyness</span>
                  </div>
                  <h3>DH200F / DH200Y / DH800Y</h3>
                  <ul class="com-hw-specs">
                    <li>Gabinetes trifásicos LFP · 400 V AC</li>
                    <li>DH200F: 100 kW / 215 kWh</li>
                    <li>Escalable a 2.3 MWh con DH200Y</li>
                    <li>Hasta 4.2 MW / 16.7 MWh con DH800Y</li>
                  </ul>
                </div>
              </div>

              <div class="com-hw-card">
                <div class="com-hw-thumb">
                  <img
                    src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80"
                    alt="Esquemas financieros para proyectos comerciales"
                  >
                </div>
                <div class="com-hw-body">
                  <div class="com-hw-card-head">
                    <i class="fa-solid fa-file-contract"></i>
                    <span>Adquisición</span>
                  </div>
                  <h3>Rutas de pago</h3>
                  <ul class="com-hw-specs">
                    <li>Compra directa</li>
                    <li>PPA (financiado e instalado, sin inversión inicial)</li>
                    <li>Financiamiento directo con fianza</li>
                    <li>70% de anticipo + mensualidades</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="com-section com-section-light">
          <div class="container">
            <div class="com-section-head">
              <span class="com-eyebrow">Ingeniería que se adapta a tu espacio</span>
              <h2 class="com-heading">Energía bien guardada. Respaldo bien pensado.</h2>
              <p class="com-lead">
                Una batería almacena energía. El inversor entrega potencia. Elegimos ambas piezas según tus cargas, horas de respaldo y espacio disponible.
              </p>
            </div>

            <div class="com-cat-grid">
              <article class="com-cat-card">
                <div class="com-cat-media">
                  <img
                    src="https://solarkpowerbank.manus.space/assets/imagenes/dyness-dl50f-catalogo-oficial-20261029.webp"
                    alt="Dyness DL5.0F: montaje en pared, suelo y rack en composición original de catálogo"
                    loading="lazy"
                  >
                </div>
                <div class="com-cat-body">
                  <span class="com-cat-meta">DYNESS DL5.0F · POR COTIZAR</span>
                  <h3>Una base compacta. Espacio para crecer.</h3>
                  <p>
                    Batería de litio-ferrofosfato para cargas seleccionadas en hogar y pequeño comercio. Su ficha contempla pared, rack o suelo, con accesorios y límites de montaje que deben confirmarse.
                  </p>
                  <div class="com-cat-metrics">
                    <div>
                      <strong>5.12 kWh</strong>
                      <span>ENERGÍA NOMINAL POR MÓDULO</span>
                    </div>
                    <div>
                      <strong>51.2 V DC</strong>
                      <span>TENSIÓN NOMINAL DE BATERÍA</span>
                    </div>
                  </div>
                  <div class="com-cat-tags">
                    <span>LFP · LiFePO₄</span>
                    <span>CAN / RS485</span>
                    <span>IP20 · uso interior</span>
                  </div>
                  <p class="com-cat-note">
                    Imagen original de catálogo Dyness. No es una instalación de SOLARK; accesorios y montaje sujetos a cotización. Ficha: 4.864 kWh útiles DC por módulo, antes de pérdidas AC. La expansión añade energía, no potencia al inversor. Conjunto Growatt/Dyness sujeto a validación de modelos, firmware y BMS.
                  </p>
                  <a class="com-cat-link" href="https://solarkpowerbank.manus.space/assets/fichas/Dyness_DL5_0F_ficha_es.pdf" rel="noopener noreferrer" target="_blank">
                    <span>Consultar ficha Dyness</span>
                    <i class="fa-solid fa-arrow-up-right-from-square"></i>
                  </a>
                </div>
              </article>

              <article class="com-cat-card">
                <div class="com-cat-media">
                  <img
                    src="https://solarkpowerbank.manus.space/assets/imagenes/dyness-powerbrick-sc-garaje-oficial-20261029.webp"
                    alt="Dyness PowerBrick SC: imagen original del fabricante en garaje"
                    loading="lazy"
                  >
                </div>
                <div class="com-cat-body">
                  <span class="com-cat-meta">DYNESS POWERBRICK SC · POR COTIZAR</span>
                  <h3>Más reserva. Un formato de piso.</h3>
                  <p>
                    Para un proyecto que busca mayor almacenamiento en un solo equipo. La selección de refrigeración, bombas y operación comercial se confirma con mediciones, arranques y cargas simultáneas.
                  </p>
                  <div class="com-cat-metrics">
                    <div>
                      <strong>16.08 kWh</strong>
                      <span>NOMINAL · 16.076 kWh EN FICHA</span>
                    </div>
                    <div>
                      <strong>51.2 V DC</strong>
                      <span>TENSIÓN NOMINAL DE BATERÍA</span>
                    </div>
                  </div>
                  <div class="com-cat-tags">
                    <span>LFP · LiFePO₄</span>
                    <span>Pantalla LCD</span>
                    <span>CAN / RS485</span>
                  </div>
                  <p class="com-cat-note">
                    Imagen original de catálogo Dyness. No es una instalación de SOLARK; accesorios y montaje sujetos a cotización. Ficha: 15.272 kWh útiles DC. Ruedas y accesorios según edición y cotización; no se anuncian incluidos. Capacidad, potencia, montaje y disponibilidad se verifican antes de contratar.
                  </p>
                  <a class="com-cat-link" href="https://solarkpowerbank.manus.space/assets/fichas/Dyness_PowerBrick_SC_ficha_es.pdf" rel="noopener noreferrer" target="_blank">
                    <span>Consultar ficha PowerBrick SC</span>
                    <i class="fa-solid fa-arrow-up-right-from-square"></i>
                  </a>
                </div>
              </article>
            </div>

            <div class="com-cat-banner">
              Esta línea Dyness se cotiza por separado. Los precios de los kits Growatt/HOPE más abajo corresponden sólo a esos kits; no se trasladan a una batería Dyness. La ficha menciona compatibilidad por marcas, pero no aprueba por sí sola una pareja concreta de inversor, batería y firmware.
            </div>
          </div>
        </section>

        <section class="com-section com-section-void">
          <div class="container">
            <div class="com-section-head">
              <span class="com-eyebrow">Growatt + HOPE · Oferta aprobada</span>
              <h2 class="com-heading">Dos kits claros. Una evaluación a tu medida.</h2>
              <p class="com-lead">
                Precios MXN exclusivos para instalación fija en estos dos kits (no estación portátil; paneles, instalación y materiales de conexión cotizados por separado; seguimiento remoto vía app/plataforma del fabricante según equipo y conectividad).
              </p>
            </div>

            <div class="com-cat-grid">
              <article class="com-cat-card">
                <div class="com-cat-media">
                  <img
                    src="https://solarkpowerbank.manus.space/assets/imagenes/kit-1-real.webp"
                    alt="Kit 1 real: SPE6000US y dos baterías HOPE5.0L-B1"
                    loading="lazy"
                  >
                </div>
                <div class="com-cat-body">
                  <span class="com-cat-meta">KIT 01 · PARED · $72,430.40 MXN</span>
                  <h3>Una base para lo esencial.</h3>
                  <p>
                    Growatt SPE 6000 US + 2 × HOPE5.0L-B1 + 2 kits de montaje (≈10 kWh nominales, 9.98/10.24 kWh según revisión y 10.0 kWh útiles DC antes de pérdidas AC; doble MPPT y PV recomendado de 9 kWp sin incluir paneles).
                  </p>
                  <div class="com-cat-metrics">
                    <div>
                      <strong>$72,430.40</strong>
                      <span>MXN · ≈10 kWh nominales</span>
                    </div>
                    <div>
                      <strong>6 kW</strong>
                      <span>SPE 6000 US · banco por validar</span>
                    </div>
                  </div>
                  <p class="com-cat-note">
                    Orientado a refrigerador seleccionado, iluminación, internet y seguridad; sujeto a visita, ficha, firmware, acometida y confirmación de batería, accesorios y montaje.
                  </p>
                </div>
              </article>

              <article class="com-cat-card">
                <div class="com-cat-media">
                  <img
                    src="https://solarkpowerbank.manus.space/assets/imagenes/kit-2-real.webp"
                    alt="Kit 2 real: SPE6000US y batería HOPE14.3L-A1 de piso"
                    loading="lazy"
                  >
                </div>
                <div class="com-cat-body">
                  <span class="com-cat-meta">KIT 02 · PISO · $93,525.09 MXN</span>
                  <h3>Más energía almacenada.</h3>
                  <p>
                    Growatt SPE 6000 US + HOPE14.3L-A1 + kit de ruedas del anuncio (14.3 kWh nominales y 13.3 kWh útiles DC antes de pérdidas AC; también aplicable a perfiles domésticos de referencia con 20.5 h orientativas en batería sola sobre 9.5 kWh DC tras reserva y 463.9 W DC).
                  </p>
                  <div class="com-cat-metrics">
                    <div>
                      <strong>$93,525.09</strong>
                      <span>MXN · 14.3 kWh nominales</span>
                    </div>
                    <div>
                      <strong>13.3 kWh</strong>
                      <span>Útiles DC · 6 kW por validar</span>
                    </div>
                  </div>
                  <p class="com-cat-note">
                    Orientado a refrigeración elegida, punto de venta, CCTV, control de acceso, caja y terminales; edición exacta y accesorios de montaje por aprobar.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section class="com-section com-section-elevated">
          <div class="container">
            <div class="com-section-head">
              <span class="com-eyebrow com-eyebrow-gold">Siguiente paso</span>
              <h2 class="com-heading">Diagnóstico y dimensionamiento sin costo</h2>
              <p class="com-lead">
                Revisamos acometida 127 V y/o 220 V (frente a 120/240 V ref. US), fases, familia de breakers, conductor, neutro, puesta a tierra continua, entrada CFE protegida, banco/BMS, selector/bypass manual I–0–II (aislamiento o mantenimiento, no ATS automático por sí solo) y subtablero de cargas críticas, junto con volantes con QR para WhatsApp y contacto técnico, y un plan de contingencia para 7 días en Tijuana.
              </p>
            </div>

            <div class="com-photo-cta-grid">
              <button type="button" class="com-img-btn add-com-sku">
                <img
                  src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=80"
                  alt="Sistema comercial Dyness DH200F y respaldo solar"
                  class="com-img-btn-bg"
                >
                <div class="com-img-btn-scrim"></div>
                <div class="com-img-btn-content">
                  <span class="com-img-btn-eyebrow">Referencia · $1,680,000 MXN</span>
                  <span class="com-img-btn-title">Agregar DH200F 215 kWh</span>
                  <span class="com-img-btn-desc">Gabinete trifásico LFP + Growatt WIT para arbitraje y respaldo; instalación aparte.</span>
                  <span class="com-img-btn-cta">
                    <i class="fa-solid fa-cart-plus"></i>
                    <span>Agregar a la lista</span>
                  </span>
                </div>
              </button>

              <a href="#cotizar" data-route="cotizar" class="com-img-btn">
                <img
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80"
                  alt="Evaluación de recibos CFE y curva de carga"
                  class="com-img-btn-bg"
                >
                <div class="com-img-btn-scrim"></div>
                <div class="com-img-btn-content">
                  <span class="com-img-btn-eyebrow">Diagnóstico GDMTH</span>
                  <span class="com-img-btn-title">Mandar recibos CFE</span>
                  <span class="com-img-btn-desc">Evalúa 12 meses de facturación, cargas críticas y perfil de 15 minutos sin costo.</span>
                  <span class="com-img-btn-cta">
                    <i class="fa-solid fa-arrow-right"></i>
                    <span>Ir a cotizar</span>
                  </span>
                </div>
              </a>

              <a href="https://wa.me/526643299742" target="_blank" rel="noopener noreferrer" class="com-img-btn">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80"
                  alt="Contacto técnico SolarK y Grupo 6 en Tijuana"
                  class="com-img-btn-bg"
                >
                <div class="com-img-btn-scrim"></div>
                <div class="com-img-btn-content">
                  <span class="com-img-btn-eyebrow">SolarK · Tijuana y Playas</span>
                  <span class="com-img-btn-title">WhatsApp y asesoría</span>
                  <span class="com-img-btn-desc">WhatsApp +52 664 329 9742 · Ricardo Lara Ferreiro · +52 664 362 3051</span>
                  <span class="com-img-btn-cta">
                    <i class="fa-brands fa-whatsapp"></i>
                    <span>Escribir por WhatsApp</span>
                  </span>
                </div>
              </a>
            </div>

            <div class="com-cta-contacts">
              <span>SOLARK · Tijuana y Playas de Tijuana · Powered by Grupo 6 Constructora (constructorag6.com) · ConstruyeBC (construyebc.replit.app)</span>
              <a href="tel:+526643623051">+52 664 362 3051 · rlara@constructorag6.com</a>
            </div>
          </div>
        </section>
      `;
    },
    init() {
      document.querySelectorAll('.com-op-btn').forEach((btn) => {
        btn.addEventListener('click', () => updateComOpMode(btn.dataset.op));
      });

      document.querySelectorAll('.com-tier-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.com-tier-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          renderComProjection(btn.dataset.pct);
        });
      });

      document.querySelectorAll('.com-season-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.com-season-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          renderHourlyChart(btn.dataset.season);
        });
      });

      document.querySelectorAll('.add-com-sku').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (typeof addToCart === 'function') {
            addToCart(COM_ITEM.sku, COM_ITEM.name, COM_ITEM.price, 1);
          }
        });
      });

      updateComOpMode(activeComOpMode);
      renderHourlyChart(activeSeason);
      renderComProjection(comTier);
      if (comCycleAnimId) cancelAnimationFrame(comCycleAnimId);
      comCycleAnimId = requestAnimationFrame(loopComCycleCanvas);
    }
  });
})();