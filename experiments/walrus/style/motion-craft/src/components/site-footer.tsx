const links = [
  { href: "#winter", label: "Зима" },
  { href: "#summer", label: "Лето" },
  { href: "#day", label: "Сутки" },
  { href: "#questions", label: "Ответы" },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border px-6 py-8">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-3">
        <p className="text-sm font-medium text-foreground">Моржи</p>
        <nav aria-label="По подвалу" className="flex flex-wrap gap-x-5 gap-y-2">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="pressable text-sm text-muted-foreground hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
