import { useRef } from "react"
import { motion, useReducedMotion } from "motion/react"
import type { Season } from "@/lib/seasons"

const seasons: { value: Season; name: string }[] = [
  { value: "winter", name: "Зима" },
  { value: "summer", name: "Лето" },
]

type SeasonSwitchProps = {
  season: Season
  onSeason: (season: Season) => void
  label: string
  variant?: "tabs" | "toggle"
  idPrefix?: string
}

export function SeasonSwitch({
  season,
  onSeason,
  label,
  variant = "toggle",
  idPrefix = "season",
}: SeasonSwitchProps) {
  const reduce = useReducedMotion() === true
  const buttons = useRef<Record<Season, HTMLButtonElement | null>>({
    winter: null,
    summer: null,
  })

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (variant !== "tabs") return
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return
    event.preventDefault()
    const next: Season = season === "winter" ? "summer" : "winter"
    onSeason(next)
    queueMicrotask(() => buttons.current[next]?.focus())
  }

  return (
    <div
      className="inline-flex w-fit gap-1 rounded-full border border-border bg-card p-1"
      role={variant === "tabs" ? "tablist" : "group"}
      aria-label={label}
      onKeyDown={onKeyDown}
    >
      {seasons.map((item) => {
        const selected = season === item.value
        return (
          <motion.button
            key={item.value}
            ref={(node) => {
              buttons.current[item.value] = node
            }}
            id={`${idPrefix}-${item.value}`}
            type="button"
            initial={false}
            animate={
              reduce
                ? { opacity: 1 }
                : selected
                  ? { y: [8, 0], opacity: 1 }
                  : { y: 0, opacity: 0.78 }
            }
            transition={{ duration: 0.28, ease: "easeOut" }}
            className={
              selected
                ? "min-h-11 cursor-pointer rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-transform duration-200 ease-out active:scale-[0.97] motion-reduce:transform-none"
                : "min-h-11 cursor-pointer rounded-full px-5 text-sm font-medium text-secondary-foreground transition-transform duration-200 ease-out hover:bg-muted active:scale-[0.97] motion-reduce:transform-none"
            }
            onClick={() => onSeason(item.value)}
            {...(variant === "tabs"
              ? {
                  role: "tab" as const,
                  "aria-selected": selected,
                  "aria-controls": "season-panel",
                  tabIndex: selected ? 0 : -1,
                }
              : { "aria-pressed": selected })}
          >
            {item.name}
          </motion.button>
        )
      })}
    </div>
  )
}
