import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ChevronRight, ShoppingCart, Trash2, Minus, Plus,
  Tag, Truck, CheckCircle, X,
} from 'lucide-react'
import { useCartStore } from '../lib/store'

export default function CartPage() {
  const items = useCartStore((s) => s.items)
  const removeItem = useCartStore((s) => s.removeItem)
  const updateQty = useCartStore((s) => s.updateQty)
  const clearCart = useCartStore((s) => s.clearCart)
  const total = useCartStore((s) => s.total())

  const [promoCode, setPromoCode] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const [promoError, setPromoError] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)

  const discount = promoApplied ? total * 0.1 : 0
  const subtotalAfterDiscount = total - discount
  const vat = subtotalAfterDiscount * 0.12
  const shipping = subtotalAfterDiscount >= 50000 ? 0 : 2500
  const grandTotal = subtotalAfterDiscount + vat + shipping

  const handlePromo = () => {
    if (promoCode.trim().toUpperCase() === 'SOLAR10') {
      setPromoApplied(true)
      setPromoError('')
    } else {
      setPromoError('Invalid promo code. Try SOLAR10 for 10% off.')
      setPromoApplied(false)
    }
  }

  const handleCheckout = () => {
    clearCart()
    setShowSuccess(true)
  }

  return (
    <div className="min-h-screen bg-app pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link to="/" className="hover:text-accent transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-slate-300">Cart</span>
        </div>

        <h1 className="text-3xl font-extrabold text-slate-100 mb-8 flex items-center gap-3">
          <ShoppingCart className="w-8 h-8 text-accent" />
          Your Cart
          {items.length > 0 && (
            <span className="text-lg font-normal text-slate-400">
              ({items.reduce((a, i) => a + i.quantity, 0)} items)
            </span>
          )}
        </h1>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center gap-6">
            <ShoppingCart className="w-20 h-20 text-slate-700" />
            <div>
              <h2 className="text-2xl font-bold text-slate-300 mb-2">Your cart is empty</h2>
              <p className="text-slate-500">Add some solar products and start saving!</p>
            </div>
            <Link
              to="/products"
              className="px-8 py-3.5 bg-accent text-app font-bold rounded-xl hover:bg-accent-light transition-colors duration-200"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {/* Table Header (desktop) */}
              <div className="hidden md:grid grid-cols-12 gap-4 px-4 pb-2 text-xs font-semibold text-slate-500 uppercase tracking-wide border-b border-border">
                <div className="col-span-6">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-2 text-center">Qty</div>
                <div className="col-span-2 text-right">Subtotal</div>
              </div>

              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center p-4 bg-card rounded-2xl border border-border hover:border-border/80 transition-colors"
                >
                  {/* Product */}
                  <div className="md:col-span-6 flex items-center gap-4">
                    <Link to={`/products/${item.product.id}`}>
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-20 h-16 object-cover rounded-xl shrink-0 hover:opacity-80 transition-opacity"
                      />
                    </Link>
                    <div className="min-w-0">
                      <Link
                        to={`/products/${item.product.id}`}
                        className="text-sm font-semibold text-slate-100 hover:text-accent transition-colors line-clamp-2"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-xs text-slate-500 mt-0.5 capitalize">{item.product.category}</p>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="flex items-center gap-1 mt-1 text-xs text-slate-500 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-3 h-3" /> Remove
                      </button>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="md:col-span-2 flex items-center justify-between md:justify-center">
                    <span className="md:hidden text-xs text-slate-500">Price:</span>
                    <span className="text-sm font-semibold text-slate-300">
                      ₱{item.product.price.toLocaleString()}
                    </span>
                  </div>

                  {/* Qty */}
                  <div className="md:col-span-2 flex items-center justify-between md:justify-center gap-2">
                    <span className="md:hidden text-xs text-slate-500">Qty:</span>
                    <div className="flex items-center gap-1 bg-card2 border border-border rounded-xl p-1">
                      <button
                        onClick={() => updateQty(item.product.id, item.quantity - 1)}
                        className="w-7 h-7 flex items-center justify-center text-slate-400 hover:text-accent transition-colors rounded-lg"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center text-sm font-bold text-slate-100">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQty(item.product.id, item.quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center text-slate-400 hover:text-accent transition-colors rounded-lg"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Subtotal */}
                  <div className="md:col-span-2 flex items-center justify-between md:justify-end">
                    <span className="md:hidden text-xs text-slate-500">Subtotal:</span>
                    <span className="text-sm font-bold text-accent">
                      ₱{(item.product.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-card rounded-2xl border border-border p-6 space-y-5">
                <h2 className="text-lg font-bold text-slate-100">Order Summary</h2>

                {/* Promo Code */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">
                    Promo Code
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <input
                        type="text"
                        value={promoCode}
                        onChange={(e) => {
                          setPromoCode(e.target.value)
                          setPromoError('')
                        }}
                        placeholder="SOLAR10"
                        disabled={promoApplied}
                        className="w-full pl-9 pr-3 py-2.5 bg-card2 border border-border rounded-xl text-sm text-slate-200 placeholder-slate-600 outline-none focus:border-accent transition-colors disabled:opacity-60"
                      />
                    </div>
                    {promoApplied ? (
                      <button
                        onClick={() => { setPromoApplied(false); setPromoCode('') }}
                        className="px-3 py-2.5 bg-red-500/20 text-red-400 rounded-xl hover:bg-red-500/30 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        onClick={handlePromo}
                        className="px-4 py-2.5 bg-accent text-app font-semibold rounded-xl hover:bg-accent-light transition-colors text-sm"
                      >
                        Apply
                      </button>
                    )}
                  </div>
                  {promoApplied && (
                    <p className="mt-2 text-xs text-eco flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" /> 10% discount applied!
                    </p>
                  )}
                  {promoError && (
                    <p className="mt-2 text-xs text-red-400">{promoError}</p>
                  )}
                </div>

                {/* Line items */}
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-slate-400">
                    <span>Subtotal</span>
                    <span className="text-slate-200">₱{total.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-eco">
                      <span>Discount (10%)</span>
                      <span>-₱{Math.round(discount).toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-400">
                    <span>VAT (12%)</span>
                    <span className="text-slate-200">₱{Math.round(vat).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span className="flex items-center gap-1">
                      <Truck className="w-3.5 h-3.5" />
                      Shipping
                    </span>
                    {shipping === 0 ? (
                      <span className="text-eco font-semibold">FREE</span>
                    ) : (
                      <span className="text-slate-200">₱{shipping.toLocaleString()}</span>
                    )}
                  </div>
                  {shipping > 0 && (
                    <p className="text-xs text-slate-500">
                      Free shipping on orders ₱50,000+
                    </p>
                  )}
                  <div className="flex justify-between font-bold text-base pt-3 border-t border-border">
                    <span className="text-slate-100">Total</span>
                    <span className="text-accent">₱{Math.round(grandTotal).toLocaleString()}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full py-4 bg-accent text-app font-bold rounded-xl hover:bg-accent-light active:scale-[0.98] transition-all duration-200 text-sm shadow-lg shadow-accent/20"
                >
                  Place Order
                </button>

                <Link
                  to="/products"
                  className="block text-center text-sm text-slate-400 hover:text-accent transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card rounded-3xl border border-border p-10 max-w-md w-full text-center shadow-2xl">
            <div className="w-20 h-20 bg-eco/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-eco" />
            </div>
            <h2 className="text-2xl font-extrabold text-slate-100 mb-3">Order Placed!</h2>
            <p className="text-slate-400 mb-8">
              Thank you for your order! Our solar consultants will contact you within 24 hours to confirm details and schedule a site survey.
            </p>
            <Link
              to="/"
              onClick={() => setShowSuccess(false)}
              className="inline-block px-8 py-3.5 bg-accent text-app font-bold rounded-xl hover:bg-accent-light transition-colors duration-200"
            >
              Back to Home
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
