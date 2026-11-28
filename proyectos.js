(function () {
  const PROJECTS_DATA = [
    {
      id: 'PRJ-BC-01',
      sector: 'residencial',
      sectorLabel: 'RESIDENCIAL // TIJUANA, B.C.',
      kwp: '14.88 kWp',
      title: 'Residencia Lomas del Pacífico',
      summary: '24 paneles monocristalinos con rieles coplanares y almacenamiento LiFePO4 de 15.3 kWh en cubierta plana.',
      kpiLabel: 'AHORRO CFE',
      kpiValue: '97.5% (-$21,400/BIM)',
      co2: '10.7 Ton CO₂ / año',
      equipment: '24x Panel 620W + Inversor Híbrido 15kW + Batería LiFePO4 15.3kWh',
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
      sectorLabel: 'COMERCIAL // MONTERREY, N.L.',
      kwp: '148.8 kWp',
      title: 'Centro Logístico Apodaca',
      summary: '240 módulos bifaciales sobre cubierta engargolada con inversores trifásicos y limpieza programada.',
      kpiLabel: 'RETORNO',
      kpiValue: '2.6 AÑOS',
      co2: '107.1 Ton CO₂ / año',
      equipment: '240x Panel Bifacial 620W + 3x Inversor Trifásico 50kW',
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
      sectorLabel: 'AGROINDUSTRIAL // ZAPOPAN, JAL.',
      kwp: '86.8 kWp',
      title: 'Planta de Conservación Los Altos',
      summary: '140 paneles orientados al sur para soporte de refrigeración y bombeo en tarifa industrial.',
      kpiLabel: 'AHORRO ANUAL',
      kpiValue: '$694,000 MXN',
      co2: '62.5 Ton CO₂ / año',
      equipment: '140x Panel N-Type 620W + 2x Inversor Trifásico 40kW',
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

  registerPage('proyectos', {
    render() {
      return `
        <section class="section">
          <div class="container">
            <div class="section-header">
              <div>
                <h2 class="section-title">Obras y Despliegues Fotovoltaicos</h2>
              </div>
              <p class="section-desc">
                Filtra por sector y abre el inspector de cada proyecto para revisar su elevación vectorial, configuración de hardware y ahorro estimado.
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
                <article class="project-card" data-sector="${prj.sector}">
                  <div class="project-blueprint-box">
                    <span class="stock-pill" style="left: 0.8rem; right: auto;">${prj.id}</span>
                    ${prj.svg}
                  </div>
                  <div class="project-body">
                    <div>
                      <div class="project-meta">
                        <span>${prj.sectorLabel}</span>
                        <span>${prj.kwp}</span>
                      </div>
                      <h3 class="project-name">${prj.title}</h3>
                      <p class="project-detail">${prj.summary}</p>
                    </div>
                    <div>
                      <div class="project-kpi-bar">
                        <span style="color: var(--text-muted);">${prj.kpiLabel}</span>
                        <span style="color: var(--gold-bright); font-weight: 600;">${prj.kpiValue}</span>
                      </div>
                      <button type="button" class="btn-secondary inspect-project-btn" data-prj-id="${prj.id}" style="width: 100%;">
                        <i class="fa-solid fa-magnifying-glass"></i>
                        <span>Ver Detalle Técnico</span>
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

      grid.querySelectorAll('.inspect-project-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const project = PROJECTS_DATA.find(p => p.id === btn.dataset.prjId);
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
                <div class="v" style="font-size: 0.92rem;">${project.kpiValue}</div>
              </div>
              <div class="roi-stat-box">
                <div class="k">CO₂ Evitado</div>
                <div class="v" style="font-size: 0.92rem;">${project.co2}</div>
              </div>
              <div class="roi-stat-box">
                <div class="k">Norma</div>
                <div class="v" style="font-size: 0.92rem;">NOM-001</div>
              </div>
            </div>
            <div style="display: flex; flex-direction: column; gap: 0.9rem; margin-bottom: 1.4rem;">
              <div class="quote-summary-box" style="margin-bottom: 0;">
                <div class="quote-summary-header"><span>EQUIPAMIENTO</span></div>
                <p style="font-size: 0.88rem; color: var(--text-main);">${project.equipment}</p>
              </div>
              <div class="quote-summary-box" style="margin-bottom: 0;">
                <div class="quote-summary-header"><span>INGENIERÍA</span></div>
                <p style="font-size: 0.88rem; color: var(--text-muted);">${project.engineering}</p>
              </div>
            </div>
            <button type="button" id="modalQuoteSimilarBtn" class="btn-primary" style="width: 100%;">
              <i class="fa-solid fa-file-signature"></i>
              <span>Cotizar Sistema Similar (${project.kwp})</span>
            </button>
          `;

          document.getElementById('modalQuoteSimilarBtn').addEventListener('click', () => {
            modalBackdrop.classList.remove('open');
            addToCart(`REF-${project.id}`, `Referencia ${project.title} (${project.kwp})`, 185000, 1);
            history.pushState(null, '', '#cotizar');
            navigateToRoute('cotizar');
          });

          modalBackdrop.classList.add('open');
        });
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