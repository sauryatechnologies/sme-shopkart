
import { useState } from 'react'
import { Star } from 'lucide-react'

function ReviewForm({ onSubmit, submitting = false }) {
  const [customerName, setCustomerName] = useState('')
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [title, setTitle] = useState('')
  const [comment, setComment] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!customerName.trim()) {
      setError('Please enter your name.')
      return
    }

    if (rating < 1 || rating > 5) {
      setError('Please select a star rating.')
      return
    }

    if (!title.trim()) {
      setError('Please enter a review title.')
      return
    }

    if (!comment.trim()) {
      setError('Please write your review.')
      return
    }

    if (comment.trim().length < 10) {
      setError('Your review must contain at least 10 characters.')
      return
    }

    try {
      await onSubmit({
        customerName: customerName.trim(),
        rating,
        title: title.trim(),
        comment: comment.trim(),
      })

      setCustomerName('')
      setRating(0)
      setTitle('')
      setComment('')
    } catch (submitError) {
      setError(
        submitError.message || 'Unable to submit your review.',
      )
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      <h3 className="text-lg font-bold text-slate-900">
        Write a customer review
      </h3>

      <p className="mt-1 text-sm text-slate-500">
        Share your experience with this product.
      </p>

      <div className="mt-5">
        <label className="text-sm font-medium text-slate-700">
          Your rating
        </label>

        <div className="mt-2 flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              disabled={submitting}
              onMouseEnter={() => setHoverRating(value)}
              onMouseLeave={() => setHoverRating(0)}
              onClick={() => setRating(value)}
              aria-label={`Rate ${value} out of 5 stars`}
              aria-pressed={rating === value}
              className="rounded p-1 transition-transform hover:scale-110 disabled:cursor-not-allowed"
            >
              <Star
                size={28}
                fill={
                  value <= (hoverRating || rating)
                    ? 'currentColor'
                    : 'none'
                }
                className={
                  value <= (hoverRating || rating)
                    ? 'text-amber-400'
                    : 'text-slate-300'
                }
              />
            </button>
          ))}

          {rating > 0 && (
            <span className="ml-2 text-sm text-slate-500">
              {rating} out of 5
            </span>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="review-customer-name"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          Your name
        </label>

        <input
          id="review-customer-name"
          type="text"
          maxLength={60}
          value={customerName}
          onChange={(event) => setCustomerName(event.target.value)}
          placeholder="Enter your name"
          disabled={submitting}
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
        />
      </div>

      <div className="mt-4">
        <label
          htmlFor="review-title"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          Review title
        </label>

        <input
          id="review-title"
          type="text"
          maxLength={100}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Summarize your experience"
          disabled={submitting}
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
        />
      </div>

      <div className="mt-4">
        <label
          htmlFor="review-comment"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          Your review
        </label>

        <textarea
          id="review-comment"
          rows={4}
          maxLength={1000}
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          placeholder="Tell others what you think about this product..."
          disabled={submitting}
          className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
        />

        <p className="mt-1 text-right text-xs text-slate-400">
          {comment.length}/1000 characters
        </p>
      </div>

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-600"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-5 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? 'Submitting...' : 'Submit review'}
      </button>
    </form>
  )
}

export default ReviewForm
