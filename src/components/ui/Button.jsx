const sizes = {
  sm: 'h-[38px] px-7 text-sm',
  md: 'h-12 px-[30px] text-base',
}

export default function Button({ href = '#', size = 'md', children, ...rest }) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-[3px] bg-brand text-white transition-colors hover:bg-brand-dark ${sizes[size]}`}
      {...rest}
    >
      {children}
    </a>
  )
}
