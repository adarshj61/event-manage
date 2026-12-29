import { siteMedia } from './media';

// Leadership and core team roles at Amar Art and Work.
export const teamProfiles = [
  {
    id: 'role-01',
    number: '01',
    roleTitle: 'Founder & Owner',
    department: 'Leadership & Direction',
    note: 'Leads overall direction, client partnerships, and project oversight for Amar Art and Work across Bihar.',
    image: siteMedia.teamFounder,
    objectPosition: '50% 18%',
  },
  {
    id: 'role-02',
    number: '02',
    roleTitle: 'Operations Lead, Production Coordinator, Client & Campaign Lead',
    department: 'Operations, Production & Campaigns',
    note: 'Oversees on-ground event operations, stage and technical production coordination, client servicing, and campaign execution across Bihar.',
    image: siteMedia.teamOperations,
    objectPosition: '50% 16%',
  },
];

// Recognition highlights supplied by Amar Art and Work.
export const awardsList = [
  {
    id: 'award-01',
    number: '01',
    title: 'Institutional Felicitation — Patna',
    issuer: 'Public & Cultural Recognition',
    region: 'Patna, Bihar',
    note: 'Commemorative felicitation recognising event execution and community engagement in Patna, Bihar.',
    image: siteMedia.award01,
    objectPosition: '50% 42%',
  },
  {
    id: 'award-02',
    number: '02',
    title: 'Cultural Programme Honour',
    issuer: 'Cultural & Community Appreciation',
    region: 'Bihar, India',
    note: 'Ceremonial recognition and commemorative presentation honouring event support at a cultural gathering in Bihar.',
    image: siteMedia.award02,
    objectPosition: '50% 22%',
  },
  {
    id: 'award-03',
    number: '03',
    title: 'Award of Appreciation — Bihar Medical Expo',
    issuer: 'Bihar Medical Expo',
    region: 'Patna, Bihar',
    note: 'Award of Appreciation plaque presented to Amar Arts and Works for exhibition and event coordination support at the Bihar Medical Expo.',
    image: siteMedia.award03,
    objectPosition: '50% 18%',
  },
];

// Sectors and partner categories served across Bihar.
export const clientSectors = [
  { id: 'sec-01', name: 'GOVERNMENT BODIES', sub: 'Official Ceremonies & Summits' },
  { id: 'sec-02', name: 'CORPORATE ENTERPRISE', sub: 'Conferences & Brand Launches' },
  { id: 'sec-03', name: 'TRADE EXHIBITIONS', sub: 'Pavilions, Stalls & Expos' },
  { id: 'sec-04', name: 'HEALTHCARE FORUMS', sub: 'Medical Expos & Symposiums' },
  { id: 'sec-05', name: 'CULTURAL INSTITUTIONS', sub: 'Festivals & Convocations' },
  { id: 'sec-06', name: 'PUBLIC CAMPAIGNS', sub: 'Roadshows & Outdoor Media' },
];

// Client engagement & delivery standards across core event verticals.
export const deliveryHighlights = [
  {
    id: 'del-01',
    pillar: 'PROTOCOL & PRECISION',
    quote:
      'Disciplined venue planning, protocol-aware dais setups, clear audio-visual cues, and attentive guest movement coordination tailored for conferences and institutional ceremonies across Bihar.',
    division: 'Corporate & Government Events',
    region: 'Patna & Across Bihar',
  },
  {
    id: 'del-02',
    pillar: 'EXHIBITION & ARCH PRODUCTION',
    quote:
      'From illuminated convention welcome archways and branded exhibition pavilions to multi-stall trade floors, every visual touchpoint is built for strong crowd flow and brand presence.',
    division: 'Exhibitions, Branding & Inaugurations',
    region: 'Convention Centres & Venues',
  },
  {
    id: 'del-03',
    pillar: 'LIVE STAGE & FIELD EXECUTION',
    quote:
      'Coordinated stage trussing, dynamic lighting, live artist management, and multi-district field supervision keep cultural programmes, concerts, and regional campaigns running on schedule.',
    division: 'Cultural Programmes & Campaigns',
    region: 'All Districts of Bihar',
  },
];
