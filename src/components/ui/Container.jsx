export default function Container({ wide = false, className = '', children }) {
  return (
    <div className={`mx-auto w-full px-6 ${wide ? 'max-w-[1184px]' : 'max-w-[1088px]'} ${className}`}>
      {children}
    </div>
  )
}
