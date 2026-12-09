import Container from './ui/Container'
import Button from './ui/Button'
import { img } from '../lib/images'

export default function StorySection() {
  return (
    <section id="community" className="bg-forest py-[72px] text-white lg:pt-[110px] lg:pb-[120px]">
      <Container wide className="grid items-center gap-12 lg:grid-cols-[1fr_675px]">
        <div>
          <h2 className="mb-5 font-serif text-[30px] leading-[1.55] font-bold lg:text-4xl">
            Let&apos;s hear about<br />Kayla&apos;s success story
          </h2>
          <p className="mb-[38px] max-w-[360px] text-[17px]">
            See how well Alivio works in a real customer&apos;s life.
          </p>
          <Button href="#trial">Let&apos;s get started</Button>
        </div>
        <button type="button" aria-label="Play Kayla's success story" className="w-full cursor-pointer overflow-hidden rounded-xl">
          <img
            src={img('kayla-story')}
            alt="Kayla smiling at a cafe table"
            width="363"
            height="209"
            loading="lazy"
            className="aspect-[363/209] h-auto w-full object-cover"
          />
        </button>
      </Container>
    </section>
  )
}
