import { Award, Shield, Search, Headphones } from 'lucide-react'

const FEATURES = [
  {
    icon: Award,
    title: 'Certified Installers',
    description:
      'All our engineers hold TESDA NC-II Solar PV Installation certification and undergo 40-hour factory training each year. Your system is built to last.',
    color: 'text-accent',
    bg: 'bg-accent/10',
  },
  {
    icon: Shield,
    title: '15-Year Warranty',
    description:
      'We stand behind every installation with an industry-leading 15-year workmanship warranty — covering materials, labor, and roof penetration integrity.',
    color: 'text-eco',
    bg: 'bg-eco/10',
  },
  {
    icon: Search,
    title: 'Free Site Survey',
    description:
      "Our engineers visit your property to assess roof orientation, shading, structural load, and electrical capacity — 100% free, no obligation to buy.",
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description:
      'Solar problems don\'t wait for business hours. Our technical helpdesk is staffed around the clock via phone, chat, and WhatsApp — even on holidays.',
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
  },
]

export default function WhyChooseUs() {
  return (
    <section id="about" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-2">
            Why Multi-Solar
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 mb-4">
            Built on Trust, Powered by Expertise
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Since 2015, we've installed over 5,000 solar systems across Luzon, Visayas, and Mindanao.
            Here's what sets us apart from the rest.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden mb-12 h-64 sm:h-80">
          <img
            src="/images/solarimo-solar-4824604.jpg"
            alt="Solar installation"
            className="w-full h-full object-cover object-center"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map(({ icon: Icon, title, description, color, bg }) => (
            <div
              key={title}
              className="p-6 bg-card2 rounded-2xl border border-border hover:border-accent/40 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5 group"
            >
              <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}>
                <Icon className={`w-6 h-6 ${color}`} />
              </div>
              <h3 className="text-slate-100 font-bold text-lg mb-3">{title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
