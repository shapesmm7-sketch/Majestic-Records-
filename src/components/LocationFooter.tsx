import { useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, Phone } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

export function LocationFooter() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyPhone = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <>
      <section id="visit" className="py-20 lg:py-24 bg-[#F6F6F4] border-t border-black/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Studio Locations & Opening Hours */}
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#B45309] mb-3">Visit & Contact</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141417]">
                Visit Majestic Records.
              </h2>

              <div className="mt-6 divide-y divide-black/10 border-t border-black/10">
                <div className="py-5">
                  <p className="text-xs text-[#575650]">Main Studio Address</p>
                  <p className="mt-1 text-base font-medium text-[#141417]">
                    {STUDIO_INFO.mainAddress}
                    <a
                      href={STUDIO_INFO.mainMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#B45309] hover:text-[#92400E] ml-3"
                    >
                      Map
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </p>
                </div>

                <div className="py-5">
                  <p className="text-xs text-[#575650]">Branch</p>
                  <p className="mt-1 text-base font-medium text-[#141417]">
                    {STUDIO_INFO.branchAddress}
                    <a
                      href={STUDIO_INFO.branchMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#B45309] hover:text-[#92400E] ml-3"
                    >
                      Map
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </p>
                </div>

                <div className="py-5">
                  <p className="text-xs text-[#575650]">Opening Hours</p>
                  <p className="mt-1 text-sm text-[#141417]">{STUDIO_INFO.hours}</p>
                </div>
              </div>
            </div>

            {/* Right: Direct Producer Contacts */}
            <div className="lg:col-span-6">
              <div className="divide-y divide-black/10 border-t border-b border-black/10">
                {STUDIO_INFO.contacts.map((line) => (
                  <div
                    key={line.id}
                    className="py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                  >
                    <div>
                      <p className="text-xs text-[#575650]">{line.label}</p>
                      <p className="mt-0.5 font-mono tabular-nums text-lg font-medium text-[#141417]">
                        {line.display}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={`https://wa.me/${line.whatsappNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#B45309] hover:bg-[#92400E] rounded-md transition-colors whitespace-nowrap shrink-0"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        WhatsApp
                      </a>
                      <a
                        href={line.telHref}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#141417] bg-white border border-black/15 hover:border-black/30 rounded-md transition-colors whitespace-nowrap shrink-0"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        Call
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyPhone(line.id, line.international)}
                        aria-label={`Copy ${line.display}`}
                        className="inline-flex items-center justify-center w-9 h-9 text-[#575650] hover:text-[#141417] bg-white border border-black/15 hover:border-black/30 rounded-md transition-colors cursor-pointer"
                      >
                        {copiedId === line.id ? (
                          <Check className="w-3.5 h-3.5 text-[#B45309]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-white border-t border-black/10 py-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-display text-base font-semibold text-[#141417]">
              Majestic Records
            </p>
            <p className="text-xs text-[#575650] mt-1">
              {STUDIO_INFO.mainAddress} · Branch: {STUDIO_INFO.branchAddress}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#575650]">
            <a href="#services" className="hover:text-[#141417] transition-colors">
              Services
            </a>
            <a href="#lessons" className="hover:text-[#141417] transition-colors">
              Lessons
            </a>
            <a href="#booking" className="hover:text-[#141417] transition-colors">
              Book Session
            </a>
            <span className="text-[#575650]/80">
              © {new Date().getFullYear()} Majestic Records
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
