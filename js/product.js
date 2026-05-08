/* ============================================================
   Multi-Solar — Product Page Logic
   ============================================================ */

(function () {
  /* ── Image Gallery ── */
  function initGallery() {
    var mainImg = document.getElementById('gallery-main-img');
    var thumbs = document.querySelectorAll('.gallery-thumb');
    if (!mainImg || !thumbs.length) return;

    thumbs.forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        var src = thumb.getAttribute('data-src');
        var alt = thumb.getAttribute('data-alt') || '';

        // Fade transition
        mainImg.style.opacity = '0';
        setTimeout(function () {
          mainImg.src = src;
          mainImg.alt = alt;
          mainImg.style.opacity = '1';
        }, 150);

        thumbs.forEach(function (t) { t.classList.remove('active'); });
        thumb.classList.add('active');
      });
    });

    // Activate first thumb
    if (thumbs[0]) thumbs[0].classList.add('active');

    // Add transition style to main image
    if (mainImg) {
      mainImg.style.transition = 'opacity 0.15s ease';
    }
  }

  /* ── FAQ Accordion ── */
  function initFAQ() {
    var items = document.querySelectorAll('.faq-item');
    items.forEach(function (item) {
      var question = item.querySelector('.faq-question');
      if (!question) return;

      question.addEventListener('click', function () {
        var isOpen = item.classList.contains('open');

        // Close all
        items.forEach(function (other) {
          other.classList.remove('open');
        });

        // Toggle current
        if (!isOpen) {
          item.classList.add('open');
        }
      });
    });
  }

  /* ── Quantity Selector ── */
  function initQtySelector() {
    var minusBtn = document.getElementById('qty-minus');
    var plusBtn = document.getElementById('qty-plus');
    var qtyInput = document.getElementById('qty-input');
    if (!minusBtn || !plusBtn || !qtyInput) return;

    minusBtn.addEventListener('click', function () {
      var val = parseInt(qtyInput.value, 10) || 1;
      if (val > 1) qtyInput.value = val - 1;
    });

    plusBtn.addEventListener('click', function () {
      var val = parseInt(qtyInput.value, 10) || 1;
      if (val < 10) qtyInput.value = val + 1;
    });

    qtyInput.addEventListener('change', function () {
      var val = parseInt(qtyInput.value, 10);
      if (isNaN(val) || val < 1) qtyInput.value = 1;
      if (val > 10) qtyInput.value = 10;
    });
  }

  /* ── Add to Cart from Product Page ── */
  function initAddToCart() {
    var addBtn = document.getElementById('add-to-cart-btn');
    if (!addBtn) return;

    addBtn.addEventListener('click', function () {
      var qtyInput = document.getElementById('qty-input');
      var qty = qtyInput ? (parseInt(qtyInput.value, 10) || 1) : 1;

      Cart.add({
        id: addBtn.getAttribute('data-id') || 'marstek-b2500',
        name: addBtn.getAttribute('data-name') || 'Marstek B2500 Home Battery',
        price: parseFloat(addBtn.getAttribute('data-price')) || 1299,
        image: addBtn.getAttribute('data-image') || 'https://picsum.photos/seed/battery-main/700/500',
        brand: addBtn.getAttribute('data-brand') || 'Marstek',
        qty: qty
      });
    });
  }

  /* ── Bundle Add to Cart ── */
  function initBundleCart() {
    var btns = document.querySelectorAll('.bundle-add-btn');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        Cart.add({
          id: btn.getAttribute('data-id'),
          name: btn.getAttribute('data-name'),
          price: parseFloat(btn.getAttribute('data-price')),
          image: btn.getAttribute('data-image'),
          brand: btn.getAttribute('data-brand'),
          qty: 1
        });
      });
    });
  }

  /* ── Wishlist placeholder ── */
  function initWishlist() {
    var wishBtn = document.getElementById('wishlist-btn');
    if (!wishBtn) return;

    wishBtn.addEventListener('click', function () {
      wishBtn.innerHTML = '&#9829; Saved to Wishlist';
      wishBtn.style.background = '#1f2937';
      wishBtn.disabled = true;
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initGallery();
    initFAQ();
    initQtySelector();
    initAddToCart();
    initBundleCart();
    initWishlist();
  });
})();
