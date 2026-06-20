import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Instagram, Twitter, Linkedin } from 'lucide-react';

const trainers = [
  { name: 'Arjun Sharma', role: 'Head Strength Coach', exp: '10 Years', speciality: 'Powerlifting & Hypertrophy', img: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&q=80' },
  { name: 'Priya Menon', role: 'Transformation Specialist', exp: '7 Years', speciality: 'Weight Loss & Nutrition', img: 'https://images.unsplash.com/photo-1609899537878-9c4e23fafca6?w=400&q=80' },
  { name: 'Rahul Verma', role: 'Athletic Coach', exp: '8 Years', speciality: 'Sports Performance', img: 'https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?w=400&q=80' },
  { name: 'Sneha Kulkarni', role: 'Wellness Expert', exp: '6 Years', speciality: 'Yoga & Functional Fitness', img: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a34?w=400&q=80' },
];

export default function Trainers() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="trainers" className="py-28 px-6 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-[#FF6B00] text-sm tracking-[0.3em] uppercase font-semibold">Our Team</span>
          <h2 className="font-heading text-[clamp(3rem,6vw,5rem)] mt-2">
            MEET OUR <span className="gradient-text">TRAINERS</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            World-class coaches committed to your transformation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((t, i) => (
            <div
              key={t.name}
              className={`group transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div className="relative overflow-hidden rounded-2xl mb-5 aspect-[3/4]">
                <img src={t.img} alt={t.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                {/* Social icons */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  {[Instagram, Twitter, Linkedin].map((Icon, idx) => (
                    <a key={idx} href="#" className="w-9 h-9 bg-[#FF6B00] rounded-full flex items-center justify-center hover:bg-white hover:text-[#FF6B00] transition-colors">
                      <Icon className="w-4 h-4 text-white" />
                    </a>
                  ))}
                </div>
              </div>
              <h3 className="font-semibold text-white text-lg">{t.name}</h3>
              <p className="text-[#FF6B00] text-sm font-medium mt-0.5">{t.role}</p>
              <p className="text-gray-500 text-xs mt-1">{t.speciality} · {t.exp}</p>
              <a
                href="#contact"
                className="mt-4 block text-center border border-[#FF6B00]/40 hover:border-[#FF6B00] hover:bg-[#FF6B00] text-[#FF6B00] hover:text-white text-xs font-semibold py-2.5 rounded-full transition-all duration-300"
              >
                Book Session
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}