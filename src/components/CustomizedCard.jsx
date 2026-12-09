import { img } from '../lib/images'
import { customizedCard } from '../data/content'

export default function CustomizedCard() {
  return (
    <aside
      aria-label="Example of a customized journal"
      className="absolute -bottom-12 left-3 min-h-[224px] w-[226px] bg-white px-[22px] pt-[22px] pb-5 text-center shadow-[0_4px_18px_rgba(0,0,0,0.14)] lg:top-[266px] lg:bottom-auto lg:-left-12"
    >
      <p className="inline-block border-b border-gray-300 px-3 pb-1 text-xs">Customized For</p>
      <img
        src={img('product-portrait')}
        alt=""
        width="40"
        height="40"
        className="mx-auto mt-3.5 mb-1 size-10 rounded-full bg-mint object-cover object-[50%_15%]"
      />
      <p className="mb-3.5 text-[9px]">{customizedCard.name}</p>
      <h3 className="mb-2.5 text-left font-serif text-sm font-bold">Your custom contents</h3>
      <ul className="list-disc pl-4 text-left text-[9px] leading-[2]">
        {customizedCard.items.map((i) => <li key={i}>{i}</li>)}
      </ul>
    </aside>
  )
}
