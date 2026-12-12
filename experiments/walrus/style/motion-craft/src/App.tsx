import { useState } from "react"
import { Clock, Shell, Snowflake, Sun } from "lucide-react"
import { FloatingNav } from "@/components/ui/floating-navbar"
import { Hero } from "@/components/hero"
import { Passage } from "@/components/passage"
import { Questions } from "@/components/questions"
import { SeasonMarquee } from "@/components/season-marquee"
import { SeasonStory } from "@/components/season-story"
import { SiteFooter } from "@/components/site-footer"
import type { SeasonId } from "@/lib/seasons"

const navItems = [
  { name: "Зима", link: "#winter", icon: <Snowflake size={16} /> },
  { name: "Лето", link: "#summer", icon: <Sun size={16} /> },
  { name: "Сутки", link: "#day", icon: <Clock size={16} /> },
  { name: "Ответы", link: "#questions", icon: <Shell size={16} /> },
]

export default function App() {
  const [season, setSeason] = useState<SeasonId>("winter")

  return (
    <div className="min-h-screen bg-background text-foreground">
      <FloatingNav navItems={navItems} />
      <main id="top">
        <Hero season={season} onSeason={setSeason} />
        <SeasonMarquee />
        <SeasonStory season={season} onSeason={setSeason} />
        <Passage />
        <SeasonMarquee reverse />
        <Questions season={season} />
      </main>
      <SiteFooter />
    </div>
  )
}
