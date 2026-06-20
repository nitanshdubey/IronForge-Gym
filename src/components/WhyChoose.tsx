import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Dumbbell, Users, Apple, Zap, Heart, Trophy, RotateCcw, Star } from 'lucide-react';

const features = [
  { icon: Trophy, title: 'Certified Trainers', desc: 'All trainers are nationally certified with 5+ years of elite coaching experience.' },
  { icon: Zap, title: 'Performance Programs', desc: 'Science-backed programs designed to maximize your athletic performance.' },
  { icon: Dumbbell, title: 'Strength Training', desc: 'Professional powerlifting and strength zones with premium barbells and racks.' },
  { icon: Heart, title: 'Weight Loss', desc: 'Customized fat-loss protocols combining cardio, diet, and resistance training.' },
  { icon: Apple, title: 'Nutrition Guidance', desc: 'In-house dietitians and personalized macro plans to fuel your goals.' },
  { icon: Users, title: 'Elite Community', desc: 'Join a tribe of high-performers who push each other to the next level.' },
  { icon: RotateCcw, title: 'Recovery Support', desc: 'Foam rollers, ice baths, and a full recovery bay to prevent burnout.' },
  { icon: Star, title: 'Elite Equipment', desc: 'Hammer Strength, Rogue, and Life Fitness machines — the best in the business.' },
];

export default function WhyChoose() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="programs" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-[#FF6B00] text-sm tracking-[0.3em] uppercase font-semibold">Why Us</span>
          <h2 className="font-heading text-[clamp(3rem,6vw,5rem)] mt-2 text-white">
            WHY CHOOSE <span className="gradient-text">IRONFORGE</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Everything you need to achieve your peak physical form — under one roof.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className={`glass rounded-2xl p-6 group hover:border-[#FF6B00]/40 hover:-translate-y-2 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="w-12 h-12 bg-[#FF6B00]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#FF6B00]/20 transition-colors">
                  <Icon className="w-6 h-6 text-[#FF6B00]" />
                </div>
                <h3 className="font-semibold text-white text-lg mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}