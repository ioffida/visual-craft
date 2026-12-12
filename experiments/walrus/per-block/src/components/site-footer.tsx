import { motion, useReducedMotion } from "motion/react"
import type { Season } from "@/lib/seasons"
import { cn } from "@/lib/utils"

const links = [
  { name: "Сезоны", href: "#seasons" },
  { name: "Жизнь", href: "#life" },
  { name: "Вопросы", href: "#questions" },
]

const press =
  "inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 text-sm font-medium transition-transform duration-200 ease-out active:scale-[0.97] motion-reduce:transform-none"

export function SiteFooter({
  season,
  onSeason,
}: {
  season: Season
  onSeason: (season: Season) => void
}) {
  const reduce = useReducedMotion() === true
  return (
    <footer data-catalog-id="footer-links" className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-serif text-lg">Зима и лето моржа</p>
        <div className="flex flex-wrap items-center gap-2">
          <motion.a
            href="#seasons"
            aria-current={season === "winter" ? "true" : undefined}
            onClick={() => onSeason("winter")}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
            whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            animate={reduce ? { opacity: 1 } : { scale: season === "winter" ? 1 : 0.96 }}
            transition={{ duration: reduce ? 0.28 : 0.45, ease: "easeOut" }}
            className={cn(
              press,
              season === "winter"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Зима
          </motion.a>
          <motion.a
            href="#seasons"
            aria-current={season === "summer" ? "true" : undefined}
            onClick={() => onSeason("summer")}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
            whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            animate={reduce ? { opacity: 1 } : { scale: season === "summer" ? 1 : 0.96 }}
            transition={{ duration: reduce ? 0.28 : 0.45, ease: "easeOut", delay: reduce ? 0 : 0.06 }}
            className={cn(
              press,
              season === "summer"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Лето
          </motion.a>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {links.map((link, index) => (
              <li key={link.href}>
                <motion.a
                  href={link.href}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: reduce ? 0.28 : 0.45,
                    ease: "easeOut",
                    delay: reduce ? 0 : 0.1 + index * 0.06,
                  }}
                  className="inline-flex min-h-11 cursor-pointer items-center text-sm text-muted-foreground transition-transform duration-200 ease-out hover:text-foreground active:scale-[0.97] motion-reduce:transform-none"
                >
                  {link.name}
                </motion.a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
