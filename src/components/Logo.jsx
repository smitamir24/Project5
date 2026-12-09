export default function Logo({ light = false }) {
  return (
    <a
      href="#top"
      aria-label="Alivio home"
      className={`font-black leading-none tracking-tight ${light ? 'text-[30px] text-white' : 'text-2xl text-brand'}`}
    >
      Alivio
    </a>
  )
}
