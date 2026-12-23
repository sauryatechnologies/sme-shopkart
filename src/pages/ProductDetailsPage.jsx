
import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Heart,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'

import ProductCard from '../components/product/ProductCard.jsx'
import ProductImageGallery from '../components/product/ProductImageGallery.jsx'
import SectionHeading from '../components/common/SectionHeading.jsx'
import {
  categoryRepository,
  productRepository,
} from '../services/repositories/index.js'

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

function ProductDetailsPage() {
  const { productSlug } = useParams()

  const [product, setProduct] = useState(null)
  const [category, setCategory] = useState(null)
  const [relatedProducts, setRelatedProducts] = useState([])
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    async function loadProduct() {
      try {
        setLoading(true)
        setError('')
        setProduct(null)
        setCategory(null)
        setRelatedProducts([])
        setQuantity(1)

        const productData = await productRepository.getBySlug(productSlug)

        if (!isMounted) return

        if (!productData || !productData.isActive) {
          setProduct(null)
          return
        }

        setProduct(productData)

        const [categoryData, allProducts] = await Promise.all([
          categoryRepository.getById(productData.categoryId),
          productRepository.getByCategory(productData.categoryId),
        ])

        if (!isMounted) return

        setCategory(categoryData)

        setRelatedProducts(
          allProducts
            .filter(
              (item) =>
                item.id !== productData.id &&
                item.isActive,
            )
            .slice(0, 4),
        )
      } catch {
        if (isMounted) {
          setError('Unable to load product details. Please try again.')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadProduct()

    return () => {
      isMounted = false
    }
  }, [productSlug])

  const galleryImages = useMemo(() => {
    if (!product) return []

    return [
      ...(product.images || []),
      product.thumbnail,
    ].filter(Boolean)
  }, [product])

  const discountPercentage =
    product?.discountPercentage ||
    (product?.mrp > product?.price
      ? Math.round(
          ((product.mrp - product.price) / product.mrp) * 100,
        )
      : 0)

  const savings =
    product?.mrp > product?.price
      ? product.mrp - product.price
      : 0

  const isInStock = product?.stock > 0

  function decreaseQuantity() {
    setQuantity((current) => Math.max(1, current - 1))
  }

  function increaseQuantity() {
    setQuantity((current) =>
      Math.min(product?.stock || 1, current + 1),
    )
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="aspect-square animate-pulse rounded-3xl bg-slate-100" />

          <div className="space-y-5">
            <div className="h-5 w-32 animate-pulse rounded bg-slate-100" />
            <div className="h-10 w-3/4 animate-pulse rounded bg-slate-100" />
            <div className="h-6 w-40 animate-pulse rounded bg-slate-100" />
            <div className="h-28 animate-pulse rounded bg-slate-100" />
            <div className="h-12 w-48 animate-pulse rounded bg-slate-100" />
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-900">
          Something went wrong
        </h2>

        <p className="mt-3 text-slate-500">{error}</p>

        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Try Again
        </button>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <Package size={56} className="mx-auto text-slate-300" />

        <h2 className="mt-5 text-2xl font-bold text-slate-900">
          Product Not Found
        </h2>

        <p className="mt-3 text-slate-500">
          This product may no longer be available.
        </p>

        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          <ArrowLeft size={18} />
          Browse Products
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50/60">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 text-sm text-slate-500"
        >
          <Link to="/" className="transition hover:text-blue-600">
            Home
          </Link>

          <ChevronRight size={15} />

          <Link to="/products" className="transition hover:text-blue-600">
            Products
          </Link>

          {category && (
            <>
              <ChevronRight size={15} />

              <Link
                to={`/category/${category.slug}`}
                className="transition hover:text-blue-600"
              >
                {category.name}
              </Link>
            </>
          )}

          <ChevronRight size={15} />

          <span className="font-medium text-slate-900">
            {product.name}
          </span>
        </nav>

        {/* Product Details */}
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Product Gallery */}
          <ProductImageGallery
            images={galleryImages}
            productName={product.name}
          />

          {/* Product Information */}
          <div className="flex flex-col">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              {product.brand && (
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
                  {product.brand}
                </span>
              )}

              {product.isFeatured && (
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                  Featured Product
                </span>
              )}
            </div>

            <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1.5 text-sm font-semibold text-amber-700">
                <Star size={15} fill="currentColor" />
                {Number(product.rating || 0).toFixed(1)}
              </div>

              <span className="text-sm text-slate-500">
                {product.ratingCount || 0} customer reviews
              </span>
            </div>

            {/* Price */}
            <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-3xl font-bold text-slate-900">
                  {currencyFormatter.format(product.price)}
                </span>

                {product.mrp > product.price && (
                  <span className="text-lg text-slate-400 line-through">
                    {currencyFormatter.format(product.mrp)}
                  </span>
                )}

                {discountPercentage > 0 && (
                  <span className="rounded-lg bg-emerald-50 px-3 py-1 text-sm font-bold text-emerald-700">
                    {discountPercentage}% OFF
                  </span>
                )}
              </div>

              {savings > 0 && (
                <p className="mt-2 text-sm font-medium text-emerald-700">
                  You save {currencyFormatter.format(savings)} on this product
                </p>
              )}

              <p className="mt-2 text-xs text-slate-400">
                Inclusive of all applicable taxes
              </p>
            </div>

            {/* Description */}
            <div className="mt-7">
              <h2 className="text-lg font-bold text-slate-900">
                Product Description
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {product.description ||
                  'Discover quality and value with this carefully selected product from SME ShopKart.'}
              </p>
            </div>

            {/* Tags */}
            {product.tags?.length > 0 && (
              <div className="mt-6">
                <h3 className="text-sm font-semibold text-slate-800">
                  Product Highlights
                </h3>

                <div className="mt-3 flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium capitalize text-slate-600"
                    >
                      {tag.replaceAll('-', ' ')}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Stock */}
            <div className="mt-7 flex items-center gap-2">
              {isInStock ? (
                <>
                  <Check size={18} className="text-emerald-600" />
                  <span className="text-sm font-semibold text-emerald-700">
                    In Stock ({product.stock} available)
                  </span>
                </>
              ) : (
                <span className="text-sm font-semibold text-red-600">
                  Currently Out of Stock
                </span>
              )}
            </div>

            {/* Quantity */}
            <div className="mt-6">
              <label className="mb-3 block text-sm font-semibold text-slate-800">
                Quantity
              </label>

              <div className="inline-flex items-center rounded-xl border border-slate-200 bg-white">
                <button
                  type="button"
                  onClick={decreaseQuantity}
                  disabled={quantity <= 1 || !isInStock}
                  aria-label="Decrease quantity"
                  className="p-3 text-slate-600 transition hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Minus size={17} />
                </button>

                <span className="min-w-12 text-center text-sm font-bold text-slate-900">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={increaseQuantity}
                  disabled={!isInStock || quantity >= product.stock}
                  aria-label="Increase quantity"
                  className="p-3 text-slate-600 transition hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Plus size={17} />
                </button>
              </div>

              {isInStock && (
                <p className="mt-2 text-xs text-slate-400">
                  Maximum {product.stock} units available
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                disabled={!isInStock}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
              >
                <ShoppingBag size={19} />
                Add to Cart
              </button>

              <button
                type="button"
                aria-label="Add to wishlist"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-4 text-sm font-bold text-slate-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
              >
                <Heart size={19} />
                Wishlist
              </button>
            </div>

            {/* Benefits */}
            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-3">
              <div className="flex items-center gap-3">
                <Truck size={22} className="shrink-0 text-blue-600" />
                <span className="text-xs font-medium text-slate-600">
                  Reliable Delivery
                </span>
              </div>

              <div className="flex items-center gap-3">
                <ShieldCheck size={22} className="shrink-0 text-blue-600" />
                <span className="text-xs font-medium text-slate-600">
                  Secure Shopping
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Package size={22} className="shrink-0 text-blue-600" />
                <span className="text-xs font-medium text-slate-600">
                  Quality Products
                </span>
              </div>
            </div>

            {/* SKU */}
            {product.sku && (
              <p className="mt-6 text-xs text-slate-400">
                SKU: {product.sku}
              </p>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-20">
            <SectionHeading
              eyebrow="You May Also Like"
              title="Related Products"
              description="Explore more products from this category."
            />

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard
                  key={relatedProduct.id}
                  product={relatedProduct}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

export default ProductDetailsPage
