import proj1 from '@/assets/proj-1.jpg';
import proj2 from '@/assets/proj-2.jpg';
import proj3 from '@/assets/proj-3.jpg';
import proj4 from '@/assets/proj-4.jpg';
import proj5 from '@/assets/proj-5.jpg';
import proj6 from '@/assets/proj-6.jpg';

import g43 from '@/assets/cdn/13.18.43.jpeg';
import g44 from '@/assets/cdn/13.18.44.jpeg';
import g44a from '@/assets/cdn/13.18.44_1.jpeg';
import g44b from '@/assets/cdn/13.18.44_2.jpeg';
import g45 from '@/assets/cdn/13.18.45_1.jpeg';
import g46 from '@/assets/cdn/13.18.46.jpeg';
import g46a from '@/assets/cdn/13.18.46_1.jpeg';
import g47 from '@/assets/cdn/13.18.47_1.jpeg';
import g47a from '@/assets/cdn/13.18.47_1.jpeg';
import g47b from '@/assets/cdn/13.18.47_2.jpeg';
import g48 from '@/assets/cdn/13.18.48.jpeg';
import g48a from '@/assets/cdn/13.18.48_1.jpeg';
import g48b from '@/assets/cdn/13.18.48_2.jpeg';
import g49 from '@/assets/cdn/13.18.49.jpeg';
import g49a from '@/assets/cdn/13.18.49_1.jpeg';
import g49b from '@/assets/cdn/13.18.49_1.jpeg';

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  location: string;
  sector: string;
  year: string;
  scope: string[];
  area: string;
  cover: string;
  summary: string;
  challenge: string;
  solution: string;
  outcome: string;
  gallery: { src: string; caption: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'ernest-chemists-retail',
    title: 'Ernest Chemists — Retail Fit-out',
    client: 'Ernest Chemists Limited',
    location: 'Multiple branches, Ghana',
    sector: 'Pharmaceutical Retail',
    year: '2023',
    scope: [
      'Suspended ceilings',
      'Drywall partitions',
      'Skimming & painting',
      'Lighting integration',
    ],
    area: '1,800 m² across branches',
    cover: proj1,
    summary:
      "A multi-branch interior finishing programme for one of Ghana's largest pharmaceutical retail chains, delivering a consistent customer experience across every new outlet.",
    challenge:
      'Ernest Chemists needed a repeatable interior standard that could be rolled out across new and refurbished branches without disrupting trading. Each store had different ceiling heights, services routing, and structural constraints.',
    solution:
      'We standardised a modular suspended ceiling design with integrated recessed lighting, curved bulkheads over service counters, and skimmed walls finished to a premium paint specification. Works were programmed in tightly sequenced night shifts to keep stores trading.',
    outcome:
      'A cohesive, brand-consistent retail environment delivered on time across every branch, with zero trading disruption and improved in-store lighting performance.',
    gallery: [
      {
        src: g48b,
        caption: 'Curved bulkhead over the main service counter with integrated downlights.',
      },
      { src: g48, caption: 'Skimmed ceiling soffit with concealed cove lighting detail.' },
      {
        src: g49,
        caption: 'Completed sales floor with arched display recesses and acoustic ceiling.',
      },
      { src: g48a, caption: 'Smooth skim finish and feature downlight zoning.' },
    ],
  },
  {
    slug: 'keed-capital-labone',
    title: 'Keed Capital — Labone Office Tower',
    client: 'Keed Capital',
    location: 'Labone, Accra',
    sector: 'Commercial Office',
    year: '2023',
    scope: ['Acoustic ceilings', 'Drywall partitions', 'Painting', 'Glazed partitions'],
    area: '3,400 m² ceilings · 650 m² partitions',
    cover: proj2,
    summary:
      'Full interior fit-out of a multi-floor corporate headquarters combining open-plan workspace, glazed meeting rooms and executive suites.',
    challenge:
      'Open-plan floors needed strong acoustic performance for trading and meeting environments while maintaining a clean, minimal aesthetic. Tight programme alignment with M&E trades was critical.',
    solution:
      'We installed Class A acoustic mineral-fibre ceilings on exposed grid, framed metal-stud partitions with double-board acoustic walls, and detailed framed glazed partitions for collaboration zones.',
    outcome:
      'A quiet, professional working environment with measurable acoustic improvement and a finish quality that met international corporate standards.',
    gallery: [
      { src: g49a, caption: 'Framed glazed meeting room with skim-finished bulkhead above.' },
      { src: g46, caption: 'Acoustic mineral-fibre ceiling grid with cassette AC integration.' },
      { src: g48a, caption: 'Executive corridor with concealed downlight strip.' },
    ],
  },
  {
    slug: 'dvla-haatso',
    title: 'DVLA Haatso Service Centre',
    client: 'DVLA Ghana',
    location: 'Haatso, Greater Accra',
    sector: 'Public Sector',
    year: '2022',
    scope: ['Plasterboard ceilings', 'Skimming', 'Painting'],
    area: '2,400 m²',
    cover: proj3,
    summary:
      'A high-traffic public service centre finished with a durable, easy-to-maintain plasterboard ceiling system and a clean institutional paint specification.',
    challenge:
      'The brief called for a long-span, monolithic ceiling that could conceal extensive M&E services while being robust enough for a heavy footfall environment.',
    solution:
      'We installed a fully suspended plasterboard ceiling with seamless skim coat, integrated access hatches, and a low-VOC paint system specified for public buildings.',
    outcome:
      "A bright, modern customer hall that meets DVLA's service standards and dramatically improved the visitor experience.",
    gallery: [
      { src: g46, caption: 'Suspended plasterboard grid section before final skim.' },
      { src: g46a, caption: 'Decorative coloured plasterboard feature ceiling.' },
      { src: g45, caption: 'Curved drop-ceiling detail with concealed downlights.' },
    ],
  },
  {
    slug: 'absa-headquarters-sankara',
    title: 'ABSA Headquarters — Sankara',
    client: 'Consar Limited (Main Contractor)',
    location: 'Sankara Interchange, Accra',
    sector: 'Banking',
    year: '2022',
    scope: ['Acoustic ceilings', 'Drywall partitions', 'Operable walls', 'Painting'],
    area: '6,000 m²',
    cover: proj4,
    summary:
      'A landmark banking headquarters fit-out delivered as a specialist sub-contract for Consar Limited, comprising acoustic ceilings, partitions and operable walls across multiple floors.',
    challenge:
      'Banking-grade acoustic separation between trading floors, dealing rooms and executive suites, all delivered within an aggressive main-contract programme.',
    solution:
      'We sequenced ceiling and partition packages floor-by-floor, used acoustic double-stud walls for sensitive zones, and installed operable wall systems for the executive conference suite.',
    outcome:
      "Handed over on programme to ABSA's main contractor with zero defects raised on first inspection.",
    gallery: [
      { src: g49a, caption: 'Framed glazed dealing-room partition with acoustic ceiling above.' },
      { src: g46, caption: 'Mineral-fibre acoustic ceiling on exposed grid.' },
      { src: g48, caption: 'Skimmed bulkhead detail over executive lift lobby.' },
    ],
  },
  {
    slug: 'union-global-systems',
    title: 'Union Global Systems HQ',
    client: 'Union Global Systems',
    location: 'Laterbiokorshie, Accra',
    sector: 'Corporate Office',
    year: '2021',
    scope: ['Drywall partitions', 'Skimming & painting', 'Ceiling features'],
    area: '2,000 m²',
    cover: proj5,
    summary:
      'A bespoke corporate headquarters featuring statement curved ceiling features, accent colour walls and a fully partitioned executive floor.',
    challenge:
      'The client wanted a corporate environment with a strong design statement — curved ceiling features, contrasting wall colours and seamless finishes throughout.',
    solution:
      "We hand-formed curved plasterboard ceiling rafts, applied a multi-coat skim and primer system, and finished with the client's brand colour palette including bold teal accents.",
    outcome:
      "A distinctive corporate identity expressed through architecture — now used in the company's recruitment and brand materials.",
    gallery: [
      { src: g47a, caption: 'Teal curved ceiling raft with downlight constellation.' },
      { src: g47b, caption: 'Concentric curved ceiling feature over the reception lounge.' },
      { src: g49b, caption: 'Layered curved ceiling and accent wall in brand teal.' },
      { src: g47, caption: 'Brand-coloured feature wall with arched display niche.' },
    ],
  },
  {
    slug: 'burma-camp-barracks',
    title: 'Burma Camp Soldier Barracks',
    client: 'Ghana Armed Forces',
    location: 'Burma Camp, Accra',
    sector: 'Defence / Residential',
    year: '2021',
    scope: ['Plasterboard ceilings', 'Drywall partitions', 'Painting'],
    area: '30 units · 13,000 m²',
    cover: proj6,
    summary:
      'A large-scale residential finishing package across 30 soldier accommodation units, delivered to a tight programme and a robust, low-maintenance specification.',
    challenge:
      'Repeatable, durable interior finishes across 30 units with strict cost control and rapid sequencing between trades.',
    solution:
      'We standardised a single ceiling and wall detail across all units, ran two parallel finishing crews, and used a hard-wearing trade paint system to maximise service life.',
    outcome:
      'All 30 units handed over within programme, with a finish quality praised by the project consultants on final inspection.',
    gallery: [
      { src: g44, caption: 'Completed unit interior with smooth skimmed ceiling.' },
      { src: g44a, caption: 'Repeatable wall and ceiling detail across all 30 units.' },
      { src: g43, caption: 'Painted soffit and recessed downlights in a typical unit.' },
    ],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);

// Service imagery (real project photos matched to each service)
export const serviceImages = {
  drywall: g49a,
  acoustic: g46,
  painting: g47a,
  operable: g49a,
  doors: g49,
  materials: g46,
};

export const WHATSAPP_NUMBER = '233547578467';
export const EMAIL = 'craftyfinisherslimited@gmail.com';
