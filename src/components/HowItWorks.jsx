import Container from './ui/Container'
import Step from './Step'
import { steps } from '../data/content'

export default function HowItWorks() {
  return (
    <section id="why-alivio" className="py-[72px] lg:pt-[120px] lg:pb-[130px]">
      <Container>
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <div>
            <p className="mb-1 text-[17px]">How it works</p>
            <h2 className="font-serif text-[30px] leading-[1.55] font-bold text-brand lg:text-[38px]">
              Understand &amp; Release<br />the stress in 3 steps
            </h2>
          </div>
          <p className="max-w-[520px] pt-0 text-[15px] leading-[1.7] lg:pt-[22px]">
            Alivio offers as many journals it takes, tackling different areas such as anxiety, overwhelmingness, sadness, or anger, and a variety of personal causes, to help you become aware of your emotions, and guide you in how to manage stress.
          </p>
        </div>
        <div className="mt-14 grid items-start gap-10 lg:mt-[90px] lg:grid-cols-3 lg:gap-[72px]">
          {steps.map((s) => <Step key={s.num} {...s} />)}
        </div>
      </Container>
    </section>
  )
}
