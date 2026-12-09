import Container from './ui/Container'
import Logo from './Logo'
import { navLinks } from '../data/content'

export default function Footer() {
  return (
    <footer className="bg-forest pt-[72px] pb-24 text-white">
      <Container>
        <Logo light />
        <nav aria-label="Footer" className="mt-8 flex flex-col items-start gap-[22px] text-base">
          {navLinks.map((l) => (
            <a key={l.label} href={l.href} className="hover:underline">
              {l.label}
            </a>
          ))}
        </nav>
      </Container>
    </footer>
  )
}
