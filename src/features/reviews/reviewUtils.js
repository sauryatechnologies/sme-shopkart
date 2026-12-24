export const calculateReviewSummary = (reviews = []) => {
  const totalReviews = reviews.length

  if (totalReviews === 0) {
    return {
      averageRating: 0,
      totalReviews: 0,
      distribution: [5, 4, 3, 2, 1].map((rating) => ({
        rating,
        count: 0,
        percentage: 0,
      })),
    }
  }

  const totalRating = reviews.reduce(
    (sum, review) => sum + Number(review.rating || 0),
    0,
  )

  const averageRating = totalRating / totalReviews

  const distribution = [5, 4, 3, 2, 1].map((rating) => {
    const count = reviews.filter(
      (review) => Number(review.rating) === rating,
    ).length

    return {
      rating,
      count,
      percentage: (count / totalReviews) * 100,
    }
  })

  return {
    averageRating: Number(averageRating.toFixed(1)),
    totalReviews,
    distribution,
  }
}