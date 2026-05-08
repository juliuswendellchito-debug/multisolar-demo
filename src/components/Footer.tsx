import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Sun, Mail, Phone, MapPin, Facebook, Youtube, Instagram, CheckCircle } from 'lucide-react'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) {
      setSubscribed(true)
      setEmail('')
      setTimeout(() => setSubscribed(false), 4000)
    }
  }

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Sun className="w-7 h-7 text-accent" />
              <span className="text-lg font-bold text-accent">Multi-Solar</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              Power Your World with the Sun. Philippines' most trusted solar energy solutions provider since 2015.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-9 h-9 bg-card2 rounded-lg flex items-center justify-center text-slate-400 hover:bg-accent hover:text-app transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-card2 rounded-lg flex items-center justify-center text-slate-400 hover:bg-accent hover:text-app transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-card2 rounded-lg flex items-center justify-center text-slate-400 hover:bg-accent hover:text-app transition-colors duration-200"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-slate-100 font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Home', to: '/' },
                { label: 'All Products', to: '/products' },
                { label: 'Solar Calculator', to: '/#calculator' },
                { label: 'About Us', to: '/#about' },
                { label: 'Testimonials', to: '/#testimonials' },
                { label: 'Contact', to: '/#contact' },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-sm text-slate-400 hover:text-accent transition-colors duration-200"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-slate-100 font-semibold mb-4">Products</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Solar Panels', q: 'panels' },
                { label: 'Inverters', q: 'inverters' },
                { label: 'Batteries', q: 'batteries' },
                { label: 'Complete Kits', q: 'kits' },
                { label: 'Accessories', q: 'accessories' },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    to={`/products?category=${l.q}`}
                    className="text-sm text-slate-400 hover:text-accent transition-colors duration-200"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div>
            <h4 className="text-slate-100 font-semibold mb-4">Get in Touch</h4>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span className="text-sm text-slate-400">
                  3F Solar Tower, Ortigas Ave, Pasig City, Metro Manila 1605
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <a href="tel:+6328123456" className="text-sm text-slate-400 hover:text-accent transition-colors">
                  (02) 8123-4567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <a href="mailto:hello@multisolar.ph" className="text-sm text-slate-400 hover:text-accent transition-colors">
                  hello@multisolar.ph
                </a>
              </li>
            </ul>

            <h5 className="text-slate-100 font-medium text-sm mb-3">Newsletter</h5>
            {subscribed ? (
              <div className="flex items-center gap-2 text-eco text-sm">
                <CheckCircle className="w-4 h-4" />
                Thank you for subscribing!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 text-sm bg-card2 border border-border rounded-lg text-slate-200 placeholder-slate-500 outline-none focus:border-accent transition-colors"
                  required
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-accent text-app text-sm font-semibold rounded-lg hover:bg-accent-light transition-colors duration-200"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © 2026 Multi-Solar Philippines. All rights reserved. DTI Reg. No. 2015-12345.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 mr-1">We accept:</span>
            {/* Payment icons as styled text badges */}
            {['Visa', 'Mastercard', 'GCash', 'Maya'].map((p) => (
              <span
                key={p}
                className="px-2 py-1 text-[10px] font-bold bg-card2 text-slate-300 rounded border border-border"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
