import { useEffect, useLayoutEffect, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from "react"
import { AnimatePresence, MotionConfig, motion, stagger, useReducedMotion } from "motion/react"
import { Button } from "@/components/ui/button"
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
import { FloatingNav } from "@/components/ui/floating-navbar"
import { Spotlight } from "@/components/ui/spotlight"
import { seasonAnswers, seasonCopy, type Season } from "@/season-copy"

const seasons: Season[] = ["winter", "summer"]
const factCount = 3
const stepCount = 4
const linkClass =
  "inline-block rounded-sm underline decoration-border underline-offset-4 transition-[color,transform] duration-200 ease-out hover:text-primary hover:decoration-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.97] motion-reduce:transform-none"
const choiceButtonClass =
  "h-auto min-h-12 whitespace-normal px-4 py-3 text-left text-base motion-safe:hover:-translate-y-1 motion-reduce:transform-none"

type ViewState = {
  season: Season
  panel: string
  fact: number
  step: number
}

function seasonFromUrl(): Season {
  const value = new URLSearchParams(window.location.search).get("season")
  return value === "summer" ? "summer" : "winter"
}

function panelsFromUrl(season: Season): string[] {
  const raw = new URLSearchParams(window.location.search).get("panel")
  if (raw === null) return [season]
  const values = raw.split(",").filter((item) => item === "winter" || item === "summer")
  return values
}

function readIndex(name: string, count: number): number {
  const raw = Number(new URLSearchParams(window.location.search).get(name))
  if (!Number.isInteger(raw) || raw < 0 || raw >= count) return 0
  return raw
}

function writeView(next: ViewState, mode: "push" | "replace") {
  const url = new URL(window.location.href)
  url.searchParams.set("season", next.season)
  url.searchParams.set("panel", next.panel)
  url.searchParams.set("fact", String(next.fact))
  url.searchParams.set("step", String(next.step))
  if (mode === "push") window.history.pushState(next, "", url)
  else window.history.replaceState(next, "", url)
}

function SwapText({
  swapKey,
  delay = 0,
  axis = "y",
  travel = 48,
  className,
  children,
}: {
  swapKey: string
  delay?: number
  axis?: "x" | "y"
  travel?: number
  className?: string
  children: ReactNode
}) {
  const reduce = useReducedMotion() === true
  const hidden = reduce
    ? { opacity: 0 }
    : axis === "x"
      ? { opacity: 0, x: travel }
      : { opacity: 0, y: travel }
  const away = reduce
    ? { opacity: 0 }
    : axis === "x"
      ? { opacity: 0, x: travel * -0.35 }
      : { opacity: 0, y: -24 }
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={swapKey}
        className={className}
        initial={hidden}
        animate={reduce ? { opacity: 1 } : { opacity: 1, x: 0, y: 0 }}
        exit={{
          ...away,
          transition: { duration: 0.28, ease: "easeOut", delay: 0 },
        }}
        transition={{
          duration: 0.55,
          ease: "easeOut",
          delay: reduce ? 0 : delay,
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}

function SeasonSlide({
  season,
  delay = 0,
  className,
  children,
}: {
  season: Season
  delay?: number
  className?: string
  children: ReactNode
}) {
  return (
    <SwapText
      swapKey={season}
      delay={delay}
      axis="x"
      travel={season === "summer" ? 84 : -84}
      className={className}
    >
      {children}
    </SwapText>
  )
}

function Rise({
  delay = 0,
  className,
  children,
}: {
  delay?: number
  className?: string
  children: ReactNode
}) {
  const reduce = useReducedMotion() === true
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 64 }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65, ease: "easeOut", delay: reduce ? 0 : delay }}
    >
      {children}
    </motion.div>
  )
}

function EnterHeading({
  season,
  level,
  id,
  className,
  children,
}: {
  season: Season
  level: "h1" | "h2"
  id?: string
  className?: string
  children: string
}) {
  const reduce = useReducedMotion() === true
  const MotionTag = level === "h1" ? motion.h1 : motion.h2
  return (
    <MotionTag
      key={season}
      id={id}
      className={className}
      initial={
        reduce
          ? { opacity: 0 }
          : { opacity: 0, x: season === "summer" ? 72 : -72, y: 18 }
      }
      animate={reduce ? { opacity: 1 } : { opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {children}
    </MotionTag>
  )
}

function ChoiceTabs({
  label,
  controlsId,
  idPrefix,
  items,
  selected,
  onSelect,
  className,
  replayKey,
}: {
  label: string
  controlsId: string
  idPrefix: string
  items: { key: string; label: ReactNode }[]
  selected: number
  onSelect: (index: number, moveFocus?: boolean) => void
  className?: string
  replayKey?: string
}) {
  const reduce = useReducedMotion() === true
  const list = {
    hidden: {},
    show: {
      transition: { delayChildren: reduce ? 0 : stagger(0.09) },
    },
  }
  const item = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 36 },
    show: reduce
      ? { opacity: 1 }
      : { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const last = items.length - 1
    if (last < 0) return
    let next = selected
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = selected >= last ? 0 : selected + 1
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = selected <= 0 ? last : selected - 1
    } else if (event.key === "Home") {
      next = 0
    } else if (event.key === "End") {
      next = last
    } else {
      return
    }
    event.preventDefault()
    onSelect(next, true)
  }

  return (
    <motion.div
      key={replayKey}
      role="tablist"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={className}
      initial="hidden"
      animate="show"
      variants={list}
    >
      {items.map((entry, index) => (
        <motion.div key={entry.key} variants={item} className="min-w-0">
          <Button
            id={`${idPrefix}-${index}`}
            role="tab"
            type="button"
            aria-selected={selected === index}
            aria-controls={controlsId}
            tabIndex={selected === index ? 0 : -1}
            variant={selected === index ? "default" : "outline"}
            className={choiceButtonClass}
            onClick={() => onSelect(index)}
          >
            {entry.label}
          </Button>
        </motion.div>
      ))}
    </motion.div>
  )
}

function FactCard({
  title,
  body,
  footer,
  action,
  size = "default",
}: {
  title: string
  body: string
  footer: string
  action?: ReactNode
  size?: "default" | "sm"
}) {
  return (
    <Card
      size={size}
      className="h-full motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:-translate-y-3 motion-reduce:transform-none"
    >
      <CardHeader>
        <CardTitle className="font-serif text-2xl leading-snug">
          <h3>{title}</h3>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="max-w-[62ch] text-base leading-relaxed">{body}</p>
      </CardContent>
      <CardFooter className="flex-col items-start gap-3">
        <p>{footer}</p>
        {action}
      </CardFooter>
    </Card>
  )
}

export default function App() {
  const [season, setSeason] = useState<Season>(() => seasonFromUrl())
  const [openQuestions, setOpenQuestions] = useState<string[]>(() => panelsFromUrl(seasonFromUrl()))
  const [factIndex, setFactIndex] = useState(() => readIndex("fact", factCount))
  const [stepIndex, setStepIndex] = useState(() => readIndex("step", stepCount))
  const reduceMotion = useReducedMotion() === true
  const copy = seasonCopy[season]
  const spotlightFill = season === "winter" ? "#8FDBE2" : "#1B6568"
  const fact = copy.facts[factIndex] ?? copy.facts[0]
  const step = copy.day[stepIndex] ?? copy.day[0]
  const otherSeason: Season = season === "winter" ? "summer" : "winter"

  function currentView(patch: Partial<ViewState> = {}): ViewState {
    return {
      season,
      panel: openQuestions.join(","),
      fact: factIndex,
      step: stepIndex,
      ...patch,
    }
  }

  useLayoutEffect(() => {
    document.documentElement.dataset.season = season
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", season === "winter" ? "#0e343c" : "#e7f2ea")
  }, [season])

  useEffect(() => {
    const initialSeason = seasonFromUrl()
    const initial: ViewState = {
      season: initialSeason,
      panel: panelsFromUrl(initialSeason).join(","),
      fact: readIndex("fact", factCount),
      step: readIndex("step", stepCount),
    }
    const url = new URL(window.location.href)
    let changed = false
    if (url.searchParams.get("season") !== initial.season) {
      url.searchParams.set("season", initial.season)
      changed = true
    }
    if (url.searchParams.get("panel") === null) {
      url.searchParams.set("panel", initial.panel)
      changed = true
    }
    if (url.searchParams.get("fact") === null) {
      url.searchParams.set("fact", String(initial.fact))
      changed = true
    }
    if (url.searchParams.get("step") === null) {
      url.searchParams.set("step", String(initial.step))
      changed = true
    }
    if (changed) window.history.replaceState(initial, "", url)

    const onPop = () => {
      const next = seasonFromUrl()
      setSeason(next)
      setOpenQuestions(panelsFromUrl(next))
      setFactIndex(readIndex("fact", factCount))
      setStepIndex(readIndex("step", stepCount))
    }
    window.addEventListener("popstate", onPop)
    return () => window.removeEventListener("popstate", onPop)
  }, [])

  function selectSeason(next: Season, moveFocus = false) {
    if (next !== season) {
      setSeason(next)
      setOpenQuestions([next])
      writeView(currentView({ season: next, panel: next }), "push")
    }
    if (moveFocus) {
      document.getElementById(next === "winter" ? "tab-winter" : "tab-summer")?.focus()
    }
  }

  function selectFact(index: number, moveFocus = false) {
    if (index !== factIndex) {
      setFactIndex(index)
      writeView(currentView({ fact: index }), "push")
    }
    if (moveFocus) document.getElementById(`fact-tab-${index}`)?.focus()
  }

  function selectStep(index: number, moveFocus = false) {
    if (index !== stepIndex) {
      setStepIndex(index)
      writeView(currentView({ step: index }), "push")
    }
    if (moveFocus) document.getElementById(`day-tab-${index}`)?.focus()
  }

  function showFact(index: number) {
    selectFact(index)
    document.getElementById("facts")?.scrollIntoView()
  }

  function showStep(index: number) {
    selectStep(index)
    document.getElementById("day")?.scrollIntoView()
  }

  function onSeasonLinkClick(event: MouseEvent<HTMLAnchorElement>, next: Season) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    selectSeason(next)
    document.getElementById("season-story")?.scrollIntoView()
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const current = seasons.indexOf(season)
    let nextIndex = current
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (current + 1) % seasons.length
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (current - 1 + seasons.length) % seasons.length
    } else if (event.key === "Home") {
      nextIndex = 0
    } else if (event.key === "End") {
      nextIndex = seasons.length - 1
    } else {
      return
    }
    event.preventDefault()
    selectSeason(seasons[nextIndex], true)
  }

  function onQuestionsChange(value: string[]) {
    setOpenQuestions(value)
    writeView(currentView({ panel: value.join(",") }), "replace")
  }

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#content"
        className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-[6000] focus-visible:rounded-lg focus-visible:bg-primary focus-visible:px-4 focus-visible:py-2 focus-visible:text-primary-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring"
      >
        К рассказу о сезоне
      </a>
      <FloatingNav
        navItems={[
          {
            name: "Зима",
            link: `?season=winter&panel=winter&fact=${factIndex}&step=${stepIndex}#season-story`,
            active: season === "winter",
            onClick: () => selectSeason("winter"),
          },
          {
            name: "Лето",
            link: `?season=summer&panel=summer&fact=${factIndex}&step=${stepIndex}#season-story`,
            active: season === "summer",
            onClick: () => selectSeason("summer"),
          },
          { name: "Условия", link: "#facts" },
          { name: "День", link: "#day" },
          { name: "Вопросы", link: "#questions" },
        ]}
      />
      <main id="content" data-season={season}>
        <header className="relative isolate min-h-[100svh] overflow-hidden">
          <div className="ice-drift pointer-events-none absolute inset-0" aria-hidden="true">
            <Spotlight
              className="-top-40 left-0 motion-reduce:animate-none motion-reduce:opacity-100 motion-reduce:transform-none md:-top-20 md:left-40"
              fill={spotlightFill}
            />
          </div>
          <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-start px-5 pt-24 pb-16 sm:px-8 sm:pt-32">
            <div
              role="tablist"
              aria-label="Время года"
              onKeyDown={onTabKeyDown}
              className="flex flex-wrap gap-3"
            >
              <Button
                id="tab-winter"
                role="tab"
                type="button"
                aria-selected={season === "winter"}
                aria-controls="season-story"
                tabIndex={season === "winter" ? 0 : -1}
                variant={season === "winter" ? "default" : "secondary"}
                size="lg"
                className="h-12 px-6 text-base motion-safe:hover:-translate-y-1"
                onClick={() => selectSeason("winter")}
              >
                Зима
              </Button>
              <Button
                id="tab-summer"
                role="tab"
                type="button"
                aria-selected={season === "summer"}
                aria-controls="season-story"
                tabIndex={season === "summer" ? 0 : -1}
                variant={season === "summer" ? "default" : "secondary"}
                size="lg"
                className="h-12 px-6 text-base motion-safe:hover:-translate-y-1"
                onClick={() => selectSeason("summer")}
              >
                Лето
              </Button>
            </div>
            <p className="sr-only" aria-live="polite">
              {season === "winter" ? "Показана зима" : "Показано лето"}. {copy.title}
            </p>
            <div
              id="season-story"
              role="tabpanel"
              aria-labelledby={season === "winter" ? "tab-winter" : "tab-summer"}
              tabIndex={0}
              className="mt-8 scroll-mt-28 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <EnterHeading season={season} level="h1" className="max-w-[18ch] text-4xl leading-[1.08] sm:text-6xl">
                {copy.title}
              </EnterHeading>
              <SeasonSlide season={season} delay={0.12} className="min-w-0">
                <p className="mt-6 max-w-[66ch] text-lg leading-relaxed">{copy.lede}</p>
              </SeasonSlide>
            </div>
          </div>
        </header>

        <section className="bg-secondary text-secondary-foreground" aria-labelledby="place-title">
          <Rise className="mx-auto grid w-full max-w-6xl items-start gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[minmax(0,66ch)_20rem] lg:py-28">
            <div className="min-w-0">
              <EnterHeading
                season={season}
                level="h2"
                id="place-title"
                className="scroll-mt-28 text-4xl leading-tight"
              >
                {copy.placeTitle}
              </EnterHeading>
              <SeasonSlide season={season} delay={0.1} className="min-w-0">
                <p className="mt-5 max-w-[66ch] text-lg leading-relaxed">{copy.placeBody}</p>
              </SeasonSlide>
            </div>
            <SeasonSlide season={season} delay={0.22} className="min-w-0">
              <FactCard
                title={copy.placeCardTitle}
                body={copy.placeCardBody}
                footer={copy.placeCardFooter}
                action={
                  <Button
                    type="button"
                    variant="secondary"
                    className="h-12 px-4 text-base motion-safe:hover:-translate-y-1"
                    onClick={() => selectSeason(otherSeason)}
                  >
                    {season === "winter" ? "Показать лето" : "Показать зиму"}
                  </Button>
                }
              />
            </SeasonSlide>
          </Rise>
        </section>

        <section id="facts" className="scroll-mt-28" aria-labelledby="facts-title">
          <Rise className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
            <EnterHeading season={season} level="h2" id="facts-title" className="text-4xl leading-tight">
              {season === "winter" ? "Зимние условия" : "Летние условия"}
            </EnterHeading>
            <SeasonSlide season={season} delay={0.08} className="min-w-0">
              <p className="mt-5 max-w-[66ch] text-lg leading-relaxed">
                {season === "winter"
                  ? "Выберите условие, и абзац ниже сменится на зимний."
                  : "Выберите условие, и абзац ниже сменится на летний."}
              </p>
            </SeasonSlide>
            <ChoiceTabs
              label="Условия сезона"
              controlsId="fact-panel"
              idPrefix="fact-tab"
              replayKey={season}
              selected={fact ? factIndex : 0}
              onSelect={selectFact}
              className="mt-8 flex max-w-3xl flex-wrap gap-3"
              items={copy.facts.map((item) => ({ key: item.term, label: item.term }))}
            />
            {fact ? (
              <div
                id="fact-panel"
                role="tabpanel"
                aria-labelledby={`fact-tab-${factIndex}`}
                tabIndex={0}
                className="mt-8 max-w-[66ch] border-t border-border pt-6 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <SwapText swapKey={`${season}-${fact.term}`} travel={72} className="min-w-0">
                  <p className="font-serif text-3xl leading-snug">
                    {season === "winter" ? "Зимой" : "Летом"}
                  </p>
                  <p className="mt-3 max-w-[62ch] text-lg leading-relaxed">{fact.detail}</p>
                </SwapText>
              </div>
            ) : null}
          </Rise>
        </section>

        <section id="day" className="scroll-mt-28 border-t border-border" aria-labelledby="day-title">
          <Rise className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
            <EnterHeading season={season} level="h2" id="day-title" className="text-4xl leading-tight">
              {copy.dayTitle}
            </EnterHeading>
            <SeasonSlide season={season} delay={0.1} className="min-w-0">
              <p className="mt-5 max-w-[66ch] text-lg leading-relaxed">{copy.dayIntro}</p>
            </SeasonSlide>
            <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
              <ChoiceTabs
                label="Части дня"
                controlsId="day-panel"
                idPrefix="day-tab"
                replayKey={season}
                selected={step ? stepIndex : 0}
                onSelect={selectStep}
                className="flex min-w-0 flex-col gap-3 [&_button]:w-full"
                items={copy.day.map((item, index) => ({
                  key: String(index),
                  label: (
                    <span className="flex items-baseline gap-3">
                      <span className="font-serif text-2xl leading-none tabular-nums">{index + 1}</span>
                      <span>{item.title}</span>
                    </span>
                  ),
                }))}
              />
              {step ? (
                <div
                  id="day-panel"
                  role="tabpanel"
                  aria-labelledby={`day-tab-${stepIndex}`}
                  tabIndex={0}
                  className="min-w-0 border-t border-border pt-5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
                >
                  <SwapText swapKey={`${season}-${stepIndex}`} travel={72} className="min-w-0">
                    <h3 className="text-3xl leading-snug">{step.title}</h3>
                    <p className="mt-4 max-w-[62ch] text-lg leading-relaxed">{step.text}</p>
                  </SwapText>
                </div>
              ) : null}
            </div>
          </Rise>
        </section>

        <section aria-label="Вода и тело">
          <Rise className="mx-auto grid w-full max-w-6xl items-stretch gap-6 px-5 pb-20 sm:px-8 lg:grid-cols-[1.45fr_0.8fr] lg:pb-28">
          <SeasonSlide season={season} delay={0.08} className="min-w-0">
            <FactCard
              title={copy.feedTitle}
              body={copy.feedBody}
              footer={copy.feedFooter}
              action={
                <Button
                  type="button"
                  variant="outline"
                  className="h-12 px-4 text-base motion-safe:hover:-translate-y-1"
                  onClick={() => showStep(2)}
                >
                  Показать корм в дне
                </Button>
              }
            />
          </SeasonSlide>
          <SeasonSlide season={season} delay={0.2} className="min-w-0">
            <FactCard
              size="sm"
              title={copy.bodyTitle}
              body={copy.bodyBody}
              footer={copy.bodyFooter}
              action={
                <Button
                  type="button"
                  variant="outline"
                  className="h-12 whitespace-normal px-4 text-base motion-safe:hover:-translate-y-1"
                  onClick={() => showFact(2)}
                >
                  Показать заботу сезона
                </Button>
              }
            />
          </SeasonSlide>
          </Rise>
        </section>

        <section className="border-y border-border bg-accent text-accent-foreground" aria-labelledby="steady-title">
          <Rise className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
            <EnterHeading
              season={season}
              level="h2"
              id="steady-title"
              className="max-w-[20ch] scroll-mt-28 text-4xl leading-tight"
            >
              {copy.steadyTitle}
            </EnterHeading>
            <SeasonSlide season={season} delay={0.1} className="min-w-0">
              <p className="mt-5 max-w-[66ch] text-lg leading-relaxed">{copy.steadyBody}</p>
            </SeasonSlide>
            <motion.div
              key={season}
              className="mt-8 flex flex-wrap gap-3"
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { delayChildren: reduceMotion ? 0 : stagger(0.12) } },
              }}
            >
              <motion.div
                variants={
                  reduceMotion
                    ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
                    : {
                        hidden: { opacity: 0, y: 28 },
                        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
                      }
                }
              >
                <Button
                  type="button"
                  variant={season === "winter" ? "default" : "outline"}
                  aria-pressed={season === "winter"}
                  className="h-12 px-5 text-base motion-safe:hover:-translate-y-1"
                  onClick={() => selectSeason("winter")}
                >
                  Показать зиму
                </Button>
              </motion.div>
              <motion.div
                variants={
                  reduceMotion
                    ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
                    : {
                        hidden: { opacity: 0, y: 28 },
                        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
                      }
                }
              >
                <Button
                  type="button"
                  variant={season === "summer" ? "default" : "outline"}
                  aria-pressed={season === "summer"}
                  className="h-12 px-5 text-base motion-safe:hover:-translate-y-1"
                  onClick={() => selectSeason("summer")}
                >
                  Показать лето
                </Button>
              </motion.div>
            </motion.div>
          </Rise>
        </section>

        <section id="questions" className="scroll-mt-28">
          <Rise className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
          <h2 className="text-4xl leading-tight">Зима и лето рядом</h2>
          <SeasonSlide season={season} delay={0.1} className="min-w-0">
            <p className="mt-5 max-w-[66ch] text-lg leading-relaxed">{copy.questionLead}</p>
          </SeasonSlide>
          <Accordion
            className="mt-8 max-w-[66ch]"
            multiple
            value={openQuestions}
            onValueChange={onQuestionsChange}
          >
            <AccordionItem value="winter">
              <AccordionTrigger className="py-4 font-serif text-xl leading-snug hover:bg-muted hover:no-underline motion-safe:hover:translate-x-1.5 motion-reduce:transform-none">
                Как моржи проводят зиму?
              </AccordionTrigger>
              <AccordionContent>
                <p className="max-w-[62ch] text-base leading-relaxed">{seasonAnswers.winter}</p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="summer">
              <AccordionTrigger className="py-4 font-serif text-xl leading-snug hover:bg-muted hover:no-underline motion-safe:hover:translate-x-1.5 motion-reduce:transform-none">
                Как моржи проводят лето?
              </AccordionTrigger>
              <AccordionContent>
                <p className="max-w-[62ch] text-base leading-relaxed">{seasonAnswers.summer}</p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          </Rise>
        </section>
      </main>
      <footer className="border-t border-border">
        <Rise className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8">
          <nav aria-label="На этой странице" className="flex flex-wrap gap-x-6 gap-y-3">
            <a
              href={`?season=winter&panel=winter&fact=${factIndex}&step=${stepIndex}#season-story`}
              onClick={(event) => onSeasonLinkClick(event, "winter")}
              className={linkClass}
            >
              Зима
            </a>
            <a
              href={`?season=summer&panel=summer&fact=${factIndex}&step=${stepIndex}#season-story`}
              onClick={(event) => onSeasonLinkClick(event, "summer")}
              className={linkClass}
            >
              Лето
            </a>
            <a href="#facts" className={linkClass}>
              Условия
            </a>
            <a href="#day" className={linkClass}>
              День
            </a>
            <a href="#questions" className={linkClass}>
              Вопросы
            </a>
          </nav>
          <SeasonSlide season={season} delay={0.08} className="min-w-0">
            <p className="max-w-[66ch] leading-relaxed">{copy.footerLine}</p>
          </SeasonSlide>
        </Rise>
      </footer>
    </MotionConfig>
  )
}
