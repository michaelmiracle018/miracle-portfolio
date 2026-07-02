import {
  Layers,
  Volume2,
  Paintbrush,
  MoveHorizontal,
  DoorOpen,
  Package,
  Server,
  Shield,
  Clock,
  Award,
  Ruler,
  Wrench,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';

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
import g49b from '@/assets/cdn/13.18.49_2.jpeg';

export type ServiceDetails = {
  sector: string;
  location: string;
  materials: string;
  completion: string;
  area: string;
  performance: string;
};

export type ServiceSection = {
  heading: string;
  body: string;
  image: string;
  caption: string;
};

export type ServiceFeature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type Service = {
  slug: string;
  title: string;
  tagline: string;
  subtitle: string;
  overview: string;
  icon: LucideIcon;
  hero: string;
  intro: string;
  details: ServiceDetails;
  challenge: string;
  solution: string;
  outcome: string;
  sections: ServiceSection[];
  features: ServiceFeature[];
  benefits: string[];
  process: { step: string; body: string }[];
  applications: string[];
  gallery: { src: string; caption: string }[];
  related: string[]; // case-study slugs
};

// Verified Pexels stock (well-known stable IDs) for fill imagery
const p = (id: string, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

// Subject-accurate imagery — actual in-house project photos for each discipline,
// supplemented by curated Pexels stock where in-house photos don't cover a topic.
const img = {
  // Drywall partitions — framed glazed partition + drywall niches/walls
  drywall1: g49a,
  drywall2: g47,
  drywall3: g47b,
  drywall4: g48a,
  drywall5: p('1216589'),
  // Acoustic ceilings — suspended grids and ceilings
  ac1: g46,
  ac2: g46a,
  ac3: g45,
  ac4: g48,
  ac5: g49,
  // Skimming & painting — skimmed & painted interiors
  paint1: g48b,
  paint2: g44,
  paint3: g44a,
  paint4: g43,
  paint5: g44b,
  // Operable / movable walls — framed glazed + event spaces
  op1: g49a,
  op2: p('1267338'),
  op3: p('159213'),
  op4: p('7563494'),
  op5: p('260931'),
  // Automatic doors — glass entrances
  door1: p('2462015'),
  door2: p('277559'),
  door3: p('159213'),
  door4: p('1707823'),
  door5: p('373965'),
  // Computer raised floors — server room / data-centre flooring
  raised1: p('325229'),
  raised2: p('1148820'),
  raised3: p('442150'),
  raised4: p('1181271'),
  raised5: p('159306'),
  // Supply of materials
  mat1: p('834892'),
  mat2: p('1267338'),
  mat3: g46,
  mat4: p('1267325'),
  mat5: p('4481260'),
};

export const services: Service[] = [
  {
    slug: 'drywall-partitions',
    title: 'Drywall Partitions',
    tagline:
      'Durable, cost-effective partition systems with superior acoustic and fire performance.',
    subtitle: 'Engineered partition systems for commercial, healthcare and residential interiors.',
    overview:
      'We design, supply and install metal-stud drywall partitions that meet international standards for acoustic performance, fire resistance and finish quality — delivered to programme on every project.',
    icon: Layers,
    hero: img.drywall1,
    intro:
      'Our drywall partition systems provide flexible, high-performance space division for corporate, commercial and residential interiors. Engineered with galvanised metal stud framing, double-board acoustic linings and seamless skim finishes, every partition we install is designed to meet international standards for sound insulation, fire resistance and surface quality.',
    details: {
      sector: 'Commercial · Healthcare · Residential',
      location: 'Accra · Ghana-wide',
      materials: 'Galvanised stud & track · Plasterboard · Mineral wool · Acoustic sealants',
      completion: '5–15 working days per typical floor',
      area: 'Up to 5,000 m² per programme',
      performance: 'Up to 55dB Rw · 30–120 min fire rating',
    },
    challenge:
      'Modern commercial fit-outs demand partitions that satisfy increasingly stringent acoustic, fire and finish specifications — without holding up the wider construction programme. Many sites also require live-environment installation around occupied floors.',
    solution:
      'We pre-coordinate every partition layout against M&E drawings, fabricate complex junctions off-site where possible, and sequence installation to allow next-trade follow-on within 48 hours of skim. Double-board, double-stud assemblies achieve specified Rw and FR ratings first time.',
    outcome:
      'Snag-free, paint-ready partitions handed over on programme, with documented acoustic test data and fire-rating certificates for every system installed.',
    sections: [
      {
        heading: 'Acoustic engineering, not just construction',
        body: "Every partition is selected from a tested wall system — stud size, board layering and insulation density chosen to hit the specified Rw value. We work from the project's acoustic report and verify on completion.",
        image: img.drywall2,
        caption:
          'Double-stud acoustic partition with mineral wool quilt prior to second board layer.',
      },
      {
        heading: 'Fire compartmentation done properly',
        body: "Fire-rated partitions are only as good as their detailing. We fire-stop every penetration, dress every head deflection bead, and document the system reference against the manufacturer's test certificate.",
        image: img.drywall3,
        caption:
          'Fire-rated stud assembly with intumescent sealant at the floor and soffit junction.',
      },
      {
        heading: 'Level 5 skim, paint-ready',
        body: 'Joints are taped, three-coat filled and the entire face is given a polished skim — the substrate the architect specified and the painter wants.',
        image: img.drywall4,
        caption: 'Plasterboard face fully skimmed and lighting-checked before paint.',
      },
    ],
    features: [
      {
        title: 'Acoustic up to 55dB Rw',
        description: 'Tested wall systems matched to the project acoustic report.',
        icon: Volume2,
      },
      {
        title: '30–120 min fire rating',
        description: 'Certified assemblies with full fire-stopping detail.',
        icon: Shield,
      },
      {
        title: 'Rapid installation',
        description: 'Up to 200 m² per crew per shift on typical layouts.',
        icon: Clock,
      },
      {
        title: 'Concealed services',
        description: 'Coordinated routing for M&E with no compromise on rating.',
        icon: Wrench,
      },
      {
        title: 'Level 5 finish',
        description: 'Polished skim ready for premium paint specifications.',
        icon: Sparkles,
      },
      {
        title: 'Lightweight build-up',
        description: 'Reduced structural load versus blockwork alternatives.',
        icon: Ruler,
      },
    ],
    benefits: [
      'Class A acoustic performance up to 55dB Rw',
      'Fire-rated systems from 30 to 120 minutes',
      'Lightweight — reduced structural load',
      'Concealed services routing',
      'Rapid installation, minimal site disruption',
      'Seamless skim and paint-ready finish',
    ],
    process: [
      {
        step: '01 · Survey',
        body: 'Site measure, services coordination and partition layout sign-off.',
      },
      {
        step: '02 · Framing',
        body: 'Galvanised stud and track erection with deflection heads where required.',
      },
      {
        step: '03 · Linings',
        body: 'Single or double plasterboard with acoustic mineral wool infill.',
      },
      {
        step: '04 · Jointing & skim',
        body: 'Tape, jointing and full skim coat to a Level 5 finish.',
      },
      {
        step: '05 · Handover',
        body: 'Snag-free, paint-ready partitions ready for next-trade follow-on.',
      },
    ],
    applications: [
      'Banking halls',
      'Corporate offices',
      'Hospitals & clinics',
      'Retail stores',
      'Residential apartments',
      'Educational facilities',
    ],
    gallery: [
      { src: img.drywall1, caption: 'Stud framework set out for an acoustic office partition.' },
      { src: img.drywall2, caption: 'Double-stud acoustic partition with mineral wool quilt.' },
      {
        src: img.drywall3,
        caption: 'Fire-rated assembly under construction with sealed perimeters.',
      },
      { src: img.drywall4, caption: 'Completed partition skimmed and ready for paint.' },
      { src: img.drywall5, caption: 'Plasterboard install in progress with concealed services.' },
    ],
    related: ['keed-capital-labone', 'ernest-chemists-retail'],
  },
  {
    slug: 'acoustic-ceilings',
    title: 'Acoustic Ceilings',
    tagline:
      'Premium ceiling systems combining aesthetic refinement with measurable acoustic performance.',
    subtitle:
      'Suspended grids, baffles and rafts engineered for reverberation control and architectural impact.',
    overview:
      'From mineral-fibre tile systems to bespoke metal baffles and timber-finish rafts, our ceilings control sound, conceal services and elevate every space we work in.',
    icon: Volume2,
    hero: img.ac1,
    intro:
      'From mineral-fibre tile systems to bespoke metal baffles and timber-finish rafts, we install ceiling solutions that control reverberation, conceal services and elevate the architectural language of any space. Every ceiling is set out with laser precision and integrated with lighting, HVAC and sprinkler installations.',
    details: {
      sector: 'Corporate · Hospitality · Healthcare · Education',
      location: 'Accra · Ghana-wide',
      materials: 'Mineral fibre · Metal · Timber-finish baffles · T24/T15 grids',
      completion: 'From 7 days per floor plate',
      area: 'Up to 8,000 m² per programme',
      performance: 'NRC up to 0.95 · CAC up to 40',
    },
    challenge:
      'Architects expect ceilings to do three jobs at once: hide a coordinated services zone, absorb sound, and look exceptional under daylight and feature lighting. M&E congestion often arrives late, forcing real-time coordination.',
    solution:
      'We model the ceiling zone with the M&E sub-contractors before grid set-out, build perimeter shadow gaps to architect detail, and sequence tile install so that the last lighting and sprinkler trims drop in cleanly with no exposed cuts.',
    outcome:
      'Architecturally crisp ceilings with measurable acoustic uplift, full service access where it matters, and consistent reveal lines through every plane change.',
    sections: [
      {
        heading: 'Set-out is everything',
        body: "We laser-level the perimeter from the architect's reflected ceiling plan, then work the grid inward so reveal cuts are symmetrical and every fixture sits centred in its tile.",
        image: img.ac2,
        caption:
          'Suspension grid laser-set with symmetric perimeter cuts and integrated downlights.',
      },
      {
        heading: 'Baffles, rafts and feature ceilings',
        body: 'Linear baffles in timber-finish aluminium, acoustic rafts over collaboration zones, and bespoke ceiling features in metal or fabric — engineered for both Sabine absorption and visual rhythm.',
        image: img.ac3,
        caption: 'Timber-finish linear baffle ceiling installed across an open-plan workspace.',
      },
      {
        heading: 'Concealed-grid plasterboard',
        body: 'Where the design calls for a monolithic soffit, we install MF-suspended plasterboard ceilings with shadow gap perimeters, fully skimmed to a flat paint-ready finish.',
        image: img.ac4,
        caption: 'Concealed-grid plasterboard ceiling with crisp shadow gap detail.',
      },
    ],
    features: [
      {
        title: 'NRC up to 0.95',
        description: 'Class A absorbers for open-plan and acoustically sensitive rooms.',
        icon: Volume2,
      },
      {
        title: 'Demountable access',
        description: 'Full service access through tiles, hinged panels or hatches.',
        icon: Wrench,
      },
      {
        title: 'Architectural finishes',
        description: 'Mineral, metal, timber-finish, fabric and bespoke options.',
        icon: Sparkles,
      },
      {
        title: 'Seismic bracing',
        description: 'Where specified, full seismic suspension to manufacturer detail.',
        icon: Shield,
      },
      {
        title: 'M&E integration',
        description: 'Coordinated cut-outs for lighting, HVAC and sprinklers.',
        icon: Ruler,
      },
      {
        title: 'Hygienic systems',
        description: 'Wipe-clean and antimicrobial tiles for healthcare.',
        icon: Award,
      },
    ],
    benefits: [
      'NRC ratings up to 0.95',
      'Demountable grids for full service access',
      'Concealed and exposed-grid options',
      'Acoustic baffles, rafts and clouds',
      'Integration with all M&E services',
      'Hygienic systems for healthcare environments',
    ],
    process: [
      {
        step: '01 · Set out',
        body: 'Laser-levelled perimeter and grid set-out from architectural drawings.',
      },
      {
        step: '02 · Suspension',
        body: 'Primary and secondary grids hung with seismic bracing where specified.',
      },
      {
        step: '03 · Services coordination',
        body: 'Lighting, HVAC and sprinkler integration in tile cuts.',
      },
      {
        step: '04 · Tile install',
        body: 'Acoustic tiles, baffles or rafts installed to manufacturer tolerances.',
      },
      {
        step: '05 · Snag & sign-off',
        body: 'Tile alignment, grid plumb and reveal checks complete the handover.',
      },
    ],
    applications: [
      'Open-plan offices',
      'Auditoriums & lecture halls',
      'Hospitals & laboratories',
      'Retail centres',
      'Hotel lobbies',
      'Government buildings',
    ],
    gallery: [
      { src: img.ac1, caption: 'Exposed-grid mineral-fibre ceiling with integrated downlights.' },
      { src: img.ac2, caption: 'Suspension grid set-out for a large open-plan floor plate.' },
      { src: img.ac3, caption: 'Timber-finish linear baffle ceiling.' },
      { src: img.ac4, caption: 'Concealed-grid plasterboard ceiling with shadow gap.' },
      { src: img.ac5, caption: 'Acoustic raft over a meeting cluster.' },
    ],
    related: ['keed-capital-labone', 'ernest-chemists-retail'],
  },
  {
    slug: 'skimming-painting',
    title: 'Skimming & Painting',
    tagline: 'Flawless surface finishes through expert skimming and premium paint specifications.',
    subtitle:
      'Mirror-flat substrates and multi-coat paint systems engineered for durability and design intent.',
    overview:
      'Our finishers deliver Level 4 and Level 5 skim, low-VOC and washable paint systems, and specialist decorative finishes that hold up under feature lighting and high-traffic use.',
    icon: Paintbrush,
    hero: img.paint1,
    intro:
      'A premium interior starts with a flawless substrate. Our skimming and painting teams deliver mirror-flat plaster surfaces and multi-coat paint systems specified for durability, washability and colour fastness — from low-VOC institutional finishes to designer matt emulsions.',
    details: {
      sector: 'Corporate · Hospitality · Healthcare · Residential',
      location: 'Accra · Ghana-wide',
      materials: 'Skim plaster · Low-VOC emulsion · HVLP topcoats · Specialist decorative finishes',
      completion: 'From 3 days per typical room',
      area: 'Any scale, from single rooms to full developments',
      performance: 'Level 5 skim · 5+ year colour-fast paint systems',
    },
    challenge:
      "Lighting reveals everything. A finish that looks acceptable under construction lighting can show every roller line and skim seam under the architect's feature lighting scheme.",
    solution:
      'We light-check every wall with raking light before signing it off, apply mist coats and full undercoats before topcoats, and HVLP-spray ceilings for a finish no roller can match.',
    outcome:
      'Surfaces that read as architecturally flat under any lighting condition, with a defect-free snag round documented at handover.',
    sections: [
      {
        heading: 'Substrate preparation is the job',
        body: "Make-good, dust-down, primer sealer — the unglamorous steps that decide whether the topcoat lasts. We don't skip them.",
        image: img.paint2,
        caption:
          'Cutting in around architectural details after substrate preparation and mist coat.',
      },
      {
        heading: 'Specification-driven paint systems',
        body: "We work with the architect's specified manufacturer — Dulux, Sigma, Jotun and others — applying their full multi-coat system for warrantied performance.",
        image: img.paint3,
        caption: "Multi-coat feature wall using the architect's specified colour and sheen.",
      },
      {
        heading: 'Spray finishes for flawless ceilings',
        body: 'Ceilings are HVLP-sprayed wherever access allows, eliminating roller texture and giving a perfectly diffuse surface.',
        image: img.paint4,
        caption: 'HVLP spray application on a freshly skimmed ceiling soffit.',
      },
    ],
    features: [
      {
        title: 'Level 4 & 5 skim',
        description: 'Polished plaster substrates engineered for premium paint.',
        icon: Sparkles,
      },
      {
        title: 'Low-VOC systems',
        description: 'Healthier indoor air for occupied workplaces and homes.',
        icon: Shield,
      },
      {
        title: 'Washable finishes',
        description: 'Scrub-resistant emulsions for healthcare and high-traffic.',
        icon: Award,
      },
      {
        title: 'Specialist finishes',
        description: 'Metallics, microcement, lime wash and decorative paint.',
        icon: Paintbrush,
      },
      {
        title: 'Spray application',
        description: 'HVLP ceilings and feature walls for diffuse, line-free finish.',
        icon: Wrench,
      },
      {
        title: 'Touch-up programme',
        description: 'Post-handover touch-ups during the defects period.',
        icon: Clock,
      },
    ],
    benefits: [
      'Level 4 and Level 5 skim finishes',
      'Low-VOC and washable paint systems',
      'Specialist finishes — metallic, microcement, lime wash',
      'Decorative feature walls and accent colours',
      'Anti-microbial finishes for healthcare',
      'Touch-up programme post-handover',
    ],
    process: [
      { step: '01 · Substrate prep', body: 'Make-good, dust-down and primer sealer application.' },
      { step: '02 · Skim coat', body: 'Two-coat skim plaster trowelled to a polished finish.' },
      {
        step: '03 · Mist & undercoat',
        body: 'Diluted mist coat plus full undercoat for adhesion.',
      },
      { step: '04 · Topcoats', body: 'Two finish coats applied with brush, roller or HVLP spray.' },
      { step: '05 · Snag', body: 'Lighting-checked snag round with full touch-up.' },
    ],
    applications: [
      'Corporate interiors',
      'Luxury residences',
      'Hotels & hospitality',
      'Retail flagships',
      'Public buildings',
    ],
    gallery: [
      { src: img.paint1, caption: 'Roller-applied finish coat on a freshly skimmed wall.' },
      { src: img.paint2, caption: 'Cutting in around architectural details with precision.' },
      { src: img.paint3, caption: 'Multi-coat paint system on a feature accent wall.' },
      { src: img.paint4, caption: 'Spray application for a flawless ceiling finish.' },
      { src: img.paint5, caption: 'Decorative finish detailing under feature lighting.' },
    ],
    related: ['ernest-chemists-retail', 'keed-capital-labone'],
  },
  {
    slug: 'operable-walls',
    title: 'Operable Walls',
    tagline: 'Movable wall systems that transform single spaces into multiple functional zones.',
    subtitle:
      'Top-hung acoustic moveable wall systems for hospitality, corporate and worship venues.',
    overview:
      'Manufacturer-trained installation of single-panel and continuously-hinged moveable walls — acoustic-rated, top-hung and floor-track-free for hassle-free daily operation.',
    icon: MoveHorizontal,
    hero: img.op1,
    intro:
      'Operable wall systems give conference centres, hotels, places of worship and corporate environments the agility to reconfigure space on demand. We install top-hung, single-panel and continuously-hinged systems with acoustic ratings up to 56dB Rw.',
    details: {
      sector: 'Hospitality · Conference · Worship · Corporate',
      location: 'Accra · Ghana-wide',
      materials: 'Aluminium track · Steel-framed panels · Veneer / fabric / laminate finishes',
      completion: '2–4 weeks per installation',
      area: 'Up to 100 m² per single wall run',
      performance: 'Up to 56dB Rw · Top-hung, no floor track',
    },
    challenge:
      'Operable walls only deliver their rated acoustic performance if the structural support, head track and floor profile are right. Get any one wrong and the wall is decorative, not functional.',
    solution:
      'We survey soffit deflection and floor flatness before track install, fix the head track to a manufacturer-approved structural support, and commission every seal until rated performance is achieved on site.',
    outcome:
      'Acoustic walls that deliver their certified Rw value in operation, with smooth one-person panel handling and a five-year manufacturer warranty.',
    sections: [
      {
        heading: 'Structural readiness comes first',
        body: 'We coordinate with the structural engineer to confirm the soffit can carry the dynamic load of the panels and provide approved fixing details before any track is delivered.',
        image: img.op2,
        caption: 'Soffit structural support installed prior to head-track fix.',
      },
      {
        heading: 'Acoustic seal commissioning',
        body: 'Top and bottom seals are adjusted panel by panel until the acoustic test confirms the rated Rw — not just the panel rating, but the in-situ wall performance.',
        image: img.op3,
        caption: 'Operable wall panels in commissioning, seals adjusted to rated performance.',
      },
      {
        heading: 'Stack-away, every day',
        body: 'We hand over with a facilities team training session covering panel handling, storage and routine seal maintenance — so the system stays as good as it was on day one.',
        image: img.op4,
        caption: 'Panels stacked into a recessed pocket, ready for a full-width event.',
      },
    ],
    features: [
      {
        title: 'Up to 56dB Rw',
        description: 'Rated acoustic separation verified on installation.',
        icon: Volume2,
      },
      {
        title: 'Top-hung',
        description: 'No floor track — clean, accessible, trip-free.',
        icon: Ruler,
      },
      {
        title: 'Single-person handling',
        description: 'Engineered for one operator to deploy.',
        icon: Clock,
      },
      {
        title: 'Premium finishes',
        description: 'Veneer, fabric, laminate and bespoke face options.',
        icon: Sparkles,
      },
      {
        title: 'Integrated pass-doors',
        description: 'Inset hinged doors for everyday access.',
        icon: DoorOpen,
      },
      {
        title: 'Manufacturer trained',
        description: 'Installation, commissioning and warranty support.',
        icon: Award,
      },
    ],
    benefits: [
      'Acoustic ratings up to 56dB Rw',
      'Single-panel and continuously-hinged options',
      'Top-hung, floor-track-free operation',
      'Premium veneer, fabric and laminate finishes',
      'Integrated pass-doors available',
      'Manufacturer-trained installation',
    ],
    process: [
      {
        step: '01 · Survey',
        body: 'Structural soffit and floor flatness survey with manufacturer approval.',
      },
      {
        step: '02 · Track install',
        body: 'Heavy-duty aluminium track installed to soffit with structural fixings.',
      },
      {
        step: '03 · Panel commission',
        body: 'Panels hung, levelled and commissioned to manufacturer spec.',
      },
      {
        step: '04 · Acoustic seal',
        body: 'Top and bottom seals adjusted to achieve rated acoustic performance.',
      },
      {
        step: '05 · Client training',
        body: 'Hand-over training for facilities teams plus warranty pack.',
      },
    ],
    applications: [
      'Conference centres',
      'Hotel ballrooms',
      'Corporate boardrooms',
      'Places of worship',
      'Training facilities',
    ],
    gallery: [
      { src: img.op1, caption: 'Top-hung operable wall closed for a private meeting.' },
      { src: img.op2, caption: 'Structural soffit support prior to head-track installation.' },
      { src: img.op3, caption: 'Acoustic seal commissioning in progress.' },
      { src: img.op4, caption: 'Panels stacked open to reveal a full-width event space.' },
      { src: img.op5, caption: 'Integrated pass-door within the panel layout.' },
    ],
    related: ['keed-capital-labone'],
  },
  {
    slug: 'automatic-doors',
    title: 'Automatic Doors',
    tagline:
      'Engineered automatic entrance systems for safety, accessibility and brand experience.',
    subtitle: 'EN16005-compliant sliding, swing, telescopic and revolving door installations.',
    overview:
      'We supply, install and service automatic entrance systems from leading European manufacturers — every installation commissioned to the EN16005 safety standard.',
    icon: DoorOpen,
    hero: img.door1,
    intro:
      'We supply and install sliding, swing, telescopic and revolving automatic door systems from leading European manufacturers. Every installation meets EN16005 safety standards and is commissioned with full safety-sensor validation.',
    details: {
      sector: 'Retail · Healthcare · Hospitality · Corporate',
      location: 'Accra · Ghana-wide',
      materials: 'Aluminium frame · Toughened/laminated safety glass · European operators',
      completion: '5–10 days per installation',
      area: 'Standard 2-leaf to bespoke wide-span entrances',
      performance: 'EN16005 compliant · Low-energy accessibility option',
    },
    challenge:
      'An entrance is a brand statement and a safety system in one. It has to look effortless every time it opens, every day, while passing the EN16005 safety test.',
    solution:
      "We size the operator and beam pattern from realistic foot-traffic projections, install structural headers that won't deflect under load, and commission every safety sensor with documented test results.",
    outcome:
      'Entrances that operate silently, fail-safe and reliably — backed by an annual service contract that keeps them compliant year on year.',
    sections: [
      {
        heading: 'Structural readiness',
        body: 'The header beam carries the entire weight of the operator and the moving leaves. We install structural reinforcement before any aluminium is delivered.',
        image: img.door2,
        caption: 'Structural header reinforcement installed before operator mount.',
      },
      {
        heading: 'Safety commissioning',
        body: 'Every motion and presence sensor is set, tested and documented to the EN16005 standard before sign-off — the only standard that matters.',
        image: img.door3,
        caption: 'Safety sensor zone test during EN16005 commissioning.',
      },
      {
        heading: 'Service and maintenance',
        body: 'We offer scheduled service contracts to keep belts, sensors and brakes within tolerance — the difference between a 5-year and a 15-year entrance.',
        image: img.door4,
        caption: 'Service technician completing a scheduled operator inspection.',
      },
    ],
    features: [
      {
        title: 'EN16005 compliant',
        description: 'Documented safety commissioning on every install.',
        icon: Shield,
      },
      {
        title: 'Sliding & swing',
        description: 'Telescopic and revolving variants available.',
        icon: DoorOpen,
      },
      {
        title: 'Low-energy operators',
        description: 'Accessibility-grade for healthcare and public use.',
        icon: Award,
      },
      {
        title: 'Safety glass',
        description: 'Toughened or laminated panels to BS EN 12150.',
        icon: Sparkles,
      },
      {
        title: 'Access control ready',
        description: 'Integration with card, biometric and BMS systems.',
        icon: Wrench,
      },
      {
        title: 'Annual service',
        description: 'Optional service contracts to keep entrances compliant.',
        icon: Clock,
      },
    ],
    benefits: [
      'EN16005-compliant safety commissioning',
      'Sliding, swing, telescopic and revolving options',
      'Accessibility-grade low-energy operators',
      'Integration with access control and BMS',
      'Annual service contracts available',
      'Toughened or laminated safety glass',
    ],
    process: [
      {
        step: '01 · Site survey',
        body: 'Opening dimensions, structural fixing and power supply confirmed.',
      },
      {
        step: '02 · Frame install',
        body: 'Header beam, jambs and structural reinforcement installed.',
      },
      { step: '03 · Mechanism', body: 'Operator, motor and belt assembly fitted and tensioned.' },
      { step: '04 · Glazing', body: 'Safety glass panels installed with brush and rubber seals.' },
      {
        step: '05 · Commissioning',
        body: 'Sensor validation, safety testing and EN16005 sign-off.',
      },
    ],
    applications: [
      'Banking halls',
      'Retail entrances',
      'Hospitals',
      'Hotel lobbies',
      'Corporate receptions',
      'Public buildings',
    ],
    gallery: [
      { src: img.door1, caption: 'Sliding automatic door entrance at a commercial reception.' },
      { src: img.door2, caption: 'Structural header reinforcement prior to operator.' },
      { src: img.door3, caption: 'Safety sensor commissioning to EN16005.' },
      { src: img.door4, caption: 'Scheduled service maintenance on an installed operator.' },
      { src: img.door5, caption: 'Glazed entrance with integrated automatic operator.' },
    ],
    related: ['ernest-chemists-retail'],
  },
  {
    slug: 'supply-of-materials',
    title: 'Supply of Materials',
    tagline: 'Trusted supply of acoustic panels, gypsum boards, suspension grids and accessories.',
    subtitle:
      'Trade-priced supply of high-performance interior finishing materials, delivered to site.',
    overview:
      'Specialist supply of acoustic panels, gypsum board, suspension grid and finishing accessories — direct trade accounts with the manufacturers we install.',
    icon: Package,
    hero: img.mat1,
    intro:
      'As a specialist contractor we maintain trade accounts with leading manufacturers, allowing us to supply and deliver high-performance acoustic panels, gypsum boards, suspension grids and finishing accessories at competitive trade pricing — to your site or to ours.',
    details: {
      sector: 'Main contractors · Sub-contractors · Self-build',
      location: 'Accra warehouse · Ghana-wide delivery',
      materials: 'Gypsum boards · Acoustic tiles · Grids · Fixings · Plasters · Tapes',
      completion: 'Same-week delivery on stocked items',
      area: 'Bulk orders for any project scale',
      performance: 'Manufacturer-warranted materials only',
    },
    challenge:
      'Sites lose programme to late material deliveries, damaged stock and incorrect specifications. Mixed-source procurement makes warranty claims a nightmare.',
    solution:
      "We consolidate the schedule against a single manufacturer's tested system, quality-check on goods-in, and deliver palletised to site with off-loading agreed in advance.",
    outcome:
      'Right materials, right quantities, right day — with a single point of contact for warranty and technical queries.',
    sections: [
      {
        heading: 'Specification before quotation',
        body: "We review the architect's spec and the contractor's schedule together before quoting — catching board-grade and grid-class mismatches before they become site disputes.",
        image: img.mat2,
        caption: 'Boards palletised and labelled to the project material schedule.',
      },
      {
        heading: 'Delivered, off-loaded, signed',
        body: "We coordinate off-loading, internal distribution and damage replacement at point of delivery — so site supervision isn't stuck managing logistics.",
        image: img.mat3,
        caption: 'Suspension grid components packaged for direct-to-floor distribution.',
      },
      {
        heading: 'Technical support',
        body: 'Our specifiers stay on the project, supporting installation-stage queries on detail, junctions and substitutions where the spec leaves room for interpretation.',
        image: img.mat4,
        caption: 'Finishing accessories, tapes and jointing compounds packed for site.',
      },
    ],
    features: [
      {
        title: 'Trade accounts',
        description: 'Direct supply from leading manufacturers.',
        icon: Award,
      },
      {
        title: 'Full system supply',
        description: 'Boards, grids, insulation, fixings, tapes — one PO.',
        icon: Package,
      },
      {
        title: 'Site-direct delivery',
        description: 'Palletised delivery with off-loading agreed.',
        icon: Clock,
      },
      {
        title: 'QC on goods-in',
        description: 'Damage replacement at point of delivery.',
        icon: Shield,
      },
      {
        title: 'Technical advice',
        description: 'Specifier support throughout installation.',
        icon: Wrench,
      },
      {
        title: 'Bulk pricing',
        description: 'Competitive trade pricing on programme orders.',
        icon: Sparkles,
      },
    ],
    benefits: [
      'Acoustic mineral-fibre and metal tiles',
      'Standard, moisture and fire-rated gypsum',
      'Galvanised stud, track and suspension grid',
      'Jointing tapes, compounds and skim plasters',
      'Bulk-order delivery direct to site',
      'Technical specification support',
    ],
    process: [
      { step: '01 · Specification', body: 'We review drawings and confirm material schedule.' },
      { step: '02 · Quotation', body: 'Trade-priced quote with delivery schedule and lead times.' },
      {
        step: '03 · Logistics',
        body: 'Direct-to-site or warehouse delivery with off-loading agreed.',
      },
      { step: '04 · QC', body: 'Goods-in inspection and damage replacement guarantee.' },
      {
        step: '05 · After-sales',
        body: 'Technical advice and reorder support throughout the project.',
      },
    ],
    applications: [
      'Main contractors',
      'Sub-contractors',
      'Self-build projects',
      'Facilities teams',
      'Design & build firms',
    ],
    gallery: [
      { src: img.mat1, caption: 'Gypsum boards palletised and ready for delivery.' },
      { src: img.mat2, caption: 'Material schedule labelled for project distribution.' },
      { src: img.mat3, caption: 'Suspension grid components packaged for site.' },
      { src: img.mat4, caption: 'Finishing accessories — beads, tapes and jointing compound.' },
      { src: img.mat5, caption: 'Acoustic tile delivery to a live project site.' },
    ],
    related: ['ernest-chemists-retail', 'keed-capital-labone'],
  },
  {
    slug: 'computer-raised-floors',
    title: 'Computer Raised Floors',
    tagline:
      'Modular access floor systems engineered for data centres, control rooms and modern offices.',
    subtitle:
      'Pedestal-supported raised access flooring with full void management for cabling and HVAC.',
    overview:
      'We supply and install high-performance computer raised floor systems — modular panels on adjustable pedestals — creating a fully serviced void for power, data, cooling and cable management beneath the finished floor.',
    icon: Server,
    hero: img.raised1,
    intro:
      "Our computer raised floor systems give server rooms, data centres, trading floors and high-spec offices a fully accessible service void beneath a level, load-rated finished floor. Engineered with steel-encapsulated panels on adjustable pedestals, every system is set out to the architect's grid and tested for point load and rolling load.",
    details: {
      sector: 'Data centres · Server rooms · Control rooms · Corporate',
      location: 'Accra · Ghana-wide',
      materials: 'Steel-encapsulated panels · Adjustable pedestals · Stringers · Antistatic finish',
      completion: 'From 7 days per 500 m² floor plate',
      area: 'Up to 3,000 m² per programme',
      performance: 'Concentrated load up to 6.7 kN · Antistatic surface',
    },
    challenge:
      'Data and control environments demand a perfectly flat finished floor, a clean service void for power and cooling, and a panel system that handles the point load of server racks without flex or noise — all installed without disrupting other trades.',
    solution:
      'We laser-survey the slab, set pedestals to a millimetre-accurate datum, lock the grid with stringers where load class requires it, and trim panels at the perimeter to a tight, gap-free reveal. Every void is left clean and labelled for the M&E follow-on.',
    outcome:
      'A level, load-rated and fully accessible floor that protects the cable management strategy and gives facilities teams effortless future access to every service.',
    sections: [
      {
        heading: 'Survey and pedestal set-out',
        body: 'We laser-level the slab, mark the architectural grid, and bond every pedestal to the slab on a measured datum so finished floor level holds across the whole room.',
        image: img.raised2,
        caption: 'Pedestal grid set out and bonded to the slab on a measured datum.',
      },
      {
        heading: 'Panels, stringers and load class',
        body: 'Steel-encapsulated panels are laid on the pedestals with stringers locked in for higher load classes, giving the floor its concentrated and rolling load capacity.',
        image: img.raised3,
        caption: 'Steel-encapsulated panels installed over stringer-locked pedestals.',
      },
      {
        heading: 'Service void & finishes',
        body: 'The void below is left clean, labelled and ready for cable trays, busbars and CRAC airflow — finished above with antistatic vinyl, HPL or carpet tiles to the project specification.',
        image: img.raised4,
        caption: 'Cabling and services neatly routed within the accessible raised floor void.',
      },
    ],
    features: [
      {
        title: 'Load-rated panels',
        description: 'Concentrated loads up to 6.7 kN for server-room duty.',
        icon: Shield,
      },
      {
        title: 'Adjustable pedestals',
        description: 'Set finished floor level to a millimetre across the room.',
        icon: Ruler,
      },
      {
        title: 'Full service void',
        description: 'Accessible cabling, busbar and CRAC airflow zone below.',
        icon: Wrench,
      },
      {
        title: 'Antistatic finishes',
        description: 'Vinyl, HPL or carpet tile to project specification.',
        icon: Sparkles,
      },
      {
        title: 'Future-proof access',
        description: 'Lift any panel with a suction tool for instant service access.',
        icon: Clock,
      },
      {
        title: 'Fire & smoke rated',
        description: 'Systems available with fire-rated panel cores.',
        icon: Award,
      },
    ],
    benefits: [
      'Concentrated load capacity up to 6.7 kN',
      'Fully accessible service void for cabling and cooling',
      'Adjustable pedestals for absolute floor flatness',
      'Antistatic surface finishes for sensitive equipment',
      'Modular — reconfigure as racks and services move',
      'Fire-rated and acoustic options available',
    ],
    process: [
      {
        step: '01 · Survey',
        body: 'Slab laser-survey, grid set-out and finished floor level datum.',
      },
      {
        step: '02 · Pedestals',
        body: 'Pedestals bonded to slab and adjusted to datum within ±1 mm.',
      },
      {
        step: '03 · Stringers',
        body: 'Stringer grid locked in where load class or seismic spec demands.',
      },
      {
        step: '04 · Panels',
        body: 'Steel-encapsulated panels laid and perimeter cuts trimmed in.',
      },
      {
        step: '05 · Finish & handover',
        body: 'Antistatic finish bonded, panels labelled, void left clean for M&E.',
      },
    ],
    applications: [
      'Data centres',
      'Server & comms rooms',
      'Trading floors',
      'Control rooms',
      'Broadcast suites',
      'Premium corporate offices',
    ],
    gallery: [
      { src: img.raised1, caption: 'Computer raised floor system installed in a server room.' },
      { src: img.raised2, caption: 'Pedestal grid bonded to slab during set-out.' },
      { src: img.raised3, caption: 'Steel-encapsulated panels on stringer-locked pedestals.' },
      {
        src: img.raised4,
        caption: 'Accessible service void with cable management below the panels.',
      },
      { src: img.raised5, caption: 'Raised access floor under installation across a data hall.' },
    ],
    related: ['keed-capital-labone', 'absa-headquarters-sankara'],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
