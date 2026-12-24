import StarRating from './StarRating.jsx'
import RatingDistribution from './RatingDistribution.jsx'

function RatingSummary({ summary }) {
  if (!summary) return null

  const {
    averageRating,
    totalReviews,
    distribution,
  } = summary

  return (
    <div className="grid grid-cols-1 gap-8 rounded-2xl border border-slate-200 bg-white p-6 sm:grid-cols-2">
      <div className="flex flex-col items-center justify-center text-center">
        <p className="text-5xl font-bold tracking-tight text-slate-900">
          {averageRating.toFixed(1)}
        </p>

        <div className="mt-3">
          <StarRating rating={averageRating} size={20} />
        </div>

        <p className="mt-2 text-sm text-slate-500">
          Based on {totalReviews}{' '}
          {totalReviews === 1 ? 'review' : 'reviews'}
        </p>
      </div>

      <div className="flex items-center">
        <div className="w-full">
          <RatingDistribution distribution={distribution} />
        </div>
      </div>
    </div>
  )
}

export default RatingSummary