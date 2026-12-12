import { useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { enter, pose } from "@/lib/motion"
import type { Place } from "@/lib/seasons"
import { cn } from "@/lib/utils"

export function PlacePicker({ places }: { places: Place[] }) {
  const reduce = useReducedMotion() === true
  const [active, setActive] = useState(places[0]?.id ?? "")
  const current = places.find((place) => place.id === active) ?? places[0]

  if (!current) return null

  return (
    <div className="mt-8">
      <p id="places-label" className="text-sm font-medium text-foreground">
        Места этого сезона
      </p>
      <div
        className="mt-3 flex flex-wrap gap-2"
        role="group"
        aria-labelledby="places-label"
      >
        {places.map((place, index) => {
          const open = place.id === current.id
          return (
            <motion.div
              key={place.id}
              initial={pose(reduce, true)}
              animate={pose(reduce, false)}
              transition={enter(reduce ? 0 : index * 0.05)}
            >
            <button
              type="button"
              className={cn(
                "pressable cursor-pointer rounded-full px-4 py-2 text-sm font-medium",
                open
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground",
              )}
              aria-pressed={open}
              onClick={() => setActive(place.id)}
            >
              {place.label}
            </button>
            </motion.div>
          )
        })}
      </div>
      <motion.p
        key={current.id}
        className="mt-4 max-w-2xl leading-relaxed text-muted-foreground"
        aria-live="polite"
        initial={pose(reduce, true)}
        animate={pose(reduce, false)}
        transition={enter(0)}
      >
        {current.text}
      </motion.p>
    </div>
  )
}
