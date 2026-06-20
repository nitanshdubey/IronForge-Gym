import { useState, useEffect } from 'react';
import { Menu, X, Dumbbell } from 'lucide-react';

const links = ['Home', 'Programs', 'Membership', 'Trainers', 'Gallery', 'Contact'];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-[#050505]/95 backdrop-blur-md border-b border-white/5' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-[#FF6B00] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
            <Dumbbell className="w-5 h-5 text-white" />
          </div>
          <span className="font-heading text-2xl tracking-wider">IRONFORGE</span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="text-sm text-gray-400 hover:text-[#FF6B00] transition-colors duration-300 tracking-wide"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden md:block bg-[#FF6B00] hover:bg-[#e05e00] text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-all duration-300 hover:scale-105 orange-glow"
        >
          Book Free Trial
        </a>

        {/* Mobile toggle */}
        <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#0a0a0a] border-t border-white/5 px-6 py-6 space-y-4">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="block text-gray-300 hover:text-[#FF6B00] transition-colors py-2"
              onClick={() => setOpen(false)}
            >
              {link}
            </a>
          ))}
          <a
            href="#contact"
            className="block bg-[#FF6B00] text-white text-center font-semibold py-3 rounded-full mt-4"
            onClick={() => setOpen(false)}
          >
            Book Free Trial
          </a>
        </div>
      )}
    </nav>
  );
}