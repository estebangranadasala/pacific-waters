/**
 * Pacific Waters O.P S.A.S. — Interactive Behaviors
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Mobile Menu Toggle ---
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileNav = document.getElementById('mobileNav');
  const mobileClose = document.getElementById('mobileClose');

  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', () => {
      mobileNav.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }

  if (mobileClose && mobileNav) {
    mobileClose.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  }

  // Close mobile nav on escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav && mobileNav.classList.contains('open')) {
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  // --- 2. Hero Slider (Inicio) ---
  const heroSlides = document.querySelectorAll('.hero-slide');
  const heroIndicators = document.querySelectorAll('.hero-indicator-btn');
  const heroCaption = document.getElementById('heroCaption');

  if (heroSlides.length > 0) {
    const captions = [
      '01 / 03 · Bahía de Buenaventura',
      '02 / 03 · Atención a la motonave en muelle',
      '03 / 03 · Operación portuaria'
    ];

    let currentSlide = 0;
    let slideInterval;

    function goToSlide(index) {
      heroSlides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
      });

      heroIndicators.forEach((btn, i) => {
        btn.classList.toggle('active', i === index);
        const bar = btn.querySelector('.indicator-bar');
        if (bar) {
          if (i === index) {
            bar.style.width = '56px';
            bar.style.backgroundColor = 'var(--ambar-boya)';
            bar.style.opacity = '1';
          } else {
            bar.style.width = '28px';
            bar.style.backgroundColor = '#FFFFFF';
            bar.style.opacity = '0.45';
          }
        }
      });

      if (heroCaption && captions[index]) {
        heroCaption.textContent = captions[index];
      }
      currentSlide = index;
    }

    function nextSlide() {
      const next = (currentSlide + 1) % heroSlides.length;
      goToSlide(next);
    }

    function startAutoSlide() {
      slideInterval = setInterval(nextSlide, 3000);
    }

    function resetAutoSlide() {
      clearInterval(slideInterval);
      startAutoSlide();
    }

    heroIndicators.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        goToSlide(idx);
        resetAutoSlide();
      });
    });

    // Initialize first slide & timer
    goToSlide(0);
    startAutoSlide();
  }

  // --- 3. Accordions / Expandables (Nosotros & Certificaciones) ---
  const toggleButtons = document.querySelectorAll('[data-toggle-target]');
  toggleButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = btn.getAttribute('data-toggle-target');
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        const isHidden = targetEl.style.display === 'none' || !targetEl.style.display;
        targetEl.style.display = isHidden ? 'block' : 'none';
        btn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
        const arrow = btn.querySelector('.chevron-arrow');
        if (arrow) {
          arrow.style.transform = isHidden ? 'rotate(180deg)' : 'rotate(0deg)';
        }
      }
    });
  });

  // --- 4. Contact Form Handler (contacto.html) ---
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // Simple client-side simulation & redirect to confirmacion.html
      const formData = new FormData(contactForm);
      const dataObj = {};
      formData.forEach((value, key) => { dataObj[key] = value; });
      sessionStorage.setItem('pacific_contact_submission', JSON.stringify(dataObj));
      window.location.href = 'confirmacion.html';
    });
  }

  // --- 5. Confirmation Page Data Display (confirmacion.html) ---
  const submissionData = sessionStorage.getItem('pacific_contact_submission');
  const serviceChip = document.getElementById('confirmServiceChip');
  if (submissionData && serviceChip) {
    try {
      const parsed = JSON.parse(submissionData);
      if (parsed.servicio) {
        serviceChip.textContent = parsed.servicio;
      }
    } catch (err) {
      console.warn('Could not parse submission data', err);
    }
  }

  // --- 6. Real-time Contact Direct preview (contacto.html) ---
  const inputNombre = document.getElementById('nombre');
  const inputEmpresa = document.getElementById('empresa');
  const inputEmail = document.getElementById('email');
  const inputTelefono = document.getElementById('telefono');
  const selectServicio = document.getElementById('servicio');
  const selectTipoCliente = document.getElementById('tipoCliente');

  const liveBox = document.getElementById('liveClientBox');
  const liveName = document.getElementById('liveClientName');
  const liveDetails = document.getElementById('liveClientDetails');
  const liveTelefono = document.getElementById('liveTelefono');
  const liveCorreo = document.getElementById('liveCorreo');

  function updateLiveContact() {
    if (!liveBox) return;
    const nameVal = inputNombre ? inputNombre.value.trim() : '';
    const empVal = inputEmpresa ? inputEmpresa.value.trim() : '';
    const emailVal = inputEmail ? inputEmail.value.trim() : '';
    const telVal = inputTelefono ? inputTelefono.value.trim() : '';
    const srvVal = selectServicio && selectServicio.value ? selectServicio.value : '';
    const tipoVal = selectTipoCliente && selectTipoCliente.value ? selectTipoCliente.value : '';

    if (nameVal || empVal || srvVal || tipoVal) {
      liveBox.style.display = 'block';
      let title = nameVal;
      if (empVal) title = title ? `${title} · ${empVal}` : empVal;
      liveName.textContent = title;
      const details = [];
      if (tipoVal) details.push(tipoVal);
      if (srvVal) details.push(srvVal);
      liveDetails.textContent = details.join(' · ');
    } else {
      liveBox.style.display = 'none';
    }

    if (liveTelefono) {
      liveTelefono.textContent = telVal || 'Por confirmar';
    }
    if (liveCorreo) {
      liveCorreo.textContent = emailVal || 'Por confirmar';
    }
  }

  [inputNombre, inputEmpresa, inputEmail, inputTelefono, selectServicio, selectTipoCliente].forEach(el => {
    if (el) {
      el.addEventListener('input', updateLiveContact);
      el.addEventListener('change', updateLiveContact);
    }
  });

  // --- Sticky Header Scroll Effect ---
  const siteHeader = document.querySelector('.site-header');
  if (siteHeader) {
    const handleHeaderScroll = () => {
      if (window.scrollY > 20) {
        siteHeader.classList.add('scrolled');
      } else {
        siteHeader.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
    handleHeaderScroll();
  }

});
