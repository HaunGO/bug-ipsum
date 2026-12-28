export const STYLEGUIDE_SECTIONS = [
  { id: 'foundations', label: 'Foundations' },
  { id: 'colors', label: 'Color' },
  { id: 'typography', label: 'Typography' },
  { id: 'spacing', label: 'Spacing' },
  { id: 'borders', label: 'Borders & radii' },
  { id: 'buttons', label: 'Buttons' },
  { id: 'forms', label: 'Form controls' },
  { id: 'components', label: 'UI primitives' },
  { id: 'anchor-system', label: 'Anchor system' },
  { id: 'chrome-controls', label: 'Chrome controls' },
  { id: 'imagery', label: 'Photography' },
  { id: 'patterns', label: 'Patterns' },
  { id: 'audit', label: 'System audit' },
] as const

export type StyleGuideSectionId = (typeof STYLEGUIDE_SECTIONS)[number]['id']