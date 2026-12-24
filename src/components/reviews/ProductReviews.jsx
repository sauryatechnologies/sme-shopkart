
import { useEffect, useState } from 'react'
import { MessageSquare } from 'lucide-react'

import { reviewRepository } from '../../services/repositories/index.js'
import { calculateReviewSummary } from '../../features/reviews/reviewUtils.js'

import RatingSummary from './RatingSummary.jsx'
import ReviewCard from './ReviewCard.jsx'
import ReviewForm from './ReviewForm.jsx'

function ProductReviews({ productId }) {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    let isMounted = true

    const loadReviews = async () => {
      try {
        setLoading(true)
        setLoadError('')

        const result = await reviewRepository.getByProductId(productId)

        if (isMounted) {
          setReviews(result)
        }
      } catch {
        if (isMounted) {
          setLoadError('Unable to load customer reviews.')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    if (productId) {
      loadReviews()
    }

    return () => {
      isMounted = false
    }
  }, [productId])

  const summary = calculateReviewSummary(reviews)

  const handleReviewSubmit = async (reviewData) => {
    try {
      setSubmitting(true)

      const newReview = await reviewRepository.add({
        ...reviewData,
        productId,
      })

      setReviews((currentReviews) => [
        newReview,
        ...currentReviews,
      ])
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      id="product-reviews"
      className="mt-12 scroll-mt-28"
    >
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
          Customer feedback
        </p>

        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
          Customer Reviews
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Real feedback and experiences from our customers.
        </p>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          Loading customer reviews...
        </div>
      ) : loadError ? (
        <div
          role="alert"
          className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-600"
        >
          {loadError}
        </div>
      ) : (
        <>
          <RatingSummary summary={summary} />

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_380px]">
            <div>
              <h3 className="mb-2 flex items-center gap-2 text-lg font-bold text-slate-900">
                <MessageSquare size={19} />
                All Reviews ({reviews.length})
              </h3>

              {reviews.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
                  <MessageSquare
                    size={32}
                    className="mx-auto text-slate-300"
                  />

                  <p className="mt-3 font-semibold text-slate-700">
                    No reviews yet
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    Be the first to share your experience.
                  </p>
                </div>
              ) : (
                <div className="mt-2 rounded-2xl border border-slate-200 bg-white px-5">
                  {reviews.map((review) => (
                    <ReviewCard
                      key={review.id}
                      review={review}
                    />
                  ))}
                </div>
              )}
            </div>

            <div>
              <ReviewForm
                onSubmit={handleReviewSubmit}
                submitting={submitting}
              />
            </div>
          </div>
        </>
      )}
    </section>
  )
}

export default ProductReviews
