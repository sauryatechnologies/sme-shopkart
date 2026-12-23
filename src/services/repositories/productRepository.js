
import dataProvider from '../providers/dataProvider.js'

const productRepository = {
  async getAll() {
    return dataProvider.getProducts()
  },

  async getById(productId) {
    if (!productId) {
      return null
    }

    return dataProvider.getProductById(productId)
  },

  async getBySlug(slug) {
    if (!slug) {
      return null
    }

    return dataProvider.getProductBySlug(slug)
  },

  async getByCategory(categoryId) {
    if (!categoryId) {
      return []
    }

    return dataProvider.getProductsByCategory(categoryId)
  },

  async getFeatured() {
    return dataProvider.getFeaturedProducts()
  },
}

export default productRepository
