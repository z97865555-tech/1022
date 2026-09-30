import { AnimatedLink } from "@/components/AnimatedLink";

const navItems = [
  { label: "About me", href: "/classic#about-me" },
  { label: "Work", href: "/works" },
  { label: "Skill", href: "/classic#skill" },
  { label: "Contact", href: "/classic#contact" },
];

export function Navigation() {
  return (
    <header className="fixed top-0 z-50 w-full px-6 py-6 md:px-12 lg:px-20">
      <nav className="mx-auto flex max-w-6xl items-center justify-between">
        <AnimatedLink
          href="/"
          className="font-serif text-sm tracking-wide text-charcoal"
        >
          Elaine
        </AnimatedLink>

        <ul className="flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item.href}>
              <AnimatedLink
                href={item.href}
                className="font-sans text-sm text-charcoal-light transition-colors duration-300 hover:text-charcoal"
              >
                {item.label}
              </AnimatedLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
