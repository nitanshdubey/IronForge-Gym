import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { MessageCircle, Phone, ArrowRight } from 'lucide-react';

export default function CTASection() {
  const { ref, isVisible } = useScrollAnimation();

  const whatsappNumber = '919999999999'; // Replace with your number (country code + number, no +)
  const whatsappMessage = encodeURIComponent(
    "Hi! I'm interested in joining IronForge Fitness. I'd like to book a free trial."
  );

  return (
    <section className="py-28 px-6 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FF6B00]/10 rounded-full blur-[120px]" />
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#CC0000]/10 rounded-full blur-[80px]" />
      </div>

      <div
        ref={ref}
        className={`relative max-w-4xl mx-auto text-center transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        {/* Badge */}
        <span className="inline-block text-[#FF6B00] text-xs font-bold tracking-[0.3em] uppercase border border-[#FF6B00]/30 px-4 py-1.5 rounded-full mb-6">
          Limited Spots Available
        </span>

        {/* Headline */}
        <h2 className="font-heading text-[clamp(3rem,8vw,7rem)] leading-none text-white">
          READY TO
          <br />
          <span className="gradient-text">TRANSFORM?</span>
        </h2>

        <p className="text-gray-400 text-lg mt-6 max-w-xl mx-auto leading-relaxed">
          Don't wait for Monday. Don't wait for the new year.
          <br />
          Your strongest self starts with one decision — <span className="text-white font-medium">right now.</span>
        </p>

        {/* Buttons */}
        <div
          className={`mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* WhatsApp Button */}
          <a
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-3 bg-[#25D366] hover:bg-[#1ebe5a] text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 text-sm tracking-wide shadow-[0_0_30px_rgba(37,211,102,0.3)] hover:shadow-[0_0_50px_rgba(37,211,102,0.5)] w-full sm:w-auto justify-center"
          >
            <MessageCircle className="w-5 h-5 fill-white" />
            Chat on WhatsApp
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          {/* Book Free Trial */}
          <a
            href="#contact"
            className="group flex items-center gap-3 bg-[#FF6B00] hover:bg-[#e05e00] text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 text-sm tracking-wide orange-glow w-full sm:w-auto justify-center"
          >
            Book Free Trial
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          {/* Call Now */}
          <a
            href="tel:+919999999999"
            className="group flex items-center gap-3 glass border border-white/10 hover:border-[#FF6B00]/50 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 text-sm tracking-wide w-full sm:w-auto justify-center"
          >
            <Phone className="w-4 h-4 text-[#FF6B00]" />
            Call Now
          </a>
        </div>

        {/* Trust badges */}
        <div
          className={`mt-12 flex flex-wrap items-center justify-center gap-6 text-gray-500 text-sm transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {['✅ No joining fee', '✅ Free 1-day trial', '✅ Cancel anytime', '✅ Instant WhatsApp reply'].map(
            (badge) => (
              <span key={badge} className="text-gray-400">{badge}</span>
            )
          )}
        </div>
      </div>

      {/* Floating WhatsApp sticky button */}
      <a
        href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(37,211,102,0.5)] hover:scale-110 transition-all duration-300 hover:shadow-[0_0_40px_rgba(37,211,102,0.7)]"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 text-white fill-white" />
      </a>
    </section>
  );
}