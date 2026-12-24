
import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  ChevronDown,
  SlidersHorizontal,
  X,
  Check,
} from 'lucide-react'

import ProductCard from '../components/product/ProductCard.jsx'
import SectionHeading from '../components/common/SectionHeading.jsx'
import {
  categoryRepository,
  productRepository,
} from '../services/repositories/index.js'
import { searchProducts } from '../features/search/searchUtils.js'

const sortOptions = [
  { value: 'featured', label: 'Featured First' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
]

function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const searchTerm = searchParams.get('search') || ''

  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('featured')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isCategoryOpen, setIsCategoryOpen] = useState(false)
  const [isSortOpen, setIsSortOpen] = useState(false)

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
          setCategories(categoryData.filter((category) => category.isActive))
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
    let result = searchProducts(products, searchTerm)

    if (selectedCategory !== 'all') {
      result = result.filter(
        (product) => product.categoryId === selectedCategory,
      )
    }

    switch (sortBy) {
      case 'price-low':
        result = [...result].sort((a, b) => a.price - b.price)
        break

      case 'price-high':
        result = [...result].sort((a, b) => b.price - a.price)
        break

      case 'rating':
        result = [...result].sort((a, b) => b.rating - a.rating)
        break

      case 'featured':
      default:
        result = [...result].sort(
          (a, b) => Number(b.isFeatured) - Number(a.isFeatured),
        )
        break
    }

    return result
  }, [products, searchTerm, selectedCategory, sortBy])

  function clearFilters() {
    setSelectedCategory('all')
    setSortBy('featured')
    setIsCategoryOpen(false)
    setIsSortOpen(false)

    if (searchTerm) {
      const nextParams = new URLSearchParams(searchParams)
      nextParams.delete('search')
      setSearchParams(nextParams)
    }
  }

  const hasActiveFilters =
    Boolean(searchTerm.trim()) ||
    selectedCategory !== 'all' ||
    sortBy !== 'featured'

  const selectedCategoryName =
    categories.find((category) => category.id === selectedCategory)?.name ||
    'All Categories'

  const rightContent = (
    <>
      <div className="relative">
        <button
          type="button"
          onClick={() => {
            setIsCategoryOpen((open) => !open)
            setIsSortOpen(false)
          }}
          aria-expanded={isCategoryOpen}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-blue-200 hover:text-blue-600 sm:px-4 sm:text-sm"
        >
          <span className="max-w-24 truncate sm:max-w-36">
            {selectedCategoryName}
          </span>
          <ChevronDown size={15} aria-hidden="true" />
        </button>

        {isCategoryOpen && (
          <div className="absolute right-0 top-full z-30 mt-2 max-h-72 w-56 overflow-y-auto rounded-2xl border border-slate-100 bg-white p-2 shadow-xl">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all')
                setIsCategoryOpen(false)
              }}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm ${
                selectedCategory === 'all'
                  ? 'bg-blue-50 font-semibold text-blue-700'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              All Categories
              {selectedCategory === 'all' && <Check size={16} />}
            </button>

            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(category.id)
                  setIsCategoryOpen(false)
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm ${
                  selectedCategory === category.id
                    ? 'bg-blue-50 font-semibold text-blue-700'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {category.name}
                {selectedCategory === category.id && <Check size={16} />}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="relative">
        <button
          type="button"
          onClick={() => {
            setIsSortOpen((open) => !open)
            setIsCategoryOpen(false)
          }}
          aria-expanded={isSortOpen}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold transition sm:px-4 sm:text-sm ${
            sortBy !== 'featured'
              ? 'border-blue-200 bg-blue-50 text-blue-700'
              : 'border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:text-blue-600'
          }`}
        >
          <SlidersHorizontal size={16} aria-hidden="true" />
          Filter
        </button>

        {isSortOpen && (
          <div className="absolute right-0 top-full z-30 mt-2 w-60 rounded-2xl border border-slate-100 bg-white p-3 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-2 pb-3">
              <h2 className="text-sm font-bold text-slate-900">
                Sort Products
              </h2>
              <button
                type="button"
                onClick={() => setIsSortOpen(false)}
                aria-label="Close sort menu"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-1 py-2">
              {sortOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    setSortBy(option.value)
                    setIsSortOpen(false)
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm ${
                    sortBy === option.value
                      ? 'bg-blue-50 font-semibold text-blue-700'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {option.label}
                  {sortBy === option.value && <Check size={16} />}
                </button>
              ))}
            </div>

            <div className="border-t border-slate-100 pt-2">
              <button
                type="button"
                onClick={() => {
                  setSortBy('featured')
                  setIsSortOpen(false)
                }}
                disabled={sortBy === 'featured'}
                className="w-full rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-blue-600 hover:bg-blue-50 disabled:cursor-not-allowed disabled:text-slate-400 disabled:hover:bg-transparent"
              >
                Reset sorting
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  )

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-br from-blue-50 via-white to-violet-50 py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Discover something you love"
            title={
              searchTerm.trim()
                ? `Results for "${searchTerm.trim()}"`
                : 'Explore All Products'
            }
            description={
              searchTerm.trim()
                ? `Browse products matching "${searchTerm.trim()}".`
                : 'Browse our collection of carefully selected products across everyday shopping categories.'
            }
            rightContent={rightContent}
          />

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-4">
            <p className="text-sm text-slate-600">
              <span className="font-bold text-slate-900">
                {filteredProducts.length}
              </span>{' '}
              products found
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition hover:text-blue-800"
              >
                <X size={15} aria-hidden="true" />
                Clear filters
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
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
              {searchTerm.trim()
                ? `No products match "${searchTerm.trim()}". Try another search term.`
                : selectedCategory !== 'all'
                  ? 'There are currently no products in this category.'
                  : 'Try changing your category or sorting options.'}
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
