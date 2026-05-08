import { Link } from 'react-router-dom'
import { Sun, ArrowRight, Phone, Mail } from 'lucide-react'
import HeroSection from '../components/HeroSection'
import WhyChooseUs from '../components/WhyChooseUs'
import FeaturedProducts from '../components/FeaturedProducts'
import SolarCalculator from '../components/SolarCalculator'
import Testimonials from '../components/Testimonials'

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <WhyChooseUs />
      <FeaturedProducts />
      <SolarCalculator />
      <Testimonials />

      {/* CTA Banner */}
      <section
        id="contact"
        className="relative py-20 overflow-hidden bg-gradient-to-br from-[#1a1000] via-[#2d1a00] to-[#1a0f00]"
      >
        {/* Accent glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-2xl mb-6">
            <Sun className="w-8 h-8 text-accent" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-100 mb-5">
            Ready to Go Solar?
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10">
            Join 5,000+ Filipino households and businesses that have already switched to clean, affordable solar energy. Our team is ready to design the perfect system for your needs.
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-12">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-app font-bold rounded-xl hover:bg-accent-light transition-colors duration-200 shadow-lg shadow-accent/25"
            >
              Shop Products
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="tel:+6328123456"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-slate-600 text-slate-200 font-semibold rounded-xl hover:border-accent hover:text-accent transition-all duration-200"
            >
              <Phone className="w-5 h-5" />
              Call Us Now
            </a>
          </div>

          {/* Contact row */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-slate-400">
            <a href="tel:+6328123456" className="flex items-center gap-2 hover:text-accent transition-colors">
              <Phone className="w-4 h-4" />
              (02) 8123-4567
            </a>
            <a href="mailto:hello@multisolar.ph" className="flex items-center gap-2 hover:text-accent transition-colors">
              <Mail className="w-4 h-4" />
              hello@multisolar.ph
            </a>
            <span>Mon–Sat, 8AM–6PM</span>
          </div>
        </div>
      </section>
    </div>
  )
}
