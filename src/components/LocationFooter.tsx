import { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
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
            {/* Left: Address & Direct Producer Contacts */}
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#B45309] mb-3">Visit & Contact</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141417]">
                Find Majestic Records in Kabwohe Town.
              </h2>
              <p className="mt-4 text-base text-[#575650] leading-relaxed">
                We are located in <strong className="text-[#141417] font-medium">Kabwohe Town, Sheema District</strong>,
                directly <strong className="text-[#141417] font-medium">behind Petrocity</strong>.
                Call or WhatsApp the producer before walking in for guaranteed booth time.
              </p>

              {/* Direct Contact Lines */}
              <div className="mt-8 divide-y divide-black/10 border-t border-black/10">
                {STUDIO_INFO.contacts.map((line) => (
                  <div
                    key={line.id}
                    className="py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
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

                <div className="py-5">
                  <p className="text-xs text-[#575650]">Opening Hours</p>
                  <p className="mt-1 text-sm text-[#141417]">{STUDIO_INFO.hours}</p>
                </div>
              </div>
            </div>

            {/* Right: Clean Architectural Landmark Guide */}
            <div className="lg:col-span-6">
              <div className="rounded-lg bg-white border border-black/10 p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div>
                    <p className="text-sm font-semibold text-[#141417]">Landmark Direction Guide</p>
                    <p className="text-xs text-[#575650] mt-0.5">
                      Kabwohe Town · Sheema District
                    </p>
                  </div>
                  <a
                    href={STUDIO_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309] hover:text-[#92400E] whitespace-nowrap shrink-0"
                  >
                    Open in Maps
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Stylized local street diagram showing Petrocity & Majestic Records behind it */}
                <div className="relative rounded-md bg-[#F6F6F4] border border-black/10 p-6 overflow-hidden">
                  <svg
                    viewBox="0 0 480 260"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Direction diagram showing Kabwohe main road, Petrocity fuel station, and Majestic Records directly behind Petrocity"
                  >
                    {/* Light canvas map backdrop */}
                    <rect x="0" y="0" width="480" height="260" fill="#F6F6F4" />
                    <path
                      d="M0 198 L480 198"
                      stroke="#D6D5CE"
                      strokeWidth="36"
                    />
                    <path
                      d="M0 198 L480 198"
                      stroke="#8E8C84"
                      strokeWidth="1.5"
                      strokeDasharray="10 10"
                      opacity="0.7"
                    />

                    {/* Access lane behind Petrocity */}
                    <path
                      d="M142 180 L142 96 L284 96"
                      stroke="#E2E1DA"
                      strokeWidth="16"
                      fill="none"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M142 180 L142 96 L236 96"
                      stroke="#B45309"
                      strokeWidth="2"
                      strokeDasharray="5 5"
                      fill="none"
                      strokeLinejoin="round"
                    />

                    {/* Petrocity block */}
                    <rect
                      x="184"
                      y="132"
                      width="136"
                      height="42"
                      rx="6"
                      fill="#FFFFFF"
                      stroke="#A8A69E"
                      strokeWidth="1.5"
                    />
                    <text
                      x="252"
                      y="157"
                      textAnchor="middle"
                      fill="#141417"
                      fontSize="13"
                      fontWeight="600"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      Petrocity
                    </text>

                    {/* Majestic Records block directly behind Petrocity */}
                    <rect
                      x="212"
                      y="54"
                      width="178"
                      height="52"
                      rx="6"
                      fill="#B45309"
                    />
                    <text
                      x="301"
                      y="78"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="13.5"
                      fontWeight="700"
                      fontFamily="Bricolage Grotesque, sans-serif"
                    >
                      Majestic Records
                    </text>
                    <text
                      x="301"
                      y="95"
                      textAnchor="middle"
                      fill="#FEF3C7"
                      fontSize="10.5"
                      fontWeight="500"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      Audio Studio
                    </text>

                    {/* Town road label */}
                    <text
                      x="240"
                      y="202"
                      textAnchor="middle"
                      fill="#141417"
                      fontSize="11"
                      fontWeight="500"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      Kabwohe Town Main Road (Sheema District)
                    </text>

                    {/* Helper arrow text */}
                    <text
                      x="130"
                      y="98"
                      textAnchor="end"
                      fill="#B45309"
                      fontSize="10"
                      fontWeight="600"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      Turn behind
                    </text>
                    <text
                      x="130"
                      y="112"
                      textAnchor="end"
                      fill="#B45309"
                      fontSize="10"
                      fontWeight="600"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      Petrocity
                    </text>
                  </svg>
                </div>

                <p className="mt-5 text-xs text-[#575650] flex items-start gap-2 leading-relaxed">
                  <MapPin className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                  <span>
                    {STUDIO_INFO.fullAddress}. Message or call the producer on the contact lines
                    beside this map if you need quick directions from the stage.
                  </span>
                </p>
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
              Kabwohe Town, Sheema District · Behind Petrocity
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
