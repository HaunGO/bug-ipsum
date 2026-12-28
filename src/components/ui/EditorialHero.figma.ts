// url=https://www.figma.com/design/eoEasW5XkZ54fXEwS5yE6P/Bug-Ipsum-Refresh?node-id=50-151
// source=src/components/ui/EditorialHero.tsx
// component=EditorialHero
import figma from 'figma'
import { EditorialHero } from './EditorialHero'

export default {
  example: figma.code`<EditorialHero initialIndex={10} specimenIndex={10} />`,
  id: 'editorial-hero',
  metadata: { nestable: false },
  imports: [EditorialHero],
}
