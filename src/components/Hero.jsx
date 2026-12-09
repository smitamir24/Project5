import Container from './ui/Container'
import Button from './ui/Button'
import { img } from '../lib/images'

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[560px] items-center overflow-hidden lg:min-h-[675px]">
      <img
        src={img('hero-photo')}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-[70%_30%]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-white/70 lg:hidden" />
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-linear-to-r from-white from-30% via-white/60 via-48% to-transparent to-68% lg:block"
      />
      <Container className="relative">
        <h1 className="mb-7 font-serif text-[40px] leading-[1.17] font-bold text-brand lg:text-[52px]">
          Be aware,<br />Manage well.
        </h1>
        <p className="mb-10 max-w-[400px] text-base text-muted">
          Everyone experiences stress in different ways. Let Alivio guide you, in a personalized journal experience, to overcome your stress.
        </p>
        <Button href="#solutions">Find Your Way</Button>
      </Container>
    </section>
  )
}
