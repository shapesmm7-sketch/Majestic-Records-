import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  STUDIO_INFO,
  STUDIO_SERVICES,
  type ServiceCategory,
} from '../data/studioData';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const visibleServices =
    activeCategory === 'all'
      ? STUDIO_SERVICES
      : STUDIO_SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="services" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header + Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 pb-12 border-b border-black/10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#B45309] mb-3">Audio Services</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141417]">
              Everything your music, advert, or voice needs in one room.
            </h2>
            <p className="mt-3.5 text-base text-[#575650] leading-relaxed">
              Since 2016, we have recorded over{' '}
              <span className="font-semibold text-[#141417] tabular-nums">10,000+</span> songs for
              artists, choirs, schools, parties, and more.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter studio services"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F6F6F4] rounded-lg border border-black/10 self-start"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#B45309] text-white'
                      : 'text-[#575650] hover:text-[#141417]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Studio Feature Strip (shown on All view) */}
        {activeCategory === 'all' && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 py-12 border-b border-black/10">
            <figure className="md:col-span-5 group">
              <div className="aspect-[4/3] overflow-hidden rounded-lg bg-[#F6F6F4]">
                <SafeImage
                  src={STUDIO_INFO.images.vocalBooth}
                  alt="Condenser microphone inside the vocal booth at Majestic Records"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-3 text-sm text-[#575650]">
                <span className="text-[#141417] font-medium">Vocal Booth</span>
                <span className="mx-2" aria-hidden="true">·</span>
                Song recording, harmonies, and voice-overs
              </figcaption>
            </figure>

            <figure className="md:col-span-4 group">
              <div className="aspect-[4/3] overflow-hidden rounded-lg bg-[#F6F6F4]">
                <SafeImage
                  src={STUDIO_INFO.images.mixing}
                  alt="Music producer mixing and mastering tracks on a studio console"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-3 text-sm text-[#575650]">
                <span className="text-[#141417] font-medium">Mixing Desk</span>
                <span className="mx-2" aria-hidden="true">·</span>
                Radio & streaming masters
              </figcaption>
            </figure>

            <figure className="md:col-span-3 group">
              <div className="aspect-[4/3] md:aspect-auto md:h-[calc(100%-2rem)] overflow-hidden rounded-lg bg-[#F6F6F4]">
                <SafeImage
                  src={STUDIO_INFO.images.broadcast}
                  alt="Broadcast microphone and headphones for radio adverts and DJ drops"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-3 text-sm text-[#575650]">
                <span className="text-[#141417] font-medium">Broadcast Suite</span>
                <span className="mx-2" aria-hidden="true">·</span>
                Business, company & radio adverts, jingles, DJ drops
              </figcaption>
            </figure>
          </div>
        )}

        {/* Numbered Editorial Services List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-0">
          {visibleServices.map((service) => (
            <article
              key={service.id}
              className="py-8 border-b border-black/10 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 text-xs text-[#575650] mb-3">
                  <span className="font-mono tabular-nums text-[#B45309] font-medium">
                    {service.index}. {service.categoryLabel}
                  </span>
                  <span>{service.turnaround}</span>
                </div>

                <h3 className="font-display text-xl font-semibold text-[#141417] tracking-tight">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm text-[#575650] leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 pt-2">
                <span className="text-xs text-[#43423D] truncate">{service.deliverables}</span>
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#B45309] hover:text-[#92400E] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Book
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
