
import {
  banners,
  categories,
  products,
  reviews,
} from '../../data/index.js'

const REVIEWS_STORAGE_KEY = 'sme-shopkart-reviews'

const getStoredReviews = () => {
  try {
    const storedReviews = localStorage.getItem(REVIEWS_STORAGE_KEY)

    return storedReviews ? JSON.parse(storedReviews) : []
  } catch {
    return []
  }
}

const saveStoredReviews = (storedReviews) => {
  localStorage.setItem(
    REVIEWS_STORAGE_KEY,
    JSON.stringify(storedReviews),
  )
}

const staticDataProvider = {
  async getCategories() {
    return categories
      .filter((category) => category.isActive)
      .sort((a, b) => a.displayOrder - b.displayOrder)
  },

  async getCategoryById(categoryId) {
    return (
      categories.find(
        (category) => category.id === categoryId && category.isActive,
      ) || null
    )
  },

  async getCategoryBySlug(slug) {
    return (
      categories.find(
        (category) => category.slug === slug && category.isActive,
      ) || null
    )
  },

  async getProducts() {
    return products.filter((product) => product.isActive)
  },

  async getProductById(productId) {
    return (
      products.find(
        (product) => product.id === productId && product.isActive,
      ) || null
    )
  },

  async getProductBySlug(slug) {
    return (
      products.find(
        (product) => product.slug === slug && product.isActive,
      ) || null
    )
  },

  async getProductsByCategory(categoryId) {
    return products.filter(
      (product) =>
        product.categoryId === categoryId && product.isActive,
    )
  },

  async getFeaturedProducts() {
    return products.filter(
      (product) => product.isFeatured && product.isActive,
    )
  },

  async getBanners() {
    return banners
      .filter((banner) => banner.isActive)
      .sort((a, b) => a.displayOrder - b.displayOrder)
  },

  async getReviewsByProductId(productId) {
    const storedReviews = getStoredReviews()

    return [...reviews, ...storedReviews]
      .filter(
        (review) =>
          review.productId === productId &&
          review.status === 'approved',
      )
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime(),
      )
  },

  async addReview(review) {
    const storedReviews = getStoredReviews()

    const newReview = {
      ...review,
      id: `review-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'approved',
    }

    saveStoredReviews([...storedReviews, newReview])

    return newReview
  },
}

export default staticDataProvider
