import { Card, CardContent } from '@/components/ui/card'
import { Section } from '../Section'

const FINDINGS = [
  {
    title: 'Dual Tailwind color APIs',
    detail:
      'Semantic (bg-page, text-ink, border-line) and shadcn (bg-background, text-foreground, border-border) map to the same CSS variables. SEMANTIC_COLOR_TOKENS still lists legacy names; marketing TSX mixes both.',
  },
  {
    title: 'docs/tokens.md drift',
    detail:
      'Still references removed .surface-*, .btn-*, .field-input classes. Living source is this page plus globals.css.',
  },
  {
    title: 'Figma token drift',
    detail: 'The field-guide palette and radius live in globals.css. The Figma token export still describes the earlier refresh.',
  },
] as const

export function AuditSection() {
  return (
    <Section
      id="audit"
      kicker="12 — Audit"
      title="System notes"
      lede="Candidates for simplification — not blockers. Use this page to track token and API redundancy."
    >
      <Card className="bg-background">
        <CardContent className="p-0">
          <ul className="divide-y divide-border border-y border-border">
            {FINDINGS.map(({ title, detail }) => (
              <li key={title} className="px-5 py-5">
                <p className="font-mono text-sm text-foreground">{title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail}</p>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </Section>
  )
}