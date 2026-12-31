import { ArrowRight } from 'lucide-react';
import { LESSON_PILLARS, STUDIO_INFO } from '../data/studioData';
import { SafeImage } from './SafeImage';

interface LessonsSectionProps {
  onBookLesson: () => void;
}

export function LessonsSection({ onBookLesson }: LessonsSectionProps) {
  return (
    <section id="lessons" className="py-20 lg:py-28 bg-[#F6F6F4] border-y border-black/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: Full-height studio keyboard image */}
          <div className="lg:col-span-6">
            <div className="h-full min-h-[320px] lg:min-h-[480px] overflow-hidden rounded-lg bg-[#ECECE8]">
              <SafeImage
                src={STUDIO_INFO.images.keyboard}
                alt="Musician practicing keyboard chords inside Majestic Records studio"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Right: Training narrative & clean list */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-[#B45309] mb-3">
                Lessons & Training
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141417]">
                Learn keyboard, voice, and music theory inside a real studio.
              </h2>
              <p className="mt-4 text-base text-[#575650] leading-relaxed">
                Whether you are picking up music for the first time, preparing for church worship,
                or sharpening your studio vocals before recording a single, our practical sessions
                focus on real playing and microphone confidence from day one.
              </p>

              <div className="mt-10 divide-y divide-black/10 border-t border-black/10">
                {LESSON_PILLARS.map((pillar, idx) => (
                  <div key={pillar.title} className="py-5">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono tabular-nums text-xs text-[#B45309] font-medium">
                        0{idx + 1}.
                      </span>
                      <h3 className="font-display text-lg font-semibold text-[#141417]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 pl-7 text-sm text-[#575650] leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-black/10 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-[#575650]">
                Individual or small-group slots
                <span className="mx-2" aria-hidden="true">·</span>
                Flexible Kabwohe schedule
              </div>
              <button
                type="button"
                onClick={onBookLesson}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#B45309] hover:bg-[#92400E] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book a Lesson
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
