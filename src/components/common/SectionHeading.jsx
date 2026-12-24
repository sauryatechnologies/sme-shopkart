
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function SectionHeading({
  eyebrow,
  title,
  description,
  actionLabel,
  actionTo,
  rightContent,
  align = 'left',
}) {
  const isCentered = align === 'center'

  return (
    <div
      className={`flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between ${
        isCentered ? 'text-center sm:flex-col sm:items-center' : ''
      }`}
    >
      <div className="max-w-2xl">
        {eyebrow && (
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
            {eyebrow}
          </span>
        )}

        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {title}
        </h2>

        {description && (
          <p className="mt-3 text-sm leading-7 text-slate-500 sm:text-base">
            {description}
          </p>
        )}
      </div>

      {!isCentered && rightContent && (
        <div className="flex shrink-0 items-center gap-2">
          {rightContent}
        </div>
      )}

      {!rightContent && actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-800"
        >
          {actionLabel}
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      )}
    </div>
  )
}

export default SectionHeading
