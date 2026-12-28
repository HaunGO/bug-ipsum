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
      <div className="grid grid-cols-[minmax(0,1fr)_6.5rem] items-start gap-x-3 py-5 sm:grid-cols-[minmax(0,1fr)_9rem] md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] md:items-center md:gap-8 md:py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)] lg:gap-16 lg:py-16">
        <BotanicalEngraving
          name="stag"
          className="col-start-2 row-start-1 mx-auto h-auto w-full opacity-90 dark:opacity-80 md:order-1 md:col-start-auto md:row-start-auto md:max-w-[340px]"
        />
        <div className="contents md:order-2 md:block md:min-w-0">
          <div className="col-start-1 row-start-1 self-center">
            <p className="fg-kicker">Etymology &amp; nomenclature</p>
            <h2
              id="etymology-title"
              className="mt-2.5 font-display text-[clamp(2.4rem,10vw,3.75rem)] font-black italic leading-[0.92] tracking-[-0.03em] md:mt-4 md:text-[clamp(2.75rem,6vw,5.25rem)] md:leading-[0.92]"
            >
              What’s in a name?
            </h2>
          </div>
          <dl className="col-span-2 mt-4 grid gap-x-6 sm:grid-cols-2 lg:mt-8 lg:gap-x-10">
            {entries.map((entry) => (
              <div key={entry.word} className="fg-rule border-t py-3 sm:last:col-span-2 lg:py-5">
                <dt className="flex flex-wrap items-baseline gap-x-3">
                  <span
                    className={`font-display text-[1.6rem] lg:text-[2.1rem] lg:leading-none font-extrabold leading-none tracking-[-0.02em] ${entry.italic ? 'italic' : ''}`}
                  >
                    {entry.word}
                  </span>
                  <span className="text-sm italic lg:text-[15px] lg:leading-normal">{entry.note}</span>
                </dt>
                <dd className="mt-1 text-[15px] leading-snug sm:text-base lg:mt-2.5 lg:text-lg lg:leading-snug">{entry.def}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
