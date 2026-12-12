import { useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { enter, pose } from "@/lib/motion"
import type { Fact } from "@/lib/seasons"
import { cn } from "@/lib/utils"

export function FactGrid({
  items,
  labelledBy,
  when = "mount",
  columns = "three",
  idPrefix = "facts",
}: {
  items: Fact[]
  labelledBy?: string
  when?: "mount" | "view"
  columns?: "two" | "three"
  idPrefix?: string
}) {
  const reduce = useReducedMotion() === true
  const inView = when === "view"
  const [selected, setSelected] = useState(0)
  const current = items[selected] ?? items[0]
  const detailId = `${idPrefix}-detail`

  return (
    <div>
      <ul
        className={
          columns === "two"
            ? "grid list-none gap-4 md:grid-cols-2"
            : "grid list-none gap-4 md:grid-cols-3"
        }
        aria-labelledby={labelledBy}
      >
        {items.map((item, index) => {
          const Icon = item.icon
          const open = index === selected
          return (
            <motion.li
              key={item.title}
              className="h-full"
              initial={pose(reduce, true)}
              animate={inView ? undefined : pose(reduce, false)}
              whileInView={inView ? pose(reduce, false) : undefined}
              viewport={inView ? { once: true, margin: "-10% 0px" } : undefined}
              transition={enter(reduce ? 0 : index * 0.05)}
            >
              <Card className={cn("lift h-full", open && "ring-2 ring-primary")}>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Icon
                      data-icon="inline-start"
                      className={cn("text-primary", open && "icon-float")}
                    />
                    <CardTitle>{item.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="leading-relaxed">{item.body}</p>
                </CardContent>
                <CardFooter className="p-0">
                  <button
                    type="button"
                    className={cn(
                      "pressable flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-4 text-left text-sm",
                      open ? "text-foreground" : "text-muted-foreground",
                    )}
                    aria-pressed={open}
                    aria-controls={detailId}
                    onClick={() => setSelected(index)}
                  >
                    <span>{item.footer}</span>
                    <span className="font-medium">
                      {open ? "Открыто" : "Открыть"}
                    </span>
                  </button>
                </CardFooter>
              </Card>
            </motion.li>
          )
        })}
      </ul>
      {current ? (
        <motion.div
          key={current.title}
          id={detailId}
          aria-live="polite"
          className="mt-4 max-w-2xl"
          initial={pose(reduce, true)}
          animate={pose(reduce, false)}
          transition={enter(0)}
        >
          <p className="text-sm font-medium text-foreground">{current.title}</p>
          <p className="mt-1 leading-relaxed text-muted-foreground">
            {current.detail}
          </p>
        </motion.div>
      ) : null}
    </div>
  )
}
