export type SkillStage = 'Practicing' | 'Foundational' | 'Exploring' | 'Planned';

export interface SkillItem {
  name: string;
  stage: SkillStage;
  note: string;
}

export interface SkillCategory {
  id: 'digital-marketing' | 'graphic-design' | 'video-editing' | 'future';
  title: string;
  subtitle: string;
  statusTag: string;
  isFuture?: boolean;
  items: SkillItem[];
}

export const stageProgress: Record<SkillStage, number> = {
  Practicing: 60,
  Foundational: 42,
  Exploring: 24,
  Planned: 10,
};

export const skillCategories: SkillCategory[] = [
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    subtitle: 'Core principles, audience insight, organic strategy, and campaign planning.',
    statusTag: 'Currently Learning',
    items: [
      {
        name: 'Digital marketing fundamentals',
        stage: 'Foundational',
        note: 'Funnels, channels, customer journeys, and brand positioning basics.',
      },
      {
        name: 'Social media marketing',
        stage: 'Practicing',
        note: 'Planning organic campaigns, post hooks, and platform-specific formats.',
      },
      {
        name: 'Social media management',
        stage: 'Foundational',
        note: 'Content calendars, posting cadence, grid cohesion, and community tone.',
      },
      {
        name: 'Content strategy',
        stage: 'Practicing',
        note: 'Content pillars, educational vs. promotional balance, and storytelling arcs.',
      },
      {
        name: 'SEO fundamentals',
        stage: 'Exploring',
        note: 'Keyword intent, on-page structure, meta titles, and readable headings.',
      },
      {
        name: 'Competitor research',
        stage: 'Practicing',
        note: 'Auditing visual positioning, messaging angles, and content gaps.',
      },
      {
        name: 'Audience research',
        stage: 'Foundational',
        note: 'Building practical buyer personas, pain points, and messaging hooks.',
      },
      {
        name: 'WhatsApp marketing',
        stage: 'Exploring',
        note: 'Broadcast flows, catalog presentation, and direct-inquiry journeys.',
      },
      {
        name: 'Digital advertising fundamentals',
        stage: 'Exploring',
        note: 'Ad objectives, creative-copy fit, targeting concepts, and landing flow.',
      },
    ],
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    subtitle: 'Clean, purposeful visual communication built for digital and print formats.',
    statusTag: 'Hands-on Practice',
    items: [
      {
        name: 'Canva',
        stage: 'Practicing',
        note: 'Rapid campaign layouts, carousel templates, and social-first visuals.',
      },
      {
        name: 'Adobe InDesign',
        stage: 'Foundational',
        note: 'Multi-page editorial structure, print grids, brochures, and layout discipline.',
      },
      {
        name: 'Social media creatives',
        stage: 'Practicing',
        note: 'Feed posts, carousels, stories, and consistent visual systems.',
      },
      {
        name: 'Posters',
        stage: 'Practicing',
        note: 'Hierarchy, contrast, focal points, and event/promotional announcements.',
      },
      {
        name: 'Brochures',
        stage: 'Foundational',
        note: 'Tri-fold and multi-panel information flow with readable typography.',
      },
      {
        name: 'Visiting cards',
        stage: 'Practicing',
        note: 'Minimal brand identity cards balancing contact clarity and visual weight.',
      },
      {
        name: 'Marketing materials',
        stage: 'Foundational',
        note: 'Flyers, banners, digital decks, and cohesive promotional kits.',
      },
      {
        name: 'Brand identity concepts',
        stage: 'Exploring',
        note: 'Color systems, typography pairing, and tone-of-voice alignment.',
      },
    ],
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    subtitle: 'Pacing, story structure, and scroll-stopping edits for modern feeds.',
    statusTag: 'Building Skills',
    items: [
      {
        name: 'Short-form video editing',
        stage: 'Practicing',
        note: 'Tight cuts, beat-synced pacing, and clear visual hooks in the first seconds.',
      },
      {
        name: 'Reels and social media videos',
        stage: 'Practicing',
        note: 'Vertical 9:16 framing, safe zones, readable captions, and loop-ready endings.',
      },
      {
        name: 'Promotional video concepts',
        stage: 'Exploring',
        note: 'Storyboarding product highlights, offers, and brand intros.',
      },
      {
        name: 'Video content creation',
        stage: 'Foundational',
        note: 'Scripting, shot lists, mobile capture awareness, and audio balance.',
      },
    ],
  },
  {
    id: 'future',
    title: 'Future Specializations',
    subtitle: 'Deliberate learning roadmap toward Performance Marketing. Not yet mastered — actively planned next.',
    statusTag: 'Upcoming Roadmap',
    isFuture: true,
    items: [
      {
        name: 'Meta Ads',
        stage: 'Planned',
        note: 'Campaign structure, Advantage+ basics, creative testing, and retargeting.',
      },
      {
        name: 'Google Ads',
        stage: 'Planned',
        note: 'Search intent campaigns, keyword matching, and landing page relevance.',
      },
      {
        name: 'Performance Marketing',
        stage: 'Planned',
        note: 'Full-funnel paid acquisition, CAC/ROAS literacy, and iterative optimization.',
      },
      {
        name: 'Google Analytics 4',
        stage: 'Planned',
        note: 'Event tracking, acquisition reports, and user behavior diagnostics.',
      },
      {
        name: 'Google Tag Manager',
        stage: 'Planned',
        note: 'Clean tag deployment, trigger setup, and debugging without clutter.',
      },
      {
        name: 'Conversion tracking',
        stage: 'Planned',
        note: 'Pixels, UTMs, goal funnels, and accurate attribution fundamentals.',
      },
      {
        name: 'Marketing automation',
        stage: 'Planned',
        note: 'Lead nurture sequences, CRM triggers, and repeatable workflows.',
      },
      {
        name: 'AI-powered marketing',
        stage: 'Planned',
        note: 'Responsible research acceleration, creative prototyping, and analysis.',
      },
    ],
  },
];
