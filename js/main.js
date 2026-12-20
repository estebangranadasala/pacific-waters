/**
 * Pacific Waters O.P. S.A.S. — Interactive Behaviors
 * Configurar WHATSAPP_OFFICIAL_NUMBER (ej. "573001234567") cuando Pacific Waters confirme la línea oficial.
 */
const WHATSAPP_OFFICIAL_NUMBER = '573243315015';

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

  // Close mobile nav when clicking an anchor link inside it
  if (mobileNav) {
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // Close mobile nav on escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav && mobileNav.classList.contains('open')) {
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  // --- 2. WhatsApp Links Configuration ---
  const whatsappLinks = document.querySelectorAll('[data-whatsapp-link]');
  if (WHATSAPP_OFFICIAL_NUMBER.trim() !== '') {
    const cleanNumber = WHATSAPP_OFFICIAL_NUMBER.replace(/[^0-9]/g, '');
    const msg = encodeURIComponent('Hola Pacific Waters, deseo solicitar información sobre soluciones de agua.');
    const waUrl = `https://wa.me/${cleanNumber}?text=${msg}`;
    whatsappLinks.forEach((el) => {
      el.setAttribute('href', waUrl);
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    });
    const statusText = document.getElementById('whatsappStatusText');
    if (statusText) {
      statusText.textContent = cleanNumber.startsWith('57') && cleanNumber.length === 12
        ? `+57 ${cleanNumber.slice(2, 5)} ${cleanNumber.slice(5, 8)} ${cleanNumber.slice(8)}`
        : `+${cleanNumber}`;
    }
  }

  // --- 3. Hero Slider (Inicio) ---
  const heroSlides = document.querySelectorAll('.hero-slide');
  const heroIndicators = document.querySelectorAll('.hero-indicator-btn');
  const heroCaption = document.getElementById('heroCaption');

  if (heroSlides.length > 0) {
    const captions = [
      '01 / 03 · Soluciones integrales del recurso hídrico',
      '02 / 03 · Almacenamiento, redes e infraestructura de agua',
      '03 / 03 · Suministro de agua potable a motonaves'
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

    goToSlide(0);
    startAutoSlide();
  }

  // --- 4. Accordions / Expandables ---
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

  // --- 5. Preselect service on contacto.html via ?servicio=... ---
  const selectServicio = document.getElementById('servicio');
  if (selectServicio && window.location.search) {
    const params = new URLSearchParams(window.location.search);
    const requestedService = params.get('servicio');
    if (requestedService) {
      Array.from(selectServicio.options).forEach((opt) => {
        if (opt.value.toLowerCase() === requestedService.toLowerCase()) {
          selectServicio.value = opt.value;
        }
      });
    }
  }

  // --- 6. Contact Form Handler (contacto.html) ---
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const submitBtn = document.getElementById('contactSubmitBtn');
    const statusMsg = document.getElementById('formStatusMessage');
    const originalBtnHTML = submitBtn ? submitBtn.innerHTML : '';

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (statusMsg) {
        statusMsg.style.display = 'none';
      }

      const formData = new FormData(contactForm);
      if (formData.get('_honey')) {
        return;
      }

      const dataObj = {};
      formData.forEach((value, key) => { dataObj[key] = value; });

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';
        submitBtn.textContent = 'Enviando solicitud...';
      }

      const payload = {
        'Tipo de solicitante': dataObj.tipoCliente || '',
        'Nombre o razón social': dataObj.nombre || '',
        'Correo electrónico': dataObj.email || '',
        'Teléfono de contacto': dataObj.telefono || '',
        'Tipo de necesidad': dataObj.servicio || '',
        'Descripción del requerimiento': dataObj.descripcion || '',
        'Autorización de datos': 'Aceptada',
        _subject: `Nueva cotización (${dataObj.servicio || 'Consulta'}) — ${dataObj.nombre || 'Cliente'}`,
        _replyto: dataObj.email || '',
        _template: 'table',
        _captcha: 'false'
      };

      try {
        const response = await fetch('https://formsubmit.co/ajax/comercialpacificwateropsas@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        const result = await response.json().catch(() => ({}));
        if (!response.ok || (result.success !== 'true' && result.success !== true)) {
          throw new Error(result.message || 'No se pudo enviar el formulario.');
        }

        sessionStorage.setItem('pacific_contact_submission', JSON.stringify(dataObj));
        window.location.href = 'confirmacion.html';
      } catch (err) {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.style.opacity = '1';
          submitBtn.innerHTML = originalBtnHTML;
        }
        if (statusMsg) {
          statusMsg.style.display = 'block';
          statusMsg.style.backgroundColor = '#FEF2F2';
          statusMsg.style.border = '1px solid #FCA5A5';
          statusMsg.style.color = '#991B1B';
          statusMsg.textContent = window.location.protocol === 'file:'
            ? 'Para enviar correos, el sitio debe abrirse desde la web (por ejemplo en GitHub Pages) y no como archivo local.'
            : 'Ocurrió un inconveniente al enviar su solicitud. Por favor intente nuevamente en unos segundos.';
        }
      }
    });
  }

  // --- 7. Confirmation Page Data Display (confirmacion.html) ---
  const submissionData = sessionStorage.getItem('pacific_contact_submission');
  const serviceChip = document.getElementById('confirmServiceChip');
  const clientTypeChip = document.getElementById('confirmClientTypeChip');
  if (submissionData) {
    try {
      const parsed = JSON.parse(submissionData);
      if (serviceChip && parsed.servicio) {
        serviceChip.textContent = parsed.servicio;
      }
      if (clientTypeChip && parsed.tipoCliente) {
        clientTypeChip.textContent = parsed.tipoCliente;
      }
    } catch (err) {
      console.warn('Could not parse submission data', err);
    }
  }

  // --- 8. Real-time Contact Summary preview (contacto.html) ---
  const inputNombre = document.getElementById('nombre');
  const inputEmail = document.getElementById('email');
  const inputTelefono = document.getElementById('telefono');
  const selectTipoCliente = document.getElementById('tipoCliente');

  const liveBox = document.getElementById('liveClientBox');
  const liveName = document.getElementById('liveClientName');
  const liveDetails = document.getElementById('liveClientDetails');

  function updateLiveContact() {
    if (!liveBox) return;
    const nameVal = inputNombre ? inputNombre.value.trim() : '';
    const emailVal = inputEmail ? inputEmail.value.trim() : '';
    const telVal = inputTelefono ? inputTelefono.value.trim() : '';
    const srvVal = selectServicio && selectServicio.value ? selectServicio.value : '';
    const tipoVal = selectTipoCliente && selectTipoCliente.value ? selectTipoCliente.value : '';

    if (nameVal || srvVal || tipoVal || emailVal || telVal) {
      liveBox.style.display = 'block';
      liveName.textContent = nameVal || 'Solicitante en registro';
      const details = [];
      if (tipoVal) details.push(tipoVal);
      if (srvVal) details.push(srvVal);
      if (telVal) details.push(telVal);
      liveDetails.textContent = details.join(' · ');
    } else {
      liveBox.style.display = 'none';
    }
  }

  [inputNombre, inputEmail, inputTelefono, selectServicio, selectTipoCliente].forEach((el) => {
    if (el) {
      el.addEventListener('input', updateLiveContact);
      el.addEventListener('change', updateLiveContact);
    }
  });
  updateLiveContact();

  // --- 9. Sticky Header Scroll Effect ---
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
