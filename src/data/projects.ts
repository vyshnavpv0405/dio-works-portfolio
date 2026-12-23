export type ProjectCategory =
  | 'Digital Marketing'
  | 'Graphic Design'
  | 'Video Editing'
  | 'Brand Identity';

export type ProjectBadge = 'Practice Project' | 'Concept Project' | 'Strategy Case Study';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  badge: ProjectBadge;
  image: string;
  imageAlt: string;
  year: string;
  tools: string[];
  summary: string;
  objective: string;
  audience: string;
  process: string[];
  deliverables: string[];
  outcomes: string;
  showcaseSection: 'design' | 'marketing' | 'video' | 'both';
}

export const projects: ProjectItem[] = [
  {
    id: 'social-launch-concept',
    title: '30-Day Instagram Content Strategy',
    subtitle: 'Editorial calendar & pillar framework for a fictional local studio',
    category: 'Digital Marketing',
    badge: 'Concept Project',
    image: 'images/social-campaign.jpg',
    imageAlt: 'Dark minimalist smartphone flat-lay displaying an Instagram grid content strategy concept',
    year: '2026',
    tools: ['Content Strategy', 'Audience Research', 'Canva', 'Competitor Audit'],
    summary:
      'A structured 30-day organic Instagram launch plan balancing educational, behind-the-scenes, and offer-focused posts.',
    objective:
      'Practice translating vague brand goals into a consistent monthly content calendar with clear post pillars and audience hooks.',
    audience:
      'Young urban consumers (ages 18–32) discovering independent lifestyle brands through mobile feeds and Reels.',
    process: [
      'Defined four content pillars: Educate, Showcase, Build Trust, and Prompt Action.',
      'Drafted audience persona notes focusing on common questions and scroll triggers.',
      'Mapped a 30-day posting cadence mixing carousels, single editorial frames, and short Reels.',
      'Aligned visual hierarchy across a dark minimalist grid for instant feed recognition.',
    ],
    deliverables: [
      '4-pillar content strategy matrix',
      '30-day topic & hook spreadsheet',
      'Sample 9-grid visual layout mockup',
      'Caption structure checklist (Hook → Value → CTA)',
    ],
    outcomes:
      'Practice exercise — no real client or live metrics. Built stronger discipline around connecting creative formats to specific stages of audience awareness.',
    showcaseSection: 'marketing',
  },
  {
    id: 'editorial-poster-series',
    title: 'Minimalist Campaign Poster Series',
    subtitle: 'Typography hierarchy & contrast study for promotional announcements',
    category: 'Graphic Design',
    badge: 'Practice Project',
    image: 'images/poster-design.jpg',
    imageAlt: 'Dark architectural concrete wall showcasing a minimalist black, white, and signal orange poster series',
    year: '2026',
    tools: ['Canva', 'Layout Grids', 'Typography', 'Color Contrast'],
    summary:
      'A self-initiated poster series exploring how Swiss-inspired grid balance, bold negative space, and one sharp accent color command attention.',
    objective:
      'Develop strong visual hierarchy so viewers can identify the core message in under two seconds on both mobile screens and print.',
    audience:
      'Design-conscious audiences encountering promotional posters in event spaces or social feeds.',
    process: [
      'Set up a strict column grid to lock margins, baseline spacing, and focal weight.',
      'Restricted palette to obsidian black, crisp off-white, and signal orange accents.',
      'Iterated on headline scale and negative space to eliminate visual clutter.',
      'Exported print-ready ratios alongside square and story-adapted social formats.',
    ],
    deliverables: [
      '3-poster editorial series mockup',
      'Grid spacing and contrast reference notes',
      'Adapted digital story visual concept',
    ],
    outcomes:
      'Self-directed design practice — reinforced restraint, clean spacing, and intentional use of accent color.',
    showcaseSection: 'design',
  },
  {
    id: 'trifold-brochure-concept',
    title: 'Tri-Fold Service Brochure Layout',
    subtitle: 'Structured multi-panel print design built with Adobe InDesign principles',
    category: 'Graphic Design',
    badge: 'Practice Project',
    image: 'images/brochure-design.jpg',
    imageAlt: 'Overhead studio mockup of an open minimalist tri-fold brochure with dark columns and orange accent rules',
    year: '2026',
    tools: ['Adobe InDesign', 'Grid Systems', 'Print Layout'],
    summary:
      'An editorial tri-fold brochure concept organizing service explanations, workflow steps, and contact details without overwhelming the reader.',
    objective:
      'Practice guiding a reader’s eye across six folded panels so each fold reveals information naturally.',
    audience:
      'Small business owners evaluating creative or digital service proposals offline.',
    process: [
      'Planned panel order from outer cover hook to inner narrative and back-panel CTA.',
      'Established paragraph styles, consistent column gutters, and bleed/margin discipline.',
      'Used thin orange accent dividers to separate sections instead of heavy boxes.',
      'Reviewed legibility at physical hand-held reading distances.',
    ],
    deliverables: [
      '6-panel tri-fold layout blueprint',
      'Modular typography & style sheet',
      'Dark-and-light surface mockup presentation',
    ],
    outcomes:
      'Practice project focused on mastering multi-page editorial rhythm and clean information hierarchy in print.',
    showcaseSection: 'design',
  },
  {
    id: 'dio-visiting-cards',
    title: 'Minimalist Visiting Card Concept',
    subtitle: 'Tactile personal brand stationery for Dio Works',
    category: 'Brand Identity',
    badge: 'Concept Project',
    image: 'images/visiting-cards.jpg',
    imageAlt: 'Stack of matte-black luxury visiting cards with signal orange beveled edge accents',
    year: '2026',
    tools: ['Canva', 'Brand Identity', 'Print Spec Fundamentals'],
    summary:
      'A refined matte-black visiting card concept pairing a restrained geometric monogram with clean orange edge detailing.',
    objective:
      'Translate the Dio Works positioning — modern, minimal, honest — into a memorable physical touchpoint.',
    audience:
      'Prospective mentors, collaborators, recruiters, and local business contacts.',
    process: [
      'Designed a compact geometric mark legible at small print sizes.',
      'Paired deep matte charcoal stock with high-contrast white type and orange trim.',
      'Separated front brand mark from back contact details for uncluttered scanning.',
    ],
    deliverables: [
      'Front & back card layout concept',
      'Color & finish direction notes (matte black + painted edge)',
      'Studio product mockup',
    ],
    outcomes:
      'Concept stationery piece establishing visual consistency for Dio Works across online and offline spaces.',
    showcaseSection: 'design',
  },
  {
    id: 'dio-brand-identity',
    title: 'Dio Works Visual Identity System',
    subtitle: 'Color tokens, typographic direction & brand kit concept',
    category: 'Brand Identity',
    badge: 'Concept Project',
    image: 'images/brand-identity.jpg',
    imageAlt: 'Brand identity flat-lay featuring black stationery, white grid cards, and signal orange swatch',
    year: '2026',
    tools: ['Brand Strategy', 'Typography', 'Color Systems', 'Canva'],
    summary:
      'The visual foundation behind Dio Works — pairing obsidian charcoal surfaces, clean sans/grotesk typography, and deliberate signal orange accents.',
    objective:
      'Build a cohesive personal brand identity that feels intentional and agency-inspired while remaining honest and easy to apply across posts, decks, and this website.',
    audience:
      'Design peers, hiring teams, and future marketing clients evaluating Dio Works.',
    process: [
      'Defined core brand premise: “Creative thinking meets digital strategy.”',
      'Selected a high-contrast dark palette with accessible text ratios.',
      'Paired Space Grotesk for display clarity with Inter for body readability.',
      'Documented repeatable visual rules for social graphics, docs, and web UI.',
    ],
    deliverables: [
      'Core logo mark & favicon system',
      'Color palette & typography hierarchy',
      'Brand application direction across web and print',
    ],
    outcomes:
      'Applied directly to power this live portfolio site and future practice case studies.',
    showcaseSection: 'both',
  },
  {
    id: 'whatsapp-funnel-study',
    title: 'Local Business WhatsApp Inquiry Flow',
    subtitle: 'Conversational marketing blueprint for quick customer conversion',
    category: 'Digital Marketing',
    badge: 'Strategy Case Study',
    image: 'images/social-campaign.jpg',
    imageAlt: 'Mobile marketing workflow concept showing clean dark editorial frames on smartphones',
    year: '2026',
    tools: ['WhatsApp Marketing', 'Competitor Research', 'Funnel Planning'],
    summary:
      'A hypothetical strategy mapping how a Kerala-based local service business can turn social media clicks into organized WhatsApp inquiries.',
    objective:
      'Design a friction-free inquiry flow reducing repetitive manual replies and guiding leads cleanly toward booking or quotes.',
    audience:
      'Local mobile-first customers in Kerala who prefer direct WhatsApp conversations over long web forms.',
    process: [
      'Mapped the full path: Social creative / bio link → pre-filled WhatsApp prompt → greeting message.',
      'Outlined structured quick-reply categories (Services, Pricing Overview, Location, Availability).',
      'Added a clear follow-up checklist respecting customer consent and avoiding spam.',
      'Identified key drop-off points to measure once real tracking is set up.',
    ],
    deliverables: [
      'End-to-end conversation flow diagram',
      'Pre-filled click-to-chat message templates',
      'WhatsApp Business catalog structure checklist',
    ],
    outcomes:
      'Strategy blueprint only — no live traffic or conversion claims. Ready to adapt for real local businesses.',
    showcaseSection: 'marketing',
  },
  {
    id: 'seo-competitor-audit',
    title: 'SEO & Competitor Research Framework',
    subtitle: 'Structured audit checklist for positioning & content gaps',
    category: 'Digital Marketing',
    badge: 'Strategy Case Study',
    image: 'images/brochure-design.jpg',
    imageAlt: 'Structured editorial research framework concept on dark slate surface',
    year: '2026',
    tools: ['SEO Fundamentals', 'Competitor Research', 'Audience Research'],
    summary:
      'A repeatable practice template for analyzing how competing brands structure search topics, landing page messaging, and content value.',
    objective:
      'Turn scattered browsing into an objective, structured audit identifying practical opportunities for new content.',
    audience:
      'Early-stage brands and learners establishing a research-first digital marketing workflow.',
    process: [
      'Cataloged brand value propositions, headline clarity, and call-to-action placement.',
      'Grouped basic search intent categories (Informational, Commercial, Local).',
      'Evaluated on-page fundamentals: title tags, meta descriptions, heading hierarchy, and page clarity.',
      'Summarized actionable content angles rather than surface-level comparisons.',
    ],
    deliverables: [
      'Competitor audit matrix template',
      'Basic on-page SEO inspection checklist',
      'Content gap prioritization notes',
    ],
    outcomes:
      'Research practice study — built a clear, methodical approach prior to tackling technical SEO and GA4.',
    showcaseSection: 'marketing',
  },
  {
    id: 'short-form-reel-concept',
    title: 'Short-Form Reel & Promo Edit Concept',
    subtitle: 'Vertical 9:16 pacing, hook framing & motion caption workflow',
    category: 'Video Editing',
    badge: 'Concept Project',
    image: 'images/video-reel.jpg',
    imageAlt: 'Dark video editing studio setup showing vertical short-form reel frames with amber-orange rim lighting',
    year: '2026',
    tools: ['Short-Form Editing', 'Storyboarding', 'Reels Pacing', 'Captions'],
    summary:
      'A vertical promotional video concept focused on crisp hook timing, readable safe-zone captions, and rhythmic cuts built for Reels.',
    objective:
      'Practice structuring 15–30 second social videos that retain attention through clear pacing rather than distracting transitions.',
    audience:
      'Mobile-first social media viewers scrolling short-form feeds.',
    process: [
      'Planned a simple 4-beat storyboard: 2s visual hook → problem/context → feature showcase → clear CTA.',
      'Aligned scene cuts with natural audio beats and breathing room.',
      'Positioned subtitles inside vertical platform safe zones for clean readability.',
      'Balanced subtle color contrast and export sharpness for vertical mobile playback.',
    ],
    deliverables: [
      '15–30s vertical storyboard blueprint',
      'Caption & hook pacing template',
      'Export quality & safe-zone checklist',
    ],
    outcomes:
      'Practice workflow — sharpening rhythm, restraint, and story clarity for promotional short-form content.',
    showcaseSection: 'video',
  },
  {
    id: 'promo-video-breakdown',
    title: 'Product Launch Teaser Concept',
    subtitle: 'Shot list & visual sequencing for a 20-second promo teaser',
    category: 'Video Editing',
    badge: 'Practice Project',
    image: 'images/video-reel.jpg',
    imageAlt: 'Cinematic vertical promo sequence framed on dark studio desk',
    year: '2026',
    tools: ['Video Content Creation', 'Promotional Concepts', 'Audio Sync'],
    summary:
      'A pre-production and edit sequence study showing how tight close-ups, minimal title cards, and crisp sound cues build anticipation.',
    objective:
      'Connect marketing intent (tease curiosity) with disciplined video editing decisions.',
    audience:
      'Brand audiences encountering a new product announcement on Instagram Reels or WhatsApp Status.',
    process: [
      'Drafted a minimal shot list focusing on texture, motion, and reveal framing.',
      'Kept on-screen copy under five words per card for instant comprehension.',
      'Structured music swell and cut timing to peak cleanly on the final frame.',
    ],
    deliverables: [
      'Minimalist 20s teaser shot list',
      'Beat-sheet & title card timing plan',
      'Multi-ratio adaptation notes (9:16 & 1:1)',
    ],
    outcomes:
      'Practice project bridging creative storytelling with concise promotional messaging.',
    showcaseSection: 'video',
  },
];
