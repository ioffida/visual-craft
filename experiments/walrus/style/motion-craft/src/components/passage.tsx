import { motion, useReducedMotion } from "motion/react"
import { FactGrid } from "@/components/fact-grid"
import { enter, pose } from "@/lib/motion"
import { passage } from "@/lib/seasons"

export function Passage() {
  const reduce = useReducedMotion() === true

  return (
    <section id="passage" className="scroll-mt-28 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <motion.h2
          id="passage-title"
          className="font-serif text-3xl tracking-tight text-foreground md:text-4xl"
          initial={pose(reduce, true)}
          whileInView={pose(reduce, false)}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={enter(0)}
        >
          Между сезонами
        </motion.h2>
        <motion.p
          className="mt-3 max-w-2xl text-muted-foreground"
          initial={pose(reduce, true)}
          whileInView={pose(reduce, false)}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={enter(0.05)}
        >
          Весна и осень — это дорога, по которой стадо меняет зимний лёд на
          летний берег и обратно.
        </motion.p>
        <div className="mt-8">
          <FactGrid
            items={passage}
            labelledBy="passage-title"
            when="view"
            columns="two"
            idPrefix="passage"
          />
        </div>
      </div>
    </section>
  )
}
