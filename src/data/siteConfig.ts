/** Public-facing Dio Works details. Only add verified, approved contact links. */
export const siteConfig = {
  brandName: 'Dio Works',
  ownerName: 'Vyshnav P V',
  location: 'Kerala, India',
  roleLabel: 'Digital Marketing & Creative Portfolio',
  tagline: 'Creative thinking meets digital strategy.',
  availability: 'Open to Internships & Entry-Level Roles',
  careerGoal: 'Marketing-focused Creative Specialist',
  siteUrl: 'https://vyshnavpv0405.github.io/dio-works-portfolio/',
  githubUrl: 'https://github.com/vyshnavpv0405',
  repositoryUrl: 'https://github.com/vyshnavpv0405/dio-works-portfolio',
  resumePath: 'Vyshnav-PV-Dio-Works-CV.pdf',
} as const;

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'design', label: 'Design' },
  { id: 'video', label: 'Video' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Learning' },
  { id: 'resume', label: 'CV' },
  { id: 'contact', label: 'GitHub' },
] as const;
