/* ============================================================
   Multi-Solar — Promo Page: Countdown + Deal Filter + Cart
   ============================================================ */

(function () {

  /* ── Countdown: fixed target July 31 2025 23:59:59 CET ── */
  var TARGET_DATE = new Date('2025-07-31T23:59:59+02:00');

  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function updateCountdown() {
    var diff        = TARGET_DATE - new Date();
    var countdownEl = document.getElementById('countdown-wrap');
    var expiredEl   = document.getElementById('countdown-expired');

    if (diff <= 0) {
      if (countdownEl) countdownEl.style.display = 'none';
      if (expiredEl)   { expiredEl.style.display = 'block'; expiredEl.textContent = 'SALE ENDED'; }
      return false;
    }

    var days    = Math.floor(diff / (1000 * 60 * 60 * 24));
    var hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((diff % (1000 * 60)) / 1000);

    var set = function (id, val) {
      var el = document.getElementById(id);
      if (el) el.textContent = pad(val);
    };
    set('days',    days);
    set('hours',   hours);
    set('minutes', minutes);
    set('seconds', seconds);

    return true;
  }

  /* ── Deal filter ── */
  function initDealFilter() {
    var filterBtns = document.querySelectorAll('[data-deal-filter]');
    var dealCards  = document.querySelectorAll('.deal-card[data-deal-cat]');
    var countEl    = document.getElementById('deal-count');

    function updateCount(n) {
      if (countEl) countEl.textContent = 'Showing ' + n + ' deal' + (n !== 1 ? 's' : '');
    }

    // Inject fade animation once
    var s = document.createElement('style');
    s.textContent = '@keyframes dealFadeIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}';
    document.head.appendChild(s);

    function applyFilter(cat) {
      var visible = 0;
      dealCards.forEach(function (card, i) {
        var show = cat === 'all' || card.getAttribute('data-deal-cat') === cat;
        if (show) {
          card.style.display = '';
          card.style.animation = 'none';
          void card.offsetWidth;
          card.style.animation = 'dealFadeIn 0.28s ease ' + (visible * 55) + 'ms both';
          visible++;
        } else {
          card.style.display = 'none';
        }
      });
      updateCount(visible);
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        applyFilter(btn.getAttribute('data-deal-filter') || 'all');
      });
    });

    // Initial count
    updateCount(dealCards.length);
  }

  /* ── Add-to-cart buttons ── */
  function initAddToCart() {
    document.querySelectorAll('.promo-add-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        Cart.add({
          id:    btn.getAttribute('data-id'),
          name:  btn.getAttribute('data-name'),
          price: parseFloat(btn.getAttribute('data-price')),
          image: btn.getAttribute('data-image'),
          brand: btn.getAttribute('data-brand'),
          qty:   1
        });

        // Brief visual feedback on the button
        var orig = btn.innerHTML;
        btn.innerHTML    = '&#10003; Added!';
        btn.disabled     = true;
        btn.style.background = '#059669';
        setTimeout(function () {
          btn.innerHTML    = orig;
          btn.disabled     = false;
          btn.style.background = '';
        }, 1400);
      });
    });
  }

  /* ── Email signup ── */
  function initEmailForm() {
    var form = document.getElementById('promo-email-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input[type="email"]');
      var btn   = form.querySelector('button[type="submit"]');

      if (btn)   { btn.textContent = 'Subscribed ✓'; btn.disabled = true; btn.style.background = '#059669'; }
      if (input) { input.value = ''; input.disabled = true; input.placeholder = 'Thank you!'; }
    });
  }

  /* ── Boot ── */
  document.addEventListener('DOMContentLoaded', function () {
    var running = updateCountdown();
    if (running) {
      var interval = setInterval(function () {
        if (!updateCountdown()) clearInterval(interval);
      }, 1000);
    }

    initDealFilter();
    initAddToCart();
    initEmailForm();
  });

})();
