import dataProvider from '../providers/dataProvider.js'

const reviewRepository = {
  async getByProductId(productId) {
    if (!productId) return []

    return dataProvider.getReviewsByProductId(productId)
  },

  async add(review) {
    if (!review) {
      throw new Error('Review data is required.')
    }

    return dataProvider.addReview(review)
  },
}

export default reviewRepository