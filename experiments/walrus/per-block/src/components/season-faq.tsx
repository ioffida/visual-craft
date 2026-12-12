import { useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { cn } from "@/lib/utils"
import { questions } from "@/lib/seasons"

export function SeasonFaq() {
  const reduce = useReducedMotion() === true
  const [open, setOpen] = useState<string[]>(["winter-where"])

  return (
    <section
      id="questions"
      data-catalog-id="faq-accordion"
      className="mx-auto max-w-3xl px-6 py-20"
      aria-labelledby="faq-title"
    >
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
        whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.28, ease: "easeOut" }}
      >
        <p className="font-mono text-xs tracking-widest text-primary uppercase">
          Вопросы
        </p>
        <h2 id="faq-title" className="mt-3 font-serif text-4xl tracking-tight">
          Зима и лето рядом
        </h2>
        <p className="mt-3 text-muted-foreground">
          Коротко о том, что меняется у моржа вместе с сезоном, и о том, что остаётся.
        </p>
        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Открыть вопрос">
          {questions.map((item, index) => {
            const selected = open.includes(item.id)
            return (
              <motion.button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setOpen([item.id])}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
                animate={
                  reduce
                    ? { opacity: 1 }
                    : { opacity: 1, y: selected ? [8, 0] : 0, scale: selected ? 1 : 0.96 }
                }
                transition={{
                  duration: reduce ? 0.28 : 0.45,
                  ease: "easeOut",
                  delay: reduce ? 0 : index * 0.06,
                }}
                className={cn(
                  "min-h-11 cursor-pointer rounded-full border border-border px-4 text-sm font-medium transition-transform duration-200 ease-out active:scale-[0.97] motion-reduce:transform-none",
                  selected
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-foreground hover:bg-muted"
                )}
              >
                {item.chip}
              </motion.button>
            )
          })}
        </div>
        <Accordion value={open} onValueChange={setOpen} className="mt-8">
          {questions.map((item, index) => (
            <motion.div
              key={item.id}
              className="border-b border-border last:border-b-0"
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: -20 }}
              whileInView={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{
                duration: reduce ? 0.28 : 0.5,
                ease: "easeOut",
                delay: reduce ? 0 : index * 0.05,
              }}
            >
              <AccordionItem value={item.id}>
                <AccordionTrigger className="font-serif text-lg">
                  {item.ask}
                </AccordionTrigger>
                <AccordionContent>
                  <p>{item.answer}</p>
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </motion.div>
    </section>
  )
}
