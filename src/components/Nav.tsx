const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-10 border-b border-line/60 bg-bg/70 backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <a href="#top" className="font-mono text-sm font-medium">
          chiduso<span className="text-accent">.</span>
        </a>
        <ul className="flex gap-5 text-sm text-muted">
          {links.map((link) => (
            <li key={link.href} className={link.href === "#about" ? "hidden sm:block" : undefined}>
              <a href={link.href} className="transition-colors hover:text-fg">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
