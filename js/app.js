/* ==========================================================================
   CONTROLADOR PRINCIPAL DE NAVEGACIÓN, CARRUSEL Y MODAL - BANCO HORIZONTE
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initCarousel();
  initSegmentSwitcher();
  initDynamicRouting();
  initLoginModal();
});

/* 1. Carrusel Hero */
function initCarousel() {
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".dot");
  const prevBtn = document.getElementById("prev-slide");
  const nextBtn = document.getElementById("next-slide");

  if (!slides.length) return;

  let currentIndex = 0;
  let intervalId = null;

  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, idx) => {
      slide.classList.toggle("active", idx === currentIndex);
    });
    dots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === currentIndex);
    });
  }

  function startAutoPlay() {
    stopAutoPlay();
    intervalId = setInterval(() => showSlide(currentIndex + 1), 6500);
  }

  function stopAutoPlay() {
    if (intervalId) clearInterval(intervalId);
  }

  prevBtn?.addEventListener("click", () => {
    showSlide(currentIndex - 1);
    startAutoPlay();
  });

  nextBtn?.addEventListener("click", () => {
    showSlide(currentIndex + 1);
    startAutoPlay();
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const target = parseInt(dot.dataset.slide, 10);
      showSlide(target);
      startAutoPlay();
    });
  });

  startAutoPlay();
}

/* 2. Selector de Segmento Superior */
function initSegmentSwitcher() {
  const segmentLinks = document.querySelectorAll(".segment-link");
  const ticker = document.getElementById("header-fx-ticker");

  const segmentMessages = {
    personal: "USD Compra: RD$ 59.85 | Venta: RD$ 60.45",
    empresarial: "Banca Empresarial: Líneas de Crédito y Nómina Corporativa",
    preferente: "Horizonte Preferente: Atención Exclusiva y Tasas VIP"
  };

  segmentLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      segmentLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");

      const seg = link.dataset.segment;
      if (ticker && segmentMessages[seg]) {
        ticker.textContent = segmentMessages[seg];
      }
    });
  });
}

/* 3. Enrutador de Contenido por Opción del Menú */
function initDynamicRouting() {
  const homeView = document.getElementById("home-view");
  const detailView = document.getElementById("detail-view");
  const detailContainer = document.getElementById("detail-dynamic-container");
  const breadcrumbCat = document.getElementById("breadcrumb-category");
  const breadcrumbTitle = document.getElementById("breadcrumb-title");
  const mobileToggle = document.getElementById("mobile-menu-toggle");

  function showHome(e) {
    if (e) e.preventDefault();
    detailView.classList.add("hidden");
    homeView.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderDetail(item) {
    if (!item) return;

    breadcrumbCat.textContent = item.category;
    breadcrumbTitle.textContent = item.title;

    const highlightsHTML = item.highlights
      .map(
        (h) => `
        <div class="highlight-pill">
          <span>${h.label}</span>
          <strong>${h.value}</strong>
        </div>`
      )
      .join("");

    const benefitsHTML = item.benefits.map((b) => `<li>✓ ${b}</li>`).join("");
    const requirementsHTML = item.requirements.map((r) => `<li>• ${r}</li>`).join("");

    detailContainer.innerHTML = `
      <div class="detail-layout">
        <article class="detail-main-card">
          <span class="product-tag">${item.category}</span>
          <h1>${item.title}</h1>
          <p class="detail-lead">${item.lead}</p>

          <div class="detail-highlights">
            ${highlightsHTML}
          </div>

          <div class="detail-section">
            <h3>Beneficios y Características Principales</h3>
            <ul class="detail-list">
              ${benefitsHTML}
            </ul>
          </div>

          <div class="detail-section">
            <h3>Requisitos de Solicitud</h3>
            <ul class="detail-list">
              ${requirementsHTML}
            </ul>
          </div>
        </article>

        <aside class="detail-form-card">
          <h3>Solicita este producto en línea</h3>
          <p style="font-size:0.9rem; color:var(--text-muted); margin-bottom:18px;">
            Completa tus datos y un oficial de negocios de Banco Horizonte te contactará en menos de 2 horas laborables.
          </p>
          <form id="product-request-form">
            <div class="form-group">
              <label for="req-name">Nombre Completo</label>
              <input type="text" id="req-name" placeholder="Ej. Ana María Pérez" required>
            </div>
            <div class="form-group">
              <label for="req-id">Cédula de Identidad</label>
              <input type="text" id="req-id" placeholder="001-0000000-0" required>
            </div>
            <div class="form-group">
              <label for="req-phone">Teléfono Móvil</label>
              <input type="tel" id="req-phone" placeholder="809-000-0000" required>
            </div>
            <div class="form-group">
              <label for="req-email">Correo Electrónico</label>
              <input type="email" id="req-email" placeholder="correo@ejemplo.com" required>
            </div>
            <div id="request-feedback" class="feedback-msg hidden"></div>
            <button type="submit" class="btn btn-primary btn-block">Enviar Solicitud</button>
          </form>
        </aside>
      </div>
    `;

    // Vincular envío del formulario de solicitud
    const reqForm = document.getElementById("product-request-form");
    const reqFeedback = document.getElementById("request-feedback");
    reqForm?.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const radicado = "BH-" + Math.floor(100000 + Math.random() * 900000);
      reqFeedback.textContent = `¡Solicitud recibida con éxito! Tu número de seguimiento es ${radicado}.`;
      reqFeedback.classList.remove("hidden");
      reqForm.reset();
    });

    homeView.classList.add("hidden");
    detailView.classList.remove("hidden");
    if (mobileToggle) mobileToggle.checked = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Delegación global para enlaces de productos y vistas institucionales
  document.addEventListener("click", (e) => {
    const productTrigger = e.target.closest("[data-product]");
    if (productTrigger) {
      e.preventDefault();
      const key = productTrigger.dataset.product;
      renderDetail(BANK_PRODUCTS[key]);
      return;
    }

    const viewTrigger = e.target.closest("[data-view]");
    if (viewTrigger) {
      e.preventDefault();
      const viewKey = viewTrigger.dataset.view;
      renderDetail(INSTITUTIONAL_VIEWS[viewKey]);
    }
  });

  document.getElementById("logo-home")?.addEventListener("click", showHome);
  document.getElementById("back-to-home")?.addEventListener("click", showHome);
}

/* 4. Modal TuBanco en Línea con Teclado Virtual Aleatorio */
function initLoginModal() {
  const modal = document.getElementById("login-modal");
  const openTriggers = [
    document.getElementById("open-login-modal"),
    document.getElementById("hero-login-trigger"),
    document.getElementById("footer-login-trigger")
  ];
  const closeBtn = document.getElementById("close-login-modal");
  const keypad = document.getElementById("virtual-keypad");
  const passInput = document.getElementById("banking-pass");
  const form = document.getElementById("online-banking-form");
  const feedback = document.getElementById("login-feedback");

  if (!modal || !keypad) return;

  function renderShuffledKeypad() {
    const digits = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
    for (let i = digits.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [digits[i], digits[j]] = [digits[j], digits[i]];
    }

    keypad.innerHTML = "";
    digits.forEach((d) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "keypad-btn";
      btn.textContent = d;
      btn.addEventListener("click", () => {
        if (passInput.value.length < 8) {
          passInput.value += d;
        }
      });
      keypad.appendChild(btn);
    });

    const clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.className = "keypad-btn";
    clearBtn.style.gridColumn = "span 2";
    clearBtn.textContent = "Borrar";
    clearBtn.addEventListener("click", () => {
      passInput.value = "";
    });
    keypad.appendChild(clearBtn);
  }

  function openModal(e) {
    if (e) e.preventDefault();
    passInput.value = "";
    feedback.classList.add("hidden");
    renderShuffledKeypad();
    modal.classList.remove("hidden");
  }

  function closeModal() {
    modal.classList.add("hidden");
  }

  openTriggers.forEach((btn) => btn?.addEventListener("click", openModal));
  closeBtn?.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (passInput.value.length < 4) {
      feedback.textContent = "Por favor ingresa al menos 4 dígitos usando el teclado de seguridad.";
      feedback.classList.remove("hidden");
      return;
    }
    feedback.textContent = "Validación correcta. Conectando con el entorno seguro de TuBanco en Línea...";
    feedback.classList.remove("hidden");
  });
}
