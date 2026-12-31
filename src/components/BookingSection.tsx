import { useEffect, useState, type FormEvent } from 'react';
import { ExternalLink, MessageCircle, Trash2 } from 'lucide-react';
import { STUDIO_INFO, STUDIO_SERVICES, buildWhatsAppUrl } from '../data/studioData';

interface BookingSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
  presetNote?: string;
}

interface SavedInquiry {
  id: string;
  name: string;
  phone: string;
  service: string;
  preferredDay: string;
  lineLabel: string;
  createdAt: string;
  message: string;
  whatsappNumber: string;
}

const STORAGE_KEY = 'majestic_records_inquiries_v1';

export function BookingSection({
  selectedService,
  onServiceChange,
  presetNote,
}: BookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDay, setPreferredDay] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (presetNote) {
      setNotes(presetNote);
    }
  }, [presetNote]);
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedInquiry[];
        if (Array.isArray(parsed)) {
          setSavedInquiries(parsed.slice(0, 4));
        }
      }
    } catch {
      // ignore localStorage read errors
    }
  }, []);

  const bookingProducerLine = STUDIO_INFO.contacts[1];

  const serviceValue = selectedService || STUDIO_SERVICES[0].title;

  const formattedMessage = [
    `Hello Majestic Records,`,
    ``,
    `My name is ${name.trim() || '[Your Name]'}.`,
    `Service needed: ${serviceValue}`,
    preferredDay ? `Preferred day/time: ${preferredDay}` : null,
    phone.trim() ? `My phone: ${phone.trim()}` : null,
    notes.trim() ? `Project details: ${notes.trim()}` : null,
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError('Please enter your name so the producer knows who is booking.');
      return;
    }

    const cleanedPhone = phone.replace(/[\s\-()]/g, '');
    if (cleanedPhone.length < 9 || !/^\+?\d+$/.test(cleanedPhone)) {
      setError('Please enter a valid phone number (for example 0772 123 456).');
      return;
    }

    const waUrl = buildWhatsAppUrl(bookingProducerLine.whatsappNumber, formattedMessage);
    setSubmittedUrl(waUrl);

    const newRecord: SavedInquiry = {
      id: `${Date.now()}`,
      name: name.trim(),
      phone: phone.trim(),
      service: serviceValue,
      preferredDay: preferredDay || 'Flexible schedule',
      lineLabel: bookingProducerLine.label,
      createdAt: new Date().toLocaleDateString('en-UG', {
        month: 'short',
        day: 'numeric',
      }),
      message: formattedMessage,
      whatsappNumber: bookingProducerLine.whatsappNumber,
    };

    const updated = [newRecord, ...savedInquiries].slice(0, 4);
    setSavedInquiries(updated);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage write errors
    }

    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const clearInquiries = () => {
    setSavedInquiries([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <section id="booking" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Form Explanation + Saved Drafts */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#B45309] mb-3">
              Book a Session
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141417]">
              Send your request directly to the producer on WhatsApp.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#575650] leading-relaxed">
              Choose the service you need and pick your preferred day. Your message opens ready to
              send to the studio producer on WhatsApp — no waiting on email replies.
            </p>

            {/* Saved local drafts if present */}
            {savedInquiries.length > 0 && (
              <div className="mt-8 pt-6 border-t border-black/10">
                <div className="flex items-center justify-between gap-4 mb-3">
                  <h3 className="text-xs font-medium text-[#575650]">
                    Your recent booking drafts on this device
                  </h3>
                  <button
                    type="button"
                    onClick={clearInquiries}
                    className="inline-flex items-center gap-1 text-xs text-[#575650] hover:text-[#141417] cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    Clear
                  </button>
                </div>
                <div className="divide-y divide-black/10">
                  {savedInquiries.map((item) => (
                    <div key={item.id} className="py-3 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#141417] truncate">
                          {item.service}
                        </p>
                        <p className="text-xs text-[#575650] truncate">
                          {item.name}
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          {item.createdAt}
                        </p>
                      </div>
                      <a
                        href={buildWhatsAppUrl(item.whatsappNumber, item.message)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-[#B45309] hover:text-[#92400E] whitespace-nowrap shrink-0"
                      >
                        Reopen
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Validated Booking Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 rounded-lg bg-[#F6F6F4] border border-black/10 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-sm font-medium text-[#141417] mb-2"
                  >
                    Your name or artist name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Samuel Kato"
                    className="w-full px-4 py-3 text-sm bg-white text-[#141417] placeholder:text-[#575650]/60 border border-black/15 rounded-md focus:border-[#B45309] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-sm font-medium text-[#141417] mb-2"
                  >
                    Phone / WhatsApp number
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 0772 123 456"
                    className="w-full px-4 py-3 text-sm font-mono tabular-nums bg-white text-[#141417] placeholder:text-[#575650]/60 border border-black/15 rounded-md focus:border-[#B45309] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-sm font-medium text-[#141417] mb-2"
                  >
                    Service needed
                  </label>
                  <select
                    id="booking-service"
                    value={serviceValue}
                    onChange={(e) => onServiceChange(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-white text-[#141417] border border-black/15 rounded-md focus:border-[#B45309] focus:outline-none transition-colors cursor-pointer"
                  >
                    {STUDIO_SERVICES.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    <option value="Talent Support (Free Music Production)">
                      Talent Support (Free Music Production)
                    </option>
                    <option value="Live Event & Occasion Performance">
                      Live Event & Occasion Performance
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-day"
                    className="block text-sm font-medium text-[#141417] mb-2"
                  >
                    Preferred day or time (optional)
                  </label>
                  <input
                    id="booking-day"
                    type="text"
                    value={preferredDay}
                    onChange={(e) => setPreferredDay(e.target.value)}
                    placeholder="e.g. Friday morning, 10 AM"
                    className="w-full px-4 py-3 text-sm bg-white text-[#141417] placeholder:text-[#575650]/60 border border-black/15 rounded-md focus:border-[#B45309] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-sm font-medium text-[#141417] mb-2"
                >
                  Project details (optional)
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share genre, advert script length, number of songs, or lesson goals..."
                  className="w-full px-4 py-3 text-sm bg-white text-[#141417] placeholder:text-[#575650]/60 border border-black/15 rounded-md focus:border-[#B45309] focus:outline-none transition-colors resize-y"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-sm text-[#92400E] bg-[#B45309]/10 border border-[#B45309]/30 rounded-md px-4 py-3"
                >
                  {error}
                </p>
              )}

              {submittedUrl && (
                <div
                  role="status"
                  className="text-sm text-[#141417] bg-white border border-black/15 rounded-md px-4 py-3 flex flex-wrap items-center justify-between gap-3"
                >
                  <span>Booking request ready to send to the producer.</span>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#B45309] hover:text-[#92400E]"
                  >
                    Open WhatsApp
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#B45309] hover:bg-[#92400E] rounded-md transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                Send Booking on WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
