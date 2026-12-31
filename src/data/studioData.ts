import heroStudioImg from '../assets/images/hero_studio_console_1798742464980.jpg';
import broadcastAdvertsImg from '../assets/images/service_broadcast_adverts_1798742464306.jpg';
import keyboardLessonsImg from '../assets/images/service_keyboard_lessons_1798742467250.jpg';
import mixingMasteringImg from '../assets/images/service_mixing_mastering_1798742466937.jpg';
import vocalBoothImg from '../assets/images/service_vocal_booth_1798742464868.jpg';

export interface ContactLine {
  id: string;
  label: string;
  display: string;
  international: string;
  whatsappNumber: string;
  telHref: string;
}

export const STUDIO_INFO = {
  name: 'Majestic Records',
  shortLocation: 'Kabwohe Town, Sheema District',
  landmark: 'Behind Petrocity',
  fullAddress: 'Kabwohe Town, Sheema District, behind Petrocity, Uganda',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Petrocity+Kabwohe+Sheema+District+Uganda',
  hours: 'Mon – Sat · 8:30 AM – 8:00 PM (Sun by appointment)',
  contacts: [
    {
      id: 'line1',
      label: 'Producer Line 1',
      display: '+256 755 341 098',
      international: '+256755341098',
      whatsappNumber: '256755341098',
      telHref: 'tel:+256755341098',
    },
    {
      id: 'line2',
      label: 'Producer Line 2',
      display: '0779 460 870',
      international: '+256779460870',
      whatsappNumber: '256779460870',
      telHref: 'tel:+256779460870',
    },
  ] as ContactLine[],
  images: {
    hero: heroStudioImg,
    vocalBooth: vocalBoothImg,
    keyboard: keyboardLessonsImg,
    mixing: mixingMasteringImg,
    broadcast: broadcastAdvertsImg,
  },
};

export type ServiceCategory = 'all' | 'recording' | 'broadcast' | 'lessons' | 'instrumentals';

export interface StudioService {
  index: string;
  id: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  turnaround: string;
  description: string;
  deliverables: string;
}

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'recording', label: 'Recording & Mixing' },
  { id: 'broadcast', label: 'Adverts & Radio' },
  { id: 'lessons', label: 'Lessons' },
  { id: 'instrumentals', label: 'Instrumentals' },
];

export const STUDIO_SERVICES: StudioService[] = [
  {
    index: '01',
    id: 'song-recording',
    title: 'Song Recording',
    category: 'recording',
    categoryLabel: 'Recording & Mixing',
    turnaround: 'Same-day booth',
    description:
      'Clean, noise-free vocal and live instrument tracking in an acoustically treated booth, guided by an experienced producer to bring out your strongest take.',
    deliverables: 'Lead vocals, harmonies, ad-libs, raw stems',
  },
  {
    index: '02',
    id: 'mixing-mastering',
    title: 'Music Mixing & Mastering',
    category: 'recording',
    categoryLabel: 'Recording & Mixing',
    turnaround: '2–4 days',
    description:
      'Balanced EQ, warm compression, vocal tuning, spatial depth, and loudness mastering ready for FM radio, club sound systems, YouTube, and streaming platforms.',
    deliverables: 'WAV master, MP3 320kbps, performance track',
  },
  {
    index: '03',
    id: 'song-writing',
    title: 'Song Writing & Arrangement',
    category: 'recording',
    categoryLabel: 'Recording & Mixing',
    turnaround: 'Collaborative',
    description:
      'Co-writing hooks, verses, Runyankore, Luganda, or English lyrics, and structuring melodies so every song flows naturally from intro to chorus.',
    deliverables: 'Lyrics sheet, melody guide, verse-chorus structure',
  },
  {
    index: '04',
    id: 'business-adverts',
    title: 'Business Adverts',
    category: 'broadcast',
    categoryLabel: 'Adverts & Radio',
    turnaround: '24–48 hours',
    description:
      'Persuasive audio adverts tailored for shops, supermarkets, salons, pharmacies, clinics, restaurants, and local enterprises—ready for FM radio, street speakers, and WhatsApp promos.',
    deliverables: '30s & 60s cuts, Runyankore/Luganda/English voice-over',
  },
  {
    index: '05',
    id: 'company-adverts',
    title: 'Company Adverts',
    category: 'broadcast',
    categoryLabel: 'Adverts & Radio',
    turnaround: '24–48 hours',
    description:
      'Polished corporate and institutional commercial campaigns for companies, SACCOs, NGOs, schools, and multi-branch brands with custom music beds and clear brand messaging.',
    deliverables: 'Campaign master, radio & video audio mixes, script polish',
  },
  {
    index: '06',
    id: 'adverts-recording',
    title: 'Adverts Recording',
    category: 'broadcast',
    categoryLabel: 'Adverts & Radio',
    turnaround: '24–48 hours',
    description:
      'Crisp commercial voice-overs for events, churches, community announcements, rallies, and promotional campaigns in Western Uganda with sound effects.',
    deliverables: '30s & 60s cuts, broadcast-ready audio',
  },
  {
    index: '07',
    id: 'radio-adverts',
    title: 'Radio Adverts',
    category: 'broadcast',
    categoryLabel: 'Adverts & Radio',
    turnaround: '24 hours',
    description:
      'Loud, intelligible radio spots engineered specifically to cut through FM broadcast compression without harshness or distortion.',
    deliverables: 'FM-ready master, script polish, multi-language takes',
  },
  {
    index: '08',
    id: 'jingles-sweepers',
    title: 'Jingles & Sweepers',
    category: 'broadcast',
    categoryLabel: 'Adverts & Radio',
    turnaround: '1–3 days',
    description:
      'Memorable sung station jingles, show openers, transitions, and voice sweepers that give radio presenters, podcasts, and businesses an unmistakable signature.',
    deliverables: 'Sung hooks, dry voice, wet FX mix',
  },
  {
    index: '09',
    id: 'dj-drops',
    title: 'DJ Drops',
    category: 'broadcast',
    categoryLabel: 'Adverts & Radio',
    turnaround: 'Same day',
    description:
      'Punchy, high-energy vocal tags, stutter edits, sirens, and custom producer/DJ shout-outs built to stand out on mixtapes, events, and live sets.',
    deliverables: 'Dry & processed drops, pack of 3–10 tags',
  },
  {
    index: '10',
    id: 'instrumentals-sale',
    title: 'Instrumentals for Sale',
    category: 'instrumentals',
    categoryLabel: 'Instrumentals',
    turnaround: 'Ready now',
    description:
      'Original ready-to-record beats and custom productions across Afrobeat, Ugandan pop, Dancehall, Gospel, Hip-Hop, and Acoustic ballads.',
    deliverables: 'MP3 lease, WAV master, tracked-out stems',
  },
  {
    index: '11',
    id: 'music-lessons',
    title: 'Music Lessons',
    category: 'lessons',
    categoryLabel: 'Lessons',
    turnaround: 'Weekly schedule',
    description:
      'Practical foundations in rhythm, chord progressions, ear training, timing, and song structure tailored for beginners and growing performers.',
    deliverables: 'One-on-one coaching, guided practice drills',
  },
  {
    index: '12',
    id: 'keyboard-lessons',
    title: 'Keyboard Lessons',
    category: 'lessons',
    categoryLabel: 'Lessons',
    turnaround: 'Weekly schedule',
    description:
      'Hands-on keyboard training covering scales, inversions, gospel chords, live band accompaniment, worship flow, and melody playing.',
    deliverables: 'Weighted-key studio practice, chord charts',
  },
  {
    index: '13',
    id: 'vocal-training',
    title: 'Vocal Training & Practice',
    category: 'lessons',
    categoryLabel: 'Lessons',
    turnaround: 'Drop-in or weekly',
    description:
      'Breath control, pitch accuracy, microphone technique, warm-ups, harmony practice, and stage confidence coached right inside the studio.',
    deliverables: 'Vocal exercises, mic coaching, recorded feedback',
  },
  {
    index: '14',
    id: 'other-audio',
    title: 'Additional Audio Services',
    category: 'recording',
    categoryLabel: 'Recording & Mixing',
    turnaround: 'Custom scope',
    description:
      'Choir and acoustic demos, audio restoration, speech editing, background music scoring, wedding intros, caller ringback tunes, and custom audio requests.',
    deliverables: 'Tailored to project brief',
  },
];

export const LESSON_PILLARS = [
  {
    title: 'Keyboard Mastery',
    detail: 'Learn chords, progressions, voicings, worship accompaniment, and live stage playing on studio keyboards.',
  },
  {
    title: 'Vocal Training & Practice',
    detail: 'Daily warm-ups, breath support, pitch stability, harmonies, and confident microphone technique.',
  },
  {
    title: 'Practical Music Foundations',
    detail: 'Rhythm, song timing, ear training, and writing exercises tailored to solo artists, choirs, and beginners.',
  },
];

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}
