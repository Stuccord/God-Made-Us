/* ==========================================================================
   GOD MADE US — Shared JavaScript (main.js)
   Handles: Navbar, Mobile Menu, Scroll Animations, Countdown,
            FAQ Accordion, Form Validation, Back-to-Top
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* -----------------------------------------------------------------------
     1. Navbar — scroll solidify + active link highlighting
  ----------------------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const backTop = document.getElementById('back-top');

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
      if (backTop) backTop.classList.toggle('show', window.scrollY > 500);
    }, { passive: true });
  }

  // Active nav link based on current page filename
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    if (link.classList.contains('btn')) return; // skip CTA buttons
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* -----------------------------------------------------------------------
     2. Mobile hamburger menu
  ----------------------------------------------------------------------- */
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', (e) => {
      e.stopPropagation(); // prevent outside-click handler from firing immediately
      const isOpen = hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target) && !mobileMenu.contains(e.target)) {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  /* -----------------------------------------------------------------------
     3. Scroll Reveal — Intersection Observer
  ----------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-scale');
  if (revealEls.length) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => revealObserver.observe(el));
  }

  /* -----------------------------------------------------------------------
     4. Back to Top button
  ----------------------------------------------------------------------- */
  if (backTop) {
    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* -----------------------------------------------------------------------
     5. Countdown Timer (targets data-date attribute on #countdown)
  ----------------------------------------------------------------------- */
  const cdEl = document.getElementById('countdown');
  if (cdEl) {
    const target = new Date(cdEl.dataset.date).getTime();
    const dEl = document.getElementById('cd-days');
    const hEl = document.getElementById('cd-hours');
    const mEl = document.getElementById('cd-mins');
    const sEl = document.getElementById('cd-secs');

    const pad = n => String(n).padStart(2, '0');

    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        [dEl, hEl, mEl, sEl].forEach(el => { if (el) el.textContent = '00'; });
        clearInterval(timer);
        return;
      }
      if (dEl) dEl.textContent = pad(Math.floor(diff / 86400000));
      if (hEl) hEl.textContent = pad(Math.floor((diff % 86400000) / 3600000));
      if (mEl) mEl.textContent = pad(Math.floor((diff % 3600000) / 60000));
      if (sEl) sEl.textContent = pad(Math.floor((diff % 60000) / 1000));
    };

    tick();
    const timer = setInterval(tick, 1000);
  }

  /* Young Fella countdown — targets June 26 2026 */
  (function () {
    const target = new Date('2026-06-26T00:00:00').getTime();
    const yfD = document.getElementById('yf-days');
    const yfH = document.getElementById('yf-hours');
    const yfM = document.getElementById('yf-mins');
    const yfS = document.getElementById('yf-secs');
    if (!yfD) return;
    const pad = n => String(Math.max(0, n)).padStart(2, '0');
    let yfTimer;
    const yfTick = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        yfD.textContent = yfH.textContent = yfM.textContent = yfS.textContent = '00';
        clearInterval(yfTimer); return;
      }
      yfD.textContent = pad(Math.floor(diff / 86400000));
      yfH.textContent = pad(Math.floor((diff % 86400000) / 3600000));
      yfM.textContent = pad(Math.floor((diff % 3600000) / 60000));
      yfS.textContent = pad(Math.floor((diff % 60000) / 1000));
    };
    yfTick(); /* run immediately so numbers show on first paint */
    yfTimer = setInterval(yfTick, 1000);
  })();

  /* -----------------------------------------------------------------------
     6. FAQ Accordion
  ----------------------------------------------------------------------- */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const wasOpen = item.classList.contains('open');

      // Close all first
      document.querySelectorAll('.faq-item.open').forEach(openItem => {
        openItem.classList.remove('open');
      });

      // Toggle current
      if (!wasOpen) item.classList.add('open');
    });
  });

  /* -----------------------------------------------------------------------
     7. Registration Form Validation
  ----------------------------------------------------------------------- */
  const regForm = document.getElementById('reg-form');
  if (regForm) {
    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const setError = (id, msg) => {
      const grp = document.getElementById(id)?.closest('.form-group');
      if (!grp) return;
      grp.classList.add('has-error');
      grp.classList.remove('has-success');
      const errEl = grp.querySelector('.form-error');
      if (errEl) errEl.textContent = msg;
    };

    const setSuccess = (id) => {
      const grp = document.getElementById(id)?.closest('.form-group');
      if (!grp) return;
      grp.classList.remove('has-error');
      grp.classList.add('has-success');
    };

    const clearState = (id) => {
      const grp = document.getElementById(id)?.closest('.form-group');
      if (!grp) return;
      grp.classList.remove('has-error', 'has-success');
    };

    const validate = () => {
      let ok = true;

      // Full Name
      const name = document.getElementById('reg-name');
      if (!name.value.trim()) { setError('reg-name', 'Full name is required.'); ok = false; }
      else setSuccess('reg-name');

      // Email
      const email = document.getElementById('reg-email');
      if (!email.value.trim()) { setError('reg-email', 'Email address is required.'); ok = false; }
      else if (!emailRx.test(email.value.trim())) { setError('reg-email', 'Please enter a valid email.'); ok = false; }
      else setSuccess('reg-email');

      // Phone
      const phone = document.getElementById('reg-phone');
      if (!phone.value.trim()) { setError('reg-phone', 'Phone number is required.'); ok = false; }
      else setSuccess('reg-phone');

      // City
      const city = document.getElementById('reg-city');
      if (!city.value.trim()) { setError('reg-city', 'City / location is required.'); ok = false; }
      else setSuccess('reg-city');

      // Ticket Type
      const ticket = document.getElementById('reg-ticket');
      if (!ticket.value) { setError('reg-ticket', 'Please select a ticket type.'); ok = false; }
      else setSuccess('reg-ticket');

      // How did you hear
      const hear = document.getElementById('reg-hear');
      if (!hear.value) { setError('reg-hear', 'Please select an option.'); ok = false; }
      else setSuccess('reg-hear');

      return ok;
    };

    // Live validation on blur
    regForm.querySelectorAll('.form-control').forEach(input => {
      input.addEventListener('blur', () => { if (regForm.dataset.touched) validate(); });
    });

    regForm.addEventListener('submit', e => {
      e.preventDefault();
      regForm.dataset.touched = '1';
      if (!validate()) return;

      const submitBtn = regForm.querySelector('[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';

      setTimeout(() => {
        const name  = document.getElementById('reg-name').value.trim();
        const ref   = 'GMU-' + Math.random().toString(36).slice(2, 8).toUpperCase();

        document.getElementById('reg-form-wrap').style.display  = 'none';
        const successBox = document.getElementById('reg-success');
        successBox.classList.add('show');
        document.getElementById('success-name').textContent = name;
        document.getElementById('success-ref').textContent  = ref;
      }, 1400);
    });
  }

  /* -----------------------------------------------------------------------
     8. Contact Form Validation
  ----------------------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const setErr = (id, msg) => {
      const grp = document.getElementById(id)?.closest('.form-group');
      if (!grp) return;
      grp.classList.add('has-error');
      grp.classList.remove('has-success');
      const errEl = grp.querySelector('.form-error');
      if (errEl) errEl.textContent = msg;
    };
    const setSuc = (id) => {
      const grp = document.getElementById(id)?.closest('.form-group');
      if (!grp) return;
      grp.classList.remove('has-error');
      grp.classList.add('has-success');
    };

    const validateContact = () => {
      let ok = true;

      const cName = document.getElementById('c-name');
      if (!cName.value.trim()) { setErr('c-name', 'Name is required.'); ok = false; }
      else setSuc('c-name');

      const cEmail = document.getElementById('c-email');
      if (!cEmail.value.trim()) { setErr('c-email', 'Email is required.'); ok = false; }
      else if (!emailRx.test(cEmail.value.trim())) { setErr('c-email', 'Invalid email format.'); ok = false; }
      else setSuc('c-email');

      const cSubject = document.getElementById('c-subject');
      if (!cSubject.value) { setErr('c-subject', 'Please select a subject.'); ok = false; }
      else setSuc('c-subject');

      const cMsg = document.getElementById('c-message');
      if (!cMsg.value.trim() || cMsg.value.trim().length < 15) { setErr('c-message', 'Please enter at least 15 characters.'); ok = false; }
      else setSuc('c-message');

      return ok;
    };

    contactForm.querySelectorAll('.form-control').forEach(input => {
      input.addEventListener('blur', () => { if (contactForm.dataset.touched) validateContact(); });
    });

    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      contactForm.dataset.touched = '1';
      if (!validateContact()) return;

      const submitBtn = contactForm.querySelector('[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

      setTimeout(() => {
        document.getElementById('contact-form-wrap').style.display  = 'none';
        const hdr = document.getElementById('contact-form-header');
        if (hdr) hdr.style.display = 'none';
        document.getElementById('contact-success').classList.add('show');
      }, 1400);
    });
  }

  /* -----------------------------------------------------------------------
     9. Young Fella Registration Modal Dialog
  ----------------------------------------------------------------------- */
  const yfModal = document.getElementById('yf-modal');
  if (yfModal) {
    const yfForm = document.getElementById('yf-form');
    const yfFormWrap = document.getElementById('yf-form-wrap');
    const yfSuccess = document.getElementById('yf-success');
    const yfCloseBtn = document.getElementById('yf-modal-close');
    const yfSuccessCloseBtn = document.getElementById('yf-success-close');

    const showModal = () => {
      yfModal.classList.add('show');
      document.body.style.overflow = 'hidden';
    };

    const hideModal = () => {
      yfModal.classList.remove('show');
      document.body.style.overflow = '';
    };

    // Auto-trigger on first load with a delay
    const hasDismissed = localStorage.getItem('gmu_yf_dismissed');
    const hasRegistered = localStorage.getItem('gmu_yf_registered');

    if (!hasDismissed && !hasRegistered) {
      setTimeout(showModal, 2500); // 2.5s delay for pleasant entrance
    }

    // Dismiss options
    yfCloseBtn.addEventListener('click', () => {
      hideModal();
      localStorage.setItem('gmu_yf_dismissed', 'true');
    });

    yfSuccessCloseBtn.addEventListener('click', () => {
      hideModal();
    });

    // Close on overlay background click
    yfModal.addEventListener('click', (e) => {
      if (e.target === yfModal) {
        hideModal();
        localStorage.setItem('gmu_yf_dismissed', 'true');
      }
    });

    // Validation
    const setYfError = (id, msg) => {
      const input = document.getElementById(id);
      const grp = input?.closest('.form-group');
      if (!grp) return;
      grp.classList.add('has-error');
      grp.classList.remove('has-success');
      const errEl = grp.querySelector('.form-error');
      if (errEl) errEl.textContent = msg;
    };

    const setYfSuccess = (id) => {
      const input = document.getElementById(id);
      const grp = input?.closest('.form-group');
      if (!grp) return;
      grp.classList.remove('has-error');
      grp.classList.add('has-success');
    };

    const validateYfForm = () => {
      let ok = true;
      const name = document.getElementById('yf-name');
      const phone = document.getElementById('yf-phone');
      const city = document.getElementById('yf-city');

      if (!name.value.trim()) { setYfError('yf-name', 'Full name is required.'); ok = false; }
      else setYfSuccess('yf-name');

      if (!phone.value.trim()) { setYfError('yf-phone', 'WhatsApp number is required.'); ok = false; }
      else setYfSuccess('yf-phone');

      if (!city.value.trim()) { setYfError('yf-city', 'City / Town is required.'); ok = false; }
      else setYfSuccess('yf-city');

      return ok;
    };

    // Live validation on blur
    yfForm.querySelectorAll('.form-control').forEach(input => {
      input.addEventListener('blur', () => { if (yfForm.dataset.touched) validateYfForm(); });
    });

    // Submit handler
    yfForm.addEventListener('submit', (e) => {
      e.preventDefault();
      yfForm.dataset.touched = '1';
      if (!validateYfForm()) return;

      const submitBtn = yfForm.querySelector('[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Registering...';

      setTimeout(() => {
        yfFormWrap.style.display = 'none';
        yfSuccess.style.display = 'block';
        localStorage.setItem('gmu_yf_registered', 'true');
      }, 1400);
    });
  }

});
