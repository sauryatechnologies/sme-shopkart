
import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, Search, X } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'

import ProductCard from '../components/product/ProductCard.jsx'
import { categoryRepository, productRepository } from '../services/repositories/index.js'

function CategoryPage() {
  const { categorySlug } = useParams()

  const [category, setCategory] = useState(null)
  const [products, setProducts] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('featured')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let isMounted = true

    async function loadCategoryData() {
      try {
        setIsLoading(true)
        setError(null)
        setCategory(null)
        setProducts([])

        const categoryData = await categoryRepository.getBySlug(categorySlug)

        if (!isMounted) {
          return
        }

        if (!categoryData) {
          setIsLoading(false)
          return
        }

        const productData = await productRepository.getByCategory(
          categoryData.id,
        )

        if (!isMounted) {
          return
        }

        setCategory(categoryData)
        setProducts(productData.filter((product) => product.isActive))
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load this category. Please try again.',
          )
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    loadCategoryData()

    return () => {
      isMounted = false
    }
  }, [categorySlug, reloadKey])

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase()

    const result = products.filter((product) => {
      return (
        !normalizedSearch ||
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.brand?.toLowerCase().includes(normalizedSearch)
      )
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
  }, [products, searchTerm, sortBy])

  function clearFilters() {
    setSearchTerm('')
    setSortBy('featured')
  }

  function handleRetry() {
    setReloadKey((currentKey) => currentKey + 1)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-4 w-32 rounded bg-slate-200" />
            <div className="mt-5 h-10 w-2/3 max-w-lg rounded bg-slate-200" />
            <div className="mt-4 h-4 w-full max-w-xl rounded bg-slate-200" />

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
              {Array.from({ length: 8 }).map((_, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl bg-white"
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
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-lg rounded-2xl border border-rose-100 bg-white p-8 text-center shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">
            Unable to load category
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">{error}</p>

          <button
            type="button"
            onClick={handleRetry}
            className="btn btn-primary mt-6"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  if (!category) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4">
        <div className="max-w-md text-center">
          <h1 className="text-2xl font-bold text-slate-900">
            Category Not Found
          </h1>
          <p className="mt-3 text-sm leading-7 text-slate-500">
            This category may have been removed or is currently unavailable.
            Explore our other shopping categories instead.
          </p>

          <Link
            to="/products"
            className="btn btn-primary mt-6 inline-flex items-center gap-2"
          >
            <ArrowLeft size={17} aria-hidden="true" />
            Browse All Products
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-br from-blue-50 via-white to-violet-50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-800"
          >
            <ArrowLeft size={17} aria-hidden="true" />
            All Products
          </Link>

          <div className="mt-6 max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Explore our collection
            </span>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              {category.name}
            </h1>

            <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
              {category.description ||
                `Explore our collection of ${category.name.toLowerCase()} products and find something you love.`}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5">
          <div className="grid gap-4 md:grid-cols-[1fr_220px]">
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
                placeholder={`Search in ${category.name}...`}
                aria-label={`Search in ${category.name}`}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
              />
            </div>

            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              aria-label="Sort category products"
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
              products found in {category.name}
            </p>

            {(searchTerm || sortBy !== 'featured') && (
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

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-100 bg-white px-6 py-16 text-center">
            <Search
              size={36}
              className="mx-auto text-slate-300"
              aria-hidden="true"
            />

            <h2 className="mt-4 text-lg font-semibold text-slate-800">
              {products.length === 0
                ? 'No products available yet'
                : 'No matching products found'}
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              {products.length === 0
                ? `We are working on adding products to ${category.name}. Please check back soon.`
                : 'Try another search term to find products in this category.'}
            </p>

            {searchTerm && (
              <button
                type="button"
                onClick={clearFilters}
                className="btn btn-primary mt-5"
              >
                Clear Search
              </button>
            )}
          </div>
        )}
      </section>
    </div>
  )
}

export default CategoryPage
