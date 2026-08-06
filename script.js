/* =============================================
   AURELIA RESTAURANT — CUSTOM SCRIPT
   ============================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Preloader ---------- */
  var preloader = document.getElementById('preloader');
  window.addEventListener('load', function () {
    if (preloader) preloader.classList.add('loaded');
  });
  // Fallback in case 'load' already fired
  setTimeout(function () {
    if (preloader) preloader.classList.add('loaded');
  }, 1200);

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Sticky Navbar on Scroll ---------- */
  var mainNav = document.getElementById('mainNav');
  function handleNavScroll() {
    if (window.scrollY > 60) {
      mainNav.classList.add('scrolled');
    } else {
      mainNav.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleNavScroll);
  handleNavScroll();

  /* ---------- Collapse mobile nav after link click ---------- */
  var navLinks = document.querySelectorAll('#navMenu .nav-link');
  var navMenu = document.getElementById('navMenu');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (navMenu.classList.contains('show')) {
        var bsCollapse = bootstrap.Collapse.getOrCreateInstance(navMenu);
        bsCollapse.hide();
      }
    });
  });

  /* ---------- Active Nav Link on Scroll Spy (simple) ---------- */
  var sections = document.querySelectorAll('section[id], header[id]');
  function onScrollSpy() {
    var scrollPos = window.scrollY + 120;
    sections.forEach(function (sec) {
      var top = sec.offsetTop;
      var height = sec.offsetHeight;
      var id = sec.getAttribute('id');
      var link = document.querySelector('#navMenu .nav-link[href="#' + id + '"]');
      if (link) {
        if (scrollPos >= top && scrollPos < top + height) {
          navLinks.forEach(function (l) { l.classList.remove('active'); });
          link.classList.add('active');
        }
      }
    });
  }
  window.addEventListener('scroll', onScrollSpy);

  /* ---------- Scroll Reveal Animation (IntersectionObserver) ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry, idx) {
      if (entry.isIntersecting) {
        var el = entry.target;
        var delay = (Array.prototype.indexOf.call(el.parentNode.children, el) % 4) * 100;
        setTimeout(function () {
          el.classList.add('active');
        }, delay);
        revealObserver.unobserve(el);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(function (el) { revealObserver.observe(el); });

  /* ---------- Menu Filter ---------- */
  var filterBtns = document.querySelectorAll('.filter-btn');
  var menuItems = document.querySelectorAll('.menu-item');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var filter = btn.getAttribute('data-filter');

      menuItems.forEach(function (item) {
        var category = item.getAttribute('data-category');
        if (filter === 'all' || filter === category) {
          item.classList.remove('hide');
        } else {
          item.classList.add('hide');
        }
      });
    });
  });

  /* ---------- Back to Top Button ---------- */
  var backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 400) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  });

  /* ---------- Reservation Form Handling ---------- */
  var reservationForm = document.getElementById('reservationForm');
  var successMsg = document.getElementById('formSuccessMsg');

  if (reservationForm) {
    // Prevent selecting a past date
    var dateInput = document.getElementById('resDate');
    if (dateInput) {
      var today = new Date().toISOString().split('T')[0];
      dateInput.setAttribute('min', today);
    }

    reservationForm.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!reservationForm.checkValidity()) {
        reservationForm.classList.add('was-validated');
        return;
      }

      // Simulate successful submission (no backend connected)
      successMsg.classList.remove('d-none');
      reservationForm.reset();
      reservationForm.classList.remove('was-validated');

      setTimeout(function () {
        successMsg.classList.add('d-none');
      }, 6000);
    });
  }

  /* ---------- Newsletter Form Handling ---------- */
  var newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = newsletterForm.querySelector('input');
      if (input && input.value) {
        input.value = '';
        input.placeholder = 'Thanks for subscribing!';
        setTimeout(function () {
          input.placeholder = 'Your email address';
        }, 3000);
      }
    });
  }

});
