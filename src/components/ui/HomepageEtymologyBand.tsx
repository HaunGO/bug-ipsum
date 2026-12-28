import { BotanicalEngraving } from '@/components/ui/BotanicalEngraving'

const entries = [
  {
    word: 'bug',
    note: '/bʌɡ/ · noun',
    def: 'A small insect or other crawling creature; also, a defect in a computer program.',
  },
  {
    word: 'ipsum',
    note: 'Latin · pronoun',
    italic: true,
    def: 'Itself. A form of the emphatic Latin ipse, meaning self.',
  },
  {
    word: 'insect',
    note: '/ˈɪn.sekt/ · noun',
    def: 'A six-legged arthropod with a head, thorax and abdomen.',
  },
  {
    word: 'lorem',
    note: 'Latin · word fragment',
    italic: true,
    def: 'Clipped from dolorem, meaning pain or sorrow. Familiar from the traditional typesetting passage.',
  },
  {
    word: 'placeholder',
    note: '/ˈpleɪsˌhoʊl.dər/ · noun',
    def: 'Temporary content occupying the space intended for something else.',
  },
]

export function HomepageEtymologyBand() {
  return (
    <section aria-labelledby="etymology-title" className="fg-shell">
      <hr className="fg-rule-double" />
      <div className="grid gap-10 py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)] md:items-center lg:gap-16 lg:py-16">
        <BotanicalEngraving
          name="stag"
          className="order-2 mx-auto h-auto w-full max-w-[260px] opacity-90 dark:opacity-80 md:order-1 md:max-w-[340px]"
        />
        <div className="order-1 min-w-0 md:order-2">
          <p className="fg-kicker">Etymology &amp; nomenclature</p>
          <h2
            id="etymology-title"
            className="mt-4 font-display text-[clamp(2.75rem,6vw,5.25rem)] font-black italic leading-[0.92] tracking-[-0.03em]"
          >
            What’s in a name?
          </h2>
          <dl className="mt-8 grid gap-x-10 sm:grid-cols-2">
            {entries.map((entry) => (
              <div key={entry.word} className="fg-rule border-t py-5 sm:last:col-span-2">
                <dt className="flex flex-wrap items-baseline gap-x-3">
                  <span
                    className={`font-display text-[2.1rem] font-extrabold leading-none tracking-[-0.02em] ${entry.italic ? 'italic' : ''}`}
                  >
                    {entry.word}
                  </span>
                  <span className="text-[15px] italic">{entry.note}</span>
                </dt>
                <dd className="mt-2.5 text-lg leading-snug">{entry.def}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
