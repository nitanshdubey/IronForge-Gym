import { useScrollAnimation } from '../hooks/useScrollAnimation';

const programs = [
  { title: 'Weight Loss', duration: '8 Weeks', intensity: 'Moderate', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80', tag: 'Fat Burn' },
  { title: 'Muscle Building', duration: '12 Weeks', intensity: 'High', img: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80', tag: 'Hypertrophy' },
  { title: 'Strength Training', duration: '10 Weeks', intensity: 'Very High', img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&q=80', tag: 'Power' },
  { title: 'Functional Fitness', duration: '6 Weeks', intensity: 'Moderate', img: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=600&q=80', tag: 'Athletic' },
  { title: 'Athletic Performance', duration: '12 Weeks', intensity: 'Very High', img: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600&q=80', tag: 'Sport' },
  { title: "Women's Fitness", duration: '8 Weeks', intensity: 'Moderate', img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80', tag: 'Tone & Sculpt' },
  { title: 'Senior Fitness', duration: '6 Weeks', intensity: 'Low', img: 'https://images.unsplash.com/photo-1571019613576-2b22c76fd955?w=600&q=80', tag: 'Vitality' },
];

export default function TransformationPrograms() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-[#FF6B00] text-sm tracking-[0.3em] uppercase font-semibold">Programs</span>
          <h2 className="font-heading text-[clamp(3rem,6vw,5rem)] mt-2">
            TRANSFORMATION <span className="gradient-text">PROGRAMS</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Science-backed programs designed for every body type and fitness goal.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {programs.map((p, i) => (
            <div
              key={p.title}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="aspect-[3/4] relative">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/30 to-transparent" />
              </div>
              <div className="absolute inset-0 flex flex-col justify-end p-5">
                <span className="text-[#FF6B00] text-xs font-bold tracking-widest uppercase mb-2">{p.tag}</span>
                <h3 className="font-heading text-2xl text-white">{p.title}</h3>
                <div className="flex items-center gap-4 mt-2">
                  <span className="text-gray-400 text-xs">{p.duration}</span>
                  <span className="text-gray-400 text-xs">•</span>
                  <span className="text-gray-400 text-xs">{p.intensity}</span>
                </div>
                <a
                  href="#contact"
                  className="mt-4 bg-[#FF6B00]/0 group-hover:bg-[#FF6B00] border border-[#FF6B00]/50 group-hover:border-[#FF6B00] text-[#FF6B00] group-hover:text-white text-xs font-semibold py-2.5 rounded-full text-center transition-all duration-300"
                >
                  Explore Program
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}