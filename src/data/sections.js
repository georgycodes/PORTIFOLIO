// Single source of truth for the page sections.
// `label` is used in the floating section menu, `short` in the slim top nav.
export const SECTIONS = [
  { id: 'home', label: 'Home', short: 'Home' },
  { id: 'about', label: 'About', short: 'About' },
  { id: 'projects', label: 'Projects', short: 'Projects' },
  { id: 'skills', label: 'Skills', short: 'Skills' },
  { id: 'education', label: 'Certifications & Education', short: 'Education' },
  { id: 'contact', label: 'Contact', short: 'Contact' },
]

export const SECTION_IDS = SECTIONS.map((s) => s.id)
