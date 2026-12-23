
import { banners, categories, products } from '../../data/index.js'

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
}

export default staticDataProvider
