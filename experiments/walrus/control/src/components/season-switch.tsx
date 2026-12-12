import { useEffect, useRef, useState, type KeyboardEvent } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import type { SeasonId } from "@/content/seasons"
import { seasons } from "@/content/seasons"
import StatusMark, { type StatusMarkStatus } from "@/components/StatusMark"

const press =
  "cursor-pointer transition-transform duration-200 ease-out active:scale-[0.97] motion-reduce:transform-none"

type SeasonSwitchProps = {
  season: SeasonId
  onChange: (season: SeasonId) => void
}

export function SeasonSwitch({ season, onChange }: SeasonSwitchProps) {
  const reduce = useReducedMotion() === true
  const order: SeasonId[] = ["winter", "summer"]
  const [mark, setMark] = useState<StatusMarkStatus>("pending")
  const skip = useRef(true)

  useEffect(() => {
    if (skip.current) {
      skip.current = false
      return
    }
    setMark("pending")
    const timer = window.setTimeout(() => setMark("done"), 40)
    return () => window.clearTimeout(timer)
  }, [season])

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return
    event.preventDefault()
    const next: SeasonId =
      event.key === "ArrowRight"
        ? season === "winter"
          ? "summer"
          : "winter"
        : season === "summer"
          ? "winter"
          : "summer"
    onChange(next)
    document.getElementById(`tab-${next}`)?.focus()
  }

  return (
    <div className="flex flex-col gap-4">
      <div
        role="tablist"
        aria-label="Зима или лето"
        onKeyDown={onKeyDown}
        className="grid grid-cols-2 gap-1 rounded-full bg-secondary p-1"
      >
        {order.map((id) => {
          const selected = season === id
          const item = seasons[id]
          return (
            <button
              key={id}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={selected}
              aria-controls="seasons"
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(id)}
              className={`${press} focus-visible:ring-ring/50 relative rounded-full px-4 py-3 text-left focus-visible:ring-3 focus-visible:outline-none`}
            >
              {selected && !reduce ? (
                <motion.span
                  layoutId="season-pill"
                  className="bg-primary pointer-events-none absolute inset-0 rounded-full"
                  transition={{ duration: 0.26, ease: "easeOut" }}
                />
              ) : null}
              {selected && reduce ? (
                <span className="bg-primary absolute inset-0 rounded-full" />
              ) : null}
              <span
                className={`relative z-10 block text-sm font-medium ${selected ? "text-primary-foreground" : "text-secondary-foreground"}`}
              >
                {item.tab}
              </span>
              <span
                className={`relative z-10 mt-0.5 block text-xs ${selected ? "text-primary-foreground/80" : "text-muted-foreground"}`}
              >
                {item.hint}
              </span>
            </button>
          )
        })}
      </div>
      <div className="flex items-start gap-3">
        <StatusMark
          status={mark}
          strike={false}
          size={22}
          color="oklch(0.6231 0.188 259.8145)"
          doneColor="oklch(0.6231 0.188 259.8145)"
          label={season === "winter" ? "Зима" : "Лето"}
        />
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={season}
            aria-live="polite"
            className="text-muted-foreground text-sm leading-relaxed"
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: 18 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: -18 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            {season === "winter"
              ? "На странице зима: лёд, Берингово море, короткий путь ко дну."
              : "На странице лето: берег, длинный заплыв, линька."}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  )
}
