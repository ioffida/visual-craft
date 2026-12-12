import { useEffect, useState } from "react"
import { CalendarRange, CircleHelp, Snowflake, SunMedium } from "lucide-react"
import { useReducedMotion } from "motion/react"

import Aurora from "@/components/Aurora"
import AnimatedContent from "@/components/AnimatedContent"
import BlurText from "@/components/BlurText"
import ClickSpark from "@/components/ClickSpark"
import {
  Announcement,
  AnnouncementTag,
  AnnouncementTitle,
} from "@/components/kibo-ui/announcement"
import { AnimatedBackground } from "@/components/ui/animated-background"
import { AuroraText } from "@/components/ui/aurora-text"
import { BackgroundBeams } from "@/components/ui/background-beams"
import { Floating3DParticles } from "@/components/ui/floating-3d-particles"
import { Magnetic } from "@/components/ui/magnetic"
import { MorphingText } from "@/components/ui/morphing-text"
import { Particles } from "@/components/ui/particles"
import { Spotlight } from "@/components/ui/spotlight"
import { TextEffect } from "@/components/ui/text-effect"
import { WarpBackground } from "@/components/ui/warp-background"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { FloatingNav } from "@/components/ui/floating-navbar"
import { HeroHighlight, Highlight } from "@/components/ui/hero-highlight"
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards"
import { MagicCard } from "@/components/ui/magic-card"
import { Meteors } from "@/components/ui/meteors"
import { ScrollProgress } from "@/components/ui/scroll-progress"
import { SparklesCore } from "@/components/ui/sparkles"
import { TextLoop } from "@/components/ui/text-loop"
import { TextReveal } from "@/components/ui/text-reveal"
import { TracingBeam } from "@/components/ui/tracing-beam"
import { WavyBackground } from "@/components/ui/wavy-background"
import { AnimatedTabs } from "@/components/velora/animated-tabs"
import { CardStack } from "@/components/velora/card-stack"
import { FlickeringGrid } from "@/components/velora/flickering-grid"
import { Lamp } from "@/components/velora/lamp"
import { LightRays } from "@/components/velora/light-rays"
import { TextHighlighter } from "@/components/velora/text-highlighter"
import { TextShimmer } from "@/components/velora/text-shimmer"
import { Typewriter } from "@/components/velora/typewriter"

type Season = "winter" | "summer"
type Topic = "food" | "rest" | "calf"

const seasonNotes = [
  {
    quote:
      "Тихоокеанский морж зимует на льду Берингова моря, рядом с мелководьем, где можно кормиться у дна.",
    name: "Берингово море",
    title: "Зима",
  },
  {
    quote:
      "Льдина — площадка для отдыха между погружениями. На ней стадо лежит, пока морж снова не нырнёт за моллюсками.",
    name: "Льдина",
    title: "Зима",
  },
  {
    quote:
      "Летом лёд отступает к северу. Если до шельфа с него уже не дотянуться, моржи выходят на берег.",
    name: "Отступление льда",
    title: "Лето",
  },
  {
    quote:
      "Крупные летние лежбища известны на побережьях Чукотки и Аляски.",
    name: "Береговые лежбища",
    title: "Лето",
  },
  {
    quote:
      "И зимой, и летом основная еда — донные беспозвоночные, прежде всего двустворчатые моллюски.",
    name: "Кормёжка",
    title: "Круглый год",
  },
  {
    quote:
      "Бивни помогают вытащить тяжёлое тело из воды на лёд или на камни.",
    name: "Бивни",
    title: "Круглый год",
  },
]

const bodyFacts = [
  {
    title: "Жир",
    body: "Толстый слой подкожного жира держит тепло и на ледяном ветру, и в холодной воде у берега.",
    foot: "Работает в оба сезона",
  },
  {
    title: "Вибриссы",
    body: "Жёсткие усы на морде нащупывают моллюсков в грунте, когда дно не видно ни подо льдом, ни у летнего берега.",
    foot: "Поиск корма",
  },
  {
    title: "Бивни",
    body: "Ими морж упирается, чтобы вылезти на льдину зимой или на камни летнего лежбища.",
    foot: "Выход из воды",
  },
  {
    title: "Стадо",
    body: "Моржи лежат плотной группой. На льду и на берегу близость других — обычный способ отдыха.",
    foot: "Общий ритм",
  },
]

const winterCards = [
  {
    title: "Лёд как площадка",
    body: "Паковый лёд держит стадо над кормовым шельфом. С него удобно нырять и на него же возвращаться.",
    foot: "Берингово море и кромка льда",
  },
  {
    title: "Корм у дна",
    body: "Под льдом морж ищет двустворчатых моллюсков и других донных животных, а не рыбу в толще воды.",
    foot: "Мелководный шельф",
  },
  {
    title: "Полынья для вдоха",
    body: "Между погружениями нужно всплыть. Разводья и полыньи дают доступ к воздуху среди сплошного льда.",
    foot: "Открытая вода во льду",
  },
  {
    title: "Детёныш рядом",
    body: "Мать и детёныш держатся вместе и в ледовый сезон. Молочное кормление длится долго, часто больше года.",
    foot: "Семья на льду",
  },
]

const summerCards = [
  {
    title: "Берег вместо льдины",
    body: "Когда лёд уходит далеко от мелководья, тихоокеанские моржи собираются на береговых лежбищах.",
    foot: "Чукотка и Аляска",
  },
  {
    title: "Тот же шельф",
    body: "Кормёжка не меняет характер: снова дно, снова моллюски, только путь к ним начинается с берега.",
    foot: "Пока шельф ещё близко",
  },
  {
    title: "Долгий отдых",
    body: "Летом многие дольше лежат на суше, пока обновляется кожа. Лежбище в это время особенно многолюдно.",
    foot: "Линька",
  },
  {
    title: "Детёныш на берегу",
    body: "Детёныш остаётся с матерью и на летнем лежбище. Стадо по-прежнему лежит плотно, уже на гальке и песке.",
    foot: "Та же связь",
  },
]

const winterDay = [
  {
    id: "ice-rest",
    content: (
      <>
        <p className="text-xs tracking-wide text-muted-foreground uppercase">Зима</p>
        <p className="font-serif text-xl">Отдых на льдине</p>
        <p className="text-sm text-muted-foreground">
          Стадо лежит плотно. Лёд держит тело между выходами к дну.
        </p>
      </>
    ),
  },
  {
    id: "ice-dive",
    content: (
      <>
        <p className="text-xs tracking-wide text-muted-foreground uppercase">Зима</p>
        <p className="font-serif text-xl">Нырок к моллюскам</p>
        <p className="text-sm text-muted-foreground">
          Вибриссы шарят по грунту. Двустворки морж достаёт со дна.
        </p>
      </>
    ),
  },
  {
    id: "ice-breath",
    content: (
      <>
        <p className="text-xs tracking-wide text-muted-foreground uppercase">Зима</p>
        <p className="font-serif text-xl">Вдох в полынье</p>
        <p className="text-sm text-muted-foreground">
          Среди сплошного льда нужны разводья. Туда стадо и возвращается.
        </p>
      </>
    ),
  },
  {
    id: "ice-herd",
    content: (
      <>
        <p className="text-xs tracking-wide text-muted-foreground uppercase">Зима</p>
        <p className="font-serif text-xl">Снова в кучу</p>
        <p className="text-sm text-muted-foreground">
          После кормёжки морж вытаскивает себя бивнями и ложится к остальным.
        </p>
      </>
    ),
  },
]

const summerDay = [
  {
    id: "shore-haul",
    content: (
      <>
        <p className="text-xs tracking-wide text-muted-foreground uppercase">Лето</p>
        <p className="font-serif text-xl">Выход на гальку</p>
        <p className="text-sm text-muted-foreground">
          Льда рядом нет. Лежбище на берегу заменяет льдину.
        </p>
      </>
    ),
  },
  {
    id: "shore-feed",
    content: (
      <>
        <p className="text-xs tracking-wide text-muted-foreground uppercase">Лето</p>
        <p className="font-serif text-xl">Кормёжка у шельфа</p>
        <p className="text-sm text-muted-foreground">
          Путь начинается с берега, а еда та же: донные моллюски.
        </p>
      </>
    ),
  },
  {
    id: "shore-molt",
    content: (
      <>
        <p className="text-xs tracking-wide text-muted-foreground uppercase">Лето</p>
        <p className="font-serif text-xl">Долгая лёжка</p>
        <p className="text-sm text-muted-foreground">
          Во время линьки морж проводит на берегу больше времени.
        </p>
      </>
    ),
  },
  {
    id: "shore-calf",
    content: (
      <>
        <p className="text-xs tracking-wide text-muted-foreground uppercase">Лето</p>
        <p className="font-serif text-xl">Детёныш у матери</p>
        <p className="text-sm text-muted-foreground">
          Связь не обрывается с приходом берегового сезона.
        </p>
      </>
    ),
  },
]

const yearSteps = [
  {
    title: "Осень",
    body: "Лёд снова начинает держать стадо. Моржи уходят с берега туда, где льдина ещё стоит над мелководьем.",
  },
  {
    title: "Зима",
    body: "Жизнь идёт на паковом льду. Отдых, нырок, вдох в полынье и снова отдых.",
  },
  {
    title: "Весна",
    body: "Лёд ломается и расходится. Детёныши появляются на льду, матери держат их рядом.",
  },
  {
    title: "Лето",
    body: "Кромка льда уходит на север. Многие собираются на береговых лежбищах и кормятся, пока шельф ещё близко.",
  },
]

const questions = [
  {
    value: "winter-where",
    title: "Где моржи проводят зиму?",
    body: "Тихоокеанские моржи зимуют в Беринговом море на паковом льду над материковым шельфом. Атлантические держатся у кромки льда в Северной Атлантике и у арктических архипелагов. В обоих случаях лёд — это площадка рядом с кормом.",
  },
  {
    value: "summer-where",
    title: "Куда они деваются летом?",
    body: "Когда лёд отступает слишком далеко от мелководья, многие выходят на берег. У тихоокеанского моржа такие лежбища известны на Чукотке и Аляске. Кормиться они по-прежнему ходят на шельф.",
  },
  {
    value: "food",
    title: "Чем морж кормится?",
    body: "В основном донными беспозвоночными, особенно двустворчатыми моллюсками. Вибриссы помогают найти добычу в грунте, сезон этого не отменяет.",
  },
  {
    value: "tusks",
    title: "Зачем моржу бивни?",
    body: "Бивнями морж опирается, когда вытаскивает тяжёлое тело на лёд или на берег. Ими же выясняют отношения внутри стада.",
  },
  {
    value: "calf",
    title: "Чем зима отличается от лета для детёныша?",
    body: "Детёныш остаётся с матерью и на льду, и на летнем лежбище. Меняется площадка для отдыха, а не сама связь. Молочное кормление длится долго, часто больше года.",
  },
]

const topics: Record<Topic, Record<Season, { title: string; body: string }>> = {
  food: {
    winter: {
      title: "Корм подо льдом",
      body: "Зимой морж уходит к дну с льдины. Вибриссы находят двустворчатых моллюсков в грунте шельфа.",
    },
    summer: {
      title: "Корм от берега",
      body: "Летом тот же путь начинается с лежбища. Дно не меняется: снова моллюски, пока шельф ещё близко.",
    },
  },
  rest: {
    winter: {
      title: "Лёжка на льду",
      body: "Между погружениями стадо лежит плотно на льдине. Лёд держит тело над водой.",
    },
    summer: {
      title: "Лёжка на берегу",
      body: "Летом площадкой становится берег. Во время линьки морж проводит на суше больше времени.",
    },
  },
  calf: {
    winter: {
      title: "Детёныш на льду",
      body: "Детёныш остаётся с матерью на льду. Молочное кормление длится долго, часто больше года.",
    },
    summer: {
      title: "Детёныш на лежбище",
      body: "На летнем берегу детёныш по-прежнему держится матери. Меняется место отдыха, не сама связь.",
    },
  },
}

function SeasonGrid({
  items,
}: {
  items: { title: string; body: string; foot: string }[]
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <Card key={item.title} size="sm" className="bg-card/90">
          <CardHeader>
            <CardTitle>{item.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>{item.body}</CardDescription>
          </CardContent>
          <CardFooter>
            <p className="text-xs text-muted-foreground">{item.foot}</p>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}

export default function App() {
  const reduce = useReducedMotion()
  const [season, setSeason] = useState<Season>("winter")
  const [topic, setTopic] = useState<Topic>("food")

  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash
      if (hash === "#winter") setSeason("winter")
      if (hash === "#summer") setSeason("summer")
    }
    sync()
    window.addEventListener("hashchange", sync)
    return () => window.removeEventListener("hashchange", sync)
  }, [])

  const selectSeason = (next: Season, scroll: boolean) => {
    setSeason(next)
    const hash = next === "winter" ? "#winter" : "#summer"
    if (window.location.hash !== hash) {
      history.replaceState(null, "", hash)
    }
    if (!scroll) return
    document.getElementById("seasons")?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
    })
  }

  const visibleNotes = seasonNotes.filter((note) =>
    season === "winter" ? note.title !== "Лето" : note.title !== "Зима",
  )
  const activeTopic = topics[topic][season]
  const seasonLabel = season === "winter" ? "Зима" : "Лето"

  return (
    <ClickSpark
      sparkColor={["#6d92b3", "#d7e6f4", "#3d5f7a"]}
      sparkCount={16}
      shape="star"
      duration={700}
      disabled={reduce === true}
    >
    <div className="min-h-screen bg-background text-foreground">
      <ScrollProgress className="h-0.5" />
      <FloatingNav
        navItems={[
          { name: "Зима", link: "#winter", icon: <Snowflake className="size-4" /> },
          { name: "Лето", link: "#summer", icon: <SunMedium className="size-4" /> },
          { name: "Год", link: "#year", icon: <CalendarRange className="size-4" /> },
          { name: "Вопросы", link: "#questions", icon: <CircleHelp className="size-4" /> },
        ]}
      />

      <header className="relative isolate overflow-hidden">
        <BackgroundBeams className="opacity-70" />
        <Floating3DParticles
          className="z-10"
          quantity={70}
          color="#7aa2c4"
          size={3}
          opacity={0.55}
          drift={0.45}
        />
        <div className="pointer-events-none absolute inset-0">
          <Aurora
            className="h-full"
            lightMode
            paused={reduce === true}
            colorStops={["#d7e6f4", "#8eafc9", "#f5f8fb"]}
            amplitude={0.65}
            speed={reduce ? 0 : 0.35}
            brightness={1.2}
          />
        </div>
        <HeroHighlight
          containerClassName="h-auto min-h-[40rem] bg-transparent dark:bg-transparent"
          className="mx-auto flex w-full max-w-3xl flex-col items-center px-6 py-28 text-center"
        >
          <Announcement>
            <AnnouncementTag>Два сезона</AnnouncementTag>
            <AnnouncementTitle>Лёд зимой, берег летом</AnnouncementTitle>
          </Announcement>
          <h1 className="mt-6 font-serif text-4xl leading-tight text-balance sm:text-6xl">
            Как моржи проводят{" "}
            <AuroraText
              colors={["#6d92b3", "#d7e6f4", "#3d5f7a", "#9ec0db"]}
              speed={1.6}
            >
              зиму и лето
            </AuroraText>
          </h1>
          <BlurText
            key={season}
            text={
              season === "winter"
                ? "Зимой стадо живёт на льду над шельфом."
                : "Летом стадо собирается на береговом лежбище."
            }
            animateBy="words"
            effect="blur"
            direction="bottom"
            trigger="load"
            className="mt-5 justify-center text-lg text-muted-foreground"
          />
          <Typewriter
            key={season}
            className="mt-3 text-base font-medium"
            words={
              season === "winter"
                ? ["лёд", "полынья", "нырок", "стадо"]
                : ["берег", "лежбище", "линька", "шельф"]
            }
          />
          <MorphingText texts={["ЗИМА", "ЛЕТО"]} className="mt-4 text-foreground" />
          <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
            Год моржа крутится вокруг морского льда и мелководного шельфа. Площадка для отдыха{" "}
            <Highlight>меняется</Highlight>, корм у дна остаётся.
          </p>
          <p className="mt-6 flex h-8 items-center gap-2 text-sm text-muted-foreground">
            <span>Сейчас в кадре</span>
            <TextLoop
              interval={2.8}
              transition={{ duration: reduce ? 0 : 0.3, ease: "easeOut" }}
              variants={
                reduce
                  ? {
                      initial: { opacity: 0, y: 0 },
                      animate: { opacity: 1, y: 0 },
                      exit: { opacity: 0, y: 0 },
                    }
                  : undefined
              }
            >
              <span className="font-medium text-foreground">зимний лёд</span>
              <span className="font-medium text-foreground">летний берег</span>
              <span className="font-medium text-foreground">нырок к дну</span>
              <span className="font-medium text-foreground">стадо рядом</span>
            </TextLoop>
          </p>
          <Magnetic intensity={0.5} range={160}>
          <div className="mt-8 rounded-full border bg-background/80 p-1 shadow-sm backdrop-blur-sm">
            <AnimatedBackground
              defaultValue={season}
              className="rounded-full bg-card shadow-sm"
              transition={{ duration: reduce ? 0 : 0.3, ease: "easeOut" }}
              onValueChange={(id) => {
                if (id === "winter" || id === "summer") selectSeason(id, true)
              }}
            >
              <button
                type="button"
                data-id="winter"
                className="px-4 py-2 text-sm font-medium active:scale-[0.97]"
              >
                Зима
              </button>
              <button
                type="button"
                data-id="summer"
                className="px-4 py-2 text-sm font-medium active:scale-[0.97]"
              >
                Лето
              </button>
            </AnimatedBackground>
          </div>
          </Magnetic>
          <Button
            size="lg"
            className="mt-6 active:scale-[0.97]"
            onClick={() => selectSeason(season, true)}
          >
            Открыть выбранный сезон
          </Button>
        </HeroHighlight>
      </header>

      <main>
        <section id="seasons" className="relative mx-auto max-w-5xl scroll-mt-24 overflow-hidden px-6 py-20">
          <LightRays count={11} spread={80} />
          <span id="winter" className="sr-only">
            Зима
          </span>
          <span id="summer" className="sr-only">
            Лето
          </span>
          <AnimatedContent className="relative z-10" distance={reduce ? 0 : 48} duration={reduce ? 0.01 : 0.5} ease="power3.out" wipe="up">
            <p className="text-sm text-muted-foreground">Вкладки сезона</p>
            <TextEffect
              as="h2"
              per="word"
              preset="blur"
              className="relative mt-2 font-serif text-3xl sm:text-4xl"
            >
              Один год, две площадки
            </TextEffect>
            <p className="relative mt-3 max-w-2xl text-muted-foreground">
              Нажмите «Зима» или «Лето». Открытая вкладка заменяет текст, карточки и сцены ниже.
            </p>
            <p className="relative mt-4 text-sm font-medium" aria-live="polite">
              <TextShimmer>Сейчас открыто: {seasonLabel}</TextShimmer>
            </p>
          </AnimatedContent>
          <div className="mt-8">
            <AnimatedTabs
              value={season}
              onValueChange={(value) => {
                if (value === "winter" || value === "summer") selectSeason(value, false)
              }}
              peek={0}
              tabs={[
                {
                  value: "winter",
                  title: "Зима",
                  content: (
                    <div className="relative overflow-hidden p-5 sm:p-7">
                      <Meteors number={28} className="opacity-80" />
                      <div className="relative z-10">
                        <p className="font-serif text-2xl">На льду</p>
                        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                          Зимой лёд — и постель, и причал. Стадо живёт там, где льдина ещё стоит над кормовым дном.
                        </p>
                        <div className="mt-5">
                          <SeasonGrid items={winterCards} />
                        </div>
                        <Button
                          variant="outline"
                          className="mt-5 active:scale-[0.97]"
                          onClick={() => selectSeason("summer", false)}
                        >
                          Показать лето
                        </Button>
                      </div>
                    </div>
                  ),
                },
                {
                  value: "summer",
                  title: "Лето",
                  content: (
                    <div className="p-5 sm:p-7">
                      <p className="font-serif text-2xl">На берегу</p>
                      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                        Летом многие моржи меняют льдину на береговое лежбище, но за едой по-прежнему идут на шельф.
                      </p>
                      <div className="mt-5">
                        <SeasonGrid items={summerCards} />
                      </div>
                      <Button
                        variant="outline"
                        className="mt-5 active:scale-[0.97]"
                        onClick={() => selectSeason("winter", false)}
                      >
                        Показать зиму
                      </Button>
                    </div>
                  ),
                },
              ]}
            />
          </div>
        </section>

        <section id="body" className="relative mx-auto max-w-5xl overflow-hidden px-6 py-8">
          <Particles
            className="absolute inset-0"
            quantity={90}
            color="#5c7f9a"
            size={0.6}
            vy={-0.15}
          />
          <AnimatedContent className="relative z-10" distance={reduce ? 0 : 64} duration={reduce ? 0.01 : 0.55} ease="power3.out" wipe="up">
            <h2 className="font-serif text-3xl">Что остаётся в оба сезона</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Меняется место лёжки. Тело, которым морж ищет корм и вылезает из воды, работает одинаково.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {bodyFacts.map((fact) => (
                <MagicCard
                  key={fact.title}
                  className="rounded-xl"
                  gradientFrom="#c5d4e4"
                  gradientTo="#eef3f8"
                  gradientColor="#d9e6f2"
                  gradientOpacity={0.45}
                >
                  <Card className="bg-transparent ring-0">
                    <CardHeader>
                      <CardTitle>{fact.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{fact.body}</CardDescription>
                    </CardContent>
                    <CardFooter>
                      <Dialog>
                        <DialogTrigger
                          className="active:scale-[0.97]"
                          render={
                            <Button variant="outline" className="active:scale-[0.97]" />
                          }
                        >
                          Подробнее
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>{fact.title}</DialogTitle>
                            <DialogDescription>{fact.body}</DialogDescription>
                          </DialogHeader>
                          <p>
                            {fact.foot}. Это остаётся и в сезон «{seasonLabel}».
                          </p>
                        </DialogContent>
                      </Dialog>
                    </CardFooter>
                  </Card>
                </MagicCard>
              ))}
            </div>
          </AnimatedContent>
        </section>

        <section id="focus" className="relative mx-auto max-w-5xl overflow-hidden px-6 py-16">
          <FlickeringGrid columns={32} rows={14} className="opacity-50" />
          <div className="relative z-10">
          <h2 className="font-serif text-3xl">Выберите, о чём читать</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Кнопки ниже переключают абзац. Текст ещё и зависит от открытого сезона.
          </p>
          <ToggleGroup
            className="mt-6"
            variant="outline"
            value={[topic]}
            onValueChange={(next) => {
              const picked = next[0]
              if (picked === "food" || picked === "rest" || picked === "calf") {
                setTopic(picked)
              }
            }}
          >
            <ToggleGroupItem value="food" className="active:scale-[0.97]">
              Корм
            </ToggleGroupItem>
            <ToggleGroupItem value="rest" className="active:scale-[0.97]">
              Отдых
            </ToggleGroupItem>
            <ToggleGroupItem value="calf" className="active:scale-[0.97]">
              Детёныш
            </ToggleGroupItem>
          </ToggleGroup>
          <Card className="mt-6 max-w-2xl">
            <CardHeader>
              <CardTitle>
                <TextHighlighter color="#b7d0e4">{activeTopic.title}</TextHighlighter>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{activeTopic.body}</CardDescription>
            </CardContent>
            <CardFooter>
              <p className="text-xs text-muted-foreground">Сезон: {seasonLabel}</p>
            </CardFooter>
          </Card>
          </div>
        </section>

        <section id="day" className="relative mx-auto max-w-5xl px-6 py-20">
          <Spotlight size={280} />
          <h2 className="font-serif text-3xl">
            {season === "winter" ? "День на льду" : "День на лежбище"}
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Колода следует за вкладкой. Наведите курсор, чтобы прочитать верхнюю карточку спокойно.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Button
              variant={season === "winter" ? "default" : "outline"}
              className="active:scale-[0.97]"
              onClick={() => selectSeason("winter", false)}
            >
              День зимы
            </Button>
            <Button
              variant={season === "summer" ? "default" : "outline"}
              className="active:scale-[0.97]"
              onClick={() => selectSeason("summer", false)}
            >
              День лета
            </Button>
          </div>
          <div className="mt-12 max-w-sm">
            <CardStack
              key={season}
              items={season === "winter" ? winterDay : summerDay}
            />
          </div>
        </section>

        <section id="notes" className="py-12">
          <WarpBackground className="mx-auto max-w-5xl border-0 bg-transparent p-6">
          <div className="relative z-10 px-6">
            <h2 className="font-serif text-3xl">Заметки сезона: {seasonLabel}</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Лента показывает заметки открытого сезона. Это наблюдения, а не отзывы.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button
                variant={season === "winter" ? "default" : "outline"}
                className="active:scale-[0.97]"
                onClick={() => selectSeason("winter", false)}
              >
                Зимние заметки
              </Button>
              <Button
                variant={season === "summer" ? "default" : "outline"}
                className="active:scale-[0.97]"
                onClick={() => selectSeason("summer", false)}
              >
                Летние заметки
              </Button>
            </div>
          </div>
          </WarpBackground>
          <div className="mt-8">
            <InfiniteMovingCards
              key={season}
              items={visibleNotes}
              direction={season === "winter" ? "left" : "right"}
              speed="slow"
            />
          </div>
        </section>

        <section id="ice" className="mx-auto max-w-5xl px-6 py-16">
          {season === "winter" ? (
            <div className="relative overflow-hidden rounded-2xl border bg-card">
              <div className="pointer-events-none absolute inset-0">
                <SparklesCore
                  id="ice-sparkles"
                  background="#f7f9fb"
                  minSize={0.4}
                  maxSize={1.4}
                  particleDensity={50}
                  particleColor="#6d8498"
                  speed={reduce ? 0 : 0.25}
                  className="h-full w-full"
                />
              </div>
              <div className="relative z-10 px-6 py-16 text-center">
                <h2 className="font-serif text-3xl">Свет над льдом</h2>
                <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
                  Зимний день на севере короткий. Морж держится льда над шельфом, а не длины светового дня.
                </p>
                <Button
                  variant="outline"
                  className="mt-6 active:scale-[0.97]"
                  onClick={() => selectSeason("summer", false)}
                >
                  Перейти к летней воде
                </Button>
              </div>
            </div>
          ) : (
            <WavyBackground
              containerClassName="relative h-[70vh] overflow-hidden rounded-2xl"
              backgroundFill="#f4f7fb"
              colors={["#d5e4f2", "#a9c4da", "#e7eef5", "#8eafc9", "#c5d7e8"]}
              waveOpacity={0.55}
              blur={12}
              speed="slow"
              className="mx-auto max-w-2xl px-6 text-center"
            >
              <h2 className="font-serif text-4xl text-foreground">Лето — это открытая вода</h2>
              <p className="mt-4 text-muted-foreground">
                С берегового лежбища морж уходит в море. Под водой тот же шельф и те же моллюски.
              </p>
              <Button
                variant="outline"
                className="mt-6 active:scale-[0.97]"
                onClick={() => selectSeason("winter", false)}
              >
                Вернуться ко льду
              </Button>
            </WavyBackground>
          )}
        </section>

        <Lamp>
          <p className="relative z-10 font-serif text-3xl">Лёд ведёт весь год</p>
        </Lamp>
        <section id="year" className="mx-auto max-w-5xl scroll-mt-24 px-6 py-20">
          <h2 className="mb-10 font-serif text-3xl">Год по кромке льда</h2>
          <TracingBeam>
            <div className="space-y-6 pb-8 pl-8">
              {yearSteps.map((step) => (
                <Card key={step.title}>
                  <Collapsible>
                    <CardHeader>
                      <CardTitle>{step.title}</CardTitle>
                      <CollapsibleTrigger className="mt-2 w-fit text-left text-sm text-primary active:scale-[0.97]">
                        Раскрыть описание
                      </CollapsibleTrigger>
                    </CardHeader>
                    <CollapsibleContent>
                      <CardContent>
                        <CardDescription>{step.body}</CardDescription>
                      </CardContent>
                      <CardFooter>
                        <p className="text-xs text-muted-foreground">Сезон следует за льдом</p>
                      </CardFooter>
                    </CollapsibleContent>
                  </Collapsible>
                </Card>
              ))}
            </div>
          </TracingBeam>
        </section>

        <section className="px-6">
          {reduce ? (
            <p className="mx-auto max-w-3xl py-24 text-center font-serif text-3xl text-balance">
              {season === "winter"
                ? "Зимой морж держится морского льда над шельфом и ныряет оттуда к моллюскам."
                : "Летом, когда лёд уходит слишком далеко от мелководья, морж собирается на берегу."}
            </p>
          ) : (
            <TextReveal key={season} className="text-foreground">
              {season === "winter"
                ? "Зимой морж держится морского льда над шельфом и ныряет оттуда к моллюскам."
                : "Летом, когда лёд уходит слишком далеко от мелководья, морж собирается на берегу."}
            </TextReveal>
          )}
        </section>

        <section id="questions" className="mx-auto max-w-3xl scroll-mt-24 px-6 py-20">
          <h2 className="font-serif text-3xl">Вопросы о двух сезонах</h2>
          <Accordion defaultValue={["winter-where"]} className="mt-8">
            {questions.map((item) => (
              <AccordionItem key={item.value} value={item.value}>
                <AccordionTrigger>{item.title}</AccordionTrigger>
                <AccordionContent>
                  <p>{item.body}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">Как моржи проводят зиму и лето</p>
          <nav className="flex flex-wrap gap-4 text-sm">
            <a className="hover:underline" href="#winter">
              Зима
            </a>
            <a className="hover:underline" href="#summer">
              Лето
            </a>
            <a className="hover:underline" href="#year">
              Год
            </a>
            <a className="hover:underline" href="#questions">
              Вопросы
            </a>
          </nav>
        </div>
      </footer>
    </div>
    </ClickSpark>
  )
}
