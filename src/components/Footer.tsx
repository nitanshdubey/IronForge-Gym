import { Dumbbell, Instagram, Youtube, Twitter, Facebook, MessageCircle } from 'lucide-react';

export default function Footer() {
  const whatsappNumber = '919999999999';
  const whatsappMessage = encodeURIComponent("Hi! I'd like to know more about IronForge Fitness.");

  return (
    <footer className="bg-[#080808] border-t border-white/5 py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#FF6B00] rounded-lg flex items-center justify-center">
            <Dumbbell className="w-4 h-4 text-white" />
          </div>
          <span className="font-heading text-xl tracking-wider text-white">IRONFORGE FITNESS</span>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
          {['Home', 'Programs', 'Membership', 'Trainers', 'Contact'].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="hover:text-[#FF6B00] transition-colors duration-300"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Socials */}
        <div className="flex items-center gap-3">
          {[
            { Icon: Instagram, href: '#' },
            { Icon: Youtube, href: '#' },
            { Icon: Twitter, href: '#' },
            { Icon: Facebook, href: '#' },
            { Icon: MessageCircle, href: `https://wa.me/${whatsappNumber}?text=${whatsappMessage}` },
          ].map(({ Icon, href }, i) => (
            <a
              key={i}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className="w-8 h-8 glass rounded-full flex items-center justify-center hover:bg-[#FF6B00] hover:border-[#FF6B00] transition-all duration-300 group"
            >
              <Icon className="w-3.5 h-3.5 text-gray-400 group-hover:text-white transition-colors" />
            </a>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-600">
        <span>© 2024 IronForge Fitness. All rights reserved.</span>
        <span>Designed & Built by <span className="text-[#FF6B00] font-semibold">ChangeIt Labs</span></span>
      </div>
    </footer>
  );
}