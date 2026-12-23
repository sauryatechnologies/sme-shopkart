
import dataProvider from '../providers/dataProvider.js'

const categoryRepository = {
  async getAll() {
    return dataProvider.getCategories()
  },

  async getById(categoryId) {
    if (!categoryId) {
      return null
    }

    return dataProvider.getCategoryById(categoryId)
  },

  async getBySlug(slug) {
    if (!slug) {
      return null
    }

    return dataProvider.getCategoryBySlug(slug)
  },
}

export default categoryRepository
