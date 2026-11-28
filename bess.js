(function () {
  const BESS_SOLUTIONS = [
    {
      sku: 'BESS-GDMTH-300',
      name: 'Sistema BESS Industrial 300 kW (Alianza Grupo 6 × SolarK)',
      price: 3885000
    }
  ];

  registerPage('bess', {
    render() {
      return `
        <section class="section">
          <div class="container">
            <div class="section-header">
              <div>
                <h2 class="section-title">BESS industrial y comercial en Tijuana</h2>
              </div>
              <p class="section-desc">
                Alianza Grupo 6 Constructora × SolarK en representación de G6 Ventures LLC: almacenamiento trifásico y escalable para controlar el gasto eléctrico y garantizar operación continua.
              </p>
            </div>

            <div class="bess-hero-band">
              <div>
                <span class="bess-alliance-badge">Tarifa GDMTH, División Baja California</span>
                <h3 class="panel-title" style="margin-bottom: 0.65rem;">Secuencia, no competencia: interconexión CFE más banco BESS</h3>
                <p style="color: var(--text-muted); font-size: 0.92rem; margin-bottom: 1.25rem;">
                  La interconexión reduce el consumo neto facturado mes a mes; el BESS captura el valor que la red no absorbe, carga en horario Base económico, descarga en horario Punta de verano y entra en milisegundos ante fallas de suministro.
                </p>
                <div class="hero-cta-row">
                  <button type="button" class="btn-primary add-bess-btn" data-sku="BESS-GDMTH-300">
                    <span>Incluir BESS 300 kW en mi lista</span>
                  </button>
                  <a href="#cotizar" data-route="cotizar" class="btn-secondary">
                    <span>Enviar 12 meses de recibos CFE</span>
                  </a>
                </div>
              </div>

              <div class="bess-kpi-pair">
                <div class="bess-kpi-cell">
                  <span>Ahorro neto por arbitraje</span>
                  <strong>$0.6040</strong>
                  <span style="margin-top: 0.2rem; margin-bottom: 0;">MXN por kWh desplazado</span>
                </div>
                <div class="bess-kpi-cell">
                  <span>Diferencial Punta vs. Base</span>
                  <strong class="teal-val">90%</strong>
                  <span style="margin-top: 0.2rem; margin-bottom: 0;">Eficiencia round-trip</span>
                </div>
                <div class="bess-kpi-cell">
                  <span>Caso referencia 300 kW</span>
                  <strong>$70–75k</strong>
                  <span style="margin-top: 0.2rem; margin-bottom: 0;">MXN ahorro mensual est.</span>
                </div>
                <div class="bess-kpi-cell">
                  <span>Retorno simple ilustrativo</span>
                  <strong class="teal-val">54 meses</strong>
                  <span style="margin-top: 0.2rem; margin-bottom: 0;">≈ 4.5 años antes de incentivos</span>
                </div>
              </div>
            </div>

            <div class="bess-split-grid">
              <div class="bess-panel">
                <div class="bess-panel-header">
                  <h3 class="card-title-md">Comparativa tecnológica y red de Baja California</h3>
                  <span class="bess-tag-teal">Contexto SIN / CFE</span>
                </div>
                <table class="bess-table">
                  <thead>
                    <tr>
                      <th>Opción</th>
                      <th>Efecto operativo y financiero</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Interconexión sola</strong></td>
                      <td>Ahorro mensual visible directo en recibo sin inversión en baterías, pero sin respaldo ante apagón o caída de tensión.</td>
                    </tr>
                    <tr>
                      <td><strong>Sistema BESS</strong></td>
                      <td>Absorbe la fragilidad estructural de la red independiente de Baja California y ejecuta arbitraje horario medible.</td>
                    </tr>
                    <tr class="highlight-row">
                      <td>Ambas combinadas</td>
                      <td>Secuencia óptima: solar cubre día e inyección permitida; el EMS balancea sol, batería y red en intervalos de 15 minutos.</td>
                    </tr>
                  </tbody>
                </table>
                <p class="bess-note">
                  Baja California opera históricamente con margen de respaldo más delgado frente al Sistema Interconectado Nacional (primera línea de enlace en 2026 con obras de refuerzo en curso). Un transfer switch conecta el banco al centro de carga principal en milisegundos.
                </p>
              </div>

              <div class="bess-panel">
                <div class="bess-panel-header">
                  <h3 class="card-title-md">Economía del arbitraje GDMTH (Tijuana)</h3>
                  <span class="bess-tag-gold">Verano mayo–octubre</span>
                </div>
                <table class="bess-table">
                  <thead>
                    <tr>
                      <th>Concepto tarifario</th>
                      <th class="num">Valor MXN</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="teal-row">
                      <td>Costo por kWh en Punta (14:00–18:00 verano)</td>
                      <td class="num">$1.2850 / kWh</td>
                    </tr>
                    <tr>
                      <td>Costo por kWh en Base, carga BESS</td>
                      <td class="num">$0.6129 / kWh</td>
                    </tr>
                    <tr>
                      <td>Costo real de carga (Base / 0.90 eficiencia)</td>
                      <td class="num">$0.6810 / kWh</td>
                    </tr>
                    <tr class="highlight-row">
                      <td>Ahorro neto directo por kWh desplazado</td>
                      <td class="num">$0.6040 / kWh</td>
                    </tr>
                  </tbody>
                </table>
                <p class="bess-note">
                  Invierno (noviembre–abril): Base 00:00–17:00 y 22:00–24:00; Intermedio 17:00–22:00. Para reducir también demanda máxima y distribución ($63.39/kW ref.), el BESS gestiona Peak Shaving.
                </p>
              </div>
            </div>

            <div class="bess-split-grid">
              <div class="bess-panel">
                <div class="bess-panel-header">
                  <h3 class="card-title-md">Proyección sobre 20,000 kWh/mes en Punta</h3>
                  <span class="bess-tag-gold">$0.604 MXN/kWh neto</span>
                </div>
                <table class="bess-table">
                  <thead>
                    <tr>
                      <th>Uso BESS</th>
                      <th class="num">kWh desplazados</th>
                      <th class="num">Ahorro mensual</th>
                      <th>Impacto operativo</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>25%</td>
                      <td class="num">5,000 kWh</td>
                      <td class="num">$3,020 MXN</td>
                      <td>Cargas críticas y respaldo básico</td>
                    </tr>
                    <tr>
                      <td>50%</td>
                      <td class="num">10,000 kWh</td>
                      <td class="num">$6,040 MXN</td>
                      <td>Gestión parcial de demanda punta</td>
                    </tr>
                    <tr>
                      <td>75%</td>
                      <td class="num">15,000 kWh</td>
                      <td class="num">$9,060 MXN</td>
                      <td>Optimización avanzada de costos</td>
                    </tr>
                    <tr class="highlight-row">
                      <td>100%</td>
                      <td class="num">20,000 kWh</td>
                      <td class="num">$12,080 MXN</td>
                      <td>Arbitraje total del periodo punta</td>
                    </tr>
                  </tbody>
                </table>
                <p class="bess-note">
                  Cálculos ilustrativos; requieren validación contra historial de facturación real de 12 meses y curva de carga en intervalos de 15 minutos.
                </p>
              </div>

              <div class="bess-panel">
                <div class="bess-panel-header">
                  <h3 class="card-title-md">Caso ilustrativo: maquiladora Pacífico–Otay</h3>
                  <span class="bess-tag-teal">Nave tipo 10,000 m²</span>
                </div>
                <table class="bess-table">
                  <thead>
                    <tr>
                      <th>Parámetro de modelo paramétrico</th>
                      <th class="num">Orden de magnitud</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Demanda contratada / operación real</td>
                      <td class="num">900–1,100 kVA / ≈ 600 kW</td>
                    </tr>
                    <tr>
                      <td>Recibo CFE mensual estimado (GDMTH)</td>
                      <td class="num">≈ $358,000 MXN</td>
                    </tr>
                    <tr>
                      <td>BESS dimensionado al 50% (300 kW @ $700 USD/kW)</td>
                      <td class="num">$210,000 USD (≈ $3.885M MXN)</td>
                    </tr>
                    <tr>
                      <td>Arbitraje horario + Peak Shaving + Distribución</td>
                      <td class="num">$18–25k + $41k + $9.5k / mes</td>
                    </tr>
                    <tr class="highlight-row">
                      <td>Ahorro mensual combinado estimado</td>
                      <td class="num">≈ $70,000–$75,000 MXN</td>
                    </tr>
                  </tbody>
                </table>
                <p class="bess-note">
                  Referencia paramétrica sobre naves de 8,000–18,400 m² en Pacífico, Otay y Natura (tipo de cambio ref. $18.50). Orden de magnitud, no cotización vinculante.
                </p>
              </div>
            </div>

            <div class="bess-panel" style="margin-bottom: 2.5rem;">
              <div class="bess-panel-header">
                <div>
                  <h3 class="panel-title">Capacidades confirmadas con fabricante (Growatt &amp; Dyness)</h3>
                  <p class="bess-note" style="margin-top: 0.25rem;">
                    Un kit monofásico de 6 kW (Growatt SPE 6000 US) aplica solo para respaldo básico residencial o microcomercio; planta y nave requieren arquitectura trifásica.
                  </p>
                </div>
                <span class="bess-tag-gold">Línea C&amp;I trifásica</span>
              </div>

              <div class="bess-hardware-grid">
                <div class="bess-hw-unit">
                  <span class="bess-tag-teal">Inversor híbrido C&amp;I</span>
                  <h4>Growatt WIT Serie HU</h4>
                  <p class="bess-note">
                    Trifásico de 50, 63, 75 y 100 kW escalable en paralelo hasta 300 kW por sitio. Carga desbalanceada 100%, función UPS, arranque en negro, eficiencia 98.2%, gabinete IP66.
                  </p>
                </div>

                <div class="bess-hw-unit">
                  <span class="bess-tag-gold">All-in-One LFP 400V</span>
                  <h4>Dyness DH200F / DH200Y</h4>
                  <p class="bess-note">
                    100 kW / 215 kWh (enfriamiento por aire) y 100 kW / 232 kWh (enfriamiento líquido, escalable hasta 10 gabinetes y 2.3 MWh para maquiladora o corporativo).
                  </p>
                </div>

                <div class="bess-hw-unit">
                  <span class="bess-tag-teal">Contenedor alta capacidad</span>
                  <h4>Dyness DH800Y</h4>
                  <p class="bess-note">
                    420 kW / 836 kWh por unidad en contenedor de 10, 20 o 40 pies, escalable en planta hasta 4.2 MW / 16.7 MWh para parques industriales.
                  </p>
                </div>
              </div>
            </div>

            <div class="bess-split-grid" style="margin-bottom: 0;">
              <div class="bess-panel">
                <div class="bess-panel-header">
                  <h3 class="card-title-md">Ruta de implementación y formas de pago</h3>
                  <span class="bess-tag-gold">Diagnóstico sin costo</span>
                </div>
                <ol class="bess-step-list">
                  <li>
                    <span class="bess-step-num">Paso 1</span>
                    <div><strong>Análisis de facturación:</strong> Recolección de 12 meses de historial CFE y curva de carga de 15 minutos.</div>
                  </li>
                  <li>
                    <span class="bess-step-num">Paso 2</span>
                    <div><strong>Dimensionamiento:</strong> Banco Dyness DH200/DH800Y y potencia Growatt WIT para Peak Shaving real.</div>
                  </li>
                  <li>
                    <span class="bess-step-num">Paso 3</span>
                    <div><strong>Propuesta económica:</strong> Compra directa (100% ahorro desde el día uno), PPA sin inversión inicial o financiamiento con fianza (70% anticipo).</div>
                  </li>
                </ol>
                <div style="margin-top: 1.25rem;">
                  <a href="#cotizar" data-route="cotizar" class="btn-primary btn-block">
                    <span>Enviar recibos para diagnóstico</span>
                  </a>
                </div>
              </div>

              <div class="bess-panel">
                <div class="bess-panel-header">
                  <h3 class="card-title-md">SolarK Tijuana × Grupo 6</h3>
                  <span class="bess-tag-teal">G6 Ventures LLC</span>
                </div>
                <p style="color: var(--text-muted); font-size: 0.9rem;">
                  Evaluadores e integradores técnicos para propietarios de parques industriales, arrendadores de naves y maquiladoras en Baja California.
                </p>
                <div class="bess-contact-rows">
                  <div class="bess-contact-row">
                    <span>Evaluador e Integrador</span>
                    <strong>Ricardo Lara Ferreiro</strong>
                  </div>
                  <div class="bess-contact-row">
                    <span>Teléfono directo</span>
                    <a href="tel:+526643623051" style="color: var(--gold-bright); text-decoration: none; font-weight: 600;">+52 664 362 3051</a>
                  </div>
                  <div class="bess-contact-row">
                    <span>Correo ejecutivo</span>
                    <a href="mailto:rlara@constructorag6.com" style="color: var(--gold-bright); text-decoration: none; font-weight: 600;">rlara@constructorag6.com</a>
                  </div>
                  <div class="bess-contact-row">
                    <span>Portales</span>
                    <span>solark.mx / constructorag6.com</span>
                  </div>
                </div>
                <button type="button" class="btn-secondary btn-block add-bess-btn" data-sku="${BESS_SOLUTIONS[0].sku}">
                  <span>Incluir BESS 300 kW en mi lista</span>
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
