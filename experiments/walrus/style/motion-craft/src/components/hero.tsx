import { Snowflake, Sun } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { Spotlight } from "@/components/ui/spotlight"
import { enter, pose, slidePose } from "@/lib/motion"
import type { SeasonId } from "@/lib/seasons"

const titleWords = ["Как", "моржи", "проводят", "зиму", "и", "лето"]

export function Hero({
  season,
  onSeason,
}: {
  season: SeasonId
  onSeason: (season: SeasonId) => void
}) {
  const reduce = useReducedMotion() === true

  return (
    <header className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <span className="orb orb-a" />
        <span className="orb orb-b" />
        <span className="orb orb-c" />
      </div>
      <div className="spotlight-drift pointer-events-none absolute inset-0">
        <Spotlight
          className="-top-40 left-0 md:left-40"
          fill="var(--primary)"
        />
      </div>
      <div className="relative z-10 mx-auto flex min-h-[88vh] max-w-5xl flex-col justify-end px-6 pt-28 pb-20">
        <motion.p
          className="text-sm font-medium text-primary"
          initial={pose(reduce, true)}
          animate={pose(reduce, false)}
          transition={enter(0)}
        >
          Тихоокеанский морж
        </motion.p>
        <h1 className="mt-3 max-w-3xl font-serif text-5xl tracking-tight text-foreground md:text-6xl">
          {titleWords.map((word, index) => (
            <motion.span
              key={word}
              className="mr-[0.25em] inline-block"
              initial={pose(reduce, true)}
              animate={pose(reduce, false)}
              transition={enter(reduce ? 0 : 0.05 + index * 0.05)}
            >
              {word}
            </motion.span>
          ))}
        </h1>
        <motion.p
          className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground"
          initial={pose(reduce, true)}
          animate={pose(reduce, false)}
          transition={enter(0.1)}
        >
          Зиму они проводят на плавучем льду Берингова моря. Летом лёд
          отступает в Чукотское море: самки с детёнышами идут за ним, а многие
          самцы выходят на берег.
        </motion.p>
        <motion.div
          className="mt-8 flex flex-wrap gap-3"
          initial={pose(reduce, true)}
          animate={pose(reduce, false)}
          transition={enter(0.15)}
        >
          <a
            href="#winter"
            aria-current={season === "winter" ? "true" : undefined}
            className={
              season === "winter"
                ? "pressable inline-flex cursor-pointer items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground"
                : "pressable inline-flex cursor-pointer items-center gap-2 rounded-md bg-secondary px-4 py-2.5 text-sm font-medium text-secondary-foreground"
            }
            onClick={() => onSeason("winter")}
          >
            <Snowflake size={16} />
            Зима на льду
          </a>
          <a
            href="#summer"
            aria-current={season === "summer" ? "true" : undefined}
            className={
              season === "summer"
                ? "pressable inline-flex cursor-pointer items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground"
                : "pressable inline-flex cursor-pointer items-center gap-2 rounded-md bg-secondary px-4 py-2.5 text-sm font-medium text-secondary-foreground"
            }
            onClick={() => onSeason("summer")}
          >
            <Sun size={16} />
            Лето на берегу
          </a>
        </motion.div>
        <motion.p
          key={season}
          className="mt-4 text-sm text-muted-foreground"
          initial={slidePose(reduce, true, season === "summer" ? "right" : "left")}
          animate={slidePose(reduce, false, season === "summer" ? "right" : "left")}
          transition={enter(0)}
        >
          {season === "winter"
            ? "Сейчас на странице зима."
            : "Сейчас на странице лето."}
        </motion.p>
      </div>
    </header>
  )
}
