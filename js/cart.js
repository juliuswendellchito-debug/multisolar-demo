/* ============================================================
   Multi-Solar — Cart Logic (localStorage)
   ============================================================ */

(function () {
  var STORAGE_KEY = 'solarhub_cart';

  function load() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch (e) {
      return [];
    }
  }

  function save(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  var Cart = {
    get: function () {
      return load();
    },

    add: function (item) {
      var items = load();
      var existing = null;
      for (var i = 0; i < items.length; i++) {
        if (items[i].id === item.id) {
          existing = items[i];
          break;
        }
      }
      if (existing) {
        existing.qty = (existing.qty || 1) + (item.qty || 1);
      } else {
        items.push({
          id: item.id,
          name: item.name,
          price: item.price,
          qty: item.qty || 1,
          image: item.image,
          brand: item.brand || ''
        });
      }
      save(items);
      Cart.updateBadge();
      Cart._showFeedback(item.name);
    },

    remove: function (id) {
      var items = load().filter(function (item) {
        return item.id !== id;
      });
      save(items);
      Cart.updateBadge();
    },

    setQty: function (id, qty) {
      qty = parseInt(qty, 10);
      if (isNaN(qty) || qty <= 0) {
        Cart.remove(id);
        return;
      }
      var items = load();
      for (var i = 0; i < items.length; i++) {
        if (items[i].id === id) {
          items[i].qty = qty;
          break;
        }
      }
      save(items);
      Cart.updateBadge();
    },

    total: function () {
      return load().reduce(function (sum, item) {
        return sum + item.price * item.qty;
      }, 0);
    },

    count: function () {
      return load().reduce(function (sum, item) {
        return sum + item.qty;
      }, 0);
    },

    clear: function () {
      save([]);
      Cart.updateBadge();
    },

    updateBadge: function () {
      var count = Cart.count();
      var badges = document.querySelectorAll('#cart-count');
      badges.forEach(function (badge) {
        badge.textContent = count;
        badge.style.display = count > 0 ? 'flex' : 'none';
      });
    },

    _showFeedback: function (name) {
      var existing = document.getElementById('cart-toast');
      if (existing) existing.remove();

      var toast = document.createElement('div');
      toast.id = 'cart-toast';
      toast.style.cssText = [
        'position:fixed',
        'bottom:24px',
        'right:24px',
        'background:#0a1628',
        'color:#fff',
        'padding:14px 20px',
        'border-radius:10px',
        'box-shadow:0 10px 25px rgba(0,0,0,0.3)',
        'font-size:0.9rem',
        'font-weight:600',
        'z-index:9999',
        'display:flex',
        'align-items:center',
        'gap:10px',
        'max-width:320px',
        'animation:slideInToast 0.3s ease'
      ].join(';');

      var shortName = name.length > 35 ? name.substring(0, 35) + '…' : name;
      toast.innerHTML = '<span style="font-size:1.2rem">🛒</span><span>Added to cart: <strong>' + shortName + '</strong></span>';

      if (!document.getElementById('cart-toast-style')) {
        var style = document.createElement('style');
        style.id = 'cart-toast-style';
        style.textContent = '@keyframes slideInToast{from{transform:translateX(110%);opacity:0}to{transform:translateX(0);opacity:1}}';
        document.head.appendChild(style);
      }

      document.body.appendChild(toast);
      setTimeout(function () {
        toast.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(110%)';
        setTimeout(function () { toast.remove(); }, 350);
      }, 2800);
    }
  };

  window.Cart = Cart;

  // Cross-tab sync
  window.addEventListener('storage', function (e) {
    if (e.key === STORAGE_KEY) {
      Cart.updateBadge();
      if (typeof window.renderCartPage === 'function') {
        window.renderCartPage();
      }
    }
  });
})();
