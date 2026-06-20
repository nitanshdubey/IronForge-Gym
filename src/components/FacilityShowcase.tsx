import { useScrollAnimation } from '../hooks/useScrollAnimation';

const gallery = [
  { title: 'Gym Floor', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80', span: 'col-span-2 row-span-2' },
  { title: 'Strength Zone', img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&q=80', span: '' },
  { title: 'Cardio Zone', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80', span: '' },
  { title: 'Locker Rooms', img: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&q=80', span: '' },
  { title: 'Recovery Area', img: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80', span: '' },
  { title: 'Protein Café', img: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80', span: '' },
];

export default function FacilityShowcase() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="gallery" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-[#FF6B00] text-sm tracking-[0.3em] uppercase font-semibold">Facilities</span>
          <h2 className="font-heading text-[clamp(3rem,6vw,5rem)] mt-2">
            OUR <span className="gradient-text">FACILITY</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            State-of-the-art infrastructure designed for peak performance.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[200px]">
          {gallery.map((item, i) => (
            <div
              key={item.title}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer ${item.span} ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'} transition-all duration-700`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
                <h3 className="font-heading text-2xl text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{item.title}</h3>
              </div>
              <div className="absolute inset-0 border-2 border-[#FF6B00]/0 group-hover:border-[#FF6B00]/50 rounded-2xl transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}