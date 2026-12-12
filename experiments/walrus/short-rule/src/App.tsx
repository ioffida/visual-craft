import { useEffect, useState } from "react"
import { AnimatePresence, MotionConfig, motion } from "motion/react"
import {
  CircleQuestionMark,
  Fish,
  Snowflake,
  Sun,
  SunSnow,
} from "lucide-react"
import { FloatingNav } from "@/components/ui/floating-navbar"
import { Spotlight } from "@/components/ui/spotlight"
import { TextGenerateEffect } from "@/components/ui/text-generate-effect"
import { EvervaultCard } from "@/components/ui/evervault-card"
import { CardStack } from "@/components/ui/card-stack"
import { Button } from "@/components/ui/button"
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
import Aurora from "@/components/Aurora"
import { Particles } from "@/components/ui/particles"
import { AuroraText } from "@/components/ui/aurora-text"
import { BackgroundBeams } from "@/components/ui/background-beams"
import BlurText from "@/components/BlurText"
import MaskedHeading from "@/components/MaskedHeading"

type SeasonId = "winter" | "summer"

type Fact = {
  title: string
  summary: string
  body: string
  place: string
}

type Season = {
  id: SeasonId
  label: string
  line: string
  blurb: string
  ribbon: string[]
  lead: string
  spotlight: string
  aurora: string[]
  mark: string
  markNote: string
  rhythm: Fact[]
  facts: Fact[]
}

const seasons: Record<SeasonId, Season> = {
  winter: {
    id: "winter",
    label: "Зима",
    line: "Зимой дом стоит на льду прямо над моллюсками.",
    blurb: "Открыта зима: кромка льда в Беринговом море.",
    ribbon: ["Кромка льда", "Берингово море", "Нырок", "Льдина", "Двустворки", "Полынья"],
    lead: "Зимой тихоокеанский морж держится в Беринговом море у кромки дрейфующего льда. Льдина — место отдыха прямо над банками, где на дне лежат моллюски.",
    spotlight: "#1d4e89",
    aurora: ["#9ec5ff", "#e7f1ff", "#6f97e8"],
    mark: "Лёд",
    markNote:
      "Пока лёд стоит над шельфом, стаду не нужно каждый день плыть к далёкому берегу.",
    rhythm: [
      {
        title: "Лежать",
        summary: "Между нырками стадо отдыхает плотной группой.",
        body: "На льдине есть место для самки, телёнка и соседей. Ветер холодный, но толстый слой жира держит тепло и в воде около нуля, и на воздухе.",
        place: "Дрейфующий лёд",
      },
      {
        title: "Нырять",
        summary: "Корм рядом: вниз, ко дну, и обратно.",
        body: "Морж часто кормится на глубине в несколько десятков метров и может оставаться под водой около десяти минут. Ищет двустворок, червей и улиток.",
        place: "Кромка льда",
      },
      {
        title: "Дрейфовать",
        summary: "Лежбище едет вместе со льдом.",
        body: "Полыньи и разводья — дорога между отдыхом и едой. Стадо смещается, когда смещается кромка, и не привязано к одному мысу.",
        place: "Берингово море",
      },
    ],
    facts: [
      {
        title: "Кромка, а не сплошной панцирь",
        summary: "Нужен и лёд, и открытая вода.",
        body: "В глухом припае не отдохнуть над кормом и не всплыть. Моржи выбирают край пакового льда, где есть разводья.",
        place: "Берингово море",
      },
      {
        title: "Ужин со дна",
        summary: "Это не рыбаки. Основа стола — донные животные.",
        body: "Сотни вибрисс на морде читают ил почти вслепую. Морж втягивает мягкое тело, а раковины часто оставляет на дне.",
        place: "Шельф",
      },
      {
        title: "Клыки не копают",
        summary: "Клык помогает вылезти, а не добыть обед.",
        body: "Им цепляются за край льдины и подтягивают тяжёлое тело из воды. На дне работают усы и губы, не бивни.",
        place: "Каждый нырок",
      },
      {
        title: "Самка и телёнок",
        summary: "Детёныш зимует на льду рядом с матерью.",
        body: "Молоко очень жирное. Телёнок остаётся с самкой не один сезон, и на льдине ему есть где лечь, не попадая в береговую давку.",
        place: "Самки с молодняком",
      },
      {
        title: "Самцы чуть южнее",
        summary: "Часть взрослых самцов держится отдельно от семейных групп.",
        body: "Они используют полыньи и свои участки льда. К весне многие из них всё чаще выходят к островам Бристольского залива.",
        place: "Юг Берингова моря",
      },
      {
        title: "Жир как пальто",
        summary: "Вода зимнего моря забирает тепло быстрее воздуха.",
        body: "Толстый подкожный жир позволяет лежать на льду и подолгу плавать. Кожа при этом остаётся сухой на морозе только пока морж на воздухе.",
        place: "На льду и в воде",
      },
    ],
  },
  summer: {
    id: "summer",
    label: "Лето",
    line: "Летом лёд уходит, и дом становится берегом.",
    blurb: "Открыто лето: береговые лежбища Чукотки и Аляски.",
    ribbon: ["Чукотский берег", "Лежбище", "Линька", "Остров Раунд", "Галька", "Тысячи тел"],
    lead: "Летом шельфовый лёд отступает на север, в Чукотское море. Там, где льда над кормом уже нет, те же моржи выходят на галечные берега Чукотки и Аляски.",
    spotlight: "#c47b2b",
    aurora: ["#ffd78a", "#c9f3d6", "#8ec5ff"],
    mark: "Берег",
    markNote:
      "Без льда над банками лежбищем становится пляж, иногда на много тысяч животных.",
    rhythm: [
      {
        title: "Греться",
        summary: "На гальке можно лежать часами.",
        body: "В куче соседей легко перегреться. Кровь приливает к коже, чтобы отдать лишнее тепло, и морж выглядит розовее, чем на зимнем льду.",
        place: "Береговая лежка",
      },
      {
        title: "Плыть за кормом",
        summary: "Пляж и моллюски больше не стоят в одном месте.",
        body: "Зимой кромка сама держала стадо над едой. Летом до банков иногда долго плыть, а потом возвращаться на тот же мыс.",
        place: "Прибрежный шельф",
      },
      {
        title: "Держать телёнка рядом",
        summary: "На берегу толпа опаснее, чем на льдине.",
        body: "Если тысячи животных разом бросаются к воде, детёныша могут задавить. На льду группа обычно меньше, и разойтись проще.",
        place: "Летнее лежбище",
      },
    ],
    facts: [
      {
        title: "Север без льда",
        summary: "Стадо смещается из Берингова моря в Чукотское.",
        body: "Пока льдина ещё есть над мелководьем, моржи остаются на ней. Когда лёд уходит за край шельфа, отдыхать приходится на суше.",
        place: "Чукотское море",
      },
      {
        title: "Города из тел",
        summary: "Один мыс собирает огромное лежбище.",
        body: "Такие берега известны и на Чукотке, и на Аляске. С высоты это сплошное поле спин, клыков и мокрой гальки.",
        place: "Чукотка и Аляска",
      },
      {
        title: "Линька",
        summary: "Тёплые месяцы — время сходить со старой кожи.",
        body: "На лежке морж трётся о камни и о соседей. Кожа обновляется, а долгое лежание на солнце как раз совпадает с этой сменой.",
        place: "Летние месяцы",
      },
      {
        title: "Остров самцов",
        summary: "У части самцов есть свой летний берег.",
        body: "Остров Раунд в Бристольском заливе год за годом собирает самцов. Самки с детёнышами в это время чаще держатся севернее, ближе к остаткам льда.",
        place: "Остров Раунд",
      },
      {
        title: "Дорога туда и обратно",
        summary: "Кормёжка становится маршрутом, а не шагом с льдины.",
        body: "Животные уходят с пляжа, кормятся на дне и возвращаются. Чем дальше банки, тем дороже каждый такой рейс для телёнка.",
        place: "От лежбища к банке",
      },
      {
        title: "Розовая кожа",
        summary: "Цвет меняется от тепла, не от другого вида.",
        body: "На морозе морж серо-коричневый. На прогретом берегу кожа розовеет: так тело отдаёт жар. Это тот же зверь, что зимой лежал на льду.",
        place: "Тёплая лежка",
      },
    ],
  },
}

const yearFrames = [
  {
    id: 1,
    name: "Зима",
    designation: "Кромка Берингова моря",
    content: (
      <p>
        Льдина у открытой воды. Под ней мелководье и двустворки, сверху место,
        где можно лечь всем стадом.
      </p>
    ),
  },
  {
    id: 2,
    name: "Зима",
    designation: "Нырок",
    content: (
      <p>
        Усы ищут раковину в иле. Клыки в этот момент не лопата: они ждут кромку,
        за которую надо будет зацепиться.
      </p>
    ),
  },
  {
    id: 3,
    name: "Лето",
    designation: "Берег Чукотки",
    content: (
      <p>
        Шельфовый лёд ушёл. То же стадо выходит на гальку и лежит уже не
        десятками, а тысячами.
      </p>
    ),
  },
  {
    id: 4,
    name: "Лето",
    designation: "Остров Раунд",
    content: (
      <p>
        Самцы занимают каменный берег Бристольского залива, пока семейные группы
        держатся ближе к северу.
      </p>
    ),
  },
]

const questions: Record<
  SeasonId,
  { value: string; title: string; answer: string }[]
> = {
  winter: [
    {
      value: "ice",
      title: "Где моржи проводят зиму?",
      answer:
        "Тихоокеанский морж зимует в Беринговом море. Стада лежат на дрейфующем льду у кромки, рядом с открытой водой и банками, где на дне есть корм.",
    },
    {
      value: "floe",
      title: "Зачем зимой нужна льдина?",
      answer:
        "Льдина держит стадо прямо над едой. С неё ближе нырять за моллюсками, чем каждый раз плыть к далёкому берегу.",
    },
    {
      value: "food",
      title: "Чем они кормятся подо льдом?",
      answer:
        "Двустворками, червями и улитками. Вибриссы находят добычу в иле, а морж всасывает мягкое тело.",
    },
    {
      value: "tusks",
      title: "Правда ли, что клыками роют дно?",
      answer:
        "Нет. Клыком морж цепляется за кромку льда и вытаскивает тело из воды. На дне работают усы и губы.",
    },
  ],
  summer: [
    {
      value: "shore",
      title: "Куда они выходят, когда лёд тает?",
      answer:
        "В Чукотское море и на береговые лежбища Чукотки и Аляски. Пока лёд ещё есть над шельфом, они остаются на льду.",
    },
    {
      value: "crowd",
      title: "Почему летний берег опаснее льдины?",
      answer:
        "На одном пляже собираются тысячи животных. Если стадо бросается к воде, телёнка могут задавить.",
    },
    {
      value: "molt",
      title: "Что происходит с кожей летом?",
      answer:
        "Идёт линька. На прогретом берегу кровь приливает к коже, чтобы отдать тепло, и морж выглядит розовее.",
    },
    {
      value: "males",
      title: "Где летом лежат самцы?",
      answer:
        "Часть самцов собирается на своих берегах. Остров Раунд в Бристольском заливе — одно из таких лежбищ.",
    },
  ],
}

const navItems = [
  { name: "Сезоны", link: "#seasons", icon: <SunSnow /> },
  { name: "Повадки", link: "#habits", icon: <Fish /> },
  { name: "Вопросы", link: "#questions", icon: <CircleQuestionMark /> },
]

const reveal = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.35 },
  transition: { duration: 0.28, ease: "easeOut" as const },
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setReduced(media.matches)
    sync()
    media.addEventListener("change", sync)
    return () => media.removeEventListener("change", sync)
  }, [])

  return reduced
}

function seasonWash(colors: string[]) {
  const stops = colors
    .map((color, index) => {
      const offset = colors.length === 1 ? 0 : (index / (colors.length - 1)) * 100
      return `<stop offset='${offset}%' stop-color='${color}'/>`
    })
    .join("")
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='600'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>${stops}</linearGradient></defs><rect width='1200' height='600' fill='url(#g)'/></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

function SeasonRibbon({ words, paused }: { words: string[]; paused: boolean }) {
  if (paused) {
    return (
      <p className="flex flex-wrap gap-6 text-sm tracking-[0.18em] text-muted-foreground uppercase">
        {words.map((word) => (
          <span key={word}>{word}</span>
        ))}
      </p>
    )
  }

  const line = [...words, ...words]
  return (
    <div className="overflow-hidden">
      <motion.div
        className="flex w-max gap-10 py-3 text-sm tracking-[0.18em] text-muted-foreground uppercase"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      >
        {line.map((word, index) => (
          <span key={`${word}-${index}`}>{word}</span>
        ))}
      </motion.div>
    </div>
  )
}

const cardEnter = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" as const },
  },
}

function SeasonTabs({
  seasonId,
  onSelect,
  idPrefix,
}: {
  seasonId: SeasonId
  onSelect: (id: SeasonId) => void
  idPrefix: string
}) {
  const press = "h-10 cursor-pointer px-4 active:scale-[0.97]"

  return (
    <div role="tablist" aria-label="Сезон" className="inline-flex gap-2 rounded-xl bg-muted p-1">
      <Button
        id={`${idPrefix}-winter`}
        role="tab"
        type="button"
        size="lg"
        aria-selected={seasonId === "winter"}
        aria-controls="panel-season"
        variant={seasonId === "winter" ? "default" : "outline"}
        className={press}
        onClick={() => onSelect("winter")}
      >
        <motion.span
          className="inline-flex"
          animate={
            seasonId === "winter"
              ? { rotate: [0, -14, 10, 0], y: [0, -3, 0] }
              : { rotate: 0, y: 0 }
          }
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <Snowflake data-icon="inline-start" />
        </motion.span>
        Зима
      </Button>
      <Button
        id={`${idPrefix}-summer`}
        role="tab"
        type="button"
        size="lg"
        aria-selected={seasonId === "summer"}
        aria-controls="panel-season"
        variant={seasonId === "summer" ? "default" : "outline"}
        className={press}
        onClick={() => onSelect("summer")}
      >
        <motion.span
          className="inline-flex"
          animate={
            seasonId === "summer"
              ? { rotate: [0, 18, 0], scale: [1, 1.12, 1] }
              : { rotate: 0, scale: 1 }
          }
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <Sun data-icon="inline-start" />
        </motion.span>
        Лето
      </Button>
    </div>
  )
}

function FactCard({
  fact,
  open,
  onOpen,
}: {
  fact: Fact
  open: boolean
  onOpen: () => void
}) {
  return (
    <Card
      className={`effect-transform h-full cursor-pointer transition-transform duration-200 ease-out hover:-translate-y-1 ${open ? "ring-2 ring-primary" : ""}`}
      onClick={onOpen}
    >
      <CardHeader>
        <CardTitle>{fact.title}</CardTitle>
        <CardDescription>{fact.summary}</CardDescription>
      </CardHeader>
      <CardContent>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={open ? "body" : "hint"}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            {open
              ? fact.body
              : "Нажмите карточку, чтобы прочитать этот кусок сезона."}
          </motion.p>
        </AnimatePresence>
      </CardContent>
      <CardFooter>
        <Button
          type="button"
          size="sm"
          variant={open ? "default" : "outline"}
          aria-pressed={open}
          className="active:scale-[0.97]"
          onClick={onOpen}
        >
          {open ? "Открыто" : "Читать"}
        </Button>
        <span className="ml-auto text-muted-foreground">{fact.place}</span>
      </CardFooter>
    </Card>
  )
}

function App() {
  const [seasonId, setSeasonId] = useState<SeasonId>("winter")
  const [factTitle, setFactTitle] = useState(seasons.winter.facts[0].title)
  const [rhythmTitle, setRhythmTitle] = useState(seasons.winter.rhythm[0].title)
  const [frameId, setFrameId] = useState(yearFrames[0].id)
  const reduced = useReducedMotion()
  const season = seasons[seasonId]
  const frames = yearFrames.filter((frame) => frame.name === season.label)
  const frame = frames.find((item) => item.id === frameId) ?? frames[0]
  const seasonQuestions = questions[seasonId]

  function selectSeason(next: SeasonId, scroll: boolean) {
    if (next !== seasonId) {
      const nextSeason = seasons[next]
      const nextFrame = yearFrames.find((item) => item.name === nextSeason.label)
      setSeasonId(next)
      setFactTitle(nextSeason.facts[0].title)
      setRhythmTitle(nextSeason.rhythm[0].title)
      if (nextFrame) setFrameId(nextFrame.id)
    }
    if (!scroll) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    document.getElementById("seasons")?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    })
  }

  return (
    <MotionConfig reducedMotion="user">
      <FloatingNav navItems={navItems} />
      <main className="bg-background text-foreground">
        <header
          id="top"
          className="relative isolate min-h-[100svh] overflow-hidden"
        >
          <div className="pointer-events-none absolute inset-0">
            <Aurora
              lightMode
              colorStops={season.aurora}
              amplitude={1.15}
              blend={0.55}
              speed={reduced ? 0 : 1.15}
              height={0.62}
              layers={2}
              brightness={1}
            />
          </div>
          <Spotlight
            key={season.id}
            className="-top-40 left-0 md:-top-20 md:left-60"
            fill={season.spotlight}
          />
          <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-6 pt-28 pb-16">
            <motion.div
              {...reveal}
              className="max-w-3xl rounded-2xl bg-background/80 p-6 backdrop-blur-md sm:p-10"
            >
              <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
                Тихоокеанский морж
              </p>
              <MaskedHeading
                key={season.id}
                text="Как моржи проводят зиму и лето"
                tag="h1"
                src={seasonWash(season.aurora)}
                reveal="rise"
                trigger="mount"
                drift={reduced ? 0 : 0.8}
                parallax={reduced ? 0 : 0.35}
                spotlight
                outline
                outlineWidth={1.25}
                duration={0.7}
                className="mt-3 font-serif text-4xl leading-[1.05] sm:text-6xl"
              />
              <TextGenerateEffect
                key={`${season.id}-line`}
                words={season.line}
                duration={0.45}
              />
              <div className="mt-8">
                <SeasonTabs
                  idPrefix="hero-tab"
                  seasonId={seasonId}
                  onSelect={(id) => selectSeason(id, true)}
                />
              </div>
              <p aria-live="polite" className="mt-4 text-sm text-muted-foreground">
                {season.blurb}
              </p>
            </motion.div>
          </div>
        </header>

        <div className="border-y bg-muted/60">
          <SeasonRibbon key={season.id} words={season.ribbon} paused={reduced} />
        </div>

        <section id="seasons" className="scroll-mt-28 px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <div className="sticky top-24 z-30 mb-8 flex justify-center">
              <div className="rounded-xl bg-background/90 p-1 shadow-sm backdrop-blur-md">
                <SeasonTabs
                  idPrefix="section-tab"
                  seasonId={seasonId}
                  onSelect={(id) => selectSeason(id, false)}
                />
              </div>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={season.id}
                id="panel-season"
                role="tabpanel"
                aria-labelledby={`section-tab-${season.id}`}
                initial="hidden"
                animate="show"
                exit="hidden"
                variants={{
                  hidden: { opacity: 0, y: 36 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.45,
                      ease: "easeOut",
                      staggerChildren: 0.07,
                    },
                  },
                }}
              >
                <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
                  {season.label}
                </p>
                <h2 className="mt-3 max-w-3xl font-serif text-3xl leading-tight text-balance sm:text-4xl">
                  <AuroraText colors={season.aurora} speed={1.6}>
                    {season.id === "winter"
                      ? "Жизнь на дрейфующей льдине"
                      : "Жизнь на берегу, когда лёд ушёл"}
                  </AuroraText>
                </h2>
                <BlurText
                  key={season.id}
                  text={season.lead}
                  animateBy="words"
                  effect="drift"
                  trigger="load"
                  stepDuration={0.28}
                  className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground"
                />
                <motion.div
                  className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.07 } },
                  }}
                >
                  {season.facts.map((fact) => (
                    <motion.div key={fact.title} variants={cardEnter}>
                      <FactCard
                        fact={fact}
                        open={fact.title === factTitle}
                        onOpen={() => setFactTitle(fact.title)}
                      />
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        <section id="habits" className="relative scroll-mt-28 overflow-hidden bg-muted px-6 py-20">
          {reduced ? null : (
            <Particles
              key={season.id}
              className="absolute inset-0"
              quantity={90}
              size={0.7}
              color={season.spotlight}
              vx={0.08}
              vy={-0.2}
            />
          )}
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <motion.div {...reveal}>
              <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
                Один жест сезона
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">
                Куда девается дом
              </h2>
              <motion.div
                className="mt-6 max-w-sm"
                animate={reduced ? { y: 0 } : { y: [0, -18, 0] }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  repeatType: "mirror",
                  ease: "easeOut",
                }}
              >
                <EvervaultCard text={season.mark} />
              </motion.div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                {season.markNote}
              </p>
            </motion.div>
            <motion.div {...reveal}>
              <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
                Год из четырёх кадров
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">
                Колода сезонов
              </h2>
              <div className="mt-6 flex flex-wrap gap-2">
                {frames.map((item) => (
                  <Button
                    key={item.id}
                    type="button"
                    size="sm"
                    variant={item.id === frame.id ? "default" : "outline"}
                    aria-pressed={item.id === frame.id}
                    className="active:scale-[0.97]"
                    onClick={() => setFrameId(item.id)}
                  >
                    {item.designation}
                  </Button>
                ))}
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={frame.id}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                >
                  <Card className="mt-4 max-w-md">
                    <CardHeader>
                      <CardTitle>{frame.designation}</CardTitle>
                      <CardDescription>{frame.name}</CardDescription>
                    </CardHeader>
                    <CardContent>{frame.content}</CardContent>
                    <CardFooter>Кадр этого сезона</CardFooter>
                  </Card>
                </motion.div>
              </AnimatePresence>
              <div className="relative mt-8 h-80">
                <div className="absolute top-8 left-0">
                  <CardStack key={season.id} items={frames} />
                </div>
              </div>
            </motion.div>
          </div>

          <div className="relative z-10 mx-auto mt-8 max-w-6xl">
            <h3 className="font-serif text-2xl">Сутки этого сезона</h3>
            <AnimatePresence mode="wait">
              <motion.div
                key={season.id}
                className="mt-6 grid gap-4 md:grid-cols-3"
                initial="hidden"
                animate="show"
                exit="hidden"
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { staggerChildren: 0.08, duration: 0.4, ease: "easeOut" },
                  },
                }}
              >
                {season.rhythm.map((fact) => (
                  <motion.div key={fact.title} variants={cardEnter}>
                    <FactCard
                      fact={fact}
                      open={fact.title === rhythmTitle}
                      onOpen={() => setRhythmTitle(fact.title)}
                    />
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        <section id="questions" className="relative scroll-mt-28 overflow-hidden px-6 py-20">
          {reduced ? null : (
            <BackgroundBeams className="pointer-events-none opacity-80" />
          )}
          <div className="relative z-10 mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <motion.div {...reveal}>
              <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
                Короткие ответы
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">
                Что обычно путают
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Зима и лето моржа — это не смена шубы по календарю. Это смена
                опоры: лёд над кормом или берег, когда льда уже нет.
              </p>
            </motion.div>
            <Accordion
              key={season.id}
              defaultValue={[seasonQuestions[0].value]}
              className="max-w-2xl"
            >
              {seasonQuestions.map((item) => (
                <AccordionItem key={item.value} value={item.value}>
                  <AccordionTrigger>{item.title}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <footer className="border-t px-6 py-8">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm text-muted-foreground">
              Тихоокеанский морж: зима на льду Берингова моря и лето на берегах
              Чукотки и Аляски.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant={seasonId === "winter" ? "default" : "outline"}
                aria-pressed={seasonId === "winter"}
                className="active:scale-[0.97]"
                onClick={() => selectSeason("winter", true)}
              >
                <Snowflake data-icon="inline-start" />
                Зима
              </Button>
              <Button
                type="button"
                variant={seasonId === "summer" ? "default" : "outline"}
                aria-pressed={seasonId === "summer"}
                className="active:scale-[0.97]"
                onClick={() => selectSeason("summer", true)}
              >
                <Sun data-icon="inline-start" />
                Лето
              </Button>
              <nav aria-label="По странице" className="flex gap-4 px-2 text-sm">
                <a href="#seasons" className="hover:text-foreground">
                  Сезоны
                </a>
                <a href="#habits" className="hover:text-foreground">
                  Повадки
                </a>
                <a href="#questions" className="hover:text-foreground">
                  Вопросы
                </a>
              </nav>
            </div>
          </div>
        </footer>
      </main>
    </MotionConfig>
  )
}

export default App
