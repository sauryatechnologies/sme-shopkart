import { Star } from 'lucide-react'

function StarRating({
  rating = 0,
  size = 16,
  showValue = false,
  className = '',
}) {
  const normalizedRating = Math.min(
    5,
    Math.max(0, Number(rating) || 0),
  )

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= Math.round(normalizedRating)

          return (
            <Star
              key={star}
              size={size}
              fill={filled ? 'currentColor' : 'none'}
              className={
                filled ? 'text-amber-400' : 'text-slate-300'
              }
            />
          )
        })}
      </div>

      {showValue && (
        <span className="text-sm font-semibold text-slate-700">
          {normalizedRating.toFixed(1)}
        </span>
      )}
    </div>
  )
}

export default StarRating