function renderQuotePageItems() {
  const container = document.getElementById('quotePageItemsContainer');
  if (!container) return;
  const { subtotal, iva, total } = getCartTotals();

  if (state.cart.size === 0) {
    container.innerHTML = `
      <div class="qtz-empty-box">
        <i class="fa-solid fa-layer-group" aria-hidden="true"></i>
        <span>Sin partidas agregadas todavía. Puedes enviar tu solicitud directa o sumar equipos y servicios.</span>
      </div>
    `;
  } else {
    container.innerHTML = Array.from(state.cart.values()).map(item => `
      <div class="cart-item-row qtz-item-card">
        <div class="cart-item-top">
          <div>
            <span class="mono-code qtz-sku">${item.sku}</span>
            <div class="qtz-item-name">${item.name}</div>
          </div>
          <span class="qtz-item-total">${formatMXN(item.price * item.qty)}</span>
        </div>
        <div class="cart-item-controls">
          <div class="qty-stepper">
            <button type="button" data-qpage-sku="${item.sku}" data-delta="-1" aria-label="Disminuir cantidad">-</button>
            <span>${item.qty}</span>
            <button type="button" data-qpage-sku="${item.sku}" data-delta="1" aria-label="Aumentar cantidad">+</button>
          </div>
          <span class="qtz-unit-price">P.U. ${formatMXN(item.price)}</span>
        </div>
      </div>
    `).join('');

    container.querySelectorAll('[data-qpage-sku]').forEach(btn => {
      btn.addEventListener('click', () => updateCartQuantity(btn.dataset.qpageSku, Number(btn.dataset.delta)));
    });
  }

  document.getElementById('quoteSubtotalDisplay').textContent = formatMXN(subtotal);
  document.getElementById('quoteIvaDisplay').textContent = formatMXN(iva);
  document.getElementById('quoteGrandTotalDisplay').textContent = formatMXN(total);
}

(function () {
  function injectCotizarStyles() {
    if (document.getElementById('qtzVariedStyles')) return;
    const style = document.createElement('style');
    style.id = 'qtzVariedStyles';
    style.textContent = `
      .qtz-band {
        padding: 4.5rem 0;
        border-bottom: 1px solid var(--border);
      }
      .qtz-band-light {
        background:
          radial-gradient(ellipse at 12% 10%, rgba(111, 158, 176, 0.24), transparent 55%),
          radial-gradient(ellipse at 88% 85%, rgba(212, 175, 55, 0.16), transparent 58%),
          linear-gradient(155deg, #f8fbfd 0%, #edf4f7 52%, #f7f4eb 100%);
        color: #0f172a;
      }
      .qtz-band-light .qtz-kicker {
        color: #255263;
      }
      .qtz-band-light .qtz-title {
        color: #0f172a;
      }
      .qtz-band-light .qtz-lead {
        color: #334155;
      }
      .qtz-band-elevated {
        background:
          radial-gradient(ellipse at top right, var(--gold-dim), transparent 64%),
          linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-surface) 100%);
      }
      .qtz-head {
        max-width: 740px;
        margin-bottom: 2.25rem;
      }
      .qtz-head.is-centered {
        max-width: 860px;
        margin-left: auto;
        margin-right: auto;
        text-align: center;
      }
      .qtz-head.is-centered .qtz-kicker,
      .qtz-head.is-centered .qtz-title,
      .qtz-head.is-centered .qtz-lead {
        text-align: center;
        margin-left: auto;
        margin-right: auto;
      }
      .qtz-head.is-centered .qtz-title {
        margin-bottom: 0.8rem;
      }
      .qtz-kicker {
        display: inline-block;
        font-family: var(--font-mono);
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: var(--gold-bright);
        margin-bottom: 0.6rem;
      }
      .qtz-title {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: clamp(1.9rem, 3.6vw, 2.65rem);
        line-height: 1.06;
        letter-spacing: -0.01em;
        color: var(--text-main);
        margin-bottom: 0.8rem;
      }
      .qtz-lead {
        color: var(--text-muted);
        font-size: 0.98rem;
        line-height: 1.65;
        max-width: 64ch;
      }
      .qtz-layout {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.5rem;
        align-items: start;
      }
      @media (min-width: 960px) {
        .qtz-layout {
          grid-template-columns: 1.05fr 0.95fr;
        }
      }
      .qtz-panel-left {
        background:
    radial-gradient(ellipse at top left, var(--gold-dim), transparent 62%),
    linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-surface) 100%);
        border: 1px solid var(--border-gold);
        padding: 1.85rem;
      }
      .qtz-panel-right {
        background: linear-gradient(155deg, color-mix(in srgb, var(--grid-teal) 14%, var(--bg-elevated)) 0%, var(--bg-surface) 100%);
        border: 1px solid var(--border-teal);
        padding: 1.85rem;
      }
      .qtz-panel-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 0.75rem;
        flex-wrap: wrap;
        padding-bottom: 1rem;
        margin-bottom: 1.25rem;
        border-bottom: 1px solid var(--border);
      }
      .qtz-panel-title {
        font-family: var(--font-display);
        font-size: 1.32rem;
        font-weight: 700;
        color: var(--text-main);
      }
      .qtz-quick-links {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
      }
      .qtz-empty-box {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 1.15rem;
        background: var(--bg-void);
        border: 1px dashed var(--border-strong);
        color: var(--text-muted);
        font-size: 0.88rem;
        line-height: 1.5;
      }
      .qtz-empty-box i {
        color: var(--grid-teal);
        font-size: 1rem;
      }
      .qtz-item-card {
        background: var(--bg-void);
        border: 1px solid var(--border);
        padding: 0.95rem 1rem;
      }
      .qtz-sku {
        font-size: 0.72rem;
        color: var(--gold);
      }
      .qtz-item-name {
        font-weight: 600;
        font-size: 0.92rem;
        color: var(--text-main);
        margin-top: 0.15rem;
      }
      .qtz-item-total {
        color: var(--gold-bright);
        font-weight: 700;
        white-space: nowrap;
      }
      .qtz-unit-price {
        font-size: 0.78rem;
        color: var(--text-muted);
      }
      .qtz-totals-box {
        border-top: 1px solid var(--border);
        padding-top: 1rem;
      }
      .qtz-form-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 0.95rem;
        margin-bottom: 1.2rem;
      }
      @media (min-width: 640px) {
        .qtz-form-grid .qtz-field-pair {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.95rem;
        }
      }
      .qtz-contact-strip {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 0.6rem;
        margin-top: 1.25rem;
        padding-top: 1rem;
        border-top: 1px solid var(--border);
        font-family: var(--font-mono);
        font-size: 0.74rem;
        color: var(--text-muted);
      }
      .qtz-contact-strip a {
        color: var(--gold-bright);
        text-decoration: none;
      }

      @media (max-width: 899px) {
        .monumental-hero.bess-sub-hero .hero-content-layer {
          padding-left: 1.25rem;
          padding-right: 1.25rem;
        }
        .qtz-band {
          padding: 3rem 0;
        }
        .qtz-layout {
          gap: 1rem;
        }
        .qtz-panel-left,
        .qtz-panel-right {
          padding: 1.15rem;
        }
        .qtz-panel-top {
          margin-bottom: 1rem;
          padding-bottom: 0.8rem;
        }
        .qtz-panel-title {
          font-size: 1.12rem;
        }
        .qtz-quick-links {
          width: 100%;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        .qtz-quick-links .btn-secondary {
          justify-content: center;
          padding: 0.45rem 0.6rem;
          font-size: 0.74rem;
        }
        .qtz-form-grid {
          gap: 0.75rem;
        }
      }
    `;
    document.head.appendChild(style);
  }

  registerPage('cotizar', {
    render() {
      injectCotizarStyles();
      return `
        <section class="monumental-hero bess-sub-hero">
          <img
            src="https://images.pexels.com/photos/3862384/pexels-photo-3862384.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Levantamiento y cotización de sistemas solares y almacenamiento"
            class="bess-sub-hero-img"
          >
          <div class="bess-sub-hero-overlay bess-overlay-light"></div>

          <div class="container hero-content-layer">
            <div class="hero-main-row">
              <div>
                <h1 class="hero-title">Solicita tu propuesta técnica y cotización</h1>
                <p class="hero-subtitle">
                  Integra equipos, servicios, planes de operación o tu cálculo CFE en un solo expediente para recibir una cotización clara y sin rodeos.
                </p>
                <div class="hero-cta-row">
                  <a href="#productos" data-route="productos" class="btn-primary">
                    <i class="fa-solid fa-plus" aria-hidden="true"></i>
                    <span>Explorar equipos</span>
                  </a>
                  <a href="#calculadora" data-route="calculadora" class="btn-secondary">
                    <i class="fa-solid fa-calculator" aria-hidden="true"></i>
                    <span>Calcular con CFE</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="qtz-band qtz-band-light">
          <div class="container">
            <div class="qtz-head is-centered">
              <span class="qtz-kicker">Cotización directa</span>
              <h2 class="qtz-title">Expediente de partidas y datos del proyecto</h2>
              <p class="qtz-lead">
                Ajusta cantidades en tu lista o envía tu solicitud directa para que nuestro equipo revise tu cubierta, consumo o respaldo requerido.
              </p>
            </div>

            <div class="qtz-layout">
              <div class="qtz-panel-left">
                <div class="qtz-panel-top">
                  <h3 class="qtz-panel-title">Partidas del expediente</h3>
                </div>

                <div id="quotePageItemsContainer" style="display: flex; flex-direction: column; gap: 0.75rem; margin-bottom: 1.25rem;"></div>

                <div class="qtz-totals-box">
                  <div class="totals-line">
                    <span>Subtotal</span>
                    <span id="quoteSubtotalDisplay">$0 MXN</span>
                  </div>
                  <div class="totals-line">
                    <span>IVA (16%)</span>
                    <span id="quoteIvaDisplay">$0 MXN</span>
                  </div>
                  <div class="totals-line grand" style="margin-bottom: 0;">
                    <span>Total estimado</span>
                    <span id="quoteGrandTotalDisplay">$0 MXN</span>
                  </div>
                </div>
              </div>

              <div class="qtz-panel-right">
                <div class="qtz-panel-top">
                  <h3 class="qtz-panel-title">Datos para cotización</h3>
                </div>

                <form id="quoteForm">
                  <div class="qtz-form-grid">
                    <div class="form-field" style="margin-bottom: 0;">
                      <label for="clientName">Nombre completo o empresa</label>
                      <input type="text" id="clientName" class="form-input" placeholder="Ej. Carlos Navarro" required>
                    </div>

                    <div class="qtz-field-pair">
                      <div class="form-field" style="margin-bottom: 0;">
                        <label for="clientEmail">Correo electrónico</label>
                        <input type="email" id="clientEmail" class="form-input" placeholder="contacto@solark.mx" required>
                      </div>

                      <div class="form-field" style="margin-bottom: 0;">
                        <label for="clientPhone">Teléfono / WhatsApp</label>
                        <input type="tel" id="clientPhone" class="form-input" placeholder="+52 (664) 000 0000" required>
                      </div>
                    </div>

                    <div class="form-field" style="margin-bottom: 0;">
                      <label for="clientCity">Ciudad y estado</label>
                      <input type="text" id="clientCity" class="form-input" placeholder="Ej. Tijuana, B.C." required>
                    </div>

                    <div class="form-field" style="margin-bottom: 0;">
                      <label for="clientNotes">Alcance, cubierta o respaldo requerido</label>
                      <input type="text" id="clientNotes" class="form-input" placeholder="Tipo de techo, recibo CFE, BESS o mantenimiento">
                    </div>
                  </div>

                  <button type="submit" class="btn-primary btn-block" style="padding: 0.92rem;">
                    <span>Generar folio y solicitar cotización</span>
                  </button>
                </form>

                <div class="proposal-dossier" id="quoteFeedback" role="status"></div>

                <div class="qtz-contact-strip">
                  <span>SolarK × Grupo 6 · Tijuana, B.C.</span>
                  <a href="tel:+526643623051">+52 664 362 3051</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      `;
    },
    init() {
      renderQuotePageItems();

      const form = document.getElementById('quoteForm');
      const feedback = document.getElementById('quoteFeedback');

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('clientName').value.trim();
        const email = document.getElementById('clientEmail').value.trim();
        const city = document.getElementById('clientCity').value.trim();
        const folio = `SLK-${Math.floor(100000 + Math.random() * 900000)}`;
        const { count, total } = getCartTotals();

        const summaryLine = count > 0
          ? `Se registraron <strong>${count} partida(s)</strong> por un total estimado de <strong>${formatMXN(total)}</strong> (IVA incluido).`
          : `Se registró tu solicitud de propuesta solar para <strong>${city}</strong>.`;

        feedback.innerHTML = `
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.6rem; border-bottom: 1px solid var(--border); padding-bottom: 0.45rem;">
            <strong class="mono-code" style="color: var(--gold-bright); font-size: 0.78rem;">
              <i class="fa-solid fa-circle-check" style="margin-right: 0.4rem;" aria-hidden="true"></i>Folio ${folio}
            </strong>
            <span style="font-size: 0.76rem; color: var(--grid-teal);">SolarK</span>
          </div>
          <p style="margin-bottom: 0.45rem;">Gracias, <strong>${name}</strong>. ${summaryLine}</p>
          <p style="color: var(--text-muted); font-size: 0.84rem;">
            Enviaremos los detalles técnicos a <strong>${email}</strong>.
          </p>
        `;
        feedback.classList.add('visible');
        showToast(`Solicitud registrada (${folio})`);
      });
    }
  });
})();