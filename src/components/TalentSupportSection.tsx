import { ArrowRight } from 'lucide-react';

interface TalentSupportSectionProps {
  onApplySupport: () => void;
}

export function TalentSupportSection({ onApplySupport }: TalentSupportSectionProps) {
  return (
    <section id="talent-support" className="py-20 lg:py-24 bg-white border-b border-black/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Mission & Invitation */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#B45309] mb-3">Artist Support</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141417]">
              Supporting talented young artists who lack the funds to promote their music.
            </h2>
            <p className="mt-4 text-base text-[#575650] leading-relaxed max-w-2xl">
              Great talent should never go unheard just because of studio costs. At Majestic
              Records, we help gifted young artists who do not have the money to record or
              promote their talent by giving them access to professional music production at no
              cost.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={onApplySupport}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#B45309] hover:bg-[#92400E] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Apply for Free Production Support
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right: Quantitative Proof & Program Scope */}
          <div className="lg:col-span-5">
            <div className="p-7 sm:p-9 rounded-lg bg-[#F6F6F4] border border-black/10">
              <p className="font-display font-semibold text-5xl sm:text-6xl tracking-tight text-[#B45309] tabular-nums">
                200+
              </p>
              <p className="mt-2 font-display text-xl font-semibold text-[#141417]">
                Young artists helped with free music production
              </p>
              <p className="mt-3 text-sm text-[#575650] leading-relaxed">
                Over 200 upcoming singers, songwriters, and performers have recorded their tracks
                at Majestic Records free of charge to launch and promote their talent.
              </p>

              <div className="mt-6 pt-5 border-t border-black/10 divide-y divide-black/10 text-sm">
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <span className="text-[#575650]">Studio Recording & Beats</span>
                  <span className="font-medium text-[#141417]">Free for selected talent</span>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <span className="text-[#575650]">Vocal Coaching & Mixing</span>
                  <span className="font-medium text-[#141417]">Included in session</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
