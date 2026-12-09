(function () {
  function updateCfeCalculator() {
    const bill = state.cfeBill;
    const hspEfficiency = 5.8 / state.zoneHsp;
    const panelsNeeded = Math.max(4, Math.ceil((bill / 820) * state.tariffFactor * hspEfficiency));
    const kwp = panelsNeeded * 0.62;
    const annualSavings = Math.round(bill * 6 * 0.96);
    const estCost = Math.round(kwp * 21800);
    const paybackYears = Math.max(2.1, estCost / Math.max(1, annualSavings));
    const savings25Yr = Math.round(annualSavings * 25 - estCost);
    const co2Tons = (kwp * 0.72).toFixed(1);

    state.calcKwp = kwp;
    state.calcPanels = panelsNeeded;
    state.calcEstCost = estCost;
    state.calcCo2 = co2Tons;

    document.getElementById('cfeBillDisplay').textContent = formatMXN(bill);
    document.getElementById('resKwp').textContent = `${kwp.toFixed(2)} kWp`;
    document.getElementById('resPanels').textContent = `${panelsNeeded} paneles`;
    document.getElementById('resAnnualSavings').textContent = `$${annualSavings.toLocaleString('es-MX')}`;
    document.getElementById('resPayback').textContent = `${paybackYears.toFixed(1)} años`;
    document.getElementById('res25YrSavings').textContent = `Ahorro a 25 años: ${formatMXN(savings25Yr)}`;

    document.getElementById('calcZoneBadge').textContent = `${state.zoneHsp} HSP`;
    document.getElementById('summaryKwpLine').textContent = `${kwp.toFixed(2)} kWp (${panelsNeeded} paneles)`;
    document.getElementById('summaryCostLine').textContent = formatMXN(estCost);
    document.getElementById('summaryCo2Line').textContent = `${co2Tons} Ton/año`;

    const startX = 36;
    const endX = 535;
    const zeroY = 96;
    const bottomY = 128;
    const topY = 20;

    const breakevenRatio = Math.min(0.45, Math.max(0.1, paybackYears / 25));
    const breakevenX = startX + (endX - startX) * breakevenRatio;

    const lineD = `M ${startX} ${bottomY} L ${breakevenX.toFixed(1)} ${zeroY} L ${endX} ${topY}`;
    const areaD = `${lineD} L ${endX} ${zeroY} L ${breakevenX.toFixed(1)} ${zeroY} Z`;

    document.getElementById('roiLinePath').setAttribute('d', lineD);
    document.getElementById('roiAreaPath').setAttribute('d', areaD);

    const dot = document.getElementById('roiBreakevenDot');
    const label = document.getElementById('roiBreakevenLabel');
    dot.setAttribute('cx', breakevenX.toFixed(1));
    dot.setAttribute('cy', zeroY);
    label.setAttribute('x', (breakevenX + 10).toFixed(1));
    label.setAttribute('y', zeroY - 8);
    label.textContent = `ROI ${paybackYears.toFixed(1)} años`;
  }

  function injectCalculadoraStyles() {
    if (document.getElementById('calcVariedStyles')) return;
    const style = document.createElement('style');
    style.id = 'calcVariedStyles';
    style.textContent = `
      .calc-band {
        padding: 4.5rem 0;
        border-bottom: 1px solid var(--border);
      }
      .calc-band-light {
        background:
          radial-gradient(ellipse at 12% 10%, rgba(111, 158, 176, 0.24), transparent 55%),
          radial-gradient(ellipse at 88% 85%, rgba(212, 175, 55, 0.16), transparent 58%),
          linear-gradient(155deg, #f8fbfd 0%, #edf4f7 52%, #f7f4eb 100%);
        color: #0f172a;
      }
      .calc-band-light .title,
      .calc-band-light .calc-title,
      .calc-band-light h2,
      .calc-band-light h3,
      .calc-band-light strong {
        color: #0f172a;
      }
      .calc-band-light .lead,
      .calc-band-light .calc-lead,
      .calc-band-light p,
      .calc-band-light label {
        color: #334155;
      }
      .calc-band-light .calc-kicker {
        color: #255263;
      }
      .calc-band-light .calc-panel.calc-surface {
        background: linear-gradient(155deg, #fbf5e4 0%, #f4f8fa 55%, #ffffff 100%);
        border: 1px solid #b47d00;
      }
      .calc-band-light .quote-panel.calc-summary-surface {
        background: linear-gradient(155deg, #e8f2f6 0%, #f7fbfd 55%, #ffffff 100%);
        border: 1px solid rgba(37, 82, 99, 0.22);
      }
      .calc-band-light .quote-panel.calc-summary-surface .card-title-md {
        color: #0f172a;
      }
      .calc-band-light .calc-big-readout {
        color: #9a6b00;
      }
      .calc-band-light input[type="range"] {
        background: rgba(15, 23, 42, 0.18);
      }
      .calc-band-light input[type="range"]::-webkit-slider-thumb {
        background: #b47d00;
        border-color: #ffffff;
      }
      .calc-band-light input[type="range"]::-moz-range-thumb {
        background: #b47d00;
        border-color: #ffffff;
      }
      .calc-band-light .tariff-btn {
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.16);
        color: #0f172a;
      }
      .calc-band-light .tariff-btn strong {
        color: #0f172a;
      }
      .calc-band-light .tariff-btn span {
        color: #475569;
      }
      .calc-band-light .tariff-btn:hover {
        border-color: #255263;
        background: #f1f6f9;
      }
      .calc-band-light .tariff-btn.active {
        background: linear-gradient(135deg, #255263 0%, #1b3d4a 100%);
        border-color: #255263;
        color: #ffffff;
      }
      .calc-band-light .tariff-btn.active strong {
        color: #ffffff;
      }
      .calc-band-light .tariff-btn.active span {
        color: #f0d78c;
      }
      .calc-band-light .roi-stat-box {
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.14);
      }
      .calc-band-light .roi-stat-box .k {
        color: #475569;
      }
      .calc-band-light .roi-stat-box .v {
        color: #9a6b00;
      }
      .calc-band-light .roi-chart-container {
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.14);
      }
      .calc-band-light .roi-chart-header span:first-child {
        color: #334155;
      }
      .calc-band-light #res25YrSavings {
        color: #9a6b00 !important;
      }
      .calc-band-light #roiCurveSvg line {
        stroke: rgba(15, 23, 42, 0.16);
      }
      .calc-band-light #roiLinePath {
        stroke: #b47d00;
      }
      .calc-band-light #roiAreaGrad stop {
        stop-color: #b47d00;
      }
      .calc-band-light #roiBreakevenDot {
        fill: #255263;
        stroke: #ffffff;
      }
      .calc-band-light #roiBreakevenLabel {
        fill: #255263;
      }
      .calc-band-light #roiCurveSvg text:not(#roiBreakevenLabel) {
        fill: #475569;
      }
      .calc-band-light .summary-section-head {
        border-bottom-color: rgba(15, 23, 42, 0.14);
        color: #255263;
      }
      .calc-band-light .summary-row {
        border-bottom-color: rgba(15, 23, 42, 0.1);
      }
      .calc-band-light .summary-row span {
        color: #334155;
      }
      .calc-band-light .summary-row strong {
        color: #0f172a;
      }
      .calc-band-light .btn-primary,
      .calc-band-light .btn-primary span {
        color: #ffffff;
      }
      .calc-head {
        max-width: 740px;
        margin-bottom: 2.25rem;
      }
      .calc-kicker {
        display: inline-block;
        font-family: var(--font-mono);
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: var(--grid-teal);
        margin-bottom: 0.6rem;
      }
      .calc-title {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: clamp(1.9rem, 3.6vw, 2.65rem);
        line-height: 1.06;
        letter-spacing: -0.01em;
        color: var(--text-main);
        margin-bottom: 0.8rem;
      }
      .calc-lead {
        color: var(--text-muted);
        font-size: 0.98rem;
        line-height: 1.65;
        max-width: 64ch;
      }
      .calc-panel.calc-surface {
        background:
          radial-gradient(ellipse at top left, var(--gold-dim), transparent 62%),
          linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-surface) 100%);
      }
      .quote-panel.calc-summary-surface {
        background: linear-gradient(155deg, color-mix(in srgb, var(--grid-teal) 14%, var(--bg-elevated)) 0%, var(--bg-surface) 100%);
      }
      .quote-panel.calc-summary-surface .card-title-md {
        color: #ffffff;
      }

      @media (max-width: 899px) {
        .monumental-hero.bess-sub-hero .hero-content-layer {
          padding-left: 1.25rem;
          padding-right: 1.25rem;
        }
        .calc-band {
          padding: 3rem 0;
        }
        .simulator-layout {
          gap: 1rem;
        }
        .calc-panel,
        .quote-panel {
          padding: 1.15rem;
        }
        .calc-group {
          margin-bottom: 1.15rem;
        }
        .calc-big-readout {
          font-size: 1.15rem;
        }
        .tariff-selector {
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.5rem;
        }
        .zone-selector {
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.5rem;
        }
        .zone-selector .tariff-btn:last-child {
          grid-column: 1 / -1;
        }
        .tariff-btn {
          padding: 0.6rem 0.65rem;
        }
        .tariff-btn strong {
          font-size: 0.82rem;
        }
        .tariff-btn span {
          font-size: 0.7rem;
        }
        .roi-results-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.55rem;
          margin-bottom: 1.1rem;
        }
        .roi-stat-box {
          padding: 0.7rem 0.75rem;
        }
        .roi-stat-box .k {
          font-size: 0.68rem;
        }
        .roi-stat-box .v {
          font-size: 1.05rem;
          margin-top: 0.25rem;
        }
        .roi-chart-container {
          padding: 0.85rem;
        }
        .roi-chart-header {
          flex-direction: column;
          align-items: flex-start;
          gap: 0.25rem;
          font-size: 0.76rem;
        }
      }
    `;
    document.head.appendChild(style);
  }

  registerPage('calculadora', {
    render() {
      injectCalculadoraStyles();
      return `
        <section class="monumental-hero bess-sub-hero">
          <img
            src="/imgs/calc.jpg"
            alt="Simulación fotovoltaica y análisis de retorno en México"
            class="bess-sub-hero-img"
          >
          <div class="bess-sub-hero-overlay bess-overlay-light"></div>

          <div class="container hero-content-layer">
            <div class="hero-main-row">
              <div>
                <h1 class="hero-title">Dimensionamiento y retorno a 25 años</h1>
                <p class="hero-subtitle">
                  Ingresa tu recibo bimestral CFE, selecciona tu tarifa y zona de irradiación en México para proyectar la capacidad del sistema y transferirlo a cotización.
                </p>
                <div class="hero-cta-row">
                  <button type="button" class="btn-primary" id="heroTransferCalcBtn">
                    <i class="fa-solid fa-file-invoice-dollar" aria-hidden="true"></i>
                    <span>Transferir a cotización</span>
                  </button>
                  <a href="#productos" data-route="productos" class="btn-secondary">
                    <i class="fa-solid fa-solar-panel" aria-hidden="true"></i>
                    <span>Ver equipos</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="calc-band calc-band-light">
          <div class="container">
            <div class="head is-centered">
            <h2 class="title">Calculadora de capacidad y retorno</h2>
            <p class="lead">Ajusta el gasto bimestral, la tarifa aplicable y las horas solares pico de tu región para estimar paneles, ahorro anual y punto de equilibrio.</p>
          </div>

            <div class="simulator-layout">
              <div class="calc-panel calc-surface">
                <div class="calc-group">
                  <div class="calc-label-header">
                    <label for="cfeBillSlider">Recibo bimestral CFE (MXN)</label>
                    <span class="calc-big-readout" id="cfeBillDisplay">${formatMXN(state.cfeBill)}</span>
                  </div>
                  <input type="range" id="cfeBillSlider" min="2500" max="120000" step="500" value="${state.cfeBill}">
                </div>

                <div class="calc-group">
                  <div class="calc-label-header">
                    <label>Tarifa CFE</label>
                  </div>
                  <div class="tariff-selector" id="tariffSelector">
                    <button type="button" class="tariff-btn ${state.tariffName === 'Tarifa DAC' ? 'active' : ''}" data-factor="1.0" data-tariff="Tarifa DAC">
                      <strong>DAC</strong>
                      <span>Alto consumo</span>
                    </button>
                    <button type="button" class="tariff-btn ${state.tariffName === 'Tarifa 1F' ? 'active' : ''}" data-factor="1.06" data-tariff="Tarifa 1F">
                      <strong>Tarifa 1F</strong>
                      <span>Doméstica</span>
                    </button>
                    <button type="button" class="tariff-btn ${state.tariffName === 'Tarifa PDBT' ? 'active' : ''}" data-factor="0.93" data-tariff="Tarifa PDBT">
                      <strong>PDBT</strong>
                      <span>Comercial</span>
                    </button>
                    <button type="button" class="tariff-btn ${state.tariffName === 'Tarifa GDMTH' ? 'active' : ''}" data-factor="0.86" data-tariff="Tarifa GDMTH">
                      <strong>GDMTH</strong>
                      <span>Industrial</span>
                    </button>
                  </div>
                </div>

                <div class="calc-group">
                  <div class="calc-label-header">
                    <label>Zona de irradiación en México</label>
                  </div>
                  <div class="zone-selector" id="zoneSelector">
                    <button type="button" class="tariff-btn ${state.zoneHsp === 6.2 ? 'active' : ''}" data-hsp="6.2" data-zone="Noroeste / Baja California">
                      <strong>Noroeste / BC</strong>
                      <span>6.2 kWh/m²</span>
                    </button>
                    <button type="button" class="tariff-btn ${state.zoneHsp === 5.9 ? 'active' : ''}" data-hsp="5.9" data-zone="Norte">
                      <strong>Norte</strong>
                      <span>5.9 kWh/m²</span>
                    </button>
                    <button type="button" class="tariff-btn ${state.zoneHsp === 5.7 ? 'active' : ''}" data-hsp="5.7" data-zone="Bajío">
                      <strong>Bajío</strong>
                      <span>5.7 kWh/m²</span>
                    </button>
                    <button type="button" class="tariff-btn ${state.zoneHsp === 5.3 ? 'active' : ''}" data-hsp="5.3" data-zone="Centro">
                      <strong>Centro</strong>
                      <span>5.3 kWh/m²</span>
                    </button>
                    <button type="button" class="tariff-btn ${state.zoneHsp === 5.5 ? 'active' : ''}" data-hsp="5.5" data-zone="Sur / Sureste">
                      <strong>Sur / Sureste</strong>
                      <span>5.5 kWh/m²</span>
                    </button>
                  </div>
                </div>

                <div class="roi-results-grid">
                  <div class="roi-stat-box">
                    <div class="k">Potencia</div>
                    <div class="v" id="resKwp">9.30 kWp</div>
                  </div>
                  <div class="roi-stat-box">
                    <div class="k">Módulos 620W</div>
                    <div class="v" id="resPanels">15 paneles</div>
                  </div>
                  <div class="roi-stat-box">
                    <div class="k">Ahorro anual</div>
                    <div class="v" id="resAnnualSavings">$72,000</div>
                  </div>
                  <div class="roi-stat-box">
                    <div class="k">Retorno (ROI)</div>
                    <div class="v" id="resPayback">2.8 años</div>
                  </div>
                </div>

                <div class="roi-chart-container">
                  <div class="roi-chart-header">
                    <span>Ahorro acumulado proyectado (25 años)</span>
                    <span style="color: var(--gold-bright); font-weight: 600;" id="res25YrSavings">Ahorro a 25 años: $1,597,260 MXN</span>
                  </div>
                  <svg id="roiCurveSvg" viewBox="0 0 560 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <linearGradient id="roiAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="var(--gold)" stop-opacity="0.3" />
                        <stop offset="100%" stop-color="var(--gold)" stop-opacity="0.0" />
                      </linearGradient>
                    </defs>
                    <line x1="36" y1="18" x2="36" y2="134" stroke="var(--border)" />
                    <line x1="36" y1="134" x2="540" y2="134" stroke="var(--border-strong)" />
                    <line x1="36" y1="96" x2="540" y2="96" stroke="var(--border)" stroke-dasharray="4 4" />
                    <path id="roiAreaPath" d="" fill="url(#roiAreaGrad)" />
                    <path id="roiLinePath" d="" stroke="var(--gold-bright)" stroke-width="2.4" fill="none" />
                    <circle id="roiBreakevenDot" cx="135" cy="96" r="4.5" fill="var(--grid-teal)" stroke="var(--bg-void)" stroke-width="2" />
                    <text id="roiBreakevenLabel" x="145" y="88" fill="var(--grid-teal)" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="600">ROI 2.8 años</text>
                    <text x="40" y="148" fill="var(--text-muted)" font-family="Plus Jakarta Sans, sans-serif" font-size="9">Año 0</text>
                    <text x="275" y="148" fill="var(--text-muted)" font-family="Plus Jakarta Sans, sans-serif" font-size="9">Año 12</text>
                    <text x="498" y="148" fill="var(--text-muted)" font-family="Plus Jakarta Sans, sans-serif" font-size="9">Año 25</text>
                  </svg>
                </div>
              </div>

              <div class="quote-panel calc-summary-surface">
                <h3 class="card-title-md" style="margin-bottom: 0.65rem;">Resumen de sistema</h3>
                <p style="color: var(--text-muted); font-size: 0.88rem; margin-bottom: 1.25rem;">
                  Envía este dimensionamiento a la solicitud de cotización para recibir propuesta técnica con desglose de equipos e instalación.
                </p>

                <div class="summary-section-head">
                  <span>Dimensionamiento</span>
                  <span id="calcZoneBadge">${state.zoneHsp} HSP</span>
                </div>
                <div class="summary-list">
                  <div class="summary-row">
                    <span>Capacidad</span>
                    <strong id="summaryKwpLine">9.30 kWp (15 paneles)</strong>
                  </div>
                  <div class="summary-row">
                    <span>Inversión estimada</span>
                    <strong id="summaryCostLine">$202,740 MXN</strong>
                  </div>
                  <div class="summary-row">
                    <span>CO₂ evitado</span>
                    <strong id="summaryCo2Line">6.7 Ton/año</strong>
                  </div>
                </div>

                <button type="button" id="transferCalcToQuoteBtn" class="btn-primary btn-block" style="padding: 0.92rem;">
                  <span>Transferir a cotización</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      `;
    },
    init() {
      function transferToQuote() {
        const sku = `SYS-CFE-${state.calcKwp.toFixed(1)}KW`;
        const label = `Sistema Fotovoltaico ${state.calcKwp.toFixed(2)} kWp (${state.calcPanels} paneles) - ${state.tariffName}`;
        state.cart.set(sku, { sku, name: label, price: state.calcEstCost, qty: 1 });
        updateCartUI();
        history.pushState(null, '', '#cotizar');
        navigateToRoute('cotizar');
      }

      document.getElementById('cfeBillSlider').addEventListener('input', (e) => {
        state.cfeBill = Number(e.target.value);
        updateCfeCalculator();
      });

      document.querySelectorAll('#tariffSelector .tariff-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#tariffSelector .tariff-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          state.tariffFactor = Number(btn.dataset.factor);
          state.tariffName = btn.dataset.tariff;
          updateCfeCalculator();
        });
      });

      document.querySelectorAll('#zoneSelector .tariff-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#zoneSelector .tariff-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          state.zoneHsp = Number(btn.dataset.hsp);
          state.zoneName = btn.dataset.zone;
          updateCfeCalculator();
        });
      });

      document.getElementById('transferCalcToQuoteBtn').addEventListener('click', transferToQuote);
      document.getElementById('heroTransferCalcBtn').addEventListener('click', transferToQuote);

      updateCfeCalculator();
    }
  });
})();