import { CheckCircle2, UserRound } from 'lucide-react'
import StarRating from './StarRating.jsx'

function ReviewCard({ review }) {
  const formattedDate = new Date(
    review.createdAt,
  ).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

  return (
    <article className="border-b border-slate-100 py-6 last:border-0">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500">
            <UserRound size={19} />
          </div>

          <div>
            <h4 className="font-semibold text-slate-900">
              {review.customerName}
            </h4>

            <p className="mt-1 text-xs text-slate-500">
              {formattedDate}
            </p>
          </div>
        </div>

        <StarRating rating={review.rating} size={15} />
      </div>

      <div className="ml-13 mt-4">
        <h5 className="text-sm font-semibold text-slate-800">
          {review.title}
        </h5>

        <p className="mt-2 text-sm leading-6 text-slate-600">
          {review.comment}
        </p>

        <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-emerald-600">
          <CheckCircle2 size={14} />
          Verified customer review
        </div>
      </div>
    </article>
  )
}

export default ReviewCard