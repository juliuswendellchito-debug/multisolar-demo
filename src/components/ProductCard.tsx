import { Link } from 'react-router-dom'
import { Heart, ShoppingCart, Star, StarHalf } from 'lucide-react'
import { useCartStore } from '../lib/store'
import type { Product } from '../lib/products'

interface Props {
  product: Product
}

function StarRating({ rating }: { rating: number }) {
  const stars = []
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(<Star key={i} className="w-3.5 h-3.5 fill-accent text-accent" />)
    } else if (rating >= i - 0.5) {
      stars.push(<StarHalf key={i} className="w-3.5 h-3.5 fill-accent text-accent" />)
    } else {
      stars.push(<Star key={i} className="w-3.5 h-3.5 text-slate-600" />)
    }
  }
  return <div className="flex items-center gap-0.5">{stars}</div>
}

const BADGE_STYLES: Record<string, string> = {
  bestseller: 'bg-accent text-app',
  new: 'bg-eco text-white',
  sale: 'bg-red-500 text-white',
  pro: 'bg-purple-600 text-white',
}

const BADGE_LABELS: Record<string, string> = {
  bestseller: 'Best Seller',
  new: 'New',
  sale: 'Sale',
  pro: 'Pro',
}

const CATEGORY_LABELS: Record<string, string> = {
  panels: 'Solar Panel',
  inverters: 'Inverter',
  batteries: 'Battery',
  kits: 'Complete Kit',
  accessories: 'Accessory',
}

export default function ProductCard({ product }: Props) {
  const addItem = useCartStore((s) => s.addItem)
  const toggleWishlist = useCartStore((s) => s.toggleWishlist)
  const wishlist = useCartStore((s) => s.wishlist)
  const isWishlisted = wishlist.has(product.id)

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null

  return (
    <div className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-xl hover:shadow-accent/5 flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3] bg-card2">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Out of stock overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="px-4 py-2 bg-slate-700 text-slate-300 font-semibold rounded-full text-sm">
              Out of Stock
            </span>
          </div>
        )}

        {/* Badge */}
        {product.badge && (
          <span
            className={`absolute top-3 left-3 px-2.5 py-1 text-xs font-bold rounded-full ${BADGE_STYLES[product.badge]}`}
          >
            {BADGE_LABELS[product.badge]}
          </span>
        )}

        {/* Discount badge */}
        {discount && (
          <span className="absolute top-3 left-3 px-2.5 py-1 text-xs font-bold rounded-full bg-red-500 text-white">
            -{discount}%
          </span>
        )}

        {/* Wishlist button */}
        <button
          onClick={() => toggleWishlist(product.id)}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 ${
            isWishlisted
              ? 'bg-red-500 text-white shadow-lg'
              : 'bg-black/50 text-white hover:bg-red-500 opacity-0 group-hover:opacity-100'
          }`}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Category tag */}
        <span className="text-xs font-medium text-eco uppercase tracking-wide mb-1">
          {CATEGORY_LABELS[product.category]}
        </span>

        {/* Name */}
        <h3 className="text-slate-100 font-semibold text-sm leading-snug mb-1 line-clamp-2">
          {product.name}
        </h3>

        {/* Short desc */}
        <p className="text-slate-400 text-xs leading-relaxed mb-3 line-clamp-2 flex-1">
          {product.shortDesc}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <StarRating rating={product.rating} />
          <span className="text-xs text-slate-400">
            {product.rating} ({product.reviewCount.toLocaleString()})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-lg font-bold text-accent">
            ₱{product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-slate-500 line-through">
              ₱{product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={() => product.inStock && addItem(product)}
            disabled={!product.inStock}
            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
              product.inStock
                ? 'bg-accent text-app hover:bg-accent-light active:scale-95'
                : 'bg-card2 text-slate-500 cursor-not-allowed'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </button>
          <Link
            to={`/products/${product.id}`}
            className="px-3 py-2.5 rounded-xl text-sm font-semibold border border-border text-slate-300 hover:border-accent hover:text-accent transition-all duration-200"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  )
}
