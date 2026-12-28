/** Primary header and footer links. `/api` itself serves images, so the API reference lives at `/reference`. */
export const siteNav = [
  { href: '/reference', label: 'API' },
  { href: '/docs', label: 'Docs' },
  { href: '/examples', label: 'Examples' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/styleguide', label: 'Style Guide' },
] as const

export const BUILDER_HREF = '/builder'

export function builderHref(index: number): string {
  return `${BUILDER_HREF}?image=${index}`
}
