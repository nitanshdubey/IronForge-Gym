import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Quote } from 'lucide-react';

const stories = [
  {
    name: 'Karan Mehta',
    result: 'Lost 22kg in 4 months',
    quote: "IronForge didn't just change my body — it changed my entire mindset. The trainers are on another level.",
    before: 'https://images.unsplash.com/photo-1603217040830-bfd3b08af0f0?w=300&q=80',
    after: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=300&q=80',
    rating: 5,
  },
  {
    name: 'Ananya Singh',
    result: 'Gained lean muscle in 3 months',
    quote: "The women's fitness program here is genuinely world-class. I've never felt stronger or more confident.",
    before: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=300&q=80',
    after: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=300&q=80',
    rating: 5,
  },
  {
    name: 'Rohit Joshi',
    result: 'Hit 140kg deadlift in 6 months',
    quote: "Best investment I've made. The strength zone and coaching here is on par with professional facilities.",
    before: 'https://images.unsplash.com/photo-1590239926044-4131d0b86e42?w=300&q=80',
    after: 'https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?w=300&q=80',
    rating: 5,
  },
];

export default function SuccessStories() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-28 px-6 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-[#FF6B00] text-sm tracking-[0.3em] uppercase font-semibold">Transformations</span>
          <h2 className="font-heading text-[clamp(3rem,6vw,5rem)] mt-2">
            SUCCESS <span className="gradient-text">STORIES</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Real members. Real results. Real transformations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stories.map((s, i) => (
            <div
              key={s.name}
              className={`glass rounded-3xl overflow-hidden hover:border-[#FF6B00]/30 hover:-translate-y-2 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {/* Before/After */}
              <div className="flex h-48">
                <div className="relative flex-1 overflow-hidden">
                  <img src={s.before} alt="Before" className="w-full h-full object-cover grayscale" />
                  <span className="absolute bottom-2 left-2 text-xs bg-black/70 text-white px-2 py-0.5 rounded">Before</span>
                </div>
                <div className="relative flex-1 overflow-hidden">
                  <img src={s.after} alt="After" className="w-full h-full object-cover" />
                  <span className="absolute bottom-2 right-2 text-xs bg-[#FF6B00] text-white px-2 py-0.5 rounded">After</span>
                </div>
              </div>

              <div className="p-6">
                <Quote className="w-6 h-6 text-[#FF6B00] mb-3 opacity-60" />
                <p className="text-gray-300 text-sm leading-relaxed italic">"{s.quote}"</p>
                <div className="mt-5 flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-white">{s.name}</div>
                    <div className="text-[#FF6B00] text-xs font-medium mt-0.5">{s.result}</div>
                  </div>
                  <div className="text-yellow-400 text-sm">{'★'.repeat(s.rating)}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats banner */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '850+', label: 'Transformations' },
            { value: '4.9★', label: 'Average Rating' },
            { value: '95%', label: 'Goal Achievement' },
            { value: '12+', label: 'National Awards' },
          ].map((stat) => (
            <div key={stat.label} className="glass rounded-2xl p-6 text-center">
              <div className="font-heading text-4xl text-[#FF6B00]">{stat.value}</div>
              <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}