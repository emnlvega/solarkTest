function renderQuotePageItems() {
  const container = document.getElementById('quotePageItemsContainer');
  if (!container) return;
  const { subtotal, iva, total } = getCartTotals();

  if (state.cart.size === 0) {
    container.innerHTML = `
      <div style="border-top: 1px solid var(--border); padding: 1rem 0; color: var(--text-muted); font-size: 0.88rem;">
        No hay partidas agregadas. Puedes enviar tu solicitud directa o seleccionar equipos y servicios.
      </div>
    `;
  } else {
    container.innerHTML = Array.from(state.cart.values()).map(item => `
      <div class="cart-item-row">
        <div class="cart-item-top">
          <div>
            <span class="mono-code" style="font-size: 0.72rem; color: var(--gold);">${item.sku}</span>
            <div style="font-weight: 600; font-size: 0.92rem;">${item.name}</div>
          </div>
          <span style="color: var(--gold-bright); font-weight: 600;">${formatMXN(item.price * item.qty)}</span>
        </div>
        <div class="cart-item-controls">
          <div class="qty-stepper">
            <button type="button" data-qpage-sku="${item.sku}" data-delta="-1" aria-label="Disminuir cantidad">-</button>
            <span>${item.qty}</span>
            <button type="button" data-qpage-sku="${item.sku}" data-delta="1" aria-label="Aumentar cantidad">+</button>
          </div>
          <span style="font-size: 0.78rem; color: var(--text-muted);">P.U. ${formatMXN(item.price)}</span>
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
  registerPage('cotizar', {
    render() {
      return `
        <section class="section">
          <div class="container">
            <div class="section-header">
              <div>
                <h2 class="section-title">Expediente técnico y propuesta</h2>
              </div>
              <p class="section-desc">
                Revisa tus equipos, servicios, pólizas o cálculos CFE seleccionados y envía tus datos para emitir la cotización.
              </p>
            </div>

            <div class="simulator-layout">
              <div class="calc-panel">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem; flex-wrap: wrap; gap: 0.75rem;">
                  <h3 class="card-title-md">Partidas seleccionadas</h3>
                  <a href="#productos" data-route="productos" class="btn-secondary btn-compact">
                    <span>Agregar equipos</span>
                  </a>
                </div>

                <div id="quotePageItemsContainer" style="display: flex; flex-direction: column; gap: 0.8rem; margin-bottom: 1.35rem;"></div>

                <div style="border-top: 1px solid var(--border); padding-top: 0.9rem;">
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

              <div class="quote-panel">
                <h3 class="card-title-md" style="margin-bottom: 1.15rem;">Enviar solicitud</h3>

                <form id="quoteForm">
                  <div class="form-field">
                    <label for="clientName">Nombre completo o empresa</label>
                    <input type="text" id="clientName" class="form-input" placeholder="Ej. Carlos Navarro" required>
                  </div>

                  <div class="form-field">
                    <label for="clientEmail">Correo electrónico</label>
                    <input type="email" id="clientEmail" class="form-input" placeholder="contacto@solark.mx" required>
                  </div>

                  <div class="form-field">
                    <label for="clientPhone">Teléfono / WhatsApp</label>
                    <input type="tel" id="clientPhone" class="form-input" placeholder="+52 (664) 000 0000" required>
                  </div>

                  <div class="form-field">
                    <label for="clientCity">Ciudad y estado</label>
                    <input type="text" id="clientCity" class="form-input" placeholder="Ej. Tijuana, B.C." required>
                  </div>

                  <div class="form-field">
                    <label for="clientNotes">Notas del proyecto o cubierta</label>
                    <input type="text" id="clientNotes" class="form-input" placeholder="Tipo de techo, consumo o servicio requerido">
                  </div>

                  <button type="submit" class="btn-primary btn-block" style="padding: 0.92rem;">
                    <span>Solicitar cotización formal</span>
                  </button>
                </form>

                <div class="proposal-dossier" id="quoteFeedback" role="status"></div>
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
