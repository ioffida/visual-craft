import { useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { SeasonSwitch } from "@/components/season-switch"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { seasonCopy, sharedFacts, type Season } from "@/lib/seasons"

const ease = "easeOut" as const
const press =
  "cursor-pointer transition-transform duration-200 ease-out active:scale-[0.97] motion-reduce:transform-none"

export function SeasonLife({
  season,
  onSeason,
}: {
  season: Season
  onSeason: (season: Season) => void
}) {
  const reduce = useReducedMotion() === true
  const copy = seasonCopy[season]
  const [topic, setTopic] = useState(copy.cards[0].id)
  const [step, setStep] = useState(0)
  const active = copy.cards.find((card) => card.id === topic) ?? copy.cards[0]
  const day = copy.daySteps[step] ?? copy.daySteps[0]

  return (
    <section
      id="life"
      data-catalog-id="card-shadcn"
      className="mx-auto max-w-6xl px-6 py-20"
      aria-labelledby="life-title"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={season}
          initial={reduce ? { opacity: 0 } : { opacity: 0, x: season === "winter" ? -48 : 48 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, x: season === "winter" ? 36 : -36 }}
          transition={{ duration: reduce ? 0.28 : 0.55, ease }}
        >
          <p className="font-mono text-xs tracking-widest text-primary uppercase">
            {season === "winter" ? "Зима" : "Лето"}
          </p>
          <h2 id="life-title" className="mt-3 max-w-2xl font-serif text-4xl tracking-tight">
            {copy.lifeTitle}
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">{copy.lifeLede}</p>
        </motion.div>
      </AnimatePresence>
      <div className="mt-6">
        <SeasonSwitch
          season={season}
          onSeason={onSeason}
          label="Показать сезон в блоках жизни"
          idPrefix="life"
        />
      </div>
      <p className="mt-4 text-sm text-muted-foreground">
        Нажмите тему: откроется её рассказ для выбранного сезона.
      </p>
      <AnimatePresence mode="wait">
        <motion.div
          key={`${season}-${active.id}`}
          className="mt-8"
          initial={reduce ? { opacity: 0 } : { opacity: 0, x: season === "winter" ? -56 : 56, y: 20 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, x: 0, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, x: season === "winter" ? 40 : -40, y: -16 }}
          transition={{ duration: reduce ? 0.28 : 0.55, ease }}
        >
          <Card id="topic-panel">
            <CardHeader>
              <CardDescription className="font-mono text-xs tracking-widest uppercase">
                {active.index} · {season === "winter" ? "Зима" : "Лето"}
              </CardDescription>
              <CardTitle>
                <h3 className="font-serif text-2xl font-medium tracking-tight">
                  {active.title}
                </h3>
              </CardTitle>
              <CardDescription>{active.summary}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <p className="max-w-3xl leading-relaxed">{active.body}</p>
              {active.id === "light" ? <LightMeter season={season} reduce={reduce} /> : null}
              {active.id === "travel" ? <TravelDot season={season} reduce={reduce} /> : null}
            </CardContent>
            <CardFooter>
              <p>{active.foot}</p>
            </CardFooter>
          </Card>
        </motion.div>
      </AnimatePresence>
      <div key={season} className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {copy.cards.map((card, index) => {
          const selected = card.id === active.id
          return (
            <motion.div
              key={card.id}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 48 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={{
                duration: reduce ? 0.28 : 0.6,
                ease,
                delay: reduce ? 0 : index * 0.07,
              }}
            >
            <Card
              className={cn(
                "relative h-full has-[:active]:scale-[0.97] motion-reduce:transform-none",
                press,
                selected && "ring-2 ring-primary"
              )}
            >
              <button
                type="button"
                className="absolute inset-0 z-10 cursor-pointer rounded-xl"
                aria-pressed={selected}
                aria-controls="topic-panel"
                aria-labelledby={`topic-title-${card.id}`}
                onClick={() => setTopic(card.id)}
              />
              <CardHeader className="pointer-events-none">
                <CardDescription className="font-mono text-xs tracking-widest uppercase">
                  {card.index}
                </CardDescription>
                <CardTitle>
                  <h3
                    id={`topic-title-${card.id}`}
                    className="font-serif text-xl font-medium tracking-tight"
                  >
                    {card.title}
                  </h3>
                </CardTitle>
              </CardHeader>
              <CardContent className="pointer-events-none">
                <p>{card.summary}</p>
              </CardContent>
              <CardFooter className="pointer-events-none">
                <p>{selected ? "Открыто" : "Читать"}</p>
              </CardFooter>
            </Card>
            </motion.div>
          )
        })}
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardDescription className="font-mono text-xs tracking-widest uppercase">
              Сутки
            </CardDescription>
            <CardTitle>
              <h3 className="font-serif text-xl font-medium tracking-tight">{copy.dayTitle}</h3>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-3" role="group" aria-label={copy.dayTitle}>
              {copy.daySteps.map((item, index) => {
                const selected = index === step
                return (
                  <motion.button
                    key={item.label}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setStep(index)}
                    initial={false}
                    animate={
                      reduce
                        ? { opacity: 1 }
                        : { y: selected ? -8 : 0, scale: selected ? 1 : 0.96 }
                    }
                    transition={{ duration: 0.28, ease }}
                    className={cn(
                      "min-h-11 rounded-xl p-4 text-left",
                      press,
                      selected
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground"
                    )}
                  >
                    <span className="block font-mono text-xs">0{index + 1}</span>
                    <span className="mt-2 block font-medium">{item.label}</span>
                    <span
                      className={cn(
                        "mt-1 block text-sm",
                        selected ? "text-primary-foreground/80" : "text-muted-foreground"
                      )}
                    >
                      {item.detail}
                    </span>
                  </motion.button>
                )
              })}
            </div>
          </CardContent>
          <CardFooter>
            <AnimatePresence mode="wait">
              <motion.p
                key={`${season}-${step}`}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: reduce ? 0.28 : 0.45, ease }}
              >
                Сейчас: {day.label}. {day.detail}
              </motion.p>
            </AnimatePresence>
          </CardFooter>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription className="font-mono text-xs tracking-widest uppercase">
              Оба сезона
            </CardDescription>
            <CardTitle>
              <h3 className="font-serif text-xl font-medium tracking-tight">
                {sharedFacts.title}
              </h3>
            </CardTitle>
            <CardDescription>{sharedFacts.summary}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="leading-relaxed">{sharedFacts.body}</p>
          </CardContent>
          <CardFooter className="flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={season === "winter"}
              onClick={() => onSeason("winter")}
              className={cn(
                "min-h-11 rounded-full px-4 text-sm font-medium",
                press,
                season === "winter"
                  ? "bg-primary text-primary-foreground"
                  : "bg-background text-foreground"
              )}
            >
              Зима на льду
            </button>
            <button
              type="button"
              aria-pressed={season === "summer"}
              onClick={() => onSeason("summer")}
              className={cn(
                "min-h-11 rounded-full px-4 text-sm font-medium",
                press,
                season === "summer"
                  ? "bg-primary text-primary-foreground"
                  : "bg-background text-foreground"
              )}
            >
              Лето на берегу
            </button>
          </CardFooter>
        </Card>
      </div>
    </section>
  )
}

function LightMeter({ season, reduce }: { season: Season; reduce: boolean }) {
  return (
    <div className="flex h-16 max-w-md items-end gap-1" aria-hidden="true">
      {Array.from({ length: 12 }, (_, index) => {
        const winter = 0.28 + (index % 4) * 0.08
        const summer = 0.62 + Math.sin(index / 1.7) * 0.28
        const amount = season === "winter" ? winter : summer
        return (
          <motion.span
            key={index}
            className="h-full flex-1 origin-bottom rounded-sm bg-primary"
            animate={
              reduce
                ? { opacity: 0.35 + amount * 0.6 }
                : {
                    scaleY: [amount * 0.55, amount, amount * 0.75],
                    opacity: [0.35, 0.95, 0.45],
                  }
            }
            transition={{
              duration: reduce ? 0.28 : 1.5,
              ease,
              delay: reduce ? 0 : index * 0.06,
              repeat: reduce ? 0 : Infinity,
            }}
          />
        )
      })}
    </div>
  )
}

function TravelDot({ season, reduce }: { season: Season; reduce: boolean }) {
  const distance = season === "winter" ? 48 : 180
  return (
    <div className="relative h-8 max-w-md" aria-hidden="true">
      <div className="absolute top-1/2 right-0 left-0 h-px -translate-y-1/2 bg-border" />
      <motion.span
        className="absolute top-1/2 size-3 -translate-y-1/2 rounded-full bg-primary"
        animate={reduce ? { opacity: 1 } : { x: [0, distance, 0], y: [0, -6, 0], opacity: [0.45, 1, 0.45] }}
        transition={{
          duration: reduce ? 0.28 : season === "winter" ? 3.2 : 5,
          repeat: reduce ? 0 : Infinity,
          ease,
        }}
      />
      <motion.span
        className="absolute top-1/2 size-2 -translate-y-1/2 rounded-full bg-primary/50"
        animate={reduce ? { opacity: 0.5 } : { x: [distance, 0, distance], opacity: [0.3, 0.8, 0.3] }}
        transition={{
          duration: reduce ? 0.28 : season === "winter" ? 4 : 6.5,
          repeat: reduce ? 0 : Infinity,
          ease,
        }}
      />
    </div>
  )
}
