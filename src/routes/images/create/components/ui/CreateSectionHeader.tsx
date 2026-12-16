type CreateSectionHeaderProps = {
  icon: React.ElementType
  label: string
  className?: string
}

export function CreateSectionHeader({
  icon: Icon,
  label,
  className,
}: CreateSectionHeaderProps) {
  return (
    <div className={`flex items-center gap-3 opacity-80 ${className}`}>
      <Icon weight="duotone" className="text-2xl" />
      <h1 className="text-lg font-semibold">{label}</h1>
    </div>
  )
}
