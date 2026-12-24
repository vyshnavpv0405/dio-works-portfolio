export interface CertificationSlot {
  id: string;
  title: string;
  issuer: string;
  status: 'Planned' | 'In Progress' | 'Verified';
  credentialUrl?: string;
  completedDate?: string;
  focus: string;
}

/**
 * Add real, verified certificates here as you complete them.
 * Keep status strictly honest ('Planned' / 'In Progress' / 'Verified').
 */
export const certifications: CertificationSlot[] = [
  {
    id: 'cert-digital-marketing',
    title: 'Fundamentals of Digital Marketing',
    issuer: 'Diploma coursework / certification not claimed',
    status: 'In Progress',
    focus: 'Core marketing channels, search basics, content, and customer journey concepts.',
  },
  {
    id: 'cert-seo',
    title: 'SEO Fundamentals & Research',
    issuer: 'Planned study',
    status: 'Planned',
    focus: 'Keyword intent, on-page structure, and search-friendly content architecture.',
  },
  {
    id: 'cert-ga4',
    title: 'Google Analytics 4 (GA4)',
    issuer: 'Planned study',
    status: 'Planned',
    focus: 'Measurement, events, acquisition reporting, and conversion diagnostics.',
  },
  {
    id: 'cert-paid-ads',
    title: 'Meta & Google Ads Specialization',
    issuer: 'Planned study',
    status: 'Planned',
    focus: 'Performance marketing campaign setup, creative testing, and attribution.',
  },
];
