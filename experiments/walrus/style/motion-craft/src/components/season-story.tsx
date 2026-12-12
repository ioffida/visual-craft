import { useEffect, useRef, type KeyboardEvent } from "react"
import { Snowflake, Sun } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { FactGrid } from "@/components/fact-grid"
import { PlacePicker } from "@/components/place-picker"
import { easeInOut, enter, pose, slidePose } from "@/lib/motion"
import { seasons, type SeasonId } from "@/lib/seasons"
import { cn } from "@/lib/utils"

export function SeasonStory({
  season,
  onSeason,
}: {
  season: SeasonId
  onSeason: (season: SeasonId) => void
}) {
  const reduce = useReducedMotion() === true
  const winterRef = useRef<HTMLButtonElement>(null)
  const summerRef = useRef<HTMLButtonElement>(null)
  const copy = seasons[season]

  useEffect(() => {
    const read = () => {
      if (window.location.hash === "#summer") onSeason("summer")
      if (window.location.hash === "#winter") onSeason("winter")
    }
    read()
    window.addEventListener("hashchange", read)
    return () => window.removeEventListener("hashchange", read)
  }, [onSeason])

  function switchSeason(next: SeasonId, fromKeyboard: boolean) {
    onSeason(next)
    const hash = next === "winter" ? "#winter" : "#summer"
    if (window.location.hash !== hash) {
      window.history.replaceState(null, "", hash)
    }
    if (!fromKeyboard) return
    requestAnimationFrame(() => {
      const node = next === "winter" ? winterRef.current : summerRef.current
      node?.focus()
    })
  }

  function onTabsKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return
    event.preventDefault()
    switchSeason(season === "winter" ? "summer" : "winter", true)
  }

  return (
    <section id="seasons" className="scroll-mt-28 px-6 py-20">
      <div id="winter" className="scroll-mt-28" />
      <div id="summer" className="scroll-mt-28" />
      <div className="mx-auto max-w-5xl">
        <h2 className="font-serif text-3xl tracking-tight text-foreground md:text-4xl">
          Два сезона, два берега
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Вкладки переключают и факты, и то, как устроены одни сутки.
        </p>

        <div
          role="tablist"
          aria-label="Сезон"
          className="relative mt-8 grid max-w-md grid-cols-2 rounded-full bg-muted p-1"
          onKeyDown={onTabsKeyDown}
        >
          <motion.span
            aria-hidden
            className="pointer-events-none absolute top-1 bottom-1 left-1 z-0 w-[calc(50%-0.25rem)] rounded-full bg-primary"
            animate={
              reduce
                ? { opacity: 1, transform: "none" }
                : {
                    opacity: 1,
                    transform:
                      season === "winter" ? "translateX(0%)" : "translateX(100%)",
                  }
            }
            style={
              reduce
                ? { left: season === "winter" ? "0.25rem" : "calc(50%)" }
                : undefined
            }
            transition={{ duration: reduce ? 0.2 : 0.28, ease: easeInOut }}
          />
          <button
            ref={winterRef}
            type="button"
            role="tab"
            id="tab-winter"
            aria-selected={season === "winter"}
            aria-controls="panel-season"
            tabIndex={season === "winter" ? 0 : -1}
            className={cn(
              "pressable relative z-10 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium",
              season === "winter"
                ? "text-primary-foreground"
                : "text-muted-foreground",
            )}
            onClick={() => switchSeason("winter", false)}
          >
            <Snowflake size={16} />
            Зима
          </button>
          <button
            ref={summerRef}
            type="button"
            role="tab"
            id="tab-summer"
            aria-selected={season === "summer"}
            aria-controls="panel-season"
            tabIndex={season === "summer" ? 0 : -1}
            className={cn(
              "pressable relative z-10 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium",
              season === "summer"
                ? "text-primary-foreground"
                : "text-muted-foreground",
            )}
            onClick={() => switchSeason("summer", false)}
          >
            <Sun size={16} />
            Лето
          </button>
        </div>

        <motion.p
          key={`${season}-status`}
          className="mt-4 text-sm font-medium text-foreground"
          aria-live="polite"
          initial={slidePose(reduce, true, season === "summer" ? "right" : "left")}
          animate={slidePose(reduce, false, season === "summer" ? "right" : "left")}
          transition={enter(0)}
        >
          {season === "winter"
            ? "Показана зима: лёд Берингова моря."
            : "Показано лето: берег и северная кромка."}
        </motion.p>

        <div
          role="tabpanel"
          id="panel-season"
          data-season={season}
          aria-labelledby={season === "winter" ? "tab-winter" : "tab-summer"}
          className="mt-10"
        >
          <motion.div
            key={season}
            initial={slidePose(reduce, true, season === "summer" ? "right" : "left")}
            animate={slidePose(reduce, false, season === "summer" ? "right" : "left")}
            transition={enter(0)}
          >
            <p className="text-sm font-medium tracking-wide text-primary uppercase">
              {copy.place}
            </p>
            <p className="season-float mt-3 max-w-2xl font-serif text-4xl tracking-tight text-foreground">
              {copy.label}
            </p>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {copy.lede}
            </p>
          </motion.div>

          <PlacePicker key={`${season}-places`} places={copy.places} />

          <div className="mt-8">
            <FactGrid
              key={`${season}-facts`}
              idPrefix={`${season}-facts`}
              items={copy.facts}
            />
          </div>

          <div id="day" className="scroll-mt-28 mt-16">
            <motion.h2
              key={`${season}-day-title`}
              className="font-serif text-3xl tracking-tight text-foreground"
              initial={pose(reduce, true)}
              animate={pose(reduce, false)}
              transition={enter(0)}
            >
              Одни сутки
            </motion.h2>
            <motion.p
              key={`${season}-day-copy`}
              className="mt-3 max-w-2xl text-muted-foreground"
              initial={slidePose(reduce, true, season === "summer" ? "right" : "left")}
              animate={slidePose(reduce, false, season === "summer" ? "right" : "left")}
              transition={enter(0.05)}
            >
              {season === "winter"
                ? "Зимний день крутится вокруг одной льдины: отдых, нырок, выход обратно."
                : "Летний день длиннее в пути: залежка, заплыв к корму и возвращение на мыс."}
            </motion.p>
            <div className="mt-8">
              <FactGrid
                key={`${season}-day`}
                idPrefix={`${season}-day`}
                items={copy.day}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
