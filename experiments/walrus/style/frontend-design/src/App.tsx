import { useLayoutEffect, useState, type KeyboardEvent, type ReactNode } from "react"
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react"
import { FloatingNav } from "@/components/ui/floating-navbar"
import { Spotlight } from "@/components/ui/spotlight"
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
import { cn } from "@/lib/utils"
import { prey, questions, seasons, type SeasonId } from "@/seasons"

const navItems = [
  { name: "Год", link: "#year" },
  { name: "День", link: "#day" },
  { name: "Корм", link: "#food" },
  { name: "Вопросы", link: "#questions" },
]

const sceneEase = "easeOut" as const

const floes = [
  { top: "6%", left: "2%", size: "h-40 w-56", delay: "0s", duration: "6s" },
  { top: "18%", left: "58%", size: "h-52 w-72", delay: "-2.2s", duration: "8s" },
  { top: "46%", left: "12%", size: "h-28 w-44", delay: "-4s", duration: "5.2s" },
  { top: "58%", left: "68%", size: "h-36 w-52", delay: "-1.4s", duration: "7.4s" },
  { top: "30%", left: "34%", size: "h-24 w-36", delay: "-3.1s", duration: "4.6s" },
  { top: "70%", left: "40%", size: "h-32 w-60", delay: "-5s", duration: "9s" },
]

function DriftField({ className }: { className?: string }) {
  const reduce = useReducedMotion() === true
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 160])

  return (
    <motion.div
      aria-hidden
      className={className}
      style={reduce ? undefined : { y }}
    >
      {floes.map((floe) => (
        <div
          key={`${floe.top}-${floe.left}`}
          className={cn("floe-slide absolute", floe.size)}
          style={{
            top: floe.top,
            left: floe.left,
            animationDelay: floe.delay,
            animationDuration: floe.duration,
          }}
        >
          <div
            className="floe-bob h-full w-full rounded-[42%_58%_46%_54%] bg-primary/35"
            style={{ animationDelay: floe.delay }}
          />
        </div>
      ))}
      <div className="convoy absolute top-[22%] -left-[10%] flex w-[180%] gap-6">
        {Array.from({ length: 9 }, (_, index) => (
          <div
            key={index}
            className="floe-bob h-20 w-36 shrink-0 rounded-[46%_54%_50%_50%] bg-primary/40"
            style={{ animationDelay: `${index * -0.45}s` }}
          />
        ))}
      </div>
    </motion.div>
  )
}

function Convoy({ reverse = false }: { reverse?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none overflow-hidden py-6">
      <div className={cn("flex w-[180%] gap-5", reverse ? "convoy-back" : "convoy")}>
        {Array.from({ length: 8 }, (_, index) => (
          <div
            key={index}
            className="floe-bob h-14 w-28 shrink-0 rounded-[44%] bg-primary/30"
            style={{ animationDelay: `${index * -0.35}s` }}
          />
        ))}
      </div>
    </div>
  )
}

function SlideBlock({
  motionKey,
  from = 36,
  children,
}: {
  motionKey: string
  from?: number
  children: ReactNode
}) {
  const reduce = useReducedMotion() === true
  return (
    <AnimatePresence mode="popLayout">
      <motion.div
        key={motionKey}
        initial={reduce ? { opacity: 0 } : { opacity: 0, x: from }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, x: from > 0 ? -28 : 28 }}
        transition={{ duration: reduce ? 0.01 : 0.42, ease: sceneEase }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  const [season, setSeason] = useState<SeasonId>("winter")
  const [day, setDay] = useState(0)
  const [place, setPlace] = useState(0)
  const [food, setFood] = useState(0)
  const reduce = useReducedMotion() === true
  const story = seasons[season]
  const tabId = season === "winter" ? "tab-winter" : "tab-summer"
  const selectedDay = story.days[day]
  const selectedPlace = story.places[place]
  const selectedPrey = prey[food]

  useLayoutEffect(() => {
    document.documentElement.dataset.season = season
  }, [season])

  function selectSeason(next: SeasonId) {
    setSeason(next)
    setDay(0)
    setPlace(0)
  }

  function choose(next: SeasonId) {
    selectSeason(next)
    document.getElementById("year")?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
    })
  }

  function onTabKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return
    event.preventDefault()
    const next: SeasonId = season === "winter" ? "summer" : "winter"
    selectSeason(next)
    document.getElementById(next === "winter" ? "tab-winter" : "tab-summer")?.focus()
  }

  return (
    <MotionConfig reducedMotion="user">
      <FloatingNav navItems={navItems} />
      <main className="overflow-x-hidden">
        <p className="sr-only" aria-live="polite">
          {season === "winter" ? "Показана зима" : "Показано лето"}
        </p>

        <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
          <Spotlight
            className="-top-32 left-0 md:-top-16 md:left-16"
            fill={story.spotlight}
          />
          <DriftField className="pointer-events-none absolute inset-0" />
          <div
            aria-hidden
            className="season-drift pointer-events-none absolute top-24 -left-[12%] h-8 w-[140%] rounded-full"
          />
          <div
            aria-hidden
            className="season-drift season-drift-late pointer-events-none absolute top-40 -left-[8%] h-4 w-[130%] rounded-full"
          />
          <div key={season} aria-hidden className="pointer-events-none absolute inset-x-0 top-[38%] overflow-hidden">
            <div className="rush-row flex w-[160%] gap-5">
              {Array.from({ length: 7 }, (_, index) => (
                <div
                  key={index}
                  className="h-24 w-40 shrink-0 rounded-[48%] bg-primary/45"
                />
              ))}
            </div>
          </div>
          <AnimatePresence mode="popLayout">
            <motion.div
              key={`tide-${season}`}
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-primary/25"
              initial={
                reduce
                  ? { opacity: 0 }
                  : { opacity: 0, x: season === "summer" ? "80%" : "-80%" }
              }
              animate={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: season === "summer" ? "-40%" : "40%" }}
              transition={{ duration: reduce ? 0.01 : 0.85, ease: sceneEase }}
            />
          </AnimatePresence>

          <div className="relative z-10 mx-auto w-full max-w-5xl px-5 pt-28 pb-16 sm:px-8">
            <AnimatePresence mode="popLayout">
              <motion.h1
                key={story.title}
                className="max-w-[16ch] text-4xl leading-[1.05] font-medium sm:text-6xl"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -20 }}
                transition={{ duration: reduce ? 0.01 : 0.35, ease: sceneEase }}
              >
                {story.title.split(" ").map((word, index, all) => (
                  <span key={`${story.id}-${word}-${index}`}>
                    <motion.span
                      className="inline-block"
                      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 36 }}
                      animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                      transition={{
                        duration: reduce ? 0.01 : 0.45,
                        delay: reduce ? 0 : index * 0.07,
                        ease: sceneEase,
                      }}
                    >
                      {word}
                    </motion.span>
                    {index < all.length - 1 ? " " : null}
                  </span>
                ))}
              </motion.h1>
            </AnimatePresence>
            <AnimatePresence mode="popLayout">
              <motion.p
                key={story.lead}
                className="mt-6 max-w-[65ch] text-lg leading-[1.65]"
                initial={reduce ? { opacity: 0 } : { opacity: 0, x: season === "summer" ? 48 : -48 }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: season === "summer" ? -32 : 32 }}
                transition={{ duration: reduce ? 0.01 : 0.5, delay: reduce ? 0 : 0.12, ease: sceneEase }}
              >
                {story.lead}
              </motion.p>
            </AnimatePresence>

            <div
              role="tablist"
              aria-label="Сезон"
              className="mt-8 flex flex-col gap-3 sm:flex-row"
              onKeyDown={onTabKey}
            >
              <SeasonTab
                id="tab-winter"
                label="Зима"
                active={season === "winter"}
                reduce={reduce}
                onSelect={() => selectSeason("winter")}
              />
              <SeasonTab
                id="tab-summer"
                label="Лето"
                active={season === "summer"}
                reduce={reduce}
                onSelect={() => selectSeason("summer")}
              />
            </div>
          </div>
        </section>

        <div id="season-panel" role="tabpanel" aria-labelledby={tabId}>
          <AnimatePresence mode="popLayout">
          <motion.div
            key={season}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 56 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -40 }}
            transition={{ duration: reduce ? 0.01 : 0.55, ease: sceneEase }}
          >
          <section id="year" className="mx-auto w-full max-w-5xl px-5 py-16 sm:px-8 md:py-24">
            <Card>
              <CardHeader>
                <CardTitle>
                  <h2 className="text-3xl leading-tight font-medium">
                    Год между двумя морями
                  </h2>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <SeasonHalf
                    active={season === "winter"}
                    title="Зима"
                    text="Берингово море. Сон на паковом льду, корм под кромкой, спаривание у разводий."
                    reduce={reduce}
                    onChoose={() => selectSeason("winter")}
                  />
                  <SeasonHalf
                    active={season === "summer"}
                    title="Лето"
                    text="Чукотское море. Пока есть лёд — на льду. Потом большие береговые залежки и походы к банкам."
                    reduce={reduce}
                    onChoose={() => selectSeason("summer")}
                  />
                </div>
              </CardContent>
              <CardFooter>
                <p>
                  Тихоокеанский морж,{" "}
                  <span className="text-chart-1">Odobenus rosmarus divergens</span>
                  . Шкура цвета грецкого ореха, клыки есть у самок и у самцов.
                </p>
              </CardFooter>
            </Card>
          </section>

          <section className="mx-auto grid w-full max-w-5xl items-start gap-10 px-5 pb-8 sm:px-8 md:grid-cols-[minmax(0,1fr)_20rem]">
            <div>
              <h2 className="text-3xl leading-tight font-medium">Где они лежат</h2>
              <p className="mt-4 max-w-[65ch] text-lg leading-[1.65]">{story.placeBody}</p>
              <div role="group" aria-label="Места сезона" className="mt-6 flex flex-col gap-2">
                {story.places.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={reduce ? { opacity: 1 } : { opacity: 0, x: -40 }}
                    animate={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
                    transition={{
                      duration: reduce ? 0.01 : 0.4,
                      delay: reduce ? 0 : 0.1 + index * 0.08,
                      ease: sceneEase,
                    }}
                  >
                    <Button
                      type="button"
                      variant={place === index ? "default" : "outline"}
                      aria-pressed={place === index}
                      className="h-auto w-full justify-start px-4 py-3 text-left whitespace-normal"
                      onClick={() => setPlace(index)}
                    >
                      {item.name}
                    </Button>
                  </motion.div>
                ))}
              </div>
            </div>
            <SlideBlock motionKey={`${season}-${selectedPlace.name}`} from={48}>
              <Card>
                <CardHeader>
                  <CardTitle>
                    <h3 className="text-xl leading-snug font-medium">{selectedPlace.name}</h3>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="leading-[1.65]">{selectedPlace.detail}</p>
                </CardContent>
                <CardFooter>{story.placeFoot}</CardFooter>
              </Card>
            </SlideBlock>
          </section>

          <section id="day" className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8 md:py-20">
            <Convoy />
            <h2 className="text-3xl leading-tight font-medium">Как проходит день</h2>
            <div className="mt-8 grid items-start gap-6 md:grid-cols-[16rem_minmax(0,1fr)]">
              <div role="group" aria-label="Части дня" className="flex flex-col gap-2">
                {story.days.map((step, index) => (
                  <motion.div
                    key={step.title}
                    initial={reduce ? { opacity: 1 } : { opacity: 0, x: 40 }}
                    animate={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
                    transition={{
                      duration: reduce ? 0.01 : 0.42,
                      delay: reduce ? 0 : 0.12 + index * 0.09,
                      ease: sceneEase,
                    }}
                  >
                    <Button
                      type="button"
                      variant={day === index ? "secondary" : "ghost"}
                      aria-pressed={day === index}
                      className="h-auto w-full justify-start px-4 py-3 text-left whitespace-normal"
                      onClick={() => setDay(index)}
                    >
                      {step.title}
                    </Button>
                  </motion.div>
                ))}
              </div>
              <SlideBlock motionKey={`${season}-${selectedDay.title}`} from={-48}>
                <Card>
                  <CardHeader>
                    <CardTitle>
                      <h3 className="text-xl font-medium">{selectedDay.title}</h3>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="max-w-[65ch] text-base leading-[1.65]">{selectedDay.body}</p>
                  </CardContent>
                  {selectedDay.foot ? <CardFooter>{selectedDay.foot}</CardFooter> : null}
                </Card>
              </SlideBlock>
            </div>
          </section>

          <section className="mx-auto w-full max-w-5xl px-5 pb-16 sm:px-8">
            <SlideBlock motionKey={story.bodyTitle} from={64}>
              <Card className="bg-accent text-accent-foreground">
                <CardHeader>
                  <CardTitle>
                    <h2 className="text-3xl leading-tight font-medium">{story.bodyTitle}</h2>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="max-w-[65ch] text-lg leading-[1.65]">{story.bodyText}</p>
                </CardContent>
                <CardFooter>{story.bodyFoot}</CardFooter>
              </Card>
            </SlideBlock>
          </section>
          </motion.div>
          </AnimatePresence>
        </div>

        <motion.section
          id="food"
          className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-8 md:py-12"
          initial={reduce ? { opacity: 1 } : { opacity: 0, y: 48 }}
          whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: reduce ? 0.01 : 0.55, ease: sceneEase }}
        >
          <Convoy reverse />
          <h2 className="max-w-[18ch] text-3xl leading-tight font-medium">
            Корм остаётся на дне
          </h2>
          <p className="mt-4 max-w-[65ch] text-lg leading-[1.65]">
            И зимой, и летом морж ест донных беспозвоночных. Нажмите название, чтобы увидеть, как он его берёт.
          </p>
          <div role="group" aria-label="Корм" className="mt-6 flex flex-wrap gap-2">
            {prey.map((item, index) => (
              <Button
                key={item.name}
                type="button"
                variant={food === index ? "default" : "outline"}
                aria-pressed={food === index}
                className="h-11 px-4 text-base"
                onClick={() => setFood(index)}
              >
                {item.name}
              </Button>
            ))}
          </div>
          <SlideBlock motionKey={selectedPrey.name} from={32}>
            <p className="mt-5 max-w-[65ch] text-lg leading-[1.65]">{selectedPrey.detail}</p>
          </SlideBlock>
        </motion.section>

        <motion.section
          id="questions"
          className="relative mx-auto w-full max-w-5xl overflow-hidden px-5 py-16 sm:px-8 md:py-24"
          initial={reduce ? { opacity: 1 } : { opacity: 0, x: -36 }}
          whileInView={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reduce ? 0.01 : 0.55, ease: sceneEase }}
        >
          <div
            aria-hidden
            className="floe-slide pointer-events-none absolute top-10 -left-8 h-16 w-48 rounded-[50%] bg-primary/25"
          />
          <h2 className="text-3xl leading-tight font-medium">Вопросы о двух сезонах</h2>
          <Accordion defaultValue={["shore"]} className="mt-8 max-w-[65ch]">
            {questions.map((item) => (
              <AccordionItem key={item.value} value={item.value}>
                <AccordionTrigger className="font-sans text-base">
                  {item.ask}
                </AccordionTrigger>
                <AccordionContent>
                  <p className="max-w-[65ch] font-serif text-base leading-[1.65] text-foreground">
                    {item.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.section>

        <motion.footer
          className="mx-auto flex w-full max-w-5xl flex-wrap items-center gap-x-8 gap-y-3 border-t border-border px-5 py-10 sm:px-8"
          initial={reduce ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: reduce ? 0.01 : 0.45, ease: sceneEase }}
        >
          <Button
            type="button"
            variant="link"
            className="h-auto px-0 text-base"
            onClick={() => choose("winter")}
          >
            Зима
          </Button>
          <Button
            type="button"
            variant="link"
            className="h-auto px-0 text-base"
            onClick={() => choose("summer")}
          >
            Лето
          </Button>
          <a
            href="#day"
            className="font-sans text-base text-foreground underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            День
          </a>
          <a
            href="#questions"
            className="font-sans text-base text-foreground underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            Вопросы
          </a>
        </motion.footer>
      </main>
    </MotionConfig>
  )
}

function SeasonTab({
  id,
  label,
  active,
  reduce,
  onSelect,
}: {
  id: string
  label: string
  active: boolean
  reduce: boolean
  onSelect: () => void
}) {
  return (
    <Button
      id={id}
      type="button"
      role="tab"
      size="lg"
      variant="outline"
      aria-selected={active}
      aria-controls="season-panel"
      tabIndex={active ? 0 : -1}
      className={cn(
        "relative h-12 overflow-hidden px-5 text-base sm:min-w-36",
        active && "text-primary-foreground hover:bg-transparent hover:text-primary-foreground",
      )}
      onClick={onSelect}
    >
      {active && !reduce ? (
        <motion.span
          layoutId="tab-pill"
          className="absolute inset-0 bg-primary"
          transition={{ type: "tween", duration: 0.4, ease: sceneEase }}
        />
      ) : null}
      {active && reduce ? <span className="absolute inset-0 bg-primary" /> : null}
      <span className="relative">{label}</span>
    </Button>
  )
}

function SeasonHalf({
  active,
  title,
  text,
  reduce,
  onChoose,
}: {
  active: boolean
  title: string
  text: string
  reduce: boolean
  onChoose: () => void
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      aria-pressed={active}
      onClick={onChoose}
      className={cn(
        "relative h-auto w-full justify-start overflow-hidden rounded-2xl px-5 py-5 text-left whitespace-normal",
        active && "hover:bg-transparent",
      )}
    >
      {active && !reduce ? (
        <motion.div
          layoutId="season-wash"
          className="absolute inset-0 bg-secondary"
          transition={{ type: "tween", duration: 0.45, ease: sceneEase }}
        />
      ) : null}
      {active && reduce ? <span className="absolute inset-0 bg-secondary" /> : null}
      <span className="relative block">
        <span className="block text-2xl font-medium">{title}</span>
        <span className="mt-3 block max-w-[36ch] font-serif text-base leading-[1.65] font-normal">
          {text}
        </span>
      </span>
    </Button>
  )
}
