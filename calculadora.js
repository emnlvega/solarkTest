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
    document.getElementById('resPanels').textContent = `${panelsNeeded} Paneles`;
    document.getElementById('resAnnualSavings').textContent = `$${annualSavings.toLocaleString('es-MX')}`;
    document.getElementById('resPayback').textContent = `${paybackYears.toFixed(1)} Años`;
    document.getElementById('res25YrSavings').textContent = `AHORRO 25 AÑOS: ${formatMXN(savings25Yr)}`;

    document.getElementById('calcZoneBadge').textContent = `${state.zoneHsp} HSP`;
    document.getElementById('summaryKwpLine').textContent = `${kwp.toFixed(2)} kWp (${panelsNeeded} paneles)`;
    document.getElementById('summaryCostLine').textContent = formatMXN(estCost);
    document.getElementById('summaryCo2Line').textContent = `${co2Tons} Ton / Año`;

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
    label.textContent = `ROI ${paybackYears.toFixed(1)} AÑOS`;
  }

  registerPage('calculadora', {
    render() {
      return `
        <section class="section">
          <div class="container">
            <div class="section-header">
              <div>
                <h2 class="section-title">Dimensionamiento y Retorno a 25 Años</h2>
              </div>
              <p class="section-desc">
                Ingresa tu recibo bimestral CFE, selecciona tu tarifa y zona de irradiación en México para proyectar la capacidad del sistema y transferirlo a cotización.
              </p>
            </div>

            <div class="simulator-layout">
              <div class="calc-panel">
                <div class="calc-group">
                  <div class="calc-label-header">
                    <label for="cfeBillSlider">RECIBO BIMESTRAL CFE (MXN)</label>
                    <span class="calc-big-readout" id="cfeBillDisplay">${formatMXN(state.cfeBill)}</span>
                  </div>
                  <input type="range" id="cfeBillSlider" min="2500" max="120000" step="500" value="${state.cfeBill}">
                </div>

                <div class="calc-group">
                  <div class="calc-label-header">
                    <label>TARIFA CFE</label>
                  </div>
                  <div class="tariff-selector" id="tariffSelector">
                    <button type="button" class="tariff-btn ${state.tariffName === 'Tarifa DAC' ? 'active' : ''}" data-factor="1.0" data-tariff="Tarifa DAC">
                      <strong>DAC</strong>
                      <span>Alto Consumo</span>
                    </button>
                    <button type="button" class="tariff-btn ${state.tariffName === 'Tarifa 1F' ? 'active' : ''}" data-factor="1.06" data-tariff="Tarifa 1F">
                      <strong>TARIFA 1F</strong>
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
                    <label>ZONA DE IRRADIACIÓN EN MÉXICO</label>
                  </div>
                  <div class="zone-selector" id="zoneSelector">
                    <button type="button" class="tariff-btn ${state.zoneHsp === 6.2 ? 'active' : ''}" data-hsp="6.2" data-zone="Noroeste / Baja California">
                      <strong>NOROESTE / BC</strong>
                      <span>6.2 kWh/m²</span>
                    </button>
                    <button type="button" class="tariff-btn ${state.zoneHsp === 5.9 ? 'active' : ''}" data-hsp="5.9" data-zone="Norte">
                      <strong>NORTE</strong>
                      <span>5.9 kWh/m²</span>
                    </button>
                    <button type="button" class="tariff-btn ${state.zoneHsp === 5.7 ? 'active' : ''}" data-hsp="5.7" data-zone="Bajío">
                      <strong>BAJÍO</strong>
                      <span>5.7 kWh/m²</span>
                    </button>
                    <button type="button" class="tariff-btn ${state.zoneHsp === 5.3 ? 'active' : ''}" data-hsp="5.3" data-zone="Centro">
                      <strong>CENTRO</strong>
                      <span>5.3 kWh/m²</span>
                    </button>
                    <button type="button" class="tariff-btn ${state.zoneHsp === 5.5 ? 'active' : ''}" data-hsp="5.5" data-zone="Sur / Sureste">
                      <strong>SUR / SURESTE</strong>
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
                    <div class="v" id="resPanels">15 Paneles</div>
                  </div>
                  <div class="roi-stat-box">
                    <div class="k">Ahorro Anual</div>
                    <div class="v" id="resAnnualSavings">$72,000</div>
                  </div>
                  <div class="roi-stat-box">
                    <div class="k">Retorno (ROI)</div>
                    <div class="v" id="resPayback">2.8 Años</div>
                  </div>
                </div>

                <div class="roi-chart-container">
                  <div class="roi-chart-header">
                    <span>AHORRO ACUMULADO PROYECTADO (25 AÑOS)</span>
                    <span style="color: var(--gold-bright);" id="res25YrSavings">AHORRO 25 AÑOS: $1,597,260 MXN</span>
                  </div>
                  <svg id="roiCurveSvg" viewBox="0 0 560 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <linearGradient id="roiAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="var(--gold)" stop-opacity="0.32" />
                        <stop offset="100%" stop-color="var(--gold)" stop-opacity="0.0" />
                      </linearGradient>
                    </defs>
                    <line x1="36" y1="18" x2="36" y2="134" stroke="var(--border)" />
                    <line x1="36" y1="134" x2="540" y2="134" stroke="var(--border-strong)" />
                    <line x1="36" y1="96" x2="540" y2="96" stroke="var(--border)" stroke-dasharray="4 4" />
                    <path id="roiAreaPath" d="" fill="url(#roiAreaGrad)" />
                    <path id="roiLinePath" d="" stroke="var(--gold-bright)" stroke-width="2.4" fill="none" />
                    <circle id="roiBreakevenDot" cx="135" cy="96" r="4.5" fill="var(--gold-bright)" stroke="var(--bg-void)" stroke-width="2" />
                    <text id="roiBreakevenLabel" x="145" y="88" fill="var(--gold-bright)" font-family="JetBrains Mono, monospace" font-size="9">ROI 2.8 AÑOS</text>
                    <text x="40" y="148" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="8.5">AÑO 0</text>
                    <text x="275" y="148" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="8.5">AÑO 12</text>
                    <text x="498" y="148" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="8.5">AÑO 25</text>
                  </svg>
                </div>
              </div>

              <div class="quote-panel">
                <h3 style="font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif; font-size: 1.4rem; font-weight: 700; margin-bottom: 0.9rem;">Resumen de Sistema</h3>
                <p style="color: var(--text-muted); font-size: 0.88rem; margin-bottom: 1.4rem;">
                  Envía este dimensionamiento a la solicitud de cotización para recibir propuesta técnica con desglose de equipos e instalación.
                </p>

                <div class="quote-summary-box">
                  <div class="quote-summary-header">
                    <span>DIMENSIONAMIENTO</span>
                    <span id="calcZoneBadge">${state.zoneHsp} HSP</span>
                  </div>
                  <div class="selected-tags">
                    <div class="selected-tag">
                      <span>Capacidad</span>
                      <strong style="color: var(--gold-bright);" id="summaryKwpLine">9.30 kWp (15 paneles)</strong>
                    </div>
                    <div class="selected-tag">
                      <span>Inversión Estimada</span>
                      <strong style="color: var(--gold-bright);" id="summaryCostLine">$202,740 MXN</strong>
                    </div>
                    <div class="selected-tag">
                      <span>CO₂ Evitado</span>
                      <strong style="color: var(--gold-bright);" id="summaryCo2Line">6.7 Ton / Año</strong>
                    </div>
                  </div>
                </div>

                <button type="button" id="transferCalcToQuoteBtn" class="btn-primary" style="width: 100%; padding: 0.95rem;">
                  <i class="fa-solid fa-file-signature"></i>
                  <span>Transferir a Cotización</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      `;
    },
    init() {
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

      document.getElementById('transferCalcToQuoteBtn').addEventListener('click', () => {
        const sku = `SYS-CFE-${state.calcKwp.toFixed(1)}KW`;
        const label = `Sistema Fotovoltaico ${state.calcKwp.toFixed(2)} kWp (${state.calcPanels} paneles) - ${state.tariffName}`;
        state.cart.set(sku, { sku, name: label, price: state.calcEstCost, qty: 1 });
        updateCartUI();
        history.pushState(null, '', '#cotizar');
        navigateToRoute('cotizar');
      });

      updateCfeCalculator();
    }
  });
})();