export default function RedButton({ as: Component = 'button', className = '', ...props }) {
  return (
    <Component
      type={Component === 'button' ? 'button' : undefined}
      className={`inline-flex items-center justify-center gap-1.5 rounded-md border border-red-700 bg-red-700 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-900 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-60 dark:border-red-200 dark:bg-red-700 dark:text-whie dark:hover:bg-red-900 ${className}`}
      {...props}
    />
  )
}
