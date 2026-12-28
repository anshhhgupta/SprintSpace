const VARIANT_CLASSES = {
  primary:
    'bg-indigo-600 text-white shadow-xs hover:bg-indigo-700 focus:ring-indigo-500/40',
  secondary:
    'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 focus:ring-slate-400/30',
  ghost:
    'text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50/60 focus:ring-indigo-500/20',
  danger:
    'bg-rose-600 text-white shadow-xs hover:bg-rose-700 focus:ring-rose-500/40',
}

const SIZE_CLASSES = {
  sm: 'px-3 py-1.5 text-xs gap-1.5',
  md: 'px-4 py-2 text-sm gap-2',
  lg: 'px-4 py-2.5 text-sm gap-2',
}

function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  icon: Icon,
  className = '',
  ...props
}) {
  const variantClass = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary
  const sizeClass = SIZE_CLASSES[size] ?? SIZE_CLASSES.md

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-lg font-semibold transition-colors focus:outline-none focus:ring-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variantClass} ${sizeClass} ${className}`}
      {...props}
    >
      {Icon && <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />}
      {children}
    </button>
  )
}

export default Button
