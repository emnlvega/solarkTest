(function () {
  function injectServiciosStyles() {
    if (document.getElementById('srvVariedStyles')) return;
    const style = document.createElement('style');
    style.id = 'srvVariedStyles';
    style.textContent = `
      .srv-band {
        padding: 4.5rem 0;
        border-bottom: 1px solid var(--border);
      }
      .srv-band-light {
        background:
          radial-gradient(ellipse at 12% 10%, rgba(111, 158, 176, 0.24), transparent 55%),
          radial-gradient(ellipse at 88% 85%, rgba(212, 175, 55, 0.16), transparent 58%),
          linear-gradient(155deg, #f8fbfd 0%, #edf4f7 52%, #f7f4eb 100%);
        color: #0f172a;
      }
      .srv-band-light .srv-title,
      .srv-band-light .srv-card-title,
      .srv-band-light .card-title-md {
        color: #0f172a;
      }
      .srv-band-light .srv-lead,
      .srv-band-light .srv-card-text,
      .srv-band-light .srv-list li,
      .srv-band-light .srv-plan-price small {
        color: #334155;
      }
      .srv-band-light .srv-kicker {
        color: #255263;
      }
      .srv-band-light .srv-plan-price {
        color: #9a6b00;
      }
      .srv-band-light .srv-card {
        background: linear-gradient(180deg, #ffffff 0%, #eef5f8 65%, #f9f6ee 100%);
        border: 1px solid rgba(15, 23, 42, 0.14);
      }
      .srv-band-light .srv-card:nth-child(1) { border-top: 3px solid #255263; }
      .srv-band-light .srv-card:nth-child(2) { border-top: 3px solid #b47d00; }
      .srv-band-light .srv-card:nth-child(3) { border-top: 3px solid #9a6b00; }
      .srv-band-light .srv-list li::before {
        background: #255263;
      }
      .srv-band-light .srv-plans-wrap {
        background: linear-gradient(155deg, #e8f2f6 0%, #f7fbfd 55%, #ffffff 100%);
        border: 1px solid rgba(37, 82, 99, 0.2);
      }
      .srv-band-light .srv-plan-card {
        background: linear-gradient(165deg, #ffffff 0%, #f1f6f9 60%, #faf6ec 100%);
        border: 1px solid rgba(15, 23, 42, 0.14);
      }
      .srv-band-light .srv-plan-featured {
        background: linear-gradient(155deg, #fbf5e4 0%, #f4f8fa 55%, #ffffff 100%);
        border: 1px solid #b47d00;
      }
      .srv-band-light .btn-secondary {
        color: #0f172a;
        border-color: rgba(15, 23, 42, 0.25);
        background: rgba(255, 255, 255, 0.72);
      }
      .srv-band-light .btn-secondary:hover {
        background: #ffffff;
        border-color: #255263;
      }
      .srv-band-elevated {
        background:
          radial-gradient(ellipse at top right, var(--gold-dim), transparent 64%),
          linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-surface) 100%);
      }
      .srv-band-void {
        background:
          radial-gradient(ellipse at bottom left, var(--grid-teal-dim), transparent 58%),
          var(--bg-void);
      }

      .srv-head {
        max-width: 740px;
        margin-bottom: 2.5rem;
      }
      .srv-kicker {
        display: inline-block;
        font-family: var(--font-mono);
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: var(--grid-teal);
        margin-bottom: 0.6rem;
      }
      .srv-kicker-gold {
        color: var(--gold-bright);
      }
      .srv-title {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: clamp(1.9rem, 3.6vw, 2.65rem);
        line-height: 1.06;
        letter-spacing: -0.01em;
        color: var(--text-main);
        margin-bottom: 0.8rem;
      }
      .srv-lead {
        color: var(--text-muted);
        font-size: 0.98rem;
        line-height: 1.65;
        max-width: 64ch;
      }

      .srv-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.35rem;
      }
      @media (min-width: 920px) {
        .srv-grid { grid-template-columns: repeat(3, 1fr); }
      }
      .srv-card {
        background: linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-surface) 100%);
        overflow: hidden;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 1.35rem;
      }
      .srv-card:nth-child(1) { border-top: 3px solid var(--grid-teal); }
      .srv-card:nth-child(2) { border-top: 3px solid var(--gold); }
      .srv-card:nth-child(3) { border-top: 3px solid var(--gold-bright); }

      .srv-media {
        position: relative;
        height: 165px;
        overflow: hidden;
        background: var(--bg-void);
      }
      .srv-media img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        transition: transform 0.55s cubic-bezier(0.2, 0.7, 0.2, 1);
      }
      .srv-card:hover .srv-media img {
        transform: scale(1.06);
      }
      .srv-media-scrim {
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.72) 100%);
        pointer-events: none;
      }
      .srv-pill {
        position: absolute;
        right: 0.75rem;
        bottom: 0.75rem;
        z-index: 2;
        font-family: var(--font-mono);
        font-size: 0.68rem;
        font-weight: 700;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        padding: 0.28rem 0.55rem;
        background: var(--bg-void);
        color: var(--gold-bright);
        border: 1px solid var(--border-gold);
      }

      .srv-body {
        padding: 1.5rem 1.6rem 0;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
      }
      .srv-card-title {
        font-family: var(--font-display);
        font-size: 1.38rem;
        font-weight: 700;
        line-height: 1.15;
        color: var(--text-main);
      }
      .srv-card-text {
        color: var(--text-muted);
        font-size: 0.9rem;
        line-height: 1.6;
      }
      .srv-list {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        margin-top: 0.25rem;
      }
      .srv-list li {
        font-size: 0.85rem;
        color: var(--text-muted);
        line-height: 1.5;
        padding-left: 1rem;
        position: relative;
      }
      .srv-list li::before {
        content: "";
        position: absolute;
        left: 0;
        top: 0.55em;
        width: 5px;
        height: 5px;
        background: var(--gold);
      }
      .srv-footer {
        padding: 0 1.6rem 1.6rem;
      }

      .srv-plans-wrap {
        background: linear-gradient(155deg, color-mix(in srgb, var(--grid-teal) 14%, var(--bg-elevated)) 0%, var(--bg-surface) 100%);
        padding: 2rem;
      }
      .srv-plans-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.25rem;
        margin-top: 1.5rem;
      }
      @media (min-width: 900px) {
        .srv-plans-grid { grid-template-columns: 1fr 1fr; }
      }
      .srv-plan-card {
        background: linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-void) 100%);
        padding: 1.75rem;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 1.35rem;
      }
      .srv-plan-featured {
        border: 1px solid var(--border-gold);
        background: linear-gradient(155deg, color-mix(in srgb, var(--gold) 14%, var(--bg-elevated)) 0%, var(--bg-surface) 100%);
      }
      .srv-plan-top {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 1rem;
        margin-bottom: 1rem;
      }
      .srv-plan-price {
        font-family: var(--font-display);
        font-size: 1.55rem;
        font-weight: 700;
        color: var(--gold-bright);
        white-space: nowrap;
      }
      .srv-plan-price small {
        font-family: var(--font-mono);
        font-size: 0.72rem;
        color: var(--text-muted);
      }

      @media (max-width: 899px) {
        .bess-sub-hero .hero-content-layer {
          padding-left: 1.25rem;
          padding-right: 1.25rem;
        }
        .srv-band {
          padding: 3rem 0;
        }
        .srv-grid {
          display: flex;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          gap: 0.85rem;
          padding-bottom: 0.4rem;
          scrollbar-width: none;
        }
        .srv-grid::-webkit-scrollbar {
          display: none;
        }
        .srv-card {
          flex: 0 0 82%;
          scroll-snap-align: start;
          gap: 1rem;
        }
        .srv-media {
          height: 120px;
        }
        .srv-body {
          padding: 1.15rem 1.2rem 0;
          gap: 0.55rem;
        }
        .srv-card-title {
          font-size: 1.18rem;
        }
        .srv-footer {
          padding: 0 1.2rem 1.25rem;
        }
        .srv-plans-wrap {
          padding: 1.25rem;
        }
        .srv-plan-card {
          padding: 1.2rem;
          gap: 1rem;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .srv-media img { transition: none; }
      }
    `;
    document.head.appendChild(style);
  }

  registerPage('servicios', {
    render() {
      injectServiciosStyles();
      return `
        <section class="monumental-hero bess-sub-hero">
          <img
            src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1800&q=80"
            alt="Arreglo fotovoltaico y operación técnica en campo"
            class="bess-sub-hero-img"
          >
          <div class="bess-sub-hero-overlay bess-overlay-light"></div>

          <div class="container hero-content-layer">
            <div class="hero-main-row">
              <div>
                <h1 class="hero-title">Instalación, limpieza 000 PPM y termografía</h1>
                <p class="hero-subtitle">
                  Servicios técnicos con esquemas de operación y pólizas anuales para sostener la generación nominal de tu sistema fotovoltaico.
                </p>
                <div class="hero-cta-row">
                  <button type="button" class="btn-primary add-service-btn" data-sku="SRV-INST-01" data-name="Instalación & Trámite CFE" data-price="14500">
                    <i class="fa-solid fa-cart-plus"></i>
                    <span>Agregar instalación ($14,500 MXN)</span>
                  </button>
                  <a href="#cotizar" data-route="cotizar" class="btn-secondary">
                    <i class="fa-solid fa-file-invoice-dollar"></i>
                    <span>Solicitar levantamiento</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="srv-band srv-band-light">
          <div class="container">
            <div class="srv-head">
              <span class="srv-kicker">Ingeniería y mantenimiento</span>
              <h2 class="srv-title">Servicios especializados en campo</h2>
              <p class="srv-lead">
                Ejecución técnica enfocada en seguridad eléctrica, recuperación de captación solar y diagnóstico preventivo con evidencia medible.
              </p>
            </div>

            <div class="srv-grid">
              <article class="srv-card">
                <div>
                  <div class="srv-media">
                    <img
                      src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=80"
                      alt="Montaje de paneles solares sobre cubierta"
                    >
                    <div class="srv-media-scrim"></div>
                    <span class="srv-pill">NOM-001 / CFE</span>
                  </div>
                  <div class="srv-body">
                    <h3 class="srv-card-title">Instalación e interconexión CFE</h3>
                    <p class="srv-card-text">
                      Montaje estructural, protecciones eléctricas y trámite completo de interconexión bidireccional ante CFE.
                    </p>
                    <ul class="srv-list">
                      <li>Estructura de aluminio anodizado y torque calibrado</li>
                      <li>Gestión de contrato y medidor bidireccional CFE</li>
                      <li>Tablero de protecciones AC/DC y tierra física</li>
                    </ul>
                  </div>
                </div>
                <div class="srv-footer">
                  <button type="button" class="btn-secondary add-service-btn btn-block" data-sku="SRV-INST-01" data-name="Instalación & Trámite CFE" data-price="14500">
                    <span>Agregar ($14,500 MXN)</span>
                  </button>
                </div>
              </article>

              <article class="srv-card">
                <div>
                  <div class="srv-media">
                    <img
                      src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80"
                      alt="Mantenimiento técnico y limpieza de módulos"
                    >
                    <div class="srv-media-scrim"></div>
                    <span class="srv-pill">Agua 000 PPM</span>
                  </div>
                  <div class="srv-body">
                    <h3 class="srv-card-title">Limpieza con agua desionizada</h3>
                    <p class="srv-card-text">
                      Limpieza técnica sin residuos minerales ni abrasión mecánica para recuperar la captación de luz solar.
                    </p>
                    <ul class="srv-list">
                      <li>Agua desionizada 000 PPM sin manchas de sarro</li>
                      <li>Cepillos suaves de grado fotovoltaico</li>
                      <li>Reporte de desempeño previo y posterior</li>
                    </ul>
                  </div>
                </div>
                <div class="srv-footer">
                  <button type="button" class="btn-secondary add-service-btn btn-block" data-sku="SRV-CLEAN-02" data-name="Limpieza Técnica 000 PPM (Hasta 24 paneles)" data-price="3200">
                    <span>Agregar ($3,200 MXN)</span>
                  </button>
                </div>
              </article>

              <article class="srv-card">
                <div>
                  <div class="srv-media">
                    <img
                      src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80"
                      alt="Inspección y diagnóstico de sistemas eléctricos"
                    >
                    <div class="srv-media-scrim"></div>
                    <span class="srv-pill">Termografía dron</span>
                  </div>
                  <div class="srv-body">
                    <h3 class="srv-card-title">Termografía aérea y mantenimiento</h3>
                    <p class="srv-card-text">
                      Detección infrarroja de puntos calientes, medición de strings y revisión preventiva de inversores.
                    </p>
                    <ul class="srv-list">
                      <li>Inspección térmica aérea radiométrica</li>
                      <li>Pruebas de continuidad, aislamiento y torque</li>
                      <li>Dictamen técnico para respaldo de garantía</li>
                    </ul>
                  </div>
                </div>
                <div class="srv-footer">
                  <button type="button" class="btn-secondary add-service-btn btn-block" data-sku="SRV-TERM-03" data-name="Termografía con Dron & Mantenimiento" data-price="4800">
                    <span>Agregar ($4,800 MXN)</span>
                  </button>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section class="srv-band srv-band-elevated">
          <div class="container">
            <div class="srv-plans-wrap">
              <span class="srv-kicker srv-kicker-gold">Continuidad operativa</span>
              <h2 class="srv-title" style="margin-bottom: 0.35rem;">Planes anuales de operación</h2>
              <p class="srv-lead">
                Esquemas programados para mantener la eficiencia de tu arreglo en vivienda o planta sin descuidar revisiones periódicas.
              </p>

              <div class="srv-plans-grid">
                <div class="srv-plan-card">
                  <div>
                    <div class="srv-plan-top">
                      <div>
                        <span class="hw-badge">Residencial</span>
                        <h3 class="card-title-md" style="margin-top: 0.6rem;">Plan Residencial Semestral</h3>
                      </div>
                      <div class="srv-plan-price">$7,900 <small>MXN/año</small></div>
                    </div>
                    <ul class="srv-list">
                      <li>2 limpiezas anuales con agua desionizada 000 PPM</li>
                      <li>1 revisión termográfica y eléctrica anual</li>
                    </ul>
                  </div>
                  <button type="button" class="btn-secondary add-service-btn btn-block" data-sku="POL-RES-12M" data-name="Plan Residencial O&M Anual" data-price="7900">
                    <span>Agregar plan residencial</span>
                  </button>
                </div>

                <div class="srv-plan-card srv-plan-featured">
                  <div>
                    <div class="srv-plan-top">
                      <div>
                        <span class="hw-badge hw-badge-teal">Comercial e industrial</span>
                        <h3 class="card-title-md" style="margin-top: 0.6rem;">Plan Comercial Trimestral</h3>
                      </div>
                      <div class="srv-plan-price">$24,500 <small>MXN/año</small></div>
                    </div>
                    <ul class="srv-list">
                      <li>4 limpiezas trimestrales de alta eficiencia</li>
                      <li>2 inspecciones termográficas con dron y reporte técnico</li>
                    </ul>
                  </div>
                  <button type="button" class="btn-primary add-service-btn btn-block" data-sku="POL-IND-12M" data-name="Plan Comercial O&M Anual" data-price="24500">
                    <span>Agregar plan comercial</span>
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