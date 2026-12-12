import { useEffect, useState, type KeyboardEvent, type ReactNode } from "react"
import { motion, useReducedMotion } from "motion/react"
import { Particles } from "@/components/ui/particles"
import { Spotlight } from "@/components/ui/spotlight"
import { FloatingNav } from "@/components/ui/floating-navbar"
import {
  Card,
  CardContent,
  CardDescription,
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
import { Button } from "@/components/ui/button"

type Season = "winter" | "summer"

type StoryCard = {
  title: string
  description: string
  body: string
  footer: string
}

type DayStep = {
  mark: string
  title: string
  body: string
}

type ClickNote = {
  label: string
  title: string
  body: string
}

type SeasonStory = {
  kicker: string
  title: string
  lead: string
  status: string
  glow: string
  cards: StoryCard[]
  day: DayStep[]
  facts: ClickNote[]
  notes: ClickNote[]
  placeTitle: string
  placeBody: string
  herdTitle: string
  herdBody: string
  dots: ReadonlyArray<readonly [number, number]>
}

const winterDots = [
  [16, 46],
  [28, 30],
  [40, 52],
  [54, 34],
  [66, 58],
  [34, 68],
  [74, 42],
] as const

const summerDots = Array.from({ length: 5 }, (_, row) =>
  Array.from({ length: 6 }, (_, col) => [14 + col * 13, 18 + row * 15] as const),
)
  .flat()
  .filter((_, index) => index % 7 !== 0)

const stories: Record<Season, SeasonStory> = {
  winter: {
    kicker: "Лёд ещё держит шельф",
    title: "Зима проходит на льду",
    lead: "Льдина — место отдыха между нырками. Морж кормится на дне шельфа и снова поднимается на дрейфующий лёд, часто рядом со своим телёнком.",
    status: "Сейчас открыта зима: лёд, нырки и телёнок.",
    glow: "oklch(0.62 0.19 260)",
    cards: [
      {
        title: "Плот изо льда",
        description: "Платформа для сна",
        body: "Между кормёжками морж забирается на льдину. Клыки цепляются за кромку, и тело остаётся над водой, пока стая дрейфует над богатым дном.",
        footer: "Отдых",
      },
      {
        title: "Стол на дне",
        description: "Корм под водой",
        body: "На дне шельфа лежат моллюски, черви и другая мелкая живность. Усы ищут добычу в темноте и в мути, а рот втягивает мягкое тело из раковины.",
        footer: "Кормление",
      },
      {
        title: "Рядом с телёнком",
        description: "Семья на одной льдине",
        body: "Самка держит детёныша при себе. Молоко жирное, а толстый слой сала у взрослых не даёт ледяной воде забрать тепло.",
        footer: "Семья",
      },
    ],
    day: [
      {
        mark: "Ночь",
        title: "Сон у кромки",
        body: "Тело прижато к соседям. Море шумит у края льдины, и стая медленно уходит вместе со льдом.",
      },
      {
        mark: "Утро",
        title: "Первый нырок",
        body: "Несколько минут у дна, потом вдох у полыньи. Глаза здесь почти ни при чём: дорогу к корму показывают усы.",
      },
      {
        mark: "День",
        title: "Ещё несколько погружений",
        body: "Раковины остаются на грунте. Морж возвращается за новой порцией и снова ложится на лёд.",
      },
      {
        mark: "Вечер",
        title: "Телёнок рядом",
        body: "Самка и детёныш держатся вместе. Льдина несёт их дальше вдоль шельфа.",
      },
    ],
    facts: [
      {
        label: "Клыки",
        title: "Крючья для льда",
        body: "Клыками морж цепляется за кромку и вытаскивает тело из воды на льдину.",
      },
      {
        label: "Усы",
        title: "Поиск в темноте",
        body: "Усы водят по грунту и находят моллюсков там, где глаз уже ничего не видит.",
      },
      {
        label: "Сало",
        title: "Тепло под кожей",
        body: "Толстый слой сала не даёт ледяной воде забрать тепло между всплытиями.",
      },
      {
        label: "Телёнок",
        title: "Рядом с самкой",
        body: "Детёныш держится у матери, пьёт жирное молоко и отдыхает на той же льдине.",
      },
    ],
    notes: [
      {
        label: "На льду",
        title: "Редкая группа",
        body: "Льдины расходятся, и стая не всегда лежит одним ковром.",
      },
      {
        label: "В воде",
        title: "Короткий нырок",
        body: "Между льдинами морж уходит ко дну и возвращается к той же полынье.",
      },
      {
        label: "Вместе",
        title: "Самка и детёныш",
        body: "Они не отходят далеко: телёнок всплывает следом за матерью.",
      },
    ],
    placeTitle: "Кромка морского льда",
    placeBody:
      "Зимой лёд — и постель, и путь. Пока шельф покрыт льдинами, морж спит над тем местом, где завтра снова будет кормиться.",
    herdTitle: "Редкая группа на льду",
    herdBody:
      "Льдины расходятся, и стая не всегда лежит одним ковром. Группа подвижнее, чем летняя залежка на берегу.",
    dots: winterDots,
  },
  summer: {
    kicker: "Лёд ушёл на север",
    title: "Лето проходит на берегу",
    lead: "Когда льда рядом нет, многие моржи выходят на галечные косы. Они лежат плотной залежкой, уходят кормиться в море и возвращаются остывать.",
    status: "Сейчас открыто лето: берег, жара и залежка.",
    glow: "oklch(0.78 0.12 80)",
    cards: [
      {
        title: "Коса вместо льдины",
        description: "Новая платформа",
        body: "Паковый лёд отступает, и берег занимает его место. На Аляске и Чукотке летние залежки собирают большие группы тихоокеанских моржей.",
        footer: "Место",
      },
      {
        title: "Розовая кожа",
        description: "Как тело отдаёт жар",
        body: "На солнце животному жарко. Кровь приливает к коже, и бурый морж заметно розовеет — так он сбрасывает лишнее тепло.",
        footer: "Жара",
      },
      {
        title: "Снова в воду",
        description: "Берег — не весь день",
        body: "Морж отплывает к мелководью, кормится той же донной живностью и возвращается в тесноту тел на гальке.",
        footer: "Кормление",
      },
    ],
    day: [
      {
        mark: "Утро",
        title: "Куча на гальке",
        body: "Тела лежат вплотную. Залежка ещё прохладная, и стая почти не двигается.",
      },
      {
        mark: "День",
        title: "Короткий заплыв",
        body: "Путь к кормовому пятну короче, чем зимний дрейф. Дно по-прежнему кормит моллюсками.",
      },
      {
        mark: "Жара",
        title: "Кожа светлеет",
        body: "Кровь подходит к поверхности. Розовый отлив — признак того, что телу нужно остыть.",
      },
      {
        mark: "Вечер",
        title: "Обратно на косу",
        body: "После кормления морж снова выходит на берег. К ночи ковёр тел становится ещё плотнее.",
      },
    ],
    facts: [
      {
        label: "Кожа",
        title: "Розовый отлив",
        body: "В жару кровь подходит к коже, и бурый морж заметно розовеет, отдавая тепло.",
      },
      {
        label: "Коса",
        title: "Галька вместо льда",
        body: "Когда лёд ушёл на север, спать приходится на берегу: коса становится новой платформой.",
      },
      {
        label: "Стая",
        title: "Тысячи на одной косе",
        body: "Летняя залежка собирает плотную толпу. Тела лежат теснее, чем группа на зимнем льду.",
      },
      {
        label: "Корм",
        title: "То же дно",
        body: "Меняется только путь: до моллюсков на мелководье плыть ближе, чем зимой подо льдом.",
      },
    ],
    notes: [
      {
        label: "На берегу",
        title: "Плотный ковёр",
        body: "На гальке почти нет зазоров: соседи касаются боками.",
      },
      {
        label: "В море",
        title: "Туда и обратно",
        body: "От залежки отплывают кормиться и возвращаются на ту же косу.",
      },
      {
        label: "В жару",
        title: "Крайние розовеют",
        body: "Кто лежит с краю на солнце, отдаёт тепло кожей сильнее тех, кто в тени соседа.",
      },
    ],
    placeTitle: "Береговая залежка",
    placeBody:
      "Летом платформа для сна — суша. Море остаётся кормовым, а галечная коса заменяет льдину, когда лёд ушёл слишком далеко.",
    herdTitle: "Плотный ковёр на берегу",
    herdBody:
      "На одной косе могут лежать тысячи животных. Они прижаты друг к другу теснее, чем группа на зимнем льду.",
    dots: summerDots,
  },
}

function initialSeason(): Season {
  if (typeof window === "undefined") return "winter"
  return window.location.hash === "#summer" ? "summer" : "winter"
}

function pressClass(extra = "") {
  return `active:scale-[0.97] motion-reduce:transform-none ${extra}`.trim()
}

function ChoiceRow({
  label,
  options,
  selected,
  onSelect,
}: {
  label: string
  options: string[]
  selected: number
  onSelect: (index: number) => void
}) {
  const reduce = useReducedMotion() === true

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
      {options.map((option, index) => (
        <motion.span
          key={option}
          className="inline-flex"
          initial={reduce ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduce ? 0 : 0.28,
            ease: "easeOut",
            delay: reduce ? 0 : index * 0.06,
          }}
        >
          <Button
            type="button"
            aria-pressed={selected === index}
            variant={selected === index ? "default" : "outline"}
            className={pressClass()}
            onClick={() => onSelect(index)}
          >
            {option}
          </Button>
        </motion.span>
      ))}
    </div>
  )
}

function Play({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const reduce = useReducedMotion() === true

  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 1 } : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0 : 0.45, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  )
}

function SeasonCopy({ story }: { story: SeasonStory }) {
  return (
    <div className="mt-6 max-w-3xl">
      <p className="text-sm text-primary">{story.kicker}</p>
      <h1 className="mt-3 font-serif text-5xl leading-[1.05] tracking-tight text-balance sm:text-7xl">
        {story.title}
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{story.lead}</p>
    </div>
  )
}

function OpenNote({
  kicker,
  title,
  body,
}: {
  kicker: string
  title: string
  body: string
}) {
  const reduce = useReducedMotion() === true

  return (
    <motion.div
      key={title}
      initial={reduce ? { opacity: 1 } : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0 : 0.4, ease: "easeOut" }}
    >
      <Card aria-live="polite" className="mt-4">
        <CardHeader>
          <CardDescription>{kicker}</CardDescription>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p>{body}</p>
        </CardContent>
        <CardFooter>{kicker}</CardFooter>
      </Card>
    </motion.div>
  )
}

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const reduce = useReducedMotion() === true

  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{
        duration: reduce ? 0 : 0.28,
        ease: "easeOut",
        delay: reduce ? 0 : delay,
      }}
    >
      {children}
    </motion.div>
  )
}

export default function App() {
  const [season, setSeason] = useState<Season>(initialSeason)
  const [cardIndex, setCardIndex] = useState(0)
  const [dayIndex, setDayIndex] = useState(0)
  const [factIndex, setFactIndex] = useState(0)
  const [dotIndex, setDotIndex] = useState(0)
  const story = stories[season]
  const reduce = useReducedMotion() === true
  const openCard = story.cards[cardIndex] ?? story.cards[0]
  const openDay = story.day[dayIndex] ?? story.day[0]
  const openFact = story.facts[factIndex] ?? story.facts[0]
  const openNote = story.notes[dotIndex % story.notes.length] ?? story.notes[0]

  useEffect(() => {
    function applyHash() {
      const hash = window.location.hash
      if (hash === "#winter") setSeason("winter")
      if (hash === "#summer") setSeason("summer")
    }

    window.addEventListener("hashchange", applyHash)
    return () => window.removeEventListener("hashchange", applyHash)
  }, [])

  function choose(next: Season) {
    setSeason(next)
    setCardIndex(0)
    setDayIndex(0)
    setFactIndex(0)
    setDotIndex(0)
    const nextUrl = `${window.location.pathname}${window.location.search}#${next}`
    window.history.replaceState(null, "", nextUrl)
  }

  const navItems = [
    { name: "Зима", link: "#winter", onClick: () => choose("winter") },
    { name: "Лето", link: "#summer", onClick: () => choose("summer") },
    { name: "День", link: "#day" },
    { name: "Стая", link: "#herd" },
    { name: "Вопросы", link: "#questions" },
  ]

  function onTabKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return
    event.preventDefault()
    choose(season === "winter" ? "summer" : "winter")
  }

  return (
    <main data-season={season} className="relative min-h-screen overflow-x-hidden text-foreground">
      {reduce ? null : (
        <Particles
          key={season}
          className="fixed inset-0 z-0 h-screen w-screen"
          quantity={86}
          size={1.15}
          color={season === "winter" ? "#2458b5" : "#b86a1a"}
          vx={season === "winter" ? -0.18 : 0.12}
          vy={-0.08}
          aria-hidden="true"
        />
      )}
      <FloatingNav navItems={navItems} />

      <section className="relative isolate z-[1] overflow-hidden px-6 pt-28 pb-16">
        <span id="winter" className="absolute top-28" aria-hidden="true" />
        <span id="summer" className="absolute top-28" aria-hidden="true" />
        <Spotlight
          key={season}
          className="-top-40 left-0 md:-top-24 md:left-48"
          fill={story.glow}
        />
        <div
          className="season-drift pointer-events-none absolute -left-16 top-16 size-72 rounded-full bg-primary/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="season-drift-late pointer-events-none absolute right-[-4rem] top-8 size-80 rounded-full bg-accent blur-3xl"
          aria-hidden="true"
        />
        <div
          className="bob pointer-events-none absolute top-40 right-[18%] size-24 rounded-full bg-primary/25 blur-2xl"
          aria-hidden="true"
        />
        <div
          className="bob-slow pointer-events-none absolute bottom-10 left-[12%] h-16 w-56 rounded-full bg-foreground/10 blur-xl"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px overflow-hidden" aria-hidden="true">
          <span className="sweep absolute top-0 left-0 h-px w-1/4 bg-primary" />
        </div>

        <div className="relative z-[2] mx-auto w-full max-w-5xl">
          <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
            Полевая запись
          </p>
          <div
            className="mt-6 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Сезон"
            onKeyDown={onTabKey}
          >
            <Button
              type="button"
              role="tab"
              id="tab-winter"
              aria-selected={season === "winter"}
              aria-controls="season-panel"
              size="lg"
              variant={season === "winter" ? "default" : "outline"}
              className={pressClass("h-10 px-4")}
              onClick={() => choose("winter")}
            >
              Зима
            </Button>
            <Button
              type="button"
              role="tab"
              id="tab-summer"
              aria-selected={season === "summer"}
              aria-controls="season-panel"
              size="lg"
              variant={season === "summer" ? "default" : "outline"}
              className={pressClass("h-10 px-4")}
              onClick={() => choose("summer")}
            >
              Лето
            </Button>
          </div>
          <Play key={story.status}>
            <p className="mt-4 text-sm text-primary" aria-live="polite">
              {story.status}
            </p>
          </Play>
          <div
            id="season-panel"
            role="tabpanel"
            aria-labelledby={season === "winter" ? "tab-winter" : "tab-summer"}
          >
            <Play key={story.title}>
              <SeasonCopy story={story} />
            </Play>
          </div>
        </div>
      </section>

      <div className="relative z-[1] overflow-hidden border-y border-border/70 py-5" aria-hidden="true">
        <div className="tide flex w-[200%] gap-10 whitespace-nowrap font-serif text-3xl text-foreground/35">
          {[0, 1].map((copy) => (
            <span key={copy} className="flex gap-10">
              {(season === "winter"
                ? ["Льдина", "Нырок", "Усы", "Сало", "Телёнок", "Полынья"]
                : ["Коса", "Жара", "Залежка", "Мелководье", "Розовая кожа", "Стая"]
              ).map((word) => (
                <span key={`${copy}-${word}`}>{word}</span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-[1]">
        <section className="mx-auto max-w-5xl px-6 py-20">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
              Три опоры сезона
            </p>
            <h2 className="mt-3 max-w-xl font-serif text-4xl tracking-tight">
              {season === "winter" ? "Из чего сложена зима" : "Из чего сложено лето"}
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {story.cards.map((card, index) => (
              <div
                key={card.title}
                className="card-float h-full"
                style={{ animationDelay: `${index * 0.45}s` }}
              >
              <Card className={cardIndex === index ? "h-full ring-2 ring-primary" : "h-full"}>
                <CardHeader>
                  <CardTitle>{card.title}</CardTitle>
                  <CardDescription>{card.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>{card.footer}</p>
                </CardContent>
                <CardFooter>
                  <Button
                    type="button"
                    aria-pressed={cardIndex === index}
                    variant={cardIndex === index ? "default" : "outline"}
                    className={pressClass()}
                    onClick={() => setCardIndex(index)}
                  >
                    {cardIndex === index ? "Открыто" : "Открыть"}
                  </Button>
                </CardFooter>
              </Card>
              </div>
            ))}
          </div>
          <OpenNote kicker="Выбранная опора" title={openCard.title} body={openCard.body} />
        </section>

        <section id="day" className="scroll-mt-28 border-t border-border/70">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <Reveal>
              <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
                Сутки
              </p>
              <h2 className="mt-3 font-serif text-4xl tracking-tight">
                {season === "winter" ? "День крутится вокруг льдины" : "День крутится вокруг косы"}
              </h2>
              <p className="mt-4 max-w-2xl text-muted-foreground">
                Корм тот же: донная живность. Нажмите часть суток, чтобы прочитать, что морж делает в этот час.
              </p>
            </Reveal>
            <div className="mt-8">
              <ChoiceRow
                label="Части суток"
                options={story.day.map((step) => step.mark)}
                selected={dayIndex}
                onSelect={setDayIndex}
              />
              <OpenNote kicker={openDay.mark} title={openDay.title} body={openDay.body} />
            </div>
          </div>
        </section>

        <section className="border-t border-border/70">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <Reveal>
              <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
                Где спят
              </p>
              <h2 className="mt-3 font-serif text-4xl tracking-tight">Платформа сезона</h2>
            </Reveal>
            <Play key={story.placeTitle}>
              <blockquote className="mt-8 max-w-3xl border-l-2 border-primary pl-6">
                <h3 className="font-serif text-3xl tracking-tight">{story.placeTitle}</h3>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{story.placeBody}</p>
              </blockquote>
            </Play>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                type="button"
                aria-pressed={season === "winter"}
                variant={season === "winter" ? "default" : "outline"}
                className={pressClass("h-11 flex-1")}
                onClick={() => choose("winter")}
              >
                Зима на льду
              </Button>
              <Button
                type="button"
                aria-pressed={season === "summer"}
                variant={season === "summer" ? "default" : "outline"}
                className={pressClass("h-11 flex-1")}
                onClick={() => choose("summer")}
              >
                Лето на берегу
              </Button>
            </div>
          </div>
        </section>

        <section className="border-t border-border/70">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <Reveal>
              <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
                Подробности
              </p>
              <h2 className="mt-3 font-serif text-4xl tracking-tight">
                {season === "winter" ? "Что важно зимой" : "Что важно летом"}
              </h2>
            </Reveal>
            <div className="mt-8">
              <ChoiceRow
                label="Подробности сезона"
                options={story.facts.map((fact) => fact.label)}
                selected={factIndex}
                onSelect={setFactIndex}
              />
              <OpenNote kicker={openFact.label} title={openFact.title} body={openFact.body} />
            </div>
          </div>
        </section>

        <section id="herd" className="scroll-mt-28 border-t border-border/70">
          <div className="mx-auto grid max-w-5xl items-center gap-10 px-6 py-20 md:grid-cols-2">
            <div>
              <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
                Стая
              </p>
              <h2 className="mt-3 font-serif text-4xl tracking-tight">{story.herdTitle}</h2>
              <p className="mt-4 text-muted-foreground">{story.herdBody}</p>
              <div className="mt-6">
                <ChoiceRow
                  label="Как лежит стая"
                  options={story.notes.map((note) => note.label)}
                  selected={dotIndex % story.notes.length}
                  onSelect={setDotIndex}
                />
              </div>
              <OpenNote kicker="Стая" title={openNote.title} body={openNote.body} />
            </div>
            <div
              className={
                season === "winter"
                  ? "relative h-72 overflow-hidden rounded-2xl bg-accent ring-1 ring-foreground/10"
                  : "relative h-72 overflow-hidden rounded-2xl bg-[color-mix(in_oklch,oklch(0.9_0.05_85)_80%,var(--card))] ring-1 ring-foreground/10"
              }
            >
              {story.dots.map(([left, top], index) => (
                <span
                  key={`${season}-${left}-${top}`}
                  className={index % 2 === 0 ? "bob absolute" : "bob-slow absolute"}
                  style={{
                    left: `${left}%`,
                    top: `${top}%`,
                    animationDelay: `${(index % 6) * 0.28}s`,
                  }}
                >
                  <Button
                    type="button"
                    size="icon-sm"
                    variant={dotIndex === index ? "default" : "secondary"}
                    aria-label={`${story.notes[index % story.notes.length]?.label ?? "Точка"}, точка ${index + 1}`}
                    aria-pressed={dotIndex === index}
                    className={pressClass("-translate-x-1/2 -translate-y-1/2 rounded-full")}
                    onClick={() => setDotIndex(index)}
                  />
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>

      <section id="questions" className="relative z-[1] scroll-mt-28 border-t border-border/70">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
              Вопросы
            </p>
            <h2 className="mt-3 font-serif text-4xl tracking-tight">Зима и лето в трёх ответах</h2>
          </Reveal>
          <Reveal className="mt-8 max-w-3xl" delay={0.06}>
            <Accordion defaultValue={["winter-life"]}>
              <AccordionItem value="winter-life">
                <AccordionTrigger className={pressClass()} onClick={() => choose("winter")}>
                  Как моржи проводят зиму?
                </AccordionTrigger>
                <AccordionContent>
                  <p>
                    Зиму они проводят у морского льда. Льдина даёт отдых между погружениями, а корм
                    лежит на дне шельфа: моллюски и другие беспозвоночные. Самки остаются с
                    телятами. В темноте добычу находят усами, не глазами.
                  </p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="summer-life">
                <AccordionTrigger className={pressClass()} onClick={() => choose("summer")}>
                  Как моржи проводят лето?
                </AccordionTrigger>
                <AccordionContent>
                  <p>
                    Лето застаёт многих уже без льда под боком. Они выходят на берег большими
                    залежками, кормятся в море и возвращаются на гальку. В жару кожа розовеет:
                    кровь подходит ближе к поверхности, и тело отдаёт тепло.
                  </p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="day-shift">
                <AccordionTrigger className={pressClass()}>
                  Чем зимний день отличается от летнего?
                </AccordionTrigger>
                <AccordionContent>
                  <p>
                    Зимой день крутится вокруг льдины и нырков. Летом — вокруг берега и коротких
                    заплывов. И там, и там морж ест донную живность. Меняется платформа, на которой
                    он спит: лёд или суша.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Reveal>
        </div>
      </section>

      <footer className="relative z-[1] border-t border-border">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-serif text-lg">Зима и лето моржа</p>
          <nav aria-label="Нижние ссылки" className="flex flex-wrap gap-4 text-sm">
            <a
              className="transition-opacity duration-150 ease-out hover:opacity-70"
              href="#winter"
              onClick={() => choose("winter")}
            >
              Зима
            </a>
            <a
              className="transition-opacity duration-150 ease-out hover:opacity-70"
              href="#summer"
              onClick={() => choose("summer")}
            >
              Лето
            </a>
            <a className="transition-opacity duration-150 ease-out hover:opacity-70" href="#day">
              День
            </a>
            <a className="transition-opacity duration-150 ease-out hover:opacity-70" href="#questions">
              Вопросы
            </a>
          </nav>
        </div>
      </footer>
    </main>
  )
}
