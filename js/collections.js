/* ============================================================
   Multi-Solar — Collections Filter + Sort Logic
   Category buttons × Brand dropdown × Sort dropdown
   ============================================================ */

(function () {
  document.addEventListener('DOMContentLoaded', function () {

    var filterBtns   = document.querySelectorAll('.filter-btn');
    var brandSelect  = document.getElementById('brand-select');
    var sortSelect   = document.getElementById('sort-select');
    var grid         = document.getElementById('products-grid');
    var countDisplay = document.getElementById('filter-count');
    var noResults    = document.getElementById('no-results');

    // Collect all cards once at startup
    var allCards = Array.from(document.querySelectorAll('.product-card'));

    // Current filter state
    var activeCategory = 'all';
    var activeBrand    = 'all';
    var activeSort     = 'featured';

    /* ── helpers ── */

    function updateCount(count) {
      if (!countDisplay) return;
      countDisplay.innerHTML =
        'Showing <strong>' + count + '</strong> product' + (count !== 1 ? 's' : '');
    }

    function getCards() {
      // Filter by category and brand
      return allCards.filter(function (card) {
        var cat   = card.getAttribute('data-category') || '';
        var brand = card.getAttribute('data-brand')    || '';
        var catOk   = activeCategory === 'all' || cat   === activeCategory;
        var brandOk = activeBrand    === 'all' || brand === activeBrand;
        return catOk && brandOk;
      });
    }

    function sortCards(cards) {
      var sorted = cards.slice();
      switch (activeSort) {
        case 'price-asc':
          sorted.sort(function (a, b) {
            return parseFloat(a.getAttribute('data-price') || 0) -
                   parseFloat(b.getAttribute('data-price') || 0);
          });
          break;
        case 'price-desc':
          sorted.sort(function (a, b) {
            return parseFloat(b.getAttribute('data-price') || 0) -
                   parseFloat(a.getAttribute('data-price') || 0);
          });
          break;
        case 'newest':
          sorted.sort(function (a, b) {
            var aNew = a.getAttribute('data-badge') === 'new' ? -1 : 1;
            var bNew = b.getAttribute('data-badge') === 'new' ? -1 : 1;
            return aNew - bNew;
          });
          break;
        default: // featured — bestsellers first, then rest
          sorted.sort(function (a, b) {
            var aFeat = a.getAttribute('data-badge') === 'bestseller' ? -1 : 1;
            var bFeat = b.getAttribute('data-badge') === 'bestseller' ? -1 : 1;
            return aFeat - bFeat;
          });
      }
      return sorted;
    }

    /* ── main render ── */

    // Inject fade-in keyframe once
    var style = document.createElement('style');
    style.textContent =
      '@keyframes fadeInCard{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}';
    document.head.appendChild(style);

    function render() {
      var visible = getCards();
      var sorted  = sortCards(visible);

      // Hide all first
      allCards.forEach(function (c) { c.style.display = 'none'; });

      // Re-append in sort order and show
      sorted.forEach(function (card, i) {
        grid.appendChild(card);
        card.style.display = '';
        card.style.animation = 'none';
        // Force reflow so animation restarts
        void card.offsetWidth;
        card.style.animation = 'fadeInCard 0.25s ease ' + (i * 40) + 'ms both';
      });

      updateCount(sorted.length);

      if (noResults) {
        noResults.style.display = sorted.length === 0 ? 'block' : 'none';
      }
    }

    /* ── event listeners ── */

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeCategory = btn.getAttribute('data-filter') || 'all';
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        render();
      });
    });

    if (brandSelect) {
      brandSelect.addEventListener('change', function () {
        activeBrand = brandSelect.value;
        render();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        activeSort = sortSelect.value;
        render();
      });
    }

    /* ── global reset (used by empty-state button) ── */
    window.resetFilters = function () {
      activeCategory = 'all';
      activeBrand    = 'all';
      activeSort     = 'featured';

      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      var allBtn = document.querySelector('.filter-btn[data-filter="all"]');
      if (allBtn) allBtn.classList.add('active');
      if (brandSelect) brandSelect.value = 'all';
      if (sortSelect)  sortSelect.value  = 'featured';

      render();
    };

    // Initial render
    render();
  });
})();
