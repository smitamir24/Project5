import Container from './ui/Container'
import Button from './ui/Button'
import Logo from './Logo'
import { navLinks } from '../data/content'

export default function Header() {
  return (
    <header className="sticky top-0 z-10 bg-white shadow-[0_1px_6px_rgba(0,0,0,0.08)]">
      <Container className="flex h-16 items-center">
        <Logo />
        <nav aria-label="Main" className="ml-[72px] hidden gap-12 text-sm md:flex">
          {navLinks.map((l) => (
            <a key={l.label} href={l.href} className="hover:text-brand">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-8 text-sm">
          <a href="#signin" className="hidden font-bold sm:inline">Sign in</a>
          <Button size="sm" href="#trial">Start Trial</Button>
        </div>
      </Container>
    </header>
  )
}
