(function () {
  const PROJECTS_DATA = [
    {
      id: 'PRJ-BC-01',
      sector: 'residencial',
      sectorLabel: 'Residencial, Tijuana, B.C.',
      kwp: '14.88 kWp',
      title: 'Residencia Lomas del Pacífico',
      summary: '24 paneles monocristalinos con rieles coplanares y almacenamiento LiFePO4 de 15.3 kWh en cubierta plana.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
      imageAlt: 'Residencia con arreglo fotovoltaico en cubierta plana',
      kpiLabel: 'Ahorro CFE',
      kpiValue: '97.5% (-$21,400/bim)',
      mobileKpi: '97.5% ahorro',
      co2: '10.7 Ton CO₂/año',
      equipment: '24× Panel 620W + Inversor Híbrido 15kW + Batería LiFePO4 15.3kWh',
      engineering: 'Fijación con lastre arquitectónico calculado para viento regional y canalización oculta.',
      svg: `
        <svg viewBox="0 0 320 135" fill="none">
          <line x1="20" y1="114" x2="300" y2="114" stroke="var(--border-strong)" />
          <rect x="48" y="62" width="224" height="52" stroke="var(--border-strong)" fill="var(--bg-surface)" />
          <polygon points="40,62 160,30 280,62" stroke="var(--gold)" stroke-width="1.5" fill="var(--bg-elevated)" />
          <line x1="88" y1="50" x2="232" y2="50" stroke="var(--gold-bright)" stroke-width="2.4" />
        </svg>
      `
    },
    {
      id: 'PRJ-NL-02',
      sector: 'comercial',
      sectorLabel: 'Comercial, Monterrey, N.L.',
      kwp: '148.8 kWp',
      title: 'Centro Logístico Apodaca',
      summary: '240 módulos bifaciales sobre cubierta engargolada con inversores trifásicos y limpieza programada.',
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=80',
      imageAlt: 'Instalación solar comercial sobre cubierta industrial',
      kpiLabel: 'Retorno',
      kpiValue: '2.6 años',
      mobileKpi: '2.6 años ROI',
      co2: '107.1 Ton CO₂/año',
      equipment: '240× Panel Bifacial 620W + 3× Inversor Trifásico 50kW',
      engineering: 'Montaje sin perforación en lámina KR-18 con clips de aluminio y acero inoxidable.',
      svg: `
        <svg viewBox="0 0 320 135" fill="none">
          <line x1="20" y1="114" x2="300" y2="114" stroke="var(--border-strong)" />
          <polygon points="36,114 36,60 160,40 284,60 284,114" stroke="var(--border-strong)" fill="var(--bg-surface)" />
          <line x1="56" y1="52" x2="152" y2="37" stroke="var(--gold-bright)" stroke-width="2.4" />
          <line x1="168" y1="37" x2="264" y2="52" stroke="var(--gold-bright)" stroke-width="2.4" />
        </svg>
      `
    },
    {
      id: 'PRJ-JAL-03',
      sector: 'agroindustrial',
      sectorLabel: 'Agroindustrial, Zapopan, Jal.',
      kwp: '86.8 kWp',
      title: 'Planta de Conservación Los Altos',
      summary: '140 paneles orientados al sur para soporte de refrigeración y bombeo en tarifa industrial.',
      image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1000&q=80',
      imageAlt: 'Arreglo solar agroindustrial en operación',
      kpiLabel: 'Ahorro anual',
      kpiValue: '$694,000 MXN',
      mobileKpi: '$694k/año',
      co2: '62.5 Ton CO₂/año',
      equipment: '140× Panel N-Type 620W + 2× Inversor Trifásico 40kW',
      engineering: 'Estructura inclinada a 21° con protecciones contra sobretensión y monitoreo continuo.',
      svg: `
        <svg viewBox="0 0 320 135" fill="none">
          <line x1="20" y1="114" x2="300" y2="114" stroke="var(--border-strong)" />
          <rect x="44" y="72" width="60" height="42" stroke="var(--gold)" fill="var(--bg-surface)" />
          <line x1="124" y1="82" x2="164" y2="64" stroke="var(--gold-bright)" stroke-width="2.4" />
          <line x1="184" y1="82" x2="224" y2="64" stroke="var(--gold-bright)" stroke-width="2.4" />
          <line x1="244" y1="82" x2="284" y2="64" stroke="var(--gold-bright)" stroke-width="2.4" />
        </svg>
      `
    }
  ];

  function injectProyectosStyles() {
    if (document.getElementById('prjVariedStyles')) return;
    const style = document.createElement('style');
    style.id = 'prjVariedStyles';
    style.textContent = `
      .prj-band {
        padding: 4.5rem 0;
        border-bottom: 1px solid var(--border);
      }
      .prj-band-light {
        background:
          radial-gradient(ellipse at 12% 10%, rgba(111, 158, 176, 0.24), transparent 55%),
          radial-gradient(ellipse at 88% 85%, rgba(212, 175, 55, 0.16), transparent 58%),
          linear-gradient(155deg, #f8fbfd 0%, #edf4f7 52%, #f7f4eb 100%);
        color: #0f172a;
      }
      .prj-band-light .prj-kicker {
        color: #255263;
      }
      .prj-band-light .prj-title {
        color: #0f172a;
      }
      .prj-band-light .prj-lead {
        color: #334155;
      }
      .prj-band-light .filter-tab {
        color: #334155;
        background: linear-gradient(180deg, #ffffff 0%, #eef4f7 100%);
        border-color: rgba(15, 23, 42, 0.18);
      }
      .prj-band-light .filter-tab:hover:not(.active) {
        background: #e2eef3;
        color: #0f172a;
      }
      .prj-band-light .filter-tab.active {
        background: linear-gradient(135deg, #255263 0%, #1b3d4a 100%);
        color: #ffffff;
        border-color: #255263;
      }
      .prj-band-elevated {
        background:
          radial-gradient(ellipse at top right, var(--gold-dim), transparent 64%),
          linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-surface) 100%);
      }

      .prj-head {
        max-width: 740px;
        margin-bottom: 2rem;
      }
      .prj-kicker {
        display: inline-block;
        font-family: var(--font-mono);
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: var(--gold-bright);
        margin-bottom: 0.6rem;
      }
      .prj-title {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: clamp(1.9rem, 3.6vw, 2.65rem);
        line-height: 1.06;
        letter-spacing: -0.01em;
        color: var(--text-main);
        margin-bottom: 0.8rem;
      }
      .prj-lead {
        color: var(--text-muted);
        font-size: 0.98rem;
        line-height: 1.65;
        max-width: 64ch;
      }

      .prj-card-surface {
        background:
          radial-gradient(ellipse at top left, var(--gold-dim), transparent 62%),
          linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-surface) 100%);
        overflow: hidden;
      }
      .prj-media-box {
        position: relative;
        height: 165px;
        overflow: hidden;
        background: var(--bg-void);
      }
      .prj-media-box img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        transition: transform 0.55s cubic-bezier(0.2, 0.7, 0.2, 1);
      }
      .project-card:hover .prj-media-box img {
        transform: scale(1.06);
      }
      .prj-media-scrim {
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.75) 100%);
        pointer-events: none;
      }
      .prj-mobile-strip {
        display: none;
      }

      @media (max-width: 899px) {
        .monumental-hero.bess-sub-hero .hero-content-layer {
          padding-left: 1.25rem;
          padding-right: 1.25rem;
        }
        .prj-band {
          padding: 3rem 0;
        }
        #projectsPortfolioGrid.projects-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.75rem;
        }
        #projectsPortfolioGrid .project-card {
          min-width: 0;
          background:
            radial-gradient(ellipse at top left, var(--gold-dim), transparent 62%),
            linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-surface) 100%);
        }
        #projectsPortfolioGrid .project-card:last-child {
          grid-column: 1 / -1;
        }
        .prj-media-box {
          height: 105px;
        }
        #projectsPortfolioGrid .project-card:last-child .prj-media-box {
          height: 120px;
        }
        #projectsPortfolioGrid .stock-pill {
          font-size: 0.6rem;
          padding: 0.18rem 0.42rem;
        }
        #projectsPortfolioGrid .project-body {
          padding: 0.75rem;
          gap: 0.65rem;
        }
        #projectsPortfolioGrid .project-meta,
        #projectsPortfolioGrid .project-detail,
        #projectsPortfolioGrid .project-kpi-bar {
          display: none;
        }
        #projectsPortfolioGrid .project-name {
          font-size: 0.96rem;
          line-height: 1.15;
          color: var(--text-main);
        }
        .prj-mobile-strip {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.4rem;
          margin-top: 0.45rem;
          padding: 0.32rem 0.5rem;
          background: var(--bg-void);
          border: 1px solid var(--border-teal);
          font-family: var(--font-mono);
          font-size: 0.68rem;
          font-weight: 700;
          color: var(--gold-bright);
        }
        .prj-mobile-strip span:first-child {
          color: var(--grid-teal);
        }
        #projectsPortfolioGrid .inspect-project-btn {
          padding: 0.45rem 0.6rem;
          font-size: 0.72rem;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .prj-media-box img { transition: none; }
      }
    `;
    document.head.appendChild(style);
  }

  registerPage('proyectos', {
    render() {
      injectProyectosStyles();
      const firstPrj = PROJECTS_DATA[0];
      return `
        <section class="monumental-hero bess-sub-hero">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80"
            alt="Despliegues fotovoltaicos residenciales, comerciales y agroindustriales"
            class="bess-sub-hero-img"
          >
          <div class="bess-sub-hero-overlay bess-overlay-light"></div>

          <div class="container hero-content-layer">
            <div class="hero-main-row">
              <div>
                <h1 class="hero-title">Obras y despliegues fotovoltaicos</h1>
                <p class="hero-subtitle">
                  Filtra por sector y abre el inspector de cada proyecto para revisar su elevación vectorial, configuración de hardware y ahorro estimado.
                </p>
                <div class="hero-cta-row">
                  <button type="button" class="btn-primary inspect-project-btn" data-prj-id="${firstPrj.id}">
                    <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
                    <span>Inspeccionar obra destacada</span>
                  </button>
                  <a href="#cotizar" data-route="cotizar" class="btn-secondary">
                    <i class="fa-solid fa-file-invoice-dollar"></i>
                    <span>Cotizar proyecto similar</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="prj-band prj-band-light">
          <div class="container">
            <div class="prj-head">
              <span class="prj-kicker">Portafolio técnico</span>
              <h2 class="prj-title">Casos por sector y capacidad</h2>
              <p class="prj-lead">
                Explora instalaciones residenciales, comerciales y agroindustriales con detalle de ingeniería, retorno y reducción de emisiones.
              </p>
            </div>

            <div class="filter-tabs" id="projectFilterTabs" role="tablist">
              <button type="button" class="filter-tab active" data-filter="all">Todos</button>
              <button type="button" class="filter-tab" data-filter="residencial">Residencial</button>
              <button type="button" class="filter-tab" data-filter="comercial">Comercial</button>
              <button type="button" class="filter-tab" data-filter="agroindustrial">Agroindustrial</button>
            </div>

            <div class="projects-grid" id="projectsPortfolioGrid">
              ${PROJECTS_DATA.map(prj => `
                <article class="project-card prj-card-surface" data-sector="${prj.sector}">
                  <div class="prj-media-box">
                    <img src="${prj.image}" alt="${prj.imageAlt}">
                    <div class="prj-media-scrim"></div>
                    <span class="stock-pill mono-code" style="left: 0.7rem; right: auto;">${prj.id}</span>
                  </div>
                  <div class="project-body">
                    <div>
                      <div class="project-meta">
                        <span>${prj.sectorLabel}</span>
                        <span>${prj.kwp}</span>
                      </div>
                      <h3 class="project-name">${prj.title}</h3>
                      <p class="project-detail">${prj.summary}</p>
                      <div class="prj-mobile-strip">
                        <span>${prj.kwp}</span>
                        <span>${prj.mobileKpi}</span>
                      </div>
                    </div>
                    <div>
                      <div class="project-kpi-bar">
                        <span style="color: var(--text-muted);">${prj.kpiLabel}</span>
                        <span style="color: var(--gold-bright); font-weight: 600;">${prj.kpiValue}</span>
                      </div>
                      <button type="button" class="btn-secondary inspect-project-btn btn-block" data-prj-id="${prj.id}">
                        <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
                        <span>Ver detalle técnico</span>
                      </button>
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
      const grid = document.getElementById('projectsPortfolioGrid');
      const modalBackdrop = document.getElementById('projectModalBackdrop');
      const modalBody = document.getElementById('modalProjectBody');

      function openProjectModal(prjId) {
        const project = PROJECTS_DATA.find(p => p.id === prjId);
        if (!project) return;
        document.getElementById('modalProjectTitle').textContent = `${project.title} (${project.id})`;
        modalBody.innerHTML = `
          <div style="background: var(--bg-void); border: 1px solid var(--border); padding: 1.15rem; margin-bottom: 1.4rem;">
            ${project.svg}
          </div>
          <div class="roi-results-grid" style="margin-bottom: 1.4rem;">
            <div class="roi-stat-box">
              <div class="k">Potencia</div>
              <div class="v">${project.kwp}</div>
            </div>
            <div class="roi-stat-box">
              <div class="k">${project.kpiLabel}</div>
              <div class="v" style="font-size: 1.15rem;">${project.kpiValue}</div>
            </div>
            <div class="roi-stat-box">
              <div class="k">CO₂ evitado</div>
              <div class="v" style="font-size: 1.15rem;">${project.co2}</div>
            </div>
            <div class="roi-stat-box">
              <div class="k">Norma</div>
              <div class="v" style="font-size: 1.15rem;">NOM-001</div>
            </div>
          </div>
          <div class="summary-list">
            <div class="summary-row">
              <span>Equipamiento</span>
              <strong style="color: var(--text-main); text-align: right;">${project.equipment}</strong>
            </div>
            <div class="summary-row">
              <span>Ingeniería</span>
              <span style="color: var(--text-muted); text-align: right;">${project.engineering}</span>
            </div>
          </div>
          <button type="button" id="modalQuoteSimilarBtn" class="btn-primary btn-block">
            <span>Cotizar sistema similar (${project.kwp})</span>
          </button>
        `;

        document.getElementById('modalQuoteSimilarBtn').addEventListener('click', () => {
          modalBackdrop.classList.remove('open');
          addToCart(`REF-${project.id}`, `Referencia ${project.title} (${project.kwp})`, 185000, 1);
          history.pushState(null, '', '#cotizar');
          navigateToRoute('cotizar');
        });

        modalBackdrop.classList.add('open');
      }

      document.querySelectorAll('.inspect-project-btn').forEach(btn => {
        btn.addEventListener('click', () => openProjectModal(btn.dataset.prjId));
      });

      const tabs = document.querySelectorAll('#projectFilterTabs .filter-tab');
      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          tabs.forEach(t => t.classList.remove('active'));
          tab.classList.add('active');
          const filter = tab.dataset.filter;
          grid.querySelectorAll('.project-card').forEach(card => {
            card.classList.toggle('hidden-card', filter !== 'all' && card.dataset.sector !== filter);
          });
        });
      });
    }
  });
})();