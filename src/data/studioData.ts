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
  mainAddress: 'Naluvule, Nansana, Kampala, Uganda',
  mainMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Naluvule+Nansana+Kampala+Uganda',
  branchShort: 'Kabwohe Town, Sheema Municipality',
  branchLandmark: 'Behind Petrocity',
  branchAddress: 'Kabwohe Town, Sheema Municipality, behind Petrocity',
  branchMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Petrocity+Kabwohe+Sheema+Uganda',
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
      'We record solo artists, groups, and choirs in a quiet vocal booth with producer guidance so your voice sounds clear and strong.',
    deliverables: 'Lead vocals, backup harmonies & final track',
  },
  {
    index: '02',
    id: 'mixing-mastering',
    title: 'Music Mixing & Mastering',
    category: 'recording',
    categoryLabel: 'Recording & Mixing',
    turnaround: '2–4 days',
    description:
      'We balance your beat and vocals, clean up noise, and master your song so it plays loudly and clearly on radio, clubs, YouTube, and phones.',
    deliverables: 'Final WAV & MP3 song + performance track',
  },
  {
    index: '03',
    id: 'song-writing',
    title: 'Song Writing & Arrangement',
    category: 'recording',
    categoryLabel: 'Recording & Mixing',
    turnaround: 'Collaborative',
    description:
      'We help you write catchy hooks, verses, and melodies in English, Luganda, or Runyankore and organize your full song from start to finish.',
    deliverables: 'Written lyrics & full song melody guide',
  },
  {
    index: '04',
    id: 'business-adverts',
    title: 'Business Adverts',
    category: 'broadcast',
    categoryLabel: 'Adverts & Radio',
    turnaround: '24–48 hours',
    description:
      'We record clear adverts for shops, supermarkets, salons, clinics, restaurants, and small businesses to play on radio, loudspeakers, or WhatsApp.',
    deliverables: '30s & 60s business adverts in local languages',
  },
  {
    index: '05',
    id: 'company-adverts',
    title: 'Company Adverts',
    category: 'broadcast',
    categoryLabel: 'Adverts & Radio',
    turnaround: '24–48 hours',
    description:
      'We produce professional company adverts for brands, SACCOs, NGOs, schools, and organizations—complete with voice-over, music, and sound effects.',
    deliverables: 'Company advert audio for radio, TV & social media',
  },
  {
    index: '06',
    id: 'adverts-recording',
    title: 'Adverts Recording',
    category: 'broadcast',
    categoryLabel: 'Adverts & Radio',
    turnaround: '24–48 hours',
    description:
      'We record all types of adverts for businesses, companies, radios, churches, events, and street promotions—delivered fast with clear voices and music.',
    deliverables: 'Voice-over, background music & ready-to-play audio',
  },
  {
    index: '07',
    id: 'radio-adverts',
    title: 'Radio Adverts',
    category: 'broadcast',
    categoryLabel: 'Adverts & Radio',
    turnaround: '24 hours',
    description:
      'We make clear, attention-grabbing radio adverts mixed specifically to sound loud and sharp on FM radio stations.',
    deliverables: 'FM radio-ready advert audio',
  },
  {
    index: '08',
    id: 'advert-script-writing',
    title: 'Script Writing for Adverts',
    category: 'broadcast',
    categoryLabel: 'Adverts & Radio',
    turnaround: 'Same day',
    description:
      'We write clear, catchy advert scripts for your business, company, product, or radio campaign in English, Luganda, or Runyankore before recording.',
    deliverables: 'Written 30s & 60s advert scripts',
  },
  {
    index: '09',
    id: 'jingles-sweepers',
    title: 'Jingles & Sweepers',
    category: 'broadcast',
    categoryLabel: 'Adverts & Radio',
    turnaround: '1–3 days',
    description:
      'We sing and produce short station jingles, show intros, and voice sweepers that make your radio show, podcast, or business easy to remember.',
    deliverables: 'Sung jingle, dry voice & full FX mix',
  },
  {
    index: '10',
    id: 'dj-drops',
    title: 'DJ Drops',
    category: 'broadcast',
    categoryLabel: 'Adverts & Radio',
    turnaround: 'Same day',
    description:
      'We record bold DJ shout-outs, voice tags, and sound effects so DJs and presenters stand out in clubs, mixes, and live shows.',
    deliverables: 'Custom DJ drops (dry & with effects)',
  },
  {
    index: '11',
    id: 'instrumentals-sale',
    title: 'Instrumentals for Sale',
    category: 'instrumentals',
    categoryLabel: 'Instrumentals',
    turnaround: 'Ready now',
    description:
      'We sell ready-made beats and create custom instrumentals in Afrobeat, Ugandan Pop, Dancehall, Gospel, Hip-Hop, and Acoustic styles.',
    deliverables: 'Ready MP3/WAV beat or custom instrumental',
  },
  {
    index: '12',
    id: 'music-lessons',
    title: 'Music Lessons',
    category: 'lessons',
    categoryLabel: 'Lessons',
    turnaround: 'Weekly schedule',
    description:
      'We teach beginners and growing musicians rhythm, timing, chords, and how music works in easy, step-by-step studio sessions.',
    deliverables: 'One-on-one or small group lessons',
  },
  {
    index: '13',
    id: 'keyboard-lessons',
    title: 'Keyboard Lessons',
    category: 'lessons',
    categoryLabel: 'Lessons',
    turnaround: 'Weekly schedule',
    description:
      'We teach you how to play keyboard from scratch—chords, scales, gospel and worship songs, and live band playing right on studio keyboards.',
    deliverables: 'Hands-on keyboard practice & chord guides',
  },
  {
    index: '14',
    id: 'vocal-training',
    title: 'Vocal Training & Practice',
    category: 'lessons',
    categoryLabel: 'Lessons',
    turnaround: 'Drop-in or weekly',
    description:
      'We train singers on breathing, staying on key, harmonies, and using a studio microphone with confidence.',
    deliverables: 'Vocal warm-ups, mic training & practice',
  },
  {
    index: '15',
    id: 'other-audio',
    title: 'Additional Audio Services',
    category: 'recording',
    categoryLabel: 'Recording & Mixing',
    turnaround: 'Custom scope',
    description:
      'We handle choir recordings, speech editing, background music for videos, wedding intros, caller tunes, and any other audio recording work.',
    deliverables: 'Custom audio work made to order',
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

export const EVENT_OCCASIONS: string[] = [
  'Wedding Parties',
  'Birthday Parties',
  'Introductions',
  'Giveaways',
  'Thanksgivings',
  'Corporate Events',
  'Club Performances',
  'Shows & Concerts',
];

export const FEATURED_ARTISTS: string[] = [
  'Tabs Mrman',
  'Viv Bruvic',
  'Big Brother',
  'Abby Man',
  'Kpause',
  'Son of Abraham',
  'Jay T',
];

export const FOUNDER_PROFILE = {
  roleLabel: 'Founder & Director',
  fullName: 'Tumusiime Aggrey',
  knownAs: 'Tabs Mrman',
  organizations: 'Majestic Records & Majestic Music Entertainment',
  disciplines: 'Singer, Producer, Voice-Over Artist & Songwriter',
  experience: '13+ Years Experience',
  summary:
    'Tumusiime Aggrey, commonly known as Tabs Mrman, is the Founder and Director of Majestic Records and Majestic Music Entertainment. As a singer, producer, voice-over artist, and songwriter with over 13 years of experience, he leads studio production, talent development, and commercial voice work.',
};

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}
