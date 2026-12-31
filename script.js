/* ==========================================================================
   Alex Morgan — Android Developer Portfolio
   Vanilla JavaScript. No dependencies, no build step.
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Theme toggle ---------- */
  var THEME_KEY = 'portfolio-theme';
  var themeToggle = document.getElementById('theme-toggle');
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function getSavedTheme() {
    try {
      var saved = localStorage.getItem(THEME_KEY);
      return saved === 'light' || saved === 'dark' ? saved : null;
    } catch (error) {
      return null;
    }
  }

  function syncThemeUI() {
    var isDark = root.dataset.theme === 'dark';
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
      themeToggle.setAttribute('title', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    }
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#0D120F' : '#F3F1E9');
    }
  }

  function applyTheme(theme, persist) {
    root.dataset.theme = theme;
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch (error) {
        /* Storage can be blocked; the theme still applies for this visit. */
      }
    }
    syncThemeUI();
  }

  syncThemeUI();

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
    });
  }

  var systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  if (typeof systemTheme.addEventListener === 'function') {
    systemTheme.addEventListener('change', function (event) {
      if (!getSavedTheme()) applyTheme(event.matches ? 'dark' : 'light', false);
    });
  }

  /* ---------- Header state ---------- */
  var header = document.getElementById('site-header');

  function onScrollHeader() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);
  }

  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  /* ---------- Mobile navigation ---------- */
  var menuToggle = document.getElementById('menu-toggle');
  var primaryNav = document.getElementById('primary-nav');

  function isMenuOpen() {
    return !!menuToggle && menuToggle.getAttribute('aria-expanded') === 'true';
  }

  function setMenu(open) {
    if (!menuToggle || !primaryNav) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    primaryNav.classList.toggle('is-open', open);
    if (header) header.classList.toggle('menu-open', open);
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', function (event) {
      event.stopPropagation();
      setMenu(!isMenuOpen());
    });

    primaryNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenu(false);
      });
    });

    document.addEventListener('click', function (event) {
      if (!isMenuOpen()) return;
      if (primaryNav.contains(event.target) || menuToggle.contains(event.target)) return;
      setMenu(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && isMenuOpen()) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    var desktopQuery = window.matchMedia('(min-width: 881px)');
    if (typeof desktopQuery.addEventListener === 'function') {
      desktopQuery.addEventListener('change', function (event) {
        if (event.matches) setMenu(false);
      });
    }
  }

  /* ---------- Active navigation link ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.primary-nav .nav-link'));
  var spySections = ['work', 'skills', 'about', 'contact']
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  function setActiveNav(id) {
    navLinks.forEach(function (link) {
      var isMatch = link.getAttribute('href') === '#' + id;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function updateActiveNav() {
    if (!spySections.length) return;
    var probe = window.scrollY + window.innerHeight * 0.36;
    var current = '';
    for (var i = 0; i < spySections.length; i += 1) {
      var section = spySections[i];
      var top = section.offsetTop;
      var bottom = top + section.offsetHeight;
      if (probe >= top && probe < bottom) {
        current = section.id;
        break;
      }
    }
    setActiveNav(current);
  }

  var navTicking = false;
  function requestNavUpdate() {
    if (navTicking) return;
    navTicking = true;
    window.requestAnimationFrame(function () {
      updateActiveNav();
      navTicking = false;
    });
  }

  updateActiveNav();
  window.addEventListener('scroll', requestNavUpdate, { passive: true });
  window.addEventListener('resize', requestNavUpdate);

  /* ---------- Reveal on scroll ---------- */
  var revealElements = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  function finishReveal(element) {
    element.classList.remove('reveal', 'is-visible');
  }

  if (reduceMotion.matches || !('IntersectionObserver' in window)) {
    revealElements.forEach(finishReveal);
  } else {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var element = entry.target;
        observer.unobserve(element);
        element.classList.add('is-visible');

        var style = window.getComputedStyle(element);
        var delay = parseFloat(style.getPropertyValue('--delay')) || 0;
        window.setTimeout(function () {
          finishReveal(element);
        }, 760 + delay + 80);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });

    revealElements.forEach(function (element) {
      revealObserver.observe(element);
    });
  }

  /* ---------- Project filtering ---------- */
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
  var projectCards = Array.prototype.slice.call(document.querySelectorAll('[data-project-card]'));
  var filterStatus = document.getElementById('filter-status');
  var filterNames = { compose: 'Jetpack Compose', opensource: 'open-source' };

  function countForFilter(filter) {
    if (filter === 'all') return projectCards.length;
    return projectCards.filter(function (card) {
      return (card.dataset.categories || '').split(/\s+/).indexOf(filter) !== -1;
    }).length;
  }

  filterButtons.forEach(function (button) {
    var filter = button.dataset.filter || 'all';
    var countLabel = button.querySelector('.filter-count');
    if (countLabel) countLabel.textContent = String(countForFilter(filter));

    button.addEventListener('click', function () {
      if (button.getAttribute('aria-pressed') === 'true') return;

      filterButtons.forEach(function (other) {
        other.setAttribute('aria-pressed', String(other === button));
      });

      var shown = 0;
      projectCards.forEach(function (card) {
        var categories = (card.dataset.categories || '').split(/\s+/);
        var matches = filter === 'all' || categories.indexOf(filter) !== -1;
        card.hidden = !matches;
        card.classList.remove('is-entering');

        if (matches) {
          shown += 1;
          if (!reduceMotion.matches) {
            void card.offsetWidth;
            card.classList.add('is-entering');
          }
        }
      });

      if (filterStatus) {
        filterStatus.textContent = filter === 'all'
          ? 'Showing all ' + shown + ' projects'
          : 'Showing ' + shown + ' ' + (filterNames[filter] || filter) + ' ' + (shown === 1 ? 'project' : 'projects');
      }
    });
  });

  projectCards.forEach(function (card) {
    card.addEventListener('animationend', function (event) {
      if (event.animationName === 'card-in') card.classList.remove('is-entering');
    });
  });

  /* ---------- Project case study dialog ---------- */
  var projectDetails = {
    pulse: {
      kicker: 'Case study · 01',
      title: 'Pulse — Habit tracker',
      sub: 'Personal project · 2025 · 50k+ downloads',
      summary: 'Pulse is a calm, streak-driven habit tracker that helps people build routines without the guilt. It pairs a playful Material 3 interface with a reliable offline-first core.',
      challenge: 'Most habit trackers shame you for breaking a streak and bury the one thing that matters — today\'s habits — under charts and badges. Pulse needed to feel encouraging at a glance and work perfectly without a connection.',
      approach: 'I built Pulse offline-first with Room as the single source of truth, a unidirectional Compose UI layer, and home-screen widgets for one-tap check-ins. Reminders are scheduled with WorkManager and adapt to the user\'s time zone, while dynamic color keeps the app feeling personal.',
      outcomes: ['50k+ Google Play downloads', '4.8★ average rating', '99.7% crash-free users'],
      stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Room', 'WorkManager', 'Hilt'],
      link: 'https://github.com/'
    },
    spendly: {
      kicker: 'Case study · 02',
      title: 'Spendly — Expense tracker',
      sub: 'Open source · 2025 · 1.2k GitHub stars',
      summary: 'Spendly is a privacy-first spending tracker with a bold Compose interface, custom charts, and a simple promise: your financial data never leaves your phone.',
      challenge: 'Budgeting apps usually require an account and upload every transaction to the cloud. Spendly needed to deliver genuinely useful spending insights while keeping all data on-device and easy to understand.',
      approach: 'The UI is 100% Jetpack Compose, with custom Canvas charts and an expressive Material 3 theme. Room and Kotlin Flow drive reactive updates, Hilt keeps dependencies tidy, and the app requests no network permission at all.',
      outcomes: ['1.2k GitHub stars', '100% on-device data', 'Zero tracking SDKs'],
      stack: ['Kotlin', 'Jetpack Compose', 'Room', 'Hilt', 'Coroutines & Flow', 'Material 3'],
      link: 'https://github.com/'
    },
    sift: {
      kicker: 'Case study · 03',
      title: 'Sift — Read-it-later app',
      sub: 'Open source · 2024 · 1.8k GitHub stars',
      summary: 'Sift is a distraction-free reading companion that saves articles for later, strips away the clutter, and keeps everything available offline.',
      challenge: 'Saved articles are often buried under ads and tracking scripts — and they disappear the moment you lose signal. Sift had to extract clean article content reliably, cache it for offline reading, and stay out of the reader\'s way.',
      approach: 'Reader mode extracts the article body with a lightweight parser and caches it in Room. WorkManager handles quiet background sync, Coroutines and Flow keep the UI responsive, and the codebase is split into clean, testable modules using Hilt for dependency injection.',
      outcomes: ['1.8k GitHub stars', '4.7★ average rating', 'Offline reading everywhere'],
      stack: ['Kotlin', 'XML Views', 'Coroutines & Flow', 'Room', 'Hilt', 'WorkManager'],
      link: 'https://github.com/'
    }
  };

  var dialog = document.getElementById('project-dialog');
  var dialogClose = document.getElementById('dialog-close');
  var dialogContact = document.getElementById('dialog-contact');
  var lastDialogTrigger = null;

  function setText(id, value) {
    var element = document.getElementById(id);
    if (element) element.textContent = value;
  }

  function fillChips(listId, values) {
    var list = document.getElementById(listId);
    if (!list) return;
    var fragment = document.createDocumentFragment();
    values.forEach(function (value) {
      var item = document.createElement('li');
      item.textContent = value;
      fragment.appendChild(item);
    });
    list.replaceChildren(fragment);
  }

  function openProjectDialog(projectId, trigger) {
    var project = projectDetails[projectId];
    if (!project || !dialog || typeof dialog.showModal !== 'function') return;

    lastDialogTrigger = trigger || null;
    setText('dialog-kicker', project.kicker);
    setText('dialog-title', project.title);
    setText('dialog-sub', project.sub);
    setText('dialog-summary', project.summary);
    setText('dialog-challenge', project.challenge);
    setText('dialog-approach', project.approach);
    fillChips('dialog-outcomes', project.outcomes);
    fillChips('dialog-stack', project.stack);

    var sourceLink = document.getElementById('dialog-source');
    if (sourceLink) sourceLink.setAttribute('href', project.link);

    dialog.returnValue = '';
    document.body.classList.add('dialog-open');
    dialog.showModal();
    if (dialogClose) dialogClose.focus();
  }

  document.querySelectorAll('.btn-case').forEach(function (button) {
    button.addEventListener('click', function () {
      openProjectDialog(button.dataset.project, button);
    });
  });

  if (dialog) {
    if (dialogClose) {
      dialogClose.addEventListener('click', function () {
        dialog.close('dismiss');
      });
    }

    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) dialog.close('dismiss');
    });

    if (dialogContact) {
      dialogContact.addEventListener('click', function () {
        dialog.close('contact');
      });
    }

    dialog.addEventListener('close', function () {
      document.body.classList.remove('dialog-open');
      var wantsContact = dialog.returnValue === 'contact';

      if (lastDialogTrigger && typeof lastDialogTrigger.focus === 'function') {
        lastDialogTrigger.focus({ preventScroll: true });
      }

      if (wantsContact) {
        var contactSection = document.getElementById('contact');
        if (contactSection) {
          contactSection.scrollIntoView({
            behavior: reduceMotion.matches ? 'auto' : 'smooth',
            block: 'start'
          });
        }
        var nameField = document.getElementById('name');
        if (nameField) {
          window.setTimeout(function () {
            nameField.focus({ preventScroll: true });
          }, reduceMotion.matches ? 0 : 500);
        }
      }
    });
  }

  /* ---------- Copy email ---------- */
  var copyButton = document.getElementById('copy-email');
  var copyLabel = document.getElementById('copy-email-label');
  var toast = document.getElementById('toast');
  var toastTimer = null;
  var copyTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2800);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () {
        return true;
      }).catch(function () {
        return legacyCopy(text);
      });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    try {
      var helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.top = '-9999px';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      var copied = document.execCommand('copy');
      helper.remove();
      return copied;
    } catch (error) {
      return false;
    }
  }

  if (copyButton) {
    copyButton.addEventListener('click', function () {
      var email = copyButton.dataset.email || '';
      copyText(email).then(function (copied) {
        window.clearTimeout(copyTimer);
        if (copied) {
          copyButton.classList.add('is-copied');
          if (copyLabel) copyLabel.textContent = 'Copied!';
          showToast('Email copied to clipboard');
          copyTimer = window.setTimeout(function () {
            copyButton.classList.remove('is-copied');
            if (copyLabel) copyLabel.textContent = 'Copy';
          }, 2200);
        } else {
          showToast('Could not copy automatically. Email: ' + email);
        }
      });
    });
  }

  /* ---------- Contact form (mailto) ---------- */
  var contactForm = document.getElementById('contact-form');

  if (contactForm) {
    var formStatus = document.getElementById('form-status');
    var fields = {
      name: {
        input: document.getElementById('name'),
        error: document.getElementById('name-error'),
        validate: function (value) {
          return value.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).';
        }
      },
      email: {
        input: document.getElementById('email'),
        error: document.getElementById('email-error'),
        validate: function (value) {
          var trimmed = value.trim();
          if (!trimmed) return 'Please enter your email address.';
          return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)
            ? ''
            : 'Please enter a valid email address, like you@company.com.';
        }
      },
      message: {
        input: document.getElementById('message'),
        error: document.getElementById('message-error'),
        validate: function (value) {
          return value.trim().length >= 10 ? '' : 'Tell me a little more — at least 10 characters.';
        }
      }
    };

    var setFieldError = function (field, message) {
      if (!field.input || !field.error) return;
      if (message) {
        field.error.textContent = message;
        field.error.hidden = false;
        field.input.setAttribute('aria-invalid', 'true');
      } else {
        field.error.textContent = '';
        field.error.hidden = true;
        field.input.removeAttribute('aria-invalid');
      }
    };

    var validateField = function (field) {
      var message = field.validate(field.input.value);
      setFieldError(field, message);
      return !message;
    };

    Object.keys(fields).forEach(function (key) {
      var field = fields[key];
      if (!field.input) return;

      field.input.addEventListener('input', function () {
        if (field.input.getAttribute('aria-invalid') === 'true') {
          setFieldError(field, field.validate(field.input.value));
        }
        if (formStatus) {
          formStatus.textContent = '';
          formStatus.classList.remove('is-error');
        }
      });

      field.input.addEventListener('blur', function () {
        if (field.input.value.trim() !== '') validateField(field);
      });
    });

    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      var firstInvalid = null;
      Object.keys(fields).forEach(function (key) {
        var field = fields[key];
        if (!field.input) return;
        var valid = validateField(field);
        if (!valid && !firstInvalid) firstInvalid = field.input;
      });

      if (firstInvalid) {
        if (formStatus) {
          formStatus.textContent = 'Please fix the highlighted fields and try again.';
          formStatus.classList.add('is-error');
        }
        firstInvalid.focus();
        return;
      }

      var name = fields.name.input.value.trim();
      var email = fields.email.input.value.trim();
      var message = fields.message.input.value.trim();
      var subject = 'Project inquiry from ' + name;
      var body = 'Hi Alex,\n\n' + message + '\n\n— ' + name + '\n' + email;
      var mailto = 'mailto:hello@alexmorgan.dev'
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(body);

      if (formStatus) {
        formStatus.classList.remove('is-error');
        formStatus.textContent = 'Opening your email app with the message ready to send… If nothing happens, email hello@alexmorgan.dev directly.';
      }
      window.location.href = mailto;
    });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
