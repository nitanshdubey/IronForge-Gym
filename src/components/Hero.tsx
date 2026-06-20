import { useEffect, useRef } from 'react';
import { ChevronDown, Play } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useCounter } from '../hooks/useCounter';

const stats = [
  { value: 500, suffix: '+', label: 'Members' },
  { value: 12, suffix: '+', label: 'Expert Trainers' },
  { value: 6, suffix: '', label: 'Days Open' },
  { value: 4.9, suffix: '★', label: 'Google Rating', isFloat: true },
];

function StatCard({ value, suffix, label, active, isFloat }: { value: number; suffix: string; label: string; active: boolean; isFloat?: boolean }) {
  const count = useCounter(isFloat ? 49 : value, 2000, active);
  const display = isFloat ? (count / 10).toFixed(1) : count;

  return (
    <div className="text-center">
      <div className="font-heading text-5xl md:text-6xl text-[#FF6B00]">
        {display}{suffix}
      </div>
      <div className="text-gray-400 text-sm mt-1 tracking-widest uppercase">{label}</div>
    </div>
  );
}

export default function Hero() {
  const { ref, isVisible } = useScrollAnimation(0.01);

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* BG Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80"
          alt="Gym background"
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/80 via-[#050505]/60 to-[#050505]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]" />
      </div>

      {/* Animated grain/noise overlay */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")' }} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <span className="inline-block text-[#FF6B00] text-sm font-semibold tracking-[0.3em] uppercase mb-6 border border-[#FF6B00]/30 px-4 py-1.5 rounded-full">
            Premium Fitness Club — Est. 2024
          </span>
        </div>

        <h1 className={`font-heading leading-none transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <span className="block text-[clamp(4rem,12vw,10rem)] text-white">FORGE YOUR</span>
          <span className="block text-[clamp(4rem,12vw,10rem)] gradient-text">STRONGEST</span>
          <span className="block text-[clamp(4rem,12vw,10rem)] text-white">SELF.</span>
        </h1>

        <p className={`mt-6 text-gray-400 text-lg md:text-xl max-w-xl leading-relaxed transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          Premium coaching, world-class equipment, and a community built for champions.
        </p>

        <div className={`mt-10 flex flex-wrap gap-4 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <a href="#contact" className="bg-[#FF6B00] hover:bg-[#e05e00] text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 orange-glow text-sm tracking-wide">
            Start Today
          </a>
          <a href="#contact" className="glass text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:border-[#FF6B00]/50 text-sm tracking-wide flex items-center gap-2">
            <Play className="w-4 h-4 fill-[#FF6B00] text-[#FF6B00]" />
            Book Free Trial
          </a>
          <a href="#membership" className="text-gray-400 hover:text-white font-semibold px-8 py-4 rounded-full border border-white/10 hover:border-white/30 transition-all duration-300 text-sm tracking-wide">
            Membership Plans
          </a>
        </div>

        {/* Stats */}
        <div className={`mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-10 transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} active={isVisible} />
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-gray-600 text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4 text-[#FF6B00]" />
      </div>
    </section>
  );
}