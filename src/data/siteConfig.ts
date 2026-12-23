/**
 * Central configuration for Dio Works.
 * Update placeholder contact links, social URLs, or form endpoint here.
 */
export const siteConfig = {
  brandName: 'Dio Works',
  ownerName: 'Vyshnav P V',
  location: 'Kerala, India',
  roleLabel: 'Aspiring Digital Marketer · Graphic Designer · Video Editor',
  tagline: 'Creative thinking meets digital strategy.',
  availability: 'Open to Internships, Entry-Level Roles & Practice Collaborations',
  careerGoal: 'Digital Marketing & Performance Marketing Professional',
  siteUrl: 'https://vyshnavpv0405.github.io/dio-works-portfolio/',
  resumePath: 'Vyshnav-PV-Dio-Works-CV.pdf',

  /**
   * Contact placeholders — replace with your real details before promoting publicly.
   * Note: formEndpoint is optional. Leave empty to use mailto / WhatsApp / copy-draft flow.
   * Example Formspree endpoint: 'https://formspree.io/f/your-form-id'
   */
  contact: {
    email: 'your-email@example.com',
    isEmailPlaceholder: true,
    whatsappNumber: '', // Example format with country code, digits only: '919876543210'
    isWhatsappPlaceholder: true,
    formEndpoint: '',
  },

  /**
   * Social profile links — replace placeholder URLs (`#` / isPlaceholder: true) as ready.
   */
  socials: [
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@dioworks.in (update handle)',
      url: 'https://instagram.com/',
      isPlaceholder: true,
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'Dio Works (update page URL)',
      url: 'https://facebook.com/',
      isPlaceholder: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/vyshnav-pv (update profile)',
      url: 'https://linkedin.com/',
      isPlaceholder: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: 'github.com/vyshnavpv0405',
      url: 'https://github.com/vyshnavpv0405',
      isPlaceholder: false,
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      handle: 'Direct chat (update number)',
      url: 'https://wa.me/',
      isPlaceholder: true,
    },
  ],
} as const;

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'design', label: 'Design' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'video', label: 'Video' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certs' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
] as const;
