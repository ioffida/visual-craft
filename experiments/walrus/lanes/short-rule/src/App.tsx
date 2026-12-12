import { useState, type KeyboardEvent } from "react"
import { motion, useReducedMotion } from "motion/react"

import Aurora from "@/components/Aurora"
import BlurText from "@/components/BlurText"
import DotGrid from "@/components/DotGrid"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { AuroraText } from "@/components/ui/aurora-text"
import { BackgroundBeams } from "@/components/ui/background-beams"
import { TextGenerateEffect } from "@/components/ui/text-generate-effect"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { CardStack } from "@/components/ui/card-stack"
import { EvervaultCard } from "@/components/ui/evervault-card"
import { FloatingNav } from "@/components/ui/floating-navbar"
import { Particles } from "@/components/ui/particles"
import { Spotlight } from "@/components/ui/spotlight"
import { TextEffect } from "@/components/ui/text-effect"
import { LightRays } from "@/components/velora/light-rays"
import { TextHighlighter } from "@/components/velora/text-highlighter"
import { TextShimmer } from "@/components/velora/text-shimmer"
import { Typewriter } from "@/components/velora/typewriter"

type Season = "winter" | "summer"

type SeasonCard = {
  title: string
  kicker: string
  body: string
  more: string
  footer: string
}

const press = "duration-200 ease-out active:scale-[0.97]"

const seasons: Record<
  Season,
  { label: string; words: string[]; intro: string; cards: SeasonCard[] }
> = {
  winter: {
    label: "Зима",
    words: ["на льду", "на шельфе", "в стаде"],
    intro:
      "Паковый лёд стоит над материковым шельфом. Стадо отдыхает на льдинах и между погружениями кормится на дне.",
    cards: [
      {
        title: "Берингово море",
        kicker: "Тихий океан",
        body: "Тихоокеанские моржи проводят зиму там, где лёд закрывает неглубокий шельф. Атлантические моржи так же держатся льда Баренцева моря, Гренландии и канадской Арктики.",
        more: "Шельф здесь неглубокий, поэтому со льдины до дна ближе, чем с далёкого берега.",
        footer: "Зима · лёд над шельфом",
      },
      {
        title: "Отдых на льдине",
        kicker: "Между погружениями",
        body: "Из воды морж подтягивается на лёд, упираясь клыками. Льдина рядом с кормным местом, поэтому отдых и поиск еды остаются близко друг к другу.",
        more: "После серии погружений морж снова забирается на ту же льдину, а не ищет сушу.",
        footer: "Зима · залежка на льду",
      },
      {
        title: "Корм на дне",
        kicker: "Моллюски и черви",
        body: "Вибриссы ощупывают ил и находят раковины. Мягкое тело моллюска морж втягивает, а створки оставляет на дне.",
        more: "Створки остаются на дне, в желудок уходит мягкая часть моллюска.",
        footer: "Зима · кормёжка",
      },
      {
        title: "Самки и детёныши",
        kicker: "Состав стада",
        body: "Зимой самки с детёнышами держатся на льду Берингова моря. Часть взрослых самцов остаётся южнее и живёт отдельно от этого стада.",
        more: "Детёныш остаётся на той же льдине, что и мать, а не в отдельной группе самцов.",
        footer: "Зима · разные участки льда",
      },
    ],
  },
  summer: {
    label: "Лето",
    words: ["на берегу", "у кромки льда", "с детёнышем"],
    intro:
      "Лёд отступает к северу. До кормных банок плыть дальше, и многие стада выходят отдыхать на берег.",
    cards: [
      {
        title: "Чукотское море",
        kicker: "Следом за льдом",
        body: "Тихоокеанские моржи уходят на север, в Чукотское море, и кормятся там, где шельф ещё достаёт со дна у кромки льда.",
        more: "Кормные места смещаются вместе с кромкой льда, и стадо идёт за ними.",
        footer: "Лето · северный край",
      },
      {
        title: "Берег вместо льдины",
        kicker: "Аляска и Чукотка",
        body: "Если лёд ушёл слишком далеко от мелководья, стадо выходит на сушу плотными группами. Так появляются большие береговые залежки.",
        more: "На суше животные лежат плотнее, чем на отдельных льдинах.",
        footer: "Лето · береговая залежка",
      },
      {
        title: "Дальняя дорога к еде",
        kicker: "Отдых и корм врозь",
        body: "С пляжа до банок путь длиннее, чем с льдины, которая стоит прямо над шельфом. Стадо отдыхает на берегу, а кормится в море.",
        more: "Часть дня уходит на путь туда и обратно, а не только на само кормление.",
        footer: "Лето · путь к банкам",
      },
      {
        title: "Тепло и детёныши",
        kicker: "Жизнь на суше",
        body: "На берегу кожа розовеет: кровь приливает к поверхности и отдаёт лишнее тепло. Детёныши остаются с матерью и пьют молоко долго, часто до двух лет.",
        more: "Розовая кожа на берегу отдаёт тепло. Это не отдельный летний наряд.",
        footer: "Лето · стадо на берегу",
      },
    ],
  },
}

const yearNotes = [
  {
    id: 1,
    name: "Зима",
    designation: "Лёд над шельфом",
    content: "Льдина держит стадо прямо над местом, где на дне лежат моллюски.",
  },
  {
    id: 2,
    name: "Зима",
    designation: "Выход из воды",
    content: "Клык упирается в кромку льда, когда морж вылезает отдохнуть.",
  },
  {
    id: 3,
    name: "Лето",
    designation: "Кромка уходит на север",
    content: "Стадо следует за отступающим льдом в более северные моря.",
  },
  {
    id: 4,
    name: "Лето",
    designation: "Береговая залежка",
    content: "Когда льда рядом нет, животные собираются плотной группой на берегу.",
  },
]

const sharedLife = [
  {
    title: "Вибриссы",
    kicker: "Оба сезона",
    body: "Жёсткие усы на морде работают и подо льдом, и на летних банках. Ими морж читает дно, почти не полагаясь на взгляд в мутной воде.",
    more: "Усы чувствуют, где ил мягче и где под ним лежит раковина.",
    footer: "Поиск корма",
  },
  {
    title: "Жир",
    kicker: "Оба сезона",
    body: "Толстый слой жира держит тепло в ледяной воде зимой и остаётся запасом, когда летом путь от берега до еды становится длиннее.",
    more: "В холодной воде этот слой не даёт телу остыть за время погружения.",
    footer: "Тепло и запас",
  },
  {
    title: "Плотное стадо",
    kicker: "Оба сезона",
    body: "На льдине и на пляже моржи лежат вплотную. Рядом проще сохранить место отдыха, а детёныш остаётся среди взрослых.",
    more: "В тесной группе детёныш реже остаётся с краю залежки.",
    footer: "Жизнь группой",
  },
]

const questions = [
  {
    value: "winter-where",
    question: "Где моржи проводят зиму?",
    answer:
      "Там, где морской лёд стоит над неглубоким шельфом. Для тихоокеанского моржа это в первую очередь Берингово море. Атлантический морж держится льда Баренцева моря, Гренландии и канадской Арктики.",
  },
  {
    value: "summer-where",
    question: "Куда смещается жизнь летом?",
    answer:
      "Лёд тает и отходит к северу, и стадо уходит за ним. Тихоокеанские моржи проводят лето в Чукотском море, у северной кромки льда или на береговых залежках.",
  },
  {
    value: "beach",
    question: "Почему летом стадо выходит на берег?",
    answer:
      "Корм лежит на мелководье. Если ближайший лёд ушёл далеко от этих банок, отдыхать на льдине уже неудобно. Тогда моржи собираются на побережьях Аляски и Чукотки.",
  },
  {
    value: "calf",
    question: "Как детёныш проводит оба сезона?",
    answer:
      "Он остаётся с матерью: зимой на льду среди самок, летом в том же стаде на кромке льда или на берегу. Молоко остаётся пищей долго, часто около двух лет.",
  },
  {
    value: "tusks",
    question: "Для чего клыки зимой и летом?",
    answer:
      "Зимой клыки помогают выбраться на скользкий лёд. Летом ими же морж удерживает место в тесной береговой залежке и разбирает споры внутри стада.",
  },
]

const footerLinks: { href: string; label: string; season?: Season }[] = [
  { href: "#season", label: "Зима", season: "winter" },
  { href: "#season", label: "Лето", season: "summer" },
  { href: "#year", label: "Год" },
  { href: "#questions", label: "Вопросы" },
]

function SeasonCards({
  cards,
  openTitle,
  onToggle,
  reduce,
}: {
  cards: SeasonCard[]
  openTitle: string | null
  onToggle: (title: string) => void
  reduce: boolean
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {cards.map((card, index) => {
        const open = openTitle === card.title
        return (
          <motion.div
            key={card.title}
            initial={reduce ? { opacity: 1, transform: "none" } : { opacity: 0, y: 28 }}
            animate={reduce ? { opacity: 1, transform: "none" } : { opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.45, ease: "easeOut", delay: reduce ? 0 : index * 0.08 }}
          >
            <Card className="h-full bg-card/90 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>{card.title}</CardTitle>
                <CardDescription>{card.kicker}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <p>{card.body}</p>
                {open ? <p>{card.more}</p> : null}
              </CardContent>
              <CardFooter className="justify-between gap-3">
                <span>{card.footer}</span>
                <Button
                  type="button"
                  size="sm"
                  variant={open ? "default" : "outline"}
                  aria-expanded={open}
                  onClick={() => onToggle(card.title)}
                  className={press}
                >
                  {open ? "Скрыть" : "Подробнее"}
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        )
      })}
    </div>
  )
}

function firstMoment(next: Season) {
  const label = seasons[next].label
  return yearNotes.find((note) => note.name === label)?.id ?? yearNotes[0].id
}

export default function App() {
  const [season, setSeason] = useState<Season>("winter")
  const [openTitle, setOpenTitle] = useState<string | null>(null)
  const [momentId, setMomentId] = useState(yearNotes[0].id)
  const [lifeTitle, setLifeTitle] = useState<string | null>(null)
  const reduce = useReducedMotion() === true
  const current = seasons[season]
  const moment = yearNotes.find((note) => note.id === momentId) ?? yearNotes[0]

  function selectSeason(next: Season) {
    setSeason(next)
    setOpenTitle(null)
    setMomentId(firstMoment(next))
  }

  function toggleCard(title: string) {
    setOpenTitle((currentTitle) => (currentTitle === title ? null : title))
  }

  function showSeason(next: Season) {
    selectSeason(next)
    document.getElementById("panel-season")?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    })
  }

  function onTabKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return
    event.preventDefault()
    const next: Season = season === "winter" ? "summer" : "winter"
    selectSeason(next)
    const tabId = next === "winter" ? "tab-winter" : "tab-summer"
    requestAnimationFrame(() => {
      document.getElementById(tabId)?.focus()
    })
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <FloatingNav
        navItems={[
          { name: "Зима", link: "#season", onClick: () => selectSeason("winter") },
          { name: "Лето", link: "#season", onClick: () => selectSeason("summer") },
          { name: "Год", link: "#year" },
          { name: "Вопросы", link: "#questions" },
        ]}
      />

      <header className="relative overflow-hidden">
        {reduce ? null : (
          <div className="pointer-events-none absolute inset-0">
            <Aurora
              lightMode
              colorStops={["#dbeafe", "#60a5fa", "#bfdbfe"]}
              speed={1.7}
              amplitude={1.35}
              brightness={1.2}
              opacity={0.95}
              mouseInteraction
            />
          </div>
        )}
        <Spotlight className="-top-40 left-0 md:left-40" fill="#5c7cfa" />
        <div className="relative z-10 mx-auto flex max-w-5xl flex-col gap-8 px-6 pt-24 pb-12">
          {reduce ? (
            <p className="w-fit text-sm font-medium tracking-wide">Два сезона одного года</p>
          ) : (
            <AuroraText
              className="w-fit text-sm font-medium tracking-wide"
              speed={2}
              colors={["#1d4ed8", "#60a5fa", "#0ea5e9", "#93c5fd"]}
            >
              Два сезона одного года
            </AuroraText>
          )}
          {reduce ? (
            <h1 className="max-w-3xl font-serif text-4xl tracking-tight text-balance sm:text-6xl">
              Как моржи проводят зиму и лето
            </h1>
          ) : (
            <TextEffect
              as="h1"
              per="word"
              preset="slide"
              speedReveal={1.15}
              speedSegment={1.25}
              className="max-w-3xl font-serif text-4xl tracking-tight text-balance sm:text-6xl"
            >
              Как моржи проводят зиму и лето
            </TextEffect>
          )}
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Год моржа привязан ко льду. Пока льдина стоит над шельфом, стадо спит и кормится рядом. Когда{" "}
            <TextHighlighter>лёд уходит на север</TextHighlighter>, отдых переезжает на берег, а за едой приходится плыть дальше.
          </p>
          <motion.p
            key={season}
            className="max-w-2xl text-base font-medium"
            data-season={season}
            aria-live="polite"
            initial={reduce ? { opacity: 1, transform: "none" } : { opacity: 0, y: 20 }}
            animate={reduce ? { opacity: 1, transform: "none" } : { opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.4, ease: "easeOut" }}
          >
            {season === "winter"
              ? "На странице открыта зима: лёд над шельфом и залежка на льдинах."
              : "На странице открыто лето: северная кромка льда и береговые залежки."}
          </motion.p>
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              size="lg"
              variant={season === "winter" ? "default" : "outline"}
              aria-pressed={season === "winter"}
              onClick={() => showSeason("winter")}
              className={`h-10 px-5 ${press}`}
            >
              Зима
            </Button>
            <Button
              type="button"
              size="lg"
              variant={season === "summer" ? "default" : "outline"}
              aria-pressed={season === "summer"}
              onClick={() => showSeason("summer")}
              className={`h-10 px-5 ${press}`}
            >
              Лето
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section id="season" className="scroll-mt-28">
          <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 pb-20">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              {reduce ? (
                <h2 className="font-serif text-3xl tracking-tight">Зима и лето</h2>
              ) : (
                <BlurText
                  text="Зима и лето"
                  animateBy="words"
                  effect="drift"
                  loop
                  loopDelay={1.1}
                  delay={90}
                  className="font-serif text-3xl tracking-tight text-foreground"
                />
              )}
              <div
                role="tablist"
                aria-label="Сезон"
                onKeyDown={onTabKey}
                className="flex gap-2"
              >
                {(Object.keys(seasons) as Season[]).map((key) => {
                  const selected = season === key
                  return (
                    <Button
                      key={key}
                      id={key === "winter" ? "tab-winter" : "tab-summer"}
                      type="button"
                      role="tab"
                      size="lg"
                      variant={selected ? "default" : "outline"}
                      aria-selected={selected}
                      aria-controls="panel-season"
                      tabIndex={selected ? 0 : -1}
                      onClick={() => selectSeason(key)}
                      className={`relative z-10 h-10 px-5 ${press}`}
                    >
                      {seasons[key].label}
                    </Button>
                  )
                })}
              </div>
            </div>

            <motion.div
                key={season}
                id="panel-season"
                data-season={season}
                role="tabpanel"
                aria-labelledby={season === "winter" ? "tab-winter" : "tab-summer"}
                className={
                  season === "winter"
                    ? "relative overflow-hidden rounded-3xl border border-border bg-accent/70"
                    : "relative overflow-hidden rounded-3xl border border-border bg-secondary"
                }
                initial={
                  reduce
                    ? { opacity: 1, transform: "none" }
                    : { opacity: 0, x: season === "winter" ? -56 : 56 }
                }
                animate={reduce ? { opacity: 1, transform: "none" } : { opacity: 1, x: 0 }}
                transition={{ duration: reduce ? 0 : 0.45, ease: "easeOut" }}
              >
                {season === "winter" && !reduce ? (
                  <Particles
                    className="absolute inset-0 z-0"
                    quantity={150}
                    size={2.2}
                    vy={1.2}
                    staticity={30}
                    color="#2f4d86"
                  />
                ) : null}
                {season === "summer" ? <LightRays count={7} spread={64} /> : null}
                <div className="relative z-10 flex flex-col gap-6 p-6 md:p-10">
                  <p className="font-serif text-2xl tracking-tight">
                    Сейчас стадо{" "}
                    <Typewriter
                      key={season}
                      words={current.words}
                      className="text-primary"
                      typeSpeed={58}
                      deleteSpeed={32}
                      holdTime={1400}
                    />
                  </p>
                  <p className="max-w-2xl text-base leading-relaxed">{current.intro}</p>
                  <div className="flex flex-wrap gap-2" role="group" aria-label="Темы сезона">
                    {current.cards.map((card) => (
                      <Button
                        key={card.title}
                        type="button"
                        size="sm"
                        variant={openTitle === card.title ? "default" : "secondary"}
                        aria-pressed={openTitle === card.title}
                        onClick={() => toggleCard(card.title)}
                        className={press}
                      >
                        {card.title}
                      </Button>
                    ))}
                  </div>
                  <p aria-live="polite">
                    {openTitle
                      ? `Выбрана тема «${openTitle}».`
                      : "Нажмите тему, чтобы открыть подробность в карточке."}
                  </p>
                  <SeasonCards cards={current.cards} openTitle={openTitle} onToggle={toggleCard} reduce={reduce} />
                </div>
              </motion.div>
          </div>
        </section>

        <section id="year" className="relative scroll-mt-28 overflow-hidden border-t border-border">
          {reduce ? null : (
            <div className="pointer-events-none absolute inset-0">
              <DotGrid
                baseColor="#7ea0d4"
                activeColor="#1d4ed8"
                dotSize={5}
                gap={20}
                proximity={160}
                shockRadius={300}
                shockStrength={7}
                swell={1}
              />
            </div>
          )}
          <div className="relative z-10 mx-auto grid max-w-5xl gap-12 px-6 py-20 lg:grid-cols-[auto_1fr] lg:items-center">
            <div className="flex flex-col gap-4 pt-10">
              <TextShimmer className="text-sm font-medium">Кадры года</TextShimmer>
              <div className="flex max-w-sm flex-wrap gap-2" role="group" aria-label="Кадры года">
                {yearNotes.map((note) => (
                  <Button
                    key={note.id}
                    type="button"
                    size="sm"
                    variant={momentId === note.id ? "default" : "outline"}
                    aria-pressed={momentId === note.id}
                    onClick={() => setMomentId(note.id)}
                    className={press}
                  >
                    {note.designation}
                  </Button>
                ))}
              </div>
              <Card className="w-full max-w-sm">
                <CardHeader>
                  <CardTitle>{moment.name}</CardTitle>
                  <CardDescription>{moment.designation}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>{moment.content}</p>
                </CardContent>
                <CardFooter>{moment.name === "Зима" ? "Зимний кадр" : "Летний кадр"}</CardFooter>
              </Card>
              {reduce ? null : <CardStack items={yearNotes} />}
            </div>
            <div className="flex flex-col gap-6">
              <h2 className="font-serif text-3xl tracking-tight">Год на льду и на берегу</h2>
              {reduce ? (
                <p className="max-w-xl text-2xl">Лёд то рядом с едой, то далеко от неё.</p>
              ) : (
                <TextGenerateEffect
                  key={season}
                  words="Лёд то рядом с едой, то далеко от неё."
                  duration={0.35}
                  className="max-w-xl"
                />
              )}
              <p className="max-w-xl text-muted-foreground">
                Одни и те же части тела работают в оба сезона. Меняется не морж, а то, насколько близко лёд стоит к еде.
              </p>
              <div className="grid gap-6 md:grid-cols-[16rem_1fr] md:items-center">
                <div className="mx-auto h-72 w-72">
                  <EvervaultCard text="Клык" className="h-full w-full" />
                </div>
                <div className="grid gap-4">
                  {sharedLife.map((card) => (
                    <Card key={card.title}>
                      <CardHeader>
                        <CardTitle>{card.title}</CardTitle>
                        <CardDescription>{card.kicker}</CardDescription>
                      </CardHeader>
                      <CardContent className="flex flex-col gap-3">
                        <p>{card.body}</p>
                        {lifeTitle === card.title ? <p>{card.more}</p> : null}
                      </CardContent>
                      <CardFooter className="justify-between gap-3">
                        <span>{card.footer}</span>
                        <Button
                          type="button"
                          size="sm"
                          variant={lifeTitle === card.title ? "default" : "outline"}
                          aria-expanded={lifeTitle === card.title}
                          onClick={() =>
                            setLifeTitle((title) => (title === card.title ? null : card.title))
                          }
                          className={press}
                        >
                          {lifeTitle === card.title ? "Скрыть" : "Ещё"}
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="questions" className="relative scroll-mt-28 overflow-hidden border-t border-border">
          {reduce ? null : <BackgroundBeams className="pointer-events-none opacity-90" />}
          <div className="relative z-10 mx-auto grid max-w-5xl gap-8 px-6 py-20 md:grid-cols-[16rem_1fr]">
            <h2 className="font-serif text-3xl tracking-tight">Вопросы</h2>
            <Accordion defaultValue={["winter-where"]} className="w-full">
              {questions.map((item) => (
                <AccordionItem key={item.value} value={item.value}>
                  <AccordionTrigger className="text-base duration-200 ease-out active:scale-[0.97]">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent>
                    <p>{item.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <nav
          aria-label="Внизу страницы"
          className="mx-auto flex max-w-5xl flex-wrap gap-x-6 gap-y-3 px-6 py-8 text-sm text-muted-foreground"
        >
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => {
                if (link.season) selectSeason(link.season)
              }}
              className="transition-colors duration-200 ease-out hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </footer>
    </div>
  )
}
