import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react"
import { motion } from "motion/react"
import {
  AudioLines,
  CalendarRange,
  CircleQuestionMark,
  MapPin,
  Shell,
  Snowflake,
  Sun,
  Thermometer,
  Users,
  WavesHorizontal,
  type LucideIcon,
} from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import BlurText from "@/components/BlurText"
import { AuroraText } from "@/components/ui/aurora-text"
import { BackgroundBeams } from "@/components/ui/background-beams"
import { CardStack } from "@/components/ui/card-stack"
import { EvervaultCard } from "@/components/ui/evervault-card"
import { FloatingNav } from "@/components/ui/floating-navbar"
import { Particles } from "@/components/ui/particles"
import { Spotlight } from "@/components/ui/spotlight"
import { TextGenerateEffect } from "@/components/ui/text-generate-effect"
import { cn } from "@/lib/utils"

type Season = "winter" | "summer"

type SeasonCard = {
  id: string
  title: string
  body: string
  detail: string
  note: string
  icon: LucideIcon
}

type SeasonOptions = {
  focus?: boolean
  scroll?: boolean
  keepMoment?: boolean
}

const seasonContent: Record<
  Season,
  { summary: string; cards: SeasonCard[] }
> = {
  winter: {
    summary:
      "Зимой тихоокеанские моржи держатся у пакового льда в Беринговом море. Они не спят: между нырками за моллюсками стадо отдыхает на льдинах.",
    cards: [
      {
        id: "winter-ice",
        title: "Ледовый берег",
        body: "Между погружениями стадо вылезает на льдины. Клыки помогают зацепиться за кромку и выбраться из воды.",
        detail:
          "За день морж может выбираться на лёд несколько раз. Короткие передышки на льдине не превращаются в зимний сон.",
        note: "Берингово море",
        icon: Snowflake,
      },
      {
        id: "winter-food",
        title: "Кормёжка у дна",
        body: "Под льдом моржи ныряют к шельфу и достают моллюсков, червей и других беспозвоночных.",
        detail:
          "Жёсткие вибриссы на морде нащупывают добычу в темноте. Мягкое тело моллюска морж втягивает, а раковину оставляет на дне.",
        note: "Донный корм",
        icon: WavesHorizontal,
      },
      {
        id: "winter-song",
        title: "Песни самцов",
        body: "В конце зимы самцы ухаживают в воде: стучат и издают колокольные звуки рядом с самками на льду.",
        detail:
          "Звук хорошо идёт подо льдом. Несколько самцов могут держаться у одного стада и петь по очереди.",
        note: "Январь и февраль",
        icon: AudioLines,
      },
    ],
  },
  summer: {
    summary:
      "Летом лёд отступает в Чукотское море. Когда над мелководьем льда уже нет, отдых переносится на берег.",
    cards: [
      {
        id: "summer-north",
        title: "Ход на север",
        body: "Стадо идёт за отступающим льдом и остаётся там, где до дна ещё можно донырнуть.",
        detail:
          "Если лёд уходит за край шельфа, со льдины уже не достать дно. Тогда моржи переносят отдых на берег.",
        note: "Чукотское море",
        icon: Sun,
      },
      {
        id: "summer-haul",
        title: "Береговые залежки",
        body: "На Аляске и Чукотке тысячи моржей лежат плотной группой у самой воды.",
        detail:
          "Резкий шум может поднять всё стадо и направить его к морю. Поэтому залежка держится плотно у кромки.",
        note: "Берег",
        icon: MapPin,
      },
      {
        id: "summer-heat",
        title: "Как они остывают",
        body: "На тёплом берегу кожа розовеет: кровь приливает к поверхности и отдаёт тепло. Рядом всегда есть море.",
        detail:
          "Морж сходит в воду, остывает и снова вылезает на камни. Так лето делится между берегом и морем.",
        note: "Тёплая кожа",
        icon: Thermometer,
      },
    ],
  },
}

const moments = [
  {
    id: 1,
    season: "winter" as const,
    name: "Январь",
    designation: "Берингово море",
    text: "Самцы поют под водой рядом со стадом на льдинах.",
  },
  {
    id: 2,
    season: "winter" as const,
    name: "Весна",
    designation: "Рождение на льду",
    text: "Телята появляются на льду. Мать остаётся рядом и кормит дольше года.",
  },
  {
    id: 3,
    season: "summer" as const,
    name: "Июль",
    designation: "Береговая залежка",
    text: "Лёд уходит с мелководья, и стадо выходит на берег.",
  },
  {
    id: 4,
    season: "summer" as const,
    name: "Осень",
    designation: "Обратный ход",
    text: "Моржи снова идут к южному льду, на котором проведут зиму.",
  },
]

const yearCards = moments.map((moment) => ({
  id: moment.id,
  name: moment.name,
  designation: moment.designation,
  content: <p>{moment.text}</p>,
}))

const sharedCards: SeasonCard[] = [
  {
    id: "food",
    title: "Один и тот же корм",
    body: "И зимой, и летом моржи ищут пищу на дне. Рыба не составляет основу рациона.",
    detail:
      "Главная добыча — двустворчатые моллюски на мелководном шельфе. Сезон меняет место отдыха, а не меню.",
    note: "Моллюски и черви",
    icon: Shell,
  },
  {
    id: "herd",
    title: "Плотное стадо",
    body: "Животные лежат вплотную и на льду, и на берегу. Так проще отдыхать между выходами в воду.",
    detail:
      "Соседние тела закрывают бока от ветра на льду и от суеты на берегу. Одиночный отдых для моржа редок.",
    note: "Стадо",
    icon: Users,
  },
  {
    id: "blubber",
    title: "Жир и толстая кожа",
    body: "В ледяной воде слой жира доходит примерно до 15\u00A0см и держит тепло. На летнем берегу тот же жир мешает остывать.",
    detail:
      "Зимой жир удерживает тепло в воде. Летом морж сбрасывает лишнее тепло через кожу и частые заходы в море.",
    note: "До 15\u00A0см",
    icon: Thermometer,
  },
]

const questions = [
  {
    id: "sleep",
    question: "Спят ли моржи зимой?",
    answer:
      "Нет. Зима для них — сезон кормёжки и ухаживания. Они не впадают в спячку и продолжают нырять за добычей у дна.",
  },
  {
    id: "ice",
    question: "Где моржи держатся, пока море покрыто льдом?",
    answer:
      "Тихоокеанские моржи уходят с паковым льдом на юг, в Берингово море. Льдина служит местом отдыха между погружениями на шельф.",
  },
  {
    id: "shore",
    question: "Почему летом они собираются на берегу?",
    answer:
      "Когда лёд уходит с мелководья, отдыхать на нём уже нельзя. Тысячи животных выходят на береговые залежки на Аляске и Чукотке и кормятся в оставшейся доступной воде шельфа.",
  },
  {
    id: "warmth",
    question: "Как морж не замерзает в ледяной воде?",
    answer:
      "Под кожей лежит толстый слой жира, а сама кожа очень толстая. Клыки помогают выбраться из воды на лёд.",
  },
  {
    id: "food",
    question: "Чем моржи кормятся зимой и летом?",
    answer:
      "В оба сезона они ищут на дне моллюсков, червей и других беспозвоночных.",
  },
  {
    id: "atlantic",
    question: "Все ли моржи уходят на берег летом?",
    answer:
      "Нет. Так проходит год у тихоокеанского моржа. Атлантические чаще живут там, где берег и лёд доступны круглый год, и их переходы короче.",
  },
]

const pressClass =
  "min-h-11 px-4 transition-[transform,opacity,background-color,color] duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.97] motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 motion-reduce:active:translate-y-0"

const footerLinkClass =
  "inline-flex min-h-11 items-center rounded-md text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

function readSeason(): Season {
  const value = new URLSearchParams(window.location.search).get("season")
  return value === "summer" ? "summer" : "winter"
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onChange = () => setReduced(media.matches)
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [])

  return reduced
}

function FactCard({
  id,
  title,
  body,
  detail,
  note,
  icon: Icon,
  expanded,
  onToggle,
}: SeasonCard & { expanded: boolean; onToggle: () => void }) {
  return (
    <Card className="min-w-0">
      <CardHeader>
        <Icon aria-hidden="true" className="text-primary" />
        <CardTitle>
          <h3 className="text-base font-medium text-balance">{title}</h3>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-pretty text-muted-foreground">{body}</p>
        <p id={`${id}-detail`} hidden={!expanded} className="mt-3 text-pretty">
          {detail}
        </p>
      </CardContent>
      <CardFooter className="flex-wrap justify-between gap-3">
        <p className="text-sm tabular-nums">{note}</p>
        <Button
          variant={expanded ? "default" : "outline"}
          aria-expanded={expanded}
          aria-controls={`${id}-detail`}
          className={cn(pressClass, "h-auto whitespace-normal")}
          onClick={onToggle}
        >
          {expanded ? `Скрыть: ${title}` : `Подробнее: ${title}`}
        </Button>
      </CardFooter>
    </Card>
  )
}

export default function App() {
  const reduceMotion = useReducedMotion()
  const [season, setSeason] = useState<Season>(readSeason)
  const [paused, setPaused] = useState(false)
  const [decorPaused, setDecorPaused] = useState(false)
  const [openDetail, setOpenDetail] = useState<string | null>(null)
  const [momentId, setMomentId] = useState<number | null>(null)
  const showDecor = !reduceMotion && !decorPaused
  const active = seasonContent[season]
  const cards = active.cards
  const selectedMoment = moments.find((moment) => moment.id === momentId) ?? null
  const selectSeasonRef = useRef<(next: Season, options?: SeasonOptions) => void>(() => {})

  function selectSeason(next: Season, options: SeasonOptions = {}) {
    const url = new URL(window.location.href)
    url.searchParams.set("season", next)
    url.hash = "seasons"
    window.history.pushState(null, "", `${url.pathname}${url.search}${url.hash}`)
    setSeason(next)
    setOpenDetail(null)
    if (!options.keepMoment) setMomentId(null)
    if (options.scroll) {
      document.getElementById("seasons")?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
      })
    }
    if (options.focus) {
      document.getElementById(next === "winter" ? "tab-winter" : "tab-summer")?.focus({
        preventScroll: true,
      })
    }
  }

  selectSeasonRef.current = selectSeason

  useEffect(() => {
    const onPop = () => {
      setSeason(readSeason())
      setOpenDetail(null)
      setMomentId(null)
    }
    window.addEventListener("popstate", onPop)
    return () => window.removeEventListener("popstate", onPop)
  }, [])

  useEffect(() => {
    const onDocumentClick = (event: globalThis.MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }
      const target = event.target
      if (!(target instanceof Element)) return
      const anchor = target.closest("a")
      if (!anchor) return
      const href = anchor.getAttribute("href")
      if (!href || href.startsWith("http")) return
      const url = new URL(href, window.location.href)
      if (url.origin !== window.location.origin) return
      const next = url.searchParams.get("season")
      if (next !== "winter" && next !== "summer") return
      event.preventDefault()
      selectSeasonRef.current(next, { scroll: true })
    }
    document.addEventListener("click", onDocumentClick)
    return () => document.removeEventListener("click", onDocumentClick)
  }, [])

  function onSeasonLink(event: MouseEvent<HTMLAnchorElement>, next: Season) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }
    event.preventDefault()
    selectSeason(next, { scroll: true })
  }

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>, current: Season) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return
    event.preventDefault()
    selectSeason(current === "winter" ? "summer" : "winter", { focus: true })
  }

  function chooseMoment(moment: (typeof moments)[number]) {
    setMomentId(moment.id)
    selectSeason(moment.season, { keepMoment: true })
  }

  return (
    <>
      <a href="#content" className="skip-link">
        К содержанию
      </a>
      <FloatingNav
        navItems={[
          {
            name: "Зима",
            link: "?season=winter#seasons",
            icon: <Snowflake aria-hidden="true" />,
          },
          {
            name: "Лето",
            link: "?season=summer#seasons",
            icon: <Sun aria-hidden="true" />,
          },
          {
            name: "Год",
            link: "#year",
            icon: <CalendarRange aria-hidden="true" />,
          },
          {
            name: "Вопросы",
            link: "#questions",
            icon: <CircleQuestionMark aria-hidden="true" />,
          },
        ]}
      />
      <main
        id="content"
        tabIndex={-1}
        className={cn(
          "bg-background text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
          decorPaused && "decor-paused",
        )}
      >
        <section className="relative isolate min-h-[80vh] overflow-hidden">
          <Spotlight
            className="-top-40 left-0 md:-top-20 md:left-60"
            fill="oklch(0.6231 0.1880 259.8145)"
          />
          {showDecor ? (
            <Particles
              className="absolute inset-0 z-[2]"
              quantity={90}
              size={1.4}
              color="#2563eb"
              vx={0.08}
              vy={0.28}
              ease={40}
            />
          ) : null}
          <div className="relative z-10 mx-auto flex min-h-[80vh] max-w-5xl flex-col justify-center px-6 py-24">
            <p className="text-sm font-medium text-primary">Тихоокеанский морж</p>
            <h1 className="mt-3 max-w-4xl font-serif text-4xl text-balance text-foreground sm:text-6xl">
              Как моржи проводят{" "}
              <AuroraText colors={["#1d4ed8", "#38bdf8", "#6366f1", "#0ea5e9"]}>
                зиму и лето
              </AuroraText>
            </h1>
            <TextGenerateEffect
              words="Зимой стадо живёт на морском льду, летом чаще выходит на берег."
              className="max-w-3xl text-balance"
            />
            <motion.p
              key={season}
              className="mt-4 max-w-2xl text-pretty text-muted-foreground"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.28, ease: "easeOut" }}
            >
              {season === "winter"
                ? "Сейчас открыта зима: стадо отдыхает на морском льду."
                : "Сейчас открыто лето: стадо лежит на берегу."}
            </motion.p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="?season=winter#seasons"
                className={cn(buttonVariants({ size: "lg" }), pressClass)}
                onClick={(event) => onSeasonLink(event, "winter")}
              >
                <Snowflake data-icon="inline-start" aria-hidden="true" />
                Показать зиму
              </a>
              <a
                href="?season=summer#seasons"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), pressClass)}
                onClick={(event) => onSeasonLink(event, "summer")}
              >
                <Sun data-icon="inline-start" aria-hidden="true" />
                Показать лето
              </a>
              <Button
                variant="outline"
                size="lg"
                aria-pressed={decorPaused}
                className={pressClass}
                onClick={() => setDecorPaused((value) => !value)}
              >
                {decorPaused ? "Вернуть движение фона" : "Остановить движение фона"}
              </Button>
            </div>
          </div>
        </section>

        <section id="seasons" className="scroll-mt-28 px-6 py-20">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-serif text-3xl text-balance sm:text-4xl">Два берега одного года</h2>
            <BlurText
              text="Нажмите вкладку, и карточки сезона сменятся у вас на глазах."
              animateBy="words"
              effect="drift"
              direction="bottom"
              delay={70}
              trigger="view"
              className="mt-3 max-w-2xl text-lg text-muted-foreground"
            />
            <p aria-live="polite" className="mt-4 font-medium text-balance">
              {season === "winter"
                ? "Открыта зима. Ниже — лёд Берингова моря."
                : "Открыто лето. Ниже — берег Чукотского моря."}
            </p>
            <div role="tablist" aria-label="Сезон" className="mt-8 flex flex-wrap gap-2">
              <Button
                id="tab-winter"
                role="tab"
                aria-selected={season === "winter"}
                aria-controls="season-panel"
                tabIndex={season === "winter" ? 0 : -1}
                variant={season === "winter" ? "default" : "outline"}
                size="lg"
                className={pressClass}
                onClick={() => selectSeason("winter")}
                onKeyDown={(event) => onTabKey(event, "winter")}
              >
                <Snowflake data-icon="inline-start" aria-hidden="true" />
                Зима
              </Button>
              <Button
                id="tab-summer"
                role="tab"
                aria-selected={season === "summer"}
                aria-controls="season-panel"
                tabIndex={season === "summer" ? 0 : -1}
                variant={season === "summer" ? "default" : "outline"}
                size="lg"
                className={pressClass}
                onClick={() => selectSeason("summer")}
                onKeyDown={(event) => onTabKey(event, "summer")}
              >
                <Sun data-icon="inline-start" aria-hidden="true" />
                Лето
              </Button>
            </div>
            <div
              id="season-panel"
              role="tabpanel"
              aria-labelledby={season === "winter" ? "tab-winter" : "tab-summer"}
              tabIndex={0}
              className="mt-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <motion.div
                key={season}
                initial={reduceMotion ? false : { opacity: 1, x: season === "winter" ? -40 : 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.28, ease: "easeOut" }}
              >
                <p className="max-w-3xl text-pretty">{active.summary}</p>
                {cards.length === 0 ? (
                  <p className="mt-6 text-muted-foreground">Для этого сезона пока нет карточек.</p>
                ) : (
                  <div className="mt-6 grid gap-4 md:grid-cols-3">
                    {cards.map((card, index) => (
                      <motion.div
                        key={card.id}
                        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: reduceMotion ? 0 : 0.28,
                          ease: "easeOut",
                          delay: reduceMotion ? 0 : index * 0.08,
                        }}
                      >
                        <FactCard
                          {...card}
                          expanded={openDetail === card.id}
                          onToggle={() =>
                            setOpenDetail((current) => (current === card.id ? null : card.id))
                          }
                        />
                      </motion.div>
                    ))}
                  </div>
                )}
                <p className="mt-6 max-w-3xl text-pretty text-sm text-muted-foreground">
                  Атлантические моржи чаще живут там, где берег и лёд доступны круглый год, поэтому их
                  переходы короче.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        <motion.section
          id="year"
          className="scroll-mt-28 bg-muted/40 px-6 py-20"
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: reduceMotion ? 0 : 0.28, ease: "easeOut" }}
        >
          <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[1fr_auto]">
            <div className="min-w-0">
              <h2 className="font-serif text-3xl text-balance sm:text-4xl">Год из четырёх остановок</h2>
              <p className="mt-3 max-w-xl text-pretty text-muted-foreground">
                Нажмите остановку года: откроется её текст и нужный сезон, зима или лето.
              </p>
              <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Остановки года">
                {moments.map((moment) => (
                  <Button
                    key={moment.id}
                    variant={momentId === moment.id ? "default" : "outline"}
                    size="lg"
                    aria-pressed={momentId === moment.id}
                    className={pressClass}
                    onClick={() => chooseMoment(moment)}
                  >
                    {moment.name}
                  </Button>
                ))}
              </div>
              <p aria-live="polite" className="mt-4 max-w-xl text-pretty">
                {selectedMoment
                  ? `${selectedMoment.name}. ${selectedMoment.text}`
                  : "Остановка ещё не выбрана. Нажмите месяц, чтобы прочитать его."}
              </p>
              {reduceMotion ? null : (
                <Button
                  variant="outline"
                  size="lg"
                  aria-pressed={paused}
                  className={cn("mt-6", pressClass)}
                  onClick={() => setPaused((value) => !value)}
                >
                  {paused ? "Продолжить смену карточек" : "Остановить смену карточек"}
                </Button>
              )}
            </div>
            {reduceMotion ? (
              <ul className="grid min-w-0 gap-4">
                {moments.map((card) => (
                  <li key={card.id}>
                    <Card>
                      <CardHeader>
                        <CardTitle>
                          <h3 className="text-base font-medium text-balance">{card.name}</h3>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-pretty">{card.text}</p>
                      </CardContent>
                      <CardFooter>{card.designation}</CardFooter>
                    </Card>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="pt-10">
                <CardStack items={yearCards} paused={paused} />
              </div>
            )}
          </div>
        </motion.section>

        <motion.section
          id="ice"
          className="scroll-mt-28 px-6 py-20"
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: reduceMotion ? 0 : 0.28, ease: "easeOut" }}
        >
          <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
            <div className="min-w-0">
              <h2 className="font-serif text-3xl text-balance sm:text-4xl">Лёд как подвижный берег</h2>
              <p className="mt-3 text-pretty text-muted-foreground">
                {season === "winter"
                  ? "Сейчас выбран зимний лёд. Он стоит над шельфом, и морж отдыхает на льдине между нырками."
                  : "Сейчас выбран летний берег. Лёд ушёл на глубокую воду, и стадо лежит у кромки моря."}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <Button
                  variant={season === "winter" ? "default" : "outline"}
                  size="lg"
                  aria-pressed={season === "winter"}
                  className={pressClass}
                  onClick={() => selectSeason("winter")}
                >
                  <Snowflake data-icon="inline-start" aria-hidden="true" />
                  Зимний лёд
                </Button>
                <Button
                  variant={season === "summer" ? "default" : "outline"}
                  size="lg"
                  aria-pressed={season === "summer"}
                  className={pressClass}
                  onClick={() => selectSeason("summer")}
                >
                  <Sun data-icon="inline-start" aria-hidden="true" />
                  Летний берег
                </Button>
              </div>
            </div>
            <motion.div
              className="mx-auto w-full max-w-sm"
              animate={showDecor ? { y: [0, -16, 0] } : { y: 0 }}
              transition={
                showDecor
                  ? { duration: 4, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0 }
              }
            >
              <EvervaultCard text={season === "winter" ? "Лёд" : "Берег"} />
            </motion.div>
          </div>
        </motion.section>

        <motion.section
          id="life"
          className="scroll-mt-28 bg-muted/40 px-6 py-20"
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: reduceMotion ? 0 : 0.28, ease: "easeOut" }}
        >
          <div className="mx-auto max-w-5xl">
            <h2 className="font-serif text-3xl text-balance sm:text-4xl">Что остаётся в оба сезона</h2>
            <p className="mt-3 max-w-2xl text-pretty text-muted-foreground">
              Меняется только место отдыха. Корм, стадо и защита от холода остаются.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {sharedCards.map((card) => (
                <FactCard
                  key={card.id}
                  {...card}
                  expanded={openDetail === card.id}
                  onToggle={() =>
                    setOpenDetail((current) => (current === card.id ? null : card.id))
                  }
                />
              ))}
            </div>
          </div>
        </motion.section>

        <section id="questions" className="relative scroll-mt-28 overflow-hidden px-6 py-20">
          {showDecor ? <BackgroundBeams /> : null}
          <div className="relative z-10 mx-auto max-w-3xl">
            <h2 className="font-serif text-3xl text-balance sm:text-4xl">Короткие ответы</h2>
            <Accordion hiddenUntilFound defaultValue={["sleep"]} className="mt-8">
              {questions.map((item) => (
                <AccordionItem key={item.id} value={item.id}>
                  <AccordionTrigger className="text-left text-balance">{item.question}</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-pretty text-muted-foreground">{item.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>
      <footer className="border-t border-border px-6 pt-10 pb-[max(2.5rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-pretty text-sm text-muted-foreground">
            Зима на льду, лето на берегу. Короткий рассказ о годе тихоокеанского моржа.
          </p>
          <nav aria-label="Нижний колонтитул" className="flex flex-wrap gap-x-4 gap-y-2">
            <a
              href="?season=winter#seasons"
              className={footerLinkClass}
              onClick={(event) => onSeasonLink(event, "winter")}
            >
              Зима
            </a>
            <a
              href="?season=summer#seasons"
              className={footerLinkClass}
              onClick={(event) => onSeasonLink(event, "summer")}
            >
              Лето
            </a>
            <a
              href="#year"
              className={footerLinkClass}
            >
              Год
            </a>
            <a
              href="#ice"
              className={footerLinkClass}
            >
              Лёд
            </a>
            <a
              href="#questions"
              className={footerLinkClass}
            >
              Вопросы
            </a>
          </nav>
        </div>
      </footer>
    </>
  )
}
