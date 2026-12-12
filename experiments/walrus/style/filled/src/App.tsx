import { useState, type ReactNode } from "react"
import { MotionConfig, motion, useReducedMotion } from "motion/react"
import Aurora from "@/components/Aurora"
import BlurText from "@/components/BlurText"
import { FloatingNav } from "@/components/ui/floating-navbar"
import { Spotlight } from "@/components/ui/spotlight"
import { Particles } from "@/components/ui/particles"
import { AuroraText } from "@/components/ui/aurora-text"
import { CardStack } from "@/components/ui/card-stack"
import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

type SeasonId = "winter" | "summer"

type SeasonCard = {
  title: string
  text: string
  note: string
  detail: string
}

type Season = {
  id: SeasonId
  label: string
  kicker: string
  lead: string
  story: string
  facts: { label: string; value: string }[]
  day: string[]
  cards: SeasonCard[]
}

const seasons: Season[] = [
  {
    id: "winter",
    label: "Зима",
    kicker: "Платформа — паковый лёд",
    lead: "Зимой морж держится льда, под которым есть чем кормиться. Льдина нужна как место отдыха между погружениями, а не как отдельная страна.",
    story:
      "Тихоокеанский морж собирается в Беринговом море, вдоль кромки. Атлантический остаётся у льда и полыней Баренцева и Карского морей, у Шпицбергена, Земли Франца-Иосифа и в проливе Дейвиса. Полезный лёд стоит над шельфом: дно обычно ближе примерно 80 метров, и до него можно донырнуть. Над большой глубиной льдина уже не помогает — корм остаётся слишком далеко.",
    facts: [
      { label: "Платформа", value: "Паковый лёд и полыньи" },
      { label: "Море", value: "Берингово; Баренцево и Карское" },
      { label: "Свет", value: "Короткий день" },
      { label: "Рядом", value: "Небольшие группы на льдине" },
    ],
    day: [
      "Стадо лежит на льду между кормёжками. На одной льдине теснее, чем кажется издали, но это ещё не летний берег.",
      "Зверь соскальзывает в полынью, достаёт со дна моллюсков, червей и других донных животных и возвращается на лёд.",
      "На льдину он забирается, опираясь на клыки. Кромка при этом двигается, и место отдыха остаётся над кормом.",
    ],
    cards: [
      {
        title: "Кромка над шельфом",
        text: "Зимний лёд работает только там, где под ним мелкое море. Морж следует за кромкой, а не за календарём.",
        note: "Платформа над кормом",
        detail:
          "Если лёд уносит на глубину, стадо на нём не остаётся: без дна под льдиной зимняя платформа теряет смысл.",
      },
      {
        title: "Один и тот же стол",
        text: "Зимой еда та же, что и летом: в основном донные беспозвоночные, прежде всего двустворчатые моллюски. Раковину не глотают целиком — мягкое тело высасывают.",
        note: "Кормёжка не останавливается",
        detail:
          "Зимой морж так же высасывает мягкое тело моллюска и оставляет раковину на дне. Отдельного зимнего меню нет.",
      },
      {
        title: "До весенних родов",
        text: "Телята появляются на льду позже, с апреля по июнь. Зима для самки — конец беременности и кормёжка у кромки, а не сами роды.",
        note: "Роды ещё впереди",
        detail:
          "С апреля по июнь самка рожает на льду. До этого зима у кромки — кормёжка и ожидание, а не сами роды.",
      },
    ],
  },
  {
    id: "summer",
    label: "Лето",
    kicker: "Платформа — берег",
    lead: "Летом лёд отступает. Там, где он уходит с шельфа, отдыхать приходится на суше. Берег заменяет льдину и не заменяет море.",
    story:
      "Тихоокеанские самки и молодняк идут за отступающим льдом в Чукотское море. Если кромка уходит севернее шельфа, они выходят на берег Чукотки и Аляски. Взрослые самцы часто проводят лето южнее, на залежках Берингова моря. Атлантический морж и без этого давно ложится на сушу: Шпицберген, Земля Франца-Иосифа, Новая Земля, Гренландия, арктическая Канада.",
    facts: [
      { label: "Платформа", value: "Береговая залежка" },
      { label: "Море", value: "Чукотское и знакомые летние берега" },
      { label: "Свет", value: "Длинный, почти непрерывный день" },
      { label: "Рядом", value: "Плотная масса тел на узком пляже" },
    ],
    day: [
      "Большая часть отдыха проходит на берегу. Животные лежат вплотную: так тяжёлое стадо помещается на полоске гальки и песка.",
      "На залежке не едят. С неё уходят к отмелям, кормятся у дна и возвращаются тем же берегом.",
      "Летом идёт линька. Жир, который держит тепло в ледяной воде, на прогретом берегу мешает его отдавать, поэтому звери остаются ближе к воде.",
    ],
    cards: [
      {
        title: "Залежка",
        text: "Летний берег — это отдых большой массой. Теснота здесь обычное устройство стада, а не случайная толпа.",
        note: "Льдину сменил берег",
        detail:
          "На узком пляже тела лежат вплотную. Так тяжёлое стадо отдыхает, когда льдины над шельфом уже нет.",
      },
      {
        title: "Рейс к отмели",
        text: "Кормовые выходы идут от залежки к мелководью и обратно. Меняется только путь от места лёжки до дна.",
        note: "Еда по-прежнему в море",
        detail:
          "С берега уходят кормиться на отмель и возвращаются на ту же залежку. На гальке не едят.",
      },
      {
        title: "Линька и тепло",
        text: "Смена кожи приходится на лето. На открытом берегу стадо ищет прохладу у кромки прибоя, а не уходит от воды вглубь суши.",
        note: "Светлый и тёплый сезон",
        detail:
          "Линька идёт летом. Из-за толстого жира на прогретом берегу звери держатся у воды, а не уходят вглубь суши.",
      },
    ],
  },
]

const yearCards: SeasonCard[] = [
  {
    title: "Зимний лёд",
    text: "Паковый лёд над шельфом — зимняя постель. С него удобно нырять и на него же возвращаться, пока дно остаётся досягаемым.",
    note: "Берингово, Баренцево, Карское",
    detail:
      "В Беринговом море это зимняя картина тихоокеанского моржа. В Баренцевом и Карском — атлантического: лёд и полыньи над шельфом.",
  },
  {
    title: "Летний берег",
    text: "Когда лёд больше не лежит над кормом, масса тел собирается на берегу. У атлантического моржа такие залежки — давнишняя летняя привычка.",
    note: "Чукотка, Аляска, Шпицберген",
    detail:
      "На Чукотке и Аляске берег принимает самок и молодняк, когда кромка уходит с шельфа. На Шпицбергене залежки на суше — обычное лето.",
  },
  {
    title: "Общее дно",
    text: "Сезон не меняет меню. И зимой, и летом морж кормится на мелководном шельфе, в основном моллюсками и другими донными животными.",
    note: "Одна еда, две дороги к ней",
    detail:
      "И с льдины, и с пляжа нырок заканчивается на дне. Меняется только старт: полынья или прибой.",
  },
  {
    title: "Телёнок между сезонами",
    text: "Детёныш рождается на льду весной и остаётся с матерью, когда стадо переходит на берег. Молоко остаётся основной едой больше года и часто до двух лет.",
    note: "От кромки к залежке",
    detail:
      "Весенний лёд — место рождения. Летний берег — место, куда телёнок приходит с матерью и где молоко остаётся его едой ещё долго.",
  },
]

const places = [
  {
    id: "bering",
    label: "Берингово море",
    text: "Зимний дом тихоокеанского моржа. Кромка льда здесь долго стоит над шельфом, и стадо кормится, не выходя на берег.",
  },
  {
    id: "chukchi",
    label: "Чукотское море",
    text: "Летний путь самок и молодняка. Пока лёд ещё над мелководьем, они держатся кромки. Когда лёд уходит севернее шельфа, залежки появляются на берегах Чукотки и Аляски.",
  },
  {
    id: "svalbard",
    label: "Шпицберген",
    text: "Атлантический морж использует и лёд, и берег. Летом залежки на суше здесь обычны, а зимой звери остаются у льда и полыней.",
  },
]

const lightCopy = {
  winter:
    "Зимой над кромкой день короткий. Кормёжка укладывается в немногие светлые часы, а на льду стадо проводит и тёмное время.",
  summer:
    "Летом над залежками светло почти круглые сутки. В этом длинном дне и лежат на берегу, и уходят к отмели.",
}

const seasonStack = [
  {
    id: 1,
    name: "Зима",
    designation: "Паковый лёд",
    content: (
      <p>
        Стадо лежит на льдине над шельфом и между отдыхом ныряет ко дну.
      </p>
    ),
  },
  {
    id: 2,
    name: "Лето",
    designation: "Береговая залежка",
    content: (
      <p>
        Когда лёд уходит с шельфа, та же масса тел собирается на берегу.
      </p>
    ),
  },
  {
    id: 3,
    name: "Дно",
    designation: "Оба сезона",
    content: (
      <p>Меню не меняется: моллюски и другие животные морского дна.</p>
    ),
  },
]

const coldLight = ["#d5e6f2", "#7eafd4", "#3d6f99", "#eef5f8"]

const questions = [
  {
    value: "platform",
    title: "Почему зимой моржи на льду, а не на берегу?",
    answer:
      "Лёд над шельфом ставит место отдыха прямо над едой. Пока такая кромка есть, на неё и ложатся. Берег становится главной платформой, когда этот лёд уходит, а у многих атлантических моржей — ещё и обычным летним местом залежки.",
  },
  {
    value: "feeding",
    title: "Лето — это отдых без кормёжки?",
    answer:
      "Нет. На залежке лежат и линяют, а едят в море. Летом путь длиннее: от пляжа до отмели и обратно. Зимой тот же нырок начинается с льдины.",
  },
  {
    value: "populations",
    title: "Одинаково ли проводят год тихоокеанский и атлантический морж?",
    answer:
      "Рисунок один: лёд там, где под ним мелкое дно, и берег, когда льда над кормом нет. Моря разные. Тихоокеанский морж зимует в Беринговом море и летом уходит к Чукотке и Аляске. Атлантический держится Баренцева и Карского морей, Гренландии и канадской Арктики и давно использует береговые залежки.",
  },
  {
    value: "calf",
    title: "Когда рождается телёнок и как это связано с зимой и летом?",
    answer:
      "Роды проходят на льду с апреля по июнь, после зимы у кромки. Дальше телёнок идёт с матерью на летний берег. Кормление молоком часто тянется до второго года, так что один детёныш застаёт и лёд, и сушу.",
  },
  {
    value: "menu",
    title: "Чем морж кормится зимой и чем летом?",
    answer:
      "В оба сезона основа рациона — донные беспозвоночные, в первую очередь двустворчатые моллюски. Смена льда на берег не переключает его на другую еду.",
  },
]

const navItems = [
  { name: "Сезоны", link: "#seasons" },
  { name: "Моря", link: "#places" },
  { name: "Год", link: "#year" },
  { name: "Вопросы", link: "#questions" },
]

function openSeason(id: SeasonId, scroll: boolean) {
  if (scroll) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    document.getElementById("seasons")?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
    })
  }
  return id
}

function Enter({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: "easeOut", delay }}
    >
      {children}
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
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.28, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  )
}

function Swap({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  )
}

function FactCard({
  card,
  delay,
  selected,
  onSelect,
}: {
  card: SeasonCard
  delay: number
  selected: boolean
  onSelect: () => void
}) {
  return (
    <Reveal delay={delay} className="h-full">
      <Card className="h-full transition-transform duration-200 ease-out hover:-translate-y-1 motion-reduce:transform-none">
        <CardHeader>
          <CardTitle>{card.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p>{card.text}</p>
          <p className="mt-3 text-muted-foreground">{card.note}</p>
        </CardContent>
        <CardFooter>
          <Button
            type="button"
            size="sm"
            variant={selected ? "default" : "outline"}
            aria-pressed={selected}
            onClick={onSelect}
          >
            {selected ? "Открыто" : "Открыть"}
          </Button>
        </CardFooter>
      </Card>
    </Reveal>
  )
}

export default function App() {
  const [seasonId, setSeasonId] = useState<SeasonId>("winter")
  const [topic, setTopic] = useState(seasons[0].cards[0].title)
  const [placeId, setPlaceId] = useState(places[0].id)
  const [yearTitle, setYearTitle] = useState(yearCards[0].title)
  const [light, setLight] = useState<SeasonId>("winter")
  const reduce = useReducedMotion()
  const season = seasons.find((item) => item.id === seasonId) ?? seasons[0]
  const topicCard =
    season.cards.find((card) => card.title === topic) ?? season.cards[0]
  const place = places.find((item) => item.id === placeId) ?? places[0]
  const year = yearCards.find((card) => card.title === yearTitle) ?? yearCards[0]

  function selectSeason(id: SeasonId) {
    const next = seasons.find((item) => item.id === id) ?? seasons[0]
    setSeasonId(next.id)
    setTopic(next.cards[0].title)
  }

  return (
    <MotionConfig reducedMotion="user">
      <FloatingNav navItems={navItems} />
      <main>
        <header
          id="top"
          className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-background"
        >
          <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
            <Aurora
              className="h-full"
              lightMode
              colorStops={coldLight}
              amplitude={1}
              speed={0.8}
              blend={0.55}
              opacity={0.8}
              mouseInteraction
              paused={reduce === true}
            />
          </div>
          <Spotlight
            className="-top-40 left-0 z-[1] md:left-40"
            fill="var(--primary)"
          />
          <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-28 pb-16 md:pb-24">
            <Enter>
              <AuroraText
                className="text-sm font-medium tracking-wide"
                colors={coldLight}
                speed={1.6}
              >
                Odobenus rosmarus
              </AuroraText>
            </Enter>
            <h1 className="mt-4 max-w-4xl">
              <BlurText
                text="Зима на льду, лето на берегу"
                animateBy="words"
                direction="bottom"
                trigger="load"
                className="font-serif text-5xl leading-[1.05] font-semibold tracking-tight text-foreground md:text-7xl"
              />
            </h1>
            <Enter delay={0.12}>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                Морж не проводит год в одном месте. Зимой стадо отдыхает на
                паковых льдинах над шельфом. Летом, когда лёд уходит, та же
                масса тел собирается на берегу. Кормёжка у дна не прекращается
                ни в один из сезонов.
              </p>
            </Enter>
            <Enter delay={0.18}>
              <div className="mt-12 grid gap-8 border-t border-border pt-8 sm:grid-cols-3">
                <div>
                  <p className="font-serif text-xl text-foreground">Лёд</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Зимняя платформа. С неё ныряют ко дну и на неё же
                    возвращаются, пока лёд стоит над мелководьем.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    className="mt-4"
                    onClick={() => {
                      selectSeason("winter")
                      openSeason("winter", true)
                    }}
                  >
                    Читать про зиму
                  </Button>
                </div>
                <div>
                  <p className="font-serif text-xl text-foreground">Берег</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Летняя залежка. Узкая полоса суши принимает стадо, когда
                    льда над кормом больше нет.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    className="mt-4"
                    onClick={() => {
                      selectSeason("summer")
                      openSeason("summer", true)
                    }}
                  >
                    Читать про лето
                  </Button>
                </div>
                <div>
                  <p className="font-serif text-xl text-foreground">
                    Холодный свет
                  </p>
                  <Swap key={light}>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {lightCopy[light]}
                    </p>
                  </Swap>
                  <Button
                    type="button"
                    variant="outline"
                    className="mt-4"
                    aria-pressed={light === "summer"}
                    onClick={() =>
                      setLight((current) =>
                        current === "winter" ? "summer" : "winter",
                      )
                    }
                  >
                    {light === "winter" ? "Показать лето" : "Показать зиму"}
                  </Button>
                </div>
              </div>
            </Enter>
          </div>
        </header>

        <section className="border-t border-border bg-background">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:py-28">
            <Reveal>
              <h2 className="font-serif text-3xl leading-tight font-semibold tracking-tight md:text-4xl">
                Две платформы, одно мелкое море
              </h2>
              <div className="mt-10 h-72">
                <CardStack items={seasonStack} />
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
                <p>
                  Год моржа удобно читать не по месяцам, а по тому, на чём он
                  лежит. Платформа меняется: сначала паковый лёд, потом берег.
                  Привычка кормиться у дна остаётся.
                </p>
                <p>
                  Поэтому зима — это не сон, и лето — не каникулы. В оба сезона
                  животное ныряет за моллюсками. Отличается дорога от места
                  отдыха до дна и то, сколько тел помещается рядом.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="places" className="border-t border-border bg-background">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
            <Reveal>
              <p className="text-sm font-medium text-primary">Моря</p>
              <h2 className="mt-3 max-w-3xl font-serif text-3xl leading-tight font-semibold tracking-tight md:text-5xl">
                Где зима и лето проходят на самом деле
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-3">
              {places.map((item) => {
                const selected = item.id === place.id
                return (
                  <Button
                    key={item.id}
                    type="button"
                    variant={selected ? "default" : "outline"}
                    aria-pressed={selected}
                    onClick={() => setPlaceId(item.id)}
                  >
                    {item.label}
                  </Button>
                )
              })}
            </div>
            <Swap key={place.id} className="mt-8 max-w-3xl">
              <p className="text-lg leading-relaxed text-foreground" aria-live="polite">
                {place.text}
              </p>
            </Swap>
          </div>
        </section>

        <section id="seasons" className="relative overflow-hidden border-t border-border bg-muted/40">
          {reduce ? null : (
            <Particles
              className="absolute inset-0"
              quantity={90}
              size={0.8}
              color="#3d6f99"
              vy={-0.28}
              vx={0.06}
            />
          )}
          <div className="relative z-10 mx-auto max-w-6xl px-6 py-20 md:py-28">
            <Reveal>
              <p className="text-sm font-medium text-primary">Сезоны</p>
              <h2 className="mt-3 max-w-3xl font-serif text-3xl leading-tight font-semibold tracking-tight md:text-5xl">
                Как проходит зима и как проходит лето
              </h2>
            </Reveal>

            <div
              role="tablist"
              aria-label="Сезон"
              className="mt-10 flex flex-wrap gap-3"
            >
              {seasons.map((item) => {
                const selected = item.id === season.id
                return (
                  <Button
                    key={item.id}
                    id={`tab-${item.id}`}
                    type="button"
                    role="tab"
                    size="lg"
                    variant={selected ? "default" : "outline"}
                    aria-selected={selected}
                    aria-controls="season-panel"
                    className="min-w-28"
                    onClick={() => selectSeason(item.id)}
                  >
                    {item.label}
                  </Button>
                )
              })}
            </div>

            <Swap key={season.id}>
            <div
              id="season-panel"
              role="tabpanel"
              aria-labelledby={`tab-${season.id}`}
              data-season={season.id}
              className="mt-10"
            >
                <p className="text-sm font-medium text-primary" aria-live="polite">
                  Открыт сезон: {season.label}. {season.kicker}
                </p>
                <p className="mt-4 max-w-3xl font-serif text-2xl leading-snug text-foreground md:text-3xl">
                  {season.lead}
                </p>
                <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground">
                  {season.story}
                </p>

                <dl className="mt-10 grid gap-6 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
                  {season.facts.map((fact, index) => (
                    <motion.div
                      key={fact.label}
                      initial={reduce ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.28,
                        ease: "easeOut",
                        delay: reduce ? 0 : 0.05 * index,
                      }}
                    >
                      <dt className="text-sm text-muted-foreground">
                        {fact.label}
                      </dt>
                      <dd className="mt-2 font-medium text-foreground">
                        {fact.value}
                      </dd>
                    </motion.div>
                  ))}
                </dl>

                <ol className="mt-10 max-w-3xl space-y-4">
                  {season.day.map((step, index) => (
                    <motion.li
                      key={step}
                      className="flex gap-4 leading-relaxed"
                      initial={reduce ? false : { opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.28,
                        ease: "easeOut",
                        delay: reduce ? 0 : 0.08 * index,
                      }}
                    >
                      <span className="font-serif text-lg text-primary">
                        0{index + 1}
                      </span>
                      <span className="text-muted-foreground">{step}</span>
                    </motion.li>
                  ))}
                </ol>

                <div className="mt-10 grid gap-4 md:grid-cols-3">
                  {season.cards.map((card) => {
                    const selected = card.title === topicCard.title
                    return (
                      <Card
                        key={card.title}
                        className="h-full transition-transform duration-200 ease-out hover:-translate-y-1 motion-reduce:transform-none"
                      >
                        <CardHeader>
                          <CardTitle>{card.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p>{card.text}</p>
                        </CardContent>
                        <CardFooter>
                          <Button
                            type="button"
                            size="sm"
                            variant={selected ? "default" : "outline"}
                            aria-pressed={selected}
                            onClick={() => setTopic(card.title)}
                          >
                            {selected ? "Открыто" : "Подробнее"}
                          </Button>
                        </CardFooter>
                      </Card>
                    )
                  })}
                </div>
                <Swap key={topicCard.title} className="mt-8 max-w-3xl">
                  <p className="leading-relaxed text-foreground" aria-live="polite">
                    {topicCard.detail}
                  </p>
                </Swap>
            </div>
            </Swap>
          </div>
        </section>

        <section id="year" className="border-t border-border bg-background">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
            <Reveal>
              <p className="text-sm font-medium text-primary">Год на шельфе</p>
              <h2 className="mt-3 max-w-3xl font-serif text-3xl leading-tight font-semibold tracking-tight md:text-5xl">
                Что остаётся, когда платформа меняется
              </h2>
              <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">
                Лёд, берег и телёнок связаны одним шельфом. Ниже — четыре опоры
                года, которые держатся и зимой, и летом, даже если лежать
                приходится уже на другом месте.
              </p>
            </Reveal>
            <div className="mt-12 grid gap-4 md:grid-cols-2">
              {yearCards.map((card, index) => (
                <FactCard
                  key={card.title}
                  card={card}
                  delay={index * 0.05}
                  selected={card.title === year.title}
                  onSelect={() => setYearTitle(card.title)}
                />
              ))}
            </div>
            <Swap key={year.title} className="mt-8 max-w-3xl">
              <p className="leading-relaxed text-foreground" aria-live="polite">
                {year.detail}
              </p>
            </Swap>
          </div>
        </section>

        <section id="questions" className="border-t border-border bg-muted/40">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] md:py-28">
            <Reveal>
              <p className="text-sm font-medium text-primary">Вопросы</p>
              <h2 className="mt-3 font-serif text-3xl leading-tight font-semibold tracking-tight md:text-4xl">
                Коротко о том, что путают в этом годе
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Зиму часто принимают за спячку, а лето — за простой отдых на
                пляже. Ни то ни другое не описывает моржа.
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <Accordion defaultValue={["platform"]}>
                {questions.map((item) => (
                  <AccordionItem key={item.value} value={item.value}>
                    <AccordionTrigger>{item.title}</AccordionTrigger>
                    <AccordionContent>
                      <p>{item.answer}</p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-serif text-xl text-foreground">Морж</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Зима на паковом льду над шельфом. Лето на береговой залежке.
              Кормёжка у дна — в оба сезона.
            </p>
          </div>
          <nav aria-label="Внизу страницы" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <a className="text-muted-foreground transition-opacity duration-200 ease-out hover:text-foreground" href="#seasons">
              Сезоны
            </a>
            <a className="text-muted-foreground transition-opacity duration-200 ease-out hover:text-foreground" href="#places">
              Моря
            </a>
            <a className="text-muted-foreground transition-opacity duration-200 ease-out hover:text-foreground" href="#year">
              Год
            </a>
            <a className="text-muted-foreground transition-opacity duration-200 ease-out hover:text-foreground" href="#questions">
              Вопросы
            </a>
            <a className="text-muted-foreground transition-opacity duration-200 ease-out hover:text-foreground" href="#top">
              К началу
            </a>
          </nav>
        </div>
      </footer>
    </MotionConfig>
  )
}
