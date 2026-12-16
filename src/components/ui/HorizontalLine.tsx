type Props = {
  className?: string
}

export default function HorizontalLine({ className }: Props) {
  return (
    <div className={`border-b border-foreground opacity-25 ${className}`}></div>
  )
}
