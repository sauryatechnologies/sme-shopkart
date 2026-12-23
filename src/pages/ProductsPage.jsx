
import { useEffect, useMemo, useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'

import ProductCard from '../components/product/ProductCard.jsx'
import SectionHeading from '../components/common/SectionHeading.jsx'
import {
  categoryRepository,
  productRepository,
} from '../services/repositories/index.js'

function ProductsPage() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('featured')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true

    async function loadProducts() {
      try {
        setIsLoading(true)
        setError(null)

        const [productData, categoryData] = await Promise.all([
          productRepository.getAll(),
          categoryRepository.getAll(),
        ])

        if (isMounted) {
          setProducts(productData.filter((product) => product.isActive))
          setCategories(
            categoryData.filter((category) => category.isActive),
          )
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load products. Please try again.',
          )
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    loadProducts()

    return () => {
      isMounted = false
    }
  }, [])

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase()

    const result = products.filter((product) => {
      const matchesSearch =
        !normalizedSearch ||
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.brand?.toLowerCase().includes(normalizedSearch)

      const matchesCategory =
        selectedCategory === 'all' ||
        product.categoryId === selectedCategory

      return matchesSearch && matchesCategory
    })

    switch (sortBy) {
      case 'price-low':
        return result.sort((a, b) => a.price - b.price)

      case 'price-high':
        return result.sort((a, b) => b.price - a.price)

      case 'rating':
        return result.sort((a, b) => b.rating - a.rating)

      case 'featured':
      default:
        return result.sort(
          (a, b) => Number(b.isFeatured) - Number(a.isFeatured),
        )
    }
  }, [products, searchTerm, selectedCategory, sortBy])

  function clearFilters() {
    setSearchTerm('')
    setSelectedCategory('all')
    setSortBy('featured')
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-br from-blue-50 via-white to-violet-50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Discover something you love"
            title="Explore All Products"
            description="Browse our collection of carefully selected products across everyday shopping categories."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5">
          <div className="grid gap-4 md:grid-cols-[1fr_220px_200px]">
            <div className="relative">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />

              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search products or brands..."
                aria-label="Search products or brands"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
              />
            </div>

            <select
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              aria-label="Filter by category"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
            >
              <option value="all">All Categories</option>

              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              aria-label="Sort products"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
            >
              <option value="featured">Featured First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <p className="text-sm text-slate-500">
              <span className="font-semibold text-slate-900">
                {filteredProducts.length}
              </span>{' '}
              products found
            </p>

            {(searchTerm ||
              selectedCategory !== 'all' ||
              sortBy !== 'featured') && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition hover:text-blue-800"
              >
                <X size={16} aria-hidden="true" />
                Clear filters
              </button>
            )}
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse overflow-hidden rounded-2xl bg-white"
              >
                <div className="aspect-square bg-slate-200" />
                <div className="space-y-3 p-4">
                  <div className="h-3 w-1/3 rounded bg-slate-200" />
                  <div className="h-4 w-3/4 rounded bg-slate-200" />
                  <div className="h-4 w-1/2 rounded bg-slate-200" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-rose-100 bg-white px-6 py-14 text-center">
            <p className="font-semibold text-rose-600">
              Unable to load products
            </p>
            <p className="mt-2 text-sm text-slate-500">{error}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn btn-primary mt-5"
            >
              Try Again
            </button>
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-100 bg-white px-6 py-16 text-center">
            <SlidersHorizontal
              size={36}
              className="mx-auto text-slate-300"
              aria-hidden="true"
            />
            <h3 className="mt-4 text-lg font-semibold text-slate-800">
              No products found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              {selectedCategory !== 'all'
                ? 'There are currently no products in this category, or your search returned no matches.'
                : 'Try changing your search or category filters.'}
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="btn btn-primary mt-5"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>
    </div>
  )
}

export default ProductsPage
