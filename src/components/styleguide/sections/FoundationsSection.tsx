import Link from 'next/link'

import { Card, CardContent } from '@/components/ui/card'
import { Section } from '../Section'

const PILLARS = [
  {
    title: 'Natural specimens only',
    body: 'Marketing and UI surfaces use photographs from public/images/bugs/only via the catalog. No stock or synthetic stand-ins.',
  },
  {
    title: 'Plate ↔ cabinet',
    body: 'Semantic CSS variables on :root and html.dark. Components never hard-code paper or pin hex values.',
  },
  {
    title: 'Field-guide paper',
    body: 'Warm paper, ink type and fine rules frame the photographs, with botanical engravings as quiet decoration.',
  },
  {
    title: 'Real controls',
    body: 'The theme switch and specimen controls expose correct ARIA and drive real state.',
  },
] as const

export function FoundationsSection() {
  return (
    <Section
      id="foundations"
      kicker="00 — Foundations"
      title="How to use this guide"
      lede={
        <>
          This is the canonical reference for Bug Ipsum’s product UI. Tokens live in{' '}
          <code className="font-mono text-sm">globals.css</code> and{' '}
          <code className="font-mono text-sm text-foreground">docs/STYLE_GUIDE.md</code>
          . Shipped pages should match these rules before one-off CSS.
        </>
      }
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {PILLARS.map((item) => (
          <li key={item.title} className="rounded-plate border border-border bg-background p-5">
            <p className="font-display text-lg tracking-[-0.02em]">{item.title}</p>
            <p className="mt-2 font-text text-sm leading-relaxed text-muted-foreground">{item.body}</p>
          </li>
        ))}
      </ul>
      <Card className="mt-8 bg-muted/30">
        <CardContent className="p-6 font-mono text-xs leading-relaxed text-muted-foreground">
          <p className="specimen-label text-foreground">Source chain</p>
          <p className="mt-3">Figma variables → globals.css primitives & semantics → tailwind.config.ts → components</p>
          <p className="mt-2">Living specimens: toggle plate/cabinet on this page before judging color tokens.</p>
        </CardContent>
      </Card>
    </Section>
  )
}