/**
 * Benjamin Ramon — Personal Website
 * Main JavaScript
 */

(function () {
  'use strict';

  // ---- DOM Elements ----
  const navbar = document.getElementById('mainNav');
  const navLinks = document.querySelectorAll('#mainNav .nav-link');
  const sections = document.querySelectorAll('section[id]');
  const contactForm = document.getElementById('contactForm');
  const currentYearEl = document.getElementById('currentYear');

  // ---- Set Current Year ----
  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }

  // ---- Navbar Scroll Effect ----
  function handleNavbarScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll);
  handleNavbarScroll();

  // ---- Active Nav Link on Scroll ----
  function setActiveNavLink() {
    const scrollPos = window.scrollY + 100;

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', setActiveNavLink);

  // ---- Close Mobile Nav on Link Click ----
  document.querySelectorAll('#mainNav a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function () {
      const collapse = document.getElementById('navbarNav');
      if (collapse && collapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(collapse);
        if (bsCollapse) {
          bsCollapse.hide();
        }
      }
    });
  });

  // ---- Scroll Reveal Animation ----
  const revealElements = document.querySelectorAll('.reveal');

  function revealOnScroll() {
    const windowHeight = window.innerHeight;

    revealElements.forEach(function (el) {
      const top = el.getBoundingClientRect().top;
      if (top < windowHeight - 80) {
        el.classList.add('visible');
      }
    });
  }

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();

  // ---- Animated Counter ----
  const statNumbers = document.querySelectorAll('.stat-number');
  let countersStarted = false;

  function animateCounters() {
    if (countersStarted) return;

    const aboutSection = document.getElementById('about');
    if (!aboutSection) return;

    const rect = aboutSection.getBoundingClientRect();
    if (rect.top >= window.innerHeight || rect.bottom <= 0) return;

    countersStarted = true;

    statNumbers.forEach(function (counter) {
      const target = parseInt(counter.getAttribute('data-target'), 10);
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;

      function updateCounter() {
        current += step;
        if (current < target) {
          counter.textContent = Math.floor(current);
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target;
        }
      }

      updateCounter();
    });
  }

  window.addEventListener('scroll', animateCounters);

  // ---- Skill Bar Animation ----
  const skillFills = document.querySelectorAll('.skill-fill');
  let skillsAnimated = false;

  function animateSkillBars() {
    if (skillsAnimated) return;

    const expertiseSection = document.getElementById('expertise');
    if (!expertiseSection) return;

    const rect = expertiseSection.getBoundingClientRect();
    if (rect.top >= window.innerHeight || rect.bottom <= 0) return;

    skillsAnimated = true;

    skillFills.forEach(function (fill, index) {
      const width = fill.getAttribute('data-width');
      setTimeout(function () {
        fill.style.width = width + '%';
      }, index * 100);
    });
  }

  window.addEventListener('scroll', animateSkillBars);

  // ---- Contact Form Validation & Submit ----
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const inputs = contactForm.querySelectorAll('[required]');
      let isValid = true;

      inputs.forEach(function (input) {
        if (!input.value.trim()) {
          input.classList.add('is-invalid');
          isValid = false;
        } else if (input.type === 'email' && !isValidEmail(input.value)) {
          input.classList.add('is-invalid');
          isValid = false;
        } else {
          input.classList.remove('is-invalid');
        }
      });

      if (!isValid) return;

      const submitBtn = contactForm.querySelector('[type="submit"]');
      const btnText = submitBtn.querySelector('.btn-text');
      const btnLoading = submitBtn.querySelector('.btn-loading');
      const formSuccess = document.getElementById('formSuccess');

      submitBtn.disabled = true;
      btnText.classList.add('d-none');
      btnLoading.classList.remove('d-none');

      // Simulate form submission (replace with actual backend/API call)
      setTimeout(function () {
        submitBtn.disabled = false;
        btnText.classList.remove('d-none');
        btnLoading.classList.add('d-none');
        formSuccess.classList.remove('d-none');
        contactForm.reset();

        setTimeout(function () {
          formSuccess.classList.add('d-none');
        }, 5000);
      }, 1500);
    });

    // Clear validation on input
    contactForm.querySelectorAll('.form-control').forEach(function (input) {
      input.addEventListener('input', function () {
        input.classList.remove('is-invalid');
      });
    });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // ---- Smooth Scroll for Anchor Links ----
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

})();
