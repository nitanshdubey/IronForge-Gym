import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '₹1,499',
    period: '/month',
    desc: 'Perfect for beginners starting their fitness journey.',
    features: ['Gym floor access', 'Locker room access', 'Basic equipment use', '1 group class/week', 'App tracking access'],
    cta: 'Get Started',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '₹2,999',
    period: '/month',
    desc: 'For serious athletes who want premium access and coaching.',
    features: ['Full gym access', 'Unlimited group classes', '2 PT sessions/month', 'Nutrition consultation', 'Recovery bay access', 'Priority booking', 'Protein café discount'],
    cta: 'Join Pro',
    highlight: true,
  },
  {
    name: 'Elite',
    price: '₹5,999',
    period: '/month',
    desc: 'The complete performance package for champions.',
    features: ['24/7 gym access', 'Unlimited PT sessions', 'Custom meal plan', 'Body composition scans', 'VIP locker room', 'Spa & sauna access', 'Guest passes (2/month)', 'Priority trainer assignment'],
    cta: 'Go Elite',
    highlight: false,
  },
];

export default function MembershipPlans() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="membership" className="py-28 px-6 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-[#FF6B00] text-sm tracking-[0.3em] uppercase font-semibold">Pricing</span>
          <h2 className="font-heading text-[clamp(3rem,6vw,5rem)] mt-2">
            MEMBERSHIP <span className="gradient-text">PLANS</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Choose the plan that matches your ambition. Upgrade anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl p-8 transition-all duration-500 hover:-translate-y-2 ${
                plan.highlight
                  ? 'bg-gradient-to-b from-[#FF6B00]/20 to-[#CC0000]/10 border-2 border-[#FF6B00] orange-glow scale-105'
                  : 'glass hover:border-[#FF6B00]/30'
              } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FF6B00] text-white text-xs font-bold px-4 py-1.5 rounded-full tracking-widest uppercase">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-heading text-3xl text-white">{plan.name}</h3>
                <p className="text-gray-400 text-sm mt-1">{plan.desc}</p>
              </div>

              <div className="mb-8">
                <span className="font-heading text-6xl text-white">{plan.price}</span>
                <span className="text-gray-400 text-sm">{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-gray-300">
                    <Check className="w-4 h-4 text-[#FF6B00] flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block text-center font-semibold py-4 rounded-full transition-all duration-300 hover:scale-105 text-sm tracking-wide ${
                  plan.highlight
                    ? 'bg-[#FF6B00] text-white hover:bg-[#e05e00] orange-glow'
                    : 'border border-white/20 text-white hover:border-[#FF6B00] hover:text-[#FF6B00]'
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}