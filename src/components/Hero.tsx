import { ArrowRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onBookClick: () => void;
}

export function Hero({ onBookClick }: HeroProps) {
  return (
    <section id="top" className="relative bg-white">
      <div className="relative min-h-[540px] lg:min-h-[600px] flex items-end lg:items-center overflow-hidden">
        {/* Background studio photograph */}
        <div className="absolute inset-0">
          <SafeImage
            src={STUDIO_INFO.images.hero}
            alt="Majestic Records recording studio control room with mixing console and warm wood acoustics"
            loading="eager"
            fallbackLabel="Majestic Records Control Room"
            className="w-full h-full object-cover object-center"
          />
          {/* Measured contrast scrim over photography for WCAG AA readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#141417]/92 via-[#141417]/75 to-[#141417]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141417]/80 via-transparent to-[#141417]/25" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-24 pb-16 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-sm text-[#F0B34F] font-medium mb-4 tracking-wide">
              {STUDIO_INFO.shortLocation}
              <span className="mx-2 text-white/50" aria-hidden="true">
                ·
              </span>
              <span className="text-white/90">{STUDIO_INFO.landmark}</span>
            </p>

            <h1 className="font-display font-semibold text-white tracking-tight leading-[1.08] text-[clamp(2.35rem,4.6vw,4.15rem)]">
              Majestic Records studio for artists, businesses, brands, and radios.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
              Full-service song recording, songwriting, mixing and mastering, business and company
              adverts, radio adverts, jingles, DJ drops, music and keyboard lessons, vocal
              training, and instrumentals for sale in Kabwohe.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#B45309] hover:bg-[#92400E] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book Studio Session
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#services"
                className="text-sm font-medium text-white hover:text-[#F0B34F] underline underline-offset-8 decoration-white/40 hover:decoration-[#F0B34F] transition-colors whitespace-nowrap shrink-0"
              >
                Explore all services
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
