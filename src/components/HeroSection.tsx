import { Link } from 'react-router-dom'
import { ArrowRight, Zap, Shield, CreditCard, Star } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background photo */}
      <img
        src="/images/stux-solar-field-3381073.jpg"
        alt="Solar field"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-app/90 via-[#0f1f3d]/85 to-[#1a0f2e]/80" />

      {/* Solar ray lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute top-1/2 left-1/2 origin-left opacity-[0.04]"
            style={{
              width: '200%',
              height: '2px',
              background: 'linear-gradient(to right, #f59e0b, transparent)',
              transform: `translateY(-50%) rotate(${i * 22.5}deg)`,
            }}
          />
        ))}
      </div>

      {/* Glowing orb */}
      <div
        className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #f59e0b 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/30 rounded-full mb-6">
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">#1 Solar Provider in the Philippines</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-slate-100 leading-tight mb-6">
            Power Your World{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-light">
              with the Sun
            </span>
          </h1>

          {/* Subtext */}
          <p className="text-lg sm:text-xl text-slate-400 leading-relaxed mb-10 max-w-xl">
            Premium solar panels, inverters, and energy storage systems designed for Filipino homes and businesses. Cut your electricity bill by up to 90% — guaranteed.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 mb-16">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-app font-bold rounded-xl hover:bg-accent-light active:scale-[0.98] transition-all duration-200 text-base shadow-lg shadow-accent/25"
            >
              Shop Now
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="#calculator"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-slate-600 text-slate-200 font-semibold rounded-xl hover:border-accent hover:text-accent transition-all duration-200 text-base"
            >
              Calculate Savings
            </a>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { icon: Zap, value: '5,000+', label: 'Installations' },
              { icon: Shield, value: '15-Year', label: 'Warranty' },
              { icon: CreditCard, value: '₱0 Down', label: 'Available' },
              { icon: Star, value: '4.9★', label: 'Rating' },
            ].map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <div className="text-lg font-bold text-slate-100 leading-tight">{value}</div>
                  <div className="text-xs text-slate-500">{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-app to-transparent pointer-events-none" />
    </section>
  )
}
