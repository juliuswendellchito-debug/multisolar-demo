/* ============================================================
   Multi-Solar — Cart Page Logic (Premium Edition)
   ============================================================ */

(function () {
  var PROMO_CODE             = 'SUMMER25';
  var PROMO_DISCOUNT         = 0.25;
  var FREE_SHIPPING_THRESHOLD = 500;
  var SHIPPING_COST          = 9.95;
  var VAT_RATE               = 0.21;

  var promoApplied = false;

  /* ── Product specs lookup (shown under product name in cart) ── */
  var SPECS = {
    'marstek-b2500':      '2.56 kWh  ·  LiFePO4  ·  2500W output  ·  IP55  ·  5-year warranty',
    'marstek-b1000':      '1 kWh  ·  LiFePO4  ·  1000W output  ·  IP55  ·  5-year warranty',
    'marstek-e500pro':    '500 Wh  ·  LiFePO4  ·  800W output  ·  IP44  ·  Plug & play',
    'growatt-spf3000tl':  '3 kW hybrid  ·  MPPT  ·  AC + DC coupling  ·  Wi-Fi monitoring',
    'growatt-spf5000tl':  '5 kW hybrid  ·  Dual MPPT  ·  AC + DC coupling  ·  Wi-Fi monitoring',
    'growatt-min3000tg':  '3 kW grid-tie  ·  2 MPPT inputs  ·  IP65  ·  97.8% efficiency',
    'growatt-min3000tg':  '3 kW grid-tie  ·  2 MPPT inputs  ·  IP65',
    'zendure-solarflow':  '1 kWh  ·  LiFePO4  ·  800W output  ·  IP65  ·  App control',
    'zendure-solarflow-promo': '1 kWh  ·  LiFePO4  ·  800W output  ·  IP65  ·  App control',
    'zendure-satopack1000': '1 kWh expansion  ·  LiFePO4  ·  Stackable  ·  IP55',
    'zendure-sf800':      '800 Wh  ·  LiFePO4  ·  800W output  ·  Balcony ready  ·  IP44',
    'hyxi-410w':          '410W  ·  Mono PERC  ·  21% efficiency  ·  25-year power warranty',
    'hyxi-370w':          '370W  ·  Half-Cut  ·  20.5% efficiency  ·  25-year power warranty',
    'hyxi-550w':          '550W  ·  Bifacial  ·  22% efficiency  ·  Dual-sided generation',
    'hyxi-410w-4pack':    '4× 410W  ·  Mono PERC  ·  21% efficiency  ·  Bundle deal',
    'marstek-wall-bracket': 'Steel bracket  ·  Load capacity 60 kg  ·  All-weather rated',
    'marstek-wifi-dongle':  'Wi-Fi + Bluetooth  ·  iOS & Android app  ·  Real-time monitoring',
  };

  function fmt(n) {
    return '&euro;' + n.toFixed(2).replace('.', ',');
  }

  /* ── Render cart items ── */
  function renderCart() {
    var items       = Cart.get();
    var container   = document.getElementById('cart-items-container');
    var emptyState  = document.getElementById('cart-empty');
    var cartLayout  = document.getElementById('cart-layout');
    var upsell      = document.getElementById('upsell-section');
    var itemsCount  = document.getElementById('cart-items-count');

    if (!container) return;

    if (items.length === 0) {
      if (emptyState)  emptyState.style.display  = 'block';
      if (cartLayout)  cartLayout.style.display  = 'none';
      if (upsell)      upsell.style.display      = 'none';
      return;
    }

    if (emptyState) emptyState.style.display = 'none';
    if (cartLayout) cartLayout.style.display = 'grid';
    if (upsell)     upsell.style.display     = 'block';

    var total = items.reduce(function (s, i) { return s + i.qty; }, 0);
    if (itemsCount) {
      itemsCount.textContent = total + ' item' + (total !== 1 ? 's' : '');
    }

    container.innerHTML = items.map(function (item) {
      var specs    = SPECS[item.id] || (item.brand + ' solar product');
      var lineAmt  = item.price * item.qty;
      return (
        '<div class="cart-item" data-id="' + item.id + '">' +
          '<div class="cart-item-image">' +
            '<img src="' + item.image + '" alt="' + item.name + '" loading="lazy">' +
          '</div>' +
          '<div class="cart-item-details">' +
            '<div class="cart-item-brand">' + (item.brand || '') + '</div>' +
            '<div class="cart-item-name">'  + item.name + '</div>' +
            '<div class="cart-item-specs">' + specs + '</div>' +
            '<div class="cart-item-bottom">' +
              '<div>' +
                '<div class="cart-qty-selector">' +
                  '<button class="cart-qty-btn cart-qty-minus" data-id="' + item.id + '" aria-label="Decrease quantity">&#8722;</button>' +
                  '<input class="cart-qty-input" type="number" min="1" max="99" value="' + item.qty + '" data-id="' + item.id + '" aria-label="Quantity">' +
                  '<button class="cart-qty-btn cart-qty-plus"  data-id="' + item.id + '" aria-label="Increase quantity">+</button>' +
                '</div>' +
                '<div class="cart-item-unit-price" style="margin-top:6px;">' + fmt(item.price) + ' per unit</div>' +
              '</div>' +
              '<div class="cart-item-subtotal">' + fmt(lineAmt) + '</div>' +
            '</div>' +
          '</div>' +
          '<button class="cart-item-remove" data-id="' + item.id + '" title="Remove item" aria-label="Remove ' + item.name + '">' +
            '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">' +
              '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>' +
            '</svg>' +
          '</button>' +
        '</div>'
      );
    }).join('');

    attachCartEvents();
    updateSummary();
  }

  /* ── Event listeners on cart items ── */
  function attachCartEvents() {
    document.querySelectorAll('.cart-qty-minus').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id   = btn.getAttribute('data-id');
        var item = Cart.get().find(function (i) { return i.id === id; });
        if (item) {
          if (item.qty > 1) { Cart.setQty(id, item.qty - 1); renderCart(); }
          else              { removeWithAnimation(id); }
        }
      });
    });

    document.querySelectorAll('.cart-qty-plus').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id   = btn.getAttribute('data-id');
        var item = Cart.get().find(function (i) { return i.id === id; });
        if (item) { Cart.setQty(id, item.qty + 1); renderCart(); }
      });
    });

    document.querySelectorAll('.cart-qty-input').forEach(function (input) {
      input.addEventListener('change', function () {
        var id  = input.getAttribute('data-id');
        var val = parseInt(input.value, 10);
        if (isNaN(val) || val < 1) { removeWithAnimation(id); }
        else { Cart.setQty(id, val); renderCart(); }
      });
    });

    document.querySelectorAll('.cart-item-remove').forEach(function (btn) {
      btn.addEventListener('click', function () {
        removeWithAnimation(btn.getAttribute('data-id'));
      });
    });
  }

  /* ── Smooth fade-out then remove ── */
  function removeWithAnimation(id) {
    var el = document.querySelector('.cart-item[data-id="' + id + '"]');
    if (el) {
      el.classList.add('cart-item-removing');
      setTimeout(function () {
        Cart.remove(id);
        renderCart();
      }, 340);
    } else {
      Cart.remove(id);
      renderCart();
    }
  }

  /* ── Order summary calculations ── */
  function updateSummary() {
    var subtotal          = Cart.total();
    var discount          = promoApplied ? subtotal * PROMO_DISCOUNT : 0;
    var discountedSub     = subtotal - discount;
    var vat               = discountedSub * VAT_RATE;
    var shipping          = discountedSub >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
    var total             = discountedSub + vat + shipping;

    var set = function (id, html) {
      var el = document.getElementById(id);
      if (el) el.innerHTML = html;
    };

    set('summary-subtotal',   fmt(subtotal));
    set('summary-vat',        fmt(vat));
    set('summary-total',      fmt(total));

    var shippingEl = document.getElementById('summary-shipping');
    if (shippingEl) {
      if (shipping === 0) {
        shippingEl.innerHTML = 'Free &#10003;';
        shippingEl.classList.add('free');
      } else {
        shippingEl.innerHTML = fmt(shipping);
        shippingEl.classList.remove('free');
      }
    }

    var discountRow = document.getElementById('summary-discount-row');
    var discountEl  = document.getElementById('summary-discount');
    if (discountRow) discountRow.style.display = promoApplied ? 'flex' : 'none';
    if (discountEl && promoApplied) discountEl.innerHTML = '-' + fmt(discount) + ' (25% off)';

    var countEl = document.getElementById('summary-item-count');
    if (countEl) {
      var count = Cart.count();
      countEl.textContent = count + ' item' + (count !== 1 ? 's' : '');
    }
  }

  /* ── Coupon code ── */
  function initPromoCode() {
    var applyBtn = document.getElementById('promo-apply-btn');
    var input    = document.getElementById('promo-code-input');
    var msg      = document.getElementById('promo-applied-msg');

    if (!applyBtn || !input) return;

    applyBtn.addEventListener('click', function () {
      var code = input.value.trim().toUpperCase();
      if (code === PROMO_CODE) {
        promoApplied = true;
        if (msg) msg.classList.add('visible');
        input.disabled    = true;
        applyBtn.disabled = true;
        applyBtn.textContent     = 'Applied ✓';
        applyBtn.style.background = '#059669';
        updateSummary();
      } else {
        input.style.borderColor = '#dc2626';
        input.style.animation   = 'shake 0.35s ease';
        setTimeout(function () {
          input.style.borderColor = '';
          input.style.animation   = '';
        }, 900);
      }
    });

    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') applyBtn.click();
    });
  }

  /* ── Checkout button ── */
  function initCheckout() {
    var btn = document.getElementById('checkout-btn');
    if (!btn) return;

    btn.addEventListener('click', function () {
      if (Cart.get().length === 0) return;
      btn.disabled     = true;
      btn.textContent  = 'Processing…';

      setTimeout(function () {
        alert('Thank you! Your order has been received.\nOur team will contact you within 1 business day to confirm.');
        Cart.clear();
        renderCart();
        setTimeout(function () { window.location.href = 'index.html'; }, 1500);
      }, 900);
    });
  }

  /* ── Clear all ── */
  function initClearCart() {
    var btn = document.getElementById('cart-clear-btn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      if (Cart.get().length === 0) return;
      if (!confirm('Remove all items from your cart?')) return;
      Cart.clear();
      renderCart();
    });
  }

  /* ── Boot ── */
  window.renderCartPage = renderCart;

  document.addEventListener('DOMContentLoaded', function () {
    renderCart();
    initPromoCode();
    initCheckout();
    initClearCart();
  });

})();
