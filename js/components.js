/* ============================================================
   Multi-Solar — Shared Navbar + Footer Injection
   ============================================================ */

(function () {

  var TOPBAR_HTML = '\
<div class="topbar">\
  <div class="topbar-inner">\
    <span class="topbar-item">&#128666; Free shipping from &euro;500</span>\
    <span class="topbar-sep">|</span>\
    <span class="topbar-item">&#128222; Mon&ndash;Sat 10:00&ndash;18:00</span>\
    <span class="topbar-sep">|</span>\
    <a href="promo.html" class="topbar-item topbar-link">&#127381; Summer Sale &mdash; 25% off</a>\
  </div>\
</div>';

  var NAVBAR_HTML = '\
<nav class="navbar">\
  <div class="nav-container">\
    <a href="index.html" class="nav-logo">\
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">\
        <circle cx="16" cy="16" r="7" fill="#f97316"/>\
        <g stroke="#f97316" stroke-width="2" stroke-linecap="round">\
          <line x1="16" y1="2" x2="16" y2="6"/>\
          <line x1="16" y1="26" x2="16" y2="30"/>\
          <line x1="2" y1="16" x2="6" y2="16"/>\
          <line x1="26" y1="16" x2="30" y2="16"/>\
          <line x1="6.1" y1="6.1" x2="8.9" y2="8.9"/>\
          <line x1="23.1" y1="23.1" x2="25.9" y2="25.9"/>\
          <line x1="25.9" y1="6.1" x2="23.1" y2="8.9"/>\
          <line x1="8.9" y1="23.1" x2="6.1" y2="25.9"/>\
        </g>\
      </svg>\
      Multi-Solar\
    </a>\
    <div class="nav-links">\
      <a href="index.html">Home</a>\
      <a href="collections.html">Products</a>\
      <a href="promo.html">Deals</a>\
      <a href="contact.html">Contact</a>\
      <a href="cart.html">Cart</a>\
    </div>\
    <div class="nav-right">\
      <a href="cart.html" class="cart-icon-wrapper" aria-label="Shopping cart">\
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\
          <circle cx="9" cy="21" r="1"/>\
          <circle cx="20" cy="21" r="1"/>\
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>\
        </svg>\
        <span id="cart-count" style="display:none">0</span>\
      </a>\
      <button class="hamburger" id="hamburger-btn" aria-label="Menu" aria-expanded="false">\
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">\
          <line x1="3" y1="6" x2="21" y2="6"/>\
          <line x1="3" y1="12" x2="21" y2="12"/>\
          <line x1="3" y1="18" x2="21" y2="18"/>\
        </svg>\
      </button>\
    </div>\
  </div>\
  <div class="nav-dropdown" id="nav-dropdown">\
    <a href="index.html">Home</a>\
    <a href="collections.html">Products</a>\
    <a href="promo.html">Deals</a>\
    <a href="contact.html">Contact</a>\
    <a href="cart.html">Cart</a>\
  </div>\
</nav>';

  var FOOTER_HTML = '\
<footer class="footer">\
  <div class="container">\
    <div class="footer-grid">\
      <div class="footer-brand">\
        <div class="footer-logo">\
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">\
            <circle cx="16" cy="16" r="7" fill="#f97316"/>\
            <g stroke="#f97316" stroke-width="2" stroke-linecap="round">\
              <line x1="16" y1="2" x2="16" y2="6"/>\
              <line x1="16" y1="26" x2="16" y2="30"/>\
              <line x1="2" y1="16" x2="6" y2="16"/>\
              <line x1="26" y1="16" x2="30" y2="16"/>\
              <line x1="6.1" y1="6.1" x2="8.9" y2="8.9"/>\
              <line x1="23.1" y1="23.1" x2="25.9" y2="25.9"/>\
              <line x1="25.9" y1="6.1" x2="23.1" y2="8.9"/>\
              <line x1="8.9" y1="23.1" x2="6.1" y2="25.9"/>\
            </g>\
          </svg>\
          Multi-Solar\
        </div>\
        <p class="footer-tagline">Your solar energy specialist</p>\
        <p class="footer-desc">Authorized reseller of Marstek, Growatt, Zendure and HYXi. Home batteries, solar panels and inverters for homeowners and businesses in the Netherlands and Belgium.</p>\
        <div class="footer-social">\
          <a href="#" class="footer-social-link" aria-label="Facebook">\
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>\
          </a>\
          <a href="#" class="footer-social-link" aria-label="Instagram">\
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>\
          </a>\
          <a href="#" class="footer-social-link" aria-label="LinkedIn">\
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>\
          </a>\
          <a href="#" class="footer-social-link" aria-label="YouTube">\
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/></svg>\
          </a>\
        </div>\
      </div>\
      <div>\
        <h4 class="footer-col-title">Navigation</h4>\
        <nav class="footer-links">\
          <a href="index.html">Home</a>\
          <a href="collections.html">All products</a>\
          <a href="promo.html">Deals</a>\
          <a href="contact.html">Contact</a>\
          <a href="product.html">Marstek B2500</a>\
          <a href="cart.html">Cart</a>\
        </nav>\
      </div>\
      <div>\
        <h4 class="footer-col-title">Contact</h4>\
        <div class="footer-contact-item">\
          <span class="footer-contact-icon">&#9993;</span>\
          <a href="mailto:info@multi-solar.nl">info@multi-solar.nl</a>\
        </div>\
        <div class="footer-contact-item">\
          <span class="footer-contact-icon">&#128222;</span>\
          <a href="tel:+31201234567">+31 20 123 4567</a>\
        </div>\
        <div class="footer-contact-item">\
          <span class="footer-contact-icon">&#8962;</span>\
          <span>Herengracht 182<br>1016 BS Amsterdam<br>Netherlands</span>\
        </div>\
        <div class="footer-contact-item" style="margin-top:8px">\
          <span class="footer-contact-icon">&#128336;</span>\
          <span>Mon&ndash;Fri: 09:00&ndash;18:00<br>Sat: 10:00&ndash;16:00</span>\
        </div>\
      </div>\
    </div>\
  </div>\
  <div class="container">\
    <div class="footer-brands-row">\
      <span class="footer-brands-label">Brands we carry:</span>\
      <span class="footer-brand-tag">Marstek</span>\
      <span class="footer-brand-tag">Growatt</span>\
      <span class="footer-brand-tag">Zendure</span>\
      <span class="footer-brand-tag">HYXi</span>\
    </div>\
  </div>\
  <div class="container">\
    <div class="footer-bottom">\
      <p class="footer-copy">&copy; 2025 Multi-Solar B.V. &nbsp;|&nbsp; KVK: 87654321 &nbsp;|&nbsp; VAT: NL004321234B01</p>\
      <div class="footer-legal">\
        <a href="#">Privacy Policy</a>\
        <a href="#">Terms &amp; Conditions</a>\
        <a href="#">Cookie Policy</a>\
      </div>\
    </div>\
  </div>\
</footer>';

  function markActiveLink() {
    var path = window.location.pathname;
    var filename = path.split('/').pop() || 'index.html';
    if (filename === '') filename = 'index.html';

    var allLinks = document.querySelectorAll('.nav-links a, .nav-dropdown a');
    allLinks.forEach(function (link) {
      var href = link.getAttribute('href');
      link.classList.remove('active');
      if (href === filename || (filename === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  }

  function setupHamburger() {
    var btn = document.getElementById('hamburger-btn');
    var dropdown = document.getElementById('nav-dropdown');
    if (!btn || !dropdown) return;

    btn.addEventListener('click', function () {
      var isOpen = dropdown.classList.contains('open');
      dropdown.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
    });

    dropdown.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        dropdown.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', function (e) {
      if (!btn.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function setupScrollNavbar() {
    var nav = document.querySelector('.navbar');
    if (!nav) return;

    if (document.querySelector('.hero')) {
      document.body.classList.add('has-hero');
    }

    function tick() {
      if (window.scrollY > 40) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }

    window.addEventListener('scroll', tick, { passive: true });
    tick();
  }

  function inject() {
    var navPlaceholder = document.getElementById('navbar-placeholder');
    if (navPlaceholder) {
      navPlaceholder.outerHTML = NAVBAR_HTML;
    }

    var footerPlaceholder = document.getElementById('footer-placeholder');
    if (footerPlaceholder) {
      footerPlaceholder.outerHTML = FOOTER_HTML;
    }

    markActiveLink();
    setupHamburger();
    setupScrollNavbar();
    Cart.updateBadge();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }
})();
