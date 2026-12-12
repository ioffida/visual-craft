import { motion, useReducedMotion } from "motion/react"
import { enter, pose } from "@/lib/motion"
import { cn } from "@/lib/utils"

const phrases = [
  "Зима на льду",
  "Кромка Берингова моря",
  "Нырок к моллюскам",
  "Лето на берегу",
  "Залежка на Чукотке",
  "Путь к корму",
]

export function SeasonMarquee({ reverse = false }: { reverse?: boolean }) {
  const reduce = useReducedMotion() === true
  const line = reduce ? phrases : [...phrases, ...phrases]

  return (
    <motion.div
      aria-hidden
      initial={pose(reduce, true)}
      whileInView={pose(reduce, false)}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={enter(0)}
      className="overflow-hidden border-y border-border"
    >
      <div
        className={cn(
          "flex gap-8 py-3",
          reduce
            ? "flex-wrap px-6"
            : reverse
              ? "motion-marquee-reverse w-max"
              : "motion-marquee w-max",
        )}
      >
        {line.map((phrase, index) => (
          <span
            key={`${phrase}-${index}`}
            className="text-sm font-medium tracking-wide text-muted-foreground"
          >
            {phrase}
          </span>
        ))}
      </div>
    </motion.div>
  )
}
