import { img } from '../lib/images'

export default function Step({ num, title, text, image, alt, offset }) {
  const paragraphs = Array.isArray(text) ? text : [text]
  return (
    <article className="lg:mt-[var(--offset)]" style={{ '--offset': offset }}>
      <h3 className="relative mb-9 flex h-[92px] items-end font-normal">
        <span aria-hidden="true" className="font-serif text-[104px] leading-[0.9] tracking-[-2px] text-mint">
          {num}
        </span>
        <span className="relative mb-2 -ml-[34px] font-serif text-[22px] font-bold text-black">{title}</span>
      </h3>
      <div className="mb-7 text-[14.5px] leading-[1.6] lg:mb-[52px] lg:min-h-[130px]">
        {paragraphs.map((p) => <p key={p}>{p}</p>)}
      </div>
      <img
        src={img(`step-${image}`)}
        alt={alt}
        width="159"
        height="200"
        loading="lazy"
        className="aspect-[159/200] h-auto w-full max-w-[360px] rounded-xl object-cover lg:max-w-none"
      />
    </article>
  )
}
