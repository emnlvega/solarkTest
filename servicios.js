(function () {
  registerPage('servicios', {
    render() {
      return `
        <section class="section">
          <div class="container">
            <div class="section-header">
              <div>
                <h2 class="section-title">Instalación, Limpieza 000 PPM y Termografía</h2>
              </div>
              <p class="section-desc">
                Servicios técnicos con esquemas vectoriales de operación y pólizas anuales para mantener la generación nominal de tu sistema.
              </p>
            </div>

            <div class="services-grid">
              <div class="service-card">
                <div>
                  <div class="service-diagram-box">
                    <svg viewBox="0 0 280 140" fill="none">
                      <line x1="20" y1="115" x2="260" y2="115" stroke="var(--border-strong)" stroke-width="1" />
                      <polygon class="draw-path" points="45,115 115,52 215,52 245,115" stroke="var(--gold)" stroke-width="1.5" fill="none" />
                      <rect class="draw-path" x="108" y="34" width="84" height="14" transform="rotate(-12 108 34)" stroke="var(--gold-bright)" stroke-width="1.6" fill="var(--gold-dim)" />
                      <line class="draw-path" x1="125" y1="52" x2="125" y2="115" stroke="var(--border-strong)" stroke-dasharray="3 3" />
                      <line class="draw-path" x1="190" y1="52" x2="190" y2="115" stroke="var(--border-strong)" stroke-dasharray="3 3" />
                    </svg>
                    <span class="service-telemetry-pill">NOM-001 // CFE</span>
                  </div>

                  <h3 class="service-title">Instalación &amp; Interconexión CFE</h3>
                  <p class="service-text">
                    Montaje estructural, protecciones eléctricas y trámite completo de interconexión bidireccional ante CFE.
                  </p>

                  <ul class="service-checklist">
                    <li><i class="fa-solid fa-check"></i><span>Estructura de aluminio anodizado y torque calibrado</span></li>
                    <li><i class="fa-solid fa-check"></i><span>Gestión de contrato y medidor bidireccional CFE</span></li>
                    <li><i class="fa-solid fa-check"></i><span>Tablero de protecciones AC/DC y tierra física</span></li>
                  </ul>
                </div>

                <button type="button" class="btn-secondary add-service-btn" data-sku="SRV-INST-01" data-name="Instalación & Trámite CFE" data-price="14500" style="width: 100%;">
                  <i class="fa-solid fa-plus"></i>
                  <span>Agregar ($14,500 MXN)</span>
                </button>
              </div>

              <div class="service-card">
                <div>
                  <div class="service-diagram-box">
                    <svg viewBox="0 0 280 140" fill="none">
                      <polygon class="draw-path" points="42,95 168,45 194,56 68,106" stroke="var(--gold)" stroke-width="1.6" fill="var(--bg-surface)" />
                      <path class="draw-path" d="M 65 28 Q 92 48, 115 58" stroke="var(--gold-bright)" stroke-width="1.5" stroke-dasharray="4 3" fill="none" />
                      <circle cx="62" cy="26" r="3.5" fill="var(--gold-bright)" />
                      <path class="draw-path" d="M 196 98 L 218 76 L 238 66 L 260 44" stroke="var(--gold-bright)" stroke-width="2" fill="none" />
                      <line x1="196" y1="104" x2="260" y2="104" stroke="var(--border-strong)" />
                    </svg>
                    <span class="service-telemetry-pill">AGUA 000 PPM</span>
                  </div>

                  <h3 class="service-title">Limpieza con Agua Desionizada</h3>
                  <p class="service-text">
                    Limpieza técnica sin residuos minerales ni abrasión mecánica para recuperar la captación de luz solar.
                  </p>

                  <ul class="service-checklist">
                    <li><i class="fa-solid fa-check"></i><span>Agua desionizada 000 PPM sin manchas de sarro</span></li>
                    <li><i class="fa-solid fa-check"></i><span>Cepillos suaves de grado fotovoltaico</span></li>
                    <li><i class="fa-solid fa-check"></i><span>Reporte de desempeño previo y posterior</span></li>
                  </ul>
                </div>

                <button type="button" class="btn-secondary add-service-btn" data-sku="SRV-CLEAN-02" data-name="Limpieza Técnica 000 PPM (Hasta 24 paneles)" data-price="3200" style="width: 100%;">
                  <i class="fa-solid fa-plus"></i>
                  <span>Agregar ($3,200 MXN)</span>
                </button>
              </div>

              <div class="service-card">
                <div>
                  <div class="service-diagram-box">
                    <svg viewBox="0 0 280 140" fill="none">
                      <rect class="draw-path" x="70" y="76" width="140" height="44" stroke="var(--gold)" stroke-width="1.5" fill="var(--bg-surface)" />
                      <rect x="118" y="88" width="22" height="18" fill="var(--gold-dim)" stroke="var(--gold-bright)" stroke-width="1.2" />
                      <path class="draw-path" d="M 140 34 L 105 76 M 140 34 L 175 76" stroke="var(--gold-bright)" stroke-width="1.2" stroke-dasharray="3 3" />
                      <rect x="122" y="22" width="36" height="12" stroke="var(--gold-bright)" stroke-width="1.5" fill="var(--bg-void)" />
                      <line x1="106" y1="22" x2="126" y2="22" stroke="var(--gold)" stroke-width="1.8" />
                      <line x1="154" y1="22" x2="174" y2="22" stroke="var(--gold)" stroke-width="1.8" />
                    </svg>
                    <span class="service-telemetry-pill">TERMOGRAFÍA DRON</span>
                  </div>

                  <h3 class="service-title">Termografía Aérea &amp; Mantenimiento</h3>
                  <p class="service-text">
                    Detección infrarroja de puntos calientes, medición de strings y revisión preventiva de inversores.
                  </p>

                  <ul class="service-checklist">
                    <li><i class="fa-solid fa-check"></i><span>Inspección térmica aérea radiométrica</span></li>
                    <li><i class="fa-solid fa-check"></i><span>Pruebas de continuidad, aislamiento y torque</span></li>
                    <li><i class="fa-solid fa-check"></i><span>Dictamen técnico para respaldo de garantía</span></li>
                  </ul>
                </div>

                <button type="button" class="btn-secondary add-service-btn" data-sku="SRV-TERM-03" data-name="Termografía con Dron & Mantenimiento" data-price="4800" style="width: 100%;">
                  <i class="fa-solid fa-plus"></i>
                  <span>Agregar ($4,800 MXN)</span>
                </button>
              </div>
            </div>

            <div class="plans-panel">
              <h3 style="font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif; font-size: 1.65rem; font-weight: 700;">Planes Anuales de Operación</h3>

              <div class="plans-grid">
                <div class="plan-card">
                  <div>
                    <div class="plan-header">
                      <div>
                        <span class="hw-badge">RESIDENCIAL</span>
                        <h4 style="font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif; font-size: 1.24rem; font-weight: 700; margin-top: 0.6rem;">Plan Residencial Semestral</h4>
                      </div>
                      <div class="plan-price">$7,900 <small class="mono" style="font-size: 0.62rem; color: var(--text-muted);">MXN/AÑO</small></div>
                    </div>
                    <ul class="service-checklist">
                      <li><i class="fa-solid fa-check"></i><span>2 limpiezas anuales con agua desionizada 000 PPM</span></li>
                      <li><i class="fa-solid fa-check"></i><span>1 revisión termográfica y eléctrica anual</span></li>
                    </ul>
                  </div>
                  <button type="button" class="btn-secondary add-service-btn" data-sku="POL-RES-12M" data-name="Plan Residencial O&M Anual" data-price="7900" style="width: 100%;">
                    <i class="fa-solid fa-plus"></i>
                    <span>Agregar Plan Residencial</span>
                  </button>
                </div>

                <div class="plan-card featured-plan">
                  <div>
                    <div class="plan-header">
                      <div>
                        <span class="hw-badge">COMERCIAL / INDUSTRIAL</span>
                        <h4 style="font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif; font-size: 1.24rem; font-weight: 700; margin-top: 0.6rem;">Plan Comercial Trimestral</h4>
                      </div>
                      <div class="plan-price">$24,500 <small class="mono" style="font-size: 0.62rem; color: var(--text-muted);">MXN/AÑO</small></div>
                    </div>
                    <ul class="service-checklist">
                      <li><i class="fa-solid fa-check"></i><span>4 limpiezas trimestrales de alta eficiencia</span></li>
                      <li><i class="fa-solid fa-check"></i><span>2 inspecciones termográficas con dron y reporte técnico</span></li>
                    </ul>
                  </div>
                  <button type="button" class="btn-primary add-service-btn" data-sku="POL-IND-12M" data-name="Plan Comercial O&M Anual" data-price="24500" style="width: 100%;">
                    <i class="fa-solid fa-plus"></i>
                    <span>Agregar Plan Comercial</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      `;
    },
    init() {
      document.querySelectorAll('.add-service-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          addToCart(btn.dataset.sku, btn.dataset.name, Number(btn.dataset.price), 1);
        });
      });
    }
  });
})();