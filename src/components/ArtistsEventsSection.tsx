import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { EVENT_OCCASIONS, FEATURED_ARTISTS, FOUNDER_PROFILE } from '../data/studioData';

interface ArtistsEventsSectionProps {
  onBookEvent: (artistName?: string) => void;
}

export function ArtistsEventsSection({ onBookEvent }: ArtistsEventsSectionProps) {
  return (
    <section id="artists" className="py-20 lg:py-28 bg-[#F6F6F4] border-b border-black/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Founder & Director Leadership Profile */}
        <div className="mb-14 p-7 sm:p-10 rounded-lg bg-white border border-black/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#B45309] mb-2">
                {FOUNDER_PROFILE.roleLabel}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#141417]">
                {FOUNDER_PROFILE.fullName}{' '}
                <span className="text-[#575650] font-normal">
                  (commonly known as {FOUNDER_PROFILE.knownAs})
                </span>
              </h2>
              <p className="mt-4 text-base text-[#575650] leading-relaxed">
                {FOUNDER_PROFILE.summary}
              </p>
            </div>

            <div className="lg:col-span-5 divide-y divide-black/10 border-t border-b border-black/10 text-sm">
              <div className="py-3 flex items-baseline justify-between gap-4">
                <span className="text-[#575650] shrink-0">Leadership</span>
                <span className="font-medium text-[#141417] text-right">
                  {FOUNDER_PROFILE.organizations}
                </span>
              </div>
              <div className="py-3 flex items-baseline justify-between gap-4">
                <span className="text-[#575650] shrink-0">Roles</span>
                <span className="font-medium text-[#141417] text-right">
                  {FOUNDER_PROFILE.disciplines}
                </span>
              </div>
              <div className="py-3 flex items-baseline justify-between gap-4">
                <span className="text-[#575650] shrink-0">Experience</span>
                <span className="font-semibold text-[#B45309] tabular-nums text-right">
                  {FOUNDER_PROFILE.experience}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Occasions & Booking CTA */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#B45309] mb-3">
              Live Performances & Artists
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141417]">
              Studio artists available for all occasions and live shows.
            </h2>
            <p className="mt-4 text-base text-[#575650] leading-relaxed">
              Whether you are hosting a private celebration, corporate gathering, or packed night
              out, our roster delivers energetic live performances tailored to your audience.
            </p>

            {/* Occasions List (clean unboxed grid with hairline dividers) */}
            <div className="mt-8">
              <h3 className="text-xs font-medium text-[#575650] mb-3">
                Events & Occasions Covered
              </h3>
              <ul className="grid grid-cols-2 gap-x-6 border-t border-black/10">
                {EVENT_OCCASIONS.map((occasion) => (
                  <li
                    key={occasion}
                    className="py-3 text-sm font-medium text-[#141417] border-b border-black/10"
                  >
                    {occasion}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onBookEvent()}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#B45309] hover:bg-[#92400E] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book Artists for Your Event
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right: Featured Artists Roster */}
          <div className="lg:col-span-7">
            <div className="rounded-lg bg-white border border-black/10 overflow-hidden">
              <div className="px-6 py-4 border-b border-black/10 flex items-center justify-between gap-4">
                <span className="text-sm font-semibold text-[#141417]">
                  Featured Performing Artists
                </span>
                <span className="text-xs text-[#575650]">Live & Event Bookings</span>
              </div>

              <div className="divide-y divide-black/10">
                {FEATURED_ARTISTS.map((artist, idx) => (
                  <div
                    key={artist}
                    className="px-6 py-4 flex items-center justify-between gap-4 hover:bg-[#F6F6F4]/60 transition-colors"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span className="font-mono tabular-nums text-xs font-medium text-[#B45309] shrink-0">
                        0{idx + 1}.
                      </span>
                      <span className="font-display text-lg font-semibold text-[#141417] truncate">
                        {artist}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onBookEvent(artist)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#B45309] hover:text-[#92400E] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Book Artist
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="px-6 py-4 bg-[#F6F6F4]/50 border-t border-black/10">
                <p className="text-xs sm:text-sm text-[#575650]">
                  And many other talented Majestic Records artists ready to perform at your event.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
