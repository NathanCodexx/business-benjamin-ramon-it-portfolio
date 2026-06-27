/**
 * Meeting scheduler — Calendly embed + email fallback
 */
(function () {
  'use strict';

  if (typeof SiteConfig === 'undefined') return;

  const scheduling = SiteConfig.scheduling;
  const widgetContainer = document.getElementById('schedulingWidget');
  const fallbackContainer = document.getElementById('schedulingFallback');
  const fallbackForm = document.getElementById('meetingRequestForm');
  const meetingTypeSelect = document.getElementById('meetingType');
  const scheduleStatus = document.getElementById('scheduleStatus');

  function isCalendlyConfigured() {
    return Boolean(
      scheduling &&
      scheduling.provider === 'calendly' &&
      scheduling.calendlyUrl &&
      scheduling.calendlyUrl.startsWith('https://calendly.com/')
    );
  }

  function loadCalendlyAssets(callback) {
    if (window.Calendly) {
      callback();
      return;
    }

    if (!document.querySelector('link[data-calendly-css]')) {
      const link = document.createElement('link');
      link.href = 'https://assets.calendly.com/assets/external/widget.css';
      link.rel = 'stylesheet';
      link.setAttribute('data-calendly-css', 'true');
      document.head.appendChild(link);
    }

    const existingScript = document.querySelector('script[data-calendly-js]');
    if (existingScript) {
      existingScript.addEventListener('load', callback);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    script.setAttribute('data-calendly-js', 'true');
    script.onload = callback;
    document.body.appendChild(script);
  }

  function initCalendlyWidget() {
    if (!widgetContainer) return;

    widgetContainer.innerHTML =
      '<div class="calendly-inline-widget schedule-calendly" data-url="' +
      scheduling.calendlyUrl +
      '" style="min-width: 100%; height: ' +
      (scheduling.widgetHeight || 700) +
      'px;"></div>';

    loadCalendlyAssets(function () {
      if (window.Calendly && window.Calendly.initInlineWidget) {
        window.Calendly.initInlineWidget({
          url: scheduling.calendlyUrl,
          parentElement: widgetContainer.querySelector('.calendly-inline-widget'),
          prefill: {},
          utm: {}
        });
      }
    });

    if (fallbackContainer) {
      fallbackContainer.classList.add('d-none');
    }

    if (scheduleStatus) {
      scheduleStatus.textContent = 'Select a date and time that works for you.';
      scheduleStatus.classList.remove('text-muted');
      scheduleStatus.classList.add('text-primary');
    }
  }

  function populateMeetingTypes() {
    if (!meetingTypeSelect || !SiteConfig.meetingTypes) return;

    SiteConfig.meetingTypes.forEach(function (type) {
      const option = document.createElement('option');
      option.value = type.emailSubject;
      option.textContent = type.title + ' (' + type.duration + ')';
      meetingTypeSelect.appendChild(option);
    });
  }

  function initMeetingTypeCards() {
    const cards = document.querySelectorAll('[data-meeting-type]');

    cards.forEach(function (card) {
      card.addEventListener('click', function () {
        const typeId = card.getAttribute('data-meeting-type');
        const meetingType = SiteConfig.meetingTypes.find(function (t) {
          return t.id === typeId;
        });

        cards.forEach(function (c) {
          c.classList.remove('active');
        });
        card.classList.add('active');

        if (isCalendlyConfigured()) {
          const scheduleSection = document.getElementById('schedule');
          if (scheduleSection) {
            scheduleSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        } else if (meetingType && meetingTypeSelect) {
          meetingTypeSelect.value = meetingType.emailSubject;
          if (fallbackContainer) {
            fallbackContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        }
      });
    });
  }

  function initFallbackForm() {
    populateMeetingTypes();

    if (!fallbackForm) return;

    fallbackForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('meetingName').value.trim();
      const email = document.getElementById('meetingEmail').value.trim();
      const subject = meetingTypeSelect.value;
      const date = document.getElementById('meetingDate').value;
      const time = document.getElementById('meetingTime').value;
      const message = document.getElementById('meetingMessage').value.trim();
      const inputs = fallbackForm.querySelectorAll('[required]');
      let isValid = true;

      inputs.forEach(function (input) {
        if (!input.value.trim()) {
          input.classList.add('is-invalid');
          isValid = false;
        } else {
          input.classList.remove('is-invalid');
        }
      });

      if (!isValid) return;

      const bodyText =
        'Hello ' +
        SiteConfig.consultant.name +
        ',\n\n' +
        'I would like to schedule a meeting.\n\n' +
        'Name: ' +
        name +
        '\n' +
        'Email: ' +
        email +
        '\n' +
        'Preferred Date: ' +
        date +
        '\n' +
        'Preferred Time: ' +
        time +
        ' (GMT)\n\n' +
        'Additional Details:\n' +
        message;

      window.location.href =
        'mailto:' +
        SiteConfig.consultant.email +
        '?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(bodyText);
    });

    fallbackForm.querySelectorAll('.form-control, .form-select').forEach(function (input) {
      input.addEventListener('input', function () {
        input.classList.remove('is-invalid');
      });
      input.addEventListener('change', function () {
        input.classList.remove('is-invalid');
      });
    });
  }

  function setMinimumMeetingDate() {
    const dateInput = document.getElementById('meetingDate');
    if (!dateInput) return;

    const today = new Date();
    const offset = today.getTimezoneOffset();
    const local = new Date(today.getTime() - offset * 60 * 1000);
    dateInput.min = local.toISOString().split('T')[0];
  }

  function initScheduler() {
    initMeetingTypeCards();
    initFallbackForm();
    setMinimumMeetingDate();

    if (isCalendlyConfigured()) {
      initCalendlyWidget();
    } else if (fallbackContainer) {
      fallbackContainer.classList.remove('d-none');
      if (scheduleStatus) {
        scheduleStatus.textContent =
          'Live scheduling will appear here once your Calendly link is added to js/config.js. Use the form below to request a meeting by email.';
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScheduler);
  } else {
    initScheduler();
  }
})();
