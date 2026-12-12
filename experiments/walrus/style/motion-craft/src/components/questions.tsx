import { motion, useReducedMotion } from "motion/react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { enter, pose } from "@/lib/motion"
import { questions, type SeasonId } from "@/lib/seasons"

export function Questions({ season }: { season: SeasonId }) {
  const reduce = useReducedMotion() === true
  const visible = questions.filter(
    (item) => item.season === season || item.season === "both",
  )

  return (
    <section id="questions" className="scroll-mt-28 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <motion.h2
          className="font-serif text-3xl tracking-tight text-foreground md:text-4xl"
          initial={pose(reduce, true)}
          whileInView={pose(reduce, false)}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={enter(0)}
        >
          Короткие ответы
        </motion.h2>
        <motion.p
          key={season}
          className="mt-3 max-w-2xl text-muted-foreground"
          initial={pose(reduce, true)}
          animate={pose(reduce, false)}
          transition={enter(0.05)}
        >
          {season === "winter"
            ? "Вопросы про зиму на льду. Нажмите строку, чтобы открыть ответ."
            : "Вопросы про лето на берегу. Нажмите строку, чтобы открыть ответ."}
        </motion.p>
        <Accordion key={season} className="mt-8 max-w-3xl">
          {visible.map((item) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger className="pressable text-base">
                {item.q}
              </AccordionTrigger>
              <AccordionContent>
                <p>{item.a}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
