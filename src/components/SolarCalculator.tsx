import { useState } from 'react'
import { Calculator, TrendingDown, Clock, PiggyBank } from 'lucide-react'

export default function SolarCalculator() {
  const [monthlyBill, setMonthlyBill] = useState(5000)

  const savingsRate = 0.70 // 70% reduction for a well-sized system
  const monthlyBillReduction = 0.30 // conservative estimate shown to user
  const monthlySavings = Math.round(monthlyBill * monthlyBillReduction)
  const annualSavings = monthlySavings * 12

  // System cost rough estimate: 10x monthly bill, capped at 300k
  const estimatedSystemCost = Math.min(Math.round(monthlyBill * 10 / 1000) * 1000, 300000)
  const paybackYears = estimatedSystemCost > 0 ? (estimatedSystemCost / annualSavings).toFixed(1) : '0'
  const tenYearSavings = annualSavings * 10 - estimatedSystemCost

  return (
    <section id="calculator" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/30 rounded-full mb-4">
              <Calculator className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">Free Tool</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 mb-4">
              Solar Savings Calculator
            </h2>
            <p className="text-slate-400">
              Enter your average monthly electricity bill to see how much you could save with solar.
            </p>
          </div>

          {/* Calculator card */}
          <div className="bg-card2 rounded-3xl border border-border p-8">
            {/* Input */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-slate-300 mb-3">
                Monthly Electricity Bill (₱)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-accent font-bold text-lg">₱</span>
                <input
                  type="number"
                  min={500}
                  max={500000}
                  step={500}
                  value={monthlyBill}
                  onChange={(e) => setMonthlyBill(Math.max(500, Number(e.target.value)))}
                  className="w-full pl-10 pr-4 py-4 bg-card border border-border rounded-xl text-xl font-bold text-slate-100 outline-none focus:border-accent transition-colors"
                />
              </div>

              {/* Slider */}
              <input
                type="range"
                min={500}
                max={200000}
                step={500}
                value={monthlyBill}
                onChange={(e) => setMonthlyBill(Number(e.target.value))}
                className="w-full mt-4 h-2 appearance-none rounded-full outline-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #f59e0b ${(monthlyBill / 200000) * 100}%, #334155 ${(monthlyBill / 200000) * 100}%)`,
                }}
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>₱500</span>
                <span>₱200,000</span>
              </div>
            </div>

            {/* Results */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  icon: TrendingDown,
                  label: 'Monthly Savings',
                  value: `₱${monthlySavings.toLocaleString()}`,
                  sub: '~30% bill reduction',
                  color: 'text-eco',
                  bg: 'bg-eco/10',
                  border: 'border-eco/30',
                },
                {
                  icon: Clock,
                  label: 'Payback Period',
                  value: `${paybackYears} years`,
                  sub: `Est. system: ₱${estimatedSystemCost.toLocaleString()}`,
                  color: 'text-accent',
                  bg: 'bg-accent/10',
                  border: 'border-accent/30',
                },
                {
                  icon: PiggyBank,
                  label: '10-Year Net Savings',
                  value: tenYearSavings > 0 ? `₱${Math.round(tenYearSavings).toLocaleString()}` : '—',
                  sub: 'After system cost',
                  color: 'text-blue-400',
                  bg: 'bg-blue-400/10',
                  border: 'border-blue-400/30',
                },
              ].map(({ icon: Icon, label, value, sub, color, bg, border }) => (
                <div
                  key={label}
                  className={`p-5 ${bg} border ${border} rounded-2xl text-center transition-all duration-300`}
                >
                  <div className={`inline-flex items-center justify-center w-10 h-10 ${bg} rounded-xl mb-3`}>
                    <Icon className={`w-5 h-5 ${color}`} />
                  </div>
                  <p className="text-xs text-slate-400 mb-1">{label}</p>
                  <p className={`text-2xl font-extrabold ${color} mb-1`}>{value}</p>
                  <p className="text-xs text-slate-500">{sub}</p>
                </div>
              ))}
            </div>

            <p className="text-center text-xs text-slate-500 mt-6">
              * Estimates based on average Philippine solar irradiance and Meralco residential rates. Get a precise quote with our free site survey.
            </p>

            <div className="mt-6 text-center">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-app font-bold rounded-xl hover:bg-accent-light transition-colors duration-200"
              >
                Get Your Free Quote
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
