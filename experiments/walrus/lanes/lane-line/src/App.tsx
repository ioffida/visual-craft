import { useEffect, useState } from "react"
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "motion/react"
import { Spotlight } from "@/components/ui/spotlight"
import { FloatingNav } from "@/components/ui/floating-navbar"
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
import { Button } from "@/components/ui/button"
import { TextShimmer } from "@/components/velora/text-shimmer"
import { Typewriter } from "@/components/velora/typewriter"
import { TextHighlighter } from "@/components/velora/text-highlighter"
import { EvervaultCard } from "@/components/ui/evervault-card"
import { AuroraText } from "@/components/ui/aurora-text"
import { CardStack } from "@/components/ui/card-stack"
import { TextEffect } from "@/components/ui/text-effect"
import { Particles } from "@/components/ui/particles"
import { TextGenerateEffect } from "@/components/ui/text-generate-effect"
import TextAnimate from "@/components/ui/text-animate"
import BlurText from "@/components/BlurText"
import Aurora from "@/components/Aurora"

type Season = "winter" | "summer"

const press =
  "motion-safe:duration-200 motion-safe:ease-out motion-safe:active:scale-[0.97]"

const seasonStack = [
  {
    id: 1,
    name: "Зима",
    designation: "Паковый лёд",
    content: <p>Отдых на дрейфующих льдинах между погружениями ко дну.</p>,
  },
  {
    id: 2,
    name: "Лето",
    designation: "Берег",
    content: <p>Когда лёд уходит, стадо ложится на береговое лежбище.</p>,
  },
  {
    id: 3,
    name: "Весь год",
    designation: "Шельф",
    content: <p>Кормёжка остаётся на дне: моллюски и другие донные животные.</p>,
  },
]

const navItems = [
  { name: "Зима", link: "#winter" },
  { name: "Лето", link: "#summer" },
]

const seasons = {
  winter: {
    title: "Зима на льду",
    label: "Лёд",
    rest: "Зимой место отдыха — дрейфующий лёд.",
    summary:
      "Стада держатся у пакового льда. Льдина — площадка между погружениями на дно, а не запас еды.",
    places: [
      {
        name: "Берингово море",
        note: "Тихоокеанские моржи проводят зиму на паковом льду Берингова моря.",
      },
      {
        name: "Северная Атлантика",
        note: "Атлантические моржи зимой остаются у льда Северной Атлантики и соседних арктических морей.",
      },
    ],
    cards: [
      {
        title: "Паковый лёд",
        body: "Льдина держит стадо между кормёжками. На открытый пляж зимой моржи почти не выходят.",
        more: "Пока лёд закрывает шельф, морж отдыхает на нём, а за пищей уходит вниз, к дну.",
        foot: "Площадка для отдыха",
      },
      {
        title: "Кормёжка у дна",
        body: "Между выходами на лёд морж ныряет к шельфу и ищет моллюсков усами.",
        more: "Зимний день строится из коротких выходов на льдину и погружений к донным животным.",
        foot: "Между погружениями",
      },
      {
        title: "Выход на льдину",
        body: "Клыки помогают подтянуться из воды. Стадо лежит на льду вплотную.",
        more: "Клык здесь опора, а не оружие для охоты: добыча остаётся на дне.",
        foot: "На льду",
      },
    ],
    steps: [
      {
        name: "На льдине",
        text: "Стадо лежит на дрейфующем льду и отдыхает после предыдущего нырка.",
      },
      {
        name: "Ко дну",
        text: "Морж уходит под лёд и собирает моллюсков на шельфе.",
      },
      {
        name: "Снова на лёд",
        text: "После кормёжки он выбирается на льдину и ложится рядом с остальными.",
      },
    ],
  },
  summer: {
    title: "Лето на берегу",
    label: "Берег",
    rest: "Летом, когда лёд уходит, отдых переходит на берег.",
    summary:
      "Многие тихоокеанские моржи идут на север, в Чукотское море. Когда льда над кормёжкой нет, они ложатся на берегу.",
    places: [
      {
        name: "Чукотское море",
        note: "Летом тихоокеанские моржи уходят на север и держатся у кромки льда, пока она ещё рядом.",
      },
      {
        name: "Береговое лежбище",
        note: "Когда лёд уходит с районов кормёжки, местом отдыха становится берег, а не льдина.",
      },
    ],
    cards: [
      {
        title: "Следом за льдом",
        body: "Кромка льда сдвигается на север. Моржи проходят Берингов пролив.",
        more: "Пока лёд ещё есть над мелководьем, летний отдых остаётся на льду, как зимой.",
        foot: "Северный ход",
      },
      {
        title: "Береговые лежбища",
        body: "Без льда моржи выходят на берег большими группами. Пляж занимает место льдины.",
        more: "Лежбище тесное: животные лежат вплотную, как раньше лежали на льду.",
        foot: "На суше",
      },
      {
        title: "Тот же шельф",
        body: "Кормёжка по-прежнему на дне материковой отмели, уже под открытой водой.",
        more: "Меняется только площадка для отдыха. Нырок за моллюсками остаётся.",
        foot: "Снова ко дну",
      },
    ],
    steps: [
      {
        name: "На лежбище",
        text: "Стадо отдыхает на берегу, когда льда над местом кормёжки уже нет.",
      },
      {
        name: "К отмели",
        text: "Морж плывёт к мелководному шельфу и ныряет за моллюсками.",
      },
      {
        name: "Обратно на берег",
        text: "После кормёжки он возвращается на лежбище и ложится в тесной группе.",
      },
    ],
  },
} as const

const yearRound = [
  {
    title: "Усы",
    body: "Жёсткие вибриссы на морде ищут добычу в донном грунте.",
    more: "И зимой, и летом рацион держится на двустворчатых моллюсках и другой донной живности.",
    foot: "Весь год",
  },
  {
    title: "Клыки",
    body: "Удлинённые верхние клыки есть у самцов и самок.",
    more: "Ими морж опирается, когда выбирается из воды на лёд зимой или на камни летом.",
    foot: "Весь год",
  },
  {
    title: "Стадо",
    body: "Моржи лежат вплотную друг к другу.",
    more: "Тесный контакт сохраняется и на зимней льдине, и на летнем береговом лежбище.",
    foot: "Весь год",
  },
] as const

function seasonFromHash(hash: string): Season | null {
  if (hash === "#summer") return "summer"
  if (hash === "#winter") return "winter"
  return null
}

export default function App() {
  const reducedMotion = useReducedMotion()
  const [season, setSeason] = useState<Season>("winter")
  const [placeIndex, setPlaceIndex] = useState(0)
  const [cardIndex, setCardIndex] = useState(0)
  const [stepIndex, setStepIndex] = useState(0)
  const [factIndex, setFactIndex] = useState(0)

  useEffect(() => {
    const applyHash = () => {
      const next = seasonFromHash(window.location.hash)
      if (!next) return
      setSeason(next)
      setPlaceIndex(0)
      setCardIndex(0)
      setStepIndex(0)
    }
    applyHash()
    window.addEventListener("hashchange", applyHash)
    return () => window.removeEventListener("hashchange", applyHash)
  }, [])

  function selectSeason(next: Season) {
    setSeason(next)
    setPlaceIndex(0)
    setCardIndex(0)
    setStepIndex(0)
    const hash = `#${next}`
    if (window.location.hash !== hash) {
      history.replaceState(null, "", hash)
    }
    document.getElementById("seasons")?.scrollIntoView({ behavior: "smooth" })
  }

  const current = seasons[season]
  const place = current.places[placeIndex]
  const card = current.cards[cardIndex]
  const step = current.steps[stepIndex]
  const fact = yearRound[factIndex]
  const seasonName = season === "winter" ? "Зима" : "Лето"

  return (
    <MotionConfig reducedMotion="user">
      <FloatingNav navItems={navItems} />
      <main>
        <section className="relative isolate overflow-hidden px-6 pt-24 pb-20">
          <Particles
            className="absolute inset-0 z-0"
            quantity={90}
            size={0.7}
            color="#4c6fff"
            ease={30}
            vx={0.25}
            vy={-0.2}
          />
          <Spotlight
            className="-top-40 left-0 z-[1] md:-top-20 md:left-60"
            fill="var(--primary)"
          />
          <div className="relative z-10 mx-auto flex max-w-5xl flex-col gap-6">
            <TextShimmer className="text-sm font-medium tracking-wide">
              Зима и лето
            </TextShimmer>
            <h1 className="max-w-3xl font-serif text-4xl leading-tight text-foreground sm:text-6xl">
              Как моржи проводят{" "}
              <AuroraText
                speed={1.6}
                colors={["#7aa2ff", "#3b6cff", "#9ec5ff", "#5b7cfa"]}
              >
                зиму и лето
              </AuroraText>
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground">
              Год моржа держится у{" "}
              <TextHighlighter duration={0.28}>морского льда</TextHighlighter>.
              Зимой стадо отдыхает на льдинах. Летом, когда лёд отступает, многие
              выходят на берег и продолжают нырять к дну.
            </p>
            <p className="text-base text-foreground">
              Сейчас они{" "}
              <Typewriter
                words={["на паковом льду", "на береговых лежбищах"]}
                typeSpeed={70}
                deleteSpeed={40}
                holdTime={1600}
              />
            </p>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                size="lg"
                className={press}
                onClick={() => selectSeason("winter")}
              >
                Открыть зиму
              </Button>
              <Button
                type="button"
                size="lg"
                variant="outline"
                className={press}
                onClick={() => selectSeason("summer")}
              >
                Открыть лето
              </Button>
            </div>
          </div>
        </section>

        <section className="relative min-h-112 overflow-hidden px-6 py-16">
          <div className="pointer-events-none absolute inset-0">
            <Aurora
              lightMode
              mouseInteraction
              paused={reducedMotion === true}
              colorStops={["#9ec5ff", "#d7e6ff", "#7aa2ff"]}
              amplitude={1.1}
              blend={0.55}
              speed={1}
            />
          </div>
          <div className="relative z-10 mx-auto flex max-w-5xl flex-col gap-8">
            <BlurText
              text="Кромка льда двигается вместе с сезоном"
              animateBy="words"
              direction="bottom"
              loop
              loopDelay={1.4}
              className="max-w-3xl font-serif text-3xl text-foreground sm:text-4xl"
            />
            <TextGenerateEffect words="Льдина зимой. Берег летом. Дно круглый год." />
            <div className="flex justify-center pt-4">
              <CardStack items={seasonStack} />
            </div>
          </div>
        </section>

        <section id="seasons" className="relative scroll-mt-28 px-6 py-16">
          <div id="winter" className="absolute top-0" />
          <div id="summer" className="absolute top-0" />
          <div className="mx-auto flex max-w-5xl flex-col gap-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl">
                <h2 className="font-serif text-3xl text-foreground">Два сезона</h2>
                <p className="mt-2 text-muted-foreground">
                  Нажмите «Зима» или «Лето». Ниже сменится заголовок, места, карточки и ход дня.
                </p>
              </div>
              <div role="tablist" aria-label="Сезон" className="flex gap-2">
                <Button
                  id="tab-winter"
                  role="tab"
                  type="button"
                  size="lg"
                  variant={season === "winter" ? "default" : "outline"}
                  aria-selected={season === "winter"}
                  aria-controls="panel-season"
                  className={press}
                  onClick={() => selectSeason("winter")}
                >
                  Зима
                </Button>
                <Button
                  id="tab-summer"
                  role="tab"
                  type="button"
                  size="lg"
                  variant={season === "summer" ? "default" : "outline"}
                  aria-selected={season === "summer"}
                  aria-controls="panel-season"
                  className={press}
                  onClick={() => selectSeason("summer")}
                >
                  Лето
                </Button>
              </div>
            </div>

            <AnimatePresence mode="wait">
            <motion.div
              key={season}
              id="panel-season"
              role="tabpanel"
              data-season={season}
              aria-labelledby={season === "winter" ? "tab-winter" : "tab-summer"}
              className="flex flex-col gap-8"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
            >
              <p aria-live="polite" className="text-sm text-muted-foreground">
                Открыта вкладка: {seasonName}
              </p>
              <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
                <div className="flex flex-col gap-6">
                  <h3 className="font-serif text-4xl text-foreground">{current.title}</h3>
                  <TextEffect
                    key={season}
                    per="word"
                    preset="slide"
                    className="max-w-2xl text-foreground"
                  >
                    {current.summary}
                  </TextEffect>
                  <div className="flex flex-wrap gap-2" role="group" aria-label="Места">
                    {current.places.map((item, index) => (
                      <Button
                        key={item.name}
                        type="button"
                        variant={placeIndex === index ? "default" : "outline"}
                        aria-pressed={placeIndex === index}
                        className={press}
                        onClick={() => setPlaceIndex(index)}
                      >
                        {item.name}
                      </Button>
                    ))}
                  </div>
                  <motion.div
                    key={place.name}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                  >
                    <Card>
                      <CardHeader>
                        <CardTitle>{place.name}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p>{place.note}</p>
                      </CardContent>
                      <CardFooter>{seasonName}</CardFooter>
                    </Card>
                  </motion.div>
                  <div className="grid gap-4 md:grid-cols-3">
                    {current.cards.map((item, index) => (
                      <Card
                        key={item.title}
                        className={
                          cardIndex === index
                            ? "h-full ring-2 ring-primary"
                            : "h-full"
                        }
                      >
                        <CardHeader>
                          <CardTitle>{item.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p>{item.body}</p>
                        </CardContent>
                        <CardFooter>
                          <Button
                            type="button"
                            size="sm"
                            variant={cardIndex === index ? "default" : "outline"}
                            aria-pressed={cardIndex === index}
                            className={press}
                            onClick={() => setCardIndex(index)}
                          >
                            {cardIndex === index ? "Открыто" : "Открыть"}
                          </Button>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <p className="text-sm text-muted-foreground">{current.rest}</p>
                  <EvervaultCard
                    text={current.label}
                    className="mx-auto h-72 max-w-xs"
                  />
                </div>
              </div>

              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>{card.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>{card.more}</p>
                  </CardContent>
                  <CardFooter>{card.foot}</CardFooter>
                </Card>
              </motion.div>

              <div className="flex flex-col gap-4">
                <h3 className="font-serif text-2xl text-foreground">Ход дня</h3>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Ход дня">
                  {current.steps.map((item, index) => (
                    <Button
                      key={item.name}
                      type="button"
                      variant={stepIndex === index ? "default" : "outline"}
                      aria-pressed={stepIndex === index}
                      className={press}
                      onClick={() => setStepIndex(index)}
                    >
                      {item.name}
                    </Button>
                  ))}
                </div>
                <motion.div
                  key={step.name}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle>{step.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p>{step.text}</p>
                    </CardContent>
                    <CardFooter>{seasonName}</CardFooter>
                  </Card>
                </motion.div>
              </div>

              <Button
                type="button"
                variant="secondary"
                className={press}
                onClick={() =>
                  selectSeason(season === "winter" ? "summer" : "winter")
                }
              >
                {season === "winter" ? "Перейти к лету" : "Перейти к зиме"}
              </Button>
            </motion.div>
            </AnimatePresence>
          </div>
        </section>

        <section className="px-6 py-16">
          <div className="mx-auto flex max-w-5xl flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="max-w-xl"
            >
              <TextAnimate
                text="Что не меняется"
                type="fadeInUp"
                className="m-0 p-0 font-serif text-3xl text-foreground"
              />
              <p className="mt-2 text-muted-foreground">
                Нажмите карточку. Ниже откроется, что остаётся и зимой, и летом.
              </p>
            </motion.div>
            <div className="grid gap-4 md:grid-cols-3">
              {yearRound.map((item, index) => (
                <Card
                  key={item.title}
                  className={
                    factIndex === index ? "h-full ring-2 ring-primary" : "h-full"
                  }
                >
                  <CardHeader>
                    <CardTitle>{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>{item.body}</p>
                  </CardContent>
                  <CardFooter>
                    <Button
                      type="button"
                      size="sm"
                      variant={factIndex === index ? "default" : "outline"}
                      aria-pressed={factIndex === index}
                      className={press}
                      onClick={() => setFactIndex(index)}
                    >
                      {factIndex === index ? "Выбрано" : "Показать"}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
            <motion.div
              key={fact.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>{fact.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{fact.more}</p>
                </CardContent>
                <CardFooter>{fact.foot}</CardFooter>
              </Card>
            </motion.div>
          </div>
        </section>

        <section className="px-6 py-16">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-serif text-3xl text-foreground">Вопросы</h2>
            <Accordion defaultValue={["winter"]} className="mt-6">
              <AccordionItem value="winter">
                <AccordionTrigger>Как моржи проводят зиму?</AccordionTrigger>
                <AccordionContent>
                  Они остаются у морского льда. Льдины — место отдыха между
                  погружениями ко дну, где морж ест моллюсков и других донных
                  животных. Стадо собирается на льду, а не на длинном открытом
                  пляже.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="summer">
                <AccordionTrigger>Как моржи проводят лето?</AccordionTrigger>
                <AccordionContent>
                  Они идут за льдом, который отступает на север. Когда льдин
                  больше нет над районами кормёжки, моржи выходят на береговые
                  лежбища большими группами и по-прежнему ныряют на мелководный
                  шельф.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>
      </main>
      <footer className="border-t border-border px-6 py-8">
        <div className="mx-auto flex max-w-5xl gap-6 text-sm">
          <a
            href="#winter"
            onClick={(event) => {
              event.preventDefault()
              selectSeason("winter")
            }}
            className="text-muted-foreground transition-colors duration-200 ease-out hover:text-foreground motion-safe:active:scale-[0.97]"
          >
            Зима
          </a>
          <a
            href="#summer"
            onClick={(event) => {
              event.preventDefault()
              selectSeason("summer")
            }}
            className="text-muted-foreground transition-colors duration-200 ease-out hover:text-foreground motion-safe:active:scale-[0.97]"
          >
            Лето
          </a>
        </div>
      </footer>
    </MotionConfig>
  )
}
