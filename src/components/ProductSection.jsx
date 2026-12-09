import Container from './ui/Container'
import Button from './ui/Button'
import CustomizedCard from './CustomizedCard'
import { img } from '../lib/images'

export default function ProductSection() {
  return (
    <section id="solutions" className="pt-[72px] pb-24 lg:pt-[110px] lg:pb-[130px]">
      <Container className="grid items-center gap-20 lg:grid-cols-[482px_1fr] lg:gap-[66px]">
        <div className="relative">
          <img
            src={img('product-portrait')}
            alt="Smiling woman in a denim jacket"
            width="259"
            height="232"
            loading="lazy"
            className="aspect-[259/232] h-auto w-full rounded-xl object-cover"
          />
          <CustomizedCard />
        </div>
        <div>
          <p className="mb-1.5 text-[17px]">Our product</p>
          <h2 className="mb-4 font-serif text-[28px] leading-[1.6] font-bold text-brand lg:text-[34px]">
            You tell us your stress,<br />We make your diary
          </h2>
          <p className="mb-[30px] max-w-[440px] text-[15px] leading-[1.6]">
            Everyone experiences it, and in different ways.<br />
            Let Alivio guide you, in a personalized journal experience, to overcome your stress.
          </p>
          <Button href="#trial">Find Your Way</Button>
        </div>
      </Container>
    </section>
  )
}
