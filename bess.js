(function () {
  const BESS_SOLUTIONS = [
    {
      sku: 'BESS-GDMTH-300',
      name: 'Sistema BESS Industrial 300 kW (Alianza Grupo 6 × SolarK)',
      price: 3885000,
      badge: 'ARBITRAJE + CONTINUIDAD',
      title: 'Respaldo de Planta y Reducción de Recibo',
      desc: 'Carga en horarios económicos y descarga cuando la tarifa de red sube, respaldando líneas críticas ante variaciones o cortes.',
      points: [
        'Continuidad operativa frente a inestabilidad de red en Tijuana',
        'Ahorro por horario, picos de demanda y distribución',
        'Integración con generación solar en sitio'
      ]
    },
    {
      sku: 'BESS-PPA-EVAL',
      name: 'Evaluación y Dimensionamiento BESS C&I (Tijuana)',
      price: 0,
      badge: 'DIAGNÓSTICO EJECUTIVO',
      title: 'Esquemas a la Medida de Tu Operación',
      desc: 'Analizamos el perfil real de tu nave, maquiladora o centro comercial para definir compra directa, financiamiento o PPA.',
      points: [
        'Compra directa para captar 100% del ahorro desde el inicio',
        'Esquema PPA sin inversión inicial de capital',
        'Financiamiento directo con fianza'
      ]
    }
  ];

  registerPage('bess', {
    render() {
      return `
        <section class="section">
          <div class="container">
            <div class="section-header">
              <div>
                <h2 class="section-title">BESS Industrial y Comercial en Tijuana</h2>
              </div>
              <p class="section-desc">
                Alianza Grupo 6 Constructora × SolarK en representación de G6 Ventures LLC: controla el costo eléctrico y protege la continuidad de tu operación.
              </p>
            </div>

            <div class="capabilities-grid">
              <article class="capability-card">
                <div>
                  <div class="capability-icon"><i class="fa-solid fa-clock"></i></div>
                  <h3 class="capability-title">Paga Menos por Tu Energía</h3>
                  <p class="capability-text">
                    Aprovecha la diferencia horaria en Tijuana cargando en horas de menor costo y usando energía almacenada en horas pico.
                  </p>
                </div>
                <a href="#calculadora" data-route="calculadora" class="capability-link">
                  <span>Simular Ahorro</span>
                  <i class="fa-solid fa-arrow-right"></i>
                </a>
              </article>

              <article class="capability-card">
                <div>
                  <div class="capability-icon"><i class="fa-solid fa-bolt"></i></div>
                  <h3 class="capability-title">Operación Sin Paros</h3>
                  <p class="capability-text">
                    Respalda procesos, maquinaria, refrigeración y sistemas sensibles ante caídas de voltaje o interrupciones de suministro.
                  </p>
                </div>
                <a href="#cotizar" data-route="cotizar" class="capability-link">
                  <span>Solicitar Diagnóstico</span>
                  <i class="fa-solid fa-arrow-right"></i>
                </a>
              </article>

              <article class="capability-card">
                <div>
                  <div class="capability-icon"><i class="fa-solid fa-sun"></i></div>
                  <h3 class="capability-title">Energía Solar + Almacenamiento</h3>
                  <p class="capability-text">
                    Combina generación solar con almacenamiento para aprovechar mejor la energía del día y tener reserva cuando más se necesita.
                  </p>
                </div>
                <a href="#productos" data-route="productos" class="capability-link">
                  <span>Ver Equipos</span>
                  <i class="fa-solid fa-arrow-right"></i>
                </a>
              </article>

              <article class="capability-card">
                <div>
                  <div class="capability-icon"><i class="fa-solid fa-building"></i></div>
                  <h3 class="capability-title">Escala para Cada Inmueble</h3>
                  <p class="capability-text">
                    Soluciones modulares trifásicas para maquiladoras, parques industriales, centros de distribución, comercios y corporativos.
                  </p>
                </div>
                <a href="#proyectos" data-route="proyectos" class="capability-link">
                  <span>Ver Casos</span>
                  <i class="fa-solid fa-arrow-right"></i>
                </a>
              </article>
            </div>

            <div class="plans-panel" style="margin-bottom: 3rem;">
              <h3 style="font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif; font-size: 1.65rem; font-weight: 700;">Soluciones por Tipo de Operación</h3>
              <div class="plans-grid">
                <div class="plan-card">
                  <div>
                    <div class="plan-header">
                      <div>
                        <span class="hw-badge">NAVES Y MAQUILADORAS</span>
                        <h4 style="font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif; font-size: 1.24rem; font-weight: 700; margin-top: 0.6rem;">Continuidad y Control de Picos</h4>
                      </div>
                    </div>
                    <p style="color: var(--text-muted); font-size: 0.88rem; margin-bottom: 1rem;">
                      Reduce paros de línea, protege equipo sensible y atenúa cargos por demanda máxima y horarios caros.
                    </p>
                    <ul class="service-checklist">
                      <li><i class="fa-solid fa-check"></i><span>Entrada automática ante fallas de red</span></li>
                      <li><i class="fa-solid fa-check"></i><span>Estabilidad de voltaje en carga local</span></li>
                    </ul>
                  </div>
                  <button type="button" class="btn-secondary add-bess-btn" data-sku="${BESS_SOLUTIONS[0].sku}" style="width: 100%;">
                    <i class="fa-solid fa-plus"></i>
                    <span>Agregar Sistema Base a Lista</span>
                  </button>
                </div>

                <div class="plan-card featured-plan">
                  <div>
                    <div class="plan-header">
                      <div>
                        <span class="hw-badge">PARQUES Y CORPORATIVOS</span>
                        <h4 style="font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif; font-size: 1.24rem; font-weight: 700; margin-top: 0.6rem;">Rentabilidad y Previsibilidad</h4>
                      </div>
                    </div>
                    <p style="color: var(--text-muted); font-size: 0.88rem; margin-bottom: 1rem;">
                      Convierte un gasto eléctrico variable en un presupuesto más predecible con opciones de compra, financiamiento o PPA.
                    </p>
                    <ul class="service-checklist">
                      <li><i class="fa-solid fa-check"></i><span>Menor exposición a picos tarifarios de verano</span></li>
                      <li><i class="fa-solid fa-check"></i><span>Esquemas flexibles de inversión</span></li>
                    </ul>
                  </div>
                  <a href="#cotizar" data-route="cotizar" class="btn-primary" style="width: 100%;">
                    <i class="fa-solid fa-file-signature"></i>
                    <span>Pedir Propuesta Ejecutiva</span>
                  </a>
                </div>
              </div>
            </div>

            <div class="home-preview-grid">
              <div class="calc-panel" style="padding: 1.85rem;">
                <span class="hw-badge">PASO A PASO</span>
                <h3 style="font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif; font-size: 1.45rem; font-weight: 700; margin: 0.7rem 0 1rem;">Cómo Implementamos Tu Proyecto</h3>
                <ul class="service-checklist" style="border-top: none; padding-top: 0; margin-bottom: 1.5rem; gap: 0.85rem;">
                  <li><i class="fa-solid fa-check"></i><span><strong>1. Diagnóstico con tu recibo:</strong> Revisamos tu consumo real y comportamiento de carga.</span></li>
                  <li><i class="fa-solid fa-check"></i><span><strong>2. Dimensionamiento a medida:</strong> Definimos capacidad y respaldo según tus cargas prioritarias.</span></li>
                  <li><i class="fa-solid fa-check"></i><span><strong>3. Propuesta económica clara:</strong> Estimamos retorno, ahorro potencial y modalidad de adquisición.</span></li>
                </ul>
                <a href="#cotizar" data-route="cotizar" class="btn-primary" style="width: 100%;">
                  <span>Enviar Recibos para Diagnóstico Sin Costo</span>
                  <i class="fa-solid fa-arrow-right"></i>
                </a>
              </div>

              <div class="quote-panel" style="padding: 1.85rem;">
                <span class="hw-badge">CONTACTO DIRECTO // TIJUANA</span>
                <h3 style="font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif; font-size: 1.45rem; font-weight: 700; margin: 0.7rem 0 0.65rem;">SolarK Tijuana × Grupo 6</h3>
                <p style="color: var(--text-muted); font-size: 0.88rem; margin-bottom: 1.25rem;">
                  Evaluadores e integradores técnicos en representación de G6 Ventures LLC.
                </p>
                <div class="quote-summary-box">
                  <div class="quote-summary-header"><span>ATENCIÓN EJECUTIVA</span></div>
                  <div class="selected-tags">
                    <div class="selected-tag"><span>Ricardo Lara Ferreiro</span><span>SolarK / Grupo 6</span></div>
                    <div class="selected-tag"><span>Teléfono</span><span>+52 664 362 3051</span></div>
                    <div class="selected-tag"><span>Correo</span><span>rlara@constructorag6.com</span></div>
                    <div class="selected-tag"><span>Portales</span><span>solark.mx · constructorag6.com</span></div>
                  </div>
                </div>
                <button type="button" class="btn-secondary add-bess-btn" data-sku="${BESS_SOLUTIONS[0].sku}" style="width: 100%;">
                  <i class="fa-solid fa-layer-group"></i>
                  <span>Incluir BESS en Mi Lista</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      `;
    },
    init() {
      document.querySelectorAll('.add-bess-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = BESS_SOLUTIONS.find(s => s.sku === btn.dataset.sku);
          if (item) {
            addToCart(item.sku, item.name, item.price, 1);
          }
        });
      });
    }
  });
})();