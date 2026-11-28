(function () {
  let heroCanvas = null;
  let heroCtx = null;
  let canvasWidth = 0;
  let canvasHeight = 0;
  let animFrameId = null;

  function resizeHeroCanvas() {
    const banner = document.getElementById('monumentalHeroBanner');
    heroCanvas = document.getElementById('heroSolarCanvas');
    if (!banner || !heroCanvas) return;
    heroCtx = heroCanvas.getContext('2d');
    if (!heroCtx) return;
    const rect = banner.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvasWidth = Math.max(320, Math.round(rect.width));
    canvasHeight = Math.max(460, Math.round(rect.height));
    heroCanvas.width = Math.round(canvasWidth * dpr);
    heroCanvas.height = Math.round(canvasHeight * dpr);
    heroCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawSolarBannerScene(timeMs) {
    const appState = window.state;
    const isActiveHome = appState && appState.activeRoute === 'inicio';

    if (isActiveHome && (!heroCtx || canvasWidth === 0 || canvasHeight === 0)) {
      resizeHeroCanvas();
    }

    if (isActiveHome && heroCtx && canvasWidth > 0 && canvasHeight > 0) {
      const ctx = heroCtx;
      const t = (Number(appState.sunPercent) || 52) / 100;
      const zenith = Math.sin(t * Math.PI);
      const sunX = canvasWidth * (0.28 + t * 0.56) + (appState.pointerOffsetX || 0) * 26;
      const sunY = canvasHeight * (0.52 - zenith * 0.36) + (appState.pointerOffsetY || 0) * 14;

      ctx.clearRect(0, 0, canvasWidth, canvasHeight);

      const skyGrad = ctx.createLinearGradient(0, 0, 0, canvasHeight);
      skyGrad.addColorStop(0, '#0b0a07');
      skyGrad.addColorStop(0.52, '#1d170c');
      skyGrad.addColorStop(1, '#0b0a08');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      const bloomRadius = Math.max(canvasWidth, canvasHeight) * 0.48;
      const sunBloom = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, bloomRadius);
      sunBloom.addColorStop(0, `rgba(240, 215, 140, ${0.42 + zenith * 0.22})`);
      sunBloom.addColorStop(0.32, `rgba(212, 175, 55, ${0.22 + zenith * 0.14})`);
      sunBloom.addColorStop(1, 'rgba(7, 7, 8, 0)');
      ctx.fillStyle = sunBloom;
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      const horizonY = canvasHeight * 0.62;
      ctx.strokeStyle = 'rgba(240, 215, 140, 0.28)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, horizonY);
      ctx.lineTo(canvasWidth, horizonY);
      ctx.stroke();

      const roofLeftX = canvasWidth * 0.22 + (appState.pointerOffsetX || 0) * 10;
      const roofRightX = canvasWidth * 0.97 + (appState.pointerOffsetX || 0) * 10;
      const roofTopY = canvasHeight * 0.50;
      const roofBottomY = canvasHeight * 0.94;

      ctx.fillStyle = '#151419';
      ctx.strokeStyle = 'rgba(240, 215, 140, 0.52)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(roofLeftX, roofBottomY);
      ctx.lineTo(roofLeftX + canvasWidth * 0.18, roofTopY);
      ctx.lineTo(roofRightX, roofTopY);
      ctx.lineTo(roofRightX - canvasWidth * 0.08, roofBottomY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      const rows = 4;
      const cols = 6;
      const sweepPhase = ((timeMs * 0.00018) + t) % 1;

      for (let r = 0; r < rows; r++) {
        const v0 = r / rows;
        const v1 = (r + 0.85) / rows;
        const yRowTop = roofTopY + 18 + v0 * (roofBottomY - roofTopY - 38);
        const yRowBot = roofTopY + 18 + v1 * (roofBottomY - roofTopY - 38);
        const xRowStartTop = (roofLeftX + canvasWidth * 0.18) * (1 - v0 * 0.72) + roofLeftX * (v0 * 0.72) + 24;
        const xRowEndTop = roofRightX - 24;

        for (let c = 0; c < cols; c++) {
          const u0 = c / cols;
          const u1 = (c + 0.91) / cols;
          const x0 = xRowStartTop + u0 * (xRowEndTop - xRowStartTop);
          const x1 = xRowStartTop + u1 * (xRowEndTop - xRowStartTop);

          const panelGrad = ctx.createLinearGradient(x0, yRowTop, x1, yRowBot);
          panelGrad.addColorStop(0, '#26231a');
          panelGrad.addColorStop(0.5, '#14141a');
          panelGrad.addColorStop(1, '#241e11');

          ctx.fillStyle = panelGrad;
          ctx.strokeStyle = 'rgba(240, 215, 140, 0.62)';
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.moveTo(x0, yRowTop);
          ctx.lineTo(x1, yRowTop);
          ctx.lineTo(x1 - 8, yRowBot);
          ctx.lineTo(x0 - 8, yRowBot);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          ctx.strokeStyle = 'rgba(240, 215, 140, 0.28)';
          ctx.lineWidth = 0.85;
          const midX0 = (x0 + x1) * 0.5;
          const midX1 = midX0 - 8;
          ctx.beginPath();
          ctx.moveTo(midX0, yRowTop);
          ctx.lineTo(midX1, yRowBot);
          ctx.stroke();

          const cellCenterX = (x0 + x1) * 0.5;
          const normX = cellCenterX / Math.max(1, canvasWidth);
          const distFromSweep = Math.abs(normX - sweepPhase);
          if (distFromSweep < 0.16) {
            const glowAlpha = (1 - distFromSweep / 0.16) * (0.22 + zenith * 0.22);
            ctx.fillStyle = `rgba(240, 215, 140, ${glowAlpha.toFixed(3)})`;
            ctx.fill();
          }
        }
      }

      ctx.strokeStyle = `rgba(240, 215, 140, ${(0.22 + zenith * 0.22).toFixed(3)})`;
      ctx.lineWidth = 1.3;
      for (let i = 0; i < 4; i++) {
        const targetX = roofLeftX + canvasWidth * (0.28 + i * 0.15);
        const targetY = roofTopY + 26;
        ctx.beginPath();
        ctx.moveTo(sunX, sunY);
        ctx.lineTo(targetX, targetY);
        ctx.stroke();
      }
    }

    animFrameId = requestAnimationFrame(drawSolarBannerScene);
  }

  function updateSolarTelemetry(percent) {
    const appState = window.state;
    if (!appState) return;
    appState.sunPercent = Math.max(5, Math.min(95, Number(percent)));
    const t = appState.sunPercent / 100;
    const zenithProximity = Math.sin(t * Math.PI);
    const solarAngleDeg = Math.round(14 + zenithProximity * 68);
    const irradiance = Math.round(310 + zenithProximity * 725);
    const cellEff = (20.4 + zenithProximity * 2.4).toFixed(1);
    const liveKw = (1.85 + zenithProximity * 7.65).toFixed(2);

    const hourFloat = 7 + t * 11;
    const hrs = Math.floor(hourFloat);
    const mins = Math.round((hourFloat - hrs) * 60);

    const sliderEl = document.getElementById('sunAngleSlider');
    const angleEl = document.getElementById('hudAngleVal');
    const irrEl = document.getElementById('hudIrradianceVal');
    const effEl = document.getElementById('hudEffVal');
    const kwEl = document.getElementById('liveWattageOutput');
    const timeEl = document.getElementById('hudTimeDisplay');
    const azEl = document.getElementById('azimuthPercentLabel');

    if (sliderEl && Number(sliderEl.value) !== appState.sunPercent) {
      sliderEl.value = String(appState.sunPercent);
    }
    if (angleEl) angleEl.textContent = `${solarAngleDeg}°`;
    if (irrEl) irrEl.textContent = `${irradiance} W/m²`;
    if (effEl) effEl.textContent = `${cellEff}% EFICIENCIA`;
    if (kwEl) kwEl.textContent = `${liveKw} kW`;
    if (timeEl) timeEl.textContent = `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')} HRS`;
    if (azEl) {
      azEl.textContent = zenithProximity > 0.85 ? `${appState.sunPercent}% CENIT` : `${appState.sunPercent}% TRAYECTORIA`;
    }

    const angleRad = Math.PI * (1 - t);
    const sunX = 320 + 205 * Math.cos(angleRad);
    const sunY = 205 - 140 * Math.sin(angleRad);

    const sunOrb = document.getElementById('sunOrbGroup');
    if (sunOrb) {
      sunOrb.setAttribute('transform', `translate(${sunX.toFixed(1)}, ${sunY.toFixed(1)})`);
    }

    const raysGroup = document.getElementById('solarRaysGroup');
    if (raysGroup) {
      const targets = [
        { x: 249, y: 211 },
        { x: 307, y: 233 },
        { x: 347, y: 211 },
        { x: 400, y: 231 }
      ];
      raysGroup.innerHTML = targets.map(pt =>
        `<line x1="${sunX.toFixed(1)}" y1="${sunY.toFixed(1)}" x2="${pt.x}" y2="${pt.y}" stroke="url(#goldRayGrad)" stroke-width="1.5" stroke-dasharray="5 4" />`
      ).join('');
    }
  }

  window.resizeHeroCanvas = resizeHeroCanvas;

  registerPage('inicio', {
    render() {
      const currentSun = window.state ? window.state.sunPercent : 52;
      return `
        <section class="monumental-hero" id="monumentalHeroBanner">
          <canvas class="hero-banner-canvas" id="heroSolarCanvas" aria-label="Escena arquitectónica de paneles solares monocristalinos al atardecer"></canvas>
          <div class="hero-banner-overlay"></div>

          <div class="container hero-content-layer">
            <div class="hero-main-row">
              <div>
                <h1 class="hero-title">
                  Dominio Solar
                  <span class="gold-highlight">en Obra y Potencia</span>
                </h1>

                <p class="hero-subtitle">
                  Sistemas fotovoltaicos monocristalinos de grado arquitectónico, instalación certificada ante CFE, limpieza con agua desionizada 000 PPM y termografía aérea para residencias e industria en México.
                </p>

                <div class="hero-cta-row">
                  <a href="#productos" data-route="productos" class="btn-primary">
                    <i class="fa-solid fa-microchip"></i>
                    <span>Ver Equipos y Kits</span>
                  </a>
                  <a href="#calculadora" data-route="calculadora" class="btn-secondary">
                    <i class="fa-solid fa-calculator"></i>
                    <span>Simular Ahorro CFE</span>
                  </a>
                </div>
              </div>

              <div class="hero-telemetry-console">
                <div class="console-top-bar">
                  <span>TELEMETRÍA DE ARREGLO // AZIMUT</span>
                  <span style="color: var(--gold-bright);" id="hudTimeDisplay">13:30 HRS</span>
                </div>

                <div class="console-metrics-row">
                  <div class="console-mini-stat">
                    <span>Ángulo Solar</span>
                    <strong id="hudAngleVal">48°</strong>
                  </div>
                  <div class="console-mini-stat">
                    <span>Irradiación</span>
                    <strong id="hudIrradianceVal">968 W/m²</strong>
                  </div>
                  <div class="console-mini-stat">
                    <span>Salida Array</span>
                    <strong id="liveWattageOutput">8.42 kW</strong>
                  </div>
                </div>

                <div style="display: flex; justify-content: space-between; font-family: 'JetBrains Mono', monospace; font-size: 0.66rem; color: var(--text-muted); margin-bottom: 0.45rem;">
                  <span>TRAYECTORIA SOLAR Y REFLEXIÓN</span>
                  <span style="color: var(--gold-bright);" id="azimuthPercentLabel">52% CENIT</span>
                </div>
                <input type="range" id="sunAngleSlider" min="5" max="95" value="${currentSun}" aria-label="Control de ángulo solar en el banner">
              </div>
            </div>

            <div class="hero-bottom-strip">
              <div class="hero-strip-cell">
                <div class="metric-val">22.8%</div>
                <div class="metric-label">Eficiencia Celda N-Type</div>
              </div>
              <div class="hero-strip-cell">
                <div class="metric-val">000 PPM</div>
                <div class="metric-label">Limpieza Agua Ultrapura</div>
              </div>
              <div class="hero-strip-cell">
                <div class="metric-val">2.8 AÑOS</div>
                <div class="metric-label">Retorno Promedio CFE</div>
              </div>
              <div class="hero-strip-cell">
                <div class="metric-val">25 AÑOS</div>
                <div class="metric-label">Garantía de Generación</div>
              </div>
            </div>
          </div>
        </section>

        <section class="section">
          <div class="container">
            <div class="section-header reveal-item">
              <div>
                <h2 class="section-title">Venta Directa, Instalación y Ciclo Técnico</h2>
              </div>
              <p class="section-desc">
                Cada etapa del proyecto se ejecuta bajo estándares eléctricos y estructurales verificables, desde el suministro de hardware hasta la inspección térmica periódica.
              </p>
            </div>

            <div class="capabilities-grid">
              <article class="capability-card reveal-item">
                <div>
                  <div class="capability-icon"><i class="fa-solid fa-solar-panel"></i></div>
                  <h3 class="capability-title">Venta Directa</h3>
                  <p class="capability-text">
                    Módulos N-Type bifaciales, inversores híbridos, bancos LiFePO4 y kits residenciales con disponibilidad verificada.
                  </p>
                </div>
                <a href="#productos" data-route="productos" class="capability-link">
                  <span>Ir a Productos</span>
                  <i class="fa-solid fa-arrow-right"></i>
                </a>
              </article>

              <article class="capability-card reveal-item">
                <div>
                  <div class="capability-icon"><i class="fa-solid fa-compass-drafting"></i></div>
                  <h3 class="capability-title">Instalación</h3>
                  <p class="capability-text">
                    Montaje estructural en aluminio anodizado, protecciones AC/DC y gestión de interconexión bidireccional ante CFE.
                  </p>
                </div>
                <a href="#servicios" data-route="servicios" class="capability-link">
                  <span>Ver Instalación</span>
                  <i class="fa-solid fa-arrow-right"></i>
                </a>
              </article>

              <article class="capability-card reveal-item">
                <div>
                  <div class="capability-icon"><i class="fa-solid fa-droplet"></i></div>
                  <h3 class="capability-title">Limpieza 000 PPM</h3>
                  <p class="capability-text">
                    Remoción de sarro y polvo mineral con agua desionizada de cero sólidos disueltos sin dañar el vidrio antirreflejante.
                  </p>
                </div>
                <a href="#servicios" data-route="servicios" class="capability-link">
                  <span>Agendar Limpieza</span>
                  <i class="fa-solid fa-arrow-right"></i>
                </a>
              </article>

              <article class="capability-card reveal-item">
                <div>
                  <div class="capability-icon"><i class="fa-solid fa-wave-square"></i></div>
                  <h3 class="capability-title">Monitoreo y Mantenimiento</h3>
                  <p class="capability-text">
                    Termografía aérea con dron, pruebas de aislamiento y pólizas anuales para sostener la eficiencia de generación.
                  </p>
                </div>
                <a href="#proyectos" data-route="proyectos" class="capability-link">
                  <span>Ver Obras y Casos</span>
                  <i class="fa-solid fa-arrow-right"></i>
                </a>
              </article>
            </div>

            <div class="home-preview-grid">
              <div class="schematic-card reveal-item">
                <div class="schematic-header">
                  <span>ESQUEMA VECTORIAL DE CAPTACIÓN &amp; INVERSIÓN</span>
                  <span class="mono" style="color: var(--gold-bright);" id="hudEffVal">22.6% EFICIENCIA</span>
                </div>
                <div class="schematic-viewport">
                  <svg id="solarSchematicSvg" viewBox="0 0 640 330" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <linearGradient id="goldRayGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stop-color="var(--gold-bright)" stop-opacity="0.9" />
                        <stop offset="100%" stop-color="var(--gold)" stop-opacity="0.06" />
                      </linearGradient>
                      <linearGradient id="panelSurfaceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stop-color="var(--bg-elevated)" />
                        <stop offset="100%" stop-color="var(--bg-void)" />
                      </linearGradient>
                    </defs>
                    <line x1="40" y1="275" x2="600" y2="275" stroke="var(--border-strong)" stroke-dasharray="4 4" />
                    <path d="M 115 220 A 215 155 0 0 1 525 220" stroke="var(--gold)" stroke-width="1.1" stroke-dasharray="5 5" fill="none" />
                    <g id="solarRaysGroup"></g>
                    <g id="sunOrbGroup" transform="translate(320, 65)">
                      <circle r="22" fill="var(--gold-dim)" />
                      <circle r="7" fill="var(--gold-bright)" />
                    </g>
                    <polygon points="155,222 320,162 485,222 320,282" fill="var(--bg-void)" stroke="var(--border-strong)" stroke-width="1.2" />
                    <polygon points="186,216 264,187 312,206 234,235" fill="url(#panelSurfaceGrad)" stroke="var(--gold)" stroke-width="1.4" />
                    <polygon points="244,238 322,209 370,228 292,257" fill="url(#panelSurfaceGrad)" stroke="var(--gold-bright)" stroke-width="1.5" />
                    <polygon points="332,187 410,216 362,235 284,206" fill="url(#panelSurfaceGrad)" stroke="var(--gold)" stroke-width="1.4" />
                    <polygon points="390,209 458,234 410,253 342,228" fill="url(#panelSurfaceGrad)" stroke="var(--gold)" stroke-width="1.4" />
                    <polyline points="320,282 320,306 475,306" stroke="var(--gold)" stroke-width="1.2" fill="none" />
                    <circle cx="475" cy="306" r="3.5" fill="var(--gold-bright)" />
                    <text x="485" y="309" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="9">INVERSOR HÍBRIDO DC/AC</text>
                  </svg>
                </div>
              </div>

              <div class="featured-stack reveal-item">
                <div class="featured-mini-card">
                  <div>
                    <h3 style="font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif; font-size: 1.24rem; font-weight: 700; margin-bottom: 0.45rem;">Panel N-Type Bifacial 620W &amp; Kits DAC</h3>
                    <p style="color: var(--text-muted); font-size: 0.87rem;">
                      Hardware de alta densidad energética con garantía lineal de 25 años y cotización directa en MXN.
                    </p>
                  </div>
                  <div style="margin-top: 1.15rem; display: flex; justify-content: space-between; align-items: center;">
                    <span class="mono" style="color: var(--gold-bright); font-size: 0.88rem;">Desde $4,620 MXN</span>
                    <a href="#productos" data-route="productos" class="capability-link"><span>Ver Catálogo</span> <i class="fa-solid fa-arrow-right"></i></a>
                  </div>
                </div>

                <div class="featured-mini-card">
                  <div>
                    <h3 style="font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif; font-size: 1.24rem; font-weight: 700; margin-bottom: 0.45rem;">Portafolio Residencial, Comercial y Agro</h3>
                    <p style="color: var(--text-muted); font-size: 0.87rem;">
                      Inspecciona elevaciones arquitectónicas, métricas de ahorro CFE y configuración eléctrica de obras instaladas.
                    </p>
                  </div>
                  <div style="margin-top: 1.15rem; display: flex; justify-content: space-between; align-items: center;">
                    <span class="mono" style="color: var(--gold-bright); font-size: 0.82rem;">Expedientes Técnicos</span>
                    <a href="#proyectos" data-route="proyectos" class="capability-link"><span>Abrir Proyectos</span> <i class="fa-solid fa-arrow-right"></i></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      `;
    },
    init() {
      const appState = window.state;
      const slider = document.getElementById('sunAngleSlider');
      const banner = document.getElementById('monumentalHeroBanner');

      if (slider) {
        const handleSliderChange = (e) => {
          updateSolarTelemetry(e.target.value);
        };
        slider.addEventListener('input', handleSliderChange);
        slider.addEventListener('change', handleSliderChange);
      }

      if (banner && appState) {
        banner.addEventListener('mousemove', (e) => {
          const rect = banner.getBoundingClientRect();
          appState.pointerOffsetX = ((e.clientX - rect.left) / rect.width) - 0.5;
          appState.pointerOffsetY = ((e.clientY - rect.top) / rect.height) - 0.5;
        });

        banner.addEventListener('mouseleave', () => {
          appState.pointerOffsetX = 0;
          appState.pointerOffsetY = 0;
        });
      }

      if (!window._heroResizeBound) {
        window._heroResizeBound = true;
        window.addEventListener('resize', resizeHeroCanvas);
      }

      if (animFrameId) {
        cancelAnimationFrame(animFrameId);
      }

      resizeHeroCanvas();
      updateSolarTelemetry(appState ? appState.sunPercent : 52);

      requestAnimationFrame(() => {
        resizeHeroCanvas();
        updateSolarTelemetry(appState ? appState.sunPercent : 52);
      });

      animFrameId = requestAnimationFrame(drawSolarBannerScene);
    }
  });
})();