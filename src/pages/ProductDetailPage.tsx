import { useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import {
  ChevronRight, Star, StarHalf, ShoppingCart, Heart, Shield,
  Truck, RotateCcw, Minus, Plus, Check,
} from 'lucide-react'
import { PRODUCTS } from '../lib/products'
import { useCartStore } from '../lib/store'
import ProductCard from '../components/ProductCard'

const BADGE_STYLES: Record<string, string> = {
  bestseller: 'bg-accent text-app',
  new: 'bg-eco text-white',
  sale: 'bg-red-500 text-white',
  pro: 'bg-purple-600 text-white',
}
const BADGE_LABELS: Record<string, string> = {
  bestseller: 'Best Seller',
  new: 'New',
  sale: 'On Sale',
  pro: 'Pro',
}

function StarRating({ rating, count }: { rating: number; count: number }) {
  const stars = []
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) stars.push(<Star key={i} className="w-4 h-4 fill-accent text-accent" />)
    else if (rating >= i - 0.5) stars.push(<StarHalf key={i} className="w-4 h-4 fill-accent text-accent" />)
    else stars.push(<Star key={i} className="w-4 h-4 text-slate-600" />)
  }
  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-0.5">{stars}</div>
      <span className="text-slate-400 text-sm">
        {rating} ({count.toLocaleString()} reviews)
      </span>
    </div>
  )
}

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const product = PRODUCTS.find((p) => p.id === id)

  const [qty, setQty] = useState(1)
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'warranty'>('description')
  const [selectedThumb, setSelectedThumb] = useState(0)
  const [addedToCart, setAddedToCart] = useState(false)

  const addItem = useCartStore((s) => s.addItem)
  const toggleWishlist = useCartStore((s) => s.toggleWishlist)
  const wishlist = useCartStore((s) => s.wishlist)

  if (!product) return <Navigate to="/products" replace />

  const isWishlisted = wishlist.has(product.id)

  // Generate 3 thumbnail variations using different image filters via CSS
  const thumbnails = [
    product.image,
    product.image.replace('/600/400', '/601/400'),
    product.image.replace('/600/400', '/602/400'),
  ]

  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 3)

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addItem(product)
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2500)
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null

  return (
    <div className="min-h-screen bg-app pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link to="/" className="hover:text-accent transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/products" className="hover:text-accent transition-colors">Products</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-slate-300 line-clamp-1">{product.name}</span>
        </div>

        {/* Main layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left — Images */}
          <div className="space-y-4">
            {/* Main image */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-card border border-border">
              <img
                src={thumbnails[selectedThumb]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <span className={`absolute top-4 left-4 px-3 py-1.5 text-xs font-bold rounded-full ${BADGE_STYLES[product.badge]}`}>
                  {BADGE_LABELS[product.badge]}
                </span>
              )}
              {discount && (
                <span className="absolute top-4 right-4 px-3 py-1.5 bg-red-500 text-white text-xs font-bold rounded-full">
                  -{discount}%
                </span>
              )}
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3">
              {thumbnails.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedThumb(i)}
                  className={`flex-1 aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                    selectedThumb === i ? 'border-accent' : 'border-border hover:border-slate-400'
                  }`}
                >
                  <img src={src} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right — Details */}
          <div>
            {/* Category */}
            <span className="text-eco text-sm font-semibold uppercase tracking-wide">
              {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
            </span>

            {/* Name */}
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 mt-2 mb-3 leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="mb-4">
              <StarRating rating={product.rating} count={product.reviewCount} />
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-4">
              <span className="text-3xl font-extrabold text-accent">
                ₱{product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-slate-500 line-through">
                  ₱{product.originalPrice.toLocaleString()}
                </span>
              )}
              {discount && (
                <span className="px-2.5 py-1 bg-red-500/20 text-red-400 text-sm font-bold rounded-full">
                  Save {discount}%
                </span>
              )}
            </div>

            {/* Short desc */}
            <p className="text-slate-400 leading-relaxed mb-6">{product.shortDesc}</p>

            {/* Stock status */}
            <div className="flex items-center gap-2 mb-6">
              {product.inStock ? (
                <>
                  <div className="w-2 h-2 bg-eco rounded-full animate-pulse" />
                  <span className="text-sm text-eco font-medium">In Stock — Ready to ship</span>
                </>
              ) : (
                <>
                  <div className="w-2 h-2 bg-red-500 rounded-full" />
                  <span className="text-sm text-red-400 font-medium">Out of Stock</span>
                </>
              )}
            </div>

            {/* Quantity + Actions */}
            {product.inStock && (
              <>
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1 bg-card2 border border-border rounded-xl p-1">
                    <button
                      onClick={() => setQty(Math.max(1, qty - 1))}
                      className="w-9 h-9 flex items-center justify-center text-slate-300 hover:text-accent transition-colors rounded-lg"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center font-bold text-slate-100">{qty}</span>
                    <button
                      onClick={() => setQty(qty + 1)}
                      className="w-9 h-9 flex items-center justify-center text-slate-300 hover:text-accent transition-colors rounded-lg"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="text-sm text-slate-500">
                    Subtotal: <span className="text-accent font-bold">₱{(product.price * qty).toLocaleString()}</span>
                  </span>
                </div>

                <div className="flex gap-3 mb-6">
                  <button
                    onClick={handleAddToCart}
                    className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm transition-all duration-200 ${
                      addedToCart
                        ? 'bg-eco text-white'
                        : 'bg-accent text-app hover:bg-accent-light active:scale-[0.98]'
                    }`}
                  >
                    {addedToCart ? (
                      <>
                        <Check className="w-5 h-5" /> Added to Cart!
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-5 h-5" /> Add to Cart
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className={`w-14 flex items-center justify-center rounded-xl border-2 transition-all duration-200 ${
                      isWishlisted
                        ? 'bg-red-500/20 border-red-500 text-red-400'
                        : 'border-border text-slate-400 hover:border-red-500 hover:text-red-400'
                    }`}
                    aria-label="Wishlist"
                  >
                    <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </>
            )}

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Shield, text: product.warranty.split(';')[0] },
                { icon: Truck, text: 'Free delivery Metro Manila' },
                { icon: RotateCcw, text: '30-day returns' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex flex-col items-center gap-2 p-3 bg-card2 rounded-xl border border-border text-center">
                  <Icon className="w-5 h-5 text-accent" />
                  <span className="text-xs text-slate-400 leading-snug">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-16">
          <div className="flex border-b border-border mb-6 gap-1">
            {(['description', 'specs', 'warranty'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-3 text-sm font-semibold capitalize transition-all duration-200 border-b-2 -mb-px ${
                  activeTab === tab
                    ? 'border-accent text-accent'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab === 'specs' ? 'Specifications' : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {activeTab === 'description' && (
            <div className="max-w-3xl">
              <p className="text-slate-300 leading-relaxed">{product.description}</p>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="max-w-3xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-border rounded-xl overflow-hidden border border-border">
                {Object.entries(product.specs).map(([key, val], idx) => (
                  <div
                    key={key}
                    className={`flex gap-4 p-4 ${idx % 2 === 0 ? 'bg-card' : 'bg-card2'}`}
                  >
                    <span className="text-sm text-slate-500 shrink-0 w-40">{key}</span>
                    <span className="text-sm text-slate-200 font-medium">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'warranty' && (
            <div className="max-w-3xl space-y-4">
              <div className="p-5 bg-card2 rounded-2xl border border-border">
                <div className="flex items-center gap-3 mb-3">
                  <Shield className="w-6 h-6 text-accent" />
                  <h3 className="font-bold text-slate-100">Warranty Coverage</h3>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">{product.warranty}</p>
              </div>
              <div className="p-5 bg-card2 rounded-2xl border border-border">
                <h3 className="font-bold text-slate-100 mb-3">What's Covered</h3>
                <ul className="space-y-2">
                  {[
                    'Manufacturing defects in materials and workmanship',
                    'Power output degradation below warranted level',
                    'Premature corrosion of frame and mounting components',
                    'Delamination and cell cracking under normal use',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-300">
                      <Check className="w-4 h-4 text-eco shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-5 bg-card2 rounded-2xl border border-border">
                <h3 className="font-bold text-slate-100 mb-3">How to Claim</h3>
                <p className="text-sm text-slate-400">
                  Contact our support team at warranty@multisolar.ph with your order number, installation photos, and a description of the issue. Our team will respond within 2 business days and arrange inspection if necessary.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div>
            <h2 className="text-2xl font-extrabold text-slate-100 mb-6">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
