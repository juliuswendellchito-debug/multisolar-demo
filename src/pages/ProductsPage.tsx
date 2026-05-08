import { useState, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronRight, SlidersHorizontal, X, Search } from 'lucide-react'
import { PRODUCTS, CATEGORIES } from '../lib/products'
import ProductCard from '../components/ProductCard'

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest'

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const initialCategory = searchParams.get('category') ?? 'all'
  const initialSearch = searchParams.get('search') ?? ''

  const [activeCategory, setActiveCategory] = useState(initialCategory)
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 300000])
  const [minRating, setMinRating] = useState(0)
  const [inStockOnly, setInStockOnly] = useState(false)
  const [sort, setSort] = useState<SortOption>('featured')
  const [searchQuery, setSearchQuery] = useState(initialSearch)

  const filtered = useMemo(() => {
    let list = [...PRODUCTS]

    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
    }

    // Category
    if (activeCategory !== 'all') {
      list = list.filter((p) => p.category === activeCategory)
    }

    // Price
    list = list.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    )

    // Rating
    if (minRating > 0) {
      list = list.filter((p) => p.rating >= minRating)
    }

    // Stock
    if (inStockOnly) {
      list = list.filter((p) => p.inStock)
    }

    // Sort
    switch (sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        list.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        list.sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
        list = list.filter((p) => p.badge === 'new').concat(list.filter((p) => p.badge !== 'new'))
        break
      default:
        // featured: bestsellers first
        list = list.filter((p) => p.badge === 'bestseller').concat(
          list.filter((p) => p.badge !== 'bestseller')
        )
    }

    return list
  }, [searchQuery, activeCategory, priceRange, minRating, inStockOnly, sort])

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat)
    setSearchParams(cat !== 'all' ? { category: cat } : {})
  }

  const Sidebar = () => (
    <div className="space-y-8">
      {/* Search */}
      <div>
        <h3 className="text-slate-100 font-semibold mb-3 text-sm uppercase tracking-wide">Search</h3>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products…"
            className="w-full pl-9 pr-3 py-2.5 bg-card2 border border-border rounded-xl text-sm text-slate-200 placeholder-slate-500 outline-none focus:border-accent transition-colors"
          />
        </div>
      </div>

      {/* Category */}
      <div>
        <h3 className="text-slate-100 font-semibold mb-3 text-sm uppercase tracking-wide">Category</h3>
        <div className="space-y-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors duration-200 ${
                activeCategory === cat.id
                  ? 'bg-accent text-app font-semibold'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-card2'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-slate-100 font-semibold mb-3 text-sm uppercase tracking-wide">Price Range</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-slate-400">₱{priceRange[0].toLocaleString()}</span>
            <span className="text-slate-600">—</span>
            <span className="text-slate-400">₱{priceRange[1].toLocaleString()}</span>
          </div>
          <input
            type="range"
            min={0}
            max={300000}
            step={5000}
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
            className="w-full h-2 appearance-none rounded-full outline-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #f59e0b ${(priceRange[1] / 300000) * 100}%, #334155 ${(priceRange[1] / 300000) * 100}%)`,
            }}
          />
        </div>
      </div>

      {/* Minimum Rating */}
      <div>
        <h3 className="text-slate-100 font-semibold mb-3 text-sm uppercase tracking-wide">Min Rating</h3>
        <div className="space-y-1">
          {[0, 4, 4.5, 4.8].map((r) => (
            <button
              key={r}
              onClick={() => setMinRating(r)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors duration-200 ${
                minRating === r
                  ? 'bg-accent text-app font-semibold'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-card2'
              }`}
            >
              {r === 0 ? 'All Ratings' : `${r}★ & above`}
            </button>
          ))}
        </div>
      </div>

      {/* In Stock */}
      <div>
        <h3 className="text-slate-100 font-semibold mb-3 text-sm uppercase tracking-wide">Availability</h3>
        <label className="flex items-center gap-3 cursor-pointer group">
          <div
            onClick={() => setInStockOnly(!inStockOnly)}
            className={`w-10 h-6 rounded-full transition-colors duration-200 relative flex-shrink-0 ${
              inStockOnly ? 'bg-accent' : 'bg-card2'
            }`}
          >
            <div
              className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${
                inStockOnly ? 'translate-x-5' : 'translate-x-1'
              }`}
            />
          </div>
          <span className="text-sm text-slate-300 group-hover:text-slate-100 transition-colors">
            In Stock Only
          </span>
        </label>
      </div>

      {/* Reset */}
      <button
        onClick={() => {
          setActiveCategory('all')
          setPriceRange([0, 300000])
          setMinRating(0)
          setInStockOnly(false)
          setSearchQuery('')
          setSearchParams({})
        }}
        className="w-full py-2.5 border border-border text-slate-400 hover:text-slate-100 hover:border-accent rounded-xl text-sm transition-colors duration-200"
      >
        Reset Filters
      </button>
    </div>
  )

  return (
    <div className="min-h-screen bg-app pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link to="/" className="hover:text-accent transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-slate-300">Products</span>
        </div>

        {/* Page title + controls */}
        <div className="flex items-end justify-between mb-8 gap-4 flex-wrap">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-100">Solar Products</h1>
            <p className="text-slate-400 mt-1">{filtered.length} products found</p>
          </div>
          <div className="flex items-center gap-3">
            {/* Mobile filter toggle */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-2.5 bg-card border border-border rounded-xl text-sm text-slate-300 hover:border-accent hover:text-accent transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>

            {/* Sort */}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="px-4 py-2.5 bg-card border border-border rounded-xl text-sm text-slate-300 outline-none focus:border-accent transition-colors cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-24 bg-card rounded-2xl border border-border p-6">
              <Sidebar />
            </div>
          </aside>

          {/* Mobile Sidebar Overlay */}
          {sidebarOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div
                className="absolute inset-0 bg-black/60"
                onClick={() => setSidebarOpen(false)}
              />
              <div className="absolute left-0 top-0 bottom-0 w-80 max-w-full bg-card border-r border-border overflow-y-auto">
                <div className="flex items-center justify-between p-6 border-b border-border">
                  <h2 className="font-bold text-slate-100">Filters</h2>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="p-2 text-slate-400 hover:text-slate-100"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="p-6">
                  <Sidebar />
                </div>
              </div>
            </div>
          )}

          {/* Product Grid */}
          <main className="flex-1 min-w-0">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center gap-4">
                <Search className="w-16 h-16 text-slate-600" />
                <h3 className="text-xl font-bold text-slate-300">No products found</h3>
                <p className="text-slate-500">Try adjusting your filters or search query.</p>
                <button
                  onClick={() => {
                    setActiveCategory('all')
                    setPriceRange([0, 300000])
                    setMinRating(0)
                    setInStockOnly(false)
                    setSearchQuery('')
                    setSearchParams({})
                  }}
                  className="px-5 py-2.5 bg-accent text-app font-semibold rounded-xl hover:bg-accent-light transition-colors text-sm"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
