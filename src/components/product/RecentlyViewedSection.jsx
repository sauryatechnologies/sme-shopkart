import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Clock3 } from 'lucide-react'

import ProductCard from './ProductCard.jsx'
import SectionHeading from '../common/SectionHeading.jsx'
import { getRecentlyViewedProducts } from '../../features/recentlyViewed/recentlyViewedUtils.js'

function RecentlyViewedSection() {
  const [products] = useState(() => getRecentlyViewedProducts())

  if (products.length === 0) {
    return null
  }

  return (
    <section className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <SectionHeading
              title="Recently Viewed"
              subtitle="Pick up where you left off."
            />
          </div>

          <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
            <Clock3 size={17} />
            Your browsing history
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-6 text-center">
          <Link
            to="/products"
            className="inline-flex items-center rounded-xl border border-blue-200 bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-600 hover:text-white"
          >
            Explore More Products
          </Link>
        </div>
      </div>
    </section>
  )
}

export default RecentlyViewedSection