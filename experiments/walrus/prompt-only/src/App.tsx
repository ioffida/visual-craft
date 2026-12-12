import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react"
import { Anchor, CircleQuestionMark, Clock, MapPin, Snowflake, Sun } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import BlurText from "@/components/BlurText"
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
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { CardStack } from "@/components/ui/card-stack"
import { EvervaultCard } from "@/components/ui/evervault-card"
import { FloatingNav } from "@/components/ui/floating-navbar"
import { Particles } from "@/components/ui/particles"
import { Spotlight } from "@/components/ui/spotlight"
import { TextGenerateEffect } from "@/components/ui/text-generate-effect"
import {
  questions,
  seasons,
  year,
  type Fact,
  type SeasonCopy,
  type SeasonId,
} from "@/content"

const choiceClass =
  "season-press relative after:absolute after:inset-x-3 after:bottom-1 after:border-b-2 after:border-transparent aria-pressed:text-primary aria-pressed:after:border-current aria-selected:text-primary aria-selected:after:border-current"

type Lens = "places" | "day"

const navItems = [
  { name: "Сезоны", link: "#seasons", icon: <Anchor aria-hidden="true" /> },
  { name: "Год", link: "#year", icon: <Clock aria-hidden="true" /> },
  { name: "Лежбище", link: "#feature", icon: <MapPin aria-hidden="true" /> },
  {
    name: "Вопросы",
    link: "#questions",
    icon: <CircleQuestionMark aria-hidden="true" />,
  },
]

const seasonOrder: SeasonId[] = ["winter", "summer"]

function enterState(reduce: boolean) {
  return reduce ? { opacity: 0 } : { opacity: 0, y: 28 }
}

function shownState(reduce: boolean) {
  return reduce ? { opacity: 1 } : { opacity: 1, y: 0 }
}

function FactGrid({
  items,
  playKey,
  selected,
  onSelect,
}: {
  items: Fact[]
  playKey: string
  selected: number
  onSelect: (index: number) => void
}) {
  const reduce = useReducedMotion() === true
  const safe = Math.min(selected, Math.max(items.length - 1, 0))

  return (
    <div
      className={
        items.length > 3
          ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      }
    >
      {items.map((item, index) => {
        const Icon = item.icon
        return (
          <motion.div
            key={`${playKey}-${item.title}`}
            initial={enterState(reduce)}
            animate={shownState(reduce)}
            whileHover={reduce ? undefined : { y: -8 }}
            transition={{
              duration: 0.4,
              ease: "easeOut",
              delay: reduce ? 0 : index * 0.08,
            }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <Icon aria-hidden="true" className="drift-icon" />
                <p>{item.body}</p>
              </CardContent>
              <CardFooter>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className={choiceClass}
                  aria-pressed={index === safe}
                  onClick={() => onSelect(index)}
                >
                  {item.footer}
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        )
      })}
    </div>
  )
}

function SeasonPanel({
  copy,
  active,
  play,
  lens,
  picked,
  onLens,
  onPick,
}: {
  copy: SeasonCopy
  active: boolean
  play: number
  lens: Lens
  picked: number
  onLens: (next: Lens) => void
  onPick: (index: number) => void
}) {
  const reduce = useReducedMotion() === true
  const items = lens === "places" ? copy.places : copy.day
  const title = lens === "places" ? copy.placesTitle : copy.dayTitle
  const safe = Math.min(picked, Math.max(items.length - 1, 0))
  const selected = items[safe]
  const playKey = active ? `${copy.id}-${lens}-${play}` : `${copy.id}-idle`

  return (
    <div
      role="tabpanel"
      id={`panel-${copy.id}`}
      aria-labelledby={`tab-${copy.id}`}
      hidden={!active}
      tabIndex={active ? 0 : undefined}
      className="scroll-mt-28"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-12">
        <motion.p
          key={`${playKey}-summary`}
          className="max-w-3xl text-lg text-muted-foreground"
          initial={enterState(reduce)}
          animate={shownState(reduce)}
          transition={{ duration: 0.28, ease: "easeOut" }}
        >
          {copy.summary}
        </motion.p>
        <div role="tablist" aria-label="Что показать" className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            size="lg"
            className={choiceClass}
            aria-selected={lens === "places"}
            onClick={() => onLens("places")}
          >
            Места
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            className={choiceClass}
            aria-selected={lens === "day"}
            onClick={() => onLens("day")}
          >
            Сутки
          </Button>
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-medium">{title}</h2>
          <FactGrid
            items={items}
            playKey={playKey}
            selected={safe}
            onSelect={onPick}
          />
          <motion.div
            key={`${playKey}-${selected.title}`}
            initial={enterState(reduce)}
            animate={shownState(reduce)}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <Card>
              <CardHeader>
                <CardTitle>{selected.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p aria-live="polite">{selected.detail}</p>
              </CardContent>
              <CardFooter>{selected.body}</CardFooter>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [season, setSeason] = useState<SeasonId>("winter")
  const [play, setPlay] = useState(0)
  const [lens, setLens] = useState<Lens>("places")
  const [picked, setPicked] = useState(0)
  const [yearPick, setYearPick] = useState(0)
  const [playing, setPlaying] = useState(true)
  const seasonRef = useRef(season)
  const reduce = useReducedMotion() === true
  const motionOn = playing && !reduce
  const current = seasons[season]
  const pickedYear = year[yearPick]

  const selectSeason = (next: SeasonId) => {
    if (seasonRef.current !== next) {
      seasonRef.current = next
      setSeason(next)
      setPlay((value) => value + 1)
    }
    const hash = next === "winter" ? "#tab-winter" : "#tab-summer"
    if (window.location.hash !== hash) history.replaceState(null, "", hash)
  }

  const chooseSeason = (next: SeasonId) => {
    selectSeason(next)
    setPicked(0)
    const index = year.findIndex((item) => item.season === next)
    if (index >= 0) setYearPick(index)
  }

  const chooseLens = (next: Lens) => {
    setLens(next)
    setPicked(0)
  }

  const openLens = (next: Lens) => {
    chooseLens(next)
    document.getElementById(`panel-${seasonRef.current}`)?.scrollIntoView({
      block: "start",
    })
  }

  const openYear = (index: number) => {
    const mark = year[index]
    if (mark.season) chooseSeason(mark.season)
    else setYearPick(index)
  }

  const selectRef = useRef(chooseSeason)
  selectRef.current = chooseSeason

  useEffect(() => {
    document.documentElement.dataset.motion = motionOn ? "on" : "paused"
  }, [motionOn])

  useLayoutEffect(() => {
    const list = document.getElementById("season-tabs")
    list?.setAttribute("focusgroup", "tablist nomemory")
  }, [])

  useLayoutEffect(() => {
    document
      .getElementById("tab-winter")
      ?.toggleAttribute("focusgroupstart", season === "winter")
    document
      .getElementById("tab-summer")
      ?.toggleAttribute("focusgroupstart", season === "summer")
  }, [season])

  useLayoutEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash
      if (hash === "#tab-summer" || hash === "#summer") selectRef.current("summer")
      if (hash === "#tab-winter" || hash === "#winter") selectRef.current("winter")
    }
    applyHash()
    window.addEventListener("hashchange", applyHash)
    return () => window.removeEventListener("hashchange", applyHash)
  }, [])

  const onTabsKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if ("focusgroup" in HTMLElement.prototype) return
    const index = seasonOrder.indexOf(seasonRef.current)
    let nextIndex = index
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % seasonOrder.length
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + seasonOrder.length) % seasonOrder.length
    } else if (event.key === "Home") {
      nextIndex = 0
    } else if (event.key === "End") {
      nextIndex = seasonOrder.length - 1
    } else {
      return
    }
    event.preventDefault()
    const next = seasonOrder[nextIndex]
    chooseSeason(next)
    document.getElementById(next === "winter" ? "tab-winter" : "tab-summer")?.focus()
  }

  return (
    <>
      <FloatingNav navItems={navItems} />
      <main>
        <header id="seasons" className="relative isolate scroll-mt-28 overflow-hidden">
          <Spotlight
            className="-top-32 left-0 md:left-40"
            fill="oklch(0.55 0.2 260)"
          />
          {motionOn ? (
            <Particles
              className="pointer-events-none absolute inset-0 z-0"
              quantity={110}
              size={1.1}
              color="#1d4ed8"
              vx={0.35}
              vy={-0.28}
              ease={60}
            />
          ) : null}
          <div className="relative z-10 mx-auto flex min-h-[32rem] max-w-5xl flex-col justify-center gap-6 px-4 py-24">
            <BlurText
              text="Год между льдом и берегом"
              className="text-sm font-medium text-primary"
              animateBy="letters"
              effect="drift"
              direction="top"
              delay={40}
              distance={14}
            />
            <h1 className="max-w-3xl font-serif text-4xl leading-tight text-balance sm:text-6xl">
              <motion.span
                className="inline-block"
                initial={enterState(reduce)}
                animate={shownState(reduce)}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                Как моржи проводят зиму и лето
              </motion.span>
            </h1>
            <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
              Они не спят зиму. Пока море закрыто паковым льдом, морж кормится у
              полыней. Когда лёд уходит, стадо выходит на берег или держится
              последней кромки.
            </p>
            {motionOn ? (
              <>
                <p className="sr-only" aria-live="polite">
                  {current.lead}
                </p>
                <TextGenerateEffect
                  key={current.id}
                  words={current.lead}
                  duration={0.45}
                  className="max-w-2xl font-medium"
                />
              </>
            ) : (
              <p className="text-base font-medium" aria-live="polite">
                {current.lead}
              </p>
            )}
            <div
              id="season-tabs"
              role="tablist"
              aria-label="Время года"
              className="flex gap-2"
              onKeyDown={onTabsKeyDown}
            >
              <Button
                id="tab-winter"
                type="button"
                variant="outline"
                size="lg"
                className={`h-11 px-4 ${choiceClass}`}
                aria-selected={season === "winter"}
                onClick={() => chooseSeason("winter")}
                onFocus={() => chooseSeason("winter")}
              >
                <Snowflake data-icon="inline-start" aria-hidden="true" />
                Зима
              </Button>
              <Button
                id="tab-summer"
                type="button"
                variant="outline"
                size="lg"
                className={`h-11 px-4 ${choiceClass}`}
                aria-selected={season === "summer"}
                onClick={() => chooseSeason("summer")}
                onFocus={() => chooseSeason("summer")}
              >
                <Sun data-icon="inline-start" aria-hidden="true" />
                Лето
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="ghost"
                className="season-press"
                onClick={() => openLens("places")}
              >
                Места
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="season-press"
                onClick={() => openLens("day")}
              >
                Сутки
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="season-press"
                onClick={() => document.getElementById("year")?.scrollIntoView({ block: "start" })}
              >
                Год
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="season-press"
                onClick={() =>
                  document.getElementById("questions")?.scrollIntoView({ block: "start" })
                }
              >
                Вопросы
              </Button>
              <Button
                type="button"
                variant="outline"
                className="season-press"
                aria-pressed={!playing}
                onClick={() => setPlaying((value) => !value)}
              >
                {playing ? "Пауза" : "Движение"}
              </Button>
            </div>
          </div>
        </header>

        <SeasonPanel
          copy={seasons.winter}
          active={season === "winter"}
          play={play}
          lens={lens}
          picked={picked}
          onLens={chooseLens}
          onPick={setPicked}
        />
        <SeasonPanel
          copy={seasons.summer}
          active={season === "summer"}
          play={play}
          lens={lens}
          picked={picked}
          onLens={chooseLens}
          onPick={setPicked}
        />

        <section
          id="feature"
          className="scroll-mt-28 border-t"
          aria-labelledby="feature-title"
        >
          <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-16 md:grid-cols-2">
            <motion.div
              key={current.id}
              initial={enterState(reduce)}
              animate={
                motionOn
                  ? { opacity: 1, y: [0, -12, 0] }
                  : { opacity: 1, y: 0 }
              }
              transition={
                motionOn
                  ? { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.28, ease: "easeOut" }
              }
            >
              <EvervaultCard className="h-80" text={current.word} />
            </motion.div>
            <div className="flex flex-col gap-3">
              <h2 id="feature-title" className="font-serif text-3xl">
                {current.featureTitle}
              </h2>
              <p className="text-muted-foreground" aria-live="polite">
                {current.featureBody}
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="outline"
                  className={choiceClass}
                  aria-pressed={season === "winter"}
                  onClick={() => chooseSeason("winter")}
                >
                  Зима на льду
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className={choiceClass}
                  aria-pressed={season === "summer"}
                  onClick={() => chooseSeason("summer")}
                >
                  Лето на берегу
                </Button>
              </div>
            </div>
          </div>
          <div className="mx-auto flex justify-center px-4 pb-16">
            {motionOn ? (
              <CardStack
                key={current.id}
                items={current.places.slice(0, 3).map((item, index) => ({
                  id: index + 1,
                  name: item.title,
                  designation: current.label,
                  content: item.body,
                }))}
              />
            ) : (
              <Card className="h-60 w-full max-w-sm">
                <CardHeader>
                  <CardTitle>{current.places[0].title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{current.places[0].body}</p>
                </CardContent>
                <CardFooter>{current.label}</CardFooter>
              </Card>
            )}
          </div>
        </section>

        <section id="year" className="relative scroll-mt-28 overflow-hidden border-t" aria-labelledby="year-title">
          {motionOn ? (
            <Particles
              className="pointer-events-none absolute inset-0"
              quantity={60}
              size={0.9}
              color="#1d4ed8"
              vx={-0.25}
              vy={0.2}
            />
          ) : null}
          <motion.div
            className="relative z-10 mx-auto flex max-w-5xl flex-col gap-6 px-4 py-16"
            initial={enterState(reduce)}
            whileInView={shownState(reduce)}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <h2 id="year-title" className="text-2xl font-medium">
              Год одним рядом
            </h2>
            <p className="max-w-2xl text-muted-foreground">
              Нажмите время года. Зима и лето переключают всю страницу, осень и весна
              открывают свою заметку.
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {year.map((item, index) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={item.title}
                    whileHover={reduce ? undefined : { y: -8 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                  >
                  <Card className="h-full">
                    <CardHeader>
                      <CardTitle>{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-3">
                      <Icon aria-hidden="true" className="drift-icon" />
                      <p>{item.body}</p>
                    </CardContent>
                    <CardFooter>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className={choiceClass}
                        aria-pressed={yearPick === index}
                        onClick={() => openYear(index)}
                      >
                        {item.footer}
                      </Button>
                    </CardFooter>
                  </Card>
                  </motion.div>
                )
              })}
            </div>
            <Card>
              <CardHeader>
                <CardTitle>{pickedYear.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p aria-live="polite">{pickedYear.detail}</p>
              </CardContent>
              <CardFooter>{pickedYear.body}</CardFooter>
            </Card>
          </motion.div>
        </section>

        <section
          id="questions"
          className="scroll-mt-28 border-t"
          aria-labelledby="questions-title"
        >
          <motion.div
            className="mx-auto max-w-3xl px-4 py-16"
            initial={enterState(reduce)}
            whileInView={shownState(reduce)}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <Card>
              <CardHeader>
                <CardTitle id="questions-title">Короткие ответы</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion defaultValue={["sleep"]}>
                  {questions.map((item) => (
                    <AccordionItem key={item.value} value={item.value}>
                      <AccordionTrigger>{item.question}</AccordionTrigger>
                      <AccordionContent>{item.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
              <CardFooter>Зима на льду, лето на берегу — если лёд уже ушёл.</CardFooter>
            </Card>
          </motion.div>
        </section>
      </main>
      <footer className="border-t">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            Наблюдайте издалека: плотное лежбище легко потревожить.
          </p>
          <nav aria-label="По подсказке" className="flex gap-4 text-sm">
            <a
              className="season-press underline-offset-4 hover:underline"
              href="#tab-winter"
              onClick={() => chooseSeason("winter")}
            >
              Зима
            </a>
            <a
              className="season-press underline-offset-4 hover:underline"
              href="#tab-summer"
              onClick={() => chooseSeason("summer")}
            >
              Лето
            </a>
            <a className="season-press underline-offset-4 hover:underline" href="#questions">
              Вопросы
            </a>
          </nav>
        </div>
      </footer>
    </>
  )
}
