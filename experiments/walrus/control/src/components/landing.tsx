import { useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { FloatingNav } from "@/components/ui/floating-navbar"
import { Spotlight } from "@/components/ui/spotlight"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { SeasonSwitch } from "@/components/season-switch"
import {
  questions,
  seasons,
  topics,
  yearSteps,
  type SeasonId,
} from "@/content/seasons"

const press =
  "cursor-pointer transition-transform duration-200 ease-out active:scale-[0.97] motion-reduce:transform-none"

const navItems = [
  { name: "Сезоны", link: "#seasons" },
  { name: "День", link: "#day" },
  { name: "Темы", link: "#topics" },
  { name: "Год", link: "#year" },
  { name: "Вопросы", link: "#questions" },
]

const shift = { duration: 0.28, ease: "easeOut" } as const

function rise(reduce: boolean, distance: number) {
  return reduce ? { opacity: 0 } : { opacity: 0, y: distance }
}

function slide(reduce: boolean, distance: number) {
  return reduce ? { opacity: 0 } : { opacity: 0, x: distance }
}

function rest(reduce: boolean) {
  return reduce ? { opacity: 1 } : { opacity: 1, x: 0, y: 0, scale: 1 }
}

export function WalrusPage() {
  const [season, setSeason] = useState<SeasonId>("winter")
  const [fact, setFact] = useState(0)
  const [card, setCard] = useState<number | null>(null)
  const [day, setDay] = useState(0)
  const [passage, setPassage] = useState<string | null>(null)
  const [topic, setTopic] = useState<string | null>(null)
  const reduce = useReducedMotion() === true
  const copy = seasons[season]
  const order: SeasonId[] = ["winter", "summer"]

  function chooseSeason(next: SeasonId) {
    if (next === season) return
    setSeason(next)
    setFact(0)
    setCard(null)
    setDay(0)
    setPassage(null)
  }

  return (
    <>
      <FloatingNav navItems={navItems} />
      <main>
        <header className="relative overflow-hidden">
          <Spotlight
            className="-top-40 left-0 md:-top-20 md:left-60"
            fill="oklch(0.6231 0.188 259.8145)"
          />
          <div className="relative z-10 mx-auto grid max-w-5xl gap-12 px-6 pt-20 pb-16 md:grid-cols-[1.35fr_0.8fr] md:items-end">
            <div>
              <p className="text-muted-foreground text-sm">Тихоокеанский морж</p>
              <h1 className="font-serif text-foreground mt-3 text-4xl leading-[1.12] md:text-6xl">
                Зиму проводит на льду, лето — на берегу
              </h1>
              <p className="text-muted-foreground mt-5 max-w-xl text-base leading-relaxed">
                Один и тот же год выглядит как два разных дома. Зимой стадо
                держится пакового льда в Беринговом море. Летом лёд отступает,
                и многим приходится выходить на сушу.
              </p>
            </div>
            <SeasonSwitch season={season} onChange={chooseSeason} />
          </div>
        </header>

        <section
          id="seasons"
          role="tabpanel"
          aria-labelledby={`tab-${season}`}
          className="bg-muted/50 border-border border-y"
        >
          <div className="mx-auto max-w-5xl px-6 py-16">
            <h2 className="font-serif text-3xl">Как проходит выбранный сезон</h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {order.map((id) => {
                const selected = season === id
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => chooseSeason(id)}
                    className={`${press} focus-visible:ring-ring/50 relative min-h-11 rounded-full px-5 py-2 text-sm font-medium focus-visible:ring-3 focus-visible:outline-none ${selected ? "text-primary-foreground" : "bg-card text-foreground ring-foreground/10 ring-1"}`}
                  >
                    {selected && !reduce ? (
                      <motion.span
                        layoutId="season-chip"
                        className="bg-primary pointer-events-none absolute inset-0 rounded-full"
                        transition={shift}
                      />
                    ) : null}
                    {selected && reduce ? (
                      <span className="bg-primary absolute inset-0 rounded-full" />
                    ) : null}
                    <span className="relative z-10">{seasons[id].tab}</span>
                  </button>
                )
              })}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={season}
                initial={{ opacity: 1 }}
                animate={{ opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -18 }}
                transition={shift}
              >
                <motion.p
                  className="text-muted-foreground mt-4 max-w-3xl text-base leading-relaxed"
                  initial={slide(reduce, -32)}
                  animate={rest(reduce)}
                  transition={{ ...shift, delay: 0.02 }}
                >
                  {copy.lead}
                </motion.p>
                <motion.p
                  className="font-serif mt-6 max-w-2xl text-2xl leading-snug"
                  initial={slide(reduce, 32)}
                  animate={rest(reduce)}
                  transition={{ ...shift, delay: 0.06 }}
                >
                  {copy.statement}
                </motion.p>
                <motion.span
                  className="bg-primary mt-6 block h-0.5 origin-left"
                  initial={reduce ? { opacity: 0.35 } : { scaleX: 0 }}
                  animate={reduce ? { opacity: 1 } : { scaleX: 1 }}
                  transition={shift}
                />
                <div className="border-border bg-border mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border sm:grid-cols-4">
                  {copy.facts.map((item, index) => {
                    const selected = fact === index
                    return (
                      <motion.div
                        key={item.label}
                        initial={rise(reduce, 22)}
                        animate={rest(reduce)}
                        transition={{ ...shift, delay: reduce ? 0 : 0.08 + index * 0.045 }}
                      >
                        <button
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setFact(index)}
                          className={`${press} focus-visible:ring-ring/50 relative min-h-11 w-full px-4 py-4 text-left focus-visible:ring-3 focus-visible:outline-none ${selected ? "" : "bg-card"}`}
                        >
                          {selected && !reduce ? (
                            <motion.span
                              layoutId="fact-choice"
                              className="bg-accent pointer-events-none absolute inset-0"
                              transition={shift}
                            />
                          ) : null}
                          {selected && reduce ? (
                            <span className="bg-accent absolute inset-0" />
                          ) : null}
                          <span className="text-muted-foreground relative z-10 block text-xs">
                            {item.label}
                          </span>
                          <span className="relative z-10 mt-1 block text-sm font-medium">
                            {item.value}
                          </span>
                        </button>
                      </motion.div>
                    )
                  })}
                </div>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={`${season}-fact-${fact}`}
                    className="text-foreground mt-3 max-w-3xl text-sm leading-relaxed"
                    initial={slide(reduce, 16)}
                    animate={rest(reduce)}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, x: -16 }}
                    transition={shift}
                  >
                    {copy.facts[fact].more}
                  </motion.p>
                </AnimatePresence>
                <div className="mt-4 grid gap-4 lg:grid-cols-3">
                  {copy.cards.map((item, index) => {
                    const openCard = card === index
                    return (
                    <motion.div
                      key={item.title}
                      className="h-full"
                      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.96 }}
                      animate={rest(reduce)}
                      whileHover={reduce ? undefined : { y: -8 }}
                      transition={{ ...shift, delay: reduce ? 0 : 0.12 + index * 0.06 }}
                    >
                      <Card className="h-full">
                        <CardHeader>
                          <CardTitle>{item.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-muted-foreground leading-relaxed">
                            {item.body}
                          </p>
                        </CardContent>
                        <CardFooter className="mt-auto flex-col items-start gap-3">
                          <p>{item.foot}</p>
                          <button
                            type="button"
                            aria-expanded={openCard}
                            onClick={() => setCard(openCard ? null : index)}
                            className={`${press} focus-visible:ring-ring/50 border-border min-h-11 rounded-full border px-4 py-2 text-sm font-medium focus-visible:ring-3 focus-visible:outline-none`}
                          >
                            {openCard ? "Скрыть" : "Подробнее"}
                          </button>
                          <AnimatePresence initial={false}>
                            {openCard ? (
                              <motion.p
                                className="text-foreground leading-relaxed"
                                initial={rise(reduce, 10)}
                                animate={rest(reduce)}
                                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                                transition={shift}
                              >
                                {item.more}
                              </motion.p>
                            ) : null}
                          </AnimatePresence>
                        </CardFooter>
                      </Card>
                    </motion.div>
                    )
                  })}
                </div>

              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        <section id="day" className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="font-serif text-3xl">Один день</h2>
          <p className="text-muted-foreground mt-3 max-w-2xl text-sm leading-relaxed">
            Нажмите такт. Текст внизу сменится, а вместе с сезоном сменится и
            весь ряд.
          </p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={season}
              className="relative mt-8"
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: 20 }}
              transition={shift}
            >
              <motion.span
                className="bg-primary absolute top-3 right-0 left-0 hidden h-px origin-left sm:block"
                initial={reduce ? { opacity: 0.25 } : { scaleX: 0 }}
                animate={reduce ? { opacity: 1 } : { scaleX: 1 }}
                transition={shift}
              />
              <ol className="grid gap-3 sm:grid-cols-4">
                {copy.day.map((step, index) => {
                  const selected = day === index
                  return (
                    <motion.li
                      key={step.mark}
                      className="sm:pt-8"
                      initial={rise(reduce, 24)}
                      animate={rest(reduce)}
                      transition={{ ...shift, delay: reduce ? 0 : index * 0.05 }}
                    >
                      <button
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setDay(index)}
                        className={`${press} focus-visible:ring-ring/50 relative min-h-11 w-full rounded-xl px-4 py-3 text-left focus-visible:ring-3 focus-visible:outline-none ${selected ? "text-primary-foreground" : "bg-card text-foreground ring-foreground/10 ring-1"}`}
                      >
                        {selected && !reduce ? (
                          <motion.span
                            layoutId="day-choice"
                            className="bg-primary pointer-events-none absolute inset-0 rounded-xl"
                            transition={shift}
                          />
                        ) : null}
                        {selected && reduce ? (
                          <span className="bg-primary absolute inset-0 rounded-xl" />
                        ) : null}
                        <span
                          className={`font-mono relative z-10 text-xs ${selected ? "text-primary-foreground/80" : "text-primary"}`}
                        >
                          {step.mark}
                        </span>
                        <span className="relative z-10 mt-2 block text-base font-medium">
                          {step.title}
                        </span>
                      </button>
                    </motion.li>
                  )
                })}
              </ol>
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={`${season}-day-${day}`}
                  className="text-foreground mt-6 max-w-2xl text-base leading-relaxed"
                  initial={slide(reduce, 20)}
                  animate={rest(reduce)}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, x: -20 }}
                  transition={shift}
                >
                  {copy.day[day].body}
                </motion.p>
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>
        </section>

        <section id="topics" className="bg-muted/40 border-border border-y">
          <div className="mx-auto max-w-5xl px-6 py-16">
            <h2 className="font-serif text-3xl">Четыре темы</h2>
            <p className="text-muted-foreground mt-3 max-w-2xl text-sm leading-relaxed">
              Нажмите тему. Фраза ниже зависит и от темы, и от открытого сезона.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {topics.map((item) => {
                const selected = topic === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setTopic(selected ? null : item.id)}
                    className={`${press} focus-visible:ring-ring/50 relative min-h-11 rounded-full px-5 py-2 text-sm font-medium focus-visible:ring-3 focus-visible:outline-none ${selected ? "text-primary-foreground" : "bg-card text-foreground ring-foreground/10 ring-1"}`}
                  >
                    {selected && !reduce ? (
                      <motion.span
                        layoutId="topic-choice"
                        className="bg-primary pointer-events-none absolute inset-0 rounded-full"
                        transition={shift}
                      />
                    ) : null}
                    {selected && reduce ? (
                      <span className="bg-primary absolute inset-0 rounded-full" />
                    ) : null}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                )
              })}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={`${season}-${topic ?? "none"}`}
                className="font-serif mt-6 max-w-2xl text-2xl leading-snug"
                initial={rise(reduce, 18)}
                animate={rest(reduce)}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={shift}
              >
                {topic
                  ? topics.find((item) => item.id === topic)?.[season]
                  : "Выберите лёд, берег, корм или детёнышей."}
              </motion.p>
            </AnimatePresence>
          </div>
        </section>

        <section id="places" className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="font-serif text-3xl">Две опоры</h2>
          <p className="text-muted-foreground mt-3 max-w-2xl text-sm leading-relaxed">
            Обе половины года остаются на виду. Нажмите ту, которую хотите
            раскрыть выше.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {order.map((id) => {
              const place = seasons[id]
              const active = season === id
              return (
                <motion.div
                  key={id}
                  className="relative"
                  animate={reduce ? { opacity: 1 } : { y: active ? 0 : 6, scale: active ? 1 : 0.98 }}
                  whileHover={reduce ? undefined : { y: -6 }}
                  transition={shift}
                >
                  {active && !reduce ? (
                    <motion.span
                      layoutId="place-mark"
                      className="bg-primary pointer-events-none absolute -top-px right-5 left-5 z-10 h-1"
                      transition={shift}
                    />
                  ) : null}
                  {active && reduce ? (
                    <span className="bg-primary absolute -top-px right-5 left-5 z-10 h-0.5" />
                  ) : null}
                  <Card className={active ? "ring-primary h-full" : "h-full"}>
                    <CardHeader>
                      <CardTitle>{place.placeTitle}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed">
                        {place.placeBody}
                      </p>
                    </CardContent>
                    <CardFooter className="mt-auto">
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() => chooseSeason(id)}
                        className={`${press} focus-visible:ring-ring/50 bg-primary text-primary-foreground min-h-11 rounded-full px-4 py-2 text-sm font-medium focus-visible:ring-3 focus-visible:outline-none`}
                      >
                        {active ? "Этот сезон открыт" : place.placeFoot}
                      </button>
                    </CardFooter>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </section>

        <section id="year" className="bg-secondary/60 border-border border-y">
          <div className="mx-auto max-w-5xl px-6 py-16">
            <h2 className="font-serif text-3xl">Круг года</h2>
            <p className="text-muted-foreground mt-3 max-w-2xl text-sm leading-relaxed">
              Зима и лето переключают страницу. Весна и осень по клику
              раскрывают переход между ними.
            </p>
            <ol className="mt-8 grid gap-3">
              {yearSteps.map((step, index) => {
                const linked = step.season
                const active = linked !== null && linked === season
                const openPassage = passage === step.id
                return (
                  <motion.li
                    key={step.id}
                    initial={rise(reduce, 16)}
                    animate={rest(reduce)}
                    transition={{ ...shift, delay: reduce ? 0 : index * 0.04 }}
                  >
                    {linked ? (
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() => chooseSeason(linked)}
                        className={`${press} focus-visible:ring-ring/50 relative w-full overflow-hidden rounded-xl px-4 py-4 text-left focus-visible:ring-3 focus-visible:outline-none ${active ? "bg-card ring-primary ring-1" : "bg-card/70 ring-foreground/10 ring-1"}`}
                      >
                        {active && !reduce ? (
                          <motion.span
                            layoutId="year-choice"
                            className="bg-primary pointer-events-none absolute top-3 bottom-3 left-0 w-1 rounded-full"
                            transition={shift}
                          />
                        ) : null}
                        {active && reduce ? (
                          <span className="bg-primary absolute top-3 bottom-3 left-0 w-1 rounded-full" />
                        ) : null}
                        <span className="flex gap-4">
                          <span className="font-mono text-muted-foreground pt-0.5 text-xs">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span>
                            <span className="block font-medium">{step.title}</span>
                            <span className="text-muted-foreground mt-1 block text-sm leading-relaxed">
                              {step.body}
                            </span>
                            <span className="text-primary mt-2 block text-xs">
                              {active ? "Этот сезон открыт" : "Открыть этот сезон"}
                            </span>
                          </span>
                        </span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        aria-expanded={openPassage}
                        onClick={() => setPassage(openPassage ? null : step.id)}
                        className={`${press} focus-visible:ring-ring/50 ring-foreground/10 bg-card/40 w-full rounded-xl px-4 py-4 text-left ring-1 focus-visible:ring-3 focus-visible:outline-none`}
                      >
                        <span className="flex gap-4">
                          <span className="font-mono text-muted-foreground pt-0.5 text-xs">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span>
                            <span className="block font-medium">{step.title}</span>
                            <span className="text-muted-foreground mt-1 block text-sm leading-relaxed">
                              {step.body}
                            </span>
                            <AnimatePresence mode="wait" initial={false}>
                              {openPassage ? (
                                <motion.span
                                  key="open"
                                  className="text-foreground mt-2 block text-sm leading-relaxed"
                                  initial={rise(reduce, 10)}
                                  animate={rest(reduce)}
                                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                                  transition={shift}
                                >
                                  {step.more}
                                </motion.span>
                              ) : (
                                <motion.span
                                  key="closed"
                                  className="text-foreground mt-2 block text-sm leading-relaxed"
                                  initial={reduce ? { opacity: 0 } : { opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  exit={{ opacity: 0 }}
                                  transition={shift}
                                >
                                  Нажмите, чтобы раскрыть
                                </motion.span>
                              )}
                            </AnimatePresence>
                          </span>
                        </span>
                      </button>
                    )}
                  </motion.li>
                )
              })}
            </ol>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={season}
                className="text-foreground mt-6 text-sm"
                initial={slide(reduce, -16)}
                animate={rest(reduce)}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: 16 }}
                transition={shift}
              >
                {season === "winter"
                  ? "Сейчас открыта зима — первый такт круга."
                  : "Сейчас открыто лето — третий такт круга."}
              </motion.p>
            </AnimatePresence>
          </div>
        </section>

        <section id="questions" className="mx-auto max-w-3xl px-6 py-16">
          <h2 className="font-serif text-3xl">Вопросы</h2>
          <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
            Коротко о том, что выше: где зимуют, куда уходят летом и почему это
            не календарь всех моржей на свете.
          </p>
          <Accordion defaultValue={["where-winter"]} className="mt-8">
            {questions.map((item) => (
              <AccordionItem key={item.value} value={item.value}>
                <AccordionTrigger className="py-4 text-base">
                  {item.ask}
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </main>
      <footer className="border-border border-t">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-serif text-lg">Морж и сезоны</p>
            <p className="text-muted-foreground mt-2 max-w-sm text-sm leading-relaxed">
              Зима на льду Берингова моря, лето на берегу, когда лёд уходит с
              шельфа.
            </p>
          </div>
          <nav aria-label="Разделы страницы" className="flex flex-wrap gap-x-5 gap-y-2">
            {navItems.map((item) => (
              <a
                key={item.link}
                href={item.link}
                className={`${press} focus-visible:ring-ring/50 text-muted-foreground hover:text-foreground rounded-full px-2 py-2 text-sm focus-visible:ring-3 focus-visible:outline-none`}
              >
                {item.name}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </>
  )
}
