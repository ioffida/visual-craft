import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import StatusMark, { type StatusMarkStatus } from "@/components/StatusMark"
import { SeasonSwitch } from "@/components/season-switch"
import { Spotlight } from "@/components/ui/spotlight"
import { seasonCopy, type Season } from "@/lib/seasons"

const ease = "easeOut" as const

type SeasonHeroProps = {
  season: Season
  onSeason: (season: Season) => void
}

const titleWords = "Как моржи проводят зиму и лето".split(" ")

export function SeasonHero({ season, onSeason }: SeasonHeroProps) {
  const reduce = useReducedMotion() === true
  const copy = seasonCopy[season]
  const [mark, setMark] = useState<StatusMarkStatus>("running")

  useEffect(() => {
    if (reduce) {
      setMark("done")
      return
    }
    setMark("running")
    const timer = window.setTimeout(() => setMark("done"), 720)
    return () => window.clearTimeout(timer)
  }, [season, reduce])

  return (
    <section
      id="seasons"
      data-catalog-id="hero-spotlight"
      className="relative isolate min-h-svh overflow-hidden"
      aria-labelledby="season-title"
    >
      <Spotlight
        className="-top-40 left-0 md:-top-20 md:left-60"
        fill="oklch(0.6231 0.188 259.8145)"
      />
      <DriftOrbs reduce={reduce} season={season} />
      <div className="relative z-10 mx-auto flex min-h-svh max-w-6xl flex-col justify-center px-6 py-24">
        <motion.p
          className="font-mono text-xs tracking-widest text-primary uppercase"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0.28 : 0.6, ease }}
        >
          Два сезона одного зверя
        </motion.p>
        <h1
          id="season-title"
          className="mt-4 max-w-3xl font-serif text-5xl leading-tight font-medium tracking-tight text-balance sm:text-6xl"
        >
          {titleWords.map((word, index) => (
            <motion.span
              key={word}
              className="mr-[0.25em] inline-block"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 36 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={{
                duration: reduce ? 0.28 : 0.7,
                ease,
                delay: reduce ? 0 : 0.08 + index * 0.07,
              }}
            >
              {word}
            </motion.span>
          ))}
        </h1>
        <div className="mt-8">
          <SeasonSwitch
            season={season}
            onSeason={onSeason}
            label="Сезон"
            variant="tabs"
            idPrefix="hero"
          />
        </div>
        <p className="mt-4 flex items-center gap-3 font-mono text-xs tracking-widest text-primary uppercase" aria-live="polite">
          <span data-catalog-id="success-status-mark">
            <StatusMark
              status={mark}
              label={season === "winter" ? "Зима" : "Лето"}
              strike={false}
              size={28}
              color="oklch(0.6231 0.188 259.8145)"
              doneColor="oklch(0.6231 0.188 259.8145)"
            />
          </span>
          <span>{season === "winter" ? "На экране зима" : "На экране лето"}</span>
        </p>
        <div
          id="season-panel"
          role="tabpanel"
          aria-labelledby={season === "winter" ? "hero-winter" : "hero-summer"}
          className="mt-6"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={season}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 42 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -28 }}
              transition={{ duration: reduce ? 0.28 : 0.65, ease }}
            >
              <motion.p
                className="font-mono text-xs tracking-widest text-muted-foreground uppercase"
                initial={reduce ? { opacity: 0 } : { opacity: 0, x: -24 }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
                transition={{ duration: reduce ? 0.28 : 0.55, ease }}
              >
                {copy.kicker}
              </motion.p>
              <motion.p
                className="mt-3 max-w-2xl font-serif text-2xl leading-snug text-balance"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 22 }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                transition={{ duration: reduce ? 0.28 : 0.6, ease, delay: reduce ? 0 : 0.08 }}
              >
                {copy.statement}
              </motion.p>
              <motion.p
                className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground"
                aria-live="polite"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                transition={{ duration: reduce ? 0.28 : 0.6, ease, delay: reduce ? 0 : 0.16 }}
              >
                {copy.lede}
              </motion.p>
              <SeasonField season={season} reduce={reduce} onSeason={onSeason} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

function DriftOrbs({ reduce, season }: { reduce: boolean; season: Season }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -left-16 top-16 size-80 rounded-full bg-primary/15"
        animate={
          reduce
            ? { opacity: 0.55 }
            : {
                x: season === "winter" ? [0, 90, 0] : [0, 140, 0],
                y: season === "winter" ? [0, 50, 0] : [0, -40, 0],
                opacity: [0.3, 0.7, 0.3],
              }
        }
        transition={{ duration: reduce ? 0.28 : 8, repeat: reduce ? 0 : Infinity, ease }}
      />
      <motion.div
        className="absolute right-[-4rem] bottom-10 size-72 rounded-full bg-accent"
        animate={
          reduce
            ? { opacity: 0.45 }
            : {
                x: season === "winter" ? [0, -70, 0] : [0, -120, 0],
                y: season === "winter" ? [0, -24, 0] : [0, -60, 0],
                opacity: [0.25, 0.55, 0.25],
              }
        }
        transition={{ duration: reduce ? 0.28 : 10, repeat: reduce ? 0 : Infinity, ease }}
      />
      <motion.div
        className="absolute top-1/3 left-1/2 size-24 rounded-full bg-primary/20"
        animate={
          reduce
            ? { opacity: 0.4 }
            : { x: [0, 60, -30, 0], y: [0, -40, 20, 0], opacity: [0.2, 0.6, 0.2] }
        }
        transition={{ duration: reduce ? 0.28 : 7, repeat: reduce ? 0 : Infinity, ease }}
      />
    </div>
  )
}

function SeasonField({
  season,
  reduce,
  onSeason,
}: {
  season: Season
  reduce: boolean
  onSeason: (season: Season) => void
}) {
  const copy = seasonCopy[season]
  return (
    <div className="mt-10 grid gap-4 md:grid-cols-[minmax(0,1.5fr)_minmax(0,0.7fr)]">
      <div className="relative h-64 overflow-hidden rounded-2xl border border-border bg-muted">
        <p className="absolute top-4 left-4 z-10 font-mono text-xs tracking-widest text-foreground/70 uppercase">
          {copy.fieldLabel}
        </p>
        {season === "winter" ? (
          <IceField reduce={reduce} />
        ) : (
          <OpenWater reduce={reduce} />
        )}
        <button
          type="button"
          className="absolute right-4 bottom-4 z-10 min-h-11 cursor-pointer rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-transform duration-200 ease-out active:scale-[0.97] motion-reduce:transform-none"
          onClick={() => onSeason(season === "winter" ? "summer" : "winter")}
        >
          {season === "winter" ? "Смотреть лето" : "Смотреть зиму"}
        </button>
      </div>
      <SunDial season={season} reduce={reduce} label={copy.dialLabel} />
    </div>
  )
}

function IceField({ reduce }: { reduce: boolean }) {
  const floes = [
    { top: "18%", left: "4%", width: "34%", height: "24%", drift: 72, lift: 18, duration: 7 },
    { top: "46%", left: "24%", width: "22%", height: "20%", drift: -64, lift: -14, duration: 8.5 },
    { top: "22%", left: "52%", width: "30%", height: "28%", drift: 58, lift: 22, duration: 6.5 },
    { top: "58%", left: "68%", width: "18%", height: "16%", drift: -48, lift: 12, duration: 9 },
    { top: "70%", left: "12%", width: "16%", height: "14%", drift: 40, lift: -10, duration: 7.5 },
    { top: "36%", left: "78%", width: "14%", height: "18%", drift: -36, lift: 16, duration: 6 },
  ]
  return (
    <div aria-hidden="true" className="absolute inset-0">
      {floes.map((floe, index) => (
        <motion.span
          key={`${floe.left}-${floe.top}`}
          className="absolute rounded-2xl bg-background/85 ring-1 ring-primary/25"
          style={{
            top: floe.top,
            left: floe.left,
            width: floe.width,
            height: floe.height,
          }}
          animate={
            reduce
              ? { opacity: 0.92 }
              : { x: [0, floe.drift, 0], y: [0, floe.lift, 0], opacity: [0.65, 1, 0.65] }
          }
          transition={{
            duration: reduce ? 0.28 : floe.duration,
            repeat: reduce ? 0 : Infinity,
            ease,
            delay: reduce ? 0 : index * 0.15,
          }}
        />
      ))}
      {Array.from({ length: 16 }, (_, index) => (
        <motion.span
          key={index}
          className="absolute size-1.5 rounded-full bg-primary/70"
          style={{ left: `${(index * 6.2) % 96}%`, top: "-6%" }}
          animate={
            reduce
              ? { opacity: 0.45 }
              : { y: [0, 300], x: [0, index % 2 === 0 ? 18 : -18], opacity: [0, 0.9, 0] }
          }
          transition={{
            duration: reduce ? 0.28 : 2.8 + (index % 5) * 0.45,
            repeat: reduce ? 0 : Infinity,
            ease,
            delay: reduce ? 0 : index * 0.18,
          }}
        />
      ))}
    </div>
  )
}

function OpenWater({ reduce }: { reduce: boolean }) {
  const bands = [0, 1, 2, 3, 4, 5]
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <motion.span
        className="absolute top-[6%] right-[8%] size-36 rounded-full bg-primary/30"
        animate={
          reduce
            ? { opacity: 0.85 }
            : { x: [0, -36, 20, 0], y: [0, 16, -12, 0], opacity: [0.4, 1, 0.45] }
        }
        transition={{ duration: reduce ? 0.28 : 6.5, repeat: reduce ? 0 : Infinity, ease }}
      />
      {bands.map((band) => (
        <motion.span
          key={band}
          className="absolute h-10 w-[160%] rounded-full bg-primary/25"
          style={{ top: `${12 + band * 14}%`, left: "-30%" }}
          animate={
            reduce
              ? { opacity: 0.55 }
              : { x: [0, band % 2 === 0 ? 120 : -90, 0], y: [0, band % 2 === 0 ? -8 : 8, 0], opacity: [0.25, 0.75, 0.25] }
          }
          transition={{
            duration: reduce ? 0.28 : 4.5 + band * 0.7,
            repeat: reduce ? 0 : Infinity,
            ease,
            delay: reduce ? 0 : band * 0.12,
          }}
        />
      ))}
    </div>
  )
}

function SunDial({
  season,
  reduce,
  label,
}: {
  season: Season
  reduce: boolean
  label: string
}) {
  const swing = season === "winter" ? [-36, 8, -36] : [0, 220, 0]
  return (
    <div className="relative flex h-64 flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-4">
      <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
        {label}
      </p>
      <div className="relative mx-auto size-40" aria-hidden="true">
        <motion.div
          className="absolute inset-0 rounded-full border border-dashed border-primary/40"
          animate={reduce ? { opacity: 0.7 } : { rotate: season === "winter" ? [0, 50, 0] : [0, 360] }}
          transition={{
            duration: reduce ? 0.28 : season === "winter" ? 9 : 12,
            repeat: reduce ? 0 : Infinity,
            ease,
          }}
        />
        <motion.div
          className="absolute inset-4 rounded-full border border-primary/30"
          animate={reduce ? { opacity: 0.8 } : { rotate: season === "winter" ? [0, -30, 0] : [0, -180, 0] }}
          transition={{
            duration: reduce ? 0.28 : season === "winter" ? 7 : 8,
            repeat: reduce ? 0 : Infinity,
            ease,
          }}
        />
        <div className="absolute inset-[38%] rounded-full bg-primary/80" />
        <motion.div
          className="absolute top-[18%] left-1/2 size-4 -translate-x-1/2 rounded-full bg-primary"
          animate={
            reduce
              ? { opacity: 0.9 }
              : {
                  x: season === "winter" ? [-18, 22, -18] : [-52, 52, -52],
                  y: season === "winter" ? [8, 0, 8] : [-6, 28, -6],
                  opacity: [0.55, 1, 0.55],
                }
          }
          transition={{
            duration: reduce ? 0.28 : season === "winter" ? 5.5 : 4.2,
            repeat: reduce ? 0 : Infinity,
            ease,
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 h-1/2 w-px origin-top bg-primary"
          animate={reduce ? { opacity: 0.9 } : { rotate: swing, opacity: [0.45, 1, 0.45] }}
          transition={{
            duration: reduce ? 0.28 : season === "winter" ? 6 : 8,
            repeat: reduce ? 0 : Infinity,
            ease,
          }}
        />
      </div>
      <p className="text-sm text-muted-foreground">
        {season === "winter"
          ? "Свет короткий, охота идёт у дна."
          : "День почти не кончается, стадо кормится очередями."}
      </p>
    </div>
  )
}
