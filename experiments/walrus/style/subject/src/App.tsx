import { useState, type KeyboardEvent } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { FloatingNav } from "@/components/ui/floating-navbar"
import { Spotlight } from "@/components/ui/spotlight"
import {
  questions,
  seasons,
  traits,
  type FactCard,
  type SeasonId,
  type TraitId,
} from "./season.ts"

const navItems = [
  { name: "Сезон", link: "#season" },
  { name: "Лёд", link: "#places" },
  { name: "Сутки", link: "#day" },
  { name: "Вопросы", link: "#questions" },
]

const sectionLinks = [
  { label: "Лёд и берег", href: "#places" },
  { label: "Сутки сезона", href: "#day" },
  { label: "Вопросы", href: "#questions" },
]

export default function App() {
  const reduce = useReducedMotion() === true
  const [season, setSeason] = useState<SeasonId>("winter")
  const [trait, setTrait] = useState<TraitId>("ice")
  const [place, setPlace] = useState(0)
  const [moment, setMoment] = useState(0)
  const story = seasons[season]
  const traitCopy = traits.find((item) => item.id === trait) ?? traits[0]

  function chooseSeason(next: SeasonId) {
    setSeason(next)
    setPlace(0)
    setMoment(0)
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return
    event.preventDefault()
    const next: SeasonId = season === "winter" ? "summer" : "winter"
    chooseSeason(next)
    document.getElementById(next === "winter" ? "tab-winter" : "tab-summer")?.focus()
  }

  return (
    <>
      <FloatingNav navItems={navItems} />
      <main className="overflow-x-hidden">
        <section
          id="season"
          className="relative isolate flex min-h-svh items-end overflow-hidden px-6 pt-28 pb-16 sm:items-center"
        >
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            animate={reduce ? { opacity: 1 } : { x: [0, 48, -32, 0], y: [0, -28, 18, 0] }}
            transition={
              reduce
                ? { duration: 0.2, ease: "easeOut" }
                : { duration: 14, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <Spotlight
              className="-top-48 left-0 mix-blend-multiply md:-top-24 md:left-32"
              fill="var(--primary)"
            />
          </motion.div>
          <motion.div
            key={`${story.id}-sweep`}
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-2/5 bg-primary/15"
            initial={reduce ? { opacity: 0 } : { opacity: 0 }}
            animate={
              reduce
                ? { opacity: [0, 0.45, 0] }
                : { opacity: [0, 0.85, 0], x: ["-80%", "280%"] }
            }
            transition={{ duration: reduce ? 0.35 : 0.95, ease: "easeOut" }}
          />
          <div className="relative z-10 mx-auto w-full max-w-5xl">
            <motion.p
              className="text-sm font-medium tracking-[0.18em] text-primary uppercase"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 22 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              Холодный свет
            </motion.p>
            <motion.div
              className="mt-6 inline-flex gap-1 rounded-full bg-secondary p-1"
              role="tablist"
              aria-label="Зима и лето"
              onKeyDown={onTabKeyDown}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: "easeOut" }}
            >
              <SeasonTab
                id="tab-winter"
                label="Зима"
                selected={season === "winter"}
                onSelect={() => chooseSeason("winter")}
              />
              <SeasonTab
                id="tab-summer"
                label="Лето"
                selected={season === "summer"}
                onSelect={() => chooseSeason("summer")}
              />
            </motion.div>
            <p className="sr-only" aria-live="polite">
              {story.tab}. {story.title}. {story.lede}
            </p>
            <AnimatePresence mode="wait">
              <motion.div
                key={story.id}
                id="season-panel"
                role="tabpanel"
                aria-labelledby={
                  story.id === "winter" ? "tab-winter" : "tab-summer"
                }
                initial={
                  reduce
                    ? { opacity: 0 }
                    : { opacity: 0, x: story.id === "winter" ? -88 : 88, y: 28 }
                }
                animate={reduce ? { opacity: 1 } : { opacity: 1, x: 0, y: 0 }}
                exit={
                  reduce
                    ? { opacity: 0 }
                    : { opacity: 0, x: story.id === "winter" ? -72 : 72, y: -20 }
                }
                transition={{ duration: 0.65, ease: "easeOut" }}
                className="mt-8 max-w-3xl"
              >
                <h1 className="font-serif text-5xl leading-[1.02] font-semibold tracking-tight text-balance text-foreground sm:text-6xl md:text-7xl">
                  {story.title}
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
                  {story.lede}
                </p>
              </motion.div>
            </AnimatePresence>
            <div className="mt-8 flex flex-wrap gap-2">
              {traits.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 26 }}
                  animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: reduce ? 0 : 0.35 + index * 0.1,
                    ease: "easeOut",
                  }}
                >
                  <motion.div
                    animate={reduce ? { opacity: 1 } : { y: [0, -8, 0] }}
                    transition={
                      reduce
                        ? { duration: 0.2, ease: "easeOut" }
                        : {
                            duration: 2.6 + index * 0.35,
                            delay: 0.8,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }
                    }
                    whileHover={reduce ? undefined : { y: -8, scale: 1.05 }}
                  >
                  <Button
                    type="button"
                    variant={trait === item.id ? "default" : "outline"}
                    aria-pressed={trait === item.id}
                    onClick={() => setTrait(item.id)}
                  >
                    {item.label}
                  </Button>
                  </motion.div>
                </motion.div>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={`${season}-${trait}`}
                aria-live="polite"
                initial={
                  reduce
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        x: trait === "ice" ? -36 : trait === "mass" ? 36 : 0,
                        y: 18,
                      }
                }
                animate={reduce ? { opacity: 1 } : { opacity: 1, x: 0, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="mt-4 max-w-xl text-sm leading-relaxed text-foreground"
              >
                {traitCopy[season]}
              </motion.p>
            </AnimatePresence>
            <div className="relative mt-10 h-px w-full max-w-xl overflow-hidden bg-primary/30">
              <motion.span
                aria-hidden
                className="absolute inset-y-0 left-0 w-1/4 bg-primary"
                animate={reduce ? { opacity: 1 } : { x: ["-30%", "320%"] }}
                transition={
                  reduce
                    ? { duration: 0.2, ease: "easeOut" }
                    : { duration: 2.1, repeat: Infinity, ease: "easeInOut" }
                }
              />
            </div>
          </div>
        </section>

        <FactBand
          id="places"
          eyebrow="Где лежит стадо"
          title={story.placeTitle}
          season={story.id}
          cards={story.places}
          selected={place}
          onSelect={setPlace}
          onSeason={chooseSeason}
          reduce={reduce}
        />
        <FactBand
          id="day"
          eyebrow="Одни сутки"
          title={story.dayTitle}
          season={story.id}
          cards={story.day}
          selected={moment}
          onSelect={setMoment}
          onSeason={chooseSeason}
          reduce={reduce}
          shore
        />

        <section id="questions" className="px-6 py-20">
          <div className="mx-auto max-w-5xl">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm tracking-[0.16em] text-muted-foreground uppercase">
                Вопросы
              </p>
              <SeasonSwitch season={season} onSeason={chooseSeason} />
            </div>
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 48 }}
              whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-2xl">
                  Вопросы о зиме и лете
                </CardTitle>
                <CardDescription>
                  Что меняется вместе со льдом, берегом и массой стада.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion defaultValue={["winter"]}>
                  {questions.map((item) => (
                    <AccordionItem key={item.value} value={item.value}>
                      <AccordionTrigger className="text-base">
                        {item.trigger}
                      </AccordionTrigger>
                      <AccordionContent>
                        <p>{item.content}</p>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
              <CardFooter>
                <p>Тихоокеанский морж, и коротко — атлантический.</p>
              </CardFooter>
            </Card>
            </motion.div>
          </div>
        </section>
      </main>
      <footer className="border-t border-border px-6 py-10">
        <motion.div
          className="mx-auto flex max-w-5xl flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28 }}
          whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <div className="flex flex-col gap-3">
            <p className="font-serif text-2xl text-foreground">Морж</p>
            <SeasonSwitch season={season} onSeason={chooseSeason} />
          </div>
          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Низ страницы">
            {sectionLinks.map((link, index) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={reduce ? { opacity: 0 } : { opacity: 0, x: 16 }}
                whileInView={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, ease: "easeOut", delay: reduce ? 0 : index * 0.08 }}
                whileHover={reduce ? undefined : { x: 8 }}
                className="text-sm text-muted-foreground transition-colors duration-200 ease-out hover:text-foreground motion-reduce:transition-none"
              >
                {link.label}
              </motion.a>
            ))}
          </nav>
        </motion.div>
      </footer>
    </>
  )
}

function SeasonTab({
  id,
  label,
  selected,
  onSelect,
}: {
  id: string
  label: string
  selected: boolean
  onSelect: () => void
}) {
  return (
    <Button
      id={id}
      type="button"
      role="tab"
      size="lg"
      variant={selected ? "default" : "ghost"}
      aria-selected={selected}
      aria-controls="season-panel"
      tabIndex={selected ? 0 : -1}
      onClick={onSelect}
      className="rounded-full px-6"
    >
      {label}
    </Button>
  )
}

function SeasonSwitch({
  season,
  onSeason,
}: {
  season: SeasonId
  onSeason: (next: SeasonId) => void
}) {
  return (
    <div className="flex gap-2">
      <Button
        type="button"
        size="sm"
        variant={season === "winter" ? "default" : "outline"}
        aria-pressed={season === "winter"}
        onClick={() => onSeason("winter")}
      >
        Зима
      </Button>
      <Button
        type="button"
        size="sm"
        variant={season === "summer" ? "default" : "outline"}
        aria-pressed={season === "summer"}
        onClick={() => onSeason("summer")}
      >
        Лето
      </Button>
    </div>
  )
}

function FactBand({
  id,
  eyebrow,
  title,
  season,
  cards,
  selected,
  onSelect,
  onSeason,
  reduce,
  shore = false,
}: {
  id: string
  eyebrow: string
  title: string
  season: SeasonId
  cards: FactCard[]
  selected: number
  onSelect: (index: number) => void
  onSeason: (next: SeasonId) => void
  reduce: boolean
  shore?: boolean
}) {
  const current = cards[selected] ?? cards[0]

  return (
    <section id={id} className={shore ? "bg-muted/80" : undefined}>
      <div className="mx-auto max-w-5xl px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <motion.p
            className="text-sm tracking-[0.16em] text-muted-foreground uppercase"
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: -28 }}
            whileInView={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            {eyebrow}
          </motion.p>
          <SeasonSwitch season={season} onSeason={onSeason} />
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={season}
            initial={
              reduce
                ? { opacity: 0 }
                : { opacity: 0, x: season === "winter" ? -72 : 72 }
            }
            animate={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
            exit={
              reduce
                ? { opacity: 0 }
                : { opacity: 0, x: season === "winter" ? -48 : 48 }
            }
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h2 className="mt-3 max-w-xl font-serif text-4xl leading-tight font-semibold tracking-tight text-foreground">
              {title}
            </h2>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {cards.map((card, index) => {
                const open = index === selected
                return (
                  <motion.li
                    key={card.title}
                    className="h-full"
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 56 }}
                    whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.55,
                      ease: "easeOut",
                      delay: reduce ? 0 : index * 0.14,
                    }}
                  >
                    <motion.div
                      className="h-full"
                      animate={reduce ? { opacity: 1 } : { y: [0, open ? -14 : -10, 0] }}
                      transition={
                        reduce
                          ? { duration: 0.2, ease: "easeOut" }
                          : {
                              duration: 3.2 + index * 0.4,
                              repeat: Infinity,
                              ease: "easeInOut",
                              delay: 0.4 + index * 0.15,
                            }
                      }
                      whileHover={reduce ? undefined : { y: -18, scale: 1.03 }}
                    >
                      <Card className={open ? "h-full ring-2 ring-primary" : "h-full"}>
                        <CardHeader>
                          <CardDescription>{card.kicker}</CardDescription>
                          <CardTitle className="font-serif text-xl">
                            {card.title}
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="leading-relaxed text-muted-foreground">
                            {card.footer}
                          </p>
                        </CardContent>
                        <CardFooter className="mt-auto">
                          <Button
                            type="button"
                            size="sm"
                            variant={open ? "default" : "outline"}
                            aria-pressed={open}
                            onClick={() => onSelect(index)}
                          >
                            {open ? "Открыто" : "Читать"}
                          </Button>
                        </CardFooter>
                      </Card>
                    </motion.div>
                  </motion.li>
                )
              })}
            </ul>
            <AnimatePresence mode="wait">
              <motion.div
                key={`${season}-${current.title}`}
                aria-live="polite"
                initial={
                  reduce
                    ? { opacity: 0 }
                    : { opacity: 0, x: (selected - 1) * 48, y: 24 }
                }
                animate={reduce ? { opacity: 1 } : { opacity: 1, x: 0, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -18 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="mt-6 max-w-2xl"
              >
                <p className="font-serif text-2xl text-foreground">{current.title}</p>
                <p className="mt-3 leading-relaxed text-foreground">{current.body}</p>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
