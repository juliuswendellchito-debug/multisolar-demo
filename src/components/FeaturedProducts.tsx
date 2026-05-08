import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PRODUCTS } from '../lib/products'
import ProductCard from './ProductCard'

export default function FeaturedProducts() {
  const featured = PRODUCTS.filter(
    (p) => p.badge === 'bestseller' || p.badge === 'pro'
  ).slice(0, 4)

  return (
    <section className="py-20 bg-app">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12" style={{ padding: 'var(--header-pagging)' }}>
          <div>
            <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-2">
              Top Picks
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100">
              Featured Products
            </h2>
            <p className="text-slate-400 mt-2">
              Our most popular solar solutions, trusted by thousands of Filipino households
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-accent text-accent rounded-xl hover:bg-accent hover:text-app transition-all duration-200 font-semibold text-sm whitespace-nowrap"
          >
            View All Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
