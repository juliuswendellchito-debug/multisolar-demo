import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { X, ShoppingCart, Minus, Plus, Trash2, CheckCircle } from 'lucide-react'
import { useCartStore } from '../lib/store'

export default function CartDrawer() {
  const cartOpen = useCartStore((s) => s.cartOpen)
  const setCartOpen = useCartStore((s) => s.setCartOpen)
  const items = useCartStore((s) => s.items)
  const removeItem = useCartStore((s) => s.removeItem)
  const updateQty = useCartStore((s) => s.updateQty)
  const clearCart = useCartStore((s) => s.clearCart)
  const total = useCartStore((s) => s.total())

  const [toast, setToast] = useState(false)

  // Prevent body scroll when open
  useEffect(() => {
    document.body.style.overflow = cartOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [cartOpen])

  const vat = total * 0.12
  const grandTotal = total + vat

  const handleCheckout = () => {
    clearCart()
    setToast(true)
    setTimeout(() => {
      setToast(false)
      setCartOpen(false)
    }, 3500)
  }

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          cartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setCartOpen(false)}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-card shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${
          cartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border shrink-0">
          <div className="flex items-center gap-3">
            <ShoppingCart className="w-5 h-5 text-accent" />
            <h2 className="text-lg font-bold text-slate-100">Your Cart</h2>
            {items.length > 0 && (
              <span className="px-2 py-0.5 bg-accent text-app text-xs font-bold rounded-full">
                {items.reduce((a, i) => a + i.quantity, 0)}
              </span>
            )}
          </div>
          <button
            onClick={() => setCartOpen(false)}
            className="p-2 text-slate-400 hover:text-slate-100 hover:bg-card2 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toast success */}
        {toast && (
          <div className="mx-4 mt-4 p-4 bg-eco/20 border border-eco/40 rounded-xl flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-eco shrink-0" />
            <p className="text-sm text-eco font-medium">
              Order placed! We'll contact you shortly.
            </p>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4 py-12">
              <ShoppingCart className="w-16 h-16 text-slate-600" />
              <div>
                <p className="text-slate-300 font-semibold mb-1">Your cart is empty</p>
                <p className="text-slate-500 text-sm">Add solar products to get started</p>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="px-5 py-2.5 bg-accent text-app font-semibold rounded-xl hover:bg-accent-light transition-colors text-sm"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.product.id}
                className="flex gap-3 p-3 bg-card2 rounded-xl border border-border"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-16 h-16 object-cover rounded-lg shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-100 leading-snug mb-1 line-clamp-2">
                    {item.product.name}
                  </p>
                  <p className="text-accent font-bold text-sm mb-2">
                    ₱{item.product.price.toLocaleString()}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => updateQty(item.product.id, item.quantity - 1)}
                        className="w-7 h-7 flex items-center justify-center bg-card border border-border rounded-lg text-slate-300 hover:text-accent hover:border-accent transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold text-slate-100">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQty(item.product.id, item.quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center bg-card border border-border rounded-lg text-slate-300 hover:text-accent hover:border-accent transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="p-1.5 text-slate-500 hover:text-red-400 transition-colors rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border px-6 py-5 shrink-0 space-y-3">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal</span>
                <span className="text-slate-200">₱{total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>VAT (12%)</span>
                <span className="text-slate-200">₱{Math.round(vat).toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-bold text-base pt-2 border-t border-border">
                <span className="text-slate-100">Total</span>
                <span className="text-accent">₱{Math.round(grandTotal).toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full py-3.5 bg-accent text-app font-bold rounded-xl hover:bg-accent-light active:scale-[0.98] transition-all duration-200 text-sm"
            >
              Proceed to Checkout
            </button>
            <button
              onClick={() => setCartOpen(false)}
              className="w-full py-2.5 text-sm text-slate-400 hover:text-slate-200 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  )
}
