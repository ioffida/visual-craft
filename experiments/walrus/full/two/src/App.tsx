import { useEffect, useRef, useState } from "react"
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Transition,
} from "motion/react"
import StatusMark, { type StatusMarkStatus } from "@/components/StatusMark"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { FloatingNav } from "@/components/ui/floating-navbar"
import {
  questions,
  seasons,
  steadyCards,
  yearCards,
  type SeasonCard,
  type SeasonId,
  type SeasonStory,
} from "@/seasons"

const reveal: Transition = { duration: 0.28, ease: "easeOut" }

const navItems = [
  { name: "Зима", link: "#winter" },
  { name: "Лето", link: "#summer" },
  { name: "Год", link: "#year" },
  { name: "Вопросы", link: "#questions" },
]

const yearSeason: (SeasonId | null)[] = ["winter", null, "summer", null]

function readSeason(): SeasonId {
  return window.location.hash === "#summer" ? "summer" : "winter"
}

export default function App() {
  const reduce = useReducedMotion() === true
  const [season, setSeason] = useState<SeasonId>(readSeason)
  const [yearIndex, setYearIndex] = useState(0)
  const [steadyIndex, setSteadyIndex] = useState(0)

  useEffect(() => {
    const onHash = () => {
      const hash = window.location.hash
      if (hash === "#winter" || hash === "#summer") {
        const next = hash === "#summer" ? "summer" : "winter"
        setSeason(next)
        setYearIndex(next === "summer" ? 2 : 0)
      }
    }
    window.addEventListener("hashchange", onHash)
    return () => window.removeEventListener("hashchange", onHash)
  }, [])

  function choose(next: SeasonId) {
    setSeason(next)
    setYearIndex(next === "summer" ? 2 : 0)
    const url = new URL(window.location.href)
    url.hash = next
    window.history.replaceState(null, "", url)
  }

  const story = seasons[season]

  return (
    <div className="min-h-svh bg-background text-foreground">
      <FloatingNav navItems={navItems} />
      <SeasonTabs season={season} onChoose={choose} reduce={reduce} />
      <main>
        <Hero story={story} reduce={reduce} />
        <Steady index={steadyIndex} onPick={setSteadyIndex} reduce={reduce} />
        <Year
          index={yearIndex}
          reduce={reduce}
          onPick={(index) => {
            setYearIndex(index)
            const linked = yearSeason[index]
            if (linked) choose(linked)
          }}
        />
        <Questions />
      </main>
      <SiteFooter onChoose={choose} />
    </div>
  )
}

function SeasonTabs({
  season,
  onChoose,
  reduce,
}: {
  season: SeasonId
  onChoose: (next: SeasonId) => void
  reduce: boolean
}) {
  const [mark, setMark] = useState<StatusMarkStatus>("pending")
  const seen = useRef(false)

  useEffect(() => {
    if (!seen.current) {
      seen.current = true
      return
    }
    setMark("running")
    const timer = window.setTimeout(() => setMark("done"), reduce ? 40 : 280)
    return () => window.clearTimeout(timer)
  }, [season, reduce])

  return (
    <div className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-6 py-3">
        <div role="tablist" aria-label="Сезон" className="flex gap-2">
          {(Object.keys(seasons) as SeasonId[]).map((id) => {
            const selected = season === id
            return (
              <button
                key={id}
                id={id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="season-panel"
                data-press
                onClick={() => onChoose(id)}
                className={`relative min-h-11 min-w-24 rounded-full px-5 py-2 text-sm font-medium transition-transform duration-200 ease-out focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.97] ${
                  selected
                    ? "text-primary-foreground"
                    : "bg-card text-muted-foreground ring-1 ring-foreground/10 hover:bg-muted hover:text-foreground"
                }`}
              >
                {selected && !reduce ? (
                  <motion.span
                    layoutId="season-tab"
                    className="absolute inset-0 rounded-full bg-primary"
                    transition={reveal}
                  />
                ) : null}
                {selected && reduce ? (
                  <span className="absolute inset-0 rounded-full bg-primary" />
                ) : null}
                <span className="relative">{seasons[id].tab}</span>
              </button>
            )
          })}
        </div>
        <p className="sr-only" aria-live="polite">
          Сейчас на экране: {seasons[season].tab}
        </p>
        <StatusMark
          status={mark}
          label={`Сейчас на экране: ${seasons[season].tab}`}
          strike={false}
          size={22}
          fontSize={12}
          color="var(--primary)"
          doneColor="var(--primary)"
        />
      </div>
    </div>
  )
}

function Hero({ story, reduce }: { story: SeasonStory; reduce: boolean }) {
  return (
    <section id="seasons" className="relative overflow-hidden border-b border-border">
      <SeasonField season={story.id} reduce={reduce} />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6 py-16">
        <div className="max-w-3xl">
          <p className="font-mono text-xs tracking-wide text-primary">Год на шельфе</p>
          <h1 className="mt-3 font-serif text-4xl leading-tight text-balance sm:text-6xl">
            {["Как", "моржи", "проводят", "зиму", "и", "лето"].map((word, index) => (
              <motion.span
                key={word}
                className="mr-[0.25em] inline-block"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28 }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                transition={{ ...reveal, delay: reduce ? 0 : index * 0.05 }}
              >
                {word}
              </motion.span>
            ))}
          </h1>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={story.id}
            id="season-panel"
            role="tabpanel"
            aria-labelledby={story.id}
            initial={
              reduce
                ? { opacity: 0 }
                : { opacity: 0, x: story.id === "summer" ? 88 : -88, y: 28 }
            }
            animate={reduce ? { opacity: 1 } : { opacity: 1, x: 0, y: 0 }}
            exit={
              reduce
                ? { opacity: 0 }
                : { opacity: 0, x: story.id === "summer" ? 72 : -72, y: -20 }
            }
            transition={reveal}
            className="flex flex-col gap-12"
          >
            <SeasonBody story={story} reduce={reduce} />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

function SeasonBody({ story, reduce }: { story: SeasonStory; reduce: boolean }) {
  const [cardIndex, setCardIndex] = useState(0)
  const [beatIndex, setBeatIndex] = useState(0)
  const [placeIndex, setPlaceIndex] = useState(0)

  return (
    <>
      <motion.div
        className="max-w-3xl"
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
        transition={reveal}
      >
        <p className="font-mono text-xs tracking-wide text-primary">{story.kicker}</p>
        <h2 className="mt-2 font-serif text-3xl text-balance sm:text-4xl">{story.title}</h2>
        <motion.div
          className="mt-4 h-px origin-left bg-primary/60"
          initial={reduce ? { opacity: 0 } : { opacity: 0, scaleX: 0 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, scaleX: 1 }}
          transition={reveal}
        />
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">{story.lede}</p>
      </motion.div>
      <Picker
        label="Сюжеты сезона"
        hint="Нажмите название — карточка ниже сменится."
        items={story.cards}
        index={cardIndex}
        onPick={setCardIndex}
        footer={story.tab}
        reduce={reduce}
      />
      <Picker
        label="Круг дня"
        hint="Четыре шага. Клик показывает один из них."
        items={story.beats}
        index={beatIndex}
        onPick={setBeatIndex}
        footer={story.tab}
        reduce={reduce}
      />
      <Picker
        label="Где они в этом сезоне"
        hint="Три места. Клик меняет описание."
        items={story.places}
        index={placeIndex}
        onPick={setPlaceIndex}
        footer={story.tab}
        reduce={reduce}
      />
    </>
  )
}

function Steady({
  index,
  onPick,
  reduce,
}: {
  index: number
  onPick: (index: number) => void
  reduce: boolean
}) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <Picker
        label="Что не меняется"
        hint="Зима и лето делят эти четыре опоры. Нажмите одну."
        items={steadyCards}
        index={index}
        onPick={onPick}
        footer="Оба сезона"
        reduce={reduce}
      />
    </section>
  )
}

function Year({
  index,
  onPick,
  reduce,
}: {
  index: number
  onPick: (index: number) => void
  reduce: boolean
}) {
  return (
    <section id="year" className="scroll-mt-24 border-t border-border bg-muted/40">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <Picker
          label="Год целиком"
          hint="Зима и лето в этом ряду заодно переключают вкладки наверху."
          items={yearCards}
          index={index}
          onPick={onPick}
          footer="Круг года"
          reduce={reduce}
        />
      </div>
    </section>
  )
}

function Questions() {
  return (
    <section id="questions" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <h2 className="font-serif text-3xl sm:text-4xl">Вопросы о двух сезонах</h2>
          <p className="mt-3 text-muted-foreground">
            Нажмите вопрос — откроется ответ. Можно держать открытыми несколько.
          </p>
        </div>
        <Accordion defaultValue={["winter-where"]} multiple>
          {questions.map((item) => (
            <AccordionItem key={item.value} value={item.value}>
              <AccordionTrigger>{item.title}</AccordionTrigger>
              <AccordionContent>
                <p>{item.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

function SiteFooter({ onChoose }: { onChoose: (next: SeasonId) => void }) {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          Зимний лёд и летний берег одного года.
        </p>
        <nav aria-label="Разделы страницы" className="flex flex-wrap gap-2">
          <button
            type="button"
            data-press
            onClick={() => onChoose("winter")}
            className="rounded-full px-4 py-2 text-sm transition-transform duration-200 ease-out hover:bg-muted active:scale-[0.97]"
          >
            Зима
          </button>
          <button
            type="button"
            data-press
            onClick={() => onChoose("summer")}
            className="rounded-full px-4 py-2 text-sm transition-transform duration-200 ease-out hover:bg-muted active:scale-[0.97]"
          >
            Лето
          </button>
          <a
            href="#year"
            data-press
            className="rounded-full px-4 py-2 text-sm transition-transform duration-200 ease-out hover:bg-muted active:scale-[0.97]"
          >
            Год
          </a>
          <a
            href="#questions"
            data-press
            className="rounded-full px-4 py-2 text-sm transition-transform duration-200 ease-out hover:bg-muted active:scale-[0.97]"
          >
            Вопросы
          </a>
        </nav>
      </div>
    </footer>
  )
}

function Picker({
  label,
  hint,
  items,
  index,
  onPick,
  footer,
  reduce,
}: {
  label: string
  hint: string
  items: SeasonCard[]
  index: number
  onPick: (index: number) => void
  footer: string
  reduce: boolean
}) {
  const item = items[index] ?? items[0]
  const previous = useRef(index)
  const direction = index >= previous.current ? 1 : -1
  useEffect(() => {
    previous.current = index
  }, [index])

  return (
    <div>
      <h3 className="font-serif text-2xl text-balance sm:text-3xl">{label}</h3>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{hint}</p>
      <div role="group" aria-label={label} className="mt-5 flex flex-wrap gap-2">
        {items.map((entry, entryIndex) => {
          const selected = entry.title === item.title && entryIndex === index
          return (
            <motion.button
              key={entry.title}
              type="button"
              aria-pressed={selected}
              data-press
              onClick={() => onPick(entryIndex)}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.94 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              transition={{ ...reveal, delay: reduce ? 0 : entryIndex * 0.045 }}
              className={`relative rounded-full px-4 py-2 text-left text-sm font-medium transition-transform duration-200 ease-out focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.97] ${
                selected
                  ? "text-primary-foreground"
                  : "bg-card text-foreground ring-1 ring-foreground/10 hover:bg-muted"
              }`}
            >
              {selected && !reduce ? (
                <motion.span
                  layoutId={`${label}-pick`}
                  className="pointer-events-none absolute inset-0 rounded-full bg-primary"
                  transition={reveal}
                />
              ) : null}
              {selected && reduce ? (
                <span className="pointer-events-none absolute inset-0 rounded-full bg-primary" />
              ) : null}
              <span className="relative">{entry.title}</span>
            </motion.button>
          )
        })}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={`${footer}-${item.title}`}
          initial={
            reduce ? { opacity: 0 } : { opacity: 0, x: direction * 72, y: 18, scale: 0.96 }
          }
          animate={reduce ? { opacity: 1 } : { opacity: 1, x: 0, y: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, x: direction * -56, y: -12 }}
          transition={reveal}
          className="mt-4 max-w-3xl"
        >
          <Card>
            <CardHeader>
              <CardTitle>{item.title}</CardTitle>
              <CardDescription>{item.note}</CardDescription>
            </CardHeader>
            <CardContent>
              <p>{item.text}</p>
            </CardContent>
            <CardFooter>
              <p className="font-mono text-xs text-muted-foreground">{footer}</p>
            </CardFooter>
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function SeasonField({
  season,
  reduce,
}: {
  season: SeasonId
  reduce: boolean
}) {
  const winter = season === "winter"
  const motes = Array.from({ length: winter ? 22 : 12 }, (_, index) => ({
    left: `${(index * (winter ? 4.6 : 8.2) + (index % 3) * 2) % 100}%`,
    size: winter ? 7 + (index % 5) * 4 : 16 + (index % 4) * 10,
    duration: 6 + (index % 7),
    delay: (index % 8) * 0.35,
    drift: (index % 2 === 0 ? 1 : -1) * (24 + (index % 4) * 14),
  }))

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <motion.div
        className={
          winter ? "absolute inset-0 bg-primary/15" : "absolute inset-0 bg-accent"
        }
        initial={{ opacity: 0.4 }}
        animate={reduce ? { opacity: winter ? 0.55 : 0.75 } : { opacity: winter ? [0.35, 0.75, 0.35] : [0.45, 0.9, 0.45] }}
        transition={
          reduce
            ? { duration: 0.28, ease: "easeOut" }
            : { duration: winter ? 7 : 5, repeat: Infinity, ease: "easeOut" }
        }
      />
      {reduce
        ? null
        : motes.map((mote, index) => (
            <motion.span
              key={`${season}-${index}`}
              className={
                winter
                  ? "absolute top-0 rounded-full bg-primary/50"
                  : "absolute rounded-full bg-primary/25"
              }
              style={{
                left: mote.left,
                top: winter ? "-4%" : `${12 + (mote.delay % 1) * 40}%`,
                width: mote.size,
                height: mote.size,
              }}
              animate={
                winter
                  ? { y: [0, 280, 640], x: [0, mote.drift, 0], opacity: [0, 0.9, 0] }
                  : { x: [0, mote.drift, mote.drift * -0.6, 0], y: [0, -36, 24, 0], opacity: [0.25, 0.85, 0.25] }
              }
              transition={{
                duration: mote.duration,
                delay: mote.delay,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
          ))}
      {reduce
        ? null
        : [0, 1, 2].map((band) => (
            <motion.div
              key={band}
              className="absolute h-px w-2/5 bg-primary/50"
              style={{ top: `${18 + band * 22}%` }}
              animate={{ x: ["-30%", "160%"], opacity: [0, 0.9, 0] }}
              transition={{
                duration: 4.5 + band,
                delay: band * 0.6,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
          ))}
      {reduce ? null : (
        <motion.div
          className="absolute -left-24 top-10 size-80 rounded-full bg-primary/20 blur-3xl"
          animate={{ x: [0, 220, 40], y: [0, 80, 0], opacity: [0.35, 0.8, 0.35] }}
          transition={{ duration: winter ? 11 : 8, repeat: Infinity, ease: "easeOut" }}
        />
      )}
    </div>
  )
}
