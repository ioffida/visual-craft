import { useState } from "react"
import { SeasonFaq } from "@/components/season-faq"
import { SeasonHero } from "@/components/season-hero"
import { SeasonLife } from "@/components/season-life"
import { SiteFooter } from "@/components/site-footer"
import { FloatingNav } from "@/components/ui/floating-navbar"
import type { Season } from "@/lib/seasons"

export default function App() {
  const [season, setSeason] = useState<Season>("winter")

  const navItems = [
    {
      name: "Зима",
      link: "#seasons",
      current: season === "winter",
      onClick: () => setSeason("winter"),
    },
    {
      name: "Лето",
      link: "#seasons",
      current: season === "summer",
      onClick: () => setSeason("summer"),
    },
    { name: "Жизнь", link: "#life" },
    { name: "Вопросы", link: "#questions" },
  ]

  return (
    <div className="min-h-screen bg-background font-sans text-foreground antialiased">
      <nav aria-label="Разделы" data-catalog-id="nav-floating">
        <FloatingNav navItems={navItems} />
      </nav>
      <main>
        <SeasonHero season={season} onSeason={setSeason} />
        <SeasonLife season={season} onSeason={setSeason} />
        <SeasonFaq />
      </main>
      <SiteFooter season={season} onSeason={setSeason} />
    </div>
  )
}
