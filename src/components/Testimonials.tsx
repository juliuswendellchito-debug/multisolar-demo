import { Star, Quote } from 'lucide-react'

const TESTIMONIALS = [
  {
    name: 'Maria Santos',
    location: 'Quezon City, Metro Manila',
    rating: 5,
    quote:
      'I was skeptical at first, but my Meralco bill dropped from ₱12,000 to ₱1,800 in the very first month. The installation team finished in a single day and left everything spotless. Multi-Solar is the real deal.',
    savings: '₱10,200/month',
    system: '5kW Residential System',
    avatar: 'https://picsum.photos/seed/customer-maria/80/80',
  },
  {
    name: 'Roberto Reyes',
    location: 'Cebu City, Cebu',
    rating: 5,
    quote:
      'Running a cold storage facility, electricity was our biggest expense — over ₱180,000 a month. After going solar with Multi-Solar\'s commercial bundle, we\'re paying ₱40,000 and our ROI will complete in under 4 years.',
    savings: '₱140,000/month',
    system: '50kW Commercial Bundle',
    avatar: 'https://picsum.photos/seed/customer-roberto/80/80',
  },
  {
    name: 'Liza Villanueva',
    location: 'Davao City, Davao del Sur',
    rating: 5,
    quote:
      "The free site survey convinced me this company knows what they're doing. They identified that my west-facing roof would need optimizers — and included them in the quote at no extra cost. Honest and professional.",
    savings: '₱8,500/month',
    system: '3kW Starter Home Kit',
    avatar: 'https://picsum.photos/seed/customer-liza/80/80',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-app">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-2">
            Customer Stories
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 mb-4">
            Real Savings, Real People
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Don't take our word for it — hear directly from homeowners and business owners who've made the switch.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="relative p-6 bg-card rounded-2xl border border-border hover:border-accent/40 transition-all duration-300 hover:shadow-xl hover:shadow-accent/5"
            >
              {/* Quote icon */}
              <Quote className="absolute top-5 right-5 w-8 h-8 text-accent/20" />

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-slate-300 text-sm leading-relaxed mb-6 italic">
                "{t.quote}"
              </p>

              {/* Savings badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-eco/10 border border-eco/30 rounded-full mb-5">
                <span className="w-2 h-2 bg-eco rounded-full animate-pulse" />
                <span className="text-xs font-bold text-eco">Saving {t.savings}</span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border-2 border-accent/30"
                />
                <div>
                  <p className="text-slate-100 font-semibold text-sm">{t.name}</p>
                  <p className="text-slate-500 text-xs">{t.location}</p>
                  <p className="text-accent text-xs mt-0.5">{t.system}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
